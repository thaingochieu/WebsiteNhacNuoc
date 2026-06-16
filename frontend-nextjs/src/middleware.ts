import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  // Protect all /admin routes
  matcher: ["/admin/:path*", "/admin"],
};
