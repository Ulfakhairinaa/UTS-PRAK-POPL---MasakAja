
import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export function proxy(request) {
  const startTime = Date.now();

  const response = NextResponse.next();

  logger.info("HTTP Request", {
    method: request.method,
    path: request.nextUrl.pathname,
    status: response.status,
    duration: Date.now() - startTime,
  });

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
