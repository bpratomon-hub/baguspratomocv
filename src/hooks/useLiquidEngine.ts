import { useEffect, useRef } from 'react';

export interface DockEngineBridge {
  baseSize: number;
  baseWidth: number;
  centersX: number[];
  topY: number;
  bottomY: number;
  currentScales: number[];
  focusedIndex: number | null;
  pillEl: HTMLDivElement | null;
  itemEls: (HTMLAnchorElement | null)[];
  labelEls: (HTMLSpanElement | null)[];
}

interface CachedCard {
  el: HTMLElement;
  top: number;
  left: number;
  width: number;
  height: number;
  isLit: boolean;
}

interface UseLiquidEngineOptions {
  liteMode: boolean;
  isTouchDevice: boolean;
  reducedMotion: boolean;
  onAutoLiteMode: () => void;
  orbRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  dockBridgeRef: React.MutableRefObject<DockEngineBridge | null>;
}

const ORB_AMPLITUDES = [14, 18, 22, 16, 26, 20, 15];

export function useLiquidEngine(options: UseLiquidEngineOptions) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const refreshCacheRef = useRef<() => void>(() => {});
  const wakeLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    const pointer = {
      targetX: -999,
      targetY: -999,
      inside: false,
      orbX: ORB_AMPLITUDES.map(() => 0),
      orbY: ORB_AMPLITUDES.map(() => 0),
    };

    let cachedCards: CachedCard[] = [];
    let rafId: number | null = null;
    let lastFrameTime = 0;
    const frameTimes: number[] = [];
    let autoLiteTriggered = false;

    const rebuildCardAndDockCache = () => {
      const sx = window.scrollX;
      const sy = window.scrollY;
      const els = document.querySelectorAll<HTMLElement>('.liquid-card');
      cachedCards = Array.from(els).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          top: rect.top + sy,
          left: rect.left + sx,
          width: rect.width,
          height: rect.height,
          isLit: false,
        };
      });

      const bridge = optionsRef.current.dockBridgeRef.current;
      if (bridge && bridge.pillEl) {
        const pillRect = bridge.pillEl.getBoundingClientRect();
        bridge.topY = pillRect.top - 16;
        bridge.bottomY = pillRect.bottom + 14;
        bridge.baseWidth = bridge.pillEl.dataset.baseWidth
          ? Number(bridge.pillEl.dataset.baseWidth)
          : pillRect.width;

        const firstItem = bridge.itemEls[0];
        if (firstItem) {
          bridge.baseSize = firstItem.offsetWidth || 48;
        }
        bridge.centersX = bridge.itemEls.map((item) => {
          if (!item) return 0;
          const r = item.getBoundingClientRect();
          const curDx = Number(item.dataset.dx || 0);
          return r.left + r.width / 2 - curDx;
        });
      }
    };

    refreshCacheRef.current = rebuildCardAndDockCache;

    const updateCardsGlow = (clientX: number, clientY: number, active: boolean) => {
      const pageX = clientX + window.scrollX;
      const pageY = clientY + window.scrollY;
      const radius = 300;

      for (let i = 0; i < cachedCards.length; i++) {
        const card = cachedCards[i];
        if (!active) {
          if (card.isLit) {
            card.el.style.setProperty('--glow-op', '0');
            card.isLit = false;
          }
          continue;
        }

        const nearX = Math.max(card.left, Math.min(pageX, card.left + card.width));
        const nearY = Math.max(card.top, Math.min(pageY, card.top + card.height));
        const dist = Math.hypot(pageX - nearX, pageY - nearY);

        if (dist <= radius) {
          const localX = pageX - card.left;
          const localY = pageY - card.top;
          card.el.style.setProperty('--mx', `${localX.toFixed(1)}px`);
          card.el.style.setProperty('--my', `${localY.toFixed(1)}px`);
          if (!card.isLit) {
            card.el.style.setProperty('--glow-op', '1');
            card.isLit = true;
          }
        } else if (card.isLit) {
          card.el.style.setProperty('--glow-op', '0');
          card.isLit = false;
        }
      }
    };

    const tick = (now: number) => {
      rafId = null;
      const opts = optionsRef.current;

      if (lastFrameTime > 0) {
        const dt = now - lastFrameTime;
        if (dt > 0 && dt < 100) {
          frameTimes.push(dt);
          if (frameTimes.length > 60) frameTimes.shift();
          if (!autoLiteTriggered && !opts.liteMode && frameTimes.length === 60) {
            const avg = frameTimes.reduce((acc, v) => acc + v, 0) / 60;
            if (avg > 22) {
              autoLiteTriggered = true;
              opts.onAutoLiteMode();
            }
          }
        }
      }
      lastFrameTime = now;

      let needsNextFrame = false;
      const easeOrb = opts.reducedMotion ? 1 : 0.14;
      const easeDock = opts.reducedMotion ? 1 : 0.28;

      // 1. Update 7 Orb Parallax
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const normX = pointer.inside && !opts.isTouchDevice ? (pointer.targetX / vw - 0.5) * 2 : 0;
      const normY = pointer.inside && !opts.isTouchDevice ? (pointer.targetY / vh - 0.5) * 2 : 0;

      for (let i = 0; i < ORB_AMPLITUDES.length; i++) {
        const orbEl = opts.orbRefs.current[i];
        if (!orbEl) continue;
        const amp = opts.liteMode || opts.reducedMotion ? 0 : ORB_AMPLITUDES[i];
        const tx = -normX * amp;
        const ty = -normY * amp;
        const dox = tx - pointer.orbX[i];
        const doy = ty - pointer.orbY[i];

        if (Math.abs(dox) > 0.05 || Math.abs(doy) > 0.05) {
          pointer.orbX[i] += dox * easeOrb;
          pointer.orbY[i] += doy * easeOrb;
          needsNextFrame = true;
        } else {
          pointer.orbX[i] = tx;
          pointer.orbY[i] = ty;
        }

        orbEl.style.transform = `translate3d(${pointer.orbX[i].toFixed(2)}px, ${pointer.orbY[
          i
        ].toFixed(2)}px, 0)`;
      }

      // 2. Update macOS Floating Dock Magnification
      const bridge = opts.dockBridgeRef.current;
      if (bridge && bridge.itemEls.length > 0) {
        const isPointerInDock =
          !opts.isTouchDevice &&
          pointer.inside &&
          pointer.targetY >= bridge.topY &&
          pointer.targetY <= bridge.bottomY &&
          bridge.centersX.length > 0;

        const sigma = 1.9 * bridge.baseSize;
        const targetScales = bridge.itemEls.map((_, idx) => {
          if (isPointerInDock) {
            const d = Math.abs(pointer.targetX - bridge.centersX[idx]);
            return 1 + 0.75 * Math.exp(-(d * d) / (2 * sigma * sigma));
          }
          if (bridge.focusedIndex === idx) {
            return 1.4;
          }
          return 1;
        });

        let dockMoving = false;
        for (let i = 0; i < bridge.currentScales.length; i++) {
          const diff = targetScales[i] - bridge.currentScales[i];
          if (Math.abs(diff) > 0.002) {
            bridge.currentScales[i] += diff * easeDock;
            dockMoving = true;
          } else {
            bridge.currentScales[i] = targetScales[i];
          }
        }
        if (dockMoving) needsNextFrame = true;

        const extras = bridge.currentScales.map((s) => (s - 1) * bridge.baseSize);
        const totalExtra = extras.reduce((a, b) => a + b, 0);
        let runningLeft = 0;

        for (let i = 0; i < bridge.itemEls.length; i++) {
          const item = bridge.itemEls[i];
          const label = bridge.labelEls[i];
          const s = bridge.currentScales[i];
          const extra = extras[i];
          const dx = runningLeft + extra * 0.5 - totalExtra * 0.5;
          runningLeft += extra;

          if (item) {
            item.dataset.dx = dx.toFixed(2);
            item.style.setProperty('--dx', `${dx.toFixed(2)}px`);
            item.style.setProperty('--ds-scale', s.toFixed(3));
            item.style.transform = `translate3d(${dx.toFixed(2)}px, 0, 0) scale(${s.toFixed(3)})`;
          }
          if (label) {
            const liftY = -(s - 1) * bridge.baseSize * 0.92;
            label.style.transform = `translate3d(calc(-50% + ${dx.toFixed(
              2
            )}px), ${liftY.toFixed(2)}px, 0)`;
          }
        }

        if (bridge.pillEl && bridge.baseWidth > 0) {
          const nextWidth = bridge.baseWidth + totalExtra * 0.92;
          bridge.pillEl.style.width = `${nextWidth.toFixed(1)}px`;
        }
      }

      if (needsNextFrame) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };
    wakeLoopRef.current = scheduleTick;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.inside = true;
      updateCardsGlow(e.clientX, e.clientY, true);
      scheduleTick();
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.inside = true;
      if (e.pointerType === 'touch') {
        updateCardsGlow(e.clientX, e.clientY, true);
      }
      scheduleTick();
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        updateCardsGlow(e.clientX, e.clientY, false);
      }
      scheduleTick();
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
      updateCardsGlow(-999, -999, false);
      scheduleTick();
    };

    const handleResize = () => {
      rebuildCardAndDockCache();
      scheduleTick();
    };

    const rebuildAndObserveReveals = () => {
      const cards = document.querySelectorAll<HTMLElement>('.liquid-card');
      cards.forEach((card, idx) => {
        if (!card.classList.contains('reveal-card')) {
          card.classList.add('reveal-card');
          card.style.setProperty('--reveal-delay', `${(idx % 4) * 70}ms`);
        }
      });

      if (optionsRef.current.reducedMotion || typeof IntersectionObserver === 'undefined') {
        cards.forEach((card) => card.classList.add('is-visible'));
        return () => {};
      }

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
          card.classList.add('is-visible');
        }
      });

      const io = new IntersectionObserver(
        (entries) => {
          let revealedAny = false;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              if (!target.classList.contains('is-visible')) {
                target.classList.add('is-visible');
                revealedAny = true;
              }
              io.unobserve(target);
            }
          });
          if (revealedAny) {
            window.setTimeout(rebuildCardAndDockCache, 760);
          }
        },
        { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
      );

      cards.forEach((card) => {
        if (!card.classList.contains('is-visible')) {
          io.observe(card);
        }
      });

      return () => io.disconnect();
    };

    const disconnectReveal = rebuildAndObserveReveals();

    rebuildCardAndDockCache();
    const bridge = optionsRef.current.dockBridgeRef.current;
    if (bridge?.pillEl && !bridge.pillEl.dataset.baseWidth) {
      bridge.pillEl.dataset.baseWidth = String(bridge.pillEl.getBoundingClientRect().width);
      bridge.baseWidth = Number(bridge.pillEl.dataset.baseWidth);
    }

    const resizeObserver = new ResizeObserver(() => {
      rebuildCardAndDockCache();
    });
    resizeObserver.observe(document.body);

    const mutationObserver = new MutationObserver(() => {
      const cards = document.querySelectorAll<HTMLElement>('.liquid-card:not(.reveal-card)');
      if (cards.length > 0) {
        cards.forEach((card, idx) => {
          card.classList.add('reveal-card');
          card.style.setProperty('--reveal-delay', `${(idx % 3) * 60}ms`);
          card.classList.add('is-visible');
        });
        rebuildCardAndDockCache();
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      disconnectReveal();
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return {
    refreshCache: () => refreshCacheRef.current(),
    wakeLoop: () => wakeLoopRef.current(),
  };
}
