import React from 'react';
import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  title: string;
  value: number | string;
  icon: LucideIcon;
  bgColor: string;
  textColor: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  // ✅ NEW: Navigation props
  onClick?: () => void;
  navigateTo?: string;
  clickable?: boolean;
}

export const StatsCard: React.FC<Props> = ({
  title,
  value,
  icon: Icon,
  bgColor,
  textColor,
  trend,
  onClick,
  navigateTo,
  clickable = false,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (navigateTo) {
      navigate(navigateTo);
    }
  };

  const isClickable = clickable || onClick || navigateTo;

  return (
    <div
      onClick={isClickable ? handleClick : undefined}
      className={`
        bg-white rounded-lg shadow-sm border border-gray-200 p-6 
        hover:shadow-md transition-all duration-200
        ${isClickable ? 'cursor-pointer hover:scale-105 active:scale-100' : ''}
      `}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>

          {trend && (
            <div
              className={`
                text-xs mt-2 flex items-center gap-1
                ${trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}
              `}
            >
              {trend.direction === 'up' ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>+{trend.value} this month</span>
            </div>
          )}

          {/* ✅ Click indicator */}
          {isClickable && (
            <p className="text-xs text-orange-600 mt-2 font-medium">
              Click to view →
            </p>
          )}
        </div>

        <div className={`${bgColor} ${textColor} p-4 rounded-full`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
