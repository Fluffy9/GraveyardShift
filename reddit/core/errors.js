// Structured service errors (spec section 09): { code, retryable, message }. Messages are safe to show to players.
export const CODES = Object.freeze(['AUTH_REQUIRED', 'BOARD_CLOSED', 'VERSION_MISMATCH', 'RUN_EXPIRED', 'INVALID_INPUT', 'RATE_LIMITED', 'TEMPORARY_FAILURE', 'NEEDS_RECOVERY']);
const RETRYABLE = new Set(['RATE_LIMITED', 'TEMPORARY_FAILURE']);
export class AppError extends Error {
  constructor(code, message) { super(message); this.name = 'AppError'; this.code = code; this.retryable = RETRYABLE.has(code); }
  toJSON() { return { code: this.code, retryable: this.retryable, message: this.message }; }
}
export const fail = (code, message) => { throw new AppError(code, message); };
// Anything that is not an AppError (storage outage, thrown by a store) becomes a retryable TEMPORARY_FAILURE with no internals leaked.
export const safe = e => (e instanceof AppError ? e : (process.env.GS_DEBUG_ERRORS && console.error(e), new AppError('TEMPORARY_FAILURE', 'Temporary problem, please try again')));
