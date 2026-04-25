import { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';

interface CalendarProps {
  windowId: string;
}

export default function Calendar({}: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day && selectedDate?.getMonth() === month;
  };

  // Generate calendar days
  const days: { day: number; type: 'prev' | 'current' | 'next' }[] = [];

  // Previous month days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({ day: daysInPrevMonth - i, type: 'prev' });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, type: 'current' });
  }

  // Next month days
  const remainingSlots = 42 - days.length;
  for (let i = 1; i <= remainingSlots; i++) {
    days.push({ day: i, type: 'next' });
  }

  return (
    <div className="h-full flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">{monthNames[month]} {year}</h2>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded hover:bg-white/10 transition-colors" onClick={prevMonth}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="px-3 py-1 text-xs rounded hover:bg-white/10 transition-colors"
            onClick={() => { setCurrentDate(new Date()); setSelectedDate(new Date()); }}
          >
            Today
          </button>
          <button className="p-1.5 rounded hover:bg-white/10 transition-colors" onClick={nextMonth}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 mb-2">
        {dayNames.map(day => (
          <div key={day} className="text-center text-xs text-gray-500 py-2 font-medium">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 flex-1">
        {days.map((item, index) => (
          <motion.button
            key={index}
            className={`relative rounded-lg p-2 text-sm transition-all ${
              item.type !== 'current'
                ? 'text-gray-600'
                : isToday(item.day)
                ? 'bg-blue-500 text-white font-semibold'
                : isSelected(item.day)
                ? 'bg-white/10 text-white'
                : 'text-gray-300 hover:bg-white/5'
            }`}
            onClick={() => item.type === 'current' && setSelectedDate(new Date(year, month, item.day))}
            whileHover={{ scale: item.type === 'current' ? 1.05 : 1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">{item.day}</span>
            {isToday(item.day) && (
              <motion.div
                layoutId="today-indicator"
                className="absolute inset-0 bg-blue-500 rounded-lg"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Selected date info */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 rounded-lg bg-white/5 border border-white/5"
        >
          <div className="flex items-center gap-2 text-sm">
            <CalendarDays className="w-4 h-4 text-blue-400" />
            <span>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
