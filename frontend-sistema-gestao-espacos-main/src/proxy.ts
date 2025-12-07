import { NextResponse, NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Verificar autenticação pelos cookies diretamente
  const accessToken = request.cookies.get('access_token')?.value;
  const refreshToken = request.cookies.get('refresh_token')?.value;
  const isAuthenticated = !!(accessToken || refreshToken);
  

  const publicRoutes = ['/', '/privacy', '/terms'];
  const authRoutes = ['/login', '/register', '/forgot-password'];

  const isPublicRoute = publicRoutes.includes(pathname);
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  // Rotas públicas - sempre permitir
  // Rotas de auth + não autenticado - permitir
  if (isPublicRoute || (isAuthRoute && !isAuthenticated)) {
    return NextResponse.next();
  }

  // Rotas de auth + autenticado - redirecionar para /organizacao
  // if (isAuthRoute && isAuthenticated) {
  //   return NextResponse.redirect(new URL('/organizacao', request.url));
  // }
  //Futuro!

  // Rotas protegidas + não autenticado - redirecionar para login
  if (!isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Intercepta todas as rotas exceto arquivos estáticos e API
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api/).*)',
  ],
};