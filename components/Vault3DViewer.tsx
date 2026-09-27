"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, RotateCcw, Eye, Download } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

interface Vault3DViewerProps {
  title: string;
  fileType: string;
  fileName: string;
  content: string;
  onDownload: () => void;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Mesh3D {
  vertices: Point3D[];
  edges: [number, number][];
  circles?: { center: Point3D; radius: number; normal: 'z' | 'x' | 'y' }[];
  accentLines?: [Point3D, Point3D][];
}

function generateMeshForModel(fileName: string): Mesh3D {
  const name = fileName.toLowerCase();

  // 1. ESP32 DevKit V1 Case
  if (name.includes("esp32")) {
    const w = 45, h = 18, d = 75;
    const v: Point3D[] = [
      // Base Box
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
      // USB Port Cutout on Front
      { x: -12, y: -h, z: d }, { x: 12, y: -h, z: d },
      { x: 12, y: -h + 10, z: d }, { x: -12, y: -h + 10, z: d },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8],
    ];
    // Top ventilation slits
    const accents: [Point3D, Point3D][] = [
      [{ x: -25, y: h, z: -30 }, { x: 25, y: h, z: -30 }],
      [{ x: -25, y: h, z: -10 }, { x: 25, y: h, z: -10 }],
      [{ x: -25, y: h, z: 10 },  { x: 25, y: h, z: 10 }],
      [{ x: -25, y: h, z: 30 },  { x: 25, y: h, z: 30 }],
    ];
    return { vertices: v, edges: e, accentLines: accents };
  }

  // 2. Arduino Nano Case
  if (name.includes("nano")) {
    const w = 30, h = 15, d = 60;
    const v: Point3D[] = [
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
      // Mini USB slot
      { x: -8, y: -h/2, z: d }, { x: 8, y: -h/2, z: d },
      { x: 8, y: h/2, z: d },   { x: -8, y: h/2, z: d },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8],
    ];
    return { vertices: v, edges: e };
  }

  // 3. Raspberry Pi Pico Case
  if (name.includes("pico")) {
    const w = 32, h = 14, d = 75;
    const v: Point3D[] = [
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
      // Pico W Antenna bump on top
      { x: -15, y: h + 6, z: -d + 10 }, { x: 15, y: h + 6, z: -d + 10 },
      { x: 15, y: h + 6, z: -d + 30 },  { x: -15, y: h + 6, z: -d + 30 },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8],
      [8, 0], [9, 1], [10, 5], [11, 4]
    ];
    return { vertices: v, edges: e };
  }

  // 4. DHT22 Wall Housing (Vertical Louvered Tower)
  if (name.includes("dht22") || name.includes("wall")) {
    const w = 35, h = 70, d = 25;
    const v: Point3D[] = [
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
      // Mounting Ears (top & bottom)
      { x: -w - 12, y: h, z: 0 }, { x: w + 12, y: h, z: 0 },
      { x: -w - 12, y: -h, z: 0 }, { x: w + 12, y: -h, z: 0 },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [3, 8], [2, 9], [0, 10], [1, 11]
    ];
    // Front horizontal ventilation louvers
    const accents: [Point3D, Point3D][] = [
      [{ x: -w + 6, y: -40, z: d }, { x: w - 6, y: -40, z: d }],
      [{ x: -w + 6, y: -20, z: d }, { x: w - 6, y: -20, z: d }],
      [{ x: -w + 6, y: 0, z: d },   { x: w - 6, y: 0, z: d }],
      [{ x: -w + 6, y: 20, z: d },  { x: w - 6, y: 20, z: d }],
      [{ x: -w + 6, y: 40, z: d },  { x: w - 6, y: 40, z: d }],
    ];
    return { vertices: v, edges: e, accentLines: accents };
  }

  // 5. Dual Relay Safety Box
  if (name.includes("relay") || name.includes("safety")) {
    const w = 60, h = 35, d = 60;
    const v: Point3D[] = [
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
      // Middle Divider Wall
      { x: 0, y: -h, z: -d },  { x: 0, y: h - 5, z: -d },
      { x: 0, y: h - 5, z: d }, { x: 0, y: -h, z: d }
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8]
    ];
    return { vertices: v, edges: e };
  }

  // 6. OLED 0.96 Desktop Stand (45-degree Tilted Wedge Stand)
  if (name.includes("oled") || name.includes("stand")) {
    const w = 45, h = 35, d = 45;
    const v: Point3D[] = [
      // Base Wedge
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: -h, z: d },   { x: -w, y: -h, z: d },
      // Tilted Back Face
      { x: -w, y: h, z: -d },  { x: w, y: h, z: -d },
      // OLED Window Inset (Tilted Front Face)
      { x: -w + 10, y: 5, z: -d + 15 }, { x: w - 10, y: 5, z: -d + 15 },
      { x: w - 10, y: -h + 10, z: d - 10 }, { x: -w + 10, y: -h + 10, z: d - 10 },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0], // Base
      [0, 4], [1, 5], [4, 5], // Back height
      [4, 3], [5, 2], // Tilted side edges
      [6, 7], [7, 8], [8, 9], [9, 6] // Screen Window Inset
    ];
    return { vertices: v, edges: e };
  }

  // 7. RFID RC522 Door Mount (Flat Door Plate with Antenna Target Ring)
  if (name.includes("rc522") || name.includes("rfid") || name.includes("door")) {
    const w = 65, h = 14, d = 45;
    const v: Point3D[] = [
      { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
      { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
      { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
      { x: w, y: h, z: d },    { x: -w, y: h, z: d },
    ];
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    // Engraved concentric RFID target rings on front face
    const accents: [Point3D, Point3D][] = [];
    const pointsCount = 12;
    const radius = 18;
    for (let i = 0; i < pointsCount; i++) {
      const a1 = (i * 2 * Math.PI) / pointsCount;
      const a2 = ((i + 1) * 2 * Math.PI) / pointsCount;
      accents.push([
        { x: radius * Math.cos(a1), y: h, z: radius * Math.sin(a1) },
        { x: radius * Math.cos(a2), y: h, z: radius * Math.sin(a2) }
      ]);
    }
    return { vertices: v, edges: e, accentLines: accents };
  }

  // 8. Universal DIY Project Box (With 4 Corner Standoff Screw Posts)
  const w = 70, h = 32, d = 50;
  const v: Point3D[] = [
    { x: -w, y: -h, z: -d }, { x: w, y: -h, z: -d },
    { x: w, y: h, z: -d },   { x: -w, y: h, z: -d },
    { x: -w, y: -h, z: d },  { x: w, y: -h, z: d },
    { x: w, y: h, z: d },    { x: -w, y: h, z: d },
    // 4 Corner Standoff Posts inside
    { x: -w + 8, y: -h, z: -d + 8 }, { x: -w + 8, y: h - 6, z: -d + 8 },
    { x: w - 8, y: -h, z: -d + 8 },  { x: w - 8, y: h - 6, z: -d + 8 },
    { x: w - 8, y: -h, z: d - 8 },   { x: w - 8, y: h - 6, z: d - 8 },
    { x: -w + 8, y: -h, z: d - 8 },  { x: -w + 8, y: h - 6, z: d - 8 },
  ];
  const e: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
    [8, 9], [10, 11], [12, 13], [14, 15] // Standoff posts
  ];
  return { vertices: v, edges: e };
}

export default function Vault3DViewer({
  title,
  fileName,
  onDownload,
}: Vault3DViewerProps) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState({ x: 25, y: 45 });
  const [isDragging, setIsDragging] = useState(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mesh = generateMeshForModel(fileName);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      const radX = (rotation.x * Math.PI) / 180;
      const radY = (rotation.y * Math.PI) / 180;

      // Project 3D Points to 2D Canvas Space
      const projectPoint = (pt: Point3D) => {
        // Rotate Y
        let x1 = pt.x * Math.cos(radY) + pt.z * Math.sin(radY);
        let z1 = -pt.x * Math.sin(radY) + pt.z * Math.cos(radY);

        // Rotate X
        let y2 = pt.y * Math.cos(radX) - z1 * Math.sin(radX);
        let z2 = pt.y * Math.sin(radX) + z1 * Math.cos(radX);

        // Perspective projection
        const distance = 320;
        const scale = distance / (distance + z2);
        return {
          x: cx + x1 * scale,
          y: cy - y2 * scale,
        };
      };

      const projectedVertices = mesh.vertices.map(projectPoint);

      // Draw Radial Ambient Glow Background
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 140);
      grad.addColorStop(0, "rgba(250, 204, 21, 0.18)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 3D Edges with Amber Glow Effect
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = "#facc15";
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 10;

      mesh.edges.forEach(([p1, p2]) => {
        if (!projectedVertices[p1] || !projectedVertices[p2]) return;
        ctx.beginPath();
        ctx.moveTo(projectedVertices[p1].x, projectedVertices[p1].y);
        ctx.lineTo(projectedVertices[p2].x, projectedVertices[p2].y);
        ctx.stroke();
      });

      // Draw Accent Feature Lines (Ventilation slits, antenna target, slots)
      if (mesh.accentLines) {
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 1.5;
        mesh.accentLines.forEach(([startPt, endPt]) => {
          const p1 = projectPoint(startPt);
          const p2 = projectPoint(endPt);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        });
      }

      // Draw Corner Vertices Nodes
      ctx.shadowBlur = 0;
      projectedVertices.forEach((p) => {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    render();
  }, [rotation, fileName]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    setRotation((prev) => ({
      x: Math.max(-80, Math.min(80, prev.x + deltaY * 0.5)),
      y: prev.y + deltaX * 0.5,
    }));

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
          <Box size={16} />
          <span>{tr("Model 3D Interactiv", "Interactive 3D model")} ({title})</span>
        </div>
        <button
          onClick={() => setRotation({ x: 25, y: 45 })}
          className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
          title={tr("Resetează Vizualizarea 3D", "Reset 3D view")}
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div
        className="relative flex items-center justify-center cursor-grab active:cursor-grabbing my-2"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas
          ref={canvasRef}
          width={380}
          height={230}
          className="w-full max-w-[380px] h-[230px] touch-none select-none"
        />

        <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 text-[10px] font-bold text-zinc-400 flex items-center gap-1">
          <Eye size={11} className="text-amber-400" />
          <span>{tr("Rotește 3D cu mouse-ul/degetul", "Drag to rotate the 3D model")}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
        <span className="font-mono text-[11px] text-zinc-400 truncate">{fileName}</span>
        <button
          onClick={onDownload}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-black text-xs font-black transition-all shadow-md active:scale-95 border border-amber-300"
        >
          <Download size={13} />
          <span>{tr("Descarcă Model 3D", "Download 3D model")}</span>
        </button>
      </div>
    </div>
  );
}
