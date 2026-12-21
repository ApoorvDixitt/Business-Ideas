// Lazy-load PDF library to reduce initial bundle size
// Only loads when generateCertificatePDF is actually called (on certificate pages)
let jsPDFPromise = null;
const loadJsPDF = async () => {
  if (!jsPDFPromise) {
    jsPDFPromise = import("jspdf").then((module) => module.default);
  }
  return jsPDFPromise;
};

export const generateCertificatePDF = async (
  certificateElement,
  fileName = "certificate.pdf",
  options = {}
) => {
  try {
    options.onStart?.();
    
    // Lazy-load PDF library only when needed
    const jsPDF = await loadJsPDF();

    const nameElement = certificateElement.querySelector(".certificate-name");
    if (!nameElement) throw new Error("Name element not found");

    const studentName = nameElement.textContent || "Student Name";

    const img = new Image();
    img.crossOrigin = "anonymous";

    // Choose background image based on current path
    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : "";
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";
    let backgroundSrc = "/Outskill-Certificate.webp";
    let isMoneyControl = false;

    if (options.baseImageUrl) {
      backgroundSrc = options.baseImageUrl;
    } else if (
      currentPath.includes("moneycontrol-certificate") ||
      currentUrl.includes("mastermind-moneycontrol")
    ) {
      backgroundSrc = "/moneycontrolcertificate.webp";
      isMoneyControl = true;
    } else if (currentPath.includes("cred-certificate")) {
      backgroundSrc = "/credos.webp";
    } else if (currentPath.includes("certificate-eng")) {
      backgroundSrc = "/engn.webp";
    }

    img.src = backgroundSrc;

    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });

    // A4 landscape target sizing
    const A4_L_MM = 297; // width
    const A4_S_MM = 210; // height
    const TARGET_DPI = 300; // hard cap at print quality
    const mmToIn = 1 / 25.4;

    const targetPxW = Math.round(A4_L_MM * mmToIn * TARGET_DPI); // ≈3508
    const targetPxH = Math.round(A4_S_MM * mmToIn * TARGET_DPI); // ≈2480

    // Additional safety cap for web
    const MAX_LONG_EDGE = 2800; // reduce further for smaller files
    const imgAR = img.width / img.height;

    // Compute final canvas size constrained by both A4@DPI and MAX_LONG_EDGE
    let cw = targetPxW;
    let ch = targetPxH;

    // Fit A4 box
    const longEdge = Math.max(cw, ch);
    if (longEdge > MAX_LONG_EDGE) {
      const scale = MAX_LONG_EDGE / longEdge;
      cw = Math.round(cw * scale);
      ch = Math.round(ch * scale);
    }

    // Make sure we respect the source aspect ratio to avoid stretch
    if (imgAR > cw / ch) {
      // image wider than canvas ratio, fit by width
      ch = Math.round(cw / imgAR);
    } else {
      // image taller, fit by height
      cw = Math.round(ch * imgAR);
    }

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");

    // Draw background scaled to canvas
    ctx.drawImage(img, 0, 0, cw, ch);

    // Ensure web fonts are ready before measuring/drawing text
    if (
      typeof document !== "undefined" &&
      document.fonts &&
      document.fonts.ready
    ) {
      try {
        await document.fonts.ready;
      } catch {
        // ignore font readiness errors, fallback will still render
      }
    }

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = isMoneyControl ? "center" : "left";
    // Base font set against 3508 width reference
    const baseRefW = 3508;
    // Slightly smaller base to better match template spacing
    const baseFontPx = Math.round(140 * (cw / baseRefW));

    // Placement and sizing constraints to mirror on-screen layout
    const leftMarginPercent = 0.09;
    const maxTextWidthPercent =
      options.maxTextWidthPercent ?? (isMoneyControl ? 0.8 : 0.6); // Wider for centered text
    const maxFontHeightPercent = options.maxFontHeightPercent ?? 0.04; // cap font height to ~4% of image height

    // Center-align for MoneyControl, left-align for others
    const textX = isMoneyControl
      ? Math.round(cw * 0.5) // Center horizontally
      : Math.round(cw * leftMarginPercent);
    const textY = isMoneyControl
      ? Math.round(ch * 0.5) + Math.round(ch * 0.03) // Move down a bit for MoneyControl
      : Math.round(ch * 0.5);
    const maxTextWidth = Math.round(cw * maxTextWidthPercent);

    // Start with base size then shrink to fit if needed
    let finalFontPx = baseFontPx;
    ctx.font = `bold ${finalFontPx}px Figtree`;
    let measuredWidth = ctx.measureText(studentName).width;
    const minFontPx = Math.round(80 * (cw / baseRefW));
    if (measuredWidth > maxTextWidth && measuredWidth > 0) {
      // First pass scale with a small safety buffer
      const scale = maxTextWidth / measuredWidth;
      finalFontPx = Math.max(Math.floor(finalFontPx * scale * 0.98), minFontPx);
      ctx.font = `bold ${finalFontPx}px Figtree`;
      measuredWidth = ctx.measureText(studentName).width;

      // Up to 4 refinement passes to ensure it fits
      for (
        let i = 0;
        i < 4 && measuredWidth > maxTextWidth && finalFontPx > minFontPx;
        i += 1
      ) {
        const refineScale = maxTextWidth / measuredWidth;
        finalFontPx = Math.max(
          Math.floor(finalFontPx * refineScale * 0.98),
          minFontPx
        );
        ctx.font = `bold ${finalFontPx}px Figtree`;
        measuredWidth = ctx.measureText(studentName).width;
      }
    }

    const maxFontPx = Math.max(
      Math.round(ch * maxFontHeightPercent),
      minFontPx
    );
    if (finalFontPx > maxFontPx) {
      finalFontPx = maxFontPx;
      ctx.font = `bold ${finalFontPx}px Figtree`;
    }

    ctx.fillText(studentName, textX, textY);

    // Export JPEG instead of PNG
    const JPEG_QUALITY = options.jpegQuality ?? 0.85;
    const imageDataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);

    // Create PDF and add image
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    // Fit to page
    const pdfW = A4_L_MM;
    const pdfH = A4_S_MM;
    const margin = 10;

    const availW = pdfW - margin * 2;
    const availH = pdfH - margin * 2;

    // Keep aspect ratio
    const imgRatio = cw / ch;
    let drawW = availW;
    let drawH = drawW / imgRatio;
    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * imgRatio;
    }
    const dx = (pdfW - drawW) / 2;
    const dy = (pdfH - drawH) / 2;

    pdf.addImage(imageDataUrl, "JPEG", dx, dy, drawW, drawH, undefined, "FAST");

    pdf.save(fileName);

    options.onSuccess?.();
    return { success: true, pdf };
  } catch (err) {
    options.onError?.(err);
    return {
      success: false,
      error: err.message || "Failed to generate certificate PDF",
    };
  }
};
export const validateCertificateData = (certificateData) => {
  const errors = [];
  if (!certificateData.name || certificateData.name.trim().length === 0) {
    errors.push("Name is required");
  }
  if (certificateData.name && certificateData.name.length > 50) {
    errors.push("Name is too long (maximum 50 characters)");
  }
  return { isValid: errors.length === 0, errors };
};

export const formatCertificateName = (name) => {
  if (!name) return "";
  return name
    .trim()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
};
