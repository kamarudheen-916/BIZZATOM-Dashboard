import React, { useState, useMemo } from 'react';
import { Clock } from 'lucide-react';
import { BusinessHoursModal } from '@/modals/vendorModals/BusinessHoursModal';
import type { BusinessHours } from '@/types/vendor.types';
import { vendorService } from '@/api/vendor.service';
import toast from 'react-hot-toast';

interface BusinessHoursTabProps {
  vendorId: string;
  currentHours?: Record<string, string> | BusinessHours | null;
  onUpdate?: () => void;
}

// ✅ Define day order
const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

export const BusinessHoursTab: React.FC<BusinessHoursTabProps> = ({
  vendorId,
  currentHours,
  onUpdate,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Helper: Format time for display (24h → 12h pretty)
  const formatTimeForDisplay = (time24: string): string => {
    const [hours, minutes] = time24.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  // ✅ Convert backend format to frontend format for modal
  const parsedHours = useMemo((): BusinessHours => {
    if (!currentHours) return {};

    const parsed: BusinessHours = {};

    Object.entries(currentHours).forEach(([day, value]) => {
      if (typeof value === 'string') {
        if (value.toLowerCase() === 'closed') {
          parsed[day as keyof BusinessHours] = {
            open: '09:00',
            close: '18:00',
            isClosed: true,
          };
        } else {
          const match = value.match(/(\d{1,2}):(\d{2})(am|pm)\s*-\s*(\d{1,2}):(\d{2})(am|pm)/i);
          
          if (match) {
            const [, openHour, openMin, openPeriod, closeHour, closeMin, closePeriod] = match;
            
            const convertTo24Hour = (hour: string, minute: string, period: string): string => {
              let h = parseInt(hour);
              if (period.toLowerCase() === 'pm' && h !== 12) h += 12;
              if (period.toLowerCase() === 'am' && h === 12) h = 0;
              return `${h.toString().padStart(2, '0')}:${minute}`;
            };

            parsed[day as keyof BusinessHours] = {
              open: convertTo24Hour(openHour, openMin, openPeriod),
              close: convertTo24Hour(closeHour, closeMin, closePeriod),
              isClosed: false,
            };
          }
        }
      } else if (typeof value === 'object' && value !== null) {
        parsed[day as keyof BusinessHours] = value;
      }
    });

    return parsed;
  }, [currentHours]);

  // ✅ Convert frontend format to backend format with correct day order
  const transformBusinessHours = (hours: BusinessHours): Record<string, string> => {
    const transformed: Record<string, string> = {};

    // ✅ Iterate in correct day order
    DAY_ORDER.forEach(day => {
      const schedule = hours[day];
      if (schedule) {
        if (schedule.isClosed) {
          transformed[day] = 'Closed';
        } else {
          const formatTime = (time: string) => {
            const [hours, minutes] = time.split(':').map(Number);
            const period = hours >= 12 ? 'pm' : 'am';
            const hour12 = hours % 12 || 12;
            return `${hour12}:${minutes.toString().padStart(2, '0')}${period}`;
          };

          const openTime = formatTime(schedule.open || '09:00');
          const closeTime = formatTime(schedule.close || '18:00');
          transformed[day] = `${openTime} - ${closeTime}`;
        }
      }
    });

    return transformed;
  };

  const handleSubmit = async (hours: BusinessHours) => {
    setLoading(true);

    try {
      const transformedHours = transformBusinessHours(hours);
      console.log('Sending business hours:', transformedHours);

      await vendorService.updateVendor(vendorId, {
        business_hours: transformedHours,
      });

      toast.success('Business hours updated successfully!');
      setShowModal(false);
      onUpdate?.();
    } catch (error: any) {
      console.error('Failed to update business hours:', error);
      toast.error(error.response?.data?.message || 'Failed to update business hours');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Get sorted entries for display
  const getSortedHours = () => {
    return DAY_ORDER.map(day => ({
      day,
      schedule: parsedHours[day]
    })).filter(item => item.schedule); // Only show days that exist
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Business Hours</h3>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Clock size={18} />
          Edit Hours
        </button>
      </div>

      {/* Current Hours Display */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        {parsedHours && Object.keys(parsedHours).length > 0 ? (
          <div className="space-y-3">
            {/* ✅ Use sorted days instead of Object.entries */}
            {getSortedHours().map(({ day, schedule }) => (
              <div
                key={day}
                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
              >
                <span className="font-medium text-gray-900 capitalize w-32">{day}</span>
                <span className={`text-sm ${schedule?.isClosed ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                  {schedule?.isClosed 
                    ? 'Closed' 
                    : `${formatTimeForDisplay(schedule?.open || '09:00')} - ${formatTimeForDisplay(schedule?.close || '18:00')}`
                  }
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Clock size={48} className="mx-auto mb-3 opacity-30" />
            <p>No business hours set</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 text-orange-600 hover:underline"
            >
              Add Business Hours
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <BusinessHoursModal
        isOpen={showModal}
        currentHours={parsedHours}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
