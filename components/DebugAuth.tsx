"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/firebase/client";
import { useState } from "react";
import { signOut } from "firebase/auth";

export default function DebugAuth() {
  const [user, loading, error] = useAuthState(auth);
  const [showDetails, setShowDetails] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading)
    return (
      <div className="p-4 bg-yellow-100 rounded">Loading auth state...</div>
    );
  if (error)
    return (
      <div className="p-4 bg-red-100 rounded">Auth Error: {error.message}</div>
    );

  return (
    <div className="fixed top-4 right-4 z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-w-md">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-sm">Debug Auth</h3>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs bg-gray-200 px-2 py-1 rounded"
        >
          {showDetails ? "Hide" : "Show"} Details
        </button>
      </div>

      {user ? (
        <div>
          <div className="text-green-600 text-sm mb-2">✅ Authenticated</div>
          <div className="text-xs space-y-1">
            <div>
              <strong>Email:</strong> {user.email}
            </div>
            <div>
              <strong>UID:</strong> {user.uid.substring(0, 8)}...
            </div>
            <div>
              <strong>Display Name:</strong> {user.displayName || "Not set"}
            </div>
            <div>
              <strong>Email Verified:</strong>{" "}
              {user.emailVerified ? "Yes" : "No"}
            </div>
          </div>

          {showDetails && (
            <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
              <div>
                <strong>Creation Time:</strong> {user.metadata.creationTime}
              </div>
              <div>
                <strong>Last Sign In:</strong> {user.metadata.lastSignInTime}
              </div>
              <div>
                <strong>Provider Data:</strong>
              </div>
              <pre className="mt-1 text-[10px] overflow-auto max-h-20">
                {JSON.stringify(user.providerData, null, 2)}
              </pre>
            </div>
          )}

          <button
            onClick={handleSignOut}
            className="mt-3 w-full bg-red-500 text-white text-xs py-1 px-2 rounded hover:bg-red-600"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div>
          <div className="text-red-600 text-sm mb-2">❌ Not Authenticated</div>
          <div className="text-xs text-gray-600">
            User is not signed in. Please sign in to continue.
          </div>
        </div>
      )}
    </div>
  );
}
