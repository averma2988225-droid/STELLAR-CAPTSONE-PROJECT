import { useEffect, useRef } from "react";

const SignalBackgroundCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawDotWave = (time: number) => {
      context.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");

      const spacing = width < 640 ? 10 : 12;
      const rows = 3;
      const baselineGap = Math.max(96, height * 0.23);
      const startY = height * 0.24;

      for (let row = 0; row < rows; row += 1) {
        const baseline = startY + row * baselineGap;
        const amplitude = Math.max(58, height * (0.1 + row * 0.018));
        const frequency = 0.008 + row * 0.0009;
        const speed = 0.0018 + row * 0.00035;
        const phase = row * 1.15;

        for (let x = -36; x <= width + 36; x += spacing) {
          const wave = Math.sin(x * frequency + time * speed + phase);
          const y = baseline + wave * amplitude;

          const centerWeight = 1 - Math.min(Math.abs(x - width / 2) / (width / 2), 1);
          const edgeWeight = 1 - Math.min(Math.abs(y - height / 2) / (height / 2), 1);
          const alpha = 0.08 + centerWeight * 0.52 + edgeWeight * 0.2 - row * 0.04;
          const radius = 1 + centerWeight * 1.4 + row * 0.16;
          const tone = isDark ? "248, 248, 248" : "35, 35, 35";

          context.beginPath();
          context.fillStyle = `rgba(${tone}, ${Math.max(0.06, Math.min(alpha, 0.62)).toFixed(3)})`;
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const render = (time: number) => {
      drawDotWave(time);
      frameId = window.requestAnimationFrame(render);
    };

    resize();
    frameId = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,0,0,0.08),transparent_62%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08),transparent_62%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.24),rgba(255,255,255,0.68)_78%,rgba(255,255,255,0.9))] dark:bg-[linear-gradient(to_bottom,rgba(5,5,5,0.28),rgba(5,5,5,0.8)_78%,rgba(5,5,5,0.96))]" />
    </div>
  );
};

export default SignalBackgroundCanvas;
