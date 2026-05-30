import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, RefreshCw } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login({
        name: email.split('@')[0],
        email,
        timezone: 'Asia/Riyadh',
      });
      setIsLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-rewox-bg flex">
      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px] animate-fade-in">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-rewox-accent flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-rewox-text">ريفوكس</span>
          </div>

          <h1 className="text-2xl font-bold text-rewox-text text-center mb-2">
            تسجيل الدخول إلى ريفوكس
          </h1>
          <p className="text-sm text-rewox-text-secondary text-center mb-8">
            منصتك لأتمتة السوشال ميديا
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-slide-up-delay-1">
              <Label htmlFor="email" className="text-sm font-medium text-rewox-text mb-1.5 block">
                البريد الإلكتروني
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 border-rewox-border focus:border-rewox-accent focus:ring-rewox-accent/20 text-right"
                required
              />
            </div>

            <div className="animate-slide-up-delay-2">
              <Label htmlFor="password" className="text-sm font-medium text-rewox-text mb-1.5 block">
                كلمة المرور
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 border-rewox-border focus:border-rewox-accent focus:ring-rewox-accent/20 text-right pr-4 pl-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-rewox-text-muted hover:text-rewox-text transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between animate-slide-up-delay-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-rewox-border text-rewox-accent focus:ring-rewox-accent"
                />
                <span className="text-sm text-rewox-text-secondary">تذكرني</span>
              </label>
              <button type="button" className="text-sm text-rewox-accent hover:underline">
                نسيت كلمة المرور؟
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-rewox-accent hover:bg-rewox-accent-hover text-white font-medium rounded-lg animate-slide-up-delay-3"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'تسجيل الدخول'
              )}
            </Button>

            <div className="relative animate-slide-up-delay-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-rewox-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-rewox-bg px-3 text-rewox-text-muted">أو</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full h-11 border-rewox-border hover:bg-gray-50 font-medium rounded-lg animate-slide-up-delay-4"
              onClick={() => {
                setEmail('demo@rewox.app');
                setPassword('password');
              }}
            >
              <svg className="w-5 h-5 ml-2" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                  fill="#EA4335"
                />
              </svg>
              تسجيل الدخول بـ Google
            </Button>

            <p className="text-sm text-center text-rewox-text-secondary animate-slide-up-delay-4">
              ليس لديك حساب؟{' '}
              <button type="button" className="text-rewox-accent hover:underline font-medium">
                أنشئ حساباً جديداً
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Left side - Illustration */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-purple-50 to-green-50 p-12">
        <div className="max-w-md">
          <img
            src="/images/login-illustration.png"
            alt="Social Media Dashboard"
            className="w-full h-auto"
          />
          <div className="mt-8 text-center">
            <h2 className="text-xl font-bold text-rewox-text mb-2">
              أتمتة السوشال ميديا بذكاء
            </h2>
            <p className="text-sm text-rewox-text-secondary">
              جدول منشوراتك على فيسبوك، إنستغرام، تويتر، ولينكدإن من مكان واحد
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
