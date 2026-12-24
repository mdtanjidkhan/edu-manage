"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiBookOpen, FiShield, FiUser } from "react-icons/fi";

const ROLES = [
  {
    value: "admin",
    title: "Admin",
    Icon: FiShield,
    description: "নোটিশ, একাডেমিক ক্যালেন্ডার, ছাত্র-শিক্ষক ও পুরো স্কুলের তথ্য পরিচালনা।",
    iconClass: "bg-primary/10 text-primary",
  },
  {
    value: "teacher",
    title: "Teacher",
    Icon: FiBookOpen,
    description: "ক্লাস, উপস্থিতি ও ছাত্রদের নম্বর দেখার ড্যাশবোর্ড।",
    iconClass: "bg-secondary/10 text-secondary",
  },
  {
    value: "student",
    title: "Student",
    Icon: FiUser,
    description: "নিজের ফলাফল, নোটিশ ও একাডেমিক ক্যালেন্ডার দেখার ড্যাশবোর্ড।",
    iconClass: "bg-success/10 text-success",
  },
];

export default function LiveDemoPage() {
  const [loadingRole, setLoadingRole] = useState(null);

  const handleDemoLogin = async (role) => {
    setLoadingRole(role);
    try {
      const res = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await res.json();

      if (data.success) {
        // পুরো পেজ লোড করা হচ্ছে, যাতে নতুন session কুকি ঠিকভাবে ধরা পড়ে
        window.location.href = data.redirectTo;
        return;
      }
      toast.error(data.message || "Demo login failed.");
    } catch (err) {
      console.error("Demo login error:", err);
      toast.error("Server error occurred!");
    }
    setLoadingRole(null);
  };

  return (
    <div className="min-h-screen bg-base-200/40 py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-base-content tracking-tight">
            EduManage Live Demo
          </h1>
          <p className="text-sm sm:text-base text-base-content/70 mt-3 leading-relaxed">
            লগইন বা রেজিস্ট্রেশন ছাড়াই যেকোনো একটি role বেছে নিন। আসল ডাটাবেজের তথ্য দেখতে
            পারবেন, তবে কিছু যোগ, বদল বা মুছে ফেলা যাবে না।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ROLES.map(({ value, title, Icon, description, iconClass }) => (
            <div
              key={value}
              className="flex flex-col justify-between gap-6 rounded-2xl bg-base-100 border border-base-300 p-6"
            >
              <div className="space-y-4">
                <div className={`inline-flex rounded-xl p-3 ${iconClass}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-base-content">{title}</h2>
                  <p className="text-sm text-base-content/70 mt-1.5 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleDemoLogin(value)}
                disabled={loadingRole !== null}
                className="btn btn-primary rounded-xl text-white w-full"
              >
                {loadingRole === value ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  `${title} হিসেবে দেখুন`
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



