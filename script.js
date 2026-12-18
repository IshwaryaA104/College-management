/* ================= DATA ================= */
const isoDay = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

const DEPARTMENTS = [
  { code: "CS", name: "Computer Science and Engineering", head: "Dr. Meera Nair", est: 1998, color: "#0e7490",
    about: "Programming, data, networks and software engineering, taught with weekly lab work and a final-year industry project." },
  { code: "EC", name: "Electronics and Communication", head: "Dr. Arjun Pillai", est: 1998, color: "#7c3aed",
    about: "Circuits, embedded systems and wireless communication, with a well-equipped electronics and IoT lab." },
  { code: "ME", name: "Mechanical Engineering", head: "Dr. Suresh Varma", est: 2001, color: "#b45309",
    about: "Design, thermal systems and manufacturing, including CAD, 3D printing and a working machine shop." },
  { code: "BA", name: "Business Administration", head: "Dr. Latha Menon", est: 2005, color: "#be123c",
    about: "Management, finance and marketing taught through case studies, live projects and local business internships." },
  { code: "PH", name: "Physics and Applied Sciences", head: "Dr. Ravi Shankar", est: 1998, color: "#15803d",
    about: "Core and applied physics with strong experimental training and a research culture for undergraduates." },
  { code: "EN", name: "English and Humanities", head: "Dr. Anita George", est: 2003, color: "#4338ca",
    about: "Literature, communication and media studies that build clear writing and critical thinking." }
];

const COURSES = [
  { code: "CS101", name: "B.Tech Computer Science", dept: "CS", level: "UG", years: 4, seats: 120, fee: 85000 },
  { code: "CS102", name: "B.Sc Data Science", dept: "CS", level: "UG", years: 3, seats: 60, fee: 62000 },
  { code: "CS201", name: "M.Tech Artificial Intelligence", dept: "CS", level: "PG", years: 2, seats: 24, fee: 98000 },
  { code: "EC101", name: "B.Tech Electronics and Communication", dept: "EC", level: "UG", years: 4, seats: 90, fee: 82000 },
  { code: "EC201", name: "M.Tech VLSI Design", dept: "EC", level: "PG", years: 2, seats: 18, fee: 95000 },
  { code: "ME101", name: "B.Tech Mechanical Engineering", dept: "ME", level: "UG", years: 4, seats: 90, fee: 80000 },
  { code: "ME201", name: "M.Tech Thermal Engineering", dept: "ME", level: "PG", years: 2, seats: 18, fee: 92000 },
  { code: "BA101", name: "BBA General", dept: "BA", level: "UG", years: 3, seats: 80, fee: 55000 },
  { code: "BA102", name: "BBA Finance and Analytics", dept: "BA", level: "UG", years: 3, seats: 40, fee: 60000 },
  { code: "BA201", name: "MBA", dept: "BA", level: "PG", years: 2, seats: 60, fee: 110000 },
  { code: "PH101", name: "B.Sc Physics", dept: "PH", level: "UG", years: 3, seats: 40, fee: 38000 },
  { code: "PH201", name: "M.Sc Applied Physics", dept: "PH", level: "PG", years: 2, seats: 20, fee: 52000 },
  { code: "EN101", name: "B.A English Literature", dept: "EN", level: "UG", years: 3, seats: 50, fee: 32000 },
  { code: "EN102", name: "B.A Media and Communication", dept: "EN", level: "UG", years: 3, seats: 40, fee: 42000 },
  { code: "EN201", name: "M.A English", dept: "EN", level: "PG", years: 2, seats: 25, fee: 36000 }
];

const FACULTY = [
  { name: "Dr. Meera Nair", role: "Professor and Head", dept: "CS", qual: "Ph.D, IIT Madras", exp: 22, area: "Machine learning", email: "meera.nair@spirehill.example" },
  { name: "Prof. Karthik Iyer", role: "Associate Professor", dept: "CS", qual: "M.Tech, NIT Calicut", exp: 12, area: "Databases and cloud", email: "karthik.iyer@spirehill.example" },
  { name: "Ms. Divya Thomas", role: "Assistant Professor", dept: "CS", qual: "M.Tech, CUSAT", exp: 6, area: "Web development", email: "divya.thomas@spirehill.example" },
  { name: "Dr. Arjun Pillai", role: "Professor and Head", dept: "EC", qual: "Ph.D, IISc Bengaluru", exp: 20, area: "Wireless communication", email: "arjun.pillai@spirehill.example" },
  { name: "Prof. Neha Joseph", role: "Assistant Professor", dept: "EC", qual: "M.Tech, NIT Trichy", exp: 8, area: "Embedded systems", email: "neha.joseph@spirehill.example" },
  { name: "Dr. Suresh Varma", role: "Professor and Head", dept: "ME", qual: "Ph.D, IIT Bombay", exp: 24, area: "Thermal systems", email: "suresh.varma@spirehill.example" },
  { name: "Mr. Rahul Menon", role: "Assistant Professor", dept: "ME", qual: "M.Tech, CUSAT", exp: 7, area: "CAD and manufacturing", email: "rahul.menon@spirehill.example" },
  { name: "Dr. Latha Menon", role: "Professor and Head", dept: "BA", qual: "Ph.D, IIM Kozhikode", exp: 19, area: "Marketing strategy", email: "latha.menon@spirehill.example" },
  { name: "Prof. Joseph Mathew", role: "Associate Professor", dept: "BA", qual: "MBA, XLRI", exp: 14, area: "Corporate finance", email: "joseph.mathew@spirehill.example" },
  { name: "Dr. Ravi Shankar", role: "Professor and Head", dept: "PH", qual: "Ph.D, IISER Pune", exp: 21, area: "Condensed matter physics", email: "ravi.shankar@spirehill.example" },
  { name: "Dr. Anita George", role: "Professor and Head", dept: "EN", qual: "Ph.D, University of Hyderabad", exp: 18, area: "Postcolonial literature", email: "anita.george@spirehill.example" },
  { name: "Ms. Sana Fathima", role: "Assistant Professor", dept: "EN", qual: "M.A, JNU", exp: 5, area: "Media studies", email: "sana.fathima@spirehill.example" }
];

const EVENTS = [
  { id: 1, title: "Inter-College Hackathon", cat: "Technical", date: isoDay(5), time: "9:00 AM", venue: "Computer Lab Block", seats: 120, taken: 86, desc: "A 24-hour build contest open to teams of up to four students." },
  { id: 2, title: "Guest Lecture: Careers in Data Science", cat: "Seminar", date: isoDay(9), time: "11:00 AM", venue: "Main Auditorium", seats: 250, taken: 140, desc: "An industry speaker shares how to start a career in data and AI." },
  { id: 3, title: "Annual Sports Day", cat: "Sports", date: isoDay(16), time: "8:30 AM", venue: "College Ground", seats: 600, taken: 310, desc: "Track, field and team events between all six departments." },
  { id: 4, title: "Spire Fest Cultural Night", cat: "Cultural", date: isoDay(24), time: "5:30 PM", venue: "Open Air Theatre", seats: 800, taken: 455, desc: "Music, dance and drama performances by students." },
  { id: 5, title: "Campus Placement Drive", cat: "Career", date: isoDay(32), time: "10:00 AM", venue: "Placement Cell", seats: 200, taken: 120, desc: "Eight companies visit to hire final-year students." },
  { id: 6, title: "Science Exhibition", cat: "Technical", date: isoDay(-6), time: "10:00 AM", venue: "Physics Block", seats: 300, taken: 300, desc: "Student models and experiments displayed for visitors." },
  { id: 7, title: "Poetry and Open Mic Evening", cat: "Cultural", date: isoDay(-13), time: "4:00 PM", venue: "Library Lawn", seats: 100, taken: 74, desc: "An evening of readings organised by the English department." },
  { id: 8, title: "Blood Donation Camp", cat: "Community", date: isoDay(-20), time: "9:30 AM", venue: "Health Centre", seats: 150, taken: 118, desc: "Run with the NSS unit and a local hospital." }
];

const NOTICES = [
  { date: isoDay(-1), text: "Semester 5 internal exam timetable is published.", isNew: true },
  { date: isoDay(-3), text: "Last date for fee payment is extended to the end of this month.", isNew: true },
  { date: isoDay(-6), text: "Library will stay open until 8:00 PM during exam weeks." },
  { date: isoDay(-9), text: "Scholarship applications for the next year are now open." }
];

const FACILITIES = [
  { big: "60,000+", title: "Central library", text: "Books, journals and a quiet digital reading room open six days a week." },
  { big: "14", title: "Laboratories", text: "Computer, electronics, physics and workshop labs with guided practice hours." },
  { big: "2", title: "Hostels", text: "Separate hostels for men and women with mess and study rooms." },
  { big: "85%", title: "Placement rate", text: "Final-year students placed through the campus placement cell last year." },
  { big: "12", title: "Student clubs", text: "Coding, robotics, drama, music, NSS, photography and more." },
  { big: "Free", title: "Campus Wi-Fi", text: "Fast internet across classrooms, library and hostels." }
];

/* Students: generated once with a fixed seed so the list is the same every time */
const FIRST = ["Asha","Rohan","Fathima","Arun","Sneha","Vishnu","Anjali","Mohammed","Priya","Kiran","Nithya","Adithya","Reshma","Sanjay","Lakshmi","Faisal","Gayathri","Abhijith","Meghna","Jithin"];
const LAST = ["Menon","Nair","Thomas","Pillai","George","Varma","Iyer","Joseph","Kurian","Das","Mathew","Krishnan"];
function seeded(seed) { let s = seed; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; }
function buildStudents() {
  const rnd = seeded(2026), out = [], counter = {}, used = new Set();
  for (let i = 0; i < 48; i++) {
    const dept = DEPARTMENTS[i % DEPARTMENTS.length].code;
    const year = 1 + Math.floor(rnd() * 4);
    const adm = 2026 - (year - 1);
    const key = dept + adm; counter[key] = (counter[key] || 0) + 1;
    let name;
    do { name = FIRST[Math.floor(rnd() * FIRST.length)] + " " + LAST[Math.floor(rnd() * LAST.length)]; } while (used.has(name));
    used.add(name);
    out.push({
      roll: `SH${String(adm).slice(2)}${dept}${String(counter[key]).padStart(3, "0")}`,
      name, dept, year, cgpa: Math.round((6.2 + rnd() * 3.5) * 10) / 10,
      email: name.toLowerCase().replace(" ", ".") + "@students.spirehill.example"
    });
  }
  return out;
}

/* ================= STORAGE ================= */
const mem = {};
const store = {
  get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return k in mem ? mem[k] : fb; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* memory only */ } }
};

/* ================= STATE & HELPERS ================= */
const state = {
  students: [...buildStudents(), ...store.get("shc_added", [])],
  registered: store.get("shc_registered", []),
  tab: "upcoming",
  sort: { key: "roll", dir: 1 },
  page: 1
};
const PAGE_SIZE = 10;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dept = code => DEPARTMENTS.find(d => d.code === code);
const initials = n => n.replace(/^(Dr|Prof|Mr|Ms)\.\s*/, "").split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
const money = n => "\u20B9" + n.toLocaleString("en-IN");
const fmtDate = iso => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const YEARS = ["", "1st year", "2nd year", "3rd year", "4th year"];
let toastTimer;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 3000); }
const deptOptions = first => `<option value="">${first}</option>` + DEPARTMENTS.map(d => `<option value="${d.code}">${esc(d.name)}</option>`).join("");

/* ================= RENDER: HERO, STATS ================= */
function renderNotices() {
  $("#notices").innerHTML = NOTICES.map(n =>
    `<li><time datetime="${n.date}">${fmtDate(n.date)}</time>${esc(n.text)}${n.isNew ? '<span class="new">New</span>' : ""}</li>`).join("");
}
function renderStats() {
  const stats = [
    [DEPARTMENTS.length, "Departments"], [COURSES.length, "Courses offered"],
    [FACULTY.length, "Faculty listed"], [state.students.length, "Students listed"],
    [EVENTS.filter(e => e.date >= isoDay(0)).length, "Upcoming events"]
  ];
  $("#stats").innerHTML = stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
}

/* ================= DEPARTMENTS ================= */
function renderDepts() {
  $("#deptGrid").innerHTML = DEPARTMENTS.map(d => `
    <button class="dept" style="--c:${d.color}" data-dept="${d.code}">
      <h3>${esc(d.name)}</h3>
      <p>${esc(d.about)}</p>
      <div class="head">Head: <b>${esc(d.head)}</b></div>
      <div class="meta">
        <div><b>${COURSES.filter(c => c.dept === d.code).length}</b><span>Courses</span></div>
        <div><b>${FACULTY.filter(f => f.dept === d.code).length}</b><span>Faculty</span></div>
        <div><b>${state.students.filter(s => s.dept === d.code).length}</b><span>Students</span></div>
        <div><b>${d.est}</b><span>Since</span></div>
      </div>
    </button>`).join("");
}
function openDept(code) {
  const d = dept(code), cs = COURSES.filter(c => c.dept === code), fs = FACULTY.filter(f => f.dept === code);
  $("#deptBody").innerHTML = `
    <div class="dlg-head"><h3 id="ddTitle">${esc(d.name)}</h3><button class="x" data-close aria-label="Close">&times;</button></div>
    <p style="margin:0;color:var(--muted)">${esc(d.about)}</p>
    <div class="mini">
      <div><b>${esc(d.head)}</b><span>Head of department</span></div>
      <div><b>${d.est}</b><span>Established</span></div>
      <div><b>${state.students.filter(s => s.dept === code).length}</b><span>Students</span></div>
    </div>
    <h4>Courses (${cs.length})</h4>
    <ul>${cs.map(c => `<li>${esc(c.name)} <span>${c.level} &bull; ${c.years} years</span></li>`).join("")}</ul>
    <h4>Faculty (${fs.length})</h4>
    <ul>${fs.map(f => `<li>${esc(f.name)} <span>${esc(f.role)}</span></li>`).join("")}</ul>
    <div class="dlg-foot">
      <button class="btn outline-dark" data-close>Close</button>
      <button class="btn solid" data-show-courses="${code}">View all courses</button>
    </div>`;
  $("#deptDlg").showModal();
}

/* ================= COURSES ================= */
function renderCourses() {
  const q = $("#cSearch").value.trim().toLowerCase(), dp = $("#cDept").value, lv = $("#cLevel").value;
  const list = COURSES.filter(c => (!dp || c.dept === dp) && (!lv || c.level === lv) && (!q || (c.name + " " + c.code).toLowerCase().includes(q)));
  $("#cCount").innerHTML = `Showing <b>${list.length}</b> of ${COURSES.length} courses`;
  $("#cBody").innerHTML = list.map(c => {
    const d = dept(c.dept);
    return `<tr>
      <td class="code">${c.code}</td><td><b>${esc(c.name)}</b></td>
      <td><span class="dot" style="--c:${d.color}"></span>${esc(d.name)}</td>
      <td><span class="badge ${c.level === "PG" ? "warn" : ""}">${c.level}</span></td>
      <td>${c.years} years</td><td class="num">${c.seats}</td><td class="num">${money(c.fee)}</td></tr>`;
  }).join("");
  $("#cEmpty").hidden = list.length > 0;
  $(".table-wrap", $("#courses")).hidden = list.length === 0;
}

/* ================= FACULTY ================= */
function renderFaculty() {
  const q = $("#fSearch").value.trim().toLowerCase(), dp = $("#fDept").value;
  const list = FACULTY.filter(f => (!dp || f.dept === dp) && (!q || (f.name + " " + f.area).toLowerCase().includes(q)));
  $("#fCount").innerHTML = `Showing <b>${list.length}</b> of ${FACULTY.length} faculty members`;
  $("#facGrid").innerHTML = list.map(f => {
    const d = dept(f.dept);
    return `<article class="fac" style="--c:${d.color}">
      <div class="fac-top"><div class="avatar" aria-hidden="true">${initials(f.name)}</div>
        <div><h3>${esc(f.name)}</h3><div class="role">${esc(f.role)}, ${esc(d.name)}</div></div></div>
      <dl>
        <div><dt>Qualification: </dt><dd>${esc(f.qual)}</dd></div>
        <div><dt>Experience: </dt><dd>${f.exp} years</dd></div>
        <div><dt>Expertise: </dt><dd>${esc(f.area)}</dd></div>
      </dl>
      <a href="mailto:${esc(f.email)}">${esc(f.email)}</a>
    </article>`;
  }).join("");
  $("#fEmpty").hidden = list.length > 0;
}

/* ================= STUDENTS ================= */
function filteredStudents() {
  const q = $("#sSearch").value.trim().toLowerCase(), dp = $("#sDept").value, yr = +$("#sYear").value;
  const { key, dir } = state.sort;
  return state.students
    .filter(s => (!dp || s.dept === dp) && (!yr || s.year === yr) && (!q || (s.name + " " + s.roll).toLowerCase().includes(q)))
    .sort((a, b) => {
      const x = a[key] ?? -1, y = b[key] ?? -1;
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir;
    });
}
function renderStudents() {
  const list = filteredStudents();
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  state.page = Math.min(state.page, pages);
  const slice = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
  $("#sCount").innerHTML = `Showing <b>${slice.length ? (state.page - 1) * PAGE_SIZE + 1 : 0}\u2013${(state.page - 1) * PAGE_SIZE + slice.length}</b> of ${list.length} students`;
  $("#sBody").innerHTML = slice.map(s => {
    const d = dept(s.dept);
    const standing = s.cgpa == null ? '<span class="badge">New admission</span>' : s.cgpa >= 8.5 ? '<span class="badge ok">Distinction</span>' : s.cgpa >= 6.5 ? '<span class="badge">Good standing</span>' : '<span class="badge warn">Needs support</span>';
    return `<tr><td class="code">${esc(s.roll)}</td><td><b>${esc(s.name)}</b><div style="font-size:13px;color:var(--muted)">${esc(s.email)}</div></td>
      <td><span class="dot" style="--c:${d.color}"></span>${esc(d.code)}</td><td>${YEARS[s.year]}</td>
      <td class="num">${s.cgpa == null ? "\u2014" : s.cgpa.toFixed(1)}</td><td>${standing}</td></tr>`;
  }).join("");
  $("#sEmpty").hidden = list.length > 0;
  $(".table-wrap", $("#students")).hidden = list.length === 0;
  $$("th[aria-sort]").forEach(th => th.removeAttribute("aria-sort"));
  const active = $(`[data-sort="${state.sort.key}"]`); if (active) active.parentElement.setAttribute("aria-sort", state.sort.dir === 1 ? "ascending" : "descending");
  // pager
  const p = $("#pager");
  if (pages <= 1) { p.innerHTML = ""; return; }
  let html = `<button data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Previous page">&lsaquo;</button>`;
  for (let i = 1; i <= pages; i++) html += `<button data-page="${i}" ${i === state.page ? 'aria-current="page"' : ""}>${i}</button>`;
  html += `<button data-page="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Next page">&rsaquo;</button>`;
  p.innerHTML = html;
}

/* Add student */
function openAddStudent() {
  $("#stuForm").reset(); clearErrors($("#stuForm"));
  $("#stuDlg").showModal();
}
function clearErrors(form) { $$("[data-err]", form).forEach(e => e.textContent = ""); $$(".invalid", form).forEach(e => e.classList.remove("invalid")); }
function showErrors(form, errs) {
  $$("[data-err]", form).forEach(e => e.textContent = errs[e.dataset.err] || "");
  $$("input,select,textarea", form).forEach(el => el.classList.toggle("invalid", !!errs[el.id]));
  const first = Object.keys(errs)[0]; if (first) $("#" + first).focus();
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
$("#stuForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#nsName").value.trim(), email = $("#nsEmail").value.trim();
  const errs = {};
  if (name.length < 3) errs.nsName = "Enter the student's full name.";
  if (!emailOk(email)) errs.nsEmail = "Enter a valid email address.";
  else if (state.students.some(s => s.email.toLowerCase() === email.toLowerCase())) errs.nsEmail = "A student with this email already exists.";
  showErrors(e.target, errs);
  if (Object.keys(errs).length) return;
  const dp = $("#nsDept").value, yr = +$("#nsYear").value, adm = 2026 - (yr - 1);
  const n = state.students.filter(s => s.dept === dp && s.roll.startsWith(`SH${String(adm).slice(2)}${dp}`)).length + 1;
  const stu = { roll: `SH${String(adm).slice(2)}${dp}${String(n).padStart(3, "0")}`, name, dept: dp, year: yr, cgpa: null, email };
  state.students.push(stu);
  store.set("shc_added", [...store.get("shc_added", []), stu]);
  $("#stuDlg").close();
  $("#sSearch").value = ""; $("#sDept").value = ""; $("#sYear").value = "";
  state.sort = { key: "roll", dir: 1 }; state.page = 1;
  renderStudents(); renderDepts(); renderStats();
  toast(`${name} added with roll number ${stu.roll}.`);
});

/* ================= EVENTS ================= */
function renderEvents() {
  const cat = $("#eCat").value, today = isoDay(0);
  let list = EVENTS.filter(e => (!cat || e.cat === cat) &&
    (state.tab === "all" || (state.tab === "upcoming" ? e.date >= today : e.date < today)));
  list.sort((a, b) => state.tab === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  $("#evList").innerHTML = list.map(e => {
    const d = new Date(e.date + "T00:00:00"), past = e.date < today, mine = state.registered.includes(e.id);
    const left = e.seats - e.taken - (mine ? 1 : 0);
    return `<article class="ev ${past ? "past" : ""}">
      <div class="date"><b>${d.getDate()}</b><span>${d.toLocaleString("en-GB", { month: "short" }).toUpperCase()}</span></div>
      <div><h3>${esc(e.title)}</h3><p>${esc(e.desc)}</p>
        <div class="info"><span class="badge">${esc(e.cat)}</span><span>${esc(e.time)}</span><span>${esc(e.venue)}</span></div></div>
      <div class="ev-side">
        ${past ? '<span class="badge">Completed</span>'
          : `<button class="btn sm reg ${mine ? "" : "solid"}" data-reg="${e.id}" aria-pressed="${mine}" ${left <= 0 && !mine ? "disabled" : ""}>${mine ? "Registered \u2713" : left <= 0 ? "Full" : "Register"}</button>
             <span class="seats">${Math.max(left, 0)} seats left</span>`}
      </div></article>`;
  }).join("");
  $("#eEmpty").hidden = list.length > 0;
  $$(".tab").forEach(t => t.setAttribute("aria-pressed", t.dataset.tab === state.tab));
}

/* ================= CAMPUS, ENQUIRY ================= */
function renderFacilities() {
  $("#facilities").innerHTML = FACILITIES.map(f => `<div class="fact"><b>${f.big}</b><h3>${f.title}</h3><p>${f.text}</p></div>`).join("");
}
$("#enqForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $("#" + id).value.trim(), errs = {};
  if (v("eqName").length < 3) errs.eqName = "Enter your full name.";
  if (!emailOk(v("eqEmail"))) errs.eqEmail = "Enter a valid email, like name@example.com.";
  if (!/^\d{10}$/.test(v("eqPhone"))) errs.eqPhone = "Enter a 10-digit phone number.";
  if (!v("eqCourse")) errs.eqCourse = "Choose a course.";
  showErrors(e.target, errs);
  if (Object.keys(errs).length) { $("#enqOk").hidden = true; return; }
  const ref = "ENQ" + Date.now().toString().slice(-6);
  store.set("shc_enquiries", [...store.get("shc_enquiries", []), { ref, name: v("eqName"), email: v("eqEmail"), phone: v("eqPhone"), course: v("eqCourse"), msg: v("eqMsg") }]);
  const c = COURSES.find(x => x.code === v("eqCourse"));
  $("#enqOk").textContent = `Thank you, ${v("eqName")}. Your enquiry about ${c.name} is received. Reference number: ${ref}.`;
  $("#enqOk").hidden = false;
  e.target.reset(); toast("Enquiry sent.");
});

/* ================= EVENTS (DOM) ================= */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.dept) return openDept(b.dataset.dept);
  if (b.dataset.close !== undefined) { b.closest("dialog").close(); return; }
  if (b.dataset.showCourses) {
    $("#deptDlg").close(); $("#cDept").value = b.dataset.showCourses; $("#cSearch").value = ""; $("#cLevel").value = "";
    renderCourses(); $("#courses").scrollIntoView(); return;
  }
  if (b.dataset.sort) {
    const k = b.dataset.sort;
    state.sort = { key: k, dir: state.sort.key === k ? -state.sort.dir : 1 }; state.page = 1; return renderStudents();
  }
  if (b.dataset.page) { state.page = +b.dataset.page; renderStudents(); return $("#students").scrollIntoView(); }
  if (b.dataset.tab) { state.tab = b.dataset.tab; return renderEvents(); }
  if (b.dataset.reg) {
    const id = +b.dataset.reg, on = state.registered.includes(id);
    state.registered = on ? state.registered.filter(x => x !== id) : [...state.registered, id];
    store.set("shc_registered", state.registered); renderEvents();
    toast(on ? "Registration cancelled." : `You are registered for ${EVENTS.find(x => x.id === id).title}.`);
  }
});
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
$("#addStudentBtn").addEventListener("click", openAddStudent);
["cSearch", "cDept", "cLevel"].forEach(id => $("#" + id).addEventListener("input", renderCourses));
["fSearch", "fDept"].forEach(id => $("#" + id).addEventListener("input", renderFaculty));
["sSearch", "sDept", "sYear"].forEach(id => $("#" + id).addEventListener("input", () => { state.page = 1; renderStudents(); }));
$("#eCat").addEventListener("input", renderEvents);

/* Mobile menu + scroll spy */
$("#menuBtn").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", open);
});
$$("#mainNav a").forEach(a => a.addEventListener("click", () => { $("#mainNav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }));
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) $$("#mainNav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); });
}, { rootMargin: "-40% 0px -55% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

/* ================= INIT ================= */
$("#cDept").innerHTML = deptOptions("All departments");
$("#fDept").innerHTML = deptOptions("All departments");
$("#sDept").innerHTML = deptOptions("All departments");
$("#nsDept").innerHTML = DEPARTMENTS.map(d => `<option value="${d.code}">${esc(d.name)}</option>`).join("");
$("#eCat").innerHTML = '<option value="">All categories</option>' + [...new Set(EVENTS.map(e => e.cat))].map(c => `<option>${c}</option>`).join("");
$("#eqCourse").innerHTML = '<option value="">Select a course</option>' + COURSES.map(c => `<option value="${c.code}">${esc(c.name)} (${c.level})</option>`).join("");
renderNotices(); renderStats(); renderDepts(); renderCourses(); renderFaculty(); renderStudents(); renderEvents(); renderFacilities();
