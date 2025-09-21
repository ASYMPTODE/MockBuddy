import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { isAuthenticated } from "@/lib/actions/auth.action";
import DebugAuth from "@/components/DebugAuth";
import FixUserRecord from "@/components/FixUserRecord";

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  try {
    console.log("Auth layout: Checking authentication...");
    
    // Quick cookie check first to avoid unnecessary processing
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("session")?.value;
    
    console.log("Auth layout: Session cookie exists:", !!sessionCookie);
    
    // If no session cookie, user is definitely not authenticated
    if (!sessionCookie) {
      console.log("Auth layout: No session cookie, showing auth page");
      return (
        <div className="auth-layout">
          {children}
          <DebugAuth />
          <FixUserRecord />
        </div>
      );
    }
    
    // Only do full authentication check if session cookie exists
    const isUserAuthenticated = await isAuthenticated();
    console.log("Auth layout: User authenticated:", isUserAuthenticated);
    
    if (isUserAuthenticated) {
      console.log("Auth layout: Redirecting to home page");
      redirect("/");
    }
    
    console.log("Auth layout: User not authenticated, showing auth page");
  } catch (error) {
    console.error("Auth layout error:", error);
    // Continue rendering the auth page if there's an error
  }

  return (
    <div className="auth-layout">
      {children}
      <DebugAuth />
      <FixUserRecord />
    </div>
  );
};

export default AuthLayout;
