"use client";

import {
  EVENT_CONFIG,
  OFFICIAL_LOGOS,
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

function drawRoundedLogo(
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
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.fill();
    ctx.clip();
    ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(230,207,160,0.65)";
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
      // Ignore font readiness errors and draw with fallback fonts.
    }
  }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Trình duyệt không hỗ trợ xuất ảnh PNG.");

  // Deep forest emerald ceremonial background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#10281E");
  bg.addColorStop(0.5, "#1B4332");
  bg.addColorStop(1, "#122E22");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle golden ambient glows
  const glowTop = ctx.createRadialGradient(width / 2, 260, 40, width / 2, 260, 560);
  glowTop.addColorStop(0, "rgba(201,154,73,0.22)");
  glowTop.addColorStop(1, "rgba(201,154,73,0)");
  ctx.fillStyle = glowTop;
  ctx.fillRect(0, 0, width, height);

  const glowBot = ctx.createRadialGradient(width / 2, 1300, 40, width / 2, 1300, 480);
  glowBot.addColorStop(0, "rgba(230,207,160,0.12)");
  glowBot.addColorStop(1, "rgba(230,207,160,0)");
  ctx.fillStyle = glowBot;
  ctx.fillRect(0, 0, width, height);

  // Double antique gold ornamental frame
  ctx.strokeStyle = "rgba(201,154,73,0.58)";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  ctx.strokeStyle = "rgba(230,207,160,0.28)";
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 66, width - 132, height - 132);

  // Corner L-brackets
  const corners: Array<[number, number, number, number]> = [
    [82, 82, 1, 1],
    [width - 82, 82, -1, 1],
    [82, height - 82, 1, -1],
    [width - 82, height - 82, -1, -1],
  ];
  ctx.strokeStyle = "#E6CFA0";
  ctx.lineWidth = 4;
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 48, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * 48);
    ctx.stroke();
  }

  // Load and render 4 official logos
  const loadedLogos = await Promise.all(
    OFFICIAL_LOGOS.map((logo) => loadImage(logo.src))
  );
  const logoSize = 96;
  const logoGap = 40;
  const totalLogosW = OFFICIAL_LOGOS.length * logoSize + (OFFICIAL_LOGOS.length - 1) * logoGap;
  const startX = (width - totalLogosW) / 2 + logoSize / 2;
  const logoY = 190;

  OFFICIAL_LOGOS.forEach((logo, index) => {
    const img = loadedLogos[index];
    if (img) {
      drawRoundedLogo(
        ctx,
        img,
        startX + index * (logoSize + logoGap),
        logoY,
        logoSize,
        logo.rounded
      );
    }
  });

  // Club header
  ctx.textAlign = "center";
  ctx.fillStyle = "#E6CFA0";
  ctx.font = '600 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(EVENT_CONFIG.clubName.toUpperCase(), width / 2, 298);

  ctx.fillStyle = "rgba(250,246,240,0.72)";
  ctx.font = '400 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(EVENT_CONFIG.school, width / 2, 334);

  // Badge pill
  const pillW = 360;
  const pillH = 48;
  ctx.fillStyle = "rgba(18,46,34,0.85)";
  ctx.strokeStyle = "rgba(201,154,73,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect((width - pillW) / 2, 384, pillW, pillH, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#E6CFA0";
  ctx.font = '600 19px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText("THIỆP MỜI TRÂN TRỌNG", width / 2, 415);

  // Event main title
  ctx.fillStyle = "#FAF6F0";
  ctx.font = '700 58px "Playfair Display", Georgia, serif';
  ctx.fillText(EVENT_CONFIG.eventTitle, width / 2, 514);

  ctx.fillStyle = "#E6CFA0";
  ctx.font = '500 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(EVENT_CONFIG.eventSubtitle, width / 2, 566);

  // Ornamental divider
  ctx.strokeStyle = "rgba(230,207,160,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, 622);
  ctx.lineTo(565, 622);
  ctx.moveTo(635, 622);
  ctx.lineTo(940, 622);
  ctx.stroke();

  ctx.fillStyle = "#C99A49";
  ctx.beginPath();
  ctx.moveTo(width / 2, 608);
  ctx.lineTo(width / 2 + 12, 622);
  ctx.lineTo(width / 2, 636);
  ctx.lineTo(width / 2 - 12, 622);
  ctx.closePath();
  ctx.fill();

  // Recipient section
  ctx.fillStyle = "rgba(250,246,240,0.72)";
  ctx.font = '500 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText("TRÂN TRỌNG KÍNH MỜI", width / 2, 704);

  let cursorY = 762;
  if (invitation.salutation) {
    ctx.fillStyle = "#E6CFA0";
    ctx.font = '600 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(invitation.salutation.toUpperCase(), width / 2, cursorY);
    cursorY += 74;
  } else {
    cursorY += 20;
  }

  // Fit long names comfortably
  let nameFontSize = 68;
  ctx.font = `700 ${nameFontSize}px "Playfair Display", Georgia, serif`;
  while (ctx.measureText(invitation.fullName).width > 940 && nameFontSize > 40) {
    nameFontSize -= 4;
    ctx.font = `700 ${nameFontSize}px "Playfair Display", Georgia, serif`;
  }
  ctx.fillStyle = "#FAF6F0";
  ctx.fillText(invitation.fullName, width / 2, cursorY);
  cursorY += 56;

  // Position lines
  const posLines = formatPositionLines(invitation.position);
  if (posLines.length > 0) {
    posLines.forEach((rawLine, idx) => {
      ctx.font =
        idx === 0
          ? '600 25px "Be Vietnam Pro", "Segoe UI", sans-serif'
          : '400 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.fillStyle = idx === 0 ? "rgba(250,246,240,0.92)" : "rgba(230,207,160,0.82)";
      const wrapped = wrapLines(ctx, rawLine, 880);
      wrapped.forEach((line) => {
        ctx.fillText(line, width / 2, cursorY);
        cursorY += 36;
      });
    });
  }

  // Student ID — strictly hidden if null/empty
  if (invitation.studentId) {
    cursorY += 12;
    ctx.fillStyle = "#E6CFA0";
    ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`MSSV: ${invitation.studentId}`, width / 2, cursorY);
    cursorY += 42;
  }

  // Event details card box
  const boxTop = Math.max(cursorY + 34, 1020);
  const boxW = 940;
  const boxH = 260;
  const boxX = (width - boxW) / 2;

  ctx.fillStyle = "rgba(18,46,34,0.68)";
  ctx.strokeStyle = "rgba(230,207,160,0.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(boxX, boxTop, boxW, boxH, 28);
  ctx.fill();
  ctx.stroke();

  const colCenters = [boxX + 170, width / 2, boxX + boxW - 170];
  const colTitles = ["THỜI GIAN", "ĐỊA ĐIỂM", "DRESS CODE"];
  const colVals = [
    EVENT_CONFIG.dateText,
    EVENT_CONFIG.venueName,
    EVENT_CONFIG.dressCode,
  ];
  const colSubs = [
    EVENT_CONFIG.checkInText,
    "ĐH KT-CN Cần Thơ",
    "Nhẹ nhàng, trang nhã",
  ];

  // Subtle vertical separators
  ctx.strokeStyle = "rgba(230,207,160,0.18)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(boxX + 314, boxTop + 44);
  ctx.lineTo(boxX + 314, boxTop + boxH - 44);
  ctx.moveTo(boxX + 626, boxTop + 44);
  ctx.lineTo(boxX + 626, boxTop + boxH - 44);
  ctx.stroke();

  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = "#C99A49";
    ctx.font = '600 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(colTitles[i], colCenters[i], boxTop + 82);

    ctx.fillStyle = "#FAF6F0";
    ctx.font = '600 22px "Playfair Display", Georgia, serif';
    const valLines = wrapLines(ctx, colVals[i], 270);
    let vy = boxTop + 128;
    valLines.forEach((l) => {
      ctx.fillText(l, colCenters[i], vy);
      vy += 30;
    });

    ctx.fillStyle = "rgba(250,246,240,0.68)";
    ctx.font = '400 17px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(colSubs[i], colCenters[i], boxTop + 210);
  }

  // Slogan quote
  ctx.fillStyle = "rgba(230,207,160,0.88)";
  ctx.font = 'italic 500 24px "Playfair Display", Georgia, serif';
  const quoteLines = wrapLines(ctx, `“${EVENT_CONFIG.slogan}”`, 860);
  let qy = Math.min(boxTop + boxH + 74, 1410);
  quoteLines.forEach((l) => {
    ctx.fillText(l, width / 2, qy);
    qy += 34;
  });

  // Footer link signature
  ctx.fillStyle = "rgba(250,246,240,0.52)";
  ctx.font = '500 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`bookclub.io.vn/minhtri/${invitation.slug}`, width / 2, 1502);

  // Download PNG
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
