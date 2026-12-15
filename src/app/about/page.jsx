

import React from 'react';

const AboutUs = () => {
  return (
    <div className="bg-base-200 min-h-screen">
      {/* Top Banner - Integrated into page background */}
      <div className="py-12 bg-base-300 text-center border-b border-base-300">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-base-content">
            About Our School
          </h1>
          <p className="text-base-content/70 text-lg">
            Building a brighter future through excellence in education, discipline, and moral values.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 space-y-12 max-w-6xl">
        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card bg-base-100 shadow-lg border-t-4 border-primary">
            <div className="card-body">
              <h2 className="card-title text-2xl text-primary mb-2">
                <span>🎯</span> Our Mission
              </h2>
              <p className="text-base-content/80 leading-relaxed">
                To empower students with critical thinking, ethical leadership, and academic excellence, ensuring they become responsible citizens in a rapidly changing world.
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg border-t-4 border-secondary">
            <div className="card-body">
              <h2 className="card-title text-2xl text-secondary mb-2">
                <span>👁️</span> Our Vision
              </h2>
              <p className="text-base-content/80 leading-relaxed">
                To be a premier educational institution recognized for fostering innovation, holistic development, and a passion for lifelong learning among all learners.
              </p>
            </div>
          </div>
        </div>

        {/* Principal's Message Section */}
        <div className="card lg:card-side bg-base-100 shadow-lg overflow-hidden">
          <figure className="lg:w-1/3 bg-base-300">
            <img 
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" 
              alt="Principal" 
              className="w-full h-full object-cover min-h-[260px]"
            />
          </figure>
          <div className="card-body lg:w-2/3 justify-center">
            <div className="badge badge-primary badge-outline mb-2">Message</div>
            <h2 className="card-title text-3xl mb-2">Principal's Message</h2>
            <p className="text-base-content/80 italic mb-4">
              "Education is not just about learning facts, but training the mind to think. We focus on nurturing every child's unique talents and character."
            </p>
            <div>
              <p className="font-bold text-lg text-primary">Dr. Alexander Wright</p>
              <p className="text-sm text-base-content/60">Principal, ABC Model High School</p>
            </div>
          </div>
        </div>

        {/* School Statistics Section */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-6">School at a Glance</h2>
          <div className="stats stats-vertical lg:stats-horizontal shadow-lg w-full bg-base-100">
            <div className="stat text-center lg:text-left">
              <div className="stat-title">Total Students</div>
              <div className="stat-value text-primary">1,200+</div>
              <div className="stat-desc">Enrolled across all classes</div>
            </div>

            <div className="stat text-center lg:text-left">
              <div className="stat-title">Expert Teachers</div>
              <div className="stat-value text-secondary">45+</div>
              <div className="stat-desc">Qualified & Experienced</div>
            </div>

            <div className="stat text-center lg:text-left">
              <div className="stat-title">Academic Success</div>
              <div className="stat-value text-accent">98.5%</div>
              <div className="stat-desc">Pass rate in board exams</div>
            </div>

            <div className="stat text-center lg:text-left">
              <div className="stat-title">Classrooms</div>
              <div className="stat-value">30+</div>
              <div className="stat-desc">Smart & Digitalized</div>
            </div>
          </div>
        </div>

        {/* Why Choose Us & Academic Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Why Choose Us */}
          <div className="bg-base-100 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">Why Choose Us?</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="badge badge-success badge-sm mt-1">✓</span>
                <div>
                  <h4 className="font-semibold">Digital Classrooms</h4>
                  <p className="text-sm text-base-content/70">Multimedia technology for interactive learning.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="badge badge-success badge-sm mt-1">✓</span>
                <div>
                  <h4 className="font-semibold">Modern Science & Computer Labs</h4>
                  <p className="text-sm text-base-content/70">Fully equipped for hands-on practical training.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="badge badge-success badge-sm mt-1">✓</span>
                <div>
                  <h4 className="font-semibold">Extracurricular Activities</h4>
                  <p className="text-sm text-base-content/70">Sports, debate, cultural club, and scouting.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Academic Information */}
          <div className="bg-base-100 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-secondary">Academic Structure</h2>
            <div className="space-y-4">
              <div className="p-4 bg-base-200 rounded-lg">
                <h4 className="font-bold">Junior Secondary Level</h4>
                <p className="text-sm text-base-content/70">Class 6 to Class 8 (General Curriculum)</p>
              </div>
              <div className="p-4 bg-base-200 rounded-lg">
                <h4 className="font-bold">Secondary Level (SSC)</h4>
                <p className="text-sm text-base-content/70">Class 9 & 10 (Science, Humanities, Business Studies)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;


// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Shield, GraduationCap, UserCheck, ArrowRight, Lock } from "lucide-react";
// import toast from "react-hot-toast";

// export default function LiveDemoPage() {
//   const [loadingRole, setLoadingRole] = useState(null);
//   const router = useRouter();

//   const handleDemoLogin = async (role) => {
//     setLoadingRole(role);
//     try {
//       // যেহেতু এটি লগইন রুট, তাই এখানে কোনো Authorization টোকেনের প্রয়োজন নেই
//       const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_SITE_URL}/api/demo/login`, {
//         method: "POST",
//         headers: { 
//           "Content-Type": "application/json" 
//         },
//         body: JSON.stringify({ role }),
//       });

//       const data = await res.json();

//       if (res.ok && data.success) {
//         // ১. LocalStorage এবং Cookie দুটোতেই টোকেন সেভ করুন
//         localStorage.setItem("edumanage_demo_token", data.token);
//         localStorage.setItem("edumanage_demo_user", JSON.stringify(data.user));
//         document.cookie = `edumanage_demo_token=${data.token}; path=/; max-age=7200;`;

//         toast.success(`Entered Demo as ${role.toUpperCase()}!`);

//         // ২. সংশ্লিষ্ট ড্যাশবোর্ডে রিডাইরেক্ট করুন
//         if (role === "admin") router.push("/dashboard/admin");
//         else if (role === "teacher") router.push("/dashboard/teacher");
//         else router.push("/dashboard/student");
//       } else {
//         toast.error(data.message || "Failed to start demo session.");
//       }
//     } catch (error) {
//       console.error("Demo login error:", error);
//       toast.error("Server connection error.");
//     } finally {
//       setLoadingRole(null);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
//       {/* Background Ambient Glows */}
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-4xl w-full space-y-8 relative z-10">
        
//         {/* Header */}
//         <div className="text-center space-y-3">
//           <Link href="/" className="text-2xl font-black tracking-tight text-white inline-block">
//             Edu<span className="text-purple-400">Manage</span>
//           </Link>
//           <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider">
//             <Lock className="w-3.5 h-3.5" /> Read-Only Live Demo Mode
//           </div>
//           <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
//             Explore EduManage Live
//           </h1>
//           <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
//             Select any role below to instantly experience the fully-functional school management system with real database records. No password required.
//           </p>
//         </div>

//         {/* Role Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
//           {/* Admin Role Card */}
//           <div 
//             onClick={() => handleDemoLogin("admin")}
//             className="group bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 rounded-3xl p-6 shadow-xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
//           >
//             <div className="space-y-4">
//               <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition">
//                 <Shield className="w-6 h-6" />
//               </div>
//               <h2 className="text-xl font-bold text-white">Admin Portal</h2>
//               <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
//                 Full system oversight, teacher & student management, fee approvals, financial summaries, notices, and institutional configurations.
//               </p>
//             </div>
//             <div className="pt-6 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-purple-300">
//               <span>{loadingRole === 'admin' ? 'Launching...' : 'Explore as Admin'}</span>
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
//             </div>
//           </div>

//           {/* Teacher Role Card */}
//           <div 
//             onClick={() => handleDemoLogin("teacher")}
//             className="group bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-3xl p-6 shadow-xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
//           >
//             <div className="space-y-4">
//               <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center group-hover:scale-110 transition">
//                 <UserCheck className="w-6 h-6" />
//               </div>
//               <h2 className="text-xl font-bold text-white">Teacher Portal</h2>
//               <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
//                 Class routines, student attendance tracking, academic grade publishing, homework assignments, and departmental notes.
//               </p>
//             </div>
//             <div className="pt-6 flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
//               <span>{loadingRole === 'teacher' ? 'Launching...' : 'Explore as Teacher'}</span>
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
//             </div>
//           </div>

//           {/* Student Role Card */}
//           <div 
//             onClick={() => handleDemoLogin("student")}
//             className="group bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 shadow-xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
//           >
//             <div className="space-y-4">
//               <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center group-hover:scale-110 transition">
//                 <GraduationCap className="w-6 h-6" />
//               </div>
//               <h2 className="text-xl font-bold text-white">Student Portal</h2>
//               <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
//                 Personal fee portal, bKash payment history, digital library access, academic results, attendance records, and notices.
//               </p>
//             </div>
//             <div className="pt-6 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
//               <span>{loadingRole === 'student' ? 'Launching...' : 'Explore as Student'}</span>
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
//             </div>
//           </div>

//         </div>

//         {/* Footer Note */}
//         <div className="text-center text-xs text-slate-500 pt-4">
//           Protected by EduManage Security Gateway. All mutation requests are disabled in demo mode.
//         </div>

//       </div>
//     </div>
//   );
// }







// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   Shield,
//   GraduationCap,
//   UserCheck,
//   ArrowRight,
//   Lock,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const DEMO_ROLES = [
//   {
//     role: "admin",
//     title: "Admin Portal",
//     description:
//       "Full system oversight, teacher & student management, fee approvals, financial summaries, notices, and institutional configurations.",
//     icon: Shield,
//     color: "purple",
//   },
//   {
//     role: "teacher",
//     title: "Teacher Portal",
//     description:
//       "Class routines, student attendance tracking, academic grade publishing, homework assignments, and departmental notes.",
//     icon: UserCheck,
//     color: "indigo",
//   },
//   {
//     role: "student",
//     title: "Student Portal",
//     description:
//       "Personal fee portal, digital library access, academic results, attendance records, and notices.",
//     icon: GraduationCap,
//     color: "blue",
//   },
// ];

// export default function LiveDemoPage() {
//   const [loadingRole, setLoadingRole] = useState(null);
//   const router = useRouter();

//   const handleDemoLogin = async (role) => {
//     if (loadingRole) return;

//     setLoadingRole(role);

//     try {
//       const serverUrl = process.env.NEXT_PUBLIC_SERVER_SITE_URL;

//       if (!serverUrl) {
//         throw new Error("Backend server URL is not configured.");
//       }

//       const res = await fetch(`${serverUrl}/api/demo/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ role }),
//       });

//       const data = await res.json();

//       if (!res.ok || !data.success || !data.token) {
//         throw new Error(data.message || "Failed to start demo session.");
//       }

//       // Temporary token storage.
//       // Replace with HttpOnly cookie flow when backend supports it.
//       localStorage.setItem("edumanage_demo_token", data.token);
//       localStorage.setItem(
//         "edumanage_demo_user",
//         JSON.stringify(data.user)
//       );

     
// document.cookie = `edumanage_demo_token=${data.token}; path=/; max-age=7200;`;
//       toast.success(`Entered Demo as ${role.toUpperCase()}!`);

//       const dashboardRoutes = {
//         admin: "/dashboard/admin",
//         teacher: "/dashboard/teacher",
//         student: "/dashboard/student",
//       };

//       router.push(dashboardRoutes[role]);
//     } catch (error) {
//       console.error("Demo login error:", error.message);
//       toast.error(error.message || "Server connection error.");
//       setLoadingRole(null);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-4xl w-full space-y-8 relative z-10">
//         <div className="text-center space-y-3">
//           <Link
//             href="/"
//             className="text-2xl font-black tracking-tight text-white inline-block"
//           >
//             Edu<span className="text-purple-400">Manage</span>
//           </Link>

//           <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider">
//             <Lock className="w-3.5 h-3.5" />
//             Read-Only Live Demo Mode
//           </div>

//           <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
//             Explore EduManage Live
//           </h1>

//           <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
//             Select any role below to experience EduManage.
//             Explore real database records with restricted,
//             read-only access. No password required.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
//           {DEMO_ROLES.map((item) => {
//             const Icon = item.icon;
//             const isLoading = loadingRole === item.role;
//             const isDisabled = loadingRole !== null;

//             const colors = {
//               purple: {
//                 border: "hover:border-purple-500/50",
//                 icon: "bg-purple-600/20 text-purple-400 border-purple-500/30",
//                 text: "text-purple-400 group-hover:text-purple-300",
//               },
//               indigo: {
//                 border: "hover:border-indigo-500/50",
//                 icon: "bg-indigo-600/20 text-indigo-400 border-indigo-500/30",
//                 text: "text-indigo-400 group-hover:text-indigo-300",
//               },
//               blue: {
//                 border: "hover:border-blue-500/50",
//                 icon: "bg-blue-600/20 text-blue-400 border-blue-500/30",
//                 text: "text-blue-400 group-hover:text-blue-300",
//               },
//             };

//             const style = colors[item.color];

//             return (
//               <button
//                 key={item.role}
//                 type="button"
//                 disabled={isDisabled}
//                 onClick={() => handleDemoLogin(item.role)}
//                 className={`group text-left bg-slate-900/80 border border-slate-800 ${style.border} rounded-3xl p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0`}
//               >
//                 <div className="space-y-4">
//                   <div
//                     className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition ${style.icon} group-hover:scale-110`}
//                   >
//                     <Icon className="w-6 h-6" />
//                   </div>

//                   <h2 className="text-xl font-bold text-white">
//                     {item.title}
//                   </h2>

//                   <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
//                     {item.description}
//                   </p>
//                 </div>

//                 <div
//                   className={`pt-6 flex items-center justify-between text-xs font-semibold ${style.text}`}
//                 >
//                   <span>
//                     {isLoading
//                       ? "Launching..."
//                       : `Explore as ${item.role}`}
//                   </span>

//                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
//                 </div>
//               </button>
//             );
//           })}
//         </div>

//         <div className="text-center text-xs text-slate-500 pt-4">
//           Protected by EduManage Security Gateway.
//           All mutation requests are disabled in demo mode.
//         </div>
//       </div>
//     </div>
//   );
// }
