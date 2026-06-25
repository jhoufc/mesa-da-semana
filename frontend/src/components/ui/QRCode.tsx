import { useEffect, useRef } from 'react';
import QRCodeLib from 'qrcode';

interface QRCodeProps {
  value: string;
  size?: number;
}

export function QRCode({ value, size = 200 }: QRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCodeLib.toCanvas(canvasRef.current, value, {
      width: size,
      margin: 2,
      color: { dark: '#1e2238', light: '#ffffff' },
      errorCorrectionLevel: 'M',
    }).catch(() => { /* silencioso */ });
  }, [value, size]);

  return <canvas ref={canvasRef} className="rounded-2xl" />;
}
