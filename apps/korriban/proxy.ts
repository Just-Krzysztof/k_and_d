import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale } from "./app/i18n/config";

export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
}

export const config = {
  matcher: "/",
};
