import { useLocation, useNavigate } from 'react-router';
import { Home, PenSquare, Calendar, Link2, Settings, LogOut, RefreshCw } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/dashboard', label: 'الرئيسية', icon: Home },
  { path: '/new-post', label: 'منشور جديد', icon: PenSquare },
  { path: '/calendar', label: 'التقويم', icon: Calendar },
  { path: '/accounts', label: 'الحسابات', icon: Link2 },
  { path: '/settings', label: 'الإعدادات', icon: Settings },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useApp();

  return (
    <div className="min-h-screen bg-rewox-bg flex">
      {/* Sidebar */}
      <aside className="w-[200px] min-h-screen bg-white border-l border-rewox-border flex flex-col fixed right-0 top-0 z-40">
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-rewox-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rewox-accent flex items-center justify-center">
              <RefreshCw className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-rewox-text">ريفوكس</span>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  'w-full flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all duration-150',
                  'hover:bg-rewox-accent-light hover:text-rewox-accent',
                  isActive && 'bg-rewox-accent-light text-rewox-accent border-r-[3px] border-rewox-accent'
                )}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-rewox-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-rewox-accent-light flex items-center justify-center">
              <span className="text-sm font-semibold text-rewox-accent">
                {user?.name?.charAt(0) || 'م'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-rewox-text truncate">
                {user?.name || 'مستخدم'}
              </p>
              <p className="text-xs text-rewox-text-muted truncate">
                {user?.email || 'user@rewox.app'}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rewox-text-secondary hover:text-rewox-danger hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 mr-[200px]">
        {children}
      </main>
    </div>
  );
}
