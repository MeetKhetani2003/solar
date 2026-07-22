import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Exclude login page from middleware protection
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get('admin_auth')?.value;
  const secret = process.env.ADMIN_SECRET;
  
  const isAuthenticated = secret && authCookie === secret;

  if (!isAuthenticated) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/api/admin/:path*'],
};
