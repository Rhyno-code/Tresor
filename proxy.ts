import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(_request: NextRequest) {
  const response = NextResponse.next();

  // Strip server & framework fingerprinting headers
  response.headers.delete("x-powered-by");
  response.headers.delete("server");
  response.headers.delete("x-aspnet-version");
  response.headers.delete("via");

  return response;
}
