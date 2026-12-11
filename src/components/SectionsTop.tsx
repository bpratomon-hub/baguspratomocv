import React, { useEffect, useRef, useState } from 'react';
import { PROFILE_DATA, ProjectItem } from '../data/profileData';
import { FormattedText } from './FormattedText';
import { InstagramCarousel } from './InstagramCarousel';

interface SectionsTopProps {
  onOpenFlipbook: (project: ProjectItem) => void;
  onNavigateSection: (id: string) => void;
}

function AnimatedMetric({
  target,
  decimals = 0,
}: {
  target: number;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const runAnim = () => {
      let frame = 0;
      const totalFrames = 32;
      let raf = 0;
      const step = () => {
        frame += 1;
        const p = 1 - Math.pow(1 - frame / totalFrames, 3);
        setVal(target * p);
        if (frame < totalFrames) {
          raf = requestAnimationFrame(step);
        } else {
          setVal(target);
        }
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    };

    if (!el || typeof IntersectionObserver === 'undefined') {
      return runAnim();
    }

    let cleanup: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          cleanup = runAnim();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (cleanup) cleanup();
    };
  }, [target]);

  const formatted =
    decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));
  return <span ref={ref}>{formatted}</span>;
}

function EmojiIcon({
  symbol,
  className = 'text-[16px]',
}: {
  symbol: string;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`apple-emoji shrink-0 ${className}`}>
      {symbol}
    </span>
  );
}

function getProjectEmoji(id: string): string {
  switch (id) {
    case 'antroposen':
      return '🌍';
    case 'generush':
      return '🧬';
    case 'tuba-chapter':
      return '🌱';
    case 'pjbl-ulin':
      return '🌳';
    default:
      return '🧩';
  }
}

export const SectionsTop: React.FC<SectionsTopProps> = ({
  onOpenFlipbook,
  onNavigateSection,
}) => {
  // Urutan kronologis untuk chip jalur pendidikan di Hero: SMA -> S1 -> S2
  const heroEduChrono = [...PROFILE_DATA.education].reverse();

  const highlightEmojis = ['📄', '🧩', '💻'];
  const positioningEmojis = ['🔬', '🌍', '🌳', '✍️'];

  return (
    <>
      {/* 1. BERANDA */}
      <section
        id="beranda"
        aria-labelledby="hero-heading"
        className="scroll-mt-20 pt-16 sm:pt-20 pb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4 items-stretch">
          {/* Hero Utama (8 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-8 rounded-[30px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309] mb-2">
                <EmojiIcon symbol="🎓" className="text-[14px]" />
                <span>Profil Akademik &amp; Portofolio</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display-serif font-bold text-[30px] sm:text-[40px] leading-[1.15] tracking-tight text-[#134E4A] [text-wrap:balance]"
              >
                {PROFILE_DATA.name}
              </h1>

              <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#0D2624] max-w-2xl">
                <FormattedText text={PROFILE_DATA.taglineId} />
              </p>

              <p
                lang="en"
                className="mt-2 text-[13.5px] leading-[1.55] text-[#46605D] italic max-w-2xl"
              >
                {PROFILE_DATA.taglineEn}
              </p>

              {/* Jalur Pendidikan Berlogo 20px (SMAN 1 Tayan Hulu -> UNTAN -> UNY) */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {heroEduChrono.map((edu, idx) => (
                  <React.Fragment key={edu.id}>
                    <div className="glass-inner inline-flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 text-[12.5px] font-medium text-[#0D2624]">
                      <span
                        className={`w-5 h-5 flex items-center justify-center shrink-0 overflow-hidden ${
                          edu.hasWhiteLogoBg ? 'bg-white rounded-full p-[1px]' : ''
                        }`}
                      >
                        <img
                          src={edu.logo}
                          alt={edu.logoAlt}
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain"
                        />
                      </span>
                      <span className="whitespace-nowrap">
                        {edu.id === 'sma-tayan'
                          ? 'SMA Negeri 1 Tayan Hulu (2017–2020, IPA)'
                          : edu.id === 's1-untan'
                          ? 'S1 Pendidikan Biologi FKIP UNTAN'
                          : 'S2 Magister Pendidikan Biologi FMIPA UNY'}
                      </span>
                    </div>
                    {idx < heroEduChrono.length - 1 && (
                      <span aria-hidden="true" className="text-[#46605D] text-xs font-medium">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Dua Tombol CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#riset"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('riset');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#134E4A] text-white text-[14px] font-semibold hover:bg-[#0f3f3c] transition-colors whitespace-nowrap shrink-0 shadow-[0_10px_24px_-10px_rgba(19,78,74,0.55)]"
              >
                <EmojiIcon symbol="📖" className="text-[15px]" />
                <span>Artikel Jurnal</span>
              </a>

              <a
                href="#proyek"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('proyek');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-inner text-[#B45309] border border-[#B45309]/25 hover:bg-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <EmojiIcon symbol="🧩" className="text-[15px]" />
                <span>
                  Produk &amp; <em className="italic">Website</em>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Kartu Foto Profil (4 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-4 rounded-[30px] p-6 flex flex-col items-center justify-center text-center">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-[36%] p-[3px] bg-white shadow-[0_14px_30px_-14px_rgba(19,78,74,0.3)] overflow-hidden">
              <img
                src={PROFILE_DATA.photo}
                alt={PROFILE_DATA.photoAlt}
                width={720}
                height={720}
                fetchPriority="high"
                className="w-full h-full object-cover object-[50%_20%] rounded-[35%]"
              />
            </div>

            <div className="mt-5 w-full">
              <p className="text-[14px] font-semibold text-[#0D2624]">Media Sosial</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <a
                  href={PROFILE_DATA.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass-inner px-3 py-1.5 text-[12.5px] font-semibold text-[#0D2624] hover:bg-white hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <img
                    src={PROFILE_DATA.socialLogos.instagram}
                    alt="Logo Instagram"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <span>Instagram</span>
                </a>
                <a
                  href={PROFILE_DATA.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass-inner px-3 py-1.5 text-[12.5px] font-semibold text-[#0D2624] hover:bg-white hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <img
                    src={PROFILE_DATA.socialLogos.youtube}
                    alt="Logo YouTube"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <span>YouTube</span>
                </a>
                <a
                  href={PROFILE_DATA.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass-inner px-3 py-1.5 text-[12.5px] font-semibold text-[#0D2624] hover:bg-white hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <img
                    src={PROFILE_DATA.socialLogos.linkedin}
                    alt="Logo LinkedIn"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* 4 Kartu Metrik (2 kolom di ponsel <640px, 4 kolom di tablet/desktop) */}
          <div className="col-span-1 sm:col-span-6 lg:col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] sm:text-[36px] font-bold text-[#134E4A] leading-none">
                  <AnimatedMetric target={3.98} decimals={2} />
                </p>
                <EmojiIcon symbol="🎓" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                IPK S2 · Pendidikan Biologi UNY
              </p>
            </div>

            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] sm:text-[36px] font-bold text-[#134E4A] leading-none">
                  <AnimatedMetric target={PROFILE_DATA.metrics.citations} />
                </p>
                <img
                  src={PROFILE_DATA.socialLogos.scholar}
                  alt="Logo Google Scholar"
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] object-contain shrink-0"
                />
              </div>
              <p className="tabular-nums text-[13px] font-medium text-[#46605D] mt-2">
                Sitasi Google Scholar · <em className="italic">h-index</em>{' '}
                {PROFILE_DATA.metrics.hIndex}
              </p>
            </div>

            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] sm:text-[36px] font-bold text-[#134E4A] leading-none">
                  <AnimatedMetric target={PROFILE_DATA.metrics.books} />
                </p>
                <EmojiIcon symbol="📚" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                Buku Non-Fiksi Guepedia
              </p>
            </div>

            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] sm:text-[36px] font-bold text-[#B45309] leading-none">
                  <AnimatedMetric target={PROFILE_DATA.metrics.patents} />
                </p>
                <EmojiIcon symbol="🏅" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                Hak Cipta Terdaftar · HAKI
              </p>
            </div>
          </div>

          {/* Pita Sorotan (12 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[22px] p-3 sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROFILE_DATA.highlightStrip.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.target}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.target.replace('#', ''));
                  }}
                  className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/90 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-white/90 border border-[#134E4A]/10 flex items-center justify-center shrink-0 p-1">
                      {idx === 0 ? (
                        <img
                          src={PROFILE_DATA.socialLogos.scholar}
                          alt="Logo Google Scholar"
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain"
                        />
                      ) : (
                        <EmojiIcon symbol={highlightEmojis[idx]} className="text-[17px]" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#134E4A] truncate">
                        <FormattedText text={item.label} />
                      </p>
                      <p className="text-[12px] text-[#46605D] truncate">
                        <FormattedText text={item.detail} />
                      </p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-[#B45309] font-semibold shrink-0">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TENTANG */}
      <section
        id="tentang"
        aria-labelledby="tentang-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <EmojiIcon symbol="👤" className="text-[14px]" />
            <span>Visi &amp; Latar Akademik</span>
          </p>
          <h2
            id="tentang-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Tentang Saya &amp; Riwayat Pendidikan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4 items-stretch">
          {/* Narasi LinkedIn About (7 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-7 rounded-[30px] p-6 sm:p-8 flex flex-col justify-center">
            <h3 className="text-[17px] font-semibold text-[#134E4A] mb-3">
              Narasi Profil Keilmuan
            </h3>
            <div className="space-y-4 text-[15px] leading-[1.7] text-[#0D2624]">
              {PROFILE_DATA.about.paragraphs.map((p, idx) => (
                <p key={idx}>
                  <FormattedText text={p} />
                </p>
              ))}
            </div>
          </div>

          {/* 2 Kartu Pilar Keahlian Bertumpuk (5 kolom) */}
          <div className="col-span-1 sm:col-span-6 lg:col-span-5 flex flex-col gap-4">
            {PROFILE_DATA.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.number}
                className="liquid-card flex-1 rounded-[22px] p-6 flex flex-col justify-center"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="tabular-nums text-[12px] font-semibold text-[#B45309]">
                    Pilar {pillar.number}
                  </p>
                  {idx === 0 ? (
                    <img
                      src={PROFILE_DATA.socialLogos.sdgs}
                      alt="Logo Sustainable Development Goals (SDGs)"
                      width={22}
                      height={22}
                      className="w-[22px] h-[22px] object-contain shrink-0"
                    />
                  ) : (
                    <EmojiIcon symbol="🧮" className="text-[18px]" />
                  )}
                </div>
                <h3 className="text-[18px] font-semibold text-[#134E4A] mt-1">
                  <FormattedText text={pillar.title} />
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#46605D] mt-2">
                  <FormattedText text={pillar.description} />
                </p>
              </div>
            ))}
          </div>

          {/* Riwayat Pendidikan 3 Jenjang Berlogo 56px (12 kolom, urutan S2 -> S1 -> SMA) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[30px] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
              <h3 className="inline-flex items-center gap-2 text-[18px] font-semibold text-[#134E4A]">
                <EmojiIcon symbol="🎓" className="text-[19px]" />
                <span>Riwayat Pendidikan (SMA hingga Magister)</span>
              </h3>
              <p className="text-[12.5px] text-[#46605D]">
                Urutan kronologis terbalik · S2 → S1 → SMA
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {PROFILE_DATA.education.map((edu) => (
                <article
                  key={edu.id}
                  className="glass-inner rounded-[22px] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      {/* Petak putih berbayang tipis dengan logo 56 px */}
                      <div className="w-[72px] h-[72px] rounded-[18px] bg-white shadow-[0_6px_18px_-6px_rgba(19,78,74,0.18)] border border-[#134E4A]/6 flex items-center justify-center p-2 shrink-0">
                        <img
                          src={edu.logo}
                          alt={edu.logoAlt}
                          width={56}
                          height={56}
                          loading="lazy"
                          decoding="async"
                          className="w-14 h-14 object-contain"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#B45309]">{edu.level}</p>
                        <h4 className="text-[16px] font-bold text-[#0D2624] leading-snug mt-0.5">
                          {edu.school}
                        </h4>
                        <p className="text-[13px] text-[#46605D] mt-0.5">{edu.program}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#134E4A]/8 flex items-center justify-between text-[13px]">
                      <span className="tabular-nums text-[#46605D]">{edu.period}</span>
                      <span className="tabular-nums font-bold text-[#134E4A]">
                        {edu.achievement}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-[13px] leading-[1.55] text-[#0D2624]">
                      {edu.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#134E4A] mt-1">
                            •
                          </span>
                          <span>
                            <FormattedText text={hl} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 4 Petak Positioning (c3) */}
          <div className="col-span-1 sm:col-span-6 lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROFILE_DATA.about.positioningTiles.map((tile, idx) => (
              <div key={idx} className="liquid-card rounded-[22px] p-5">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-white/80 border border-[#134E4A]/10 flex items-center justify-center shrink-0 p-1">
                    {idx === 1 ? (
                      <img
                        src={PROFILE_DATA.socialLogos.sdgs}
                        alt="Logo Sustainable Development Goals (SDGs)"
                        width={18}
                        height={18}
                        className="w-[18px] h-[18px] object-contain"
                      />
                    ) : (
                      <EmojiIcon symbol={positioningEmojis[idx]} className="text-[15px]" />
                    )}
                  </span>
                  <p className="text-[14.5px] font-semibold text-[#134E4A]">
                    <FormattedText text={tile.title} />
                  </p>
                </div>
                <p className="text-[13px] leading-[1.55] text-[#46605D] mt-2">
                  <FormattedText text={tile.detail} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KARIER & ORGANISASI */}
      <section
        id="karier"
        aria-labelledby="karier-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <EmojiIcon symbol="💼" className="text-[14px]" />
            <span>Pengalaman Mengajar, Kemanusiaan &amp; Organisasi</span>
          </p>
          <h2
            id="karier-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Karier &amp; Kepemimpinan Organisasi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4 items-stretch">
          {/* 4 Kartu Pengalaman: 3 kartu ringkas sejajar (4+4+4) + 1 kartu Kampus Mengajar penuh (12) agar tidak ada ruang kosong lebar */}
          {PROFILE_DATA.experience.map((exp, idx) => {
            const isFullRow = exp.id === 'kampus-mengajar';
            const colSpanClass = isFullRow
              ? 'col-span-1 sm:col-span-6 lg:col-span-12'
              : idx === 2
              ? 'col-span-1 sm:col-span-6 lg:col-span-4'
              : 'col-span-1 sm:col-span-3 lg:col-span-4';

            return (
              <article
                key={exp.id}
                className={`liquid-card ${colSpanClass} rounded-[30px] p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#46605D] mb-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span
                        className={`font-semibold ${
                          exp.accent === 'amber' ? 'text-[#B45309]' : 'text-[#134E4A]'
                        }`}
                      >
                        <FormattedText text={exp.status} />
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{exp.period}</span>
                    </div>
                    <EmojiIcon symbol="💼" className="text-[17px]" />
                  </div>

                  <h3 className="text-[19px] font-bold text-[#0D2624] leading-snug">
                    <FormattedText text={exp.role} />
                  </h3>
                  <p className="text-[14.5px] font-semibold text-[#134E4A] mt-0.5">
                    {exp.organization}
                  </p>

                  <p className="text-[14.5px] leading-[1.65] text-[#0D2624] mt-3.5">
                    <FormattedText text={exp.description} />
                  </p>

                  {exp.bullets && (
                    <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[13.5px] leading-[1.55] text-[#0D2624]">
                      {exp.bullets.map((b) => (
                        <li key={b.label} className="glass-inner rounded-xl px-3.5 py-2.5">
                          <span className="font-semibold text-[#134E4A]">{b.label}: </span>
                          <span className="text-[#46605D]">
                            <FormattedText text={b.detail} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}

          {/* Ringkasan Nilai Tambah (12 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[22px] p-6">
            <h3 className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#134E4A] mb-3">
              <EmojiIcon symbol="🏅" className="text-[17px]" />
              <span>Ringkasan Nilai Tambah Pedagogik</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROFILE_DATA.careerValueAdd.map((item) => (
                <div key={item.title} className="glass-inner rounded-2xl p-4">
                  <p className="text-[14.5px] font-semibold text-[#0D2624]">{item.title}</p>
                  <p className="text-[13.5px] leading-[1.6] text-[#46605D] mt-1">
                    <FormattedText text={item.detail} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Daftar Organisasi (12 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[30px] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <h3 className="inline-flex items-center gap-2 text-[18px] font-semibold text-[#134E4A]">
                <EmojiIcon symbol="👥" className="text-[19px]" />
                <span>Organisasi &amp; Pengabdian Nasional</span>
              </h3>
              <p className="text-[12.5px] text-[#46605D]">
                BEM FKIP UNTAN · LDSI At Tarbawi · KKN Kebangsaan XI · KMMD FMIPA UNY
              </p>
            </div>

            <div className="divide-y divide-[#134E4A]/10">
              {PROFILE_DATA.organizations.map((org) => (
                <div
                  key={org.id}
                  className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 items-baseline"
                >
                  <div className="lg:col-span-3">
                    <p className="text-[14.5px] font-bold text-[#0D2624]">{org.org}</p>
                    <p className="tabular-nums text-[12.5px] text-[#46605D]">{org.period}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-[14px] font-semibold text-[#134E4A]">
                      <FormattedText text={org.role} />
                    </p>
                    {org.badge && (
                      <p className="text-[12px] font-medium text-[#B45309] mt-0.5">
                        {org.badge}
                      </p>
                    )}
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-[13.5px] leading-[1.6] text-[#46605D]">
                      <FormattedText text={org.contribution} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel 1: Dinas Adkesma BEM FKIP UNTAN (7 slide) */}
          <InstagramCarousel
            title="Dinas Adkesma BEM FKIP UNTAN"
            subtitle="7 dokumentasi advokasi mahasiswa, Adkesma Call Center, keringanan UKT, dan informasi beasiswa (2023–2024)."
            accountHandle="@bemfkipuntan"
            accountUrl="https://www.instagram.com/bemfkipuntan/"
            slides={PROFILE_DATA.carousels.adkesma}
          />

          {/* Carousel 2: KMMD FMIPA UNY Divisi MEDFO (13 slide) */}
          <InstagramCarousel
            title="Organisasi, Apresiasi, Desain & Kajian KMMD FMIPA UNY"
            subtitle="13 karya dan dokumentasi resmi sebagai Anggota / Staff Divisi MEDFO KMMD FMIPA UNY 2026 & Pengkaji SPEKTRUM."
            accountHandle="@kmmd_fmipauny"
            accountUrl="https://www.instagram.com/kmmd_fmipauny/"
            slides={PROFILE_DATA.carousels.medfo}
          />
        </div>
      </section>

      {/* 4. PROYEK & APLIKASI WEB */}
      <section
        id="proyek"
        aria-labelledby="proyek-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <EmojiIcon symbol="🧩" className="text-[14px]" />
            <span>
              Inovasi Perangkat Ajar, <em className="italic">Flipbook</em> &amp; Platform Web
            </span>
          </p>
          <h2
            id="proyek-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Proyek Pembelajaran &amp; Produk Digital
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4">
          {/* 4 Kartu Proyek (6 kolom masing-masing) */}
          {PROFILE_DATA.projects.map((proj) => (
            <article
              key={proj.id}
              className="liquid-card col-span-1 sm:col-span-6 lg:col-span-6 rounded-[30px] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#46605D] mb-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
                    {proj.id === 'antroposen' ? (
                      <img
                        src={PROFILE_DATA.socialLogos.sdgs}
                        alt="Logo Sustainable Development Goals (SDGs)"
                        width={18}
                        height={18}
                        className="w-[18px] h-[18px] object-contain shrink-0"
                      />
                    ) : (
                      <EmojiIcon symbol={getProjectEmoji(proj.id)} className="text-[16px]" />
                    )}
                    <span>
                      <FormattedText text={proj.subtitle} />
                    </span>
                  </span>
                  <span className="tabular-nums">{proj.period}</span>
                </div>

                <h3 className="text-[19px] font-bold text-[#0D2624] leading-snug">
                  <FormattedText text={proj.title} />
                </h3>

                {proj.copyrightId && (
                  <div className="mt-3 glass-inner rounded-xl px-3.5 py-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px]">
                    <EmojiIcon symbol="✅" className="text-[14px]" />
                    <span className="font-semibold text-[#B45309]">
                      Hak Cipta: {proj.copyrightId}
                    </span>
                    <span aria-hidden="true" className="text-[#46605D]">
                      ·
                    </span>
                    <span className="text-[#46605D]">Terbit {proj.copyrightDate}</span>
                  </div>
                )}

                <p className="text-[14.5px] leading-[1.65] text-[#0D2624] mt-3.5">
                  <FormattedText text={proj.description} />
                </p>

                {proj.highlights && (
                  <ul className="mt-3.5 space-y-2 text-[13.5px] leading-[1.55] text-[#46605D]">
                    {proj.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#134E4A] mt-0.5">
                          •
                        </span>
                        <span>
                          <FormattedText text={h} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {proj.flipbookUrl && (
                <div className="mt-5 pt-4 border-t border-[#134E4A]/10 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenFlipbook(proj)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#134E4A] text-white text-[13px] font-semibold hover:bg-[#0f3f3c] transition-colors cursor-pointer"
                  >
                    <EmojiIcon symbol="📖" className="text-[14px]" />
                    <span>
                      Pratinjau <em className="italic">Flipbook</em>
                    </span>
                  </button>
                  <a
                    href={proj.flipbookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B45309] hover:underline"
                  >
                    <span>Buka Heyzine</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </article>
          ))}

          {/* 2 Kartu Aplikasi Web (6 kolom masing-masing) */}
          <div
            id="proyek-web"
            className="col-span-1 sm:col-span-6 lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-4 scroll-mt-24"
          >
            {PROFILE_DATA.webProducts.map((web) => (
              <article
                key={web.id}
                className="liquid-card lg:col-span-6 rounded-[30px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12.5px] mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
                      <EmojiIcon
                        symbol={web.id === 'bagusedu' ? '📋' : '▶️'}
                        className="text-[15px]"
                      />
                      <span>Aplikasi Web Pembelajaran</span>
                    </span>
                    <span className="text-[#46605D] font-medium">{web.displayUrl}</span>
                  </div>

                  <h3 className="text-[20px] font-bold text-[#134E4A] leading-snug">
                    {web.title}
                  </h3>
                  <p className="text-[13px] font-medium text-[#46605D] mt-1">
                    <FormattedText text={web.target} />
                  </p>
                  <p className="text-[14.5px] leading-[1.65] text-[#0D2624] mt-3">
                    <FormattedText text={web.description} />
                  </p>

                  <ul className="mt-4 space-y-2 text-[13.5px] leading-[1.55] text-[#0D2624]">
                    {web.features.map((feat, i) => (
                      <li key={i} className="glass-inner rounded-xl px-3.5 py-2.5">
                        <FormattedText text={feat} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-[#134E4A]/10">
                  <a
                    href={web.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B45309] text-white text-[13px] font-semibold hover:bg-[#92400E] transition-colors"
                  >
                    <EmojiIcon symbol="🌐" className="text-[14px]" />
                    <span>Buka Aplikasi Web</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
