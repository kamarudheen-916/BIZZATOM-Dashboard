import React, { useState, useEffect } from "react";
import { X, Clock } from "lucide-react";
import type { BusinessHours, DaySchedule } from "@/types/vendor.types";

interface BusinessHoursModalProps {
  isOpen: boolean;
  currentHours?: BusinessHours | null;
  onClose: () => void;
  onSubmit: (hours: BusinessHours) => Promise<void>;
}

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export const BusinessHoursModal: React.FC<BusinessHoursModalProps> = ({
  isOpen,
  currentHours,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [hours, setHours] = useState<BusinessHours>({});

  // ✅ Initialize with default hours
  useEffect(() => {
    if (currentHours && Object.keys(currentHours).length > 0) {
      // Use existing hours from backend
      setHours(currentHours);
    } else {
      // Initialize with default hours (Sunday closed)
      const defaultHours: BusinessHours = {
        monday: { open: "09:00", close: "18:00", isClosed: false },
        tuesday: { open: "09:00", close: "18:00", isClosed: false },
        wednesday: { open: "09:00", close: "18:00", isClosed: false },
        thursday: { open: "09:00", close: "18:00", isClosed: false },
        friday: { open: "09:00", close: "18:00", isClosed: false },
        saturday: { open: "09:00", close: "18:00", isClosed: false },
        sunday: { open: "09:00", close: "18:00", isClosed: true }, // ✅ Closed on Sunday
      };
      setHours(defaultHours);
    }
  }, [currentHours, isOpen]);

  const handleDayChange = (
    day: typeof DAYS[number],
    field: keyof DaySchedule,
    value: string | boolean
  ) => {
    setHours((prev) => ({
      ...prev,
      [day]: {
        ...(prev[day] || { open: "09:00", close: "18:00", isClosed: false }),
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(hours);
      onClose();
    } catch (error) {
      console.error("Failed to save business hours:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="text-orange-600" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Business Hours</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
          <div className="space-y-4">
            {DAYS.map((day) => {
              const daySchedule: DaySchedule = hours[day] || {
                open: "09:00",
                close: "18:00",
                isClosed: false,
              };

              return (
                <div
                  key={day}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-900 capitalize">
                      {day}
                    </h3>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={daySchedule.isClosed}
                        onChange={(e) =>
                          handleDayChange(day, "isClosed", e.target.checked)
                        }
                        className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Closed</span>
                    </label>
                  </div>

                  {!daySchedule.isClosed && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Opening Time
                        </label>
                        <input
                          type="time"
                          value={daySchedule.open || "09:00"}
                          onChange={(e) =>
                            handleDayChange(day, "open", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Closing Time
                        </label>
                        <input
                          type="time"
                          value={daySchedule.close || "18:00"}
                          onChange={(e) =>
                            handleDayChange(day, "close", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {daySchedule.isClosed && (
                    <div className="text-center py-2">
                      <span className="text-sm text-red-600 font-medium">
                        Closed all day
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                💡 These hours will be displayed to customers on your shop
                profile
              </p>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Business Hours"}
          </button>
        </div>
      </div>
    </div>
  );
};
