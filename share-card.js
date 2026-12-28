// ===== Offline Canvas Achievement / CEFR Certificate PNG Generator =====
(function (global) {
  function roundRect(ctx, x, y, w, h, r) {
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

  function downloadCardPng(info) {
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");

    // Gradient background
    const bg = ctx.createLinearGradient(0, 0, 720, 420);
    bg.addColorStop(0, "#0f172a");
    bg.addColorStop(0.55, "#1e3a8a");
    bg.addColorStop(1, "#0f172a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 420);

    // Decorative glow circles
    ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
    ctx.beginPath(); ctx.arc(620, 70, 120, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(250, 204, 21, 0.12)";
    ctx.beginPath(); ctx.arc(90, 360, 110, 0, Math.PI * 2); ctx.fill();

    // Gold border frame
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    roundRect(ctx, 20, 20, 680, 380, 20);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 1.5;
    roundRect(ctx, 32, 32, 656, 356, 14);
    ctx.stroke();

    // Header chip
    ctx.fillStyle = "#facc15";
    roundRect(ctx, 250, 50, 220, 32, 16);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = '800 13px system-ui, "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(info.badge || "WORDRACE 2D CERTIFICATE", 360, 66);

    // Title
    ctx.fillStyle = "#ffffff";
    ctx.font = '900 32px system-ui, "Segoe UI", sans-serif';
    ctx.fillText(info.title || "Thành Tích Đua Xe Tiếng Anh", 360, 124);

    // Player name
    ctx.fillStyle = "#bae6fd";
    ctx.font = '700 22px system-ui, "Segoe UI", sans-serif';
    ctx.fillText(info.playerName || "Tay đua", 360, 166);

    // 3 Stat cards
    const cards = [
      { label: info.mainLabel || "ĐIỂM SỐ", value: String(info.mainValue || "0"), color: "#fde047" },
      { label: "TRẢ LỜI ĐÚNG", value: info.accuracy || "0/0", color: "#4ade80" },
      { label: "SAO CHIẾN DỊCH", value: `⭐ ${info.stars || 0}/72`, color: "#38bdf8" }
    ];
    cards.forEach((c, i) => {
      const x = 66 + i * 204;
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      roundRect(ctx, x, 206, 180, 108, 14);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#cbd5e1";
      ctx.font = '700 12px system-ui, "Segoe UI", sans-serif';
      ctx.fillText(c.label, x + 90, 236);

      ctx.fillStyle = c.color;
      ctx.font = '900 30px system-ui, "Segoe UI", sans-serif';
      ctx.fillText(c.value, x + 90, 276);
    });

    // Optional A1-C2 breakdown strip for Placement Test certificate
    if (info.levelBreakdown && typeof info.levelBreakdown === "object") {
      const lvls = ["A1", "A2", "B1", "B2", "C1", "C2"];
      const startX = 114;
      lvls.forEach((l, i) => {
        const res = info.levelBreakdown[l] || { c: 0, t: 0 };
        const x = startX + i * 82;
        const active = l === info.cefr;
        ctx.fillStyle = active ? "#facc15" : "rgba(255,255,255,0.14)";
        roundRect(ctx, x, 318, 72, 26, 8);
        ctx.fill();
        ctx.fillStyle = active ? "#0f172a" : "#e2e8f0";
        ctx.font = '800 12px system-ui, "Segoe UI", sans-serif';
        ctx.fillText(`${l}: ${res.c}/${res.t}`, x + 36, 331);
      });
    }

    // Footer metadata
    ctx.fillStyle = "#94a3b8";
    ctx.font = '600 13px system-ui, "Segoe UI", sans-serif';
    ctx.fillText(`Mức CEFR: ${info.cefr || "A1"}  •  Chế độ: ${info.mode || "classic"}  •  ${info.date || new Date().toLocaleDateString("vi-VN")}`, 360, 362);

    // Trigger PNG download
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `wordrace-thanh-tich-${(info.cefr || "a1").toLowerCase()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  global.WordRaceCard = { downloadCardPng };
})(window);
