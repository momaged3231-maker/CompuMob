import QRCode from 'qrcode';
import type { QrFgColor, SocialHubConfig } from './socialHub';

export async function generateQrDataUrl(
  url: string,
  color: QrFgColor = '#0f172a',
  width = 640,
): Promise<string> {
  return QRCode.toDataURL(url, {
    width,
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: color,
      light: '#ffffff',
    },
  });
}

export async function generateQrSvgString(
  url: string,
  color: QrFgColor = '#0f172a',
): Promise<string> {
  return QRCode.toString(url, {
    type: 'svg',
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: color,
      light: '#ffffff',
    },
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

export function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image for canvas'));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Renders a print-ready 1080×1440 branded Compu Mob QR standee/poster PNG
 * ready for shop counters, business cards, flyers, or car decals.
 */
export async function generatePrintableQrCardDataUrl(
  shareUrl: string,
  config: SocialHubConfig,
  logoUrl?: string,
): Promise<string> {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const accent = config.qrColor === '#0f172a' ? '#0052cc' : config.qrColor;

  // Clean crisp background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);

  // Top brand header band
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, 310);

  // Subtle accent bar beneath header
  ctx.fillStyle = accent;
  ctx.fillRect(0, 310, W, 10);

  // Optional logo or bold brand wordmark
  let headerTextY = 145;
  if (logoUrl) {
    try {
      const logoImg = await loadImage(logoUrl);
      const maxLogoH = 110;
      const ratio = logoImg.width / Math.max(1, logoImg.height);
      const drawH = maxLogoH;
      const drawW = Math.min(360, drawH * ratio);
      ctx.drawImage(logoImg, (W - drawW) / 2, 56, drawW, drawH);
      headerTextY = 220;
    } catch {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 62px "Cairo", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(config.brandName, W / 2, 145);
      headerTextY = 215;
    }
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 62px "Cairo", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.brandName, W / 2, 145);
    headerTextY = 215;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 26px "Cairo", "Segoe UI", sans-serif';
  ctx.fillText(
    config.taglineAr || 'حلول تكنولوجيا المعلومات والأنظمة الأمنية — دهب',
    W / 2,
    headerTextY,
  );
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 21px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText(
    config.taglineEn || 'IT & Smart Security System Solutions · Trusted Since 2006',
    W / 2,
    headerTextY + 42,
  );

  // Main QR white frame card
  const cardX = 140;
  const cardY = 385;
  const cardW = W - 280;
  const cardH = 740;
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.stroke();

  // Scan heading inside card
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 34px "Cairo", "Segoe UI", sans-serif';
  ctx.fillText('امسح الكود للتواصل وحفظ أرقامنا', W / 2, cardY + 72);
  ctx.fillStyle = '#64748b';
  ctx.font = '600 22px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText('Scan to view all Social Media, WhatsApp & Phones', W / 2, cardY + 112);

  // Draw crisp high-res QR
  const qrDataUrl = await generateQrDataUrl(shareUrl, config.qrColor, 900);
  const qrImg = await loadImage(qrDataUrl);
  const qrSize = 540;
  const qrX = (W - qrSize) / 2;
  const qrY = cardY + 148;
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  // Footer contact numbers + Dahab address
  const activePhones = config.phones
    .filter((p) => p.enabled && p.display.trim())
    .slice(0, 2);
  const phonesLine = activePhones.map((p) => p.display).join('   ·   ');

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 38px "Plus Jakarta Sans", "Segoe UI", monospace';
  ctx.fillText(phonesLine || '+201000512227   ·   +201005090026', W / 2, 1215);

  ctx.fillStyle = '#475569';
  ctx.font = '600 26px "Cairo", "Segoe UI", sans-serif';
  ctx.fillText(
    config.addressAr || 'طريق السلام (Peace Rd) · دهب، جنوب سيناء',
    W / 2,
    1275,
  );

  ctx.fillStyle = accent;
  ctx.font = '600 20px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText(
    shareUrl.replace(/^https?:\/\//i, '').slice(0, 64),
    W / 2,
    1335,
  );

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText('Compu Mob Dahab · Trusted Since 2006', W / 2, 1388);

  return canvas.toDataURL('image/png');
}
