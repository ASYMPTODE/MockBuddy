"use client";

import { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/firebase/client";

interface UserData {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export default function FixUserRecord() {
  const [user] = useAuthState(auth);
  const [userData, setUserData] = useState<UserData>({
    uid: "",
    email: "",
    displayName: "",
    photoURL: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const fetchUserData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/fix-user?uid=${user.uid}`);
      const data = await response.json();

      if (data.authUser) {
        setUserData({
          uid: data.authUser.uid,
          email: data.authUser.email || "",
          displayName: data.authUser.displayName || "",
          photoURL: data.userData?.photoURL || "",
        });
      }
    } catch (error) {
      setMessage("Error fetching user data: " + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const updateUserRecord = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await fetch("/api/fix-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uid: user.uid,
          userData: {
            email: userData.email,
            displayName: userData.displayName,
            photoURL: userData.photoURL,
            updatedAt: new Date().toISOString(),
          },
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("✅ User record updated successfully!");
      } else {
        setMessage("❌ Error: " + result.error);
      }
    } catch (error) {
      setMessage("❌ Error updating user record: " + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed bottom-4 right-4 bg-blue-500 text-white p-2 rounded-full shadow-lg hover:bg-blue-600 z-50"
        title="Fix User Record"
      >
        🔧
      </button>

      {isVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Fix User Record</h2>
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={fetchUserData}
                disabled={loading}
                className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 disabled:opacity-50"
              >
                {loading ? "Loading..." : "Fetch Current Data"}
              </button>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    UID (Read-only)
                  </label>
                  <input
                    type="text"
                    value={userData.uid}
                    readOnly
                    className="w-full p-2 border rounded bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={userData.displayName}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        displayName: e.target.value,
                      }))
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Photo URL
                  </label>
                  <input
                    type="url"
                    value={userData.photoURL}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        photoURL: e.target.value,
                      }))
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>

              <button
                onClick={updateUserRecord}
                disabled={loading || !userData.email}
                className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update User Record"}
              </button>

              {message && (
                <div
                  className={`p-3 rounded text-sm ${
                    message.includes("✅")
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
