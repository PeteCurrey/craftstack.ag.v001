"use client";

import React, { useEffect, useRef } from "react";

interface FlavorSegment {
  label: string;
  value: number; // 0-10
}

interface FlavorWheelProps {
  segments: FlavorSegment[];
  size?: number;
  primaryColor?: string;
  accentColor?: string;
}

export default function FlavorWheel({
  segments,
  size = 260,
  primaryColor = "#8B3A0F",
  accentColor = "#D4AF37",
}: FlavorWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = size / 2;
    const cy = size / 2;
    const maxR = size / 2 - 30;
    const count = segments.length;
    const angleStep = (Math.PI * 2) / count;

    const draw = (progress: number) => {
      ctx.clearRect(0, 0, size, size);

      // ── Background rings ──
      for (let ring = 1; ring <= 5; ring++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 5) * ring, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 58, 15, ${0.06 + ring * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // ── Axis lines ──
      for (let i = 0; i < count; i++) {
        const angle = angleStep * i - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
        ctx.strokeStyle = "rgba(139, 58, 15, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // ── Data polygon (animated) ──
      const pts = segments.map((seg, i) => {
        const angle = angleStep * i - Math.PI / 2;
        const r = ((seg.value / 10) * maxR) * progress;
        return {
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
        };
      });

      // Fill
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();

      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      gradient.addColorStop(0, `${primaryColor}55`);
      gradient.addColorStop(1, `${accentColor}33`);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Stroke
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // ── Data points ──
      pts.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.strokeStyle = "#F5EDD3";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // ── Labels ──
      ctx.font = "600 11px 'Merriweather', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      segments.forEach((seg, i) => {
        const angle = angleStep * i - Math.PI / 2;
        const labelR = maxR + 18;
        const lx = cx + Math.cos(angle) * labelR;
        const ly = cy + Math.sin(angle) * labelR;
        ctx.fillStyle = "#0F0F0F";
        ctx.globalAlpha = 0.6;
        ctx.fillText(seg.label, lx, ly);
        ctx.globalAlpha = 1;
      });
    };

    // Animate in
    const animate = () => {
      progressRef.current = Math.min(progressRef.current + 0.04, 1);
      draw(progressRef.current);
      if (progressRef.current < 1) {
        animRef.current = requestAnimationFrame(animate);
      }
    };
    animRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animRef.current);
  }, [segments, size, primaryColor, accentColor]);

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="rounded-full"
        aria-label="Flavour wheel visualisation"
      />
      {/* Legend */}
      <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
        {segments.map((seg) => (
          <div key={seg.label} className="flex flex-col items-center gap-1">
            <div className="w-full h-1 bg-ink/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(seg.value / 10) * 100}%`,
                  background: `linear-gradient(to right, ${primaryColor}, ${accentColor})`,
                }}
              />
            </div>
            <span className="text-[9px] text-ink/40 uppercase tracking-wide text-center">
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
