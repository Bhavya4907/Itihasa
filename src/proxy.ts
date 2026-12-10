import { NextResponse } from "next/server";
import { localEditorialEnabled } from "@/config/release";

// Return the HTTP status before the root loading boundary starts streaming.
export function proxy() {
  if (localEditorialEnabled) return NextResponse.next();
  return new Response("Page not found", { status: 404 });
}

export const config = {
  matcher: ["/admin/:path*", "/contribute/:path*", "/discussions/:path*"],
};
