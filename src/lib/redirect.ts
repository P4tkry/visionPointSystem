export function getBaseUrl(request: Request) {
  const url = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const host = forwardedHost ?? request.headers.get("host");

  if (host) {
    url.host = host;
  }

  if (forwardedProto) {
    url.protocol = forwardedProto;
  }

  return url.origin;
}
