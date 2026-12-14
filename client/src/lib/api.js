export class ApiError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

export async function fetchVisa(serial) {
  let res;
  try {
    res = await fetch(`/api/visas/${encodeURIComponent(serial)}`);
  } catch {
    throw new ApiError('server_error', 0);
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error || 'server_error', res.status);
  return body;
}
