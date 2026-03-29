"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { mapLocations, experience, MapLocation } from "@/lib/data";
import JourneyMapPin from "./JourneyMapPin";

export default function JourneyMap() {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  function handlePinClick(location: MapLocation) {
    setSelectedLocation((prev) =>
      prev?.city === location.city ? null : location
    );
  }

  const selectedExperiences = selectedLocation
    ? experience.filter((e) => selectedLocation.experiences.includes(e.id))
    : [];

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full">
      {/* SVG Map */}
      <div className="flex-1 min-w-0">
        <svg
          viewBox="0 0 100 70"
          style={{ maxHeight: 450, width: "100%" }}
          className="overflow-visible"
        >
          <defs>
            <filter id="mapGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Ocean / base fill */}
          <rect width="100" height="70" fill="#071510" rx="2" />

          {/* India / South Asia landmass */}
          <polygon
            points="52,38 55,36 60,36 63,40 62,46 59,52 56,54 53,52 51,47 52,42"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.4}
            opacity={0.85}
          />

          {/* North America East Coast */}
          <polygon
            points="60,18 68,18 74,20 80,22 80,32 76,38 72,42 66,40 62,36 60,28 60,22"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.4}
            opacity={0.85}
          />

          {/* Europe hint */}
          <polygon
            points="42,20 48,19 54,21 54,27 50,30 45,30 42,27 42,23"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.3}
            opacity={0.5}
          />

          {/* Africa hint */}
          <polygon
            points="42,34 48,33 52,35 52,44 50,50 47,54 44,52 42,46 41,40 42,36"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.3}
            opacity={0.45}
          />

          {/* Travel line: Mumbai (58,52) → Boston (72,38) */}
          <motion.path
            d="M 58 52 Q 65 25 72 38"
            fill="none"
            stroke="#52B788"
            strokeWidth={0.6}
            strokeDasharray="2 1.5"
            strokeOpacity={0.7}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Airplane emoji at bezier control point */}
          <motion.text
            x={65}
            y={25}
            fontSize={3.5}
            textAnchor="middle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 1.5 }}
            style={{ pointerEvents: "none" }}
          >
            ✈️
          </motion.text>

          {/* Location pins */}
          {mapLocations.map((location, i) => (
            <JourneyMapPin
              key={location.city}
              location={location}
              isSelected={selectedLocation?.city === location.city}
              onClick={() => handlePinClick(location)}
              delay={0.3 + i * 0.2}
            />
          ))}
        </svg>
      </div>

      {/* Experience detail panel */}
      <div className="lg:w-80 xl:w-96 shrink-0">
        <AnimatePresence mode="wait">
          {selectedLocation ? (
            <motion.div
              key={selectedLocation.city}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-4"
            >
              {/* Panel header */}
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-forest-neural shrink-0" />
                <div>
                  <span className="font-semibold text-forest-light text-sm">
                    {selectedLocation.city}
                  </span>
                  <span className="text-forest-neural text-sm">, {selectedLocation.country}</span>
                </div>
                <span className="ml-auto text-xs font-mono-code text-forest-neural/60">
                  {selectedExperiences.length} role{selectedExperiences.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Experience cards */}
              {selectedExperiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass rounded-xl p-4 border border-forest-deep/40"
                >
                  <h3 className="font-semibold text-forest-light text-sm leading-snug mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-forest-neural text-xs font-medium mb-2">{exp.org}</p>
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary mb-3">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span>{exp.period}</span>
                  </div>
                  <p className="text-xs text-forest-accent/60 mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-xs text-forest-accent/50 flex gap-2">
                        <span className="text-forest-neural shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-center h-full min-h-[200px]"
            >
              <p className="text-xs font-mono-code text-forest-neural/50 text-center">
                Click a location pin to view experience details.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
