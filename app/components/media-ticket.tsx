import React from "react";
import { siteConfig } from "@/lib/siteConfig";

const INK = "#0d0d0d";
const DARK = "#232323";
const STUB = "#f7f5f1";
const DISPLAY_FONT = "var(--font-ticket), Impact, sans-serif";
const BODY_FONT = "var(--font-noto), sans-serif";

/** Barcode stripes as [y, height]. */
const BARCODE: [number, number][] = [[85, 3], [94, 3], [105, 6], [116, 3], [123, 3], [134, 8], [148, 3], [156, 8], [170, 4], [179, 3], [188, 3], [195, 4], [205, 3], [213, 4], [223, 4], [231, 8], [245, 6], [256, 3], [264, 6], [276, 3], [285, 3], [294, 8], [308, 8], [321, 6], [335, 8], [349, 6], [363, 3], [371, 4], [381, 3], [388, 3], [399, 4], [411, 4], [420, 3], [427, 6], [438, 6], [450, 3], [459, 6], [471, 8], [484, 4], [492, 3], [500, 4], [509, 3], [518, 3], [527, 6], [537, 3], [546, 3], [555, 4], [563, 4], [573, 4], [582, 6], [592, 4], [601, 6], [613, 3], [622, 6]];
const STUB_HOLES = [93, 225, 358, 489, 621];
const STUB_FIELDS = [
  { label: "Seat", value: "001", y: 168 },
  { label: "Row", value: "BLD", y: 358 },
  { label: "Gate", value: "AD", y: 548 },
];

/** Hero ticket, drawn as SVG so the text stays sharp and editable in siteConfig. */
export function MediaTicket({ className }: { className?: string }) {
  const { titleLines, services } = siteConfig.ticket;

  return (
    <svg
      viewBox="0 0 2170 725"
      role="img"
      aria-label={`${titleLines.join(" ")}. Media services: ${services.join(", ")}.`}
      className={className}
    >
      <rect y="10" width="2170" height="700" fill="#ffffff" />
      <rect x="1727" y="10" width="443" height="700" fill={STUB} />

      {/* Left strip */}
      <rect y="10" width="146" height="700" fill={DARK} />
      <circle cx="-7" cy="357" r="51" fill="#ffffff" />
      <g fill="#ffffff" fontFamily={BODY_FONT} fontSize="33" letterSpacing="1">
        <text transform="translate(94 638) rotate(-90)">Ticket Number:</text>
        <text transform="translate(94 277) rotate(-90)">0123456789</text>
      </g>

      {/* Title */}
      <g fill={INK} fontFamily={DISPLAY_FONT} fontSize="100" fontWeight="700">
        {titleLines.map((line, i) => (
          <text key={line} x="236" y={186 + i * 122}>
            {line}
          </text>
        ))}
      </g>
      <rect x="230" y="512" width="683" height="112" fill={STUB} />
      <text x="571" y="582" textAnchor="middle" fill={INK} fontFamily={BODY_FONT} fontSize="38" fontWeight="700">
        EST. 2023 → PRESENT
      </text>

      {/* Services */}
      <circle cx="1087" cy="130" r="24" fill={DARK} />
      <text x="1138" y="152" fill={INK} fontFamily={DISPLAY_FONT} fontSize="60" fontWeight="700">
        Media Services
      </text>
      <g fill={INK} fontFamily={BODY_FONT} fontSize="34" fontWeight="500">
        <text x="1063" y="218">Service:</text>
        {services.map((service, i) => (
          <text key={service} x="1066" y={267 + i * 46}>
            • {service}
          </text>
        ))}
        <text x="1063" y="473">Time:</text>
        <text x="1063" y="519">Anytime</text>
        <text x="1334" y="473">Price:</text>
        <text x="1334" y="519">Custom Packages</text>
        <text x="1063" y="595">Address:</text>
        <text x="1063" y="642">Worldwide</text>
      </g>

      {/* Tear-off stub */}
      <path d="M1677 10a51 48 0 0 0 102 0zM1677 710a51 53 0 0 1 102 0z" fill={DARK} />
      <line x1="1727" y1="66" x2="1727" y2="656" stroke={INK} strokeWidth="5" strokeDasharray="15 8" />
      {BARCODE.map(([y, height]) => (
        <rect key={y} x="1821" y={y} width="99" height={height} fill={INK} />
      ))}
      {STUB_FIELDS.map(({ label, value, y }) => (
        <g key={label} fill={INK} textAnchor="middle">
          <text transform={`translate(1969 ${y}) rotate(-90)`} fontFamily={BODY_FONT} fontSize="32">
            {label}
          </text>
          <text transform={`translate(2060 ${y}) rotate(-90)`} fontFamily={DISPLAY_FONT} fontSize="64" fontWeight="700">
            {value}
          </text>
        </g>
      ))}
      {STUB_HOLES.map((cy) => (
        <circle key={cy} cx="2173" cy={cy} r="38" fill={DARK} />
      ))}
    </svg>
  );
}
