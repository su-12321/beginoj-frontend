import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  // 公开页面：登录页、静态资源、API 代理
  const publicPaths = ['/login']
  const isPublic = publicPaths.some(p => pathname.startsWith(p))

  // 从 Cookie 中判断是否有 access_token（判断是否存在）
  const hasToken = request.cookies.has('access_token')

  if (!isPublic && !hasToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (pathname === '/login' && hasToken) {
    return NextResponse.redirect(new URL('/problems', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
