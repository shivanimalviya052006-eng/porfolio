import React from 'react';

interface TornPaperDividerProps {
  fillColor?: string;
  shadowColor?: string;
  flip?: boolean;
  className?: string;
}

const tornEdgePath = [
  'M 0,25',
  'C 18,24 23,16 40,17',
  'C 58,18 61,29 78,30',
  'C 96,31 105,22 122,22',
  'C 139,22 144,15 161,16',
  'C 178,17 183,27 201,27',
  'C 218,27 225,20 243,21',
  'C 261,22 265,32 283,31',
  'C 301,30 308,21 326,22',
  'C 344,23 349,14 367,15',
  'C 385,16 390,26 408,27',
  'C 426,28 433,20 451,21',
  'C 469,22 474,31 492,30',
  'C 510,29 517,18 535,19',
  'C 553,20 558,27 576,27',
  'C 594,27 601,16 619,17',
  'C 637,18 641,30 659,31',
  'C 677,32 683,23 701,23',
  'C 719,23 726,16 744,17',
  'C 762,18 768,28 786,28',
  'C 804,28 810,21 828,22',
  'C 846,23 852,31 870,30',
  'C 888,29 895,18 913,19',
  'C 931,20 936,27 954,26',
  'C 972,25 978,15 996,16',
  'C 1014,17 1020,30 1038,31',
  'C 1056,32 1063,23 1081,23',
  'C 1099,23 1105,15 1123,16',
  'C 1141,17 1147,28 1165,28',
  'C 1183,28 1189,20 1207,21',
  'C 1225,22 1231,32 1249,31',
  'C 1267,30 1273,18 1291,19',
  'C 1309,20 1315,26 1333,26',
  'C 1351,26 1358,16 1376,17',
  'C 1394,18 1404,27 1440,25',
].join(' ');

const tornPaperPath = `${tornEdgePath} L 1440,96 L 0,96 Z`;

export const TornPaperDivider: React.FC<TornPaperDividerProps> = ({
  fillColor = '#0e0e12',
  shadowColor = 'rgba(0,0,0,0.85)',
  flip = false,
  className = '',
}) => (
  <div
    className={`relative w-full overflow-hidden leading-none z-20 select-none pointer-events-none -my-1 ${className}`}
    style={{ transform: flip ? 'scaleY(-1)' : 'none' }}
  >
    <svg
      className="w-full h-12 sm:h-14 md:h-16 block"
      style={{
        filter: `drop-shadow(0 -3px 8px ${shadowColor}) drop-shadow(0 -1px 3px rgba(0,0,0,0.9))`,
      }}
      preserveAspectRatio="none"
      viewBox="0 0 1440 96"
      fill="none"
      aria-hidden="true"
    >
      <path d={tornPaperPath} fill={fillColor} />
      <path
        d={tornEdgePath}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1.2"
      />
    </svg>
  </div>
);
