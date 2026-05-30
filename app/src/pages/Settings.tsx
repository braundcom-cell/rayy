import { useState } from 'react';
import { Bell, Globe, Clock, Shield, Key, User } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

const timezones = [
  { value: 'Asia/Riyadh', label: 'الرياض (GMT+3)' },
  { value: 'Asia/Dubai', label: 'دبي (GMT+4)' },
  { value: 'Asia/Baghdad', label: 'بغداد (GMT+3)' },
  { value: 'Africa/Cairo', label: 'القاهرة (GMT+2)' },
  { value: 'Asia/Amman', label: 'عمان (GMT+3)' },
  { value: 'Asia/Beirut', label: 'بيروت (GMT+2)' },
  { value: 'Asia/Jerusalem', label: 'القدس (GMT+2)' },
  { value: 'Europe/Istanbul', label: 'إسطنبول (GMT+3)' },
];

export default function Settings() {
  const { user, updateUser } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [timezone, setTimezone] = useState(user?.timezone || 'Asia/Riyadh');
  const [metaToken, setMetaToken] = useState(user?.metaAccessToken || '');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    publishAlerts: true,
    weeklyReport: true,
  });

  const handleSave = () => {
    updateUser({
      name,
      email,
      timezone,
      metaAccessToken: metaToken,
    });
  };

  return (
    <div className="p-6 animate-fade-in">
      <h2 className="text-lg font-semibold text-rewox-text mb-6">الإعدادات</h2>

      <div className="max-w-2xl space-y-6">
        {/* Profile Section */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-rewox-accent-light flex items-center justify-center">
              <User className="w-4 h-4 text-rewox-accent" />
            </div>
            <h3 className="font-semibold text-rewox-text">الملف الشخصي</h3>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm text-rewox-text mb-1.5 block">الاسم</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-rewox-border focus:border-rewox-accent h-10"
              />
            </div>
            <div>
              <Label className="text-sm text-rewox-text mb-1.5 block">البريد الإلكتروني</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-rewox-border focus:border-rewox-accent h-10"
              />
            </div>
          </div>
        </div>

        {/* Timezone Section */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
            <h3 className="font-semibold text-rewox-text">المنطقة الزمنية</h3>
          </div>

          <div>
            <Label className="text-sm text-rewox-text mb-1.5 block">اختر المنطقة الزمنية</Label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-rewox-border bg-white text-sm focus:border-rewox-accent focus:ring-1 focus:ring-rewox-accent/20 outline-none"
            >
              {timezones.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Language Section */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
              <Globe className="w-4 h-4 text-purple-500" />
            </div>
            <h3 className="font-semibold text-rewox-text">اللغة</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-rewox-text">لغة الواجهة</p>
              <p className="text-xs text-rewox-text-muted">لغة عرض الموقع</p>
            </div>
            <span className="px-3 py-1.5 bg-rewox-accent-light text-rewox-accent text-sm font-medium rounded-lg">
              العربية
            </span>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center">
              <Bell className="w-4 h-4 text-orange-500" />
            </div>
            <h3 className="font-semibold text-rewox-text">الإشعارات</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-rewox-text">إشعارات البريد الإلكتروني</p>
                <p className="text-xs text-rewox-text-muted">استلام إشعارات عبر البريد</p>
              </div>
              <Switch
                checked={notifications.email}
                onCheckedChange={(v) => setNotifications(prev => ({ ...prev, email: v }))}
              />
            </div>
            <div className="border-t border-rewox-border/60 pt-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-rewox-text">إشعارات المتصفح</p>
                <p className="text-xs text-rewox-text-muted">إشعارات push في المتصفح</p>
              </div>
              <Switch
                checked={notifications.push}
                onCheckedChange={(v) => setNotifications(prev => ({ ...prev, push: v }))}
              />
            </div>
            <div className="border-t border-rewox-border/60 pt-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-rewox-text">تنبيهات النشر</p>
                <p className="text-xs text-rewox-text-muted">إشعار عند نشر منشور</p>
              </div>
              <Switch
                checked={notifications.publishAlerts}
                onCheckedChange={(v) => setNotifications(prev => ({ ...prev, publishAlerts: v }))}
              />
            </div>
            <div className="border-t border-rewox-border/60 pt-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-rewox-text">التقرير الأسبوعي</p>
                <p className="text-xs text-rewox-text-muted">تلخيص أداء المنشورات أسبوعياً</p>
              </div>
              <Switch
                checked={notifications.weeklyReport}
                onCheckedChange={(v) => setNotifications(prev => ({ ...prev, weeklyReport: v }))}
              />
            </div>
          </div>
        </div>

        {/* Meta Developer Token */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Key className="w-4 h-4 text-indigo-500" />
            </div>
            <div>
              <h3 className="font-semibold text-rewox-text">مفتاح Meta Developer</h3>
              <p className="text-xs text-rewox-text-muted">Access Token لربط API فيسبوك وإنستغرام</p>
            </div>
          </div>

          <div>
            <Label className="text-sm text-rewox-text mb-1.5 block">Meta Access Token</Label>
            <Input
              type="password"
              value={metaToken}
              onChange={(e) => setMetaToken(e.target.value)}
              placeholder="أدخل مفتاح الوصول..."
              className="border-rewox-border focus:border-rewox-accent h-10 font-mono text-xs"
            />
            <p className="text-xs text-rewox-text-muted mt-2">
              يمكنك الحصول على المفتاح من{' '}
              <a
                href="https://developers.facebook.com/tools/explorer/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rewox-accent hover:underline"
              >
                Meta Graph API Explorer
              </a>
            </p>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl border border-rewox-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
              <Shield className="w-4 h-4 text-red-500" />
            </div>
            <h3 className="font-semibold text-rewox-text">الأمان</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-rewox-text">تغيير كلمة المرور</p>
              <p className="text-xs text-rewox-text-muted">تحديث كلمة المرور الخاصة بك</p>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-rewox-text-secondary bg-white border border-rewox-border rounded-lg hover:bg-gray-50 transition-colors">
              تغيير
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="px-8 py-2.5 bg-rewox-accent hover:bg-rewox-accent-hover text-white font-medium rounded-lg transition-colors shadow-sm"
          >
            حفظ الإعدادات
          </button>
        </div>
      </div>
    </div>
  );
}
