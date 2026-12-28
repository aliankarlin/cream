#!/usr/bin/env node
// Kiểm code C++ trong index.html: biên dịch, chạy, so kết quả, đếm số lượng.
// Dùng: node tools/check-code.js [bai-N ...]   (cần g++ hỗ trợ C++17)
const fs = require("fs"), path = require("path"), os = require("os"), vm = require("vm");
const { spawnSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const a = html.indexOf("const R=String.raw;"), b = html.indexOf("\nconst KW=");
if (a < 0 || b < 0) { console.error("Không tìm thấy dữ liệu trong index.html"); process.exit(2); }
const ctx = {};
vm.runInNewContext(html.slice(a, b) + "\nthis.L=L;this.P=P;this.CHEAT=CHEAT;this.FIG=FIG;", ctx);
const { L, P, CHEAT, FIG } = ctx;
const only = process.argv.slice(2);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cream-"));
const HDR = "#include <bits/stdc++.h>\nusing namespace std;\n";
let errs = [], warns = [], nRun = 0;
const E = (w, m) => errs.push(`${w}: ${m}`), Wn = (w, m) => warns.push(`${w}: ${m}`);

function run(src, input = "", allowWarn = false) {
  const f = path.join(tmp, "a.cpp"), x = path.join(tmp, "a.out");
  fs.writeFileSync(f, src);
  const c = spawnSync("g++", ["-std=c++17", "-O0", "-Wall", "-Wextra", "-Wno-unused-parameter", "-o", x, f], { encoding: "utf8" });
  if (c.status !== 0) return { ce: c.stderr.split("\n").filter(s => s.includes("error")).slice(0, 3).join(" | ") || c.stderr.slice(0, 300) };
  const warn = !allowWarn && /warning:/.test(c.stderr) ? c.stderr.split("\n").find(s => s.includes("warning:")) : "";
  const r = spawnSync(x, [], { input, encoding: "utf8", timeout: 5000 });
  nRun++;
  return { out: r.stdout ?? "", code: r.status, warn, timeout: r.error ? true : false };
}
const full = s => /int\s+main\s*\(/.test(s);
// Ghép kết quả các bước: "[[7 3]]\n" là chữ người dùng gõ (không thuộc stdout).
function stepsIO(steps) {
  let out = "", inp = [];
  steps.forEach(s => { if (!s.o) return; out += s.o.replace(/\[\[(.*?)\]\]\n?/g, (_, t) => (inp.push(t), "")); });
  return { out, inp: inp.join("\n") + (inp.length ? "\n" : "") };
}
// Chương trình kèm dữ liệu vào: lấy từ trường inp nếu có.
function check(where, src, { expect, input = "", allowWarn = false } = {}) {
  if (!src || !full(src)) return;
  const r = run(src, input, allowWarn);
  if (r.ce) return E(where, "không biên dịch được: " + r.ce);
  if (r.timeout) return E(where, "chạy quá 5 giây");
  if (r.warn) Wn(where, "cảnh báo: " + r.warn.replace(/^.*warning:/, "").trim());
  if (expect !== undefined && r.out !== expect) E(where, `kết quả khác.\n    mong đợi: ${JSON.stringify(expect)}\n    thực tế:  ${JSON.stringify(r.out)}`);
}
// Đoạn code luyện tập: hàm phụ (dòng bắt đầu bằng kiểu + tên + "(" ở cột 0) để ngoài main.
function wrapMain(c) {
  if (full(c)) return c;
  const ls = c.split("\n"), def = /^(?:struct\s|(?:void|int|long long|double|bool|char|string|auto|ll|vector<.*>|pair<.*>)\s+[A-Za-z_]\w*\s*\()/;
  let cut = 0;
  for (let k = 0; k < ls.length; k++) if (def.test(ls[k]) && !/;\s*(\/\/.*)?$/.test(ls[k])) { let e = k; const bal = t => (t.match(/\{/g) || []).length === (t.match(/\}/g) || []).length && /\}/.test(t); if (!bal(ls[k])) while (e < ls.length && !/^\}/.test(ls[e])) e++; cut = e + 1; k = e; }
  return ls.slice(0, cut).join("\n") + "\nint main(){\n" + ls.slice(cut).join("\n") + "\n}\n";
}
const need = (where, cond, msg) => { if (!cond) E(where, msg); };
const stats = { qz: 0, exs: 0, ch: 0, err: 0, P: 0 };

L.forEach((l, i) => {
  if (i === 0) return;
  if (only.length && !only.includes(l.id)) return;
  const w = l.id;
  // Cấu trúc (data-model.md)
  const deep = !!l.exs;
  need(w, l.qz && l.qz.length >= (deep ? 8 : 2), `qz có ${l.qz?.length} câu`);
  need(w, l.err && l.err.length >= (deep ? 4 : 2), `err có ${l.err?.length} lỗi`);
  if (deep) {
    need(w, l.exs.length >= 4, `exs có ${l.exs.length} bài`);
    need(w, l.ch && l.ch.hints && l.ch.hints.length >= 2 && l.ch.sol, "thiếu thử thách ch đầy đủ");
    need(w, l.ex2 && l.ex2.code, "thiếu ex2");
    need(w, l.more.length >= 3, `more có ${l.more.length} đoạn`);
  }
  if (i >= 16) { need(w, l.sig && l.sig.length >= 3, "thiếu sig (≥ 3)"); need(w, !!l.cx, "thiếu cx"); }
  need(w, FIG[l.fig], `không có hình ${l.fig}`);
  (l.qz || []).forEach((q, j) => {
    need(`${w} qz${j + 1}`, q.length === 4 && q[1].length === 4 && q[2] >= 0 && q[2] < 4, "câu kiểm tra sai dạng");
    need(`${w} qz${j + 1}`, new Set(q[1]).size === q[1].length, "đáp án trùng nhau");
  });
  const nl = l.code.split("\n").length;
  l.steps.forEach((s, j) => need(`${w} bước ${j + 1}`, s.l >= 1 && s.l <= nl, `dòng ${s.l} ngoài code (${nl} dòng)`));
  stats.qz += l.qz.length; stats.err += l.err.length; stats.exs += deep ? l.exs.length : 1; stats.ch += l.ch ? 1 : 0;
  // Code
  const io = stepsIO(l.steps);
  check(`${w} chạy từng dòng`, l.code, { expect: io.out, input: l.inp ?? io.inp });
  check(`${w} so sánh C++`, l.cpp, { input: l.cppInp || "" });
  if (l.ex2) { const o = stepsIO([{ o: l.ex2.out }]); check(`${w} ví dụ mới`, l.ex2.code, { expect: o.out, input: o.inp }); }
  (l.exs || [{ sol: l.sol }]).forEach((e, j) => check(`${w} bài tập ${j + 1}`, e.sol, { input: e.inp || "" }));
  if (l.ch) { const o = l.ch.out !== undefined ? stepsIO([{ o: l.ch.out }]) : {}; check(`${w} thử thách`, l.ch.sol, { expect: o.out, input: l.ch.inp ?? o.inp ?? "" }); }
  l.err.forEach((e, j) => { if (full(e[1])) check(`${w} lỗi ${j + 1} (bản đúng)`, /#include/.test(e[1]) ? e[1] : HDR + e[1]); });
});

// Luyện tập
const perB = {};
P.forEach((p, j) => {
  perB[p.b] = (perB[p.b] || 0) + 1; stats.P++;
  if (only.length && !only.includes("bai-" + p.b)) return;
  const w = `luyện tập #${j + 1} (bài ${p.b})`;
  if (p.k === "mc" || p.k === "out") {
    need(w, p.o && p.o.length >= 2 && p.a >= 0 && p.a < p.o.length, "đáp án sai dạng");
    need(w, new Set(p.o).size === p.o.length, "đáp án trùng nhau");
  }
  if (p.k === "fill") need(w, p.ans && p.ans.length && p.c.includes("___"), "câu điền thiếu ___ hoặc ans");
  if (p.k === "out") {
    // Đoạn code: phần trước dòng "int main" (nếu có) là hàm phụ, còn lại nằm trong main.
    const src = HDR + wrapMain(p.c);
    const r = run(src, p.inp || "", true);
    if (r.ce) return E(w, "không biên dịch được: " + r.ce);
    const nz = s => String(s).replace(/\s+/g, "");
    const want = p.run ?? p.o[p.a];
    if (p.run !== undefined ? r.out !== p.run : nz(r.out) !== nz(want))
      (p.run !== undefined ? E : Wn)(w, `đáp án "${want}" — chạy thật ra ${JSON.stringify(r.out)}${p.run !== undefined ? "" : " (xem lại bằng mắt)"}`);
  }
});
L.forEach((l, i) => { if (i && (perB[i] || 0) < (l.exs ? 5 : 1)) E(l.id, `luyện tập có ${perB[i] || 0} câu (cần ≥ 5)`); });

fs.rmSync(tmp, { recursive: true, force: true });
// FR-022: số bài phải lấy từ L, không ghi cứng (vd "10 bài", "<b>10</b>bài học").
// Hiệu ứng chữ bay: mỗi bài phải có một từ khóa nằm trong tên bài
{
  const km = html.match(/const KEYW=(\[[^\]]*\]);/);
  const KW2 = km ? JSON.parse(km[1]) : [];
  L.forEach((l, i) => { if (i && !(KW2[i] && l.t.includes(KW2[i]))) E(l.id, `thiếu từ khóa chữ bay (KEYW[${i}]) nằm trong tên "${l.t}"`); });
}
html.split("\n").forEach((ln, k) => {
  const m = ln.match(new RegExp(`(?<![\\d.])(?!${L.length - 1}\\b)\\d+(?:</b>)?\\s*bài (?:học|ngắn|thì)`));
  if (m && !only.length) E(`index.html dòng ${k + 1}`, `số bài ghi cứng "${m[0]}", hãy dùng NL()`);
});
console.log(`Bài: ${L.length - 1} | kiểm tra: ${stats.qz} | lỗi hay gặp: ${stats.err} | bài tập: ${stats.exs} | thử thách: ${stats.ch} | luyện tập: ${stats.P} | tra cứu: ${CHEAT.filter(r => r.length > 1).length} | đã chạy ${nRun} chương trình`);
warns.forEach(s => console.log("⚠ " + s));
errs.forEach(s => console.log("✗ " + s));
console.log(errs.length ? `${errs.length} lỗi` : "0 lỗi");
process.exit(errs.length ? 1 : 0);
