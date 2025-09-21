import Link from "next/link";
import Image from "next/image";
import React from "react";
import { redirect } from "next/navigation";

import { isAuthenticated } from "@/lib/actions/auth.action";
import SignOutButton from "@/components/SignOutButton";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  console.log("Root layout: Checking authentication...");
  const isUserAuthenticated = await isAuthenticated();
  console.log("Root layout: User authenticated:", isUserAuthenticated);
  
  if (!isUserAuthenticated) {
    console.log("Root layout: User not authenticated, redirecting to sign-in");
    redirect("/sign-in");
  }
  
  console.log("Root layout: User authenticated, rendering protected content");

  return (
    <div className="root-layout">
      <nav className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/profile-avatar.png"
            alt="MockBuddy App Logo"
            width={42}
            height={42}
            className="rounded-full"
            priority={true}
          />
          <h3 className="text-primary">MockBuddy</h3>
        </Link>
        <SignOutButton />
      </nav>

      {children}
    </div>
  );
};

export default Layout;
