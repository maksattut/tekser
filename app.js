/* Тексер: интерфейс. Автор идеи и прототипа: Уатбаев Максат (@MAKSIMTUBE). */
{
const T = globalThis.TEKSER, $ = id => document.getElementById(id);
const L = {
  ru: {
    h1: "Можно ли доработать смену?", lead: "Отметь, что происходит с машиной. Тексер подскажет, ехать или остановиться, что это может быть и что сказать мастеру.",
    ex: "Посмотреть на готовом примере:", car: "Какая машина", danger: "Есть что-то из этого?", signs: "Что замечаешь", sound: "Звук", when: "Когда", sign: "Другие признаки",
    own: "Своими словами", ph: "Например: стучит справа спереди, началось вчера", media: "Фото или видео", add: "Добавить фото или видео",
    mediaNote: "До 4 снимков. Из видео берутся 3 кадра, звук не анализируется. Не снимай номера машин и людей.",
    go: "Тексеру: проверить", busy: "Смотрю…", need: "Отметь хотя бы один признак, опиши проблему или добавь фото.",
    noAI: "Фото и текст разбирает ИИ, а здесь он не подключён. Отметь признаки выше: по ним ответит база.", failAI: "ИИ сейчас не ответил, поэтому показан ответ только по базе.", badFile: "Этот файл не открылся. Попробуй другое фото или видео.",
    green: "Можно ехать", yellow: "Езжай в СТО", red: "Остановись",
    greenT: "Похоже на безобидную причину. Если станет хуже или добавится другой признак, проверь ещё раз.", yellowT: "Доедь до мастера спокойно, без новых заказов. Если станет хуже, остановись.", redT: "Не бери заказы и не продолжай поездку. Нужен мастер на месте или эвакуатор.",
    causes: "Вероятные причины", none: "В базе нет похожего случая. Это не значит, что машина исправна: нужна диагностика.", high: "Больше всего похоже", mid: "Возможно", low: "Менее вероятно",
    check: "Как проверить", price: "Цена", from: "работа от", parts: "без запчастей", diag: "компьютерная диагностика от", endo: "осмотр эндоскопом от", atf: "замена масла АКПП от", rad: "замена радиатора от, чистка обычно дешевле:", noprice: "в источниках не нашли, уточни в СТО",
    say: "Скажи мастеру", copy: "Скопировать", copied: "Скопировано", see: "Что видно на снимках", src: "Источники",
    byAI: "Ответ подготовил ИИ. Он может ошибаться.", warn: "Это не диагноз. Прототип: карточки и цены не проверены автомехаником, точную причину назовёт только осмотр.",
    author: "Автор идеи и прототипа: Уатбаев Максат", foot: "Личный проект. Фото не сохраняются.", del: "Убрать снимок",
    ex1: "Camry: треск при холодном запуске", ex2: "Cobalt: гул на скорости", ex3: "Accent: трясётся, Check мигает"
  },
  kk: {
    h1: "Ауысымды аяқтауға бола ма?", lead: "Көлікте не болып жатқанын белгіле. Тексер жүруге бола ма, әлде тоқтау керек пе, себебі не болуы мүмкін және шеберге не айту керегін көрсетеді.",
    ex: "Дайын мысалдан көру:", car: "Қандай көлік", danger: "Мыналардың бірі бар ма?", signs: "Не байқадың", sound: "Дыбыс", when: "Қашан", sign: "Басқа белгілер",
    own: "Өз сөзіңмен жаз", ph: "Мысалы: алдыңғы оң жақ тарсылдайды, кеше басталды", media: "Фото немесе видео", add: "Фото немесе видео қосу",
    mediaNote: "4 суретке дейін. Видеодан 3 кадр алынады, дыбысы талданбайды. Көлік нөмірлері мен адамдарды түсірме.",
    go: "Тексеру", busy: "Қарап жатырмын…", need: "Кемінде бір белгіні таңда, мәселені жаз немесе фото қос.",
    noAI: "Фото мен мәтінді ЖИ талдайды, бірақ мұнда ол қосылмаған. Жоғарыдағы белгілерді таңда: жауапты база береді.", failAI: "ЖИ қазір жауап бермеді, сондықтан тек база бойынша жауап көрсетілді.", badFile: "Бұл файл ашылмады. Басқа фото немесе видео қосып көр.",
    green: "Жүре беруге болады", yellow: "СТО-ға бар", red: "Тоқта",
    greenT: "Қауіпсіз себепке ұқсайды. Күшейсе немесе басқа белгі қосылса, қайта тексер.", yellowT: "Жаңа тапсырыс алмай, шеберге баяу жетіп ал. Күшейсе, тоқта.", redT: "Тапсырыс алма, әрі қарай жүрме. Шебер немесе эвакуатор шақыр.",
    causes: "Ықтимал себептер", none: "Базада ұқсас жағдай жоқ. Бұл көлік сау деген сөз емес: диагностика керек.", high: "Ең ұқсайтыны", mid: "Мүмкін", low: "Ықтималдығы төмен",
    check: "Қалай тексеруге болады", price: "Бағасы", from: "жұмысы, бастапқы баға:", parts: "бөлшексіз", diag: "компьютерлік диагностика, бастапқы баға:", endo: "эндоскоппен қарау, бастапқы баға:", atf: "АКПП майын ауыстыру, бастапқы баға:", rad: "радиаторды ауыстыру (тазалау әдетте арзанырақ), бастапқы баға:", noprice: "дереккөздерден табылмады, СТО-дан сұра",
    say: "Шеберге айт", copy: "Көшіру", copied: "Көшірілді", see: "Суреттен не көрінеді", src: "Дереккөздер",
    byAI: "Жауапты ЖИ дайындады. Ол қателесуі мүмкін.", warn: "Бұл диагноз емес. Прототип: карточкалар мен бағаларды автомеханик тексермеген, нақты себебін тек қарап тексеру көрсетеді.",
    author: "Идея мен прототип авторы: Уатбаев Максат", foot: "Жеке жоба. Фотолар сақталмайды.", del: "Суретті алып тастау",
    ex1: "Camry: суық моторда сытырлайды", ex2: "Cobalt: жылдам жүргенде гуілдейді", ex3: "Accent: дірілдейді, Check жыпылықтайды"
  }
};
const EX = [["camry", ["rattle", "cold"], []], ["cobalt", ["hum", "speed"], []], ["accent", ["shake", "accel", "check"], ["blink"]]];
let S = { lang: "kk", car: "cobalt", tags: [], flags: [], note: "" }, pics = [], last = null, sample = null, busy = false;
const t = k => L[S.lang][k], esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pick = (id, on, html, kind) => `<button class="pick" data-${kind}="${id}" aria-pressed="${on}">${html}</button>`;

function draw() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("ru").setAttribute("aria-pressed", S.lang === "ru"); $("kk").setAttribute("aria-pressed", S.lang === "kk");
  $("note").placeholder = t("ph"); $("note").setAttribute("aria-label", t("own"));
  $("ex").innerHTML = EX.map((_, i) => `<button data-ex="${i}">${t("ex" + (i + 1))}</button>`).join("");
  $("cars").innerHTML = T.CARS.map(c => pick(c.id, S.car === c.id, `<b>${c.name}</b><span>${c.spec}</span>`, "car")).join("");
  $("flags").innerHTML = Object.entries(T.FLAGS).map(([k, f]) => pick(k, S.flags.includes(k), f[S.lang], "flag")).join("");
  $("tags").innerHTML = Object.entries(T.TAGS).map(([g, o]) => `<p class="sub">${t(g)}</p><div class="row">${Object.entries(o).map(([k, v]) => pick(k, S.tags.includes(k), v[S.lang], "tag")).join("")}</div>`).join("");
  drawPics();
}
function drawPics() { $("thumbs").innerHTML = pics.map((p, i) => `<button data-del="${i}" aria-label="${t("del")}"><img src="${p.url}" alt=""><i>×</i></button>`).join(""); }

function price(c) {
  if (!c.work) return t("noprice");
  return `${t(c.workNote || "from")} ${c.work.toLocaleString("ru-RU")} ₸${c.workNote === "diag" || c.workNote === "endo" ? "" : ", " + t("parts")}`;
}
function causeHTML(c) {
  return `<div class="cause"><span class="like">${t(c.like)}</span><h3>${esc(c.title)}</h3><dl>
  ${c.check ? `<div><dt>${t("check")}</dt><dd>${esc(c.check)}</dd></div>` : ""}${c.price ? `<div><dt>${t("price")}</dt><dd>${esc(c.price)}</dd></div>` : ""}</dl>
  ${c.say ? `<div class="say"><b>${t("say")}</b><br><span>${esc(c.say)}</span><br><button data-copy>${t("copy")}</button></div>` : ""}
  ${c.src ? `<small>${t("src")}: ${c.src.map(s => `<a href="${T.SRC[s].u}">${esc(T.SRC[s].t)}</a>`).join(", ")}</small>` : ""}</div>`;
}
function show(scroll) {
  if (!last) return;
  const { light, list, ai, flags } = last;
  const cards = list.map(x => ({ title: x.card[S.lang].t, like: x.like, check: x.card[S.lang].check, say: x.card[S.lang].say, price: price(x.card), src: x.card.src }));
  const causes = ai ? ai.causes : cards;
  const act = flags.map(f => T.FLAGS[f][S.lang === "kk" ? "doKk" : "doRu"]);
  $("out").innerHTML = `<div class="sig ${light}"><div class="w"><div class="lamps" aria-hidden="true"><i></i><i></i><i></i></div><div><h2>${t(light)}</h2>${(act.length ? act : [t(light + "T")]).map(a => `<p>${a}</p>`).join("")}</div></div></div>
  <div class="w">${ai && ai.see ? `<h2>${t("see")}</h2><p>${esc(ai.see)}</p>` : ""}<h2>${t("causes")}</h2>
  ${causes.length ? causes.map(causeHTML).join("") : `<p>${t("none")}</p>`}<p class="warn">${ai ? t("byAI") + " " : ""}${t("warn")}</p></div>`;
  $("out").hidden = false;
  if (scroll) $("out").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
}

/* ИИ: свой сервер (config.js) или Claude, если страница открыта как артефакт */
async function askAI(q) {
  const api = globalThis.TEKSER_CONFIG?.api;
  if (api) {
    const images = await Promise.all(pics.map(async p => ({ type: p.blob.type, data: await b64(p.blob) })));
    const r = await fetch(api, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...q, images }) });
    if (!r.ok) throw new Error("api " + r.status);
    return r.json();
  }
  const lim = await sample.limits();
  const imgs = lim.images ? pics.map(p => p.blob) : [];
  return sample.json(T.buildPrompt({ ...q, photos: imgs.length }), imgs.length ? { images: imgs } : {});
}
const b64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = no; r.readAsDataURL(b); });

async function run() {
  if (busy) return;
  const note = $("note").value.trim(), free = note || pics.length, marked = S.tags.length || S.flags.length;
  if (!free && !marked) { $("msg").textContent = t("need"); return; }
  const canAI = !!(globalThis.TEKSER_CONFIG?.api || sample);
  if (free && !canAI && !marked) { $("msg").textContent = t("noAI"); return; }
  const r = T.match(S.car, S.tags, S.flags), lang = S.lang;
  last = { ...r, ai: null, flags: [...S.flags] };
  /* при опасном признаке ответ сразу, ИИ не ждём */
  if (S.flags.length || !free || !canAI) { $("msg").textContent = free && !canAI ? t("noAI") : ""; show(true); return; }
  busy = true; $("go").disabled = true; $("msg").textContent = t("busy");
  try {
    /* без отмеченных признаков пол цвета задаёт сам ИИ, но не мягче жёлтого */
    const ai = T.cleanAI(await askAI({ car: S.car, picked: S.tags, flags: S.flags, note, lang }), r.light);
    if (!ai) throw new Error("empty");
    last.ai = ai; last.light = ai.light; $("msg").textContent = "";
  } catch (e) { $("msg").textContent = t("failAI"); }
  busy = false; $("go").disabled = false; show(true);
}

/* Снимки сжимаются в браузере: метаданные (место съёмки) при этом пропадают */
function shot(src, w, h) {
  const k = Math.min(1, 1024 / Math.max(w, h)), c = document.createElement("canvas");
  c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok({ blob: b, url: URL.createObjectURL(b) }) : no(new Error("blob")), "image/jpeg", .82));
}
const once = (e, n) => new Promise((ok, no) => { const x = setTimeout(no, 12000); e.addEventListener(n, () => { clearTimeout(x); ok(); }, { once: true }); e.addEventListener("error", no, { once: true }); });
async function addFile(f) {
  const url = URL.createObjectURL(f);
  try {
    if (f.type.startsWith("video/")) {
      const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto";
      const ready = once(v, "loadeddata"); v.src = url; v.load(); await ready;
      const d = isFinite(v.duration) ? v.duration : 1;
      for (const p of [.15, .5, .85]) { if (pics.length >= 4) break; const s = once(v, "seeked"); v.currentTime = d * p; await s; pics.push(await shot(v, v.videoWidth, v.videoHeight)); }
    } else {
      const im = new Image(); im.src = url; await im.decode(); pics.push(await shot(im, im.naturalWidth, im.naturalHeight));
    }
  } finally { URL.revokeObjectURL(url); }
}
$("file").addEventListener("change", async e => {
  const files = [...e.target.files]; e.target.value = ""; $("msg").textContent = "";
  for (const f of files) { if (pics.length >= 4) break; try { await addFile(f); } catch { $("msg").textContent = t("badFile"); } }
  drawPics();
});
$("note").addEventListener("input", e => { S.note = e.target.value; save(); });
const flip = (a, k) => a.includes(k) ? a.filter(x => x !== k) : [...a, k];
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (b.id === "go") return void run();
  if ("copy" in d) { const s = b.parentNode.querySelector("span").textContent; navigator.clipboard?.writeText(s).then(() => b.textContent = t("copied")).catch(() => {}); return; }
  if (b.id === "ru" || b.id === "kk") { S.lang = b.id; if (last) last.ai = null; }
  else if (d.car) S.car = d.car;
  else if (d.tag) S.tags = flip(S.tags, d.tag);
  else if (d.flag) S.flags = flip(S.flags, d.flag);
  else if (d.del) pics.splice(+d.del, 1);
  else if (d.ex) { if (busy) return; const x = EX[d.ex]; S.car = x[0]; S.tags = [...x[1]]; S.flags = [...x[2]]; S.note = ""; $("note").value = ""; pics = []; }
  else return;
  const sel = b.id ? "#" + b.id : Object.keys(d).map(k => `[data-${k}="${d[k]}"]`).join("");
  draw(); document.querySelector(sel)?.focus({ preventScroll: true }); save();
  if (d.ex) run(); else if (b.id === "ru" || b.id === "kk") show(false);
  else if (last) { last = null; $("out").hidden = true; }
});
function save() { try { localStorage.setItem("tekser", JSON.stringify({ lang: S.lang, car: S.car })); } catch {} hot?.snapshot?.(() => S); }
const hot = globalThis.claude?.hot;
function start(d) {
  try { const o = JSON.parse(localStorage.getItem("tekser") || "{}"); if (L[o.lang]) S.lang = o.lang; if (T.CARS.some(c => c.id === o.car)) S.car = o.car; } catch {}
  if (d && Array.isArray(d.tags)) S = { ...S, ...d };
  $("note").value = S.note || ""; draw();
}
if (hot?.ready) hot.ready(start); else start(hot?.data);
globalThis.claude?.use?.("sample").then(s => { sample = s; }).catch(() => {});
}
