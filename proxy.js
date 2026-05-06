export { auth as proxy } from "@/app/_lib/auth";

export const config = {
  matcher: ["/account/:path*"], //protect account routh including its child route
  // matcher: [
  //     "/account",
  //     "/rooms/:path*",
  //     "/halls/:path*",
  // ]
};
