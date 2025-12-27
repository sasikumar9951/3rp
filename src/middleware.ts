import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here if needed
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Only allow access if user has admin role
        return token?.role === "admin";
      },
    },
  }
);

export const config = {
  matcher: ["/admin/dashboard/:path*", "/api/admin/:path*"],
};
