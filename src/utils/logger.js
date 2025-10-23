export const logger = {
  debug: (...args) => {
    console.log('[DEBUG]', ...args);
  },
  
  info: (...args) => {
    console.log('[INFO]', ...args);
  },
  
  error: (...args) => {
    console.error('[ERROR]', ...args);
  },
  
  warn: (...args) => {
    console.warn('[WARN]', ...args);
  }
};
