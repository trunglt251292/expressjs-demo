/**
 * Logger utility
 * Utility để log thông tin trong ứng dụng
 */

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

/**
 * Log thông tin
 */
export const logger = {
  info: (message: string, ...args: any[]): void => {
    console.log(`[${LogLevel.INFO}] ${message}`, ...args);
  },

  warn: (message: string, ...args: any[]): void => {
    console.warn(`[${LogLevel.WARN}] ${message}`, ...args);
  },

  error: (message: string, ...args: any[]): void => {
    console.error(`[${LogLevel.ERROR}] ${message}`, ...args);
  },

  debug: (message: string, ...args: any[]): void => {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[${LogLevel.DEBUG}] ${message}`, ...args);
    }
  },
};

