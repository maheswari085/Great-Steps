/* Great Steps – app logic (no external libraries, works offline). */
(function () {
  "use strict";

  /* ================= task model ================= */
  const DIET_ITEMS = [
    { key: "fiber",     label: "Soluble fibre (oats / beans / dal)", tip: "Start the day with oats, or add a bowl of dal, rajma or chana to lunch." },
    { key: "fruitveg",  label: "5 fruit & veg servings",             tip: "Add one fruit to breakfast and a salad to lunch and dinner — that's already 3." },
    { key: "lowsatfat", label: "Avoided fried / high saturated fat",  tip: "Swap fried snacks for roasted chana or makhana; cook with olive or mustard oil." },
    { key: "nuts",      label: "Nuts / seeds / omega-3",              tip: "Keep a small box of almonds and walnuts in your bag; add flaxseed to oats." },
    { key: "water",     label: "8 glasses of water",                  tip: "Fill a 1-litre bottle twice a day and keep it on your desk." }
  ];

  const TASKS = [
    { key: "cardio",   label: "Cardio (LDL)",     emoji: "❤️", color: "#ff006e", unit: "min", target: 30, weight: 15, link: "#physical/cardio",
      tips: ["Take a 10-minute brisk walk after each meal — that's 30 minutes.", "Lay out your walking shoes the night before.", "Walk or cycle with the kids — it also counts as kids time."] },
    { key: "strength", label: "Strength",         emoji: "🏋️", color: "#fb5607", unit: "min", target: 30, weight: 15, link: "#physical/strength",
      tips: ["Even 15 minutes of squats, push-ups and planks keeps the habit alive.", "Do it straight after cardio while you are warm.", "Follow the A / B / C rotation so you never wonder what to do."] },
    { key: "diet",     label: "LDL-friendly diet", emoji: "🥗", color: "#ffbe0b", unit: "of 5", target: 5, weight: 20, link: "#diet/eatmore", tips: [] },
    { key: "yoga",     label: "Yoga",              emoji: "🧘", color: "#8338ec", unit: "min", target: 20, weight: 10, link: "#mind/yoga",
      tips: ["Roll out the mat right after waking up — 20 minutes before the phone.", "Short on time? 5 Sun Salutations + 5 minutes of breathing.", "Do kids' yoga together in the evening."] },
    { key: "hobby",    label: "Hobby (hike/cook)", emoji: "🥾", color: "#3a86ff", unit: "min", target: 30, weight: 10, link: "#mind/cooking",
      tips: ["Cook dinner as your hobby — try one new healthy recipe.", "Plan this weekend's hike now and put it in your calendar.", "Cook with your kids: hobby + kids time together."] },
    { key: "kids",     label: "Kids time",         emoji: "👨‍👩‍👧", color: "#06d6a0", unit: "h", target: 3, weight: 15, link: "#family/kidsplan",
      tips: ["Block 5:30–8:30 PM as phone-free family time.", "Use the 4 blocks: Play, Learn, Create, Talk (45 min each).", "Combine: walk, cook or do yoga with them."] },
    { key: "study",    label: "Study (career)",    emoji: "📚", color: "#118ab2", unit: "h", target: 3, weight: 15, link: "#career/studyplan",
      tips: ["Split into a 45-minute lunch session and a 2-hour evening session.", "Use Pomodoro: 25 minutes focus, 5 minutes break.", "Phone in another room; decide tomorrow's topic before you stop."] }
  ];

  /* ================= storage ================= */
  const LS_ENTRIES = "gs_entries", LS_TARGETS = "gs_targets", LS_WEEKLY = "gs_weekly_shown";
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let entries = load(LS_ENTRIES, {});
  function targets() {
    const saved = load(LS_TARGETS, {});
    return TASKS.map(t => ({ ...t, target: +(saved[t.key]?.target ?? t.target), weight: +(saved[t.key]?.weight ?? t.weight) }));
  }

  /* ================= helpers ================= */
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const monday = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const wd = (x.getDay() + 6) % 7; return addDays(x, -wd); };
  const fmt = d => d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  const color = p => p >= 85 ? "#06d6a0" : p >= 60 ? "#ffbe0b" : p >= 35 ? "#fb5607" : "#ff006e";
  function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600); }

  /* ================= scoring ================= */
  function actual(e, key) {
    if (key === "diet") return DIET_ITEMS.filter(d => e[d.key]).length;
    return +e[key] || 0;
  }
  function score(e) {
    const ts = targets();
    let sum = 0, wsum = 0;
    const parts = ts.map(t => {
      const a = actual(e, t.key);
      const frac = t.target > 0 ? Math.min(a / t.target, 1) : 1;
      sum += frac * t.weight; wsum += t.weight;
      return { ...t, actual: a, pct: Math.round(frac * 100) };
    });
    return { total: wsum ? Math.round(sum / wsum * 100) : 0, parts };
  }
  function verdict(p) {
    if (p >= 90) return "🏆 Outstanding day — you are on fire!";
    if (p >= 75) return "🌟 Great day — just a little more!";
    if (p >= 50) return "💪 Good effort — let's close the gaps.";
    if (p >= 25) return "🌱 A start — tomorrow, pick 2 things to fix.";
    return "🤗 Tough day. Every great journey restarts with one step.";
  }
  function gapAdvice(part, e) {
    if (part.key === "diet") {
      const missed = DIET_ITEMS.filter(d => !e[d.key]);
      return { did: `${part.actual} of 5 diet checks`, tips: missed.map(d => `<b>${esc(d.label)}:</b> ${esc(d.tip)}`) };
    }
    const left = +(part.target - part.actual).toFixed(2);
    const fmtU = v => part.unit === "h" ? `${v} h` : `${v} min`;
    return { did: `${fmtU(part.actual)} of ${fmtU(part.target)} — ${fmtU(left)} short`, tips: part.tips.map(esc) };
  }

  /* ================= navigation & drop-downs ================= */
  const CATS = window.GS_CATEGORIES;
  function buildNav() {
    const nav = $("mainNav");
    nav.innerHTML = CATS.map(c => `
      <div class="dd" style="--c:${c.color}">
        <button type="button" aria-haspopup="true" aria-expanded="false">${c.emoji} ${esc(c.name)} ▾</button>
        <div class="dd-menu" role="menu">
          <div class="dd-head">${esc(c.tagline)}</div>
          ${c.items.map(i => `<a role="menuitem" href="#${c.id}/${i.id}">${i.emoji} ${esc(i.title)}</a>`).join("")}
        </div>
      </div>`).join("");
    nav.querySelectorAll(".dd > button").forEach(b => b.addEventListener("click", ev => {
      ev.stopPropagation();
      const dd = b.parentElement, open = !dd.classList.contains("open");
      closeMenus(); dd.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
    }));
    document.addEventListener("click", closeMenus);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenus(); });
    $("menuToggle").addEventListener("click", ev => {
      ev.stopPropagation(); const open = nav.classList.toggle("open"); $("menuToggle").setAttribute("aria-expanded", open);
    });
  }
  function closeMenus() { document.querySelectorAll(".dd.open").forEach(d => { d.classList.remove("open"); d.querySelector("button").setAttribute("aria-expanded", "false"); }); }

  function showView(id) {
    document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== "view-" + id);
    window.scrollTo({ top: 0 });
  }
  function route() {
    closeMenus(); $("mainNav").classList.remove("open");
    const h = decodeURIComponent(location.hash.slice(1)) || "home";
    const [catId, itemId] = h.split("/");
    const cat = CATS.find(c => c.id === catId);
    if (!cat) { renderHome(); return showView("home"); }
    const item = cat.items.find(i => i.id === itemId) || cat.items[0];
    if (item.app) {
      showView(item.app);
      if (item.app === "checkin") renderCheckin();
      if (item.app === "progress") renderProgress();
      if (item.app === "weekly") renderWeekly();
      if (item.app === "settings") renderSettings();
      return;
    }
    $("contentBanner").style.cssText = `--c1:${cat.color};--c2:#3a1c71`;
    $("contentBanner").innerHTML = `<span class="pb-emoji">${item.emoji}</span><div><h1>${esc(item.title)}</h1><p>${cat.emoji} ${esc(cat.name)} — ${esc(cat.tagline)}</p></div>`;
    $("contentSubnav").style.setProperty("--c", cat.color);
    $("contentSubnav").innerHTML = cat.items.map(i => `<a href="#${cat.id}/${i.id}" class="${i === item ? "active" : ""}">${i.emoji} ${esc(i.title)}</a>`).join("");
    $("contentBody").innerHTML = item.html;
    showView("content");
  }

  /* ================= home ================= */
  function renderHome() {
    const ts = targets();
    $("goalGrid").innerHTML = ts.map(t => `
      <a class="goal" href="${t.link}" style="background:linear-gradient(135deg, ${t.color}, ${t.color}cc)">
        <div class="g-emoji">${t.emoji}</div><div class="g-title">${esc(t.label)}</div>
        <div class="g-target">Target: ${t.target} ${t.unit}</div></a>`).join("");
    $("catGrid").innerHTML = CATS.map(c => `
      <div class="cat-card">
        <div class="cat-top" style="background:linear-gradient(120deg, ${c.color}, ${c.color}bb)">
          <span class="big-emoji">${c.emoji}</span><div><h3>${esc(c.name)}</h3><p>${esc(c.tagline)}</p></div></div>
        <ul>${c.items.map(i => `<li><a href="#${c.id}/${i.id}">${i.emoji} ${esc(i.title)}</a></li>`).join("")}</ul>
      </div>`).join("");
    const today = iso(new Date()), e = entries[today];
    if (e) {
      const s = score(e);
      $("todayStrip").innerHTML = `<div class="today-card"><div class="ring mini-ring" style="--p:${s.total};--col:${color(s.total)}" data-label="${s.total}%"></div>
        <div><b>Today: ${s.total}% complete.</b> ${verdict(s.total)}<br><a href="#tracker/checkin">Update today's check-in →</a></div></div>`;
    } else {
      $("todayStrip").innerHTML = `<div class="today-card"><span style="font-size:2.4rem">👣</span><div><b>You haven't checked in today.</b> It takes one minute.<br><a href="#tracker/checkin">Fill today's check-in →</a></div></div>`;
    }
  }
  function buildExplorer() {
    const cs = $("exCat"), is = $("exItem");
    cs.innerHTML = CATS.map(c => `<option value="${c.id}">${c.emoji} ${esc(c.name)}</option>`).join("");
    const fill = () => { const c = CATS.find(x => x.id === cs.value); is.innerHTML = c.items.map(i => `<option value="${i.id}">${i.emoji} ${esc(i.title)}</option>`).join(""); };
    cs.addEventListener("change", fill); fill();
    $("exGo").addEventListener("click", () => { location.hash = `${cs.value}/${is.value}`; });
  }

  /* ================= check-in ================= */
  const F = ["cardio", "cardioType", "strength", "strengthFocus", "yoga", "hobbyType", "hobby", "mood", "kids", "study", "studyTopic", "notes"];
  function fillForm(date) {
    const e = entries[date] || {};
    F.forEach(k => $("f_" + k).value = e[k] ?? "");
    DIET_ITEMS.forEach(d => $("f_" + d.key).checked = !!e[d.key]);
    $("existingHint").textContent = entries[date] ? "✏️ You already saved this day — saving again will update it." : "";
  }
  function renderCheckin() {
    if (!$("f_date").value) $("f_date").value = iso(new Date());
    fillForm($("f_date").value);
    const d = $("f_date").value;
    if (entries[d]) showResult(d); else $("result").hidden = true;
  }
  function readForm() {
    const e = {};
    F.forEach(k => { const v = $("f_" + k).value.trim(); e[k] = (["cardio", "strength", "yoga", "hobby", "kids", "study", "mood"].includes(k)) ? (v === "" ? 0 : Math.max(0, +v)) : v; });
    DIET_ITEMS.forEach(d => e[d.key] = $("f_" + d.key).checked);
    return e;
  }
  function showResult(date) {
    const e = entries[date], s = score(e);
    const gaps = s.parts.filter(p => p.pct < 100).sort((a, b) => (a.pct - b.pct) || (b.weight - a.weight));
    const wins = s.parts.filter(p => p.pct >= 100);
    const plan = gaps.slice(0, 3).map(g => g.key === "diet"
      ? `${g.emoji} ${esc((DIET_ITEMS.find(d => !e[d.key]) || {}).tip || "")}`
      : `${g.emoji} ${esc(g.tips[0])}`);
    $("result").innerHTML = `
      <div class="card result-top">
        <div class="ring" style="--p:${s.total};--col:${color(s.total)}" data-label="${s.total}%"></div>
        <div style="flex:1;min-width:240px">
          <div class="hint">${fmt(parseISO(date))}</div>
          <div class="verdict">${verdict(s.total)}</div>
          <p>You completed <b>${s.total}%</b> of today's plan. ${wins.length} of ${s.parts.length} goals fully done.</p>
        </div>
      </div>
      <div class="card"><h3>📊 Task by task</h3><div class="task-bars">
        ${s.parts.map(p => `<div class="task-bar"><span>${p.emoji} ${esc(p.label)}</span>
          <div class="track"><div class="fill" style="width:${p.pct}%;background:${p.color}"></div></div><span class="pct">${p.pct}%</span></div>`).join("")}
      </div></div>
      <div class="grid-2">
        <div class="card"><h3>🔍 Where you lacked today</h3>
          ${gaps.length ? gaps.map(g => { const a = gapAdvice(g, e); return `<div class="gap-item" style="border-left-color:${g.color}">
            <h4>${g.emoji} ${esc(g.label)} — ${g.pct}%</h4><div class="hint">${esc(a.did)}</div>
            <ul>${a.tips.map(t => `<li>${t}</li>`).join("")}</ul><a href="${g.link}">Read more →</a></div>`; }).join("")
            : `<div class="gap-item win"><h4>🎉 Nothing! Every goal completed.</h4></div>`}
        </div>
        <div class="card"><h3>🚀 How to improve tomorrow</h3>
          ${plan.length ? `<ol class="big-list">${plan.map(p => `<li>${p}</li>`).join("")}</ol>` : "<p>Keep the same routine — it works!</p>"}
          ${wins.length ? `<div class="gap-item win"><h4>✅ Done well today</h4>${wins.map(w => `${w.emoji} ${esc(w.label)}`).join(" · ")}</div>` : ""}
        </div>
      </div>`;
    $("result").hidden = false;
  }
  function bindCheckin() {
    $("f_date").addEventListener("change", () => { fillForm($("f_date").value); if (entries[$("f_date").value]) showResult($("f_date").value); else $("result").hidden = true; });
    $("checkinForm").addEventListener("submit", ev => {
      ev.preventDefault();
      const date = $("f_date").value;
      if (!date) return toast("Please pick a date");
      entries[date] = readForm(); save(LS_ENTRIES, entries);
      $("existingHint").textContent = "✏️ Saved.";
      showResult(date); toast("Saved! Score: " + score(entries[date]).total + "%");
      $("result").scrollIntoView({ behavior: "smooth" });
    });
    $("btnClearForm").addEventListener("click", () => { F.forEach(k => $("f_" + k).value = ""); DIET_ITEMS.forEach(d => $("f_" + d.key).checked = false); });
  }

  /* ================= progress ================= */
  function renderProgress() {
    const days = [...Array(14)].map((_, i) => iso(addDays(new Date(), i - 13)));
    const logged = Object.keys(entries).sort();
    const scores = logged.map(d => score(entries[d]).total);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    let streak = 0; for (let d = new Date(); entries[iso(d)]; d = addDays(d, -1)) streak++;
    const best = scores.length ? Math.max(...scores) : 0;
    $("progressStats").innerHTML = [
      ["Days logged", logged.length, "#8338ec"], ["Average score", avg + "%", "#ff006e"],
      ["Best day", best + "%", "#06d6a0"], ["Current streak", streak + " 🔥", "#fb5607"]
    ].map(([l, n, c]) => `<div class="stat" style="background:linear-gradient(135deg, ${c}, ${c}bb)"><div class="n">${n}</div>${l}</div>`).join("");
    $("progressChart").innerHTML = days.map(d => {
      const e = entries[d], p = e ? score(e).total : 0;
      return `<div class="col" title="${d}: ${e ? p + "%" : "no entry"}"><span class="v">${e ? p + "%" : "–"}</span>
        <div class="bar" style="height:${Math.max(p, 1) * 1.8}px;background:${e ? color(p) : "#eee"}"></div><span class="d">${parseISO(d).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span></div>`;
    }).join("");
    const ts = targets();
    const rows = logged.slice().reverse();
    $("historyTable").innerHTML = rows.length ? `<tr><th>Date</th><th>Score</th>${ts.map(t => `<th>${t.emoji}</th>`).join("")}<th>Notes</th><th></th></tr>` +
      rows.map(d => { const s = score(entries[d]); return `<tr><td>${fmt(parseISO(d))}</td><td style="color:${color(s.total)};font-weight:900">${s.total}%</td>
        ${s.parts.map(p => `<td title="${esc(p.label)}">${p.pct}%</td>`).join("")}<td>${esc(entries[d].notes)}</td>
        <td><a href="#tracker/checkin" data-date="${d}" class="edit-day">Edit</a></td></tr>`; }).join("")
      : `<tr><td class="empty">No entries yet — <a href="#tracker/checkin">fill your first check-in</a>.</td></tr>`;
    document.querySelectorAll(".edit-day").forEach(a => a.addEventListener("click", () => { $("f_date").value = a.dataset.date; }));
  }

  /* ================= weekly report ================= */
  let weekStart = monday(new Date());
  function weekStats(start) {
    const days = [...Array(7)].map((_, i) => iso(addDays(start, i)));
    const ts = targets();
    const logged = days.filter(d => entries[d]);
    const dayScores = days.map(d => entries[d] ? score(entries[d]).total : null);
    const perTask = ts.map(t => {
      const total = days.reduce((a, d) => a + (entries[d] ? actual(entries[d], t.key) : 0), 0);
      const pcts = days.map(d => entries[d] ? score(entries[d]).parts.find(p => p.key === t.key).pct : 0);
      return { ...t, total: +total.toFixed(2), weekPct: Math.round(pcts.reduce((a, b) => a + b, 0) / 7), daysHit: pcts.filter(p => p >= 100).length };
    });
    const loggedScores = dayScores.filter(x => x != null);
    return {
      days, logged, dayScores, perTask,
      avgLogged: loggedScores.length ? Math.round(loggedScores.reduce((a, b) => a + b, 0) / loggedScores.length) : 0,
      weekPct: Math.round(dayScores.reduce((a, b) => a + (b || 0), 0) / 7)
    };
  }
  function renderWeekly() {
    const end = addDays(weekStart, 6), st = weekStats(weekStart);
    $("wkLabel").textContent = `${fmt(weekStart)} – ${fmt(end)}`;
    $("wkNext").disabled = addDays(weekStart, 7) > new Date();
    if (!st.logged.length) { $("weeklyBody").innerHTML = `<div class="card empty">No check-ins for this week yet. <a href="#tracker/checkin">Fill one now →</a></div>`; return; }
    const sorted = st.perTask.slice().sort((a, b) => a.weekPct - b.weekPct);
    const weak = sorted.filter(t => t.weekPct < 100).slice(0, 3), strong = sorted.slice().reverse().filter(t => t.weekPct >= 70).slice(0, 3);
    const bestI = st.dayScores.reduce((bi, v, i) => v != null && (bi < 0 || v > st.dayScores[bi]) ? i : bi, -1);
    const u = t => t.unit === "of 5" ? "checks" : t.unit;
    $("weeklyBody").innerHTML = `
      <div class="stats-row">
        <div class="stat" style="background:linear-gradient(135deg,#8338ec,#3a86ff)"><div class="n">${st.weekPct}%</div>Week completion (missed days = 0%)</div>
        <div class="stat" style="background:linear-gradient(135deg,#ff006e,#fb5607)"><div class="n">${st.avgLogged}%</div>Average on days you logged</div>
        <div class="stat" style="background:linear-gradient(135deg,#06d6a0,#118ab2)"><div class="n">${st.logged.length}/7</div>Days checked in</div>
        <div class="stat" style="background:linear-gradient(135deg,#ffbe0b,#fb5607)"><div class="n">${bestI >= 0 ? st.dayScores[bestI] + "%" : "–"}</div>Best day: ${bestI >= 0 ? fmt(parseISO(st.days[bestI])) : "–"}</div>
      </div>
      <div class="card"><h3>📅 Day by day</h3><div class="bar-chart">${st.days.map((d, i) => { const p = st.dayScores[i];
        return `<div class="col"><span class="v">${p != null ? p + "%" : "–"}</span><div class="bar" style="height:${Math.max(p || 0, 1) * 1.8}px;background:${p != null ? color(p) : "#eee"}"></div><span class="d">${parseISO(d).toLocaleDateString(undefined, { weekday: "short" })}</span></div>`; }).join("")}</div></div>
      <div class="card"><h3>🎯 Goals this week</h3><div class="table-scroll"><table class="tbl"><tr><th>Goal</th><th>Done this week</th><th>Weekly target</th><th>Days target hit</th><th>Score</th></tr>
        ${st.perTask.map(t => `<tr><td>${t.emoji} ${esc(t.label)}</td><td>${t.total} ${u(t)}</td><td>${+(t.target * 7).toFixed(2)} ${u(t)}</td><td>${t.daysHit}/7</td>
          <td><b style="color:${color(t.weekPct)}">${t.weekPct}%</b></td></tr>`).join("")}</table></div></div>
      <div class="grid-2">
        <div class="card"><h3>🔍 Where you lacked this week</h3>${weak.length ? weak.map(t => `<div class="gap-item" style="border-left-color:${t.color}">
          <h4>${t.emoji} ${esc(t.label)} — ${t.weekPct}%</h4><div class="hint">Hit the target on ${t.daysHit} of 7 days.</div>
          <ul>${(t.key === "diet" ? DIET_ITEMS.map(d => `<b>${esc(d.label)}:</b> ${esc(d.tip)}`).slice(0, 3) : t.tips.map(esc)).map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")
          : `<div class="gap-item win"><h4>🎉 A perfect week!</h4></div>`}</div>
        <div class="card"><h3>🌟 Strengths &amp; next week's focus</h3>
          ${strong.length ? `<div class="gap-item win"><h4>Doing well</h4>${strong.map(t => `${t.emoji} ${esc(t.label)} (${t.weekPct}%)`).join("<br>")}</div>` : ""}
          <ol class="big-list">${weak.slice(0, 3).map(t => `<li>${t.emoji} Focus on <b>${esc(t.label)}</b>: ${t.key === "diet" ? "tick all 5 diet checks on at least 5 days" : `reach ${t.target} ${t.unit} on at least 5 days`}.</li>`).join("")}
            <li>📝 Check in every evening — aim for 7/7 days.</li></ol></div>
      </div>`;
  }
  function bindWeekly() {
    $("wkPrev").addEventListener("click", () => { weekStart = addDays(weekStart, -7); renderWeekly(); });
    $("wkNext").addEventListener("click", () => { weekStart = addDays(weekStart, 7); renderWeekly(); });
    $("wkPrint").addEventListener("click", () => window.print());
  }
  /* Sunday 5 PM: open this week's report once and send a notification. */
  function sundayCheck() {
    const now = new Date(), key = iso(monday(now));
    if (now.getDay() === 0 && now.getHours() >= 17 && load(LS_WEEKLY, "") !== key) {
      save(LS_WEEKLY, key); weekStart = monday(now);
      if ("Notification" in window && Notification.permission === "granted") {
        const st = weekStats(weekStart);
        new Notification("Great Steps – weekly report", { body: `This week: ${st.weekPct}% complete, ${st.logged.length}/7 days logged.`, icon: "images/logo.svg" });
      }
      location.hash = "tracker/weekly"; toast("📊 It's Sunday 5 PM — here is your weekly report!");
    }
  }

  /* ================= settings / data ================= */
  function renderSettings() {
    const ts = targets();
    $("targetsTable").innerHTML = `<tr><th>Goal</th><th>Daily target</th><th>Unit</th><th>Weight</th></tr>` + ts.map(t => `
      <tr><td>${t.emoji} ${esc(t.label)}</td><td><input type="number" min="0.25" step="0.25" name="t_${t.key}" value="${t.target}" ${t.key === "diet" ? "readonly" : ""}></td>
      <td>${t.unit}</td><td><input type="number" min="0" max="100" name="w_${t.key}" value="${t.weight}"></td></tr>`).join("");
    const upd = () => { const s = TASKS.reduce((a, t) => a + (+$("targetsForm").elements["w_" + t.key].value || 0), 0); $("weightSum").textContent = `Total weight: ${s}${s === 100 ? " ✅" : " (should be 100)"}`; };
    $("targetsForm").oninput = upd; upd();
    $("dataInfo").textContent = `${Object.keys(entries).length} day(s) saved in this browser.`;
    $("notifyState").textContent = !("Notification" in window) ? "Not supported in this browser." : "Status: " + Notification.permission;
  }
  const CSV_HEAD = ["Date", "Cardio (min)", "Cardio Type", "Strength (min)", "Strength Focus", "Fibre (1/0)", "Fruit & Veg (1/0)", "Low Sat-Fat (1/0)",
    "Nuts/Omega-3 (1/0)", "Water 8 (1/0)", "Yoga (min)", "Hobby Type", "Hobby (min)", "Kids (hrs)", "Study (hrs)", "Study Topic", "Mood (1-5)", "Notes"];
  function csv() {
    const q = v => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const rows = Object.keys(entries).sort().map(d => { const e = entries[d];
      return [d, e.cardio, e.cardioType, e.strength, e.strengthFocus, +!!e.fiber, +!!e.fruitveg, +!!e.lowsatfat, +!!e.nuts, +!!e.water,
        e.yoga, e.hobbyType, e.hobby, e.kids, e.study, e.studyTopic, e.mood || "", (e.notes || "").replace(/\r?\n/g, " ")].map(q).join(","); });
    return "﻿" + [CSV_HEAD.join(","), ...rows].join("\r\n");
  }
  function download(name, text, type) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function bindSettings() {
    $("targetsForm").addEventListener("submit", ev => {
      ev.preventDefault(); const f = ev.target.elements, out = {};
      TASKS.forEach(t => out[t.key] = { target: Math.max(0.25, +f["t_" + t.key].value || t.target), weight: Math.max(0, +f["w_" + t.key].value || 0) });
      out.diet.target = 5; save(LS_TARGETS, out); toast("Targets saved"); renderSettings();
    });
    $("btnResetTargets").addEventListener("click", () => { localStorage.removeItem(LS_TARGETS); renderSettings(); toast("Defaults restored"); });
    $("btnCsv").addEventListener("click", () => { if (!Object.keys(entries).length) return toast("No data yet"); download("GreatSteps_Data.csv", csv(), "text/csv;charset=utf-8"); });
    $("btnBackup").addEventListener("click", () => download(`GreatSteps_Backup_${iso(new Date())}.json`, JSON.stringify({ entries, targets: load(LS_TARGETS, {}) }, null, 1), "application/json"));
    $("fileRestore").addEventListener("change", ev => {
      const file = ev.target.files[0]; if (!file) return;
      file.text().then(t => {
        const d = JSON.parse(t); if (!d || typeof d.entries !== "object") throw new Error("bad");
        entries = { ...entries, ...d.entries }; save(LS_ENTRIES, entries); if (d.targets) save(LS_TARGETS, d.targets);
        toast(`Restored ${Object.keys(d.entries).length} day(s)`); renderSettings();
      }).catch(() => toast("That file is not a Great Steps backup")); ev.target.value = "";
    });
    $("btnWipe").addEventListener("click", () => {
      if (confirm("Delete ALL saved days from this browser? This cannot be undone. (Download a backup first if unsure.)")) {
        entries = {}; save(LS_ENTRIES, entries); renderSettings(); toast("All data deleted");
      }
    });
    $("btnNotify").addEventListener("click", () => { if ("Notification" in window) Notification.requestPermission().then(renderSettings); });
  }

  /* ================= start ================= */
  buildNav(); buildExplorer(); bindCheckin(); bindWeekly(); bindSettings();
  window.addEventListener("hashchange", route);
  route(); sundayCheck(); setInterval(sundayCheck, 60 * 1000);
})();
