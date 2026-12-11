import React, { useEffect, useState } from 'react';
import { DOCK_SECTIONS, PROFILE_DATA, SectionId } from '../data/profileData';

interface TopMenuBarProps {
  activeSection: SectionId;
  liteMode: boolean;
  onToggleLiteMode: () => void;
}

function formatClock(): string {
  const now = new Date();
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agt',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];
  const day = days[now.getDay()];
  const date = now.getDate();
  const month = months[now.getMonth()];
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${day} ${date} ${month} ${hh}.${mm}`;
}

export const TopMenuBar: React.FC<TopMenuBarProps> = ({
  activeSection,
  liteMode,
  onToggleLiteMode,
}) => {
  const [clock, setClock] = useState<string>(() => formatClock());

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClock());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  const activeLabel =
    DOCK_SECTIONS.find((s) => s.id === activeSection)?.label ?? 'Beranda';

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-8 pointer-events-none">
      <div className="mx-auto max-w-[1180px] flex justify-center">
        <div className="glass-bar pointer-events-auto w-full rounded-full px-4 sm:px-6 h-10 flex items-center justify-between gap-4 text-[13px] text-[#0D2624]">
          {/* Zona 1: Nama */}
          <a
            href="#beranda"
            className="font-semibold tracking-tight text-[#134E4A] whitespace-nowrap shrink-0 truncate max-w-[175px] sm:max-w-none hover:opacity-80 transition-opacity"
          >
            {PROFILE_DATA.shortName}
          </a>

          {/* Zona 2: Bagian Aktif */}
          <span className="hidden sm:inline-block font-medium text-[#46605D] whitespace-nowrap shrink-0">
            {activeLabel}
          </span>

          {/* Zona 3: Mode Ringan & Jam */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLiteMode}
              aria-pressed={liteMode}
              title="Beralih Mode Ringan untuk animasi lebih hemat daya"
              className={`hidden md:inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                liteMode
                  ? 'bg-[#B45309]/12 border-[#B45309]/25 text-[#B45309]'
                  : 'bg-white/50 hover:bg-white/80 border-[#134E4A]/10 text-[#46605D]'
              }`}
            >
              {liteMode ? 'Mode ringan: aktif' : 'Mode ringan'}
            </button>

            <time
              className="tabular-nums text-[12px] text-[#46605D] whitespace-nowrap shrink-0"
              aria-label="Jam saat ini"
            >
              {clock}
            </time>
          </div>
        </div>
      </div>
    </header>
  );
};
