import React from 'react';

interface LiquidBackdropProps {
  orbRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

const ORB_CONFIGS = [
  {
    color: 'rgba(110, 231, 183, 0.36)', // #6EE7B7
    size: 480,
    top: '-8%',
    left: '-6%',
  },
  {
    color: 'rgba(252, 211, 77, 0.32)', // #FCD34D
    size: 420,
    top: '4%',
    right: '-6%',
  },
  {
    color: 'rgba(125, 211, 252, 0.35)', // #7DD3FC
    size: 460,
    top: '28%',
    left: '10%',
  },
  {
    color: 'rgba(94, 234, 212, 0.34)', // #5EEAD4
    size: 500,
    top: '46%',
    right: '4%',
  },
  {
    color: 'rgba(253, 186, 116, 0.32)', // #FDBA74
    size: 430,
    top: '64%',
    left: '-4%',
  },
  {
    color: 'rgba(165, 180, 252, 0.34)', // #A5B4FC
    size: 450,
    top: '78%',
    right: '12%',
  },
  {
    color: 'rgba(110, 231, 183, 0.33)', // #6EE7B7
    size: 400,
    top: '90%',
    left: '34%',
  },
];

export const LiquidBackdrop: React.FC<LiquidBackdropProps> = ({ orbRefs }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {ORB_CONFIGS.map((orb, idx) => (
        <div
          key={idx}
          ref={(el) => {
            orbRefs.current[idx] = el;
          }}
          className="bg-orb"
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          }}
        />
      ))}
    </div>
  );
};
