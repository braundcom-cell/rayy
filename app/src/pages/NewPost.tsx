import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Image, Calendar, Send, X, Check } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { PLATFORM_CONFIG } from '@/types';
import type { Platform, Post } from '@/types';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type PreviewPlatform = Platform;

const PREVIEW_TABS: { key: PreviewPlatform; label: string }[] = [
  { key: 'facebook', label: 'فيسبوك' },
  { key: 'instagram', label: 'إنستغرام' },
  { key: 'twitter', label: 'تويتر X' },
  { key: 'linkedin', label: 'لينكدإن' },
];

export default function NewPost() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addPost, accounts } = useApp();
  const editPost = (location.state as { editPost?: Post } | null)?.editPost;

  const [content, setContent] = useState(editPost?.content || '');
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(editPost?.platforms || []);
  const [scheduledDate, setScheduledDate] = useState(editPost?.scheduledDate || '');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activePreview, setActivePreview] = useState<PreviewPlatform>('facebook');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const connectedAccounts = accounts.filter(a => a.connected);

  const togglePlatform = (platform: Platform) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
    if (!selectedPlatforms.includes(platform)) {
      setActivePreview(platform);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPlatforms.length === 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newPost: Post = {
        id: editPost?.id || Date.now().toString(),
        content,
        platforms: selectedPlatforms,
        scheduledDate,
        status: scheduledDate ? 'scheduled' : 'draft',
        image: images[0],
        createdAt: editPost?.createdAt || new Date().toISOString(),
      };
      addPost(newPost);
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 600);
  };

  const getAvailablePlatforms = () => {
    const connectedPlatforms = new Set(connectedAccounts.map(a => a.platform));
    return (Object.keys(PLATFORM_CONFIG) as Platform[]).filter(p => connectedPlatforms.has(p));
  };

  const charCount = content.length;
  const maxChars: Record<PreviewPlatform, number> = {
    facebook: 5000,
    instagram: 2200,
    twitter: 280,
    linkedin: 3000,
  };

  return (
    <div className="p-6 animate-fade-in">
      <h2 className="text-lg font-semibold text-rewox-text mb-6">
        {editPost ? 'تعديل المنشور' : 'إنشاء منشور جديد'}
      </h2>

      <div className="flex gap-6 max-w-6xl">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1">
          <div className="bg-white rounded-2xl border border-rewox-border p-6 shadow-sm">
            {/* Content */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-rewox-text mb-2 block">محتوى المنشور</Label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="عن ماذا تريد أن تنشر؟"
                className="min-h-[140px] border-rewox-border focus:border-rewox-accent focus:ring-rewox-accent/20 resize-none text-right"
              />
              <div className="flex justify-between mt-2">
                <span className={cn(
                  'text-xs',
                  charCount > maxChars[activePreview] ? 'text-red-500' : 'text-rewox-text-muted'
                )}>
                  {charCount} / {maxChars[activePreview]}
                </span>
              </div>
            </div>

            {/* Platforms */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-rewox-text mb-3 block">اختر المنصات</Label>
              <div className="grid grid-cols-2 gap-3">
                {getAvailablePlatforms().map((platform) => {
                  const config = PLATFORM_CONFIG[platform];
                  const isSelected = selectedPlatforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      className={cn(
                        'flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-150',
                        isSelected
                          ? 'border-rewox-accent bg-rewox-accent-light'
                          : 'border-rewox-border hover:border-rewox-accent/50 bg-white'
                      )}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white"
                        style={{ backgroundColor: config.color }}
                      >
                        {platform === 'facebook' && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        )}
                        {platform === 'instagram' && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                        )}
                        {platform === 'twitter' && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        )}
                        {platform === 'linkedin' && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        )}
                      </div>
                      <span className="text-sm font-medium flex-1 text-right">{config.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-rewox-accent" />}
                    </button>
                  );
                })}
              </div>
              {getAvailablePlatforms().length === 0 && (
                <p className="text-sm text-rewox-text-muted mt-2">
                  لا توجد حسابات متصلة.{' '}
                  <button type="button" onClick={() => navigate('/accounts')} className="text-rewox-accent hover:underline">
                    اربط حساباً أولاً
                  </button>
                </p>
              )}
            </div>

            {/* Image Upload */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-rewox-text mb-2 block">الصور</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
              <div className="flex flex-wrap gap-3 mb-3">
                {images.map((img, i) => (
                  <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-rewox-border">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-8 border-2 border-dashed border-rewox-border rounded-xl text-rewox-text-muted hover:border-rewox-accent hover:text-rewox-accent transition-colors flex flex-col items-center gap-2"
              >
                <Image className="w-6 h-6" />
                <span className="text-sm">اسحب الصور هنا أو انقر للاختيار</span>
              </button>
            </div>

            {/* Schedule */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-rewox-text mb-2 block">تاريخ ووقت النشر</Label>
              <div className="relative">
                <Input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="border-rewox-border focus:border-rewox-accent focus:ring-rewox-accent/20 h-11"
                />
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rewox-text-muted pointer-events-none" />
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSubmitting || selectedPlatforms.length === 0 || !content.trim()}
                className="flex-1 h-11 bg-rewox-accent hover:bg-rewox-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-150 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {scheduledDate ? 'جدولة المنشور' : 'حفظ كمسودة'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="h-11 px-6 border border-rewox-border rounded-lg text-rewox-text-secondary hover:bg-gray-50 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </form>

        {/* Preview Panel */}
        <div className="w-[320px] hidden xl:block">
          <div className="sticky top-6">
            <Label className="text-sm font-medium text-rewox-text mb-3 block">معاينة مباشرة</Label>
            <div className="bg-rewox-bg rounded-2xl border border-rewox-border p-4">
              {/* Preview Tabs */}
              <div className="flex gap-1 mb-4 bg-gray-100 rounded-lg p-1">
                {PREVIEW_TABS.filter(t => selectedPlatforms.includes(t.key)).map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActivePreview(tab.key)}
                    className={cn(
                      'flex-1 py-1.5 text-xs font-medium rounded-md transition-colors',
                      activePreview === tab.key
                        ? 'bg-white text-rewox-text shadow-sm'
                        : 'text-rewox-text-muted hover:text-rewox-text'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
                {selectedPlatforms.length === 0 && (
                  <span className="flex-1 py-1.5 text-xs text-rewox-text-muted text-center">اختر منصة</span>
                )}
              </div>

              {/* Preview Content */}
              {selectedPlatforms.length > 0 && (
                <div className="bg-white rounded-xl border border-rewox-border overflow-hidden">
                  {/* Platform-specific preview */}
                  {activePreview === 'facebook' && (
                    <FacebookPreview content={content} images={images} />
                  )}
                  {activePreview === 'instagram' && (
                    <InstagramPreview content={content} images={images} />
                  )}
                  {activePreview === 'twitter' && (
                    <TwitterPreview content={content} images={images} />
                  )}
                  {activePreview === 'linkedin' && (
                    <LinkedInPreview content={content} images={images} />
                  )}
                </div>
              )}

              {selectedPlatforms.length === 0 && (
                <div className="bg-white rounded-xl border border-rewox-border p-8 text-center">
                  <p className="text-sm text-rewox-text-muted">اختر منصة لرؤية المعاينة</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FacebookPreview({ content, images }: { content: string; images: string[] }) {
  return (
    <div>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gray-200" />
          <div>
            <p className="text-xs font-semibold">اسم الصفحة</p>
            <p className="text-[10px] text-gray-500">Just now · 🌎</p>
          </div>
        </div>
        <p className="text-xs leading-relaxed mb-3">{content || 'محتوى المنشور...'}</p>
      </div>
      {images.length > 0 && (
        <div className="w-full aspect-square bg-gray-100">
          <img src={images[0]} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="px-3 py-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
        <span>Like</span>
        <span>Comment</span>
        <span>Share</span>
      </div>
    </div>
  );
}

function InstagramPreview({ content, images }: { content: string; images: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 p-3">
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[1.5px]">
          <div className="w-full h-full rounded-full bg-white" />
        </div>
        <span className="text-xs font-semibold">username</span>
      </div>
      <div className="w-full aspect-square bg-gray-100">
        {images.length > 0 ? (
          <img src={images[0]} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <Image className="w-12 h-12" />
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex gap-3 mb-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </div>
        <p className="text-xs">
          <span className="font-semibold ml-1">username</span>
          {content || 'محتوى المنشور...'}
        </p>
      </div>
    </div>
  );
}

function TwitterPreview({ content, images }: { content: string; images: string[] }) {
  return (
    <div className="p-3">
      <div className="flex gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
        <div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold">الاسم</span>
            <span className="text-[10px] text-gray-500">@username · الآن</span>
          </div>
          <p className="text-xs leading-relaxed mt-1">{content || 'محتوى التغريدة...'}</p>
        </div>
      </div>
      {images.length > 0 && (
        <div className="w-full rounded-xl overflow-hidden mt-2 mb-2">
          <img src={images[0]} alt="" className="w-full object-cover" />
        </div>
      )}
      <div className="flex items-center justify-between text-[10px] text-gray-500 pt-2 border-t border-gray-100">
        <span>0 replies</span>
        <span>0 retweets</span>
        <span>0 likes</span>
      </div>
    </div>
  );
}

function LinkedInPreview({ content, images }: { content: string; images: string[] }) {
  return (
    <div>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-full bg-rewox-in-blue flex items-center justify-center text-white text-xs font-bold">
            ص
          </div>
          <div>
            <p className="text-xs font-semibold">اسم الصفحة</p>
            <p className="text-[10px] text-gray-500">@page · الآن</p>
          </div>
        </div>
        <p className="text-xs leading-relaxed mb-3">{content || 'محتوى المنشور...'}</p>
      </div>
      {images.length > 0 && (
        <div className="w-full aspect-video bg-gray-100">
          <img src={images[0]} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="px-3 py-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
        <span>Like</span>
        <span>Comment</span>
        <span>Repost</span>
        <span>Send</span>
      </div>
    </div>
  );
}
