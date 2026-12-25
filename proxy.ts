import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { buildCorsHeaders, isOriginAllowed } from "@/lib/cors";

export function proxy(request: NextRequest) {
  const origin = request.headers.get("origin");
  const corsHeaders = buildCorsHeaders(origin);

  // Handle CORS preflight requests for API routes
  if (request.method === "OPTIONS") {
    if (origin && !isOriginAllowed(origin)) {
      return new NextResponse(null, {
        status: 403,
        headers: { Vary: "Origin" },
      });
    }

    return new NextResponse(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  const response = NextResponse.next();
  corsHeaders.forEach((value, key) => {
    response.headers.set(key, value);
  });

  return response;
}

export const config = {
  matcher: "/api/:path*",
};
