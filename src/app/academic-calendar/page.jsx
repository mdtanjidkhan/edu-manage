// "use client";

// import { useState } from "react";
// import { 
//   FiCalendar, 
//   FiSearch, 
//   FiDownload, 
//   FiPrinter, 
//   FiClock, 
//   FiFilter, 
//   FiAward, 
//   FiSmile, 
//   FiBookOpen, 
//   FiCheckCircle,
//   FiChevronRight
// } from "react-icons/fi";

// export default function AcademicCalendarPage() {
//   const [selectedYear, setSelectedYear] = useState("2026");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchTerm, setSearchTerm] = useState("");

//   // Academic Calendar Events Data
//   const calendarEvents = [
//     {
//       id: 1,
//       title: "নতুন শিক্ষাবর্ষের ক্লাস শুরু",
//       date: "২০২৬-০১-০১",
//       month: "January",
//       day: "বৃহস্পতিবার",
//       category: "Academic",
//       description: "সকল ক্লাসের নিয়মিত পাঠদান কার্যক্রম শুরু।"
//     },
//     {
//       id: 2,
//       title: "আন্তর্জাতিক মাতৃভাষা দিবস",
//       date: "২০২৬-০২-২১",
//       month: "February",
//       day: "শনিবার",
//       category: "Holiday",
//       description: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস উপলক্ষে বিদ্যালয় বন্ধ ও প্রাতঃফেরি।"
//     },
//     {
//       id: 3,
//       title: "প্রথম টিউটোরিয়াল পরীক্ষা",
//       date: "২০২৬-০৩-১৫",
//       month: "March",
//       day: "রবিবার",
//       category: "Exam",
//       description: "৬ষ্ঠ থেকে ১০ম শ্রেণীর ১ম টিউটোরিয়াল মূল্যায়ন পরীক্ষা।"
//     },
//     {
//       id: 4,
//       title: "স্বাধীনতা দিবস ও বার্ষিক ক্রীড়া প্রতিযোগিতা",
//       date: "২০২৬-০৩-২৬",
//       month: "March",
//       day: "বৃহস্পতিবার",
//       category: "Event",
//       description: "স্বাধীনতা দিবস উদযাপন এবং বার্ষিক ক্রীড়া প্রতিযোগিতার পুরস্কার বিতরণী।"
//     },
//     {
//       id: 5,
//       title: "পবিত্র ঈদুল ফিতরের ছুটি",
//       date: "২০২৬-০৪-০৫",
//       month: "April",
//       day: "রবিবার",
//       category: "Holiday",
//       description: "ঈদুল ফিতর উপলক্ষে ১০ দিনের সরকারি ছুটি।"
//     },
//     {
//       id: 6,
//       title: "অর্ধ-বার্ষিক পরীক্ষা (Mid-Term Exam)",
//       date: "২০২৬-০৬-১০",
//       month: "June",
//       day: "বুধবার",
//       category: "Exam",
//       description: "সকল শ্রেণীর অর্ধবার্ষিক পরীক্ষা শুরু।"
//     },
//     {
//       id: 7,
//       title: "পবিত্র ঈদুল আযহার ছুটি",
//       date: "২০২৬-০৬-২২",
//       month: "June",
//       day: "সোমবার",
//       category: "Holiday",
//       description: "ঈদুল আযহা উপলক্ষে বিদ্যালয় বন্ধ থাকবে।"
//     },
//     {
//       id: 8,
//       title: "জাতীয় শোক দিবস",
//       date: "২০২৬-০৮-১৫",
//       month: "August",
//       day: "শনিবার",
//       category: "Event",
//       description: "বঙ্গবন্ধু শেখ মুজিবুর রহমানের শাহাদাত বার্ষিকী পালিত হবে।"
//     },
//     {
//       id: 9,
//       title: "দ্বিতীয় টিউটোরিয়াল পরীক্ষা",
//       date: "২০২৬-০৯-২০",
//       month: "September",
//       day: "রবিবার",
//       category: "Exam",
//       description: "বার্ষিক পরীক্ষার পূর্বপ্রস্তুতি টিউটোরিয়াল মূল্যায়ন।"
//     },
//     {
//       id: 10,
//       title: "বার্ষিক পরীক্ষা (Final Examination)",
//       date: "২০২৬-১১-২০",
//       month: "November",
//       day: "শুক্রবার",
//       category: "Exam",
//       description: "চূড়ান্ত বার্ষিক মূল্যায়ন পরীক্ষা শুরু।"
//     },
//     {
//       id: 11,
//       title: "ফলাফল প্রকাশ ও নতুন ভর্তি কার্যক্রম",
//       date: "২০২৬-১২-২৫",
//       month: "December",
//       day: "শুক্রবার",
//       category: "Academic",
//       description: "বার্ষিক পরীক্ষার ফলাফল প্রকাশ এবং পরবর্তী বর্ষের ভর্তি নির্দেশিকা।"
//     }
//   ];

//   // Filtering Logic
//   const filteredEvents = calendarEvents.filter((event) => {
//     const matchesSearch =
//       event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.month.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesCategory =
//       selectedCategory === "All" || event.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   // Unique Months for Grouping View
//   const months = [...new Set(filteredEvents.map((e) => e.month))];

//   // Category Badge Helper
//   const getCategoryBadge = (category) => {
//     switch (category) {
//       case "Exam":
//         return <span className="badge badge-error badge-sm text-white font-semibold">পরীক্ষা</span>;
//       case "Holiday":
//         return <span className="badge badge-info badge-sm text-white font-semibold">ছুটি</span>;
//       case "Event":
//         return <span className="badge badge-secondary badge-sm text-white font-semibold">ইভেন্ট</span>;
//       default:
//         return <span className="badge badge-success badge-sm text-white font-semibold">একাডেমিক</span>;
//     }
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   return (
//     <div className="min-h-screen bg-base-200/50 py-10 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto space-y-8">

//         {/* --- PAGE HEADER --- */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-base-300 pb-6">
//           <div>
//             <span className="badge badge-primary badge-outline text-xs font-bold px-3 py-2 mb-2">
//               শিক্ষাবর্ষ {selectedYear}
//             </span>
//             <h1 className="text-3xl sm:text-4xl font-extrabold text-base-content flex items-center gap-2.5">
//               <FiCalendar className="text-primary" /> একাডেমিক ক্যালেন্ডার
//             </h1>
//             <p className="text-xs sm:text-sm text-base-content/70 mt-2">
//               মেসড়া উচ্চ বিদ্যালয়ের বার্ষিক পাঠদান, পরীক্ষা ও ছুটির সম্পূর্ণ সময়সূচী।
//             </p>
//           </div>

//           {/* Print & Download Buttons */}
//           <div className="flex items-center gap-2">
//             <button
//               onClick={handlePrint}
//               className="btn btn-outline btn-sm rounded-xl gap-2 text-xs font-semibold"
//             >
//               <FiPrinter size={15} /> প্রিন্ট করুন
//             </button>
//             <button
//               onClick={() => alert("ক্যালেন্ডার ডাউনলোড লিংক তৈরি হচ্ছে...")}
//               className="btn btn-primary btn-sm rounded-xl gap-2 text-xs font-semibold text-white shadow-md shadow-primary/20"
//             >
//               <FiDownload size={15} /> PDF ডাউনলোড
//             </button>
//           </div>
//         </div>

//         {/* --- STATS SUMMARY CARDS --- */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
//           <div className="bg-base-100 border border-base-300 p-4 rounded-2xl flex items-center gap-3 shadow-xs">
//             <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
//               <FiBookOpen size={20} />
//             </div>
//             <div>
//               <p className="text-[11px] text-base-content/60 font-medium">মোট কর্মদিবস</p>
//               <p className="text-lg font-bold text-base-content">২২০ দিন</p>
//             </div>
//           </div>

//           <div className="bg-base-100 border border-base-300 p-4 rounded-2xl flex items-center gap-3 shadow-xs">
//             <div className="p-3 bg-error/10 text-error rounded-xl shrink-0">
//               <FiAward size={20} />
//             </div>
//             <div>
//               <p className="text-[11px] text-base-content/60 font-medium">পরীক্ষা সমূহ</p>
//               <p className="text-lg font-bold text-error">০৪ টি</p>
//             </div>
//           </div>

//           <div className="bg-base-100 border border-base-300 p-4 rounded-2xl flex items-center gap-3 shadow-xs">
//             <div className="p-3 bg-info/10 text-info rounded-xl shrink-0">
//               <FiClock size={20} />
//             </div>
//             <div>
//               <p className="text-[11px] text-base-content/60 font-medium">সাধারণ ছুটি</p>
//               <p className="text-lg font-bold text-info">৬৫ দিন</p>
//             </div>
//           </div>

//           <div className="bg-base-100 border border-base-300 p-4 rounded-2xl flex items-center gap-3 shadow-xs">
//             <div className="p-3 bg-secondary/10 text-secondary rounded-xl shrink-0">
//               <FiSmile size={20} />
//             </div>
//             <div>
//               <p className="text-[11px] text-base-content/60 font-medium">বিশেষ ইভেন্ট</p>
//               <p className="text-lg font-bold text-secondary">০৮ টি</p>
//             </div>
//           </div>
//         </div>

//         {/* --- SEARCH & FILTER CONTROLS --- */}
//         <div className="bg-base-100 border border-base-300 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
//           {/* Search Bar */}
//           <div className="relative w-full md:w-80">
//             <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={17} />
//             <input
//               type="text"
//               placeholder="ইভেন্ট বা ছুটির নাম দিয়ে খুঁজুন..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="input input-bordered w-full pl-10 rounded-xl text-xs focus:outline-none focus:border-primary"
//             />
//           </div>

//           {/* Category Filter Buttons */}
//           <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
//             {[
//               { label: "সব বিষয়", value: "All" },
//               { label: "পরীক্ষা", value: "Exam" },
//               { label: "ছুটি", value: "Holiday" },
//               { label: "ইভেন্ট", value: "Event" },
//               { label: "একাডেমিক", value: "Academic" }
//             ].map((cat) => (
//               <button
//                 key={cat.value}
//                 onClick={() => setSelectedCategory(cat.value)}
//                 className={`btn btn-xs sm:btn-sm rounded-xl font-medium whitespace-nowrap transition-all ${
//                   selectedCategory === cat.value
//                     ? "btn-primary text-white"
//                     : "btn-ghost text-base-content/70 hover:bg-base-200"
//                 }`}
//               >
//                 {cat.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* --- MONTH-WISE TIMELINE LIST --- */}
//         {filteredEvents.length === 0 ? (
//           <div className="bg-base-100 border border-base-300 rounded-2xl p-12 text-center text-base-content/60 space-y-2">
//             <FiCalendar size={36} className="mx-auto text-base-content/30" />
//             <p className="font-semibold text-sm">কোনো একাডেমিক ইভেন্ট পাওয়া যায়নি।</p>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {months.map((month) => {
//               const monthEvents = filteredEvents.filter((e) => e.month === month);

//               return (
//                 <div key={month} className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-xs space-y-4">
//                   {/* Month Title Header */}
//                   <div className="flex items-center gap-2 border-b border-base-200 pb-2">
//                     <FiChevronRight className="text-primary" size={18} />
//                     <h2 className="text-lg font-bold text-base-content">{month} {selectedYear}</h2>
//                     <span className="text-xs text-base-content/50 font-normal">
//                       ({monthEvents.length} টি ইভেন্ট)
//                     </span>
//                   </div>

//                   {/* Events Items List */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     {monthEvents.map((event) => (
//                       <div
//                         key={event.id}
//                         className="p-4 rounded-xl border border-base-200 bg-base-200/20 hover:border-primary/40 transition-all space-y-2 flex flex-col justify-between"
//                       >
//                         <div>
//                           <div className="flex items-center justify-between gap-2 mb-1.5">
//                             <span className="text-xs font-extrabold text-primary flex items-center gap-1">
//                               <FiCalendar size={13} /> {event.date} ({event.day})
//                             </span>
//                             {getCategoryBadge(event.category)}
//                           </div>
//                           <h3 className="font-bold text-sm text-base-content">{event.title}</h3>
//                           <p className="text-xs text-base-content/70 mt-2 line-clamp-2">
//                             {event.description}
//                           </p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }




"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FiAlertCircle,
  FiAward,
  FiBookOpen,
  FiCalendar,
  FiPrinter,
  FiRefreshCw,
  FiSearch,
  FiStar,
  FiSun,
} from "react-icons/fi";

const API = process.env.NEXT_PUBLIC_SERVER_SITE_URL;
const DAY_MS = 86400000;

// ---------- ধরন অনুযায়ী লেবেল, আইকন ও রং ----------
const TYPES = {
  Academic: {
    label: "একাডেমিক",
    Icon: FiBookOpen,
    badge: "bg-success/10 text-success",
    bar: "bg-success",
    chip: "text-success",
  },
  Exam: {
    label: "পরীক্ষা",
    Icon: FiAward,
    badge: "bg-error/10 text-error",
    bar: "bg-error",
    chip: "text-error",
  },
  Holiday: {
    label: "ছুটি",
    Icon: FiSun,
    badge: "bg-info/10 text-info",
    bar: "bg-info",
    chip: "text-info",
  },
  Event: {
    label: "ইভেন্ট",
    Icon: FiStar,
    badge: "bg-secondary/10 text-secondary",
    bar: "bg-secondary",
    chip: "text-secondary",
  },
};

const FILTERS = [
  { value: "All", label: "সব" },
  { value: "Exam", label: "পরীক্ষা" },
  { value: "Holiday", label: "ছুটি" },
  { value: "Event", label: "ইভেন্ট" },
  { value: "Academic", label: "একাডেমিক" },
];

// ---------- তারিখের helper ("2027-02-21" ফরম্যাট) ----------
const toDate = (value) => new Date(`${value}T00:00:00Z`);

const bn = (value, options) =>
  toDate(value).toLocaleDateString("bn-BD", { timeZone: "UTC", ...options });

const bnNumber = (n) => Number(n).toLocaleString("bn-BD");

const daysBetween = (from, to) => Math.round((toDate(to) - toDate(from)) / DAY_MS);

const durationOf = (event) => daysBetween(event.startDate, event.endDate) + 1;

// আজকের তারিখ (ডিভাইসের সময় অনুযায়ী) YYYY-MM-DD
const todayString = () => new Date().toLocaleDateString("en-CA");

// ছুটির মোট দিন (একই দিন দুবার গোনা হবে না)
const countHolidayDays = (events) => {
  const days = new Set();
  events
    .filter((e) => e.type === "Holiday")
    .forEach((e) => {
      const total = Math.min(durationOf(e), 366);
      for (let i = 0; i < total; i++) {
        days.add(new Date(toDate(e.startDate).getTime() + i * DAY_MS).toISOString().slice(0, 10));
      }
    });
  return days.size;
};

// তারিখের লেখা: এক দিন হলে "২১ ফেব্রুয়ারি ২০২৭, রবিবার", একাধিক হলে "১০ জুন - ১৮ জুন ২০২৭"
const formatRange = (event) => {
  if (event.startDate === event.endDate) {
    return bn(event.startDate, { day: "numeric", month: "long", year: "numeric", weekday: "long" });
  }
  return `${bn(event.startDate, { day: "numeric", month: "long" })} - ${bn(event.endDate, {
    day: "numeric",
    month: "long",
    year: "numeric",
  })}`;
};

const getStatus = (event, today) => {
  if (today < event.startDate) return "upcoming";
  if (today > event.endDate) return "past";
  return "ongoing";
};

export default function AcademicCalendarPage() {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 1, currentYear, currentYear + 1].map(String);

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // ---------- ডাটাবেজ থেকে ডাটা আনা ----------
  const loadEvents = useCallback(async (year, signal) => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`${API}/api/calendar?year=${year}`, { signal });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Request failed");
      setEvents(data.events || []);
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("Calendar load error:", err);
      setError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadEvents(selectedYear, controller.signal);
    return () => controller.abort();
  }, [selectedYear, loadEvents]);

  const today = todayString();

  // ---------- পরিসংখ্যান (ডাটা থেকেই হিসাব হয়) ----------
  const stats = useMemo(
    () => ({
      total: events.length,
      exams: events.filter((e) => e.type === "Exam").length,
      holidayDays: countHolidayDays(events),
      specials: events.filter((e) => e.type === "Event").length,
    }),
    [events]
  );

  const nextEvent = useMemo(
    () => events.find((e) => e.endDate >= today) || null,
    [events, today]
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: events.length };
    events.forEach((e) => {
      counts[e.type] = (counts[e.type] || 0) + 1;
    });
    return counts;
  }, [events]);

  // ---------- ফিল্টার ও মাস অনুযায়ী ভাগ ----------
  const groups = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = events.filter((event) => {
      const matchesCategory = selectedCategory === "All" || event.type === selectedCategory;
      if (!matchesCategory) return false;
      if (!term) return true;

      const monthName = bn(event.startDate, { month: "long" }).toLowerCase();
      return (
        event.title.toLowerCase().includes(term) ||
        (event.description || "").toLowerCase().includes(term) ||
        monthName.includes(term)
      );
    });

    const map = new Map();
    filtered.forEach((event) => {
      const key = event.startDate.slice(0, 7); // "2027-06"
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(event);
    });

    return [...map.entries()].map(([key, items]) => ({ key, items }));
  }, [events, selectedCategory, searchTerm]);

  const nextLabel = () => {
    if (!nextEvent) return "";
    if (getStatus(nextEvent, today) === "ongoing") return "এখন চলছে";
    const left = daysBetween(today, nextEvent.startDate);
    return left === 0 ? "আজ" : `${bnNumber(left)} দিন পরে`;
  };

  return (
    <div className="min-h-screen bg-base-200/40 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* ===== হেডার ===== */}
        <header className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-base-content tracking-tight">
                একাডেমিক ক্যালেন্ডার {bnNumber(selectedYear).replace(/,/g, "")}
              </h1>
              <p className="text-sm text-base-content/70 mt-3 max-w-prose leading-relaxed">
                মেসড়া উচ্চ বিদ্যালয়ের পাঠদান, পরীক্ষা ও ছুটির তারিখ এক জায়গায়।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="শিক্ষাবর্ষ বাছাই করুন"
                className="select select-bordered select-sm rounded-xl font-semibold"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    শিক্ষাবর্ষ {bnNumber(y).replace(/,/g, "")}
                  </option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="btn btn-primary btn-sm rounded-xl gap-2 text-white"
              >
                <FiPrinter size={15} /> প্রিন্ট বা PDF সেভ
              </button>
            </div>
          </div>

          {/* পরবর্তী ইভেন্ট */}
          <div className="lg:col-span-2 rounded-2xl bg-base-content text-base-100 p-6 flex flex-col justify-between gap-5 min-h-44 print:border print:border-base-300 print:bg-white print:text-base-content">
            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-3 w-24 rounded bg-base-100/20" />
                <div className="h-6 w-4/5 rounded bg-base-100/20" />
                <div className="h-3 w-1/2 rounded bg-base-100/20" />
              </div>
            ) : nextEvent ? (
              <>
                <div>
                  <p className="text-xs font-semibold opacity-70">পরবর্তী ইভেন্ট</p>
                  <h2 className="text-xl font-bold mt-2 leading-snug">{nextEvent.title}</h2>
                  <p className="text-sm opacity-80 mt-2">{formatRange(nextEvent)}</p>
                </div>
                <p className="text-3xl font-extrabold">{nextLabel()}</p>
              </>
            ) : (
              <div className="my-auto">
                <p className="font-bold text-lg">সামনে কোনো ইভেন্ট নেই</p>
                <p className="text-sm opacity-70 mt-1">
                  নতুন ইভেন্ট যোগ হলে এখানে দেখা যাবে।
                </p>
              </div>
            )}
          </div>
        </header>

        {/* ===== পরিসংখ্যান ===== */}
        {!loading && !error && events.length > 0 && (
          <section
            aria-label="সারসংক্ষেপ"
            className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-base-300 border border-base-300"
          >
            {[
              { label: "মোট ইভেন্ট", value: `${bnNumber(stats.total)} টি`, color: "text-base-content" },
              { label: "পরীক্ষা", value: `${bnNumber(stats.exams)} টি`, color: "text-error" },
              { label: "ছুটি", value: `${bnNumber(stats.holidayDays)} দিন`, color: "text-info" },
              { label: "বিশেষ ইভেন্ট", value: `${bnNumber(stats.specials)} টি`, color: "text-secondary" },
            ].map((item) => (
              <div key={item.label} className="bg-base-100 px-5 py-4">
                <p className="text-xs text-base-content/60">{item.label}</p>
                <p className={`text-2xl font-extrabold mt-1 ${item.color}`}>{item.value}</p>
              </div>
            ))}
          </section>
        )}

        {/* ===== সার্চ ও ফিল্টার ===== */}
        <section className="space-y-3 print:hidden">
          <div className="relative">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40"
              size={17}
            />
            <input
              type="search"
              placeholder="ইভেন্ট, ছুটি বা মাসের নাম দিয়ে খুঁজুন"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input input-bordered w-full pl-11 rounded-xl text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FILTERS.map((f) => {
              const active = selectedCategory === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setSelectedCategory(f.value)}
                  aria-pressed={active}
                  className={`btn btn-sm rounded-full whitespace-nowrap font-medium ${
                    active
                      ? "btn-primary text-white"
                      : "btn-ghost border border-base-300 text-base-content/70"
                  }`}
                >
                  {f.label}
                  <span className={`text-xs ${active ? "opacity-80" : "opacity-50"}`}>
                    {bnNumber(categoryCounts[f.value] || 0)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===== মূল তালিকা ===== */}
        {loading ? (
          <div className="space-y-4" aria-busy="true">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-base-100 border border-base-300 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-base-100 border border-error/30 p-10 text-center space-y-3">
            <FiAlertCircle size={32} className="mx-auto text-error" />
            <p className="font-bold text-base-content">ক্যালেন্ডার লোড করা যায়নি</p>
            <p className="text-sm text-base-content/60">
              ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।
            </p>
            <button
              onClick={() => loadEvents(selectedYear)}
              className="btn btn-outline btn-sm rounded-xl gap-2"
            >
              <FiRefreshCw size={14} /> আবার চেষ্টা করুন
            </button>
          </div>
        ) : groups.length === 0 ? (
          <div className="rounded-2xl bg-base-100 border border-base-300 p-12 text-center space-y-2">
            <FiCalendar size={34} className="mx-auto text-base-content/30" />
            <p className="font-bold text-base-content">
              {events.length === 0
                ? `${bnNumber(selectedYear).replace(/,/g, "")} সালের কোনো ইভেন্ট এখনো যোগ হয়নি`
                : "খোঁজা ইভেন্টটি পাওয়া যায়নি"}
            </p>
            {events.length > 0 && (
              <p className="text-sm text-base-content/60">অন্য শব্দ লিখে বা ফিল্টার বদলে দেখুন।</p>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {groups.map(({ key, items }) => (
              <section key={key} className="grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-3 md:gap-6">
                {/* মাসের নাম */}
                <div className="md:sticky md:top-6 self-start">
                  <h2 className="text-lg font-extrabold text-base-content">
                    {bn(`${key}-01`, { month: "long" })}
                  </h2>
                  <p className="text-xs text-base-content/50 mt-0.5">
                    {bn(`${key}-01`, { year: "numeric" })} · {bnNumber(items.length)} টি
                  </p>
                </div>

                {/* ইভেন্টের সারি */}
                <ul className="space-y-3">
                  {items.map((event) => {
                    const type = TYPES[event.type] || TYPES.Academic;
                    const status = getStatus(event, today);
                    const days = durationOf(event);

                    return (
                      <li
                        key={event._id}
                        className={`relative flex gap-4 rounded-2xl bg-base-100 border border-base-300 p-4 pl-5 overflow-hidden break-inside-avoid ${
                          status === "past" ? "opacity-60 print:opacity-100" : ""
                        }`}
                      >
                        <span
                          className={`absolute left-0 top-0 bottom-0 w-1.5 ${type.bar}`}
                          aria-hidden="true"
                        />

                        {/* তারিখের ঘর */}
                        <div className="shrink-0 w-14 text-center">
                          <p className="text-2xl font-extrabold leading-none text-base-content">
                            {bn(event.startDate, { day: "numeric" })}
                          </p>
                          <p className="text-xs text-base-content/60 mt-1">
                            {bn(event.startDate, { month: "short" })}
                          </p>
                        </div>

                        {/* বিবরণ */}
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${type.badge}`}
                            >
                              <type.Icon size={12} /> {type.label}
                            </span>
                            {days > 1 && (
                              <span className="text-xs text-base-content/60">
                                {bnNumber(days)} দিন
                              </span>
                            )}
                            {status === "ongoing" && (
                              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white print:hidden">
                                চলছে
                              </span>
                            )}
                          </div>

                          <h3 className="font-bold text-base text-base-content leading-snug">
                            {event.title}
                          </h3>
                          <p className="text-xs text-base-content/60">{formatRange(event)}</p>
                          {event.description && (
                            <p className="text-sm text-base-content/75 leading-relaxed">
                              {event.description}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}