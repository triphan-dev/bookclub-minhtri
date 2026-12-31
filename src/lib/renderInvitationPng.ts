"use client";

import {
  BASE_PATH,
  OFFICIAL_LOGOS,
  assetUrl,
  eventConfig,
  formatPositionLines,
} from "./config";
import type { InvitationData } from "./invitationApi";

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawPaperGrain(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.save();
  for (let i = 0; i < 4200; i++) {
    const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
    const s2 = Math.sin((i + 1) * 78.233) * 43758.5453;
    const s3 = Math.sin((i + 1) * 39.425) * 43758.5453;
    const x = (s1 - Math.floor(s1)) * width;
    const y = (s2 - Math.floor(s2)) * height;
    const a = (s3 - Math.floor(s3)) * 0.032 + 0.008;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,248,224,${a})` : `rgba(12,10,30,${a})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function drawFiligreeCorner(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sx: number,
  sy: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sx, sy);
  ctx.strokeStyle = "#e8c97a";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(0, 92);
  ctx.lineTo(0, 18);
  ctx.quadraticCurveTo(0, 0, 18, 0);
  ctx.lineTo(92, 0);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 6]);
  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.moveTo(11, 78);
  ctx.lineTo(11, 24);
  ctx.quadraticCurveTo(11, 11, 24, 11);
  ctx.lineTo(78, 11);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 42);
  ctx.quadraticCurveTo(22, 42, 22, 22);
  ctx.quadraticCurveTo(42, 22, 42, 0);
  ctx.stroke();

  ctx.fillStyle = "#d4af37";
  ctx.beginPath();
  ctx.arc(22, 22, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e8c97a";
  ctx.beginPath();
  ctx.arc(0, 92, 3, 0, Math.PI * 2);
  ctx.arc(92, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLogo(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  size: number,
  rounded: boolean
) {
  ctx.save();
  if (rounded) {
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.96)";
    ctx.fill();
    ctx.clip();
    ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(232,201,122,0.72)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  } else {
    const ratio = img.width / Math.max(img.height, 1);
    const drawW = ratio >= 1 ? size : size * ratio;
    const drawH = ratio >= 1 ? size / ratio : size;
    ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
    ctx.restore();
  }
}

function drawWaxSealStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;

  // Outer molten wax circle
  const g = ctx.createRadialGradient(
    cx - radius * 0.25,
    cy - radius * 0.3,
    radius * 0.1,
    cx,
    cy,
    radius
  );
  g.addColorStop(0, "#b03146");
  g.addColorStop(0.5, "#7d192b");
  g.addColorStop(0.9, "#4f0d19");
  g.addColorStop(1, "#35070f");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Gold outer rim & dashed inner ring
  ctx.save();
  ctx.strokeStyle = "#e8c97a";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.82, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([3, 4]);
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  // Open book emblem
  ctx.strokeStyle = "#f4dc98";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const bx = cx;
  const by = cy - radius * 0.12;
  const bw = radius * 0.38;
  const bh = radius * 0.26;
  ctx.beginPath();
  ctx.moveTo(bx, by - bh * 0.5);
  ctx.quadraticCurveTo(bx - bw * 0.5, by - bh, bx - bw, by - bh * 0.7);
  ctx.lineTo(bx - bw, by + bh * 0.7);
  ctx.quadraticCurveTo(bx - bw * 0.5, by + bh * 0.45, bx, by + bh * 0.9);
  ctx.quadraticCurveTo(bx + bw * 0.5, by + bh * 0.45, bx + bw, by + bh * 0.7);
  ctx.lineTo(bx + bw, by - bh * 0.7);
  ctx.quadraticCurveTo(bx + bw * 0.5, by - bh, bx, by - bh * 0.5);
  ctx.moveTo(bx, by - bh * 0.5);
  ctx.lineTo(bx, by + bh * 0.9);
  ctx.stroke();

  // CTUT micro text
  ctx.fillStyle = "#f5de9a";
  ctx.textAlign = "center";
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText("CTUT", cx, cy + radius * 0.45);
  ctx.restore();
}

export async function downloadInvitationPng(
  invitation: InvitationData
): Promise<void> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fall back to system fonts.
    }
  }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Trình duyệt không hỗ trợ xuất ảnh PNG.");

  // Royal indigo archival paper background matching standing card
  const bg = ctx.createLinearGradient(0, 0, width * 0.25, height);
  bg.addColorStop(0, "#3e377d");
  bg.addColorStop(0.52, "#312a66");
  bg.addColorStop(1, "#241e50");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle deterministic paper grain
  drawPaperGrain(ctx, width, height);

  // Radial champagne glow near top center
  const glow = ctx.createRadialGradient(width / 2, 340, 30, width / 2, 340, 560);
  glow.addColorStop(0, "rgba(232,201,122,0.2)");
  glow.addColorStop(1, "rgba(232,201,122,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Double antique-gold frames
  ctx.strokeStyle = "rgba(212,175,55,0.78)";
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  ctx.strokeStyle = "rgba(232,201,122,0.48)";
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, width - 116, height - 116);

  ctx.save();
  ctx.strokeStyle = "rgba(212,175,55,0.34)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 8]);
  ctx.strokeRect(70, 70, width - 140, height - 140);
  ctx.restore();

  // 4 Ornate filigree corners
  drawFiligreeCorner(ctx, 52, 52, 1, 1);
  drawFiligreeCorner(ctx, width - 52, 52, -1, 1);
  drawFiligreeCorner(ctx, 52, height - 52, 1, -1);
  drawFiligreeCorner(ctx, width - 52, height - 52, -1, -1);

  // Load 4 logos + title image
  const [logos, titleImg] = await Promise.all([
    Promise.all(OFFICIAL_LOGOS.map((l) => loadImage(l.src))),
    loadImage(assetUrl("/events/sinhnhat8/text.png")),
  ]);

  const logoSize = 96;
  const logoGap = 42;
  const totalW = OFFICIAL_LOGOS.length * logoSize + (OFFICIAL_LOGOS.length - 1) * logoGap;
  const startX = (width - totalW) / 2 + logoSize / 2;
  OFFICIAL_LOGOS.forEach((logo, i) => {
    const img = logos[i];
    if (img) {
      drawLogo(ctx, img, startX + i * (logoSize + logoGap), 192, logoSize, logo.rounded);
    }
  });

  // Club header
  ctx.textAlign = "center";
  ctx.fillStyle = "#f3dc9a";
  ctx.font = '600 22px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(eventConfig.fullTitle.toUpperCase(), width / 2, 314);

  // Gilded badge pill "THIỆP MỜI"
  const badgeW = 240;
  const badgeH = 44;
  ctx.fillStyle = "rgba(30,24,68,0.68)";
  ctx.strokeStyle = "rgba(212,175,55,0.68)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect((width - badgeW) / 2, 344, badgeW, badgeH, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#e8c97a";
  ctx.font = '600 18px "Inter", "Segoe UI", sans-serif';
  ctx.fillText("THIỆP MỜI", width / 2, 372);

  // Title graphic or fallback text
  if (titleImg) {
    const maxTitleW = 740;
    const ratio = titleImg.width / Math.max(titleImg.height, 1);
    const drawW = maxTitleW;
    const drawH = maxTitleW / ratio;
    ctx.drawImage(titleImg, (width - drawW) / 2, 412, drawW, drawH);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 60px "Playfair Display", Georgia, serif';
    ctx.fillText(eventConfig.title, width / 2, 515);
  }

  // Gold divider with diamond star
  const divY = 636;
  ctx.strokeStyle = "rgba(232,201,122,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(290, divY);
  ctx.lineTo(560, divY);
  ctx.moveTo(640, divY);
  ctx.lineTo(910, divY);
  ctx.stroke();

  ctx.fillStyle = "#e8c97a";
  ctx.beginPath();
  ctx.moveTo(width / 2, divY - 14);
  ctx.lineTo(width / 2 + 12, divY);
  ctx.lineTo(width / 2, divY + 14);
  ctx.lineTo(width / 2 - 12, divY);
  ctx.closePath();
  ctx.fill();

  // Formal recipient block
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = '500 21px "Inter", "Segoe UI", sans-serif';
  ctx.fillText("TRÂN TRỌNG KÍNH MỜI", width / 2, 718);

  let y = 772;
  if (invitation.salutation) {
    ctx.fillStyle = "#e8c97a";
    ctx.font = '600 28px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(invitation.salutation.toUpperCase(), width / 2, y);
    y += 42;
  }

  // Delicate hairline above recipient name
  ctx.strokeStyle = "rgba(232,201,122,0.52)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(350, y);
  ctx.lineTo(850, y);
  ctx.stroke();
  y += 66;

  let nameSize = 68;
  ctx.font = `600 ${nameSize}px "Playfair Display", Georgia, serif`;
  while (ctx.measureText(invitation.fullName).width > 920 && nameSize > 40) {
    nameSize -= 4;
    ctx.font = `600 ${nameSize}px "Playfair Display", Georgia, serif`;
  }
  const nameGrad = ctx.createLinearGradient(300, y - 40, 900, y + 10);
  nameGrad.addColorStop(0, "#ffffff");
  nameGrad.addColorStop(0.5, "#f5e1a4");
  nameGrad.addColorStop(1, "#ffffff");
  ctx.fillStyle = nameGrad;
  ctx.fillText(invitation.fullName, width / 2, y);
  y += 28;

  // Delicate hairline below recipient name
  ctx.strokeStyle = "rgba(232,201,122,0.52)";
  ctx.beginPath();
  ctx.moveTo(350, y);
  ctx.lineTo(850, y);
  ctx.stroke();
  y += 46;

  const posLines = formatPositionLines(invitation.position);
  posLines.forEach((rawLine, idx) => {
    ctx.fillStyle = idx === 0 ? "rgba(255,255,255,0.9)" : "rgba(232,201,122,0.8)";
    ctx.font =
      idx === 0
        ? '500 24px "Inter", "Segoe UI", sans-serif'
        : '400 22px "Inter", "Segoe UI", sans-serif';
    wrapLines(ctx, rawLine, 880).forEach((line) => {
      ctx.fillText(line, width / 2, y);
      y += 36;
    });
  });

  if (invitation.studentId) {
    y += 14;
    ctx.fillStyle = "#e8c97a";
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`MSSV: ${invitation.studentId}`, width / 2, y);
    y += 38;
  }

  // Gilded Event Summary Box
  const boxY = Math.max(y + 34, 1080);
  const boxW = 880;
  const boxH = 196;
  const boxX = (width - boxW) / 2;
  ctx.fillStyle = "rgba(26,20,58,0.62)";
  ctx.strokeStyle = "rgba(212,175,55,0.48)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#e8c97a";
  ctx.font = '600 24px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(`${eventConfig.time}  —  ${eventConfig.date}`, width / 2, boxY + 66);

  ctx.strokeStyle = "rgba(232,201,122,0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(boxX + 120, boxY + 90);
  ctx.lineTo(boxX + boxW - 120, boxY + 90);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = '400 21px "Inter", "Segoe UI", sans-serif';
  let ly = boxY + 130;
  wrapLines(ctx, eventConfig.location, 780).forEach((line) => {
    ctx.fillText(line, width / 2, ly);
    ly += 31;
  });

  // Embossed Wax Seal Stamp at foot of card
  drawWaxSealStamp(ctx, width / 2, Math.max(boxY + boxH + 92, 1396), 54);

  // Signature link
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = '400 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`bookclub.io.vn${BASE_PATH}/${invitation.slug}`, width / 2, 1492);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png")
  );
  const safeSlug = invitation.slug.replace(/[^a-zA-Z0-9_-]/g, "_") || "clb-sach";
  const filename = `thiep-moi-${safeSlug}.png`;
  const link = document.createElement("a");
  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } else {
    link.href = canvas.toDataURL("image/png");
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}
