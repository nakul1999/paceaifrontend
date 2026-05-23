"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const userId = searchParams.get("user_id");

    if (userId) {
      localStorage.setItem("paceai_user_id", userId);
    }

    router.push("/dashboard");
  }, [router, searchParams]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      Connecting Strava...
    </main>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
          Connecting Strava...
        </main>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  );
}