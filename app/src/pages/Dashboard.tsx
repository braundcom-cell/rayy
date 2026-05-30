import { useNavigate } from 'react-router';
import { CalendarDays, CheckCircle, Link2, TrendingUp, Plus, Pencil, Trash2, Clock } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { PLATFORM_CONFIG } from '@/types';
import type { Post, Platform } from '@/types';
import { cn } from '@/lib/utils';

const statsConfig = [
  { key: 'scheduled', label: 'مجدولة', icon: CalendarDays, color: 'text-blue-500', bg: 'bg-blue-50' },
  { key: 'published', label: 'منشورة', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
  { key: 'accounts', label: 'حسابات متصلة', icon: Link2, color: 'text-purple-500', bg: 'bg-purple-50' },
  { key: 'engagements', label: 'تفاعل', icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-50' },
] as const;

const statusConfig = {
  scheduled: { label: 'مجدول', class: 'bg-blue-50 text-blue-600 border-blue-200' },
  published: { label: 'منشور', class: 'bg-green-50 text-green-600 border-green-200' },
  draft: { label: 'مسودة', class: 'bg-gray-100 text-gray-600 border-gray-200' },
};

function PostCard({ post, onDelete }: { post: Post; onDelete: (id: string) => void }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border border-rewox-border p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {post.platforms.map((p: Platform) => {
            const config = PLATFORM_CONFIG[p];
            return (
              <span
                key={p}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium"
                style={{ backgroundColor: config.bgLight, color: config.color }}
              >
                <PlatformIcon platform={p} />
                {config.name}
              </span>
            );
          })}
        </div>
        <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium border', statusConfig[post.status].class)}>
          {statusConfig[post.status].label}
        </span>
      </div>

      {/* Content */}
      <p className="text-sm text-rewox-text leading-relaxed mb-4 line-clamp-3">
        {post.content}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-rewox-border/60">
        <div className="flex items-center gap-1.5 text-xs text-rewox-text-muted">
          <Clock className="w-3.5 h-3.5" />
          {post.scheduledDate ? (
            <span>{formatDate(post.scheduledDate)}</span>
          ) : (
            <span>بدون جدولة</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigate('/new-post', { state: { editPost: post } })}
            className="p-1.5 rounded-lg text-rewox-text-muted hover:text-rewox-accent hover:bg-rewox-accent-light transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(post.id)}
            className="p-1.5 rounded-lg text-rewox-text-muted hover:text-rewox-danger hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlatformIcon({ platform }: { platform: Platform }) {
  switch (platform) {
    case 'facebook':
      return (
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      );
    case 'twitter':
      return (
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      );
  }
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { stats, posts, deletePost } = useApp();

  return (
    <div className="p-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statsConfig.map((s) => {
          const Icon = s.icon;
          const value = stats[s.key as keyof typeof stats];
          return (
            <div
              key={s.key}
              className="bg-white rounded-xl border border-rewox-border p-5 shadow-xs animate-slide-up"
            >
              <div className="flex items-center gap-3">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', s.bg)}>
                  <Icon className={cn('w-5 h-5', s.color)} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-rewox-text">{value}</p>
                  <p className="text-xs text-rewox-text-secondary">{s.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-rewox-text">المنشورات المجدولة</h2>
        <button
          onClick={() => navigate('/new-post')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rewox-accent hover:bg-rewox-accent-hover text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          منشور جديد
        </button>
      </div>

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <img src="/images/empty-state.png" alt="No posts" className="w-32 h-32 mb-4 opacity-60" />
          <p className="text-rewox-text-secondary text-sm mb-4">لا توجد منشورات بعد</p>
          <button
            onClick={() => navigate('/new-post')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-rewox-accent hover:bg-rewox-accent-hover text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            إنشاء أول منشور
          </button>
        </div>
      )}
    </div>
  );
}
