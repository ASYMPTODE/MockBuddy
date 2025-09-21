import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/firebase/admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { uid, userData } = body;

    if (!uid) {
      return NextResponse.json(
        {
          error: "User ID is required",
        },
        { status: 400 }
      );
    }

    // Update user authentication record if needed
    if (userData.email || userData.displayName) {
      await adminAuth.updateUser(uid, {
        email: userData.email,
        displayName: userData.displayName,
      });
    }

    // Update user document in Firestore
    const userDocRef = adminDb.collection("users").doc(uid);
    await userDocRef.set(userData, { merge: true });

    return NextResponse.json({
      success: true,
      message: "User record updated successfully",
    });
  } catch (error) {
    console.error("Error fixing user record:", error);
    return NextResponse.json(
      {
        error: "Failed to update user record",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get("uid");

    if (!uid) {
      return NextResponse.json(
        {
          error: "User ID is required",
        },
        { status: 400 }
      );
    }

    // Get user from authentication
    const authUser = await adminAuth.getUser(uid);

    // Get user document from Firestore
    const userDoc = await adminDb.collection("users").doc(uid).get();
    const userData = userDoc.exists ? userDoc.data() : null;

    return NextResponse.json({
      authUser: {
        uid: authUser.uid,
        email: authUser.email,
        displayName: authUser.displayName,
        emailVerified: authUser.emailVerified,
        creationTime: authUser.metadata.creationTime,
        lastSignInTime: authUser.metadata.lastSignInTime,
      },
      userData,
    });
  } catch (error) {
    console.error("Error fetching user record:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch user record",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
