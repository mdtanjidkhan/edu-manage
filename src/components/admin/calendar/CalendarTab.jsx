"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
  FiCalendar,
  FiEdit3,
  FiTrash2,
  FiAlertTriangle,
} from "react-icons/fi";
import CalendarForm from "./CalendarForm";

const API = process.env.NEXT_PUBLIC_SERVER_SITE_URL;

const TYPE_BADGE = {
  Exam: "badge-error",
  Holiday: "badge-info",
  Event: "badge-secondary",
  Academic: "badge-success",
};

const emptyForm = (year) => ({
  title: "",
  type: "Event",
  startDate: "",
  endDate: "",
  academicYear: year,
  description: "",
});

// "2027-02-21" -> "21 Feb 2027" (timezone গোলমাল এড়াতে UTC)
const formatDate = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function CalendarTab() {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2].map(String);

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [formData, setFormData] = useState(emptyForm(String(currentYear)));

  // Fetch events (public API, তাই token লাগে না)
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/calendar?year=${selectedYear}`);
      const data = await res.json();
      if (data.success) {
        setEvents(data.events || []);
      } else {
        toast.error(data.message || "Failed to load calendar.");
      }
    } catch (err) {
      console.error("Failed to fetch calendar:", err);
      toast.error("Failed to load calendar!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedYear]);

  const handleYearChange = (e) => {
    const year = e.target.value;
    setSelectedYear(year);
    // নতুন ইভেন্ট যোগ করার সময় ফর্মের বছরও বদলে যাবে
    if (!editingId) setFormData((prev) => ({ ...prev, academicYear: year }));
  };

  const handleEditClick = (event) => {
    setEditingId(event._id);
    setFormData({
      title: event.title,
      type: event.type,
      startDate: event.startDate,
      endDate: event.endDate,
      academicYear: event.academicYear,
      description: event.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm(selectedYear));
  };

  // Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const isEdit = !!editingId;
    const url = isEdit
      ? `${API}/api/admin/calendar/${editingId}`
      : `${API}/api/admin/calendar`;

    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        toast.success(isEdit ? "Event updated successfully!" : "Event added successfully!");
        const savedYear = formData.academicYear;
        setEditingId(null);
        setFormData(emptyForm(savedYear));
        // অন্য বছরে সেভ করলে সেই বছরের তালিকায় চলে যাবে
        if (savedYear !== selectedYear) {
          setSelectedYear(savedYear);
        } else {
          fetchEvents();
        }
      } else {
        toast.error(data.message || "Failed to save event.");
      }
    } catch (err) {
      console.error("Error saving event:", err);
      toast.error("Server error occurred!");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete
  const handleDelete = async () => {
    if (!deleteCandidate) return;
    setSubmitting(true);

    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(`${API}/api/admin/calendar/${deleteCandidate._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${tokenData?.token}`,
        },
      });
      const data = await res.json();

      if (data.success) {
        toast.success("Event deleted successfully!");
        if (editingId === deleteCandidate._id) handleCancelEdit();
        setDeleteCandidate(null);
        fetchEvents();
      } else {
        toast.error(data.message || "Failed to delete event.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Server error while deleting.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Form */}
        <div className="lg:col-span-1">
          <CalendarForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={handleCancelEdit}
            isEditing={!!editingId}
            submitting={submitting}
            years={years}
          />
        </div>

        {/* Right: Events list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-base-content flex items-center gap-2">
              <span>Calendar Events</span>
              <span className="badge badge-neutral badge-sm">{events.length} Total</span>
            </h2>
            <select
              value={selectedYear}
              onChange={handleYearChange}
              className="select select-bordered select-sm rounded-xl text-sm"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center p-12 bg-base-100 border border-base-300 rounded-2xl">
              <span className="loading loading-spinner text-primary"></span>
            </div>
          ) : events.length === 0 ? (
            <div className="bg-base-100 border border-base-300 rounded-2xl p-12 text-center text-base-content/60 space-y-2">
              <FiCalendar size={32} className="mx-auto text-base-content/30" />
              <p className="font-semibold text-sm">No events for {selectedYear} yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {events.map((event) => (
                <div
                  key={event._id}
                  className={`bg-base-100 border rounded-2xl p-5 shadow-xs space-y-3 transition-colors ${
                    editingId === event._id
                      ? "border-warning bg-warning/5"
                      : "border-base-300 hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span
                        className={`badge badge-sm text-white font-semibold ${
                          TYPE_BADGE[event.type] || "badge-neutral"
                        }`}
                      >
                        {event.type}
                      </span>
                      <h3 className="text-base font-bold text-base-content">{event.title}</h3>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEditClick(event)}
                        className="btn btn-ghost btn-xs text-info hover:bg-info/10 rounded-lg p-1"
                        title="Edit Event"
                      >
                        <FiEdit3 size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteCandidate(event)}
                        className="btn btn-ghost btn-xs text-error hover:bg-error/10 rounded-lg p-1"
                        title="Delete Event"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {event.description && (
                    <p className="text-sm text-base-content/80 whitespace-pre-line leading-relaxed">
                      {event.description}
                    </p>
                  )}

                  <div className="text-xs text-base-content/50 pt-2 border-t border-base-200 flex items-center gap-1">
                    <FiCalendar size={12} />
                    {event.startDate === event.endDate
                      ? formatDate(event.startDate)
                      : `${formatDate(event.startDate)} - ${formatDate(event.endDate)}`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CONFIRM DELETE MODAL */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-base-100 rounded-2xl border border-base-300 p-6 w-full max-w-sm space-y-4 shadow-2xl">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <FiAlertTriangle className="text-error" /> Confirm Delete
            </h3>
            <p className="text-xs sm:text-sm text-base-content/80 leading-relaxed">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">"{deleteCandidate.title}"</span>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2 border-t border-base-200">
              <button
                onClick={() => setDeleteCandidate(null)}
                className="btn btn-ghost btn-sm rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={submitting}
                className="btn btn-error btn-sm text-white rounded-xl shadow-md"
              >
                {submitting ? "Deleting..." : "Delete Event"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}