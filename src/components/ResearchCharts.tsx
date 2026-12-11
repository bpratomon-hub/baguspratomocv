import React, { useEffect, useRef, useState } from 'react';
import { PROFILE_DATA } from '../data/profileData';

type CitationViewMode = 'annual' | 'cumulative';

export const CitationBarChart: React.FC = () => {
  const data = PROFILE_DATA.research.yearlyCitations;
  const maxAnnual = 14;
  const maxCum = 34;

  const width = 460;
  const height = 216;
  const padL = 22;
  const padR = 22;
  const padT = 28;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const colW = plotW / data.length;
  const barW = 54;
  const baselineY = padT + plotH;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [viewMode, setViewMode] = useState<CitationViewMode>('annual');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replayAnimation = () => {
    setHasEntered(false);
    window.setTimeout(() => {
      setHasEntered(true);
    }, 60);
  };

  const activeYear = hoveredYear ?? selectedYear;
  const activeEntry = data.find((d) => d.year === activeYear) ?? data[data.length - 1];
  const activeIdx = data.findIndex((d) => d.year === activeEntry.year);
  const prevEntry = activeIdx > 0 ? data[activeIdx - 1] : null;
  const growthPct =
    prevEntry && prevEntry.annual > 0
      ? Math.round(((activeEntry.annual - prevEntry.annual) / prevEntry.annual) * 100)
      : null;

  const currentMax = viewMode === 'annual' ? maxAnnual : maxCum;

  return (
    <div ref={containerRef} className="w-full">
      {/* Toolbar Mode Grafik & Replay */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div
          role="group"
          aria-label="Mode tampilan grafik sitasi"
          className="inline-flex items-center gap-1 rounded-full glass-inner p-1 text-[12px]"
        >
          {(
            [
              { id: 'annual', label: 'Sitasi Tahunan' },
              { id: 'cumulative', label: 'Kumulatif (Total 29)' },
            ] as { id: CitationViewMode; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              aria-pressed={viewMode === mode.id}
              className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                viewMode === mode.id
                  ? mode.id === 'annual'
                    ? 'bg-[#134E4A] text-white shadow-sm'
                    : 'bg-[#B45309] text-white shadow-sm'
                  : 'text-[#46605D] hover:text-[#0D2624]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={replayAnimation}
          aria-label="Putar ulang animasi grafik"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-inner text-[11.5px] font-semibold text-[#134E4A] hover:bg-white transition-colors cursor-pointer"
        >
          <span aria-hidden="true" className="apple-emoji text-[12px]">
            🔄
          </span>
          <span>Putar Ulang</span>
        </button>
      </div>

      {/* Kartu Ringkas Interaktif Tahun Terpilih */}
      <div className="glass-inner rounded-2xl px-3.5 py-2.5 mb-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tabular-nums font-bold text-[#134E4A]">
            Tahun {activeEntry.year}
          </span>
          <span aria-hidden="true" className="text-[#46605D]">
            ·
          </span>
          <span className="tabular-nums text-[#0D2624]">
            <strong>+{activeEntry.annual}</strong> sitasi tahunan
          </span>
          <span aria-hidden="true" className="text-[#46605D]">
            ·
          </span>
          <span className="tabular-nums text-[#B45309] font-semibold">
            Akumulasi {activeEntry.cumulative} sitasi
          </span>
        </div>
        {growthPct !== null && (
          <span
            className={`tabular-nums text-[11.5px] font-semibold ${
              growthPct >= 0 ? 'text-[#134E4A]' : 'text-[#B45309]'
            }`}
          >
            {growthPct >= 0 ? `+${growthPct}%` : `${growthPct}%`} vs {prevEntry?.year}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none"
        role="img"
        aria-label="Grafik batang interaktif sitasi Google Scholar: 2023 sebanyak 4 sitasi, 2024 sebanyak 3 sitasi, 2025 sebanyak 11 sitasi, dan 2026 sebanyak 11 sitasi dengan total kumulatif 29 sitasi."
      >
        {/* Garis dasar tipis bawah saja (tanpa garis kisi memotong angka) */}
        <line
          x1={padL}
          y1={baselineY}
          x2={width - padR}
          y2={baselineY}
          stroke="rgba(19, 78, 74, 0.14)"
          strokeWidth="1.2"
        />

        {/* Batang Sitasi (Tahunan / Kumulatif) dengan Animasi Kemunculan Halus */}
        {data.map((d, i) => {
          const cx = padL + i * colW + colW / 2;
          const displayVal = viewMode === 'annual' ? d.annual : d.cumulative;
          const targetBarH = (displayVal / currentMax) * plotH;
          const currentH = hasEntered ? targetBarH : 0;
          const x = cx - barW / 2;
          const y = baselineY - currentH;
          const isActive = d.year === activeYear;
          const delayMs = i * 95;
          const barFill = viewMode === 'annual'
            ? isActive
              ? '#0F766E'
              : '#134E4A'
            : isActive
            ? '#D97706'
            : '#B45309';

          return (
            <g
              key={d.year}
              tabIndex={0}
              role="button"
              aria-label={`Pilih tahun ${d.year}: ${d.annual} sitasi tahunan, ${d.cumulative} kumulatif`}
              onClick={() => setSelectedYear(d.year)}
              onMouseEnter={() => setHoveredYear(d.year)}
              onMouseLeave={() => setHoveredYear(null)}
              onFocus={() => setSelectedYear(d.year)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedYear(d.year);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {/* Area klik transparan agar mudah disentuh */}
              <rect
                x={padL + i * colW + 4}
                y={padT - 10}
                width={colW - 8}
                height={plotH + 38}
                rx="14"
                fill={
                  isActive
                    ? viewMode === 'annual'
                      ? 'rgba(19, 78, 74, 0.06)'
                      : 'rgba(180, 83, 9, 0.06)'
                    : 'transparent'
                }
              />

              <rect
                x={x}
                y={y}
                width={barW}
                height={currentH}
                rx="11"
                fill={barFill}
                fillOpacity={isActive ? 1 : 0.45}
                style={{
                  transition: `y 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, height 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, fill-opacity 240ms ease, fill 240ms ease`,
                }}
              />

              <text
                x={cx}
                y={y - 9}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill={
                  viewMode === 'annual'
                    ? isActive
                      ? '#134E4A'
                      : '#46605D'
                    : isActive
                    ? '#B45309'
                    : '#46605D'
                }
                className="tabular-nums"
                style={{
                  opacity: hasEntered ? 1 : 0,
                  transition: `y 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 400ms ease ${
                    delayMs + 140
                  }ms`,
                }}
              >
                {displayVal}
              </text>

              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight={isActive ? '700' : '600'}
                fill={isActive ? '#134E4A' : '#46605D'}
                className="tabular-nums"
              >
                {d.year}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legenda & Petunjuk Interaktif */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#46605D]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-sm"
            style={{ backgroundColor: viewMode === 'annual' ? '#134E4A' : '#B45309' }}
            aria-hidden="true"
          />
          <span>
            {viewMode === 'annual'
              ? 'Sitasi Tahunan Google Scholar'
              : 'Akumulasi Sitasi (Total 29)'}
          </span>
        </span>
        <span className="text-[11.5px] text-[#46605D]">
          Klik atau arahkan kursor ke batang tahun
        </span>
      </div>

      {/* Tabel alternatif tersembunyi untuk pembaca layar */}
      <table className="sr-only">
        <caption>Tren sitasi Google Scholar tahunan dan kumulatif</caption>
        <thead>
          <tr>
            <th>Tahun</th>
            <th>Sitasi Tahunan</th>
            <th>Kumulatif Sitasi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.year}>
              <td>{d.year}</td>
              <td>{d.annual}</td>
              <td>{d.cumulative}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface WorkDonutChartProps {
  onSelectCategoryTarget?: (sectionId: string) => void;
}

export const WorkDonutChart: React.FC<WorkDonutChartProps> = ({
  onSelectCategoryTarget,
}) => {
  const dist = PROFILE_DATA.research.workDistribution;
  const total = dist.reduce((acc, item) => acc + item.count, 0); // 12
  const r = 54;
  const circumference = 2 * Math.PI * r;
  const articlesLen = (dist[0].count / total) * circumference;
  const booksLen = (dist[1].count / total) * circumference;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [animatedTotal, setAnimatedTotal] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setAnimatedTotal(total);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [total]);

  useEffect(() => {
    if (!hasEntered) return;
    let frame = 0;
    const totalFrames = 26;
    let rafId = 0;

    const step = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setAnimatedTotal(Math.round(progress * total));
      if (frame < totalFrames) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, total]);

  const activeIdx = hoveredIndex ?? selectedIndex;
  const activeItem = activeIdx !== null ? dist[activeIdx] : null;
  const centerValue = activeItem ? activeItem.count : animatedTotal;
  const centerLabel = activeItem
    ? `${Math.round((activeItem.count / total) * 100)}% Karya`
    : 'Karya Total';

  const handleToggleSlice = (idx: number) => {
    setSelectedIndex((cur) => (cur === idx ? null : idx));
  };

  return (
    <div ref={containerRef} className="flex-1 flex flex-col justify-between gap-4">
      {/* Bilah Ringkas Interaktif Sejajar Kartu Kiri */}
      <div className="glass-inner rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
        <span className="font-semibold text-[#0D2624]">
          {activeItem ? (
            <>
              <span style={{ color: activeItem.color }}>{activeItem.label}</span>
              <span className="text-[#46605D]"> · {activeItem.count} karya</span>
            </>
          ) : (
            <>
              Total <strong className="text-[#134E4A]">{total} Karya</strong> Terindeks
            </>
          )}
        </span>
        {selectedIndex !== null ? (
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="text-[11.5px] font-semibold text-[#134E4A] hover:underline cursor-pointer"
          >
            Tampilkan semua
          </button>
        ) : (
          <span className="tabular-nums text-[11.5px] font-semibold text-[#B45309]">
            58% Artikel · 42% Buku
          </span>
        )}
      </div>

      {/* Area Donat & Rincian */}
      <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
        <div className="relative w-[156px] h-[156px] shrink-0">
          <svg
            viewBox="0 0 150 150"
            className="w-full h-full -rotate-90 overflow-visible"
            role="img"
            aria-label="Diagram donat interaktif distribusi 12 karya terverifikasi: 7 Artikel Jurnal dan Pengabdian serta 5 Buku Non-Fiksi Guepedia."
          >
            <circle
              cx="75"
              cy="75"
              r={r}
              fill="none"
              stroke="rgba(19, 78, 74, 0.08)"
              strokeWidth="20"
            />
            {/* Segmen 0: Artikel Jurnal (7) */}
            <circle
              cx="75"
              cy="75"
              r={r}
              fill="none"
              stroke={dist[0].color}
              strokeWidth={activeIdx === 0 ? 25 : 20}
              strokeOpacity={activeIdx === 1 ? 0.35 : 1}
              strokeDasharray={`${hasEntered ? articlesLen : 0} ${circumference}`}
              strokeDashoffset={0}
              className="cursor-pointer"
              style={{
                transition:
                  'stroke-dasharray 900ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 220ms ease, stroke-opacity 220ms ease',
              }}
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleToggleSlice(0)}
            />
            {/* Segmen 1: Buku Guepedia (5) */}
            <circle
              cx="75"
              cy="75"
              r={r}
              fill="none"
              stroke={dist[1].color}
              strokeWidth={activeIdx === 1 ? 25 : 20}
              strokeOpacity={activeIdx === 0 ? 0.35 : 1}
              strokeDasharray={`${hasEntered ? booksLen : 0} ${circumference}`}
              strokeDashoffset={-articlesLen}
              className="cursor-pointer"
              style={{
                transition:
                  'stroke-dasharray 900ms cubic-bezier(0.22, 1, 0.36, 1) 140ms, stroke-width 220ms ease, stroke-opacity 220ms ease',
              }}
              onMouseEnter={() => setHoveredIndex(1)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleToggleSlice(1)}
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className="tabular-nums text-[28px] font-bold leading-none transition-colors duration-200"
              style={{ color: activeItem ? activeItem.color : '#0D2624' }}
            >
              {centerValue}
            </span>
            <span className="text-[11.5px] font-medium text-[#46605D] mt-1">
              {centerLabel}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {dist.map((item, idx) => {
            const pct = Math.round((item.count / total) * 100);
            const isActive = activeIdx === idx;
            const jumpTarget = idx === 0 ? 'daftar-publikasi' : 'buku';

            return (
              <div
                key={item.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleToggleSlice(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggleSlice(idx);
                  }
                }}
                className={`glass-inner rounded-2xl px-3.5 py-2.5 cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'bg-white shadow-sm ring-1 ring-[#134E4A]/20 scale-[1.01]'
                    : 'hover:bg-white/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#0D2624]">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="tabular-nums font-bold" style={{ color: item.color }}>
                    {item.count}
                  </span>
                </div>

                {/* Bar proporsi mini agar informatif & rapat */}
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#134E4A]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: hasEntered ? `${pct}%` : '0%',
                      backgroundColor: item.color,
                      transition: 'width 850ms cubic-bezier(0.22, 1, 0.36, 1) 180ms',
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mt-1.5">
                  <p className="tabular-nums text-[12px] text-[#46605D]">
                    {pct}% dari total karya
                  </p>
                  {onSelectCategoryTarget && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCategoryTarget(jumpTarget);
                      }}
                      className="text-[11.5px] font-semibold text-[#134E4A] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Lihat daftar ↓
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Petunjuk Interaktif */}
      <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#46605D]">
        <span>Terverifikasi Google Scholar</span>
        <span>Sentuh segmen donat untuk menyorot</span>
      </div>

      <table className="sr-only">
        <caption>Distribusi 12 karya terverifikasi</caption>
        <thead>
          <tr>
            <th>Jenis Karya</th>
            <th>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {dist.map((d) => (
            <tr key={d.label}>
              <td>{d.label}</td>
              <td>{d.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
