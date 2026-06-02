"use client";

import { motion } from "framer-motion";
import { transferCountries } from "@/lib/data";

/**
 * Visuel "réseau" : un hub central (Maroc) relié par des lignes animées
 * aux pays desservis, disposés en cercle.
 */
export function AfricaNetwork() {
  const countries = transferCountries.filter((c) => c.name !== "Maroc");
  const size = 440;
  const center = size / 2;
  const radius = 175;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full" role="img" aria-label="Réseau de transfert vers l'Afrique">
        {/* cercles décoratifs */}
        {[radius, radius * 0.66, radius * 0.33].map((r) => (
          <circle
            key={r}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke="rgba(212,175,55,0.18)"
            strokeDasharray="3 6"
          />
        ))}

        {countries.map((country, i) => {
          const angle = (i / countries.length) * Math.PI * 2 - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return (
            <g key={country.name}>
              <motion.line
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="url(#goldLine)"
                strokeWidth={1.5}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.1 }}
              />
              <motion.circle
                cx={x}
                cy={y}
                r={5}
                fill="#D4AF37"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
              />
              {/* pastille pulsante */}
              <circle cx={x} cy={y} r={5} fill="none" stroke="#D4AF37" strokeWidth={1}>
                <animate attributeName="r" from="5" to="14" dur="2.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}

        {/* hub central */}
        <circle cx={center} cy={center} r={34} fill="#0F172A" stroke="#D4AF37" strokeWidth={2} />
        <text x={center} y={center - 2} textAnchor="middle" className="fill-white" fontSize="13" fontWeight="700">
          🇲🇦
        </text>
        <text x={center} y={center + 14} textAnchor="middle" className="fill-gold-300" fontSize="9" fontWeight="600">
          MAROC
        </text>

        <defs>
          <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.25" />
          </linearGradient>
        </defs>
      </svg>

      {/* étiquettes pays */}
      <div className="pointer-events-none absolute inset-0">
        {countries.map((country, i) => {
          const angle = (i / countries.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + (radius / size) * 100 * Math.cos(angle);
          const y = 50 + (radius / size) * 100 * Math.sin(angle);
          return (
            <span
              key={country.name}
              className="absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-primary-100 bg-white px-2 py-0.5 text-[11px] font-medium text-primary-800 shadow-soft"
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -180%)" }}
            >
              {country.flag} {country.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}
