
export type BreakerState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

interface BreakerMetrics {
  state: BreakerState;
  failureRate: number;
  lastStateChange: number;
  totalRequests: number;
}

/**
 * Circuit Breaker for protecting the Gemini API integration.
 * Implements a sliding window of 100 requests with a 50% failure threshold.
 */
class GeminiCircuitBreaker {
  private state: BreakerState = 'CLOSED';
  private lastStateChange: number = Date.now();
  private requestWindow: boolean[] = []; // true = success, false = failure
  private readonly windowSize = 100;
  private readonly failureThreshold = 0.5;
  private readonly recoveryTimeout = 30000; // 30 seconds
  private halfOpenTestRequestInFlight = false;

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const saved = localStorage.getItem('gemini_breaker_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = parsed.state;
        this.lastStateChange = parsed.lastStateChange;
        this.requestWindow = parsed.requestWindow || [];
      }
    } catch (e) {
      console.warn('Failed to load breaker state, starting fresh.');
    }
  }

  private saveState() {
    try {
      localStorage.setItem('gemini_breaker_state', JSON.stringify({
        state: this.state,
        lastStateChange: this.lastStateChange,
        requestWindow: this.requestWindow
      }));
    } catch (e) {
      // Ignore storage errors
    }
  }

  private transitionTo(newState: BreakerState, reason: string) {
    if (this.state === newState) return;

    const oldState = this.state;
    this.state = newState;
    this.lastStateChange = Date.now();
    this.halfOpenTestRequestInFlight = false;
    
    console.warn(`[CIRCUIT BREAKER] State Transition: ${oldState} -> ${newState}. Reason: ${reason}`);
    this.saveState();
  }

  public canExecute(): boolean {
    if (this.state === 'CLOSED') return true;

    if (this.state === 'OPEN') {
      const elapsed = Date.now() - this.lastStateChange;
      if (elapsed >= this.recoveryTimeout) {
        this.transitionTo('HALF_OPEN', 'Recovery timeout elapsed.');
        return this.canExecute();
      }
      return false;
    }

    if (this.state === 'HALF_OPEN') {
      if (!this.halfOpenTestRequestInFlight) {
        this.halfOpenTestRequestInFlight = true;
        return true;
      }
      return false;
    }

    return false;
  }

  public recordSuccess() {
    this.pushToWindow(true);
    
    if (this.state === 'HALF_OPEN') {
      this.transitionTo('CLOSED', 'Test request succeeded in HALF_OPEN state.');
    } else if (this.state === 'OPEN') {
      // This shouldn't normally happen if canExecute is respected
      this.transitionTo('CLOSED', 'Unexpected success recorded in OPEN state.');
    }
    
    this.saveState();
  }

  public recordFailure() {
    this.pushToWindow(false);

    if (this.state === 'HALF_OPEN') {
      this.transitionTo('OPEN', 'Test request failed in HALF_OPEN state.');
    } else if (this.state === 'CLOSED') {
      const rate = this.getFailureRate();
      if (this.requestWindow.length >= 10 && rate > this.failureThreshold) {
        this.transitionTo('OPEN', `Failure rate (${(rate * 100).toFixed(1)}%) exceeded threshold.`);
      }
    }
    
    this.saveState();
  }

  private pushToWindow(success: boolean) {
    this.requestWindow.push(success);
    if (this.requestWindow.length > this.windowSize) {
      this.requestWindow.shift();
    }
  }

  public getFailureRate(): number {
    if (this.requestWindow.length === 0) return 0;
    const failures = this.requestWindow.filter(s => !s).length;
    return failures / this.requestWindow.length;
  }

  public getMetrics(): BreakerMetrics {
    return {
      state: this.state,
      failureRate: this.getFailureRate(),
      lastStateChange: this.lastStateChange,
      totalRequests: this.requestWindow.length
    };
  }
}

export const breaker = new GeminiCircuitBreaker();
