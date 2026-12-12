// POČÍTÁNÍ ZE ŽIVOTA — příklady se pokaždé vymyslí nové.
// Úroveň 1 = 1.–2. třída, 2 = 3.–4. třída, 3 = 5. třída a výš.
const UROVNE = [
 {id:1, nazev:"Malý počtář", ikona:"🐣", popis:"Sčítání a odčítání do 20"},
 {id:2, nazev:"Velký počtář", ikona:"🦊", popis:"Do 100, násobilka, peníze a čas"},
 {id:3, nazev:"Mistr počtů", ikona:"🦉", popis:"Slevy, zlomky, kilometry"}
];

const nah = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const vyber = arr => arr[Math.floor(Math.random() * arr.length)];
const kc = n => n + " Kč";
const cas = m => { m = ((m % 1440) + 1440) % 1440; return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); };
const des = x => String(x).replace(".", ",");

// Vytvoří 3 špatné, ale věrohodné odpovědi k číselnému výsledku.
function blizka(spravne, kroky, format) {
 const f = format || (x => String(x));
 const set = new Set([spravne]);
 const kand = [];
 for (const k of kroky) { kand.push(spravne + k, spravne - k); }
 kand.sort(() => Math.random() - .5);
 for (const k of kand) { if (k >= 0 && set.size < 4) set.add(k); }
 let i = 1; while (set.size < 4) { set.add(spravne + 10 * i++); }
 return {a: f(spravne), opts: [...set].map(f)};
}
function bud(q, spravne, kroky, vysv, format) {
 const r = blizka(spravne, kroky, format);
 return {q, a: r.a, opts: r.opts, vysv};
}

const GEN = {
 1: [
  () => { const a = nah(3, 10), b = nah(2, 9); return bud(`Máš ${a} bonbonů a babička ti dá ještě ${b}. Kolik bonbonů máš teď? 🍬`, a + b, [1, 2, 3], `${a} + ${b} = ${a + b}`); },
  () => { const n = nah(9, 18), k = nah(2, 7); return bud(`Na hřišti si hraje ${n} dětí. ${k} jich jde domů na oběd. Kolik dětí zůstane? 🛝`, n - k, [1, 2, 3], `${n} − ${k} = ${n - k}`); },
  () => { const a = nah(4, 12), b = nah(2, 7); return bud(`V autobuse sedí ${a} lidí. Na zastávce nastoupí ${b}. Kolik lidí je teď v autobuse? 🚌`, a + b, [1, 2, 4], `${a} + ${b} = ${a + b}`); },
  () => { const n = nah(2, 4); return bud(`Kolik nohou mají dohromady ${n} psi? 🐕`, n * 4, [1, 2, 4], `${n} × 4 = ${n * 4}`); },
  () => { const p = nah(5, 17); return bud(`Lízátko stojí ${kc(p)}. Zaplatíš dvacetikorunou. Kolik ti prodavačka vrátí? 🍭`, 20 - p, [1, 2, 3], `20 − ${p} = ${20 - p} Kč`, kc); },
  () => { const a = nah(2, 5), b = nah(2, 5); return bud(`Máš ${a}× balíček kartiček a v každém balíčku je ${b} ks. Kolik kartiček máš celkem? 🃏`, a * b, [1, 2, 3], `${a} × ${b} = ${a * b}`); },
  () => { const z = nah(11, 19), s = nah(2, 8); return bud(`Ve hře jsi měl(a) ${z} životů a ${s} jsi ztratil(a). Kolik životů ti zbývá? ❤️`, z - s, [1, 2, 3], `${z} − ${s} = ${z - s}`); },
  () => { const h = nah(1, 9); return bud(`Je ${h + 10} hodin. Za kolik hodin bude 20 hodin, kdy jdeš spát? 🛏️`, 20 - h - 10, [1, 2], `20 − ${h + 10} = ${10 - h}`); }
 ],
 2: [
  () => { const p = nah(12, 24); return bud(`Máš ${kc(50)}. Koupíš si dva kopečky zmrzliny, každý stojí ${kc(p)}. Kolik ti zbyde? 🍦`, 50 - 2 * p, [1, 2, 10], `2 × ${p} = ${2 * p}, 50 − ${2 * p} = ${50 - 2 * p} Kč`, kc); },
  () => { const r = nah(3, 9), c = nah(3, 9); return bud(`Na stole je ${r} řad sušenek a v každé řadě je ${c} sušenek. Kolik jich je celkem? 🍪`, r * c, [1, r, c], `${r} × ${c} = ${r * c}`); },
  () => { const z = nah(14, 18) * 60 + vyber([0, 15, 30, 45]), d = vyber([30, 45, 60, 90, 120]); const r = blizka(z + d, [15, 30, 60], cas); return {q: `Film začíná v ${cas(z)} a trvá ${d} minut. V kolik skončí? 🎬`, a: r.a, opts: r.opts, vysv: `${cas(z)} + ${d} min = ${cas(z + d)}`}; },
  () => { const k = vyber([20, 30, 40, 50]), t = nah(3, 8); return bud(`Každý týden dostáváš kapesné ${kc(k)}. Kolik budeš mít za ${t} týdnů, když nic neutratíš? 💰`, k * t, [10, k, 20], `${t} × ${k} = ${k * t} Kč`, kc); },
  () => { const d = nah(2, 6), q = nah(3, 9); return bud(`Máš ${d * q} bonbonů a rozdělíš je spravedlivě mezi ${d} kamarády. Kolik dostane každý? 🍬`, q, [1, 2, 3], `${d * q} : ${d} = ${q}`); },
  () => { const a = nah(25, 60), b = nah(12, 39); return bud(`Ve hře máš ${a} bodů a za splněný úkol dostaneš ${b} bodů. Kolik bodů máš teď? 🎮`, a + b, [1, 10, 2], `${a} + ${b} = ${a + b}`); },
  () => { const s = nah(1, 4); return bud(`Do Vánoc zbývá ${s} týdnů. Kolik je to dní? 🎄`, s * 7, [1, 7, 2], `${s} × 7 = ${s * 7}`); },
  () => { const p = nah(3, 6), m = nah(19, 29); return bud(`Koupíš 4 rohlíky po ${kc(p)} a mléko za ${kc(m)}. Kolik zaplatíš? 🛒`, 4 * p + m, [1, 2, 10], `4 × ${p} + ${m} = ${4 * p + m} Kč`, kc); }
 ],
 3: [
  () => { const c = vyber([200, 400, 500, 800, 1000, 1200]), s = vyber([10, 20, 25, 50]); const v = c - c * s / 100; return bud(`Hra stojí ${kc(c)} a je na ni sleva ${s} %. Kolik bude stát? 🏷️`, v, [c * s / 200, 10, c * s / 100], `${s} % z ${c} je ${c * s / 100} Kč, ${c} − ${c * s / 100} = ${v} Kč`, kc); },
  () => { const d = vyber([4, 6, 8]), s = nah(1, d - 1); const ok = `${d - s}/${d}`; const opts = [...new Set([ok, `${s}/${d}`, `${d}/${d - s}`, `${d - s}/${d + 2}`, `1/${d + 1}`])].slice(0, 4); return {q: `Pizza má ${d} dílků. Snědl(a) jsi ${s}. Jaká část pizzy zbyla? 🍕`, a: ok, opts, vysv: `Zbylo ${d - s} dílků z ${d}, tedy ${ok}.`}; },
  () => { const v = vyber([12, 15, 18, 20]), t = vyber([2, 3, 4]); return bud(`Na kole jedeš rychlostí ${v} km za hodinu. Kolik kilometrů ujedeš za ${t} hodiny? 🚴`, v * t, [v, 5, 10], `${v} × ${t} = ${v * t} km`); },
  () => { const x = vyber([0.5, 1.5, 2.5, 3, 4.5]); return bud(`Na výletě jste ušli ${des(x)} km. Kolik je to metrů? 🥾`, x * 1000, [500, 100, 1000], `${des(x)} km = ${x * 1000} m`); },
  () => { const b = vyber([90, 100, 85, 75]), h = nah(2, 4); return bud(`Mobil má ${b} % baterie. Hraní sebere 15 % za hodinu. Kolik % zbyde po ${h} hodinách? 🔋`, b - 15 * h, [5, 15, 10], `${h} × 15 = ${15 * h} %, ${b} − ${15 * h} = ${b - 15 * h} %`, x => x + " %"); },
  () => { let z; do { z = [nah(1, 4), nah(1, 4), nah(1, 4)]; } while ((z[0] + z[1] + z[2]) % 3); const p = (z[0] + z[1] + z[2]) / 3; return bud(`Dostal(a) jsi známky ${z.join(", ")}. Jaký máš průměr? 📒`, p, [1, 2], `(${z.join(" + ")}) : 3 = ${p}`); },
  () => { const k = nah(3, 6), c = vyber([35, 45, 55, 65]); return bud(`Na výlet jede ${k} kamarádů a vstupenka do aquaparku stojí ${kc(c)}. Kolik zaplatíte dohromady? 🏊`, k * c, [c, 10, 5], `${k} × ${c} = ${k * c} Kč`, kc); },
  () => { const z = 7 * 60 + vyber([0, 10, 20, 30]), m = vyber([25, 35, 45, 55]); const r = blizka(z - m, [5, 10, 15], cas); return {q: `Škola začíná v ${cas(z)}. Cesta ti trvá ${m} minut. V kolik musíš nejpozději vyjít? 🎒`, a: r.a, opts: r.opts, vysv: `${cas(z)} − ${m} min = ${cas(z - m)}`}; }
 ]
};

function prikladPocitani(uroven) { const p = vyber(GEN[uroven])(); p.opts.sort(() => Math.random() - .5); return p; }

// TRÉNINK PŘÍKLADŮ — rozsah čísel a operace si vybere dítě (nebo rodič).
const ROZSAHY = [10, 20, 100, 1000, 10000];
const OPERACE = [{z:"+", n:"Sčítání"}, {z:"−", n:"Odčítání"}, {z:"×", n:"Násobení"}, {z:":", n:"Dělení"}];
const fmt = n => n >= 10000 ? n.toLocaleString("cs-CZ").replace(/\s/g, " ") : String(n);
function prikladTrenink(max, ops) {
 const op = vyber(ops); let a, b, v;
 const dolni = max <= 20 ? 0 : max / 10; // u větších rozsahů ať jsou čísla opravdu velká
 if (op === "+") { v = nah(Math.max(2, dolni), max); a = nah(1, v - 1); b = v - a; }
 else if (op === "−") { a = nah(Math.max(2, dolni), max); b = nah(1, a - 1); v = a - b; }
 else {
  let x, y;
  if (max <= 20) { x = nah(1, 5); y = nah(1, Math.floor(max / x)); }
  else if (max <= 100) { x = nah(2, 10); y = nah(2, 10); }
  else if (max <= 1000) { x = nah(2, 9); y = nah(11, Math.floor(max / x)); }
  else { x = nah(2, 9); y = nah(101, Math.floor(max / x)); if (Math.random() < .4) { x = nah(11, 40); y = nah(11, Math.floor(max / x)); } }
  if (Math.random() < .5) [x, y] = [y, x];
  if (op === "×") { a = x; b = y; v = x * y; } else { a = x * y; b = x; v = y; }
 }
 const kroky = max <= 20 ? [1, 2, 3] : max <= 100 ? [1, 10, 2] : max <= 1000 ? [1, 10, 100] : [10, 100, 1000];
 const r = blizka(v, kroky, fmt);
 r.opts.sort(() => Math.random() - .5);
 return {q: `${fmt(a)} ${op} ${fmt(b)} = ?`, sl: {a: fmt(a), op, b: fmt(b)}, a: r.a, opts: r.opts, vysv: `${fmt(a)} ${op} ${fmt(b)} = ${fmt(v)}`};
}
