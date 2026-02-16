
import { RequestPriority, LoadShedError } from '../types';

interface QueuedRequest {
  id: string;
  priority: RequestPriority;
  timestamp: number;
  execute: () => Promise<any>;
  resolve: (value: any) => void;
  reject: (reason: any) => void;
}

export interface LoadShedMetrics {
  queueDepth: Record<RequestPriority, number>;
  shedCount: number;
  averageWaitTime: number;
  rejectionRateByPriority: Record<RequestPriority, number>;
  utilization: number;
}

class LoadShedder {
  private queues: Record<RequestPriority, QueuedRequest[]> = {
    [RequestPriority.HIGH]: [],
    [RequestPriority.MEDIUM]: [],
    [RequestPriority.LOW]: []
  };

  private activeRequests = 0;
  private maxConcurrent = 5; // Capacity baseline
  private totalRequestsSeen = 0;
  private totalShed = 0;
  private waitTimes: number[] = [];
  private rejections: Record<RequestPriority, number> = {
    [RequestPriority.HIGH]: 0,
    [RequestPriority.MEDIUM]: 0,
    [RequestPriority.LOW]: 0
  };

  private readonly LIMITS: Record<RequestPriority, number> = {
    [RequestPriority.HIGH]: 5,
    [RequestPriority.MEDIUM]: 10,
    [RequestPriority.LOW]: 20
  };

  private readonly TIMEOUTS: Record<RequestPriority, number> = {
    [RequestPriority.HIGH]: 10000,
    [RequestPriority.MEDIUM]: 30000,
    [RequestPriority.LOW]: 60000
  };

  public async enqueue<T>(priority: RequestPriority, task: () => Promise<T>): Promise<T> {
    this.totalRequestsSeen++;
    const utilization = (this.activeRequests / this.maxConcurrent) * 100;

    // Load-based rejection
    if (utilization > 90 && priority !== RequestPriority.HIGH) {
      this.rejectRequest(priority, utilization);
    }
    if (utilization > 80 && priority === RequestPriority.LOW) {
      this.rejectRequest(priority, utilization);
    }

    // Queue depth rejection
    if (this.queues[priority].length >= this.LIMITS[priority]) {
      // Shed oldest if full
      const shed = this.queues[priority].shift();
      if (shed) {
        this.totalShed++;
        shed.reject({
          error: "load_shed",
          priority: priority,
          systemLoad: utilization,
          reason: "Queue depth exceeded (oldest shed)"
        });
      }
    }

    return new Promise((resolve, reject) => {
      const request: QueuedRequest = {
        id: Math.random().toString(36).substr(2, 9),
        priority,
        timestamp: Date.now(),
        execute: task,
        resolve,
        reject
      };

      this.queues[priority].push(request);

      // Set explicit priority timeout
      setTimeout(() => {
        this.handleTimeout(request);
      }, this.TIMEOUTS[priority]);

      this.processNext();
    });
  }

  private handleTimeout(req: QueuedRequest) {
    const idx = this.queues[req.priority].findIndex(q => q.id === req.id);
    if (idx !== -1) {
      this.queues[req.priority].splice(idx, 1);
      this.totalShed++;
      req.reject(new Error(`REQUEST_TIMEOUT: ${req.priority} request timed out in queue.`));
    }
  }

  private rejectRequest(priority: RequestPriority, load: number) {
    this.rejections[priority]++;
    this.totalShed++;
    const error: LoadShedError = {
      error: "load_shed",
      priority: priority,
      systemLoad: load
    };
    throw new Error(JSON.stringify(error));
  }

  private async processNext() {
    if (this.activeRequests >= this.maxConcurrent) return;

    // Priority selection: HIGH -> MEDIUM -> LOW
    const nextPriority = this.getNextAvailablePriority();
    if (!nextPriority) return;

    const request = this.queues[nextPriority].shift();
    if (!request) return;

    this.activeRequests++;
    this.waitTimes.push(Date.now() - request.timestamp);
    if (this.waitTimes.length > 50) this.waitTimes.shift();

    try {
      const result = await request.execute();
      request.resolve(result);
    } catch (err) {
      request.reject(err);
    } finally {
      this.activeRequests--;
      this.processNext();
    }
  }

  private getNextAvailablePriority(): RequestPriority | null {
    if (this.queues[RequestPriority.HIGH].length > 0) return RequestPriority.HIGH;
    if (this.queues[RequestPriority.MEDIUM].length > 0) return RequestPriority.MEDIUM;
    if (this.queues[RequestPriority.LOW].length > 0) return RequestPriority.LOW;
    return null;
  }

  public getMetrics(): LoadShedMetrics {
    return {
      queueDepth: {
        [RequestPriority.HIGH]: this.queues[RequestPriority.HIGH].length,
        [RequestPriority.MEDIUM]: this.queues[RequestPriority.MEDIUM].length,
        [RequestPriority.LOW]: this.queues[RequestPriority.LOW].length
      },
      shedCount: this.totalShed,
      averageWaitTime: this.waitTimes.reduce((a, b) => a + b, 0) / (this.waitTimes.length || 1),
      rejectionRateByPriority: {
        [RequestPriority.HIGH]: this.rejections[RequestPriority.HIGH] / (this.totalRequestsSeen || 1),
        [RequestPriority.MEDIUM]: this.rejections[RequestPriority.MEDIUM] / (this.totalRequestsSeen || 1),
        [RequestPriority.LOW]: this.rejections[RequestPriority.LOW] / (this.totalRequestsSeen || 1)
      },
      utilization: (this.activeRequests / this.maxConcurrent) * 100
    };
  }
}

export const shedder = new LoadShedder();
