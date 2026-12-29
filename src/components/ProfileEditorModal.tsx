import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { DEFAULT_SPEAKER_PROFILES, type SpeakerProfile } from '../data/slidesData';
import { STARTUP_LOGOS, type StartupBrandKey } from '../data/slideIcons';
import { STARTUP_SHOWCASE_ORDER } from '../data/videoChoreography';
import {
  formatVideoFileSize,
  type StartupVideoAssetMap,
  type StartupVideoChangeMap,
} from '../utils/startupVideoDb';
import { SpeakerAvatar, TEXT_EASE } from './MotionPrimitives';

interface ProfileEditorModalProps {
  isOpen: boolean;
  profiles: SpeakerProfile[];
  importedVideos: StartupVideoAssetMap;
  onClose: () => void;
  onSave: (
    updatedProfiles: SpeakerProfile[],
    videoChanges: StartupVideoChangeMap
  ) => Promise<void>;
}

function resizeImageFileToDataUrl(file: File, maxDimension = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('ملف الصورة غير صالح.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/png', 0.9);
        resolve(compressed);
      };
      img.onerror = () => reject(new Error('تعذر تحميل الصورة المختارة.'));
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export const ProfileEditorModal: React.FC<ProfileEditorModalProps> = ({
  isOpen,
  profiles,
  importedVideos,
  onClose,
  onSave,
}) => {
  const [draft, setDraft] = React.useState<SpeakerProfile[]>(profiles);
  const [videoChanges, setVideoChanges] = React.useState<StartupVideoChangeMap>({});
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (isOpen) {
      setDraft(profiles.map((p) => ({ ...p })));
      setVideoChanges({});
      setErrorMsg(null);
      setIsSaving(false);
    }
  }, [isOpen, profiles]);

  const handleFieldChange = (id: number, field: 'name' | 'role', value: string) => {
    setDraft((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        if (field === 'name') {
          const nextInitial = value.trim().charAt(0) || p.initials;
          return { ...p, name: value, initials: nextInitial };
        }
        return { ...p, role: value };
      })
    );
  };

  const handleFileUpload = async (id: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('يرجى اختيار ملف صورة صالح (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 6 * 1024 * 1024) {
      setErrorMsg('حجم الصورة كبير جدًا (الحد الأقصى 6 ميجابايت).');
      return;
    }

    try {
      setErrorMsg(null);
      const dataUrl = await resizeImageFileToDataUrl(file);
      setDraft((prev) =>
        prev.map((p) => (p.id === id ? { ...p, avatarUrl: dataUrl } : p))
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر معالجة الصورة.');
    }
  };

  const handleRemoveAvatar = (id: number) => {
    setDraft((prev) =>
      prev.map((p) => (p.id === id ? { ...p, avatarUrl: null } : p))
    );
  };

  const handleVideoFileSelect = (
    brand: StartupBrandKey,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isVideoMime = file.type.startsWith('video/');
    const isVideoExt =
      lowerName.endsWith('.mp4') ||
      lowerName.endsWith('.webm') ||
      lowerName.endsWith('.mov') ||
      lowerName.endsWith('.m4v');

    if (!isVideoMime && !isVideoExt) {
      setErrorMsg('يرجى اختيار ملف فيديو صالح بصيغة MP4 أو صيغة فيديو مدعومة.');
      return;
    }

    setErrorMsg(null);
    setVideoChanges((prev) => ({
      ...prev,
      [brand]: { action: 'set', file },
    }));
  };

  const handleClearVideo = (brand: StartupBrandKey) => {
    setErrorMsg(null);
    setVideoChanges((prev) => {
      if (importedVideos[brand]) {
        return { ...prev, [brand]: { action: 'delete' } };
      }
      const next = { ...prev };
      delete next[brand];
      return next;
    });
  };

  const handleResetDefaults = () => {
    setDraft(DEFAULT_SPEAKER_PROFILES.map((p) => ({ ...p })));
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hasEmptyName = draft.some((p) => p.name.trim().length === 0);
    if (hasEmptyName) {
      setErrorMsg('يرجى إدخال اسم لكل متدخل قبل الحفظ.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);
      await onSave(draft, videoChanges);
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر حفظ التغييرات أو ملفات الفيديو في المتصفح.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="profile-editor-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 p-4 backdrop-blur-xs print:hidden"
          onClick={() => {
            if (!isSaving) onClose();
          }}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-editor-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: TEXT_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="gpu-layer flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border border-[#E2E5EB] bg-[#F4F5F7] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E2E5EB] bg-white px-6 py-4">
              <div>
                <h2 id="profile-editor-title" className="text-xl font-black text-[#111827]">
                  تعديل بروفيلات المتدخلين
                </h2>
                <p className="text-xs font-semibold text-[#6B7280]">
                  تخصيص الأسماء والصور واستيراد فيديوهات المقاولات الأربع قبل بدء العرض
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={isSaving}
                aria-label="إغلاق نافذة التعديل"
                className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E2E5EB] bg-[#F4F5F7] text-[#374151] transition-colors hover:bg-[#1F242D] hover:text-white disabled:opacity-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
              <div className="flex-1 space-y-3.5 overflow-y-auto p-5 md:p-6">
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Speaker Profiles Section */}
                {draft.map((profile) => (
                  <div
                    key={profile.id}
                    className="flex flex-col gap-4 rounded-[16px] border border-[#E2E5EB] bg-white p-4 shadow-2xs sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:gap-2">
                      <SpeakerAvatar profile={profile} size="lg" />
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor={`avatar-upload-${profile.id}`}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E2E5EB] bg-[#F4F5F7] px-2.5 py-1 text-xs font-bold text-[#374151] transition-colors hover:bg-[#1F242D] hover:text-white"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>صورة</span>
                          <input
                            id={`avatar-upload-${profile.id}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(profile.id, e)}
                            className="sr-only"
                          />
                        </label>
                        {profile.avatarUrl && (
                          <button
                            type="button"
                            onClick={() => handleRemoveAvatar(profile.id)}
                            aria-label={`إزالة صورة ${profile.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECEEF2] text-[#374151] transition-colors hover:bg-[#1F242D] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`speaker-name-${profile.id}`}
                          className="mb-1 flex items-center justify-between gap-2 text-xs font-extrabold text-[#111827]"
                        >
                          <span>اسم المتدخل ({profile.sessionLabel})</span>
                          {profile.id === 0 && (
                            <span className="rounded-full bg-[#1F242D] px-2 py-0.5 text-[10px] font-bold text-white">
                              المقدمة والخاتمة
                            </span>
                          )}
                        </label>
                        <input
                          id={`speaker-name-${profile.id}`}
                          type="text"
                          value={profile.name}
                          onChange={(e) => handleFieldChange(profile.id, 'name', e.target.value)}
                          maxLength={60}
                          required
                          className="w-full rounded-[12px] border border-[#E2E5EB] bg-[#F4F5F7]/60 px-3.5 py-2 text-sm font-bold text-[#111827] focus:border-[#1F242D] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`speaker-role-${profile.id}`}
                          className="mb-1 block text-xs font-extrabold text-[#111827]"
                        >
                          الصفة / الدور
                        </label>
                        <input
                          id={`speaker-role-${profile.id}`}
                          type="text"
                          value={profile.role}
                          onChange={(e) => handleFieldChange(profile.id, 'role', e.target.value)}
                          maxLength={80}
                          className="w-full rounded-[12px] border border-[#E2E5EB] bg-[#F4F5F7]/60 px-3.5 py-2 text-sm font-semibold text-[#374151] focus:border-[#1F242D] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Dedicated Video Import Section (IndexedDB Persistent Large-File Storage) */}
                <section
                  className="mt-5 rounded-[18px] border border-[#D1D5DB] bg-white p-4 shadow-2xs md:p-5"
                  aria-labelledby="video-import-section-title"
                  data-testid="video-import-section"
                >
                  <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#E2E5EB] pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[#1F242D] text-white">
                        <Film className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3
                          id="video-import-section-title"
                          className="text-base font-black text-[#111827]"
                        >
                          استيراد فيديوهات المقاولات (Import)
                        </h3>
                        <p className="text-[11px] font-semibold text-[#6B7280]">
                          تُحفظ الفيديوهات محلياً داخل المتصفح (IndexedDB) لدعم الملفات الكبيرة وتبقى محفوظة بعد تحديث الصفحة
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {STARTUP_SHOWCASE_ORDER.map((item, idx) => {
                      const logo = STARTUP_LOGOS[item.brand];
                      const pendingChange = videoChanges[item.brand];
                      const persistedAsset = importedVideos[item.brand];

                      const activeFileName =
                        pendingChange?.action === 'set'
                          ? pendingChange.file.name
                          : pendingChange?.action === 'delete'
                            ? null
                            : persistedAsset?.fileName ?? null;

                      const activeFileSize =
                        pendingChange?.action === 'set'
                          ? pendingChange.file.size
                          : pendingChange?.action === 'delete'
                            ? null
                            : persistedAsset?.size ?? null;

                      const hasImported = Boolean(activeFileName);

                      return (
                        <div
                          key={item.brand}
                          data-testid={`video-import-slot-${item.brand}`}
                          className="flex flex-col justify-between gap-3 rounded-[14px] border border-[#E2E5EB] bg-[#F8F9FA] px-3.5 py-3 sm:flex-row sm:items-center"
                        >
                          {/* Brand Identity + Status Badge */}
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              dir="ltr"
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F242D] text-[11px] font-black text-white tabular-nums"
                            >
                              0{idx + 1}
                            </span>

                            <span className="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-[#E2E5EB] bg-white px-1.5 py-1">
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                className="max-h-full max-w-full object-contain"
                              />
                            </span>

                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  dir="ltr"
                                  className="text-xs font-black tracking-wider text-[#111827]"
                                >
                                  {item.brand}
                                </span>
                                <span
                                  dir="ltr"
                                  className="font-mono text-[11px] font-semibold text-[#6B7280]"
                                >
                                  ({item.videoFilename})
                                </span>
                              </div>

                              {hasImported ? (
                                <div
                                  className="flex flex-wrap items-center gap-1.5"
                                  data-testid={`video-status-${item.brand}`}
                                >
                                  <span className="inline-flex items-center rounded-full bg-[#1F242D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                                    تم الاستيراد ✓
                                  </span>
                                  <span
                                    dir="ltr"
                                    className="max-w-[200px] truncate text-[11px] font-bold text-[#374151]"
                                    title={activeFileName ?? undefined}
                                  >
                                    {activeFileName}
                                  </span>
                                  {activeFileSize !== null && (
                                    <span
                                      dir="ltr"
                                      className="text-[10px] font-semibold text-[#6B7280] tabular-nums"
                                    >
                                      • {formatVideoFileSize(activeFileSize)}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span
                                  className="inline-block text-[11px] font-semibold text-[#6B7280]"
                                  data-testid={`video-status-${item.brand}`}
                                >
                                  المسار الافتراضي ({item.videoFilename})
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Upload + Clear Controls */}
                          <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                            <label
                              htmlFor={`startup-video-upload-${item.brand}`}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-extrabold text-[#111827] transition-colors hover:border-[#1F242D] hover:bg-[#1F242D] hover:text-white"
                            >
                              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{hasImported ? 'تغيير' : 'استيراد'}</span>
                              <input
                                id={`startup-video-upload-${item.brand}`}
                                data-testid={`video-file-input-${item.brand}`}
                                type="file"
                                accept="video/mp4,video/*"
                                onChange={(e) => handleVideoFileSelect(item.brand, e)}
                                className="sr-only"
                              />
                            </label>

                            {hasImported && (
                              <button
                                type="button"
                                onClick={() => handleClearVideo(item.brand)}
                                data-testid={`video-clear-${item.brand}`}
                                aria-label={`حذف فيديو ${item.brand}`}
                                className="inline-flex items-center gap-1 rounded-[10px] border border-[#E2E5EB] bg-[#ECEEF2] px-2.5 py-1.5 text-xs font-bold text-[#374151] transition-colors hover:border-[#1F242D] hover:bg-[#1F242D] hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>حذف</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5EB] bg-white px-6 py-4">
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#E2E5EB] bg-[#F4F5F7] px-4 py-2.5 text-xs font-extrabold text-[#374151] transition-colors hover:bg-[#ECEEF2] hover:text-[#111827] disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>استعادة الافتراضي</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSaving}
                    className="rounded-[12px] border border-[#E2E5EB] bg-white px-5 py-2.5 text-sm font-bold text-[#374151] transition-colors hover:bg-[#F4F5F7] disabled:opacity-50"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    data-testid="profile-modal-save"
                    className="rounded-[12px] bg-[#1F242D] px-6 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors hover:bg-[#111827] disabled:opacity-60"
                  >
                    {isSaving ? 'جاري الحفظ...' : 'حفظ'}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
