export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export class Logger {
  private readonly context: string;
  private readonly level: LogLevel;

  constructor(context: string, level: LogLevel = 'info') {
    this.context = context;
    this.level = (process.env.LOG_LEVEL as LogLevel) ?? level;
  }

  debug(message: string): void {
    if (this.shouldLog('debug')) this.write('DEBUG', message);
  }

  info(message: string): void {
    if (this.shouldLog('info')) this.write('INFO ', message);
  }

  warn(message: string): void {
    if (this.shouldLog('warn')) this.write('WARN ', message);
  }

  error(message: string, error?: unknown): void {
    this.write('ERROR', message);
    if (error instanceof Error) this.write('ERROR', `  → ${error.message}`);
  }

  private write(level: string, message: string): void {
    const timestamp = new Date().toISOString();
    // eslint-disable-next-line no-console
    console.log(`[${timestamp}] [${level}] [${this.context}] ${message}`);
  }

  private shouldLog(level: LogLevel): boolean {
    const order: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    return order.indexOf(level) >= order.indexOf(this.level);
  }
}
