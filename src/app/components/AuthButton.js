"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session } = useSession();

  const buttonClass =
    "px-6 py-3 rounded-lg font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";

  if (session) {
    return (
      <div className="flex flex-col items-center gap-4">
        <p className="text-lg font-medium">Welcome, {session.user.name}</p>
        <button
          className={`${buttonClass} bg-red-500 text-white hover:bg-red-600`}
          onClick={() => signOut()}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button
      className={`${buttonClass} bg-indigo-600 text-white hover:bg-indigo-700`}
      onClick={() => signIn("google")}
    >
      Sign in with Google
    </button>
  );
}
