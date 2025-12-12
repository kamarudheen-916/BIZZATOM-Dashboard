// src/pages/settings/TimeSlotPricingSettings.tsx

import React, { useState, useEffect } from "react";
import {
  Clock,
  Plus,
  Edit2,
  Trash2,
  Power,
  Save,
  X,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { pricingService } from "@/api/pricing.service";
import type {
  TimeSlot,
  TimeSlotFormData,
  UpdateTimeSlotData,
} from "@/api/pricing.service";

const DAYS_OF_WEEK = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

export const TimeSlotPricingSettings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [groupedSlots, setGroupedSlots] = useState<Record<string, TimeSlot[]>>(
    {}
  );
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimeSlot | null>(null);
  const [selectedDay, setSelectedDay] = useState<string>("ALL");

  useEffect(() => {
    fetchTimeSlots();
  }, []);

  const fetchTimeSlots = async () => {
    try {
      setLoading(true);
      const data = await pricingService.getAllTimeSlots();
      setSlots(data.all_slots);
      setGroupedSlots(data.grouped_by_day);
    } catch (error: any) {
      console.error("Failed to fetch time slots:", error);
      toast.error("Failed to fetch time slots");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this time slot?")) return;

    try {
      await pricingService.deleteTimeSlot(id);
      toast.success("Time slot deleted");
      fetchTimeSlots();
    } catch (error: any) {
      console.error("Failed to delete time slot:", error);
      toast.error("Failed to delete time slot");
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await pricingService.toggleTimeSlot(id);
      toast.success("Status updated");
      fetchTimeSlots();
    } catch (error: any) {
      console.error("Failed to update status:", error);
      toast.error("Failed to update status");
    }
  };

  //   const formatTime = (time: string) => {
  //     return time.substring(0, 5); // Convert "09:00:00" to "09:00"
  //   };

  //   const getDayColor = (day: string) => {
  //     const colors: Record<string, string> = {
  //       MONDAY: 'bg-blue-100 text-blue-700',
  //       TUESDAY: 'bg-green-100 text-green-700',
  //       WEDNESDAY: 'bg-yellow-100 text-yellow-700',
  //       THURSDAY: 'bg-purple-100 text-purple-700',
  //       FRIDAY: 'bg-pink-100 text-pink-700',
  //       SATURDAY: 'bg-orange-100 text-orange-700',
  //       SUNDAY: 'bg-red-100 text-red-700',
  //     };
  //     return colors[day] || 'bg-gray-100 text-gray-700';
  //   };

  const getFilteredSlots = () => {
    if (selectedDay === "ALL") return slots;
    return slots.filter((slot) => slot.day_of_week === selectedDay);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  const filteredSlots = getFilteredSlots();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center">
            <Clock className="text-orange-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Peak Time Pricing
            </h1>
            <p className="text-gray-600">
              Configure time-based pricing multipliers
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Plus size={18} />
          Add Time Slot
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">How Peak Time Pricing Works</p>
            <p>
              Define specific time slots for each day of the week. Peak time
              slots use a coin multiplier (e.g., 1.5x = 50% more expensive, 2.0x
              = double price). Non-peak hours use standard pricing (1.0x).
            </p>
          </div>
        </div>
      </div>

      {/* Day Filter */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setSelectedDay("ALL")}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              selectedDay === "ALL"
                ? "bg-orange-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All Days ({slots.length})
          </button>
          {DAYS_OF_WEEK.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedDay === day
                  ? "bg-orange-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {day.substring(0, 3)} ({groupedSlots[day]?.length || 0})
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots Grid */}
      {filteredSlots.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
          <Clock size={48} className="mx-auto mb-3 text-gray-400" />
          <p className="text-lg text-gray-600">No time slots configured</p>
          <p className="text-sm text-gray-500 mt-1">
            {selectedDay === "ALL"
              ? "Add your first time slot to get started"
              : `No slots for ${selectedDay}`}
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
          >
            Add Time Slot
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSlots.map((slot) => (
            <TimeSlotCard
              key={slot.id}
              slot={slot}
              onEdit={setEditingSlot}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}

      {/* Weekly Overview Calendar */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Weekly Overview</h3>
        </div>
        <div className="p-6">
          <WeeklyCalendarView groupedSlots={groupedSlots} />
        </div>
      </div>

      {/* Create/Edit Modal */}
      {(showCreateModal || editingSlot) && (
        <TimeSlotModal
          slot={editingSlot}
          onClose={() => {
            setShowCreateModal(false);
            setEditingSlot(null);
          }}
          onSuccess={() => {
            fetchTimeSlots();
            setShowCreateModal(false);
            setEditingSlot(null);
          }}
        />
      )}
    </div>
  );
};

// ============================================
// TIME SLOT CARD COMPONENT
// ============================================
interface TimeSlotCardProps {
  slot: TimeSlot;
  onEdit: (slot: TimeSlot) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const TimeSlotCard: React.FC<TimeSlotCardProps> = ({
  slot,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const formatTime = (time: string) => time.substring(0, 5);

  const getDayColor = (day: string) => {
    const colors: Record<string, string> = {
      MONDAY: "bg-blue-100 text-blue-700 border-blue-200",
      TUESDAY: "bg-green-100 text-green-700 border-green-200",
      WEDNESDAY: "bg-yellow-100 text-yellow-700 border-yellow-200",
      THURSDAY: "bg-purple-100 text-purple-700 border-purple-200",
      FRIDAY: "bg-pink-100 text-pink-700 border-pink-200",
      SATURDAY: "bg-orange-100 text-orange-700 border-orange-200",
      SUNDAY: "bg-red-100 text-red-700 border-red-200",
    };
    return colors[day] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <div
      className={`bg-white border rounded-lg p-4 transition-all ${
        slot.is_active ? "border-gray-200" : "border-gray-300 opacity-60"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDayColor(
            slot.day_of_week
          )}`}
        >
          {slot.day_of_week}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggle(slot.id)}
            className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${
              slot.is_active ? "text-green-600" : "text-gray-400"
            }`}
            title={slot.is_active ? "Deactivate" : "Activate"}
          >
            <Power size={16} />
          </button>
          <button
            onClick={() => onEdit(slot)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors text-blue-600"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(slot.id)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors text-red-600"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Time Range */}
      <div className="mb-3">
        <div className="flex items-center gap-2 text-lg font-bold text-gray-900">
          <Clock size={18} className="text-gray-400" />
          <span>{formatTime(slot.start_time)}</span>
          <span className="text-gray-400">→</span>
          <span>{formatTime(slot.end_time)}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Duration: {calculateDuration(slot.start_time, slot.end_time)}
        </p>
      </div>

      {/* Peak Status & Multiplier */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Type:</span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-semibold ${
              slot.is_peak_time
                ? "bg-orange-100 text-orange-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {slot.is_peak_time ? "🔥 Peak Time" : "🕐 Normal Time"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Multiplier:</span>
          <span className="font-bold text-gray-900">
            {slot.coin_multiplier}x
          </span>
        </div>
      </div>

      {/* Description */}
      {slot.description && (
        <div className="bg-gray-50 rounded p-2 text-xs text-gray-600">
          {slot.description}
        </div>
      )}

      {/* Status Badge */}
      {!slot.is_active && (
        <div className="mt-2 text-center">
          <span className="text-xs text-gray-500">Inactive</span>
        </div>
      )}
    </div>
  );
};

// ============================================
// WEEKLY CALENDAR VIEW COMPONENT
// ============================================
const WeeklyCalendarView: React.FC<{
  groupedSlots: Record<string, TimeSlot[]>;
}> = ({ groupedSlots }) => {
  const DAYS = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
  ];

  return (
    <div className="grid grid-cols-7 gap-2">
      {DAYS.map((day) => (
        <div key={day} className="text-center">
          <div className="text-xs font-semibold text-gray-600 mb-2">
            {day.substring(0, 3)}
          </div>
          <div className="space-y-1">
            {groupedSlots[day]?.map((slot) => (
              <div
                key={slot.id}
                className={`text-xs p-1 rounded ${
                  slot.is_peak_time && slot.is_active
                    ? "bg-orange-100 text-orange-700 border border-orange-300"
                    : slot.is_active
                    ? "bg-gray-100 text-gray-700"
                    : "bg-gray-50 text-gray-400"
                }`}
              >
                {slot.start_time.substring(0, 5)}
              </div>
            )) || <div className="text-xs text-gray-400">-</div>}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================
// CREATE/EDIT MODAL COMPONENT
// ============================================
interface TimeSlotModalProps {
  slot: TimeSlot | null;
  onClose: () => void;
  onSuccess: () => void;
}

const TimeSlotModal: React.FC<TimeSlotModalProps> = ({
  slot,
  onClose,
  onSuccess,
}) => {
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    day_of_week: slot?.day_of_week || "MONDAY",
    start_time: slot?.start_time.substring(0, 5) || "09:00",
    end_time: slot?.end_time.substring(0, 5) || "17:00",
    is_peak_time: slot?.is_peak_time ?? true,
    coin_multiplier: slot?.coin_multiplier || "1.5",
    description: slot?.description || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data: TimeSlotFormData | UpdateTimeSlotData = {
        ...formData,
        start_time: formData.start_time + ":00",
        end_time: formData.end_time + ":00",
        coin_multiplier: parseFloat(formData.coin_multiplier),
      };

      if (slot) {
        await pricingService.updateTimeSlot(slot.id, data);
        toast.success("Time slot updated");
      } else {
        await pricingService.createTimeSlot(data as TimeSlotFormData);
        toast.success("Time slot created");
      }

      onSuccess();
    } catch (error: any) {
      console.error("Failed to save time slot:", error);
      toast.error(error.response?.data?.message || "Failed to save time slot");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {slot ? "Edit Time Slot" : "Create Time Slot"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Day of Week */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Day of Week
            </label>
            <select
              value={formData.day_of_week}
              onChange={(e) => {
                if (slot) return;
                setFormData({ ...formData, day_of_week: e.target.value });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            >
              {!slot && DAYS_OF_WEEK.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
              {slot && (<option value={slot.day_of_week}>
                {slot.day_of_week}
              </option>
              )}
            </select>
            {slot && (
              <p className="mt-1 text-xs text-gray-500">
                Day of week cannot be changed after creating a slot.
              </p>
            )}
          </div>

          {/* Start Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Time
            </label>
            <input
              type="time"
              value={formData.start_time}
              onChange={(e) =>
                setFormData({ ...formData, start_time: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* End Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Time
            </label>
            <input
              type="time"
              value={formData.end_time}
              onChange={(e) =>
                setFormData({ ...formData, end_time: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Peak Time Toggle */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
            <input
              type="checkbox"
              id="is_peak"
              checked={formData.is_peak_time}
              onChange={(e) =>
                setFormData({ ...formData, is_peak_time: e.target.checked })
              }
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <label
              htmlFor="is_peak"
              className="font-medium text-gray-900 cursor-pointer"
            >
              Mark as Peak Time
            </label>
          </div>

          {/* Coin Multiplier */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Coin Multiplier
            </label>
            <input
              type="number"
              step="0.1"
              min="1"
              max="10"
              value={formData.coin_multiplier}
              onChange={(e) =>
                setFormData({ ...formData, coin_multiplier: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              1.0 = Normal price, 1.5 = 50% more, 2.0 = Double price
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="e.g., Weekend peak hours"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-400"
            >
              <Save size={18} />
              {saving ? "Saving..." : slot ? "Update" : "Create"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ============================================
// HELPER FUNCTIONS
// ============================================
const calculateDuration = (startTime: string, endTime: string): string => {
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  const duration = endMinutes - startMinutes;

  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
};
