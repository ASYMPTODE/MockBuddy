"use server";

import { auth, db } from "@/firebase/admin";
import { cookies } from "next/headers";

// Session duration (1 week)
const SESSION_DURATION = 60 * 60 * 24 * 7;

// Set session cookie
export async function setSessionCookie(idToken: string) {
  try {
    const cookieStore = await cookies();

    // Create session cookie
    const sessionCookie = await auth.createSessionCookie(idToken, {
      expiresIn: SESSION_DURATION * 1000, // milliseconds
    });

    console.log("Session cookie created successfully");

    // Set cookie in the browser
    cookieStore.set("session", sessionCookie, {
      maxAge: SESSION_DURATION,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });

    console.log("Session cookie set in browser");
  } catch (error) {
    console.error("Error setting session cookie:", error);
    throw error;
  }
}

export async function signUp(params: SignUpParams) {
  const { uid, name, email } = params;

  try {
    // check if user exists in db
    const userRecord = await db.collection("users").doc(uid).get();
    if (userRecord.exists)
      return {
        success: false,
        message: "User already exists. Please sign in.",
      };

    // save user to db
    await db.collection("users").doc(uid).set({
      name,
      email,
      // profileURL,
      // resumeURL,
    });

    return {
      success: true,
      message: "Account created successfully. Please sign in.",
    };
  } catch (error: unknown) {
    console.error("Error creating user:", error);

    // Handle Firebase specific errors
    if (error && typeof error === "object" && "code" in error && error.code === "auth/email-already-exists") {
      return {
        success: false,
        message: "This email is already in use",
      };
    }

    return {
      success: false,
      message: "Failed to create account. Please try again.",
    };
  }
}

export async function signIn(params: SignInParams) {
  const { email, idToken } = params;

  try {
    console.log("SignIn: Starting sign in process for email:", email);
    
    const userRecord = await auth.getUserByEmail(email);
    console.log("SignIn: User record found:", !!userRecord);
    
    if (!userRecord)
      return {
        success: false,
        message: "User does not exist. Create an account.",
      };

    // Check if user exists in database, if not create it
    const dbUserRecord = await db.collection("users").doc(userRecord.uid).get();
    if (!dbUserRecord.exists) {
      console.log("SignIn: User not found in database, creating record...");
      await db.collection("users").doc(userRecord.uid).set({
        name: userRecord.displayName || "User",
        email: userRecord.email,
        createdAt: new Date().toISOString(),
      });
      console.log("SignIn: User record created in database");
    }

    console.log("SignIn: Setting session cookie...");
    await setSessionCookie(idToken);
    console.log("SignIn: Session cookie set successfully");
    
    return {
      success: true,
      message: "Signed in successfully.",
    };
  } catch (error: unknown) {
    console.error("Error signing in:", error);

    return {
      success: false,
      message: "Failed to log into account. Please try again.",
    };
  }
}

// Sign out user by clearing the session cookie
export async function signOut() {
  const cookieStore = await cookies();

  cookieStore.delete("session");
}

// Get current user from session cookie
export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();

    const sessionCookie = cookieStore.get("session")?.value;
    console.log("Session cookie found:", !!sessionCookie);
    
    if (!sessionCookie) return null;

    const decodedClaims = await auth.verifySessionCookie(sessionCookie, true);
    console.log("Session cookie verified, user ID:", decodedClaims.uid);

    // get user info from db
    const userRecord = await db
      .collection("users")
      .doc(decodedClaims.uid)
      .get();
    
    if (!userRecord.exists) {
      console.log("User record not found in database, attempting to create...");
      
      // Try to get user info from Firebase Auth and create database record
      try {
        const authUser = await auth.getUser(decodedClaims.uid);
        await db.collection("users").doc(decodedClaims.uid).set({
          name: authUser.displayName || "User",
          email: authUser.email,
          createdAt: new Date().toISOString(),
        });
        console.log("User record created in database");
        
        return {
          name: authUser.displayName || "User",
          email: authUser.email || "",
          id: decodedClaims.uid,
        } as User;
      } catch (createError) {
        console.error("Failed to create user record:", createError);
        return null;
      }
    }

    console.log("User authenticated successfully");
    return {
      ...userRecord.data(),
      id: userRecord.id,
    } as User;
  } catch (error) {
    console.error("Error getting current user:", error);

    // Invalid or expired session
    return null;
  }
}

// Check if user is authenticated
export async function isAuthenticated() {
  try {
    const user = await getCurrentUser();
    return !!user;
  } catch (error) {
    console.error("Error checking authentication:", error);
    return false;
  }
}

// Test database connection
export async function testDatabaseConnection() {
  try {
    console.log("Testing database connection...");
    await db.collection("test").doc("connection").get();
    console.log("Database connection successful");
    return true;
  } catch (error) {
    console.error("Database connection failed:", error);
    return false;
  }
}
