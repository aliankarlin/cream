#!/usr/bin/env node
// Kiểm giao diện và chức năng Cream bằng Playwright.
// Dùng: node tools/audit.js [route ...]   ví dụ: node tools/audit.js bai-17 tra-cuu
const { chromium } = require("playwright");
const path = require("path");
const FILE = "file://" + path.join(__dirname, "..", "index.html");
const SIZES = [[360, 740], [390, 844], [1280, 860]];
const fails = [];
const F = (w, m) => { fails.push(`${w}: ${m}`); };

(async () => {
  const b = await chromium.launch();
  const p0 = await b.newPage(); await p0.goto(FILE);
  const ids = await p0.evaluate(() => [...document.querySelectorAll(".side a, .lgrid a")].map(a => a.getAttribute("href").slice(1)));
  await p0.goto(FILE + "#bai-hoc"); await p0.waitForTimeout(300);
  const lessons = [...new Set(await p0.evaluate(() => [...document.querySelectorAll(".lgrid a")].map(a => a.getAttribute("href").slice(1))))];
  await p0.close();
  const want = process.argv.slice(2);
  const routes = want.length ? want : ["trang-chu", "bai-hoc", ...lessons, "tra-cuu", "luyen-tap", "lo-trinh", "bai-0", "khong-co"];

  for (const scheme of ["light", "dark"]) for (const [vw, vh] of SIZES) {
    const tag = `${scheme} ${vw}`;
    const ctx = await b.newContext({ viewport: { width: vw, height: vh }, colorScheme: scheme, hasTouch: vw < 800 });
    const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await p.goto(FILE); await p.waitForTimeout(300);
    for (const h of routes) {
      const w = `[${tag}] #${h}`;
      await p.evaluate(h => { location.hash = h; scrollTo(0, 0); }, h); await p.waitForTimeout(450);
      const H = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < H; y += vh * 0.7) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(40); }
      await p.waitForTimeout(1500); // hiệu ứng hiện dần dài 0,9 s + trễ tới 0,48 s
      const r = await p.evaluate(() => {
        const o = { warm: [], hid: [], brk: [] }, de = document.documentElement;
        o.ovx = de.scrollWidth - de.clientWidth;
        const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); return m ? m[1].split(/[ ,\/]+/).filter(Boolean).map(Number) : null; };
        for (const el of document.querySelectorAll("body *")) {
          const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden") continue;
          const rc = el.getBoundingClientRect(); if (!rc.width) continue;
          for (const prop of ["color", "backgroundColor", "borderTopColor"]) {
            const c = parse(cs[prop]); if (!c || (c[3] !== undefined && c[3] < 0.3)) continue;
            if (prop === "borderTopColor" && !(parseFloat(cs.borderTopWidth) > 0)) continue;
            const [R, G, B] = c, mx = Math.max(R, G, B), mn = Math.min(R, G, B); if (mx - mn < 40) continue;
            let hh = mx === R ? ((G - B) / (mx - mn)) * 60 : mx === G ? (2 + (B - R) / (mx - mn)) * 60 : (4 + (R - G) / (mx - mn)) * 60; if (hh < 0) hh += 360;
            if (hh >= 10 && hh <= 40) o.warm.push(`${prop} ${cs[prop]} ${el.tagName}.${String(el.className).slice(0, 20)}`);
          }
          if (el.matches(".rv, .fx") && rc.height > 20 && parseFloat(cs.opacity) < 0.5 && !el.closest("details:not([open])")) o.hid.push(el.tagName + "." + String(el.className).slice(0, 20));
          if (el.tagName === "CODE" && !el.closest("pre") && el.textContent.length <= 26 && el.getClientRects().length > 1) o.brk.push(el.textContent);
        }
        o.warm = [...new Set(o.warm)].slice(0, 4); o.hid = [...new Set(o.hid)].slice(0, 4); o.brk = [...new Set(o.brk)].slice(0, 4);
        o.h1 = document.querySelector("main h1, main h2")?.textContent.trim();
        // Tên bài trên thanh chọn bài không được chồng lên nhau hoặc cao quá 3 dòng
        o.rail = [];
        const sp = [...document.querySelectorAll(".rail .st span")].map(e => [e.getBoundingClientRect(), e.textContent]);
        sp.forEach(([r, t], i) => { const n = sp[i + 1]; if (n && r.right > n[0].left + 1) o.rail.push(t + " / " + n[1]); if (r.height > 3.6 * parseFloat(getComputedStyle(document.querySelector(".rail .st span")).lineHeight || 16)) o.rail.push(t + " cao quá"); });
        o.rail = o.rail.slice(0, 3);
        return o;
      });
      if (r.ovx > 1) F(w, `tràn ngang ${r.ovx}px`);
      if (r.warm.length) F(w, "màu cam/nâu: " + r.warm.join(" | "));
      if (r.hid.length) F(w, "còn ẩn sau khi cuộn: " + r.hid.join(", "));
      if (r.brk.length) F(w, "code ngắn bị gãy dòng: " + r.brk.join(", "));
      if (!r.h1) F(w, "trang trống");
      if (r.rail.length) F(w, "thanh chọn bài chồng chữ: " + r.rail.join(", "));
      // Chức năng chỉ cần kiểm ở một tổ hợp mỗi khổ
      if (scheme === "light" && /^bai-\d+$/.test(h) && h !== "bai-0") {
        const s = await p.evaluate(() => { const nx = document.getElementById("sNext"); let n = 0; while (nx && !nx.disabled && n < 200) { nx.click(); n++; } return document.getElementById("sCnt")?.textContent || ""; });
        const m = s.match(/(\d+)\D+(\d+)/); if (!m || m[1] !== m[2]) F(w, `chạy từng dòng dừng ở "${s}"`);
        const q = await p.evaluate(() => [...document.querySelectorAll("#s-kt .q")].map(q => { q.querySelector(`button[data-k="${q.dataset.a}"]`)?.click(); return q.querySelector(".fb").textContent; }));
        if (!q.length || q.some(t => !/Chính xác/.test(t))) F(w, `kiểm tra: ${q.length} câu, có câu không chấm đúng`);
        const ex = await p.evaluate(() => { const d = [...document.querySelectorAll("#s-bt details, #s-tt details")]; d.forEach(x => x.open = true); return d.length; });
        if (!ex) F(w, "không thấy lời giải bài tập");
        const toc = await p.evaluate(() => [...document.querySelectorAll(".toc button")].filter(b => !document.getElementById(b.dataset.go)).map(b => b.textContent));
        if (toc.length) F(w, "mục lục trỏ tới mục không có: " + toc.join(", "));
      }
    }
    if (scheme === "light") {
      await p.evaluate(() => location.hash = "tra-cuu"); await p.waitForTimeout(400);
      for (const [q, expect] of [["append", true], ["chuoi", true], ["zzzz", false]]) {
        await p.fill("#cq", q); await p.waitForTimeout(250);
        const vis = await p.evaluate(() => !document.getElementById("cn").hidden);
        if (vis === expect) F(`[${tag}] tra cứu "${q}"`, expect ? "không ra kết quả" : "không báo không có kết quả");
      }
      await p.evaluate(() => location.hash = "luyen-tap"); await p.waitForTimeout(400);
      await p.click("#start"); await p.waitForTimeout(250);
      let n = 0;
      for (; n < 60; n++) {
        if (await p.$("#again")) break;
        if (await p.$("#fillI")) { await p.fill("#fillI", "x"); await p.click("#fillF button"); } else await p.click("#pOpts button");
        await p.waitForTimeout(80); await p.click("#pNext"); await p.waitForTimeout(100);
      }
      if (!(await p.$("#again"))) F(`[${tag}] luyện tập`, "không làm hết được một lượt");
    }
    if (errs.length) F(`[${tag}]`, "lỗi trang: " + [...new Set(errs)].slice(0, 3).join(" | "));
    await ctx.close();
  }
  await b.close();
  fails.forEach(s => console.log("✗ " + s));
  console.log(`${routes.length} trang × ${SIZES.length * 2} tổ hợp: ${fails.length ? fails.length + " lỗi" : "0 lỗi"}`);
  process.exit(fails.length ? 1 : 0);
})();
