/* ---------- ASCII logo ---------- */
document.getElementById("nfLogo").textContent = LOGO_LINES.join("\n");
/* ---------- directory tree rendering ---------- */
const treeEl = document.getElementById("tree");
const emptyEl = document.getElementById("empty");
const fileIconSVG = `<svg class="file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>`;

function courseRow(c) {
  const href = c.link && c.link.trim() ? c.link : "#";
  const a = document.createElement("a");
  a.className = "course";
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.dataset.name = c.name.toLowerCase();
  a.innerHTML = `${fileIconSVG}<span class="course-name">${c.name}</span><span class="go">ouvrir →</span>`;
  if (!c.link || !c.link.trim()) {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      a.querySelector(".go").textContent = "lien à ajouter";
      setTimeout(() => {
        a.querySelector(".go").textContent = "ouvrir →";
      }, 1400);
    });
  }
  return a;
}

DATA.forEach((s, i) => {
  const sem = document.createElement("div");
  sem.className = "sem";
  sem.style.animationDelay = 3.1 + i * 0.12 + "s";

  const head = document.createElement("button");
  head.className = "sem-head";
  head.innerHTML = `<span class="chevron"></span><span class="sem-name">${s.sem} <span class="dim">/ ${s.label}</span></span><span class="sem-count">${s.courses.length} modules</span>`;

  const body = document.createElement("div");
  body.className = "sem-body";
  s.courses.forEach((c) => body.appendChild(courseRow(c)));

  head.addEventListener("click", () => {
    const wasOpen = sem.classList.contains("open");
    sem.classList.toggle("open");
    body.style.maxHeight = wasOpen ? null : body.scrollHeight + "px";
  });

  sem.appendChild(head);
  sem.appendChild(body);
  treeEl.appendChild(sem);

  // open S1 by default once boot finishes
  if (i === 0) {
    setTimeout(() => {
      sem.classList.add("open");
      body.style.maxHeight = body.scrollHeight + "px";
    }, 3700);
  }
});

/* ---------- command-line filter ---------- */
const search = document.getElementById("search");
const shellLog = document.getElementById("shellLog");
const allSems = () => document.querySelectorAll(".sem");

function applyFilter(term) {
  const q = (term || "").toLowerCase();
  let visibleCount = 0;
  const matchedSems = [];

  allSems().forEach((sem) => {
    const rows = sem.querySelectorAll(".course");
    let semMatches = 0;
    rows.forEach((row) => {
      const match = !q || row.dataset.name.includes(q);
      row.style.display = match ? "flex" : "none";
      const nameEl = row.querySelector(".course-name");
      nameEl.innerHTML = nameEl.textContent; // strip any previous <mark>
      if (match && q) {
        const idx = row.dataset.name.indexOf(q);
        const raw = nameEl.textContent;
        nameEl.innerHTML =
          raw.slice(0, idx) +
          "<mark>" +
          raw.slice(idx, idx + q.length) +
          "</mark>" +
          raw.slice(idx + q.length);
      }
      if (match) semMatches++;
    });
    visibleCount += semMatches;

    const body = sem.querySelector(".sem-body");
    sem.style.display = "block";
    if (q) {
      if (semMatches) {
        sem.classList.add("open");
        matchedSems.push(sem.querySelector(".sem-name").textContent.trim());
      } else {
        sem.classList.remove("open");
      }
    }
    body.style.maxHeight = sem.classList.contains("open")
      ? body.scrollHeight + "px"
      : null;
  });

  emptyEl.classList.toggle("show", !!q && visibleCount === 0);
  return { visibleCount, matchedSems };
}

function logEntry(cmd, outLines) {
  shellLog.classList.add("has-entries");
  const entry = document.createElement("div");
  entry.className = "shell-entry";
  const cmdLine = document.createElement("div");
  cmdLine.className = "cmd";
  cmdLine.innerHTML = `<span class="p">$</span>${cmd}`;
  entry.appendChild(cmdLine);
  outLines.forEach((o) => {
    const line = document.createElement("div");
    line.className = "out" + (o.cls ? " " + o.cls : "");
    line.textContent = o.text;
    entry.appendChild(line);
  });
  shellLog.appendChild(entry);
  shellLog.scrollTop = shellLog.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;

  // clear / reset
  if (/^(clear|reset)$/i.test(cmd)) {
    shellLog.innerHTML = "";
    shellLog.classList.remove("has-entries");
    applyFilter("");
    allSems().forEach((sem, i) => {
      sem.classList.toggle("open", i === 0);
      const body = sem.querySelector(".sem-body");
      body.style.maxHeight = i === 0 ? body.scrollHeight + "px" : null;
    });
    return;
  }

  // ls / ls -la -> list everything
  if (/^ls(\s+-\w+)?$/i.test(cmd)) {
    const { visibleCount } = applyFilter("");
    logEntry(cmd, [{ text: `${visibleCount} modules across S1/ S2/ S3/ S4/` }]);
    return;
  }

  // find . -name "*term*"
  let m = cmd.match(/^find\s+\.\s+-name\s+"?\*?([^"*]*)\*?"?$/i);
  // grep [-i] "term" | grep term
  if (!m) m = cmd.match(/^grep\s+(?:-i\s+)?"?([^"]+?)"?$/i);

  let term,
    echoed = cmd,
    recognized = !!m;
  if (m) {
    term = (m[1] || "").trim();
  } else {
    // plain text typed directly — still runs, just not a recognized binary
    term = cmd.replace(/["*]/g, "").trim();
  }

  const { visibleCount, matchedSems } = applyFilter(term);

  const out = [];
  if (!recognized) {
    out.push({
      text: `bash: ${cmd.split(/\s+/)[0]}: command not found — searching "${term}" instead`,
      cls: "err",
    });
  }
  if (visibleCount === 0) {
    out.push({ text: `0 results for "${term}"`, cls: "err" });
  } else {
    out.push({
      text: `${visibleCount} match${visibleCount > 1 ? "es" : ""} in ${matchedSems.join(", ")}`,
      cls: "hit",
    });
  }
  logEntry(echoed, out);
}

search.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    runCommand(search.value);
    search.value = "";
  }
});

/* ---------- boot sequence ---------- */
const bootLines = [
  { t: "[user@localhost ~]$ cd informatique-appliquee && ./init.sh", d: 0 },
  { t: "Loading national core curriculum ............", d: 300 },
  {
    t: "Mounting S1/ S2/ S3/ S4/ ..................... [ OK ]",
    d: 450,
    cls: "ok",
  },
  {
    t: "Indexing 28 modules .......................... [ OK ]",
    d: 350,
    cls: "ok",
  },
  { t: "[user@localhost ~]$ neofetch", d: 400 },
];

const bootEl = document.getElementById("boot");
let delay = 150;
bootLines.forEach((line) => {
  delay += line.d;
  setTimeout(() => {
    const span = document.createElement("div");
    if (line.cls) span.className = line.cls;
    bootEl.appendChild(span);
    typeLine(span, line.t);
  }, delay);
});

setTimeout(() => {
  document.getElementById("neofetch").classList.add("show");
}, delay + 500);

function typeLine(el, text) {
  let i = 0;
  const speed = 12;
  const iv = setInterval(() => {
    el.textContent = text.slice(0, i);
    i++;
    if (i > text.length) clearInterval(iv);
  }, speed);
}

setTimeout(() => {
  const cur = document.createElement("span");
  cur.className = "cursor";
  bootEl.appendChild(cur);
}, delay + 200);

/* ---------- clock, just for the terminal-y feel ---------- */
function tick() {
  const d = new Date();
  document.getElementById("clock").textContent = d.toLocaleString("fr-FR", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
tick();
setInterval(tick, 30000);
