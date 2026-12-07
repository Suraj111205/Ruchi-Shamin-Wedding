import { useCallback, useEffect, useRef, useState } from 'react';
import {
  calculateScratchTransparency,
  SCRATCH_REVEAL_THRESHOLD,
} from '../utils/weddingLogic';

const CANVAS_W = 256;
const CANVAS_H = 240;

function drawSageHeartFoil(ctx: CanvasRenderingContext2D) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(128, 222);
  ctx.bezierCurveTo(128, 222, 18, 152, 18, 78);
  ctx.bezierCurveTo(18, 38, 48, 14, 82, 14);
  ctx.bezierCurveTo(104, 14, 121, 28, 128, 44);
  ctx.bezierCurveTo(135, 28, 152, 14, 174, 14);
  ctx.bezierCurveTo(208, 14, 238, 38, 238, 78);
  ctx.bezierCurveTo(238, 152, 128, 222, 128, 222);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  grad.addColorStop(0, '#A5BC97');
  grad.addColorStop(0.5, '#859D77');
  grad.addColorStop(1, '#687E5C');
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle metallic sage-gold glitter speckles matching reference video 0:16
  ctx.clip();
  for (let i = 0; i < 200; i++) {
    const px = (i * 73 + 29) % CANVAS_W;
    const py = (i * 137 + 41) % CANVAS_H;
    const radius = ((i * 19) % 18) / 10 + 0.5;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(220,192,102,0.22)';
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Embossed English "Scratch to Reveal" text on the metallic sage heart foil
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(42, 56, 36, 0.35)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = '#FFFDF8';
  ctx.font = '600 13px "Noto Sans Devanagari", system-ui, sans-serif';
  ctx.fillText('SCRATCH TO', CANVAS_W / 2, 102);
  ctx.font = 'italic 600 22px Georgia, serif';
  ctx.fillText('Reveal', CANVAS_W / 2, 128);
  ctx.restore();
}

export function ScratchHeart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const resetFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    drawSageHeartFoil(ctx);
    setRevealed(false);
  }, []);

  useEffect(() => {
    resetFoil();
  }, [resetFoil]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (revealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = ((clientX - rect.left) / rect.width) * CANVAS_W;
      const y = ((clientY - rect.top) / rect.height) * CANVAS_H;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();

      const imageData = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
      const transparency = calculateScratchTransparency(imageData);
      if (transparency > SCRATCH_REVEAL_THRESHOLD) {
        setRevealed(true);
      }
    },
    [revealed]
  );

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!drawingRef.current) return;
      scratchAt(e.clientX, e.clientY);
    };
    const handlePointerUp = () => {
      drawingRef.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [scratchAt]);

  return (
    <section
      id="scratch-section"
      className="invitation-screen min-h-[100svh] px-page-margin py-10 flex flex-col justify-center text-center embossed-pattern"
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <div>
          <h2 className="font-display font-bold text-display-md-mobile text-light-on-surface">
            लग्नाची शुभतारीख
          </h2>
        </div>

        {/* Interactive Scratch Heart Container */}
        <div
          data-testid="scratch-heart-container"
          data-revealed={revealed ? 'true' : 'false'}
          className="relative w-64 h-60 mx-auto my-2 flex items-center justify-center select-none"
        >
          {/* Underlying Revealed Marathi Date */}
          <div className="relative w-56 h-52 flex flex-col items-center justify-center text-center">
            <svg className="absolute inset-0 w-full h-full drop-shadow-sm" viewBox="0 0 240 220" fill="none" aria-hidden="true">
              <path
                d="M120 205 C120 205 18 142 18 72 C18 36 46 14 78 14 C98 14 114 26 120 40 C126 26 142 14 162 14 C194 14 222 36 222 72 C222 142 120 205 120 205 Z"
                fill="#FFF0F2"
                stroke="#C88A7B"
                strokeWidth="2.5"
              />
            </svg>
            <div className="relative z-10 flex flex-col items-center justify-center pt-1">
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                रविवार
              </span>
              <span className="font-display text-display-md-mobile text-light-on-surface leading-none my-0.5 tabular-nums">
                २१
              </span>
              <span className="font-display text-headline-md text-light-secondary leading-tight">
                फेब्रुवारी
              </span>
              <span className="font-label text-label-lg font-semibold tracking-wider text-light-on-surface-variant tabular-nums">
                २०२७
              </span>
              <span className="font-body text-label-sm text-light-secondary mt-0.5">
                दुपारी १२ वा. २७ मि.
              </span>
            </div>
          </div>

          {/* Scratch-Off Sage Foil Canvas */}
          <canvas
            ref={canvasRef}
            id="scratch-canvas"
            data-testid="scratch-canvas"
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            className={`absolute inset-0 w-full h-full z-20 cursor-grab active:cursor-grabbing touch-none transition-opacity duration-500 ${
              revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            aria-label="Scratch to Reveal wedding date"
          />
        </div>

        <p id="scratch-hint" className="font-body text-body-md italic text-light-on-surface-variant">
          {revealed
            ? 'रविवार, २१ फेब्रुवारी २०२७ — शुभविवाह तारीख नक्की लक्षात ठेवा!'
            : 'Scratch to Reveal'}
        </p>

        {/* Accessible keyboard reveal / reset toggle */}
        <button
          type="button"
          onClick={() => {
            if (revealed) {
              resetFoil();
            } else {
              setRevealed(true);
            }
          }}
          className="font-label text-label-sm font-medium text-light-secondary underline underline-offset-4 hover:text-light-primary transition-colors min-h-[40px] px-3 cursor-pointer"
        >
          {revealed ? 'Reset Heart' : 'Reveal Date'}
        </button>

        <p className="font-body text-body-lg text-light-on-surface mt-1 max-w-xs">
          आपल्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत.
        </p>
      </div>
    </section>
  );
}
