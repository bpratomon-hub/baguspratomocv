import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookItem,
  DOCK_SECTIONS,
  PROFILE_DATA,
  ProjectItem,
  SectionId,
} from './data/profileData';
import { DockEngineBridge, useLiquidEngine } from './hooks/useLiquidEngine';
import { LiquidBackdrop } from './components/LiquidBackdrop';
import { TopMenuBar } from './components/TopMenuBar';
import { FloatingDock } from './components/FloatingDock';
import { SectionsTop } from './components/SectionsTop';
import { SectionsBottom } from './components/SectionsBottom';
import { AccessibleModal } from './components/AccessibleModal';
import { FormattedText } from './components/FormattedText';

function detectTouch(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: none)').matches;
}

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type ModalState =
  | { type: 'synopsis'; book: BookItem }
  | { type: 'purchase'; book: BookItem }
  | { type: 'flipbook'; project: ProjectItem }
  | null;

interface ToastState {
  message: string;
  manualFallbackText?: string;
}

export default function App() {
  const [liteMode, setLiteMode] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => detectTouch());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => detectReducedMotion());

  const [activeSection, setActiveSection] = useState<SectionId>('beranda');
  const [modalState, setModalState] = useState<ModalState>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const orbRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dockBridgeRef = useRef<DockEngineBridge | null>(null);

  const handleAutoLiteMode = useCallback(() => {
    setLiteMode(true);
  }, []);

  const { refreshCache, wakeLoop } = useLiquidEngine({
    liteMode,
    isTouchDevice,
    reducedMotion,
    onAutoLiteMode: handleAutoLiteMode,
    orbRefs,
    dockBridgeRef,
  });

  // Sinkronkan kelas .lite-mode pada root HTML
  useEffect(() => {
    document.documentElement.classList.toggle('lite-mode', liteMode);
    refreshCache();
    wakeLoop();
  }, [liteMode, refreshCache, wakeLoop]);

  // Pantau perubahan media query touch & reduced motion
  useEffect(() => {
    const mqTouch = window.matchMedia('(hover: none)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateTouch = () => setIsTouchDevice(mqTouch.matches);
    const updateMotion = () => setReducedMotion(mqMotion.matches);

    mqTouch.addEventListener('change', updateTouch);
    mqMotion.addEventListener('change', updateMotion);
    return () => {
      mqTouch.removeEventListener('change', updateTouch);
      mqMotion.removeEventListener('change', updateMotion);
    };
  }, []);

  // Scroll-spy garis tengah layar (pasif)
  useEffect(() => {
    let ticking = false;
    const sectionIds = DOCK_SECTIONS.map((s) => s.id);

    const checkActiveSection = () => {
      ticking = false;
      const midY = window.innerHeight * 0.45;
      let current: SectionId = 'beranda';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= 80) {
          current = id;
        }
      }

      // Jika sudah mencapai paling bawah dokumen, sorot Kontak
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'kontak';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkActiveSection);
      }
    };

    checkActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleLiteMode = useCallback(() => {
    setLiteMode((prev) => !prev);
  }, []);

  const handleNavigateSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion]
  );

  const showToast = useCallback((nextToast: ToastState) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(nextToast);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, nextToast.manualFallbackText ? 4500 : 2000);
  }, []);

  const handleCopyText = useCallback(
    async (label: string, text: string) => {
      try {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
          throw new Error('Clipboard API tidak tersedia');
        }
        await navigator.clipboard.writeText(text);
        showToast({ message: `${label} berhasil disalin` });
      } catch {
        showToast({
          message: `Salin manual ${label}:`,
          manualFallbackText: text,
        });
      }
    },
    [showToast]
  );

  return (
    <div className="relative min-h-screen bg-white text-[#0D2624]">
      {/* Lapisan 7 Orb Latar */}
      <LiquidBackdrop orbRefs={orbRefs} />

      {/* Menu Bar Kaca Mengambang Atas */}
      <TopMenuBar
        activeSection={activeSection}
        liteMode={liteMode}
        onToggleLiteMode={handleToggleLiteMode}
      />

      {/* Konten Utama 8 Bagian Bento Grid */}
      <main className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-8">
        <SectionsTop
          onOpenFlipbook={(project) => setModalState({ type: 'flipbook', project })}
          onNavigateSection={handleNavigateSection}
        />

        <SectionsBottom
          onOpenBookSynopsis={(book) => setModalState({ type: 'synopsis', book })}
          onOpenBookPurchase={(book) => setModalState({ type: 'purchase', book })}
          onCopyText={handleCopyText}
          onLayoutMutate={refreshCache}
          onNavigateSection={handleNavigateSection}
        />
      </main>

      {/* macOS Floating Dock */}
      <FloatingDock
        activeSection={activeSection}
        reducedMotion={reducedMotion}
        dockBridgeRef={dockBridgeRef}
        onNavigate={(id) => handleNavigateSection(id)}
        onInteractionWake={wakeLoop}
      />

      {/* Notifikasi Toast Salin (2 detik / tampilkan teks manual bila gagal) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 glass-bar rounded-2xl px-4 py-2.5 text-[13px] font-medium text-[#0D2624] flex items-center gap-2 max-w-[92vw]"
        >
          <span aria-hidden="true" className="apple-emoji text-[15px] shrink-0">
            ✅
          </span>
          <span>{toast.message}</span>
          {toast.manualFallbackText && (
            <code className="px-2 py-0.5 rounded bg-white/80 border border-[#134E4A]/15 text-[12px] select-all">
              {toast.manualFallbackText}
            </code>
          )}
        </div>
      )}

      {/* Modal 1: Sinopsis Buku */}
      <AccessibleModal
        isOpen={modalState?.type === 'synopsis'}
        onClose={() => setModalState(null)}
        title={modalState?.type === 'synopsis' ? modalState.book.title : ''}
        subtitle={
          modalState?.type === 'synopsis'
            ? `${modalState.book.categoryLabel} · ${modalState.book.codeType} ${modalState.book.codeNumber}`
            : undefined
        }
      >
        {modalState?.type === 'synopsis' && (
          <div className="space-y-4 text-[14.5px] leading-[1.7] text-[#0D2624]">
            {modalState.book.subtitle && (
              <p className="font-semibold text-[#46605D] italic">
                <FormattedText text={modalState.book.subtitle} />
              </p>
            )}

            <div className="space-y-3">
              {modalState.book.synopsis.map((para, i) => (
                <p key={i}>
                  <FormattedText text={para} />
                </p>
              ))}
            </div>

            <div className="glass-inner rounded-2xl p-4">
              <p className="text-[12px] font-semibold text-[#B45309] mb-1">
                Ringkasan Gagasan Buku
              </p>
              <p className="text-[14px] text-[#0D2624]">
                “<FormattedText text={modalState.book.promoQuote} />”
              </p>
            </div>

            {modalState.book.scholarNote && (
              <p className="text-[12.5px] text-[#46605D]">
                Catatan terbit: <FormattedText text={modalState.book.scholarNote} />.
              </p>
            )}

            <div className="pt-3 border-t border-[#134E4A]/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[12px] text-[#46605D]">Harga resmi</p>
                <p className="tabular-nums text-[17px] font-bold text-[#134E4A]">
                  {modalState.book.price}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {modalState.book.instagramUrl && (
                  <a
                    href={modalState.book.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-inner text-[13px] font-semibold text-[#0D2624] hover:bg-white"
                  >
                    <span aria-hidden="true" className="apple-emoji text-[13px]">
                      📸
                    </span>
                    <span>Instagram Penerbit</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setModalState({ type: 'purchase', book: modalState.book })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B45309] text-white text-[13px] font-semibold hover:bg-[#92400E] cursor-pointer"
                >
                  <span aria-hidden="true" className="apple-emoji text-[14px]">
                    🛍️
                  </span>
                  <span>Dapatkan Buku</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </AccessibleModal>

      {/* Modal 2: Dapatkan Buku (Info Kanal Resmi + Tautan Instagram & Guepedia) */}
      <AccessibleModal
        isOpen={modalState?.type === 'purchase'}
        onClose={() => setModalState(null)}
        title={modalState?.type === 'purchase' ? modalState.book.title : ''}
        subtitle="Kanal Resmi Pembelian & Verifikasi Penerbit"
      >
        {modalState?.type === 'purchase' && (
          <div className="space-y-4 text-[14px] leading-[1.65] text-[#0D2624]">
            <div className="glass-inner rounded-2xl p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#134E4A]">Penerbit Guepedia</span>
                <span className="tabular-nums font-bold text-[#B45309]">
                  {modalState.book.price}
                </span>
              </div>
              <p className="tabular-nums text-[12.5px] text-[#46605D]">
                Nomor {modalState.book.codeType}: {modalState.book.codeNumber} · Terbit{' '}
                {modalState.book.publishLabel}
              </p>
              {modalState.book.availabilityNote && (
                <p className="text-[12.5px] text-[#134E4A] font-medium pt-1">
                  <FormattedText text={modalState.book.availabilityNote} />
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              <p className="text-[13px] font-semibold text-[#134E4A]">
                Pilihan Kanal Resmi
              </p>

              {modalState.book.instagramUrl && (
                <a
                  href={modalState.book.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
                >
                  <div>
                    <p className="font-semibold text-[#0D2624]">
                      Unggahan Resmi @penerbit_guepedia
                    </p>
                    <p className="text-[12px] text-[#46605D]">
                      Terbit {modalState.book.instagramDate} · Katalog &amp; detail buku di Instagram
                    </p>
                  </div>
                  <span aria-hidden="true" className="text-[#B45309] font-semibold shrink-0">
                    ↗
                  </span>
                </a>
              )}

              <a
                href={`https://www.guepedia.com/`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
              >
                <div>
                  <p className="font-semibold text-[#0D2624]">Situs Resmi Penerbit Guepedia</p>
                  <p className="text-[12px] text-[#46605D]">
                    www.guepedia.com · Cari judul “<FormattedText text={modalState.book.title} />”
                  </p>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={`https://play.google.com/store/search?q=${encodeURIComponent(
                  `${modalState.book.title} Bagus Pratomo Nusantoro`
                )}&c=books`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
              >
                <div>
                  <p className="font-semibold text-[#0D2624]">Google Play Books</p>
                  <p className="text-[12px] text-[#46605D]">
                    Telusuri edisi digital resmi di Google Play Books
                  </p>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <div className="glass-inner rounded-2xl px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#46605D]">
                <span aria-hidden="true" className="apple-emoji text-[15px] shrink-0 mt-0.5">
                  ℹ️
                </span>
                <p>
                  Buku terbitan Guepedia juga tersedia di <em className="italic">marketplace</em>{' '}
                  resmi Guepedia (Shopee &amp; Tokopedia) dengan kata kunci judul buku atau nomor{' '}
                  <span className="tabular-nums font-semibold text-[#0D2624]">
                    {modalState.book.codeNumber}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setModalState({ type: 'synopsis', book: modalState.book })
                }
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#134E4A] hover:underline cursor-pointer"
              >
                <span aria-hidden="true" className="apple-emoji text-[14px]">
                  📖
                </span>
                <span>Lihat Sinopsis Buku</span>
              </button>
            </div>
          </div>
        )}
      </AccessibleModal>

      {/* Modal 3: Pratinjau Flipbook Heyzine + Tombol Tab Baru */}
      <AccessibleModal
        isOpen={modalState?.type === 'flipbook'}
        onClose={() => setModalState(null)}
        title={modalState?.type === 'flipbook' ? modalState.project.title : ''}
        subtitle={
          modalState?.type === 'flipbook' ? modalState.project.subtitle : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {modalState?.type === 'flipbook' && modalState.project.flipbookUrl && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 glass-inner rounded-2xl px-4 py-3 text-[13px]">
              <p className="text-[#46605D]">
                Jika pratinjau sematan tidak muncul karena pembatasan peramban, buka langsung di
                tab baru.
              </p>
              <a
                href={modalState.project.flipbookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#134E4A] text-white text-[13px] font-semibold hover:bg-[#0f3f3c] transition-colors shrink-0"
              >
                <span>Buka di Tab Baru</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="w-full h-[58vh] min-h-[360px] rounded-[20px] overflow-hidden border border-[#134E4A]/15 bg-white">
              <iframe
                src={modalState.project.flipbookUrl}
                title={`Pratinjau Flipbook ${modalState.project.title}`}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        )}
      </AccessibleModal>
    </div>
  );
}
