import React, { useEffect, useRef, useState } from 'react';
import { DOCK_SECTIONS, SectionId } from '../data/profileData';
import { DockEngineBridge } from '../hooks/useLiquidEngine';

interface FloatingDockProps {
  activeSection: SectionId;
  reducedMotion: boolean;
  dockBridgeRef: React.MutableRefObject<DockEngineBridge | null>;
  onNavigate: (id: SectionId) => void;
  onInteractionWake: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeSection,
  reducedMotion,
  dockBridgeRef,
  onNavigate,
  onInteractionWake,
}) => {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [bouncingIdx, setBouncingIdx] = useState<number | null>(null);

  useEffect(() => {
    dockBridgeRef.current = {
      baseSize: 48,
      baseWidth: 0,
      centersX: [],
      topY: 0,
      bottomY: 0,
      currentScales: DOCK_SECTIONS.map(() => 1),
      focusedIndex: focusedIdx,
      pillEl: pillRef.current,
      itemEls: itemRefs.current,
      labelEls: labelRefs.current,
    };
  }, [dockBridgeRef]);

  useEffect(() => {
    if (dockBridgeRef.current) {
      dockBridgeRef.current.focusedIndex = focusedIdx;
      onInteractionWake();
    }
  }, [focusedIdx, dockBridgeRef, onInteractionWake]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    idx: number,
    id: SectionId
  ) => {
    e.preventDefault();
    if (!reducedMotion) {
      setBouncingIdx(idx);
      window.setTimeout(() => {
        setBouncingIdx((cur) => (cur === idx ? null : cur));
      }, 600);
    }
    onNavigate(id);
  };

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-3 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none"
    >
      <div className="relative flex items-end justify-center pointer-events-auto">
        {/* Pil latar tersendiri (daun tanpa anak untuk menjaga animasi tanpa layout anak) */}
        <div
          ref={pillRef}
          aria-hidden="true"
          className="glass-bar absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
          style={{
            height: 'calc(var(--ds) + 20px)',
            width: 'calc(var(--ds) * 8 + 7 * 8px + 20px)',
          }}
        />

        {/* Baris 8 Ikon Aplikasi (Emotikon khas Apple) */}
        <div className="relative flex items-end gap-[4px] sm:gap-[8px] px-[10px] py-[10px]">
          {DOCK_SECTIONS.map((sec, idx) => {
            const isActive = activeSection === sec.id;
            const showLabel = hoveredIdx === idx || focusedIdx === idx;
            const isBouncing = bouncingIdx === idx;

            return (
              <div key={sec.id} className="relative flex flex-col items-center">
                {/* Label Pil Kaca di atas ikon yang disentuh / difokus */}
                <span
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[#0D2624] glass-bar transition-opacity duration-150 ${
                    showLabel ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transform: 'translate3d(-50%, 0, 0)' }}
                >
                  {sec.label}
                </span>

                <a
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={`#${sec.id}`}
                  aria-label={sec.label}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleClick(e, idx, sec.id)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                  onFocus={() => setFocusedIdx(idx)}
                  onBlur={() => setFocusedIdx((cur) => (cur === idx ? null : cur))}
                  className={`dock-item-btn relative flex items-center justify-center rounded-[24%] shadow-[0_6px_14px_-6px_rgba(13,38,36,0.38),inset_0_1px_0_rgba(255,255,255,0.45)] focus-visible:outline-2 focus-visible:outline-[#134E4A] ${
                    isBouncing ? 'dock-bouncing' : ''
                  }`}
                  style={{ background: sec.gradient }}
                >
                  <span
                    aria-hidden="true"
                    className="apple-emoji text-[21px] sm:text-[25px] drop-shadow-[0_1px_2px_rgba(13,38,36,0.22)]"
                  >
                    {sec.emoji}
                  </span>
                </a>

                {/* Titik indikator bagian aktif (5 px hijau zamrud) */}
                <span
                  aria-hidden="true"
                  className={`mt-1 h-[5px] w-[5px] rounded-full bg-[#134E4A] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
