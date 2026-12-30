// Small working copies of things we've built, for visitors to try.
// All names, numbers and rooms in here are made up. Nothing is sent anywhere.
const DEMOS = (() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const btns = (list, cls = "") => `<div class="d-opts ${cls}">${list.map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join("")}</div>`;

  /* Hotel: the AI concierge */
  function hotel(root) {
    root.innerHTML = `<div class="d-bar" style="--c:#12304f;--t:#fff"><b>Hotel concierge</b><span>Answers day and night</span></div><div class="d-chat" role="log" aria-live="polite" tabindex="0" aria-label="Chat"></div><div class="d-foot"></div>`;
    const log = root.querySelector(".d-chat"), foot = root.querySelector(".d-foot");
    let ar = false, busy = 0;
    const say = (html, who = "bot", rtl = false) => { log.append(el(`<div class="d-msg ${who}"${rtl ? ' dir="rtl" lang="ar"' : ""}>${html}</div>`)); log.scrollTop = log.scrollHeight; };
    const later = (fn, ms = 650) => { const id = ++busy; foot.innerHTML = '<p class="d-wait">Typing…</p>'; setTimeout(() => id === busy && fn(), calm ? 0 : ms); };
    const ask = (list, fn) => { foot.innerHTML = btns(list, ar ? "rtl" : ""); foot.onclick = e => { const b = e.target.closest("button"); if (!b) return; say(b.textContent, "me", ar); fn(b.dataset.k); }; };
    const rooms = () => {
      say(ar ? "نعم، لدينا نوعان من الغرف هذا الأسبوع. أيهما تفضل؟" : "Yes, two room types this weekend. Which one suits you?", "bot", ar);
      ask(ar ? [["k", "غرفة كينج، ضيفان"], ["t", "غرفة بسريرين، ضيفان"]] : [["k", "King room, 2 guests"], ["t", "Twin room, 2 guests"]], () => later(() => {
        say(ar ? "كم ليلة؟" : "How many nights?", "bot", ar);
        ask(ar ? [["1", "ليلة"], ["2", "ليلتان"], ["3", "ثلاث ليالٍ"]] : [["1", "1 night"], ["2", "2 nights"], ["3", "3 nights"]], () => later(() => {
          say(ar ? "تم إرسال طلبك إلى الفندق. رقم الطلب AB-2041." : "Your request is with the hotel. Reference AB-2041.", "bot", ar);
          say("<b>On the staff's phones</b>New booking request, just now", "note");
          again();
        }));
      }));
    };
    const again = () => { foot.innerHTML = btns([["r", "Start again"]]); foot.onclick = e => e.target.closest("button") && start(); };
    const start = () => {
      ar = false; log.innerHTML = "";
      say("Welcome. How can I help with your stay?");
      ask([["room", "Do you have a room this weekend?"], ["pool", "Can I bring my cat?"], ["ar", "هل لديكم غرف؟"]], k => later(() => {
        if (k === "pool") {
          say("I don't have an answer to that, so I've asked the front desk.");
          later(() => { say("<b>Front desk</b>Hello! Yes, small pets are welcome.", "staff"); again(); }, 1400);
        } else { ar = k === "ar"; rooms(); }
      }));
    };
    start();
  }

  /* Transport: a quote request */
  function quote(root) {
    const a = { who: "", seats: 45, to: "" };
    const step = n => {
      const head = `<div class="d-bar" style="--c:#c2410c;--t:#fff"><b>Request a quote</b><span>${n < 3 ? `Step ${n + 1} of 3` : "Sent"}</span></div>`;
      const body = [
        `<h4>Who is travelling?</h4>${btns([["Company staff", "Company staff"], ["School trip", "School trip"], ["Umrah group", "Umrah group"]], "stack")}`,
        `<h4>How many people?</h4><output class="d-num" id="d-seats">${a.seats}</output><input type="range" min="10" max="200" step="5" value="${a.seats}" aria-label="Number of people"><p class="d-hint" id="d-buses"></p>${btns([["next", "Continue"]], "main")}`,
        `<h4>Where to?</h4>${btns([["Makkah to Madinah", "Makkah to Madinah"], ["Jeddah Airport to Makkah", "Jeddah Airport to Makkah"], ["Around the city", "Around the city"]], "stack")}`,
        `<div class="d-ticket"><b>DM-7K2F</b><dl><dt>For</dt><dd>${a.who}</dd><dt>People</dt><dd>${a.seats}</dd><dt>Trip</dt><dd>${a.to}</dd></dl></div><p class="d-hint">The team has it on their screen already. The customer can follow it with the request number.</p>${btns([["again", "Start again"]])}`,
      ][n];
      root.innerHTML = `${head}<div class="d-body">${body}</div>`;
      if (n === 1) {
        const r = root.querySelector("input"), show = () => { a.seats = +r.value; root.querySelector("#d-seats").textContent = a.seats; const b = Math.ceil(a.seats / 49); root.querySelector("#d-buses").textContent = b === 1 ? "Fits in one coach" : `About ${b} coaches`; };
        r.oninput = show; show();
      }
      root.onclick = e => {
        const b = e.target.closest("button"); if (!b) return;
        if (n === 0) a.who = b.dataset.k;
        if (n === 2) a.to = b.dataset.k;
        step(n === 3 ? 0 : n + 1);
        root.querySelector("button")?.focus({ preventScroll: true });
      };
    };
    step(0);
  }

  /* Groups: hold for SOS, then see the leader's side */
  function sos(root) {
    const HOLD = 1500; // the real app asks for 3 seconds
    const mapSvg = alert => `<svg viewBox="0 0 280 250" class="d-map" role="img" aria-label="Map of the group${alert ? ", one pilgrim marked in red" : ""}">
      <rect width="280" height="250" fill="#e4ede8"/><path d="M-10 70 120 95 300 40M60-10 95 260M190-10 175 260M-10 190 300 165" stroke="#fff" stroke-width="16" fill="none"/>
      ${[[70, 60], [108, 120], [140, 108], [152, 140], [120, 150], [205, 90], [165, 182]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#157a55" stroke="#fff" stroke-width="2.5"/>`).join("")}
      ${alert ? '<circle cx="228" cy="190" r="12" fill="#d92626" class="d-pulse"/><circle cx="228" cy="190" r="9" fill="#d92626" stroke="#fff" stroke-width="3"/>' : ""}</svg>`;
    const pilgrim = () => {
      root.innerHTML = `<div class="d-bar" style="--c:#157a55;--t:#fff"><b>Pilgrim's phone</b><span>Your group: Al Noor, 42 people</span></div>
        <div class="d-body d-center"><button type="button" class="d-sos"><b>SOS</b><span>Hold</span></button><p class="d-hint">Lost or unwell? Press and hold to alert your group leader.</p></div>`;
      const b = root.querySelector(".d-sos"); let t;
      const down = () => { if (t) return; b.classList.add("on"); b.lastElementChild.textContent = "Keep holding"; t = setTimeout(leader, HOLD); };
      const up = () => { clearTimeout(t); t = 0; b.classList.remove("on"); b.lastElementChild.textContent = "Hold"; };
      b.onpointerdown = down; b.onpointerup = b.onpointerleave = b.onpointercancel = b.onblur = up;
      b.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); down(); } };
      b.onkeyup = up; b.oncontextmenu = e => e.preventDefault();
    };
    const leader = () => {
      root.innerHTML = `<div class="d-bar" style="--c:#b91c1c;--t:#fff"><b>Leader's phone</b><span>SOS from Hajja Amina, just now</span></div>
        <div class="d-body flush">${mapSvg(true)}<div class="d-pad"><h4>120 m from you</h4>${btns([["go", "I'm on my way"]], "main")}</div></div>`;
      const go = root.querySelector("button"); go.focus({ preventScroll: true });
      go.onclick = () => { root.querySelector(".d-pad").innerHTML = `<p class="d-ok">${icon("check")} Amina can see you're coming</p>${btns([["r", "Start again"]])}`; root.querySelector(".d-pad button").onclick = pilgrim; };
    };
    pilgrim();
  }

  /* Bus yard: the gate check */
  function gate(root) {
    const BUS = {
      214: [["Safety inspection", 1], ["Has a job order today", 1], ["Driver matches the order", 1]],
      "087": [["Safety inspection", 0, "Front left tyre not OK"], ["Has a job order today", 1], ["Driver matches the order", 1]],
    };
    let run = 0;
    const bar = s => `<div class="d-bar" style="--c:#2c3a9e;--t:#fff"><b>Gate 1</b><span>${s}</span></div>`;
    const idle = () => {
      run++;
      root.innerHTML = `${bar("Exit")}<div class="d-body"><h4>Scan a bus</h4><div class="d-scan">${Object.keys(BUS).map(n => `<button type="button" data-n="${n}">${icon("scan")}<b>Bus ${n}</b></button>`).join("")}</div><p class="d-hint">The guard only scans. The system decides if the bus can leave.</p></div>`;
      root.onclick = e => { const b = e.target.closest("[data-n]"); if (b) check(b.dataset.n); };
    };
    const check = n => {
      const id = ++run, list = BUS[n], ok = list.every(c => c[1]);
      root.innerHTML = `${bar("Exit")}<div class="d-body"><h4>Bus ${n}</h4><ul class="d-checks">${list.map(c => `<li>${c[0]}</li>`).join("")}</ul><div class="d-result" aria-live="polite"></div></div>`;
      const out = root.querySelector(".d-result");
      const again = () => btns([["again", "Scan another bus"]]);
      list.forEach((c, i) => setTimeout(() => {
        if (id !== run) return;
        const li = root.querySelectorAll(".d-checks li")[i];
        li.className = c[1] ? "yes" : "no"; li.innerHTML = `${icon(c[1] ? "check" : "cross")}<span>${c[0]}${c[2] ? `<small>${c[2]}</small>` : ""}</span>`;
      }, calm ? 0 : 450 * (i + 1)));
      setTimeout(() => {
        if (id !== run) return;
        out.innerHTML = ok ? `<p class="d-ok">Clear to leave</p>${btns([["out", "Confirm exit"]], "main")}` : `<p class="d-no">Stopped at the gate</p>${btns([["ask", "Ask for an exception"]], "main")}`;
      }, calm ? 0 : 1800);
      root.onclick = e => {
        const k = e.target.closest("[data-k]")?.dataset.k;
        if (k === "again") idle();
        if (k === "out") out.innerHTML = `<p class="d-ok">Out. The client has the driver's name and number.</p>${again()}`;
        if (k === "ask") out.innerHTML = `<p class="d-hint">Sent to the readiness team. Only they can allow it, and they have to write down why.</p>${again()}`;
      };
    };
    idle();
  }

  /* Agent: waits for approval */
  function agent(root) {
    const bar = '<div class="d-bar" style="--c:#5b3cc4;--t:#fff"><b>Agent</b><span>Waiting for you</span></div>';
    const idle = () => {
      root.innerHTML = `${bar}<div class="d-body"><h4>I drafted this ticket</h4><div class="d-ticket"><b>Checkout fails for guests</b><p>The payment step stops with an error when the customer isn't signed in. I found one similar case, already closed.</p></div><div class="d-result" aria-live="polite">${btns([["yes", "Approve"], ["no", "Reject"]], "main two")}</div></div>`;
      root.onclick = e => {
        const k = e.target.closest("[data-k]")?.dataset.k; if (!k) return;
        if (k === "r") return idle();
        root.querySelector(".d-result").innerHTML = `<p class="${k === "yes" ? "d-ok" : "d-hint"}">${k === "yes" ? "Ticket DEMO-118 created" : "Rejected. Nothing was created."}</p>${btns([["r", "Start again"]])}`;
      };
    };
    idle();
  }

  return { hotel, quote, sos, gate, agent };
})();

// Put a demo inside a phone frame. still: just a picture of it, not usable.
function mountDemo(slot, id, still = false) {
  slot.innerHTML = `<div class="phone"${still ? ' inert aria-hidden="true"' : ""}><div class="screen demo"></div></div>`;
  DEMOS[id](slot.querySelector(".screen"));
}
