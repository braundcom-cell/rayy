import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Post, Account, User, Stats, Platform } from '@/types';

interface AppState {
  user: User | null;
  posts: Post[];
  accounts: Account[];
  isAuthenticated: boolean;
  stats: Stats;
}

interface AppContextType extends AppState {
  login: (user: User) => void;
  logout: () => void;
  addPost: (post: Post) => void;
  deletePost: (id: string) => void;
  toggleAccount: (id: string) => void;
  updateUser: (user: Partial<User>) => void;
  connectAccount: (platform: Platform) => void;
  disconnectAccount: (id: string) => void;
}

const initialAccounts: Account[] = [
  { id: 'fb-1', platform: 'facebook', name: 'صفحة فيسبوك', connected: true },
  { id: 'ig-1', platform: 'instagram', name: 'حساب إنستغرام', connected: true },
  { id: 'tw-1', platform: 'twitter', name: 'حساب تويتر', connected: false },
  { id: 'li-1', platform: 'linkedin', name: 'صفحة لينكدإن', connected: false },
];

const initialPosts: Post[] = [
  {
    id: '1',
    content: 'مرحباً بمتابعينا! نحن متحمسون لمشاركة آخر تحديثاتنا معكم. تابعونا للمزيد من المحتوى المميز.',
    platforms: ['facebook', 'instagram'],
    scheduledDate: '2025-06-15T10:00',
    status: 'scheduled',
    createdAt: '2025-06-10T08:00',
  },
  {
    id: '2',
    content: 'نصيحة اليوم: التفاعل المستمر مع جمهورك هو مفتاح نجاح حسابات السوشال ميديا. خصص وقتاً يومياً للرد على التعليقات والرسائل.',
    platforms: ['twitter'],
    scheduledDate: '2025-06-16T14:30',
    status: 'scheduled',
    createdAt: '2025-06-11T09:00',
  },
  {
    id: '3',
    content: 'هل تعلم؟ المحتوى المرئي يحصل على 40% معدل تفاعل أعلى من النصوص فقط. استثمر في تصميم صور وفيديوهات احترافية.',
    platforms: ['linkedin'],
    scheduledDate: '2025-06-14T09:00',
    status: 'published',
    createdAt: '2025-06-08T10:00',
  },
  {
    id: '4',
    content: 'مسودة: فكرة لمنشور عن أحدث المنتجات...',
    platforms: ['facebook'],
    scheduledDate: '',
    status: 'draft',
    createdAt: '2025-06-12T11:00',
  },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    user: null,
    posts: initialPosts,
    accounts: initialAccounts,
    isAuthenticated: false,
    stats: {
      scheduled: initialPosts.filter(p => p.status === 'scheduled').length,
      published: initialPosts.filter(p => p.status === 'published').length,
      accounts: initialAccounts.filter(a => a.connected).length,
      engagements: 1247,
    },
  });

  const login = useCallback((user: User) => {
    setState(prev => ({
      ...prev,
      user,
      isAuthenticated: true,
    }));
  }, []);

  const logout = useCallback(() => {
    setState(prev => ({
      ...prev,
      user: null,
      isAuthenticated: false,
    }));
  }, []);

  const addPost = useCallback((post: Post) => {
    setState(prev => {
      const newPosts = [post, ...prev.posts];
      return {
        ...prev,
        posts: newPosts,
        stats: {
          ...prev.stats,
          scheduled: newPosts.filter(p => p.status === 'scheduled').length,
          published: newPosts.filter(p => p.status === 'published').length,
        },
      };
    });
  }, []);

  const deletePost = useCallback((id: string) => {
    setState(prev => {
      const newPosts = prev.posts.filter(p => p.id !== id);
      return {
        ...prev,
        posts: newPosts,
        stats: {
          ...prev.stats,
          scheduled: newPosts.filter(p => p.status === 'scheduled').length,
          published: newPosts.filter(p => p.status === 'published').length,
        },
      };
    });
  }, []);

  const toggleAccount = useCallback((id: string) => {
    setState(prev => {
      const newAccounts = prev.accounts.map(a =>
        a.id === id ? { ...a, connected: !a.connected } : a
      );
      return {
        ...prev,
        accounts: newAccounts,
        stats: {
          ...prev.stats,
          accounts: newAccounts.filter(a => a.connected).length,
        },
      };
    });
  }, []);

  const updateUser = useCallback((userData: Partial<User>) => {
    setState(prev => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...userData } : null,
    }));
  }, []);

  const connectAccount = useCallback((platform: Platform) => {
    setState(prev => {
      const newAccounts = prev.accounts.map(a =>
        a.platform === platform && !a.connected ? { ...a, connected: true } : a
      );
      return {
        ...prev,
        accounts: newAccounts,
        stats: {
          ...prev.stats,
          accounts: newAccounts.filter(a => a.connected).length,
        },
      };
    });
  }, []);

  const disconnectAccount = useCallback((id: string) => {
    setState(prev => {
      const newAccounts = prev.accounts.map(a =>
        a.id === id ? { ...a, connected: false } : a
      );
      return {
        ...prev,
        accounts: newAccounts,
        stats: {
          ...prev.stats,
          accounts: newAccounts.filter(a => a.connected).length,
        },
      };
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        login,
        logout,
        addPost,
        deletePost,
        toggleAccount,
        updateUser,
        connectAccount,
        disconnectAccount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
