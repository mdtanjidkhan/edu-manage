import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ড্যাশবোর্ডের URL আপনার প্রজেক্ট অনুযায়ী বদলে নিন
const DEMO_ACCOUNTS = {
  admin: {
    email: process.env.DEMO_ADMIN_EMAIL,
    password: process.env.DEMO_ADMIN_PASSWORD,
    redirectTo: "/dashboard",
  },
  teacher: {
    email: process.env.DEMO_TEACHER_EMAIL,
    password: process.env.DEMO_TEACHER_PASSWORD,
    redirectTo: "/dashboard",
  },
  student: {
    email: process.env.DEMO_STUDENT_EMAIL,
    password: process.env.DEMO_STUDENT_PASSWORD,
    redirectTo: "/dashboard",
  },
};

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const role = typeof body.role === "string" ? body.role : "";

    // শুধু admin, teacher, student ছাড়া আর কিছু মানা হবে না
    if (!Object.hasOwn(DEMO_ACCOUNTS, role)) {
      return NextResponse.json(
        { success: false, message: "Invalid demo role." },
        { status: 400 }
      );
    }

    const account = DEMO_ACCOUNTS[role];
    if (!account.email || !account.password) {
      console.error(`Demo account for "${role}" is not configured in env.`);
      return NextResponse.json(
        { success: false, message: "Demo is not available right now." },
        { status: 503 }
      );
    }

    // সার্ভারে সাইন-ইন, পাসওয়ার্ড ব্রাউজারে যায় না
    const authResponse = await auth.api.signInEmail({
      body: { email: account.email, password: account.password },
      asResponse: true,
    });

    if (!authResponse.ok) {
      console.error("Demo sign-in failed with status:", authResponse.status);
      return NextResponse.json(
        { success: false, message: "Demo login failed. Please try again." },
        { status: 500 }
      );
    }

    const result = NextResponse.json({ success: true, redirectTo: account.redirectTo });

    // Better Auth-এর session কুকি ব্রাউজারে পাঠানো
    authResponse.headers.getSetCookie().forEach((cookie) => {
      result.headers.append("set-cookie", cookie);
    });

    return result;
  } catch (error) {
    console.error("Demo login error:", error.message);
    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}