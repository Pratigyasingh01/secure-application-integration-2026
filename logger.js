const levels = { info: 30, warn: 40, error: 50 };

export function createLogger({ environment = process.env.NODE_ENV || 'development' } = {}) {
  function emit(level, message, fields = {}) {
    const record = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...fields
    };
    // JSON logs are easy to search in hosted deployment log viewers.
    if (environment === 'test') return;
    const output = JSON.stringify(record);
    if (level === 'error') console.error(output);
    else if (level === 'warn') console.warn(output);
    else console.log(output);
  }
  return {
    info: (message, fields) => emit('info', message, fields),
    warn: (message, fields) => emit('warn', message, fields),
    error: (message, fields) => emit('error', message, fields)
  };
}
