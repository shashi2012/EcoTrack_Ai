"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";

// Fires once per session when a signed-in user loads the app, ensuring a
// matching User document exists in MongoDB (clerkId stored as the link).
export default function SyncUser() {
  const { isSignedIn } = useUser();

  useEffect(() => {
    if (isSignedIn) {
      fetch("/api/user", { method: "POST" }).catch(() => {});
    }
  }, [isSignedIn]);

  return null;
}
