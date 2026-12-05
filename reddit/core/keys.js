// Logical keys from spec section 09. IDs are percent-encoded so a hostile id can never collide with another key's separator.
const enc = s => encodeURIComponent(String(s));
export const K = {
  daily: (scope, date, version) => `daily:${enc(scope)}:${date}:${version}`,
  post: (scope, postId) => `post:${enc(scope)}:${enc(postId)}`,
  publish: (scope, date) => `publish:${enc(scope)}:${date}`,
  run: (scope, runId) => `run:${enc(scope)}:${enc(runId)}`,
  log: (scope, runId) => `log:${enc(scope)}:${enc(runId)}`,
  urun: (scope, defId, userId) => `urun:${enc(scope)}:${enc(defId)}:${enc(userId)}`,
  held: scope => `held:${enc(scope)}`,
  audit: scope => `audit:${enc(scope)}`,
  req: (scope, userId, requestId) => `req:${enc(scope)}:${enc(userId)}:${enc(requestId)}`,
  best: (scope, defId, userId) => `best:${enc(scope)}:${enc(defId)}:${enc(userId)}`,
  board: (scope, defId) => `board:${enc(scope)}:${enc(defId)}`,
  rate: (scope, userId, what, bucket) => `rate:${enc(scope)}:${enc(userId)}:${what}:${bucket}`,
  prefix: (kind, scope) => `${kind}:${enc(scope)}:`,
};
export const boardId = def => `${def.id}:${def.version}:${def.date}`;
