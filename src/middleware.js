// import { NextResponse } from 'next/server';

// export function middleware(request) {
//   const { pathname } = request.nextUrl;
//   const token = request.cookies.get('access_token');
//   const mode = request.cookies.get('user_mode');

//   // Проверка на авторизацию
//   if (!token && pathname.includes('employer')) {
//     return NextResponse.redirect('/vacancies');
//   }
//   if (!token && pathname.includes('applicant')) {
//     return NextResponse.redirect('/resumes');
//   }

//   //  условия для авторизованных пользователей
//   if (token && mode === 'applicant' && pathname.includes('employer')) {
//     return NextResponse.redirect('/vacancies');
//   }
//   if (token && mode === 'employer' && pathname.includes('applicant')) {
//     return NextResponse.redirect('/resumes');
//   }

//   return NextResponse.next();
// }
import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token");
  const mode = request.cookies.get("user_mode");

  // Проверка на авторизацию
  if (!token && pathname.includes("employer")) {
    return NextResponse.redirect(new URL("/vacancies", request.nextUrl.origin));
  }
  if (!token && pathname.includes("applicant")) {
    return NextResponse.redirect(new URL("/resumes", request.nextUrl.origin));
  }

  // Условия для авторизованных пользователей
  if (token && mode === "applicant" && pathname.includes("employer")) {
    return NextResponse.redirect(new URL("/vacancies", request.nextUrl.origin));
  }
  if (token && mode === "employer" && pathname.includes("applicant")) {
    return NextResponse.redirect(new URL("/resumes", request.nextUrl.origin));
  }

  return NextResponse.next();
}
