/**
 * asyncHandler — wraps an async Express route handler so any thrown
 * error is forwarded to next(err) instead of causing an unhandledRejection.
 *
 * Usage:
 *   router.get('/path', asyncHandler(async (req, res) => { ... }));
 */
const asyncHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
