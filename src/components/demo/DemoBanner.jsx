"use client";

import { useState } from "react";
import { FiEye } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

export default function DemoBanner() {
  const { data: session } = authClient.useSession();
  const [leaving, setLeaving] = useState(false);

  // শুধু demo ইউজারের জন্য দেখাবে
  if (!session?.user?.isDemo) return null;

  const handleExit = async () => {
    setLeaving(true);
    try {
      await authClient.signOut();
    } finally {
      window.location.href = "/live-demo";
    }
  };

  return (
    <div className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-2 bg-warning px-4 py-2 text-warning-content">
      <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
        <FiEye size={16} className="shrink-0" />
        আপনি Read-Only Demo Mode-এ আছেন। শুধু দেখা যাবে, কোনো পরিবর্তন করা যাবে না।
      </p>
      <button
        onClick={handleExit}
        disabled={leaving}
        className="btn btn-xs btn-neutral rounded-lg"
      >
        {leaving ? "বের হচ্ছে..." : "Demo থেকে বের হন"}
      </button>
    </div>
  );
}