const $ = (s) => document.querySelector(s);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const TEL = "+61417000515";

/* Each job: box = what the camera frames in the drawing, spot = where its label sits. Every statement about
   South Vic restates its website or posts (NOTES.md). words = what the demo listens for. */
const JOBS = {
  hot: { name: "Hot water", say: "Hot water", box: [540, 380, 220, 230], spot: [556, 412],
    hello: "Hot water trouble. Jake does same-day replacements when the unit’s available, and takes the old one away.",
    photo: ["hot-water-560", "One South Vic put on a weatherboard home."],
    ask: [["What’s it doing?", ["No hot water at all", "Runs out fast", "Leaking", "I want a newer one"]], ["What kind is it?", ["Gas", "Electric", "Solar or heat pump", "Not sure"]]],
    words: [["hot water", 5], ["cold shower", 5], ["no hot", 5], ["heater", 2], ["rinnai", 4], ["pilot", 3], ["lukewarm", 4], ["water is cold", 5], ["water's cold", 5]] },
  leak: { name: "Leaks and taps", say: "Leak or tap", box: [800, 350, 230, 250], spot: [917, 398],
    hello: "Leaks, taps, toilets and showers. Let’s get Jake the details.",
    ask: [["Where is it?", ["Shower", "Tap or sink", "Toilet", "Somewhere in a wall or ceiling"]], ["How bad is it right now?", ["Water’s pouring out", "Steady leak", "Just a drip", "No leak, something else"]]],
    words: [["leak", 3], ["drip", 3], ["tap", 2], ["toilet", 3], ["shower", 2], ["cistern", 4], ["burst", 5], ["flood", 4], ["pouring", 3], ["water everywhere", 5], ["basin", 2], ["mixer", 3]] },
  drain: { name: "Blocked drain", say: "Blocked drain", box: [400, 610, 420, 230], spot: [735, 797],
    hello: "Blocked drain. Jake puts a camera down the line first, so he fixes the cause.",
    photo: ["roots-560", "Roots in a clay pipe South Vic dug up."],
    ask: [["What’s backing up?", ["One sink or shower", "The toilet", "More than one", "A drain outside"]], ["Has it happened before?", ["First time", "It keeps coming back", "Not sure"]]],
    words: [["blocked", 4], ["block", 3], ["clog", 4], ["drain", 4], ["backing up", 5], ["gurgl", 4], ["won't go down", 5], ["slow", 2], ["sewer", 4], ["sewage", 5], ["roots", 4], ["overflow", 2]] },
  roof: { name: "Roof and gutters", say: "Roof or gutter", box: [930, 170, 460, 230], spot: [925, 262],
    hello: "Roofs too. Jake replaces rusted sheets, gutters and flashings, and repairs downpipes.",
    photo: ["roof-480", "A roof from South Vic’s own photos."],
    ask: [["What have you noticed?", ["Water coming inside", "Rusted sheets", "Gutter or downpipe", "Not sure"]], ["How high is the roof?", ["Single storey", "Two storeys", "A shed"]]],
    words: [["roof", 6], ["gutter", 6], ["downpipe", 6], ["flashing", 5], ["ceiling", 4], ["rain", 3], ["rust", 2]] },
  gas: { name: "Gas and cooktops", say: "Gas", box: [1100, 380, 240, 250], spot: [1180, 378],
    hello: "Gas lines, extra gas points and new cooktops. If you can smell gas right now, tell me first.",
    photo: ["burners-480", "A cooktop burning blue, the way it should."],
    ask: [["What do you need?", ["I can smell gas", "Connect a cooktop or cooker", "Add a gas point", "Upgrade an old line"]], ["Is there gas at the house already?", ["Natural gas", "Bottles", "No", "Not sure"]]],
    words: [["gas", 4], ["cooktop", 5], ["stove", 4], ["cooker", 4], ["burner", 4], ["hob", 3]] },
  app: { name: "Appliances", say: "Appliance to connect", box: [650, 360, 170, 245], spot: [727, 488],
    hello: "You bought it, Jake connects it: dishwashers, washing machines, dryers and cooktops.",
    ask: [["What needs connecting?", ["Washing machine", "Dishwasher", "Dryer", "Something else"]], ["Is there a tap and a drain there already?", ["Yes", "No", "Not sure"]]],
    words: [["dishwasher", 6], ["washing machine", 6], ["washer", 4], ["dryer", 5], ["appliance", 5], ["fridge", 4], ["install", 1], ["connect", 2]] },
  line: { name: "Water pipes", say: "Water pipes or pressure", box: [350, 560, 330, 170], spot: [405, 735],
    hello: "Old, corroded pipes can lower your pressure and can leak. Jake replaces them, adds extra points and fits whole house filters.",
    ask: [["What’s going on?", ["Low pressure", "Old pipes", "I want a water filter", "Add a tap or point"]], ["Is it the whole house?", ["Whole house", "One room", "Outside", "Not sure"]]],
    words: [["pressure", 6], ["filter", 5], ["pipe", 2], ["meter", 3], ["brown water", 6], ["rusty water", 6], ["trickle", 4]] },
  farm: { name: "Tanks and septic", say: "Tank, pump or septic", box: [1370, 420, 340, 430], spot: [1452, 688],
    hello: "Tanks, pumps, irrigation and septic. The people who run South Vic grew up in farming regions.",
    ask: [["Which one?", ["Rain tank", "Pump", "Septic", "Irrigation or stock water"]], ["What’s it doing?", ["Stopped working", "Smell or overflow", "Needs a check or a pump out", "I want a new one"]]],
    words: [["septic", 8], ["tank", 4], ["pump", 5], ["farm", 5], ["irrigation", 6], ["trough", 6], ["stock", 3], ["paddock", 5], ["bore", 4]] },
  rent: { name: "Rental or workplace", say: "Rental or workplace", box: [470, 130, 1050, 760],
    hello: "For agents, owners and body corporates: planned maintenance, emergency call-outs, and a detailed report when you ask for one.",
    ask: [["What do you look after?", ["One rental", "Several rentals", "Body corporate", "A workplace"]], ["What does it need?", ["An urgent repair", "A smaller repair", "Regular maintenance"]]],
    words: [["rental", 5], ["tenant", 6], ["landlord", 5], ["body corporate", 7], ["property manager", 7], ["real estate", 6], ["office", 3], ["shop", 3]] },
  other: { name: "Something else", say: "Something else", box: [470, 130, 1050, 760],
    hello: "I’ll pass that to Jake in your words.",
    ask: [["Is it inside or outside?", ["Inside", "Outside", "Not sure"]]], words: [] },
};
const WHEN = ["When do you need Jake?", ["Right now", "Today if possible", "This week", "Just a price"]];
/* short labels for the text Jake gets */
const SHORT = {"What’s it doing?": "Problem", "What kind is it?": "Type", "Where is it?": "Where in the house", "How bad is it right now?": "How bad", "What’s backing up?": "Backing up", "Has it happened before?": "Before", "What have you noticed?": "Noticed", "How high is the roof?": "Roof", "What do you need?": "Need", "Is there gas at the house already?": "Gas at the house", "What needs connecting?": "To connect", "Is there a tap and a drain there already?": "Tap and drain there", "What’s going on?": "Need", "Is it the whole house?": "Where in the house", "Which one?": "About", "What do you look after?": "Property", "What does it need?": "Need", "Is it inside or outside?": "Inside or outside"};
const HOUSE = [470, 110, 1080, 770];

/* ---------- camera ---------- */
const hero = $(".hero"), stage = $(".stage"), world = $("#world"), spots = $(".spots"), chat = $("#chat");
let job = null;
const phoneSize = () => innerWidth <= 820;

function look() {
  const W = stage.clientWidth, H = stage.clientHeight;
  if (!W) return;
  const small = phoneSize(), b = job ? JOBS[job].box : small ? [570, 110, 960, 730] : HOUSE;
  const side = job ? chat.offsetLeft + chat.offsetWidth : $(".intro").offsetLeft + $(".intro").offsetWidth;
  const a = small ? [10, job ? 66 : 6, W - 20, H - (job ? 104 : 6)] : [side + 24, job ? 110 : 84, W - side - 48, H - (job ? 150 : 84)];
  const k = Math.min(a[2] / b[2], a[3] / b[3], small ? 1.5 : 2.6);
  const x = a[0] + (a[2] - b[2] * k) / 2 - b[0] * k;
  const y = (job ? a[1] + (a[3] - b[3] * k) / 2 : a[1] + a[3] - b[3] * k) - b[1] * k;
  world.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  for (const s of spots.children) {
    const [sx, sy] = JOBS[s.dataset.job].spot, half = s.offsetWidth / 2 + 8;
    s.style.left = Math.min(W - half, Math.max(half, x + sx * k)) + "px";
    s.style.top = y + sy * k + "px";
  }
}
/* tapping the drawing itself: x, y, width, height in the drawing's own units */
const ZONES = { roof: [596, 110, 800, 245], leak: [806, 352, 222, 250], app: [645, 352, 161, 250], gas: [1028, 352, 315, 250], hot: [570, 430, 74, 140], line: [360, 600, 120, 100], farm: [1380, 360, 520, 490], drain: [-600, 655, 1600, 190] };
stage.addEventListener("click", (e) => {
  if (job || e.target.closest(".spot")) return;
  const m = new DOMMatrix(getComputedStyle(world).transform), r = stage.getBoundingClientRect(), x = (e.clientX - r.x - m.e) / m.a, y = (e.clientY - r.y - m.f) / m.a;
  const hit = Object.entries(ZONES).find(([, z]) => x >= z[0] && x <= z[0] + z[2] && y >= z[1] && y <= z[1] + z[3]);
  if (hit) start(hit[0]);
});
function frame(now) { stage.classList.toggle("still", !!now); look(); if (now) { world.getBoundingClientRect(); requestAnimationFrame(() => stage.classList.remove("still")); } }

for (const [id, j] of Object.entries(JOBS)) {
  if (j.spot) { const s = make("button", "spot", j.name); s.type = "button"; s.dataset.job = id; spots.append(s); }
  if (id !== "other") { const p = make("button", "", j.name); p.type = "button"; p.dataset.job = id; $(".picks").append(p); }
}

/* ---------- assistant (a scripted demo, nothing leaves the page) ---------- */
const log = $("#log"), opts = $("#opts"), line = $("#line");
let step = 0, got = {}, run = 0, last = null;
const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms));
const down = () => { log.scrollTop = log.scrollHeight; };
function bubble(text, who) { const m = make("p", "m " + who, text); log.append(m); down(); return m; }

function guess(text) {
  const t = text.toLowerCase().replace(/’/g, "'");
  let best = null, top = 0;
  for (const [id, j] of Object.entries(JOBS)) {
    const s = j.words.reduce((n, [w, p]) => n + (new RegExp("\\b" + w).test(t) ? p : 0), 0);
    if (s > top) { top = s; best = id; }
  }
  return best;
}
const gasSmell = (t) => /(smell|stink|leak|hiss|whiff)/i.test(t) && /\bgas\b/i.test(t) && !/(no|not|don.t|can.t) (smell|gas)/i.test(t);
const bursting = (t) => /(burst|flood|pouring|gushing|water everywhere)/i.test(t);

async function start(id, words) {
  const me = ++run;
  job = id; step = 0; got = { job: id, words: words || "", answers: [] };
  log.replaceChildren(); opts.replaceChildren(); line.value = "";
  $("#reply").hidden = false;
  hero.className = "hero picked f-" + id;
  chat.hidden = false;
  frame();
  if (scrollY > 4 || phoneSize()) scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
  $("#back").focus({ preventScroll: true });
  if (words) bubble(words, "me");
  if (words && gasSmell(words)) return gasAlert();
  await wait(500); if (me !== run) return;
  bubble(JOBS[id].hello, "them");
  const p = JOBS[id].photo;
  if (p) { const s = make("div", "shot"), i = make("img"); i.src = `img/${p[0]}.webp`; i.alt = ""; s.append(i, make("span", "", p[1])); log.append(s); down(); }
  if (words && bursting(words)) tapOff();
  await wait(600); if (me !== run) return;
  next();
}
function steps() { return [...JOBS[job].ask, WHEN]; }
function next() {
  opts.replaceChildren();
  const all = steps();
  if (step < all.length) {
    bubble(all[step][0], "them");
    for (const o of all[step][1]) { const b = make("button", "", o); b.type = "button"; b.onclick = () => answer(o); opts.append(b); }
  } else if (step === all.length) bubble("Last one. Which suburb or town are you in?", "them");
  else finish();
  down();
}
function tapOff() { bubble("Quick, before anything else: turn off the tap at your water meter, clockwise. It’s usually near the front fence. Then call Jake on 0417 000 515.", "them"); }
function gasAlert() {
  ++run; opts.replaceChildren(); $("#reply").hidden = true;
  const m = bubble("Stop here and get everyone outside. Don’t touch light switches or anything that could spark. Once you’re well away, call your gas distributor’s emergency number, which is on your gas bill. If anyone’s in danger, call 000.", "alert");
  m.append(make("br")); const a = make("a", "", "Call 000"); a.href = "tel:000"; m.append(a);
  bubble("When it’s safe, Jake can find and fix the fault: 0417 000 515.", "them");
}
async function answer(text) {
  text = text.trim(); if (!text) return;
  const me = ++run, all = steps();
  line.value = ""; opts.replaceChildren(); bubble(text, "me");
  if (gasSmell(text)) return gasAlert();
  await wait(450); if (me !== run) return;
  const typed = step >= all.length || !all[step][1].includes(text);
  if (typed && /(how much|price|cost|quote|charge|\$)/i.test(text) && step !== all.length + 1) {
    bubble("I can’t price it, and I won’t guess. Jake will, once he knows the job. Let’s finish so he can.", "them");
    await wait(400); if (me === run) next(); return;
  }
  if (typed && /(call me|talk to|speak to|real person|human|phone number)/i.test(text)) {
    const m = bubble("No worries. Jake’s number: ", "them"), a = make("a", "", "0417 000 515"); a.href = "tel:" + TEL; m.append(a);
    await wait(400); if (me === run) next(); return;
  }
  if (typed && step < all.length && /\?\s*$/.test(text)) {
    bubble("Good question for Jake. I’ve added it to the job.", "them"); got.note = [got.note, text].filter(Boolean).join(" ");
    await wait(400); if (me === run) next(); return;
  }
  if (bursting(text)) tapOff();
  if (step < JOBS[job].ask.length) got.answers.push([all[step][0], text]);
  else if (step === JOBS[job].ask.length) got.when = text;
  else if (step === all.length) got.place = text;
  step++; next();
}
const clean = (s) => s.replace(/[.\s]+$/, "");
const low = (s) => (/^I\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
function message(g) {
  return [`Hi Jake, I have a job for you: ${JOBS[g.job].say.toLowerCase()}.`, g.words && clean(g.words) + ".", ...g.answers.map(([q, a]) => `${SHORT[q]}: ${low(clean(a))}.`), g.note, `When: ${low(clean(g.when))}.`, `I’m in ${clean(g.place)}.`].filter(Boolean).join(" ");
}
function jobCard(g, title) {
  const c = make("div", "card"), d = make("dl"); c.append(make("h3", "", title), d);
  const row = (k, v) => v && d.append(make("dt", "", k), make("dd", "", v));
  row("Job", JOBS[g.job].say); row("Said", g.words); row("Details", g.answers.map((a, k) => (k ? low(a[1]) : a[1])).join(", ")); row("Asked", g.note); row("When", g.when); row("Where", g.place);
  return c;
}
function finish() {
  last = { ...got, answers: [...got.answers] };
  $("#reply").hidden = true;
  bubble(got.when === "Right now" ? "Done. For right now, calling is fastest. Or text him this:" : "Done. Here’s your job, ready to send. Jake will have what he needs to call you back.", "them");
  const c = jobCard(last, "Your job for Jake"), go = make("div", "go"), text = message(last);
  const b = (label, href, cls) => { const a = make("a", "btn " + cls, label); a.href = href; return a; };
  const sms = b("Text it to Jake", `sms:${TEL}?&body=${encodeURIComponent(text)}`, ""), call = b("Call Jake", "tel:" + TEL, "ghost");
  sms.id = "sms"; sms.dataset.text = text;
  const mail = b("Email it", `mailto:admin@southvicplumbing.com.au?subject=${encodeURIComponent(JOBS[last.job].say)}&body=${encodeURIComponent(text)}`, "ghost");
  go.append(...(got.when === "Right now" ? [call, sms, mail] : [sms, call, mail]));
  if (got.when === "Right now") { call.className = "btn"; sms.className = "btn ghost"; }
  const peek = make("button", "peek", "See how this looks on Jake’s phone"); peek.type = "button"; peek.onclick = () => view("jake");
  c.append(go, peek); log.append(c); down();
}
function home() {
  ++run; const was = job; job = null; hero.className = "hero"; chat.hidden = true; frame();
  const b = was && document.querySelector(`${phoneSize() ? ".picks" : ".spots"} [data-job=${was}]`);
  if (b) b.focus({ preventScroll: true });
}

document.addEventListener("click", (e) => {
  const j = e.target.closest("[data-job]"); if (j) start(j.dataset.job);
  if (e.target.closest("[data-home]") && job) home();
  const v = e.target.closest("[data-view]"); if (v) view(v.dataset.view);
});
$("#back").onclick = home;
$("#ask").onsubmit = (e) => { e.preventDefault(); const t = $("#say").value.trim(); if (!t) return $("#say").focus(); $("#say").value = ""; start(gasSmell(t) ? "gas" : guess(t) || "other", t); };
$("#reply").onsubmit = (e) => { e.preventDefault(); answer(line.value); };

/* ---------- what Jake sees ---------- */
const SAMPLE = { job: "leak", words: "Shower’s leaking into the wall", answers: [["", "Shower"], ["", "Steady leak"]], when: "Today if possible", place: "Geelong West" };
const MOMENTS = [
  { name: "Someone uses the website", sub: "The whole job arrives, not just “call me”.", top: ["New job", "From your website"],
    play: () => [["when", "Just now"], ["card", last || SAMPLE], ["when", "Suggested reply, sent only if you tap it"], ["me", "Hi, Jake here. Got your job, thanks. I’ll call you when I’m off the tools."], ["when", "You already use ServiceM8 for bookings. The job can go in there too."]] },
  { name: "You miss a call", sub: "The caller gets a text before they ring the next plumber.", top: ["Sam (made up)", "Missed call, 10:42 am"],
    play: () => [["missed", "Missed call while you were on a job"], ["when", "Sent for you, seconds later"], ["me", "Sorry I missed you, Jake’s on a job. What’s happening? I’ll get it to him."], ["them", "Toilet’s backing up, 2nd time this month. Colac"], ["me", "Thanks. Is anything else backing up, like the shower?"], ["them", "Yeah the shower too"], ["card", { job: "drain", words: "", answers: [["", "Toilet and shower"], ["", "Second time this month"]], when: "Not said yet", place: "Colac" }]] },
  { name: "A quote goes quiet", sub: "One polite nudge, so you don’t have to remember.", top: ["Alex (made up)", "Quote sent on Monday"],
    play: () => [["when", "Monday"], ["me", "Hi Alex, here’s the quote for the gutters."], ["when", "Thursday, no answer yet"], ["me", "Hi Alex, any questions about the gutter quote? Happy to go through it. If you’ve gone another way, no worries."], ["them", "Sorry, been flat out! Yes please go ahead"], ["when", "You get told straight away"]] },
  { name: "The job’s done", sub: "Every customer is asked for an honest review.", top: ["Chris (made up)", "Job finished today"],
    play: () => [["when", "5:30 pm"], ["me", "Thanks for having Jake out today. All working as it should?"], ["them", "All good, hot as"], ["me", "Great. If you have a minute, an honest Google review helps other locals choose. The link would go here."], ["when", "If something’s wrong, you hear first. They still get the review link."]] },
];
const plog = $("#plog"); let show = 0;
MOMENTS.forEach((m, i) => { const b = make("button"); b.type = "button"; b.append(make("b", "", m.name), m.sub); b.onclick = () => { moment(i); if (phoneSize()) $(".phone").scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" }); }; $(".moments").append(b); });
async function moment(i) {
  const me = ++show, m = MOMENTS[i];
  [...$(".moments").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("#ptop").replaceChildren(m.top[0], make("small", "", m.top[1])); plog.replaceChildren();
  for (const [k, v] of m.play()) {
    await wait(k === "when" ? 350 : 800); if (me !== show) return;
    plog.append(k === "card" ? jobCard(v, "Job ready to call") : make("p", k === "me" || k === "them" ? "m " + k : k, v)); plog.scrollTop = plog.scrollHeight;
  }
}
function view(v) {
  const j = v === "jake";
  $("#jake").hidden = !j; $("#customer").hidden = j;
  document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === v));
  scrollTo({ top: 0, behavior: "instant" });
  if (j) { moment(0); $("#jake h1").focus({ preventScroll: true }); } else { ++show; frame(true); }
}

new IntersectionObserver(([e]) => document.body.classList.toggle("past", !e.isIntersecting && !$("#customer").hidden)).observe(hero);
new ResizeObserver(() => frame(true)).observe(hero);
document.fonts.ready.then(() => frame(true));
frame(true);
