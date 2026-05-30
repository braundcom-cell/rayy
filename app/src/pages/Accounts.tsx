import { useState } from 'react';
import { Check, X, Link2, ExternalLink } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { PLATFORM_CONFIG } from '@/types';
import type { Platform } from '@/types';
import { cn } from '@/lib/utils';

const platformDetails: Record<Platform, { description: string; connectUrl: string }> = {
  facebook: {
    description: 'اربط صفحة فيسبوك لنشر المنشورات والوصول إلى الإحصائيات',
    connectUrl: '#',
  },
  instagram: {
    description: 'اربط حساب إنستغرام لنشر الصور والريلز والستوريز',
    connectUrl: '#',
  },
  twitter: {
    description: 'اربط حساب تويتر X لنشر التغريدات والتفاعل مع المتابعين',
    connectUrl: '#',
  },
  linkedin: {
    description: 'اربط صفحة لينكدإن للمحتوى المهني والشركات',
    connectUrl: '#',
  },
};

function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  switch (platform) {
    case 'facebook':
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case 'instagram':
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      );
    case 'twitter':
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      );
  }
}

export default function Accounts() {
  const { accounts, connectAccount, disconnectAccount } = useApp();
  const [connectingPlatform, setConnectingPlatform] = useState<Platform | null>(null);

  const handleConnect = (platform: Platform) => {
    setConnectingPlatform(platform);
    setTimeout(() => {
      connectAccount(platform);
      setConnectingPlatform(null);
    }, 1200);
  };

  const handleDisconnect = (id: string) => {
    disconnectAccount(id);
  };

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-rewox-text">الحسابات المتصلة</h2>
        <div className="text-sm text-rewox-text-muted">
          {accounts.filter(a => a.connected).length} / {accounts.length} منصات متصلة
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map((account) => {
          const config = PLATFORM_CONFIG[account.platform];
          const details = platformDetails[account.platform];
          const isConnecting = connectingPlatform === account.platform;

          return (
            <div
              key={account.id}
              className="bg-white rounded-xl border border-rewox-border p-6 shadow-xs"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: config.color }}
                  >
                    <PlatformIcon platform={account.platform} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-rewox-text">{config.name}</h3>
                    <p className="text-xs text-rewox-text-muted">{account.name}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border',
                    account.connected
                      ? 'bg-green-50 text-green-600 border-green-200'
                      : 'bg-red-50 text-red-600 border-red-200'
                  )}
                >
                  {account.connected ? (
                    <>
                      <Check className="w-3 h-3" />
                      متصل
                    </>
                  ) : (
                    <>
                      <X className="w-3 h-3" />
                      غير متصل
                    </>
                  )}
                </span>
              </div>

              <p className="text-sm text-rewox-text-secondary mb-4">{details.description}</p>

              <div className="flex gap-2">
                {account.connected ? (
                  <>
                    <button
                      onClick={() => handleDisconnect(account.id)}
                      className="flex-1 h-10 flex items-center justify-center gap-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                      قطع الاتصال
                    </button>
                    <a
                      href={details.connectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 flex items-center justify-center gap-2 text-sm font-medium text-rewox-text-secondary bg-white hover:bg-gray-50 border border-rewox-border rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </>
                ) : (
                  <button
                    onClick={() => handleConnect(account.platform)}
                    disabled={isConnecting}
                    className="flex-1 h-10 flex items-center justify-center gap-2 text-sm font-medium text-white rounded-lg transition-colors disabled:opacity-70"
                    style={{ backgroundColor: config.color }}
                  >
                    {isConnecting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Link2 className="w-4 h-4" />
                        ربط الحساب
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
