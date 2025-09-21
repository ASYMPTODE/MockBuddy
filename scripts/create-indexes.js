const admin = require("firebase-admin");

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`,
  });
}

const db = admin.firestore();

async function createIndexes() {
  try {
    console.log("Creating Firestore indexes...");

    // Create composite indexes for interviews collection
    const interviewsRef = db.collection("interviews");

    // Index for user interviews with timestamp
    await interviewsRef.doc("_index_placeholder_1").set({
      _indexFor: "userId_createdAt",
      _note: "Composite index: userId (ASC) + createdAt (DESC)",
    });

    // Index for public interviews
    await interviewsRef.doc("_index_placeholder_2").set({
      _indexFor: "isPublic_createdAt",
      _note: "Composite index: isPublic (ASC) + createdAt (DESC)",
    });

    // Create indexes for users collection
    const usersRef = db.collection("users");

    // Index for user search
    await usersRef.doc("_index_placeholder_1").set({
      _indexFor: "email_createdAt",
      _note: "Composite index: email (ASC) + createdAt (DESC)",
    });

    console.log("✅ Index placeholders created successfully!");
    console.log("\n📝 Manual steps required:");
    console.log("1. Go to Firebase Console > Firestore > Indexes");
    console.log("2. Create these composite indexes:");
    console.log(
      "   - Collection: interviews, Fields: userId (ASC) + createdAt (DESC)"
    );
    console.log(
      "   - Collection: interviews, Fields: isPublic (ASC) + createdAt (DESC)"
    );
    console.log(
      "   - Collection: users, Fields: email (ASC) + createdAt (DESC)"
    );
    console.log(
      "\n🗑️ After creating indexes, you can delete the placeholder documents."
    );
  } catch (error) {
    console.error("❌ Error creating indexes:", error);
  }
}

// Run if this file is executed directly
if (require.main === module) {
  createIndexes()
    .then(() => {
      console.log("Index creation process completed.");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Error:", error);
      process.exit(1);
    });
}

module.exports = { createIndexes };
