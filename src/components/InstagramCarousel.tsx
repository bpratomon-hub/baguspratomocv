import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CarouselSlide, PROFILE_DATA } from '../data/profileData';
import { FormattedText } from './FormattedText';

interface InstagramCarouselProps {
  title: string;
  subtitle: string;
  accountHandle: string;
  accountUrl: string;
  slides: CarouselSlide[];
}

export const InstagramCarousel: React.FC<InstagramCarouselProps> = ({
  title,
  subtitle,
  accountHandle,
  accountUrl,
  slides,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const firstSlide = el.querySelector<HTMLElement>('.snap-slide');
    const step = firstSlide ? firstSlide.offsetWidth + 12 : 254;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(slides.length - 1, idx)));
  }, [slides.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollByStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstSlide = el.querySelector<HTMLElement>('.snap-slide');
    const step = firstSlide ? firstSlide.offsetWidth + 12 : 254;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    }
  };

  return (
    <div
      className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[30px] p-5 sm:p-7"
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#B45309] mb-1">
            <img
              src={PROFILE_DATA.socialLogos.instagram}
              alt="Logo Instagram"
              width={14}
              height={14}
              className="w-3.5 h-3.5 object-contain shrink-0"
            />
            <span>Galeri Instagram · {accountHandle}</span>
          </p>
          <h3 className="text-[19px] font-semibold text-[#0D2624] tracking-tight">
            <FormattedText text={title} />
          </h3>
          <p className="text-[13.5px] text-[#46605D] mt-0.5">
            <FormattedText text={subtitle} />
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="tabular-nums text-[12.5px] font-medium text-[#46605D] mr-1">
            {activeIndex + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label={`Salindia sebelumnya untuk ${title}`}
            className="w-9 h-9 rounded-full glass-inner flex items-center justify-center text-[#0D2624] text-[18px] leading-none font-semibold hover:bg-white transition-colors cursor-pointer"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label={`Salindia berikutnya untuk ${title}`}
            className="w-9 h-9 rounded-full glass-inner flex items-center justify-center text-[#0D2624] text-[18px] leading-none font-semibold hover:bg-white transition-colors cursor-pointer"
          >
            <span aria-hidden="true">›</span>
          </button>
          <a
            href={accountUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-medium bg-[#134E4A] text-white hover:bg-[#0f3f3c] transition-colors whitespace-nowrap"
          >
            <img
              src={PROFILE_DATA.socialLogos.instagram}
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
              className="w-3.5 h-3.5 object-contain shrink-0"
            />
            <span>Lihat Akun</span>
            <span aria-hidden="true" className="text-[12px] opacity-90">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} (${slides.length} salindia). Gunakan panah kiri dan kanan untuk menggulir.`}
        className="snap-carousel flex gap-3 overflow-x-auto pb-2 focus-visible:rounded-2xl"
      >
        {slides.map((slide, idx) => (
          <article
            key={slide.id}
            className={`snap-slide shrink-0 w-[230px] sm:w-[248px] rounded-[22px] p-3.5 border border-[#134E4A]/10 bg-gradient-to-br ${slide.gradient} flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]`}
          >
            <div>
              <a
                href={slide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center h-[112px] w-full rounded-[16px] overflow-hidden mb-3 border border-[#134E4A]/10 bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
              >
                <span
                  aria-hidden="true"
                  className="apple-emoji text-[54px] transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_6px_12px_rgba(19,78,74,0.14)]"
                >
                  {slide.emoji}
                </span>

                <span className="tabular-nums absolute top-2 right-2 rounded-full bg-white/95 border border-[#134E4A]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#134E4A]">
                  #{idx + 1}
                </span>
              </a>

              <p className="text-[11.5px] font-semibold text-[#134E4A] mb-1">
                <FormattedText text={slide.tag} />
              </p>

              <h4 className="text-[15px] font-semibold text-[#0D2624] leading-snug">
                <FormattedText text={slide.title} />
              </h4>
            </div>

            <div className="pt-3 mt-3 border-t border-[#134E4A]/10 flex items-center justify-between text-[12px]">
              <span className="text-[#46605D] tabular-nums">{slide.date}</span>
              <a
                href={slide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#134E4A] hover:text-[#B45309] inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Buka Instagram</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
