"use client";

import { UserProfile } from "@clerk/nextjs";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-lichen">Account</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mist">Your Profile</h1>
      </div>

      <div className="flex justify-center">
        <UserProfile
          appearance={{
            variables: {
              colorPrimary: "#9FC131",
              colorBackground: "#1C2B20",
              colorText: "#EDF2E9",
            },
          }}
        />
      </div>
    </div>
  );
}
