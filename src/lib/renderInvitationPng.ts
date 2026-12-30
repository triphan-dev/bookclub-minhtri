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
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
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

  // Exact sinhnhat8 dark indigo/violet gradient
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#4a5099");
  bg.addColorStop(0.5, "#3a3370");
  bg.addColorStop(1, "#2d2557");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Radial glow behind title
  const glow = ctx.createRadialGradient(width / 2, 540, 40, width / 2, 540, 520);
  glow.addColorStop(0, "rgba(140,158,255,0.28)");
  glow.addColorStop(1, "rgba(57,73,171,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Corner brackets matching sinhnhat8 Hero
  const corners: Array<[number, number, number, number]> = [
    [60, 60, 1, 1],
    [width - 60, 60, -1, 1],
    [60, height - 60, 1, -1],
    [width - 60, height - 60, -1, -1],
  ];
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 4;
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 72, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * 72);
    ctx.stroke();
  }

  // Load 4 logos + title image
  const [logos, titleImg] = await Promise.all([
    Promise.all(OFFICIAL_LOGOS.map((l) => loadImage(l.src))),
    loadImage(assetUrl("/events/sinhnhat8/text.png")),
  ]);

  const logoSize = 98;
  const logoGap = 44;
  const totalW = OFFICIAL_LOGOS.length * logoSize + (OFFICIAL_LOGOS.length - 1) * logoGap;
  const startX = (width - totalW) / 2 + logoSize / 2;
  OFFICIAL_LOGOS.forEach((logo, i) => {
    const img = logos[i];
    if (img) {
      drawLogo(ctx, img, startX + i * (logoSize + logoGap), 210, logoSize, logo.rounded);
    }
  });

  // Club header
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = '600 22px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(eventConfig.fullTitle.toUpperCase(), width / 2, 345);

  // Title graphic or text fallback
  if (titleImg) {
    const maxTitleW = 760;
    const ratio = titleImg.width / Math.max(titleImg.height, 1);
    const drawW = maxTitleW;
    const drawH = maxTitleW / ratio;
    ctx.drawImage(titleImg, (width - drawW) / 2, 395, drawW, drawH);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 62px "Playfair Display", Georgia, serif';
    ctx.fillText(eventConfig.title, width / 2, 505);
  }

  // Divider with 4-point star
  const divY = 635;
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(320, divY);
  ctx.lineTo(560, divY);
  ctx.moveTo(640, divY);
  ctx.lineTo(880, divY);
  ctx.stroke();

  ctx.fillStyle = "#8C9EFF";
  ctx.beginPath();
  ctx.moveTo(width / 2, divY - 14);
  ctx.lineTo(width / 2 + 12, divY);
  ctx.lineTo(width / 2, divY + 14);
  ctx.lineTo(width / 2 - 12, divY);
  ctx.closePath();
  ctx.fill();

  // Guest info
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = '500 22px "Inter", "Segoe UI", sans-serif';
  ctx.fillText("TRÂN TRỌNG KÍNH MỜI", width / 2, 725);

  let y = 785;
  if (invitation.salutation) {
    ctx.fillStyle = "#8C9EFF";
    ctx.font = '600 28px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(invitation.salutation.toUpperCase(), width / 2, y);
    y += 76;
  } else {
    y += 22;
  }

  let nameSize = 72;
  ctx.font = `400 ${nameSize}px "Playfair Display", Georgia, serif`;
  while (ctx.measureText(invitation.fullName).width > 960 && nameSize > 42) {
    nameSize -= 4;
    ctx.font = `400 ${nameSize}px "Playfair Display", Georgia, serif`;
  }
  ctx.fillStyle = "#ffffff";
  ctx.fillText(invitation.fullName, width / 2, y);
  y += 60;

  const posLines = formatPositionLines(invitation.position);
  posLines.forEach((rawLine) => {
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = '400 25px "Inter", "Segoe UI", sans-serif';
    wrapLines(ctx, rawLine, 900).forEach((line) => {
      ctx.fillText(line, width / 2, y);
      y += 38;
    });
  });

  if (invitation.studentId) {
    y += 12;
    ctx.fillStyle = "rgba(255,255,255,0.58)";
    ctx.font = '500 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`MSSV: ${invitation.studentId}`, width / 2, y);
    y += 42;
  }

  // Event details box
  const boxY = Math.max(y + 56, 1080);
  const boxW = 900;
  const boxH = 220;
  const boxX = (width - boxW) / 2;
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#8C9EFF";
  ctx.font = '600 24px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(`${eventConfig.time}  —  ${eventConfig.date}`, width / 2, boxY + 68);

  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = '400 22px "Inter", "Segoe UI", sans-serif';
  const locLines = wrapLines(ctx, eventConfig.location, 800);
  let ly = boxY + 122;
  locLines.forEach((line) => {
    ctx.fillText(line, width / 2, ly);
    ly += 34;
  });

  ctx.fillStyle = "rgba(140,158,255,0.9)";
  ctx.font = 'italic 400 26px "Playfair Display", Georgia, serif';
  ctx.fillText(`“${eventConfig.slogan}”`, width / 2, Math.min(boxY + boxH + 78, 1410));

  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = '400 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`bookclub.io.vn${BASE_PATH}/${invitation.slug}`, width / 2, 1485);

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
