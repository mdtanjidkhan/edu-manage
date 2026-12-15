"use client";
import { FiPlus, FiEdit3, FiX, FiCalendar } from "react-icons/fi";

export const EVENT_TYPES = [
  { value: "Academic", label: "Academic" },
  { value: "Exam", label: "Exam" },
  { value: "Holiday", label: "Holiday" },
  { value: "Event", label: "Event" },
];

export default function CalendarForm({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isEditing,
  submitting,
  years,
}) {
  const handleChange = (field) => (e) =>
    setFormData({ ...formData, [field]: e.target.value });

  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-xs sticky top-6 space-y-4">
      <div className="flex items-center justify-between border-b border-base-200 pb-3">
        <h2 className="text-base font-bold text-base-content flex items-center gap-2">
          {isEditing ? (
            <FiEdit3 className="text-warning" />
          ) : (
            <FiPlus className="text-primary" />
          )}
          {isEditing ? "Edit Calendar Event" : "Add Calendar Event"}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-ghost btn-xs text-base-content/60 hover:text-base-content flex items-center gap-1"
          >
            <FiX size={14} /> Cancel
          </button>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-base-content/70 mb-1 block">
            Title
          </label>
          <input
            type="text"
            placeholder="e.g. Half-Yearly Exam"
            value={formData.title}
            onChange={handleChange("title")}
            className="input input-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-base-content/70 mb-1 block">
              Type
            </label>
            <select
              value={formData.type}
              onChange={handleChange("type")}
              className="select select-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
            >
              {EVENT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-base-content/70 mb-1 block">
              Academic Year
            </label>
            <select
              value={formData.academicYear}
              onChange={handleChange("academicYear")}
              className="select select-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-base-content/70 mb-1 block">
              Start Date
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={handleChange("startDate")}
              className="input input-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-base-content/70 mb-1 block">
              End Date
            </label>
            <input
              type="date"
              value={formData.endDate}
              min={formData.startDate || undefined}
              onChange={handleChange("endDate")}
              className="input input-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <p className="text-[11px] text-base-content/50 -mt-2 flex items-center gap-1">
          <FiCalendar size={11} /> One-day event? Leave End Date empty.
        </p>

        <div>
          <label className="text-xs font-semibold text-base-content/70 mb-1 block">
            Description (optional)
          </label>
          <textarea
            rows={3}
            placeholder="Short details about this event..."
            value={formData.description}
            onChange={handleChange("description")}
            className="textarea textarea-bordered w-full rounded-xl text-sm focus:outline-none focus:border-primary"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`btn w-full rounded-xl gap-2 ${
            isEditing ? "btn-warning text-white" : "btn-primary"
          }`}
        >
          {submitting ? (
            <span className="loading loading-spinner loading-xs"></span>
          ) : isEditing ? (
            <>
              <FiEdit3 size={18} /> Update Event
            </>
          ) : (
            <>
              <FiPlus size={18} /> Add Event
            </>
          )}
        </button>
      </form>
    </div>
  );
}