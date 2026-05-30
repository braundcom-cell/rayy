import { useState } from 'react';
import { ChevronRight, ChevronLeft, X, Clock } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { MONTHS_AR, WEEKDAYS_AR, PLATFORM_CONFIG } from '@/types';
import type { Platform } from '@/types';
import { cn } from '@/lib/utils';

interface DayPosts {
  date: number;
  posts: { id: string; content: string; platform: Platform; time: string }[];
}

export default function CalendarPage() {
  const { posts } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 5, 1)); // June 2025
  const [selectedDay, setSelectedDay] = useState<DayPosts | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const getPostsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return posts
      .filter(p => p.scheduledDate && p.scheduledDate.startsWith(dateStr))
      .map(p => ({
        id: p.id,
        content: p.content.slice(0, 30) + '...',
        platform: p.platforms[0],
        time: p.scheduledDate ? new Date(p.scheduledDate).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }) : '',
      }));
  };

  const calendarDays: (DayPosts | null)[] = [];

  // Empty cells before the first day
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      date: day,
      posts: getPostsForDay(day),
    });
  }

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-rewox-text">تقويم المنشورات</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={prevMonth}
            className="w-9 h-9 rounded-lg border border-rewox-border flex items-center justify-center text-rewox-text-secondary hover:bg-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="text-base font-semibold text-rewox-text min-w-[120px] text-center">
            {MONTHS_AR[month]} {year}
          </span>
          <button
            onClick={nextMonth}
            className="w-9 h-9 rounded-lg border border-rewox-border flex items-center justify-center text-rewox-text-secondary hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {WEEKDAYS_AR.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-rewox-text-muted py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((dayData, index) => (
          <div
            key={index}
            className={cn(
              'min-h-[120px] bg-white rounded-xl border border-rewox-border p-2 transition-all',
              dayData && dayData.posts.length > 0 && 'cursor-pointer hover:shadow-md',
              !dayData && 'bg-transparent border-transparent'
            )}
            onClick={() => dayData && dayData.posts.length > 0 && setSelectedDay(dayData)}
          >
            {dayData && (
              <>
                <div className="flex justify-start mb-1">
                  <span
                    className={cn(
                      'text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full',
                      isToday(dayData.date)
                        ? 'bg-rewox-accent text-white'
                        : 'text-rewox-text'
                    )}
                  >
                    {dayData.date}
                  </span>
                </div>
                <div className="space-y-1">
                  {dayData.posts.slice(0, 2).map((post) => (
                    <div
                      key={post.id}
                      className="px-2 py-1 rounded-md text-[10px] font-medium truncate"
                      style={{
                        backgroundColor: PLATFORM_CONFIG[post.platform].bgLight,
                        color: PLATFORM_CONFIG[post.platform].color,
                      }}
                    >
                      {post.content}
                    </div>
                  ))}
                  {dayData.posts.length > 2 && (
                    <div className="text-[10px] text-rewox-text-muted px-1">
                      +{dayData.posts.length - 2} أخرى
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Day Posts Modal */}
      {selectedDay && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedDay(null)}
        >
          <div
            className="bg-white rounded-2xl p-6 w-full max-w-md animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-rewox-text">
                منشورات {selectedDay.date} {MONTHS_AR[month]}
              </h3>
              <button
                onClick={() => setSelectedDay(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {selectedDay.posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center gap-3 p-3 rounded-xl border border-rewox-border"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: PLATFORM_CONFIG[post.platform].color }}
                  >
                    {post.platform === 'facebook' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    )}
                    {post.platform === 'instagram' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                    )}
                    {post.platform === 'twitter' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    )}
                    {post.platform === 'linkedin' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-rewox-text truncate">{post.content}</p>
                    <div className="flex items-center gap-1 text-xs text-rewox-text-muted">
                      <Clock className="w-3 h-3" />
                      {post.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
