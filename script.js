const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)],
    root = document.documentElement;
const GH = "https://github.com/raihan014/";

/* ---------- content (edit here) ---------- */
const SK = [
    ["Manual testing", "Test cases, scenarios, exploratory", "QA"],
    ["Bug reporting", "Severity, priority, retesting", "QA"],
    ["Regression & smoke", "Functional test suites", "QA"],
    ["Postman", "REST: GET, POST, PUT, DELETE", "QA"],
    ["Playwright", "Web automation", "QA"],
    ["Laravel & PHP", "REST APIs, Eloquent ORM", "Backend"],
    ["Sanctum auth", "Token-protected routes", "Backend"],
    ["MySQL & SQL", "Joins, validation, transactions", "Backend"],
    ["HTML & CSS", "Semantic pages, responsive layouts", "Frontend"],
    ["JavaScript", "DOM, drag-and-drop, localStorage", "Frontend"],
    ["Bootstrap", "Responsive UI components", "Frontend"],
    ["Python", "Data workflows", "Data"],
    ["Pandas & NumPy", "Cleaning and analysis", "Data"],
    ["Plotly & Streamlit", "Interactive dashboards", "Data"],
    ["PyTorch", "Segmentation models", "AI/ML"],
    ["U-Net & YOLO11", "Segmentation and detection", "AI/ML"],
    ["Roboflow", "Annotation and dataset analytics", "AI/ML"],
    ["Git & GitHub", "Version control, Actions", "Tools"],
    ["VS Code & IntelliJ", "Everyday editors", "Tools"],
    ["Java, C & C++", "Programming fundamentals", "Tools"]
];

const PJ = [
    ["Backend", "Seat Reservation System", "API with login, events, reservation and cancellation. Sanctum routes plus transactions and row-level locking stop double booking. Tested in Postman.", ["Laravel", "PHP", "REST", "Sanctum"],
        [
            ["Code", GH + "Seat-Reservation"]
        ]
    ],
    ["Backend", "Factory Traffic Management", "API routes for junctions, sensor and controller events and traffic commands, with status and history endpoints.", ["Laravel", "PHP", "REST"],
        [
            ["Code", GH + "Factory-Traffic-Management-System"]
        ]
    ],
    ["Data", "Retail Analytics Dashboard", "Cleaned the Online Retail dataset (duplicates, cancellations, invalid sales) and analysed 524,878 records in an interactive dashboard.", ["Python", "Pandas", "Streamlit", "Plotly"],
        [
            ["Code", GH + "Interactive-Analytics-Dashboard-"],
            ["Live demo", "https://retail-analytics-task3.streamlit.app"]
        ]
    ],
    ["QA", "Web Automation", "Playwright automation for the Automation Exercise website.", ["Playwright", "Python"],
        [
            ["Code", GH + "webautomation"]
        ]
    ],
    ["QA", "E-commerce Test Suite", "Scenarios for login, registration, search, cart and checkout with functional, regression and smoke cases, defect reports and a summary report.", ["Manual testing", "Test cases"],
        []
    ],
    ["QA", "API & SQL Validation", "Postman requests checked for status codes and payloads, plus SQL JOIN queries compared against source datasets.", ["Postman", "SQL", "Excel"],
        []
    ],
    ["Frontend", "My Space", "Task manager with subtasks, deadlines, tags, drag-and-drop and CSV/JSON export. Tested for responsiveness and cross-browser behaviour.", ["HTML", "CSS", "JavaScript"],
        [
            ["Code", GH + "My-Space"]
        ]
    ],
    ["Frontend", "Hospital Management", "Front-end hospital management website with a clean, responsive layout.", ["HTML", "CSS", "JavaScript"],
        [
            ["Code", GH + "Hospital-management"]
        ]
    ],
    ["AI/ML", "Vehicle Dataset", "Prepared and reviewed 2,741 images, 15,290 annotations and 7 vehicle classes for my final-year project, with class distribution analytics.", ["Roboflow", "Annotation"],
        []
    ]
];

const RS = [
    ["IN PROGRESS", "Dhaka traffic vision", "Segmentation, detection and counting with a custom hybrid model (ResNet50 + ASPP + Coordinate Attention + U-Net decoder) against U-Net ResNet50 and YOLO11-seg."],
    ["IN PROGRESS", "Class imbalance", "Rare vehicles like leguna, auto-rickshaw and motorcycle: class-aware copy-paste augmentation with Focal Tversky and Lovász-Softmax loss."],
    ["PLANNED", "Deployment", "Export the best model to ONNX and serve it through a FastAPI predict endpoint."]
];

/* Certificates: files live in assets/certificates/ . If a file name is different, change only the name in the last column. */
const CD = "assets/certificates/";
const CR = [
    ["✦", "DATA SCIENCE INTERNSHIP", "Data Science Internship Completion", "CodeNova · 4 weeks, 10 Oct – 6 Nov 2026 · ID CN-CC-2026-0060", "Marfi Hasan Raihan_certificate.pdf"],
    ["❝", "RECOMMENDATION", "Letter of Recommendation", "CodeNova · 7 Nov 2026 · ID CN-LOR-2026-0060", "Marfi Hasan Raihan_LOR.pdf"],
    ["♡", "PERSONAL DEVELOPMENT", "Self Esteem & Be You", "GoEdu · June 2023 · with distinction", "certificate_bb5c54f1ae6f46d0a9a755a2ae2df715.pdf"],
    ["✳", "PERSONAL DEVELOPMENT", "Parenting with Purpose: Nurturing Relationships", "GoEdu · May 2023 · with distinction", "certificate_f6e272c044df47d7b06077bf635d8d48.pdf"],
    ["◆", "AI CERTIFICATION", "AI+ Prompt Engineer Level 1", "AI CERTs · Granted 8 Jul 2025 · ID 3e88fbd47ec0", "Certificate.pdf"],
    ["★", "COMPETITION", "Datathon | CUET CSE Fest 2025", "Team LazyPenguins · Certificate of participation", "Team_LazyPenguins_Marfi_Hasan_Raihan - Copy.pdf"]
];

/* Put your photos in assets/photos/ with these names (or edit the list) */
const PH = [
    ["assets/photos/01_railway_sunrise.jpg", "RAILWAY SUNRISE"],
    ["assets/photos/02_palm_lake.jpg", "PALM LAKE"],
    ["assets/photos/03_hill_sunset.jpg", "HILL SUNSET"],
];

const MAP = { qa: "QA", be: ["Backend", "Frontend"], ai: "AI/ML" };

/* ---------- helpers ---------- */
const tag = a => a.map(t => `<span>${t}</span>`).join('');

function filters(id, items, draw, idx) {
    const f = $(`[data-for=${id}]`),
        g = $('#' + id);
    const run = c => {
        $$('button', f).forEach(b => b.setAttribute('aria-pressed', [].concat(c).includes(b.textContent)));
        g.innerHTML = items.filter(i => c == "All" || [].concat(c).includes(i[idx])).map(draw).join('');
    };
    ["All", ...new Set(items.map(i => i[idx]))].forEach(c => {
        const b = document.createElement('button');
        b.textContent = c;
        b.onclick = () => run(c);
        f.append(b);
    });
    run("All");
    f.run = run;
    return f;
}


/* ---------- card tilt (stable: the card stays "active" while the pointer is inside its normal box) ---------- */
let hot = null,
    px = 0,
    py = 0;
const box = el => {
    let x = 0,
        y = 0,
        n = el;
    while (n) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent;
    }
    return { x: x - scrollX, y: y - scrollY, w: el.offsetWidth, h: el.offsetHeight };
};

function tiltOff() {
    if (!hot) return;
    hot.style.transform = '';
    hot.classList.remove('hov');
    hot = null;
}

function tiltAt(x, y) {
    let el = document.elementFromPoint(x, y);
    el = el && el.closest('.tilt');
    if (!el && hot) {
        const b = box(hot);
        if (x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 2 && y <= b.y + b.h + 2) el = hot;
    }
    if (el != hot) {
        tiltOff();
        if (el) {
            hot = el;
            el.classList.add('hov');
        }
    }
    if (hot) {
        const b = box(hot),
            rx = (x - b.x) / b.w - .5,
            ry = (y - b.y) / b.h - .5;
        hot.style.transform = `perspective(900px) rotateY(${rx * 7}deg) rotateX(${-ry * 7}deg) translateY(-4px)`;
    }
}

if (!matchMedia('(hover:none)').matches) {
    addEventListener('pointermove', e => {
        if (e.pointerType != 'mouse') return;
        px = e.clientX;
        py = e.clientY;
        tiltAt(px, py);
    }, { passive: true });
    addEventListener('scroll', () => hot && tiltAt(px, py), { passive: true });
    document.documentElement.addEventListener('mouseleave', tiltOff);
}

/* ---------- render ---------- */
filters('sg', SK, s => `<div class="card sk tilt"><h3>${s[0]}</h3><p>${s[1]}</p></div>`, 2);
const pf = filters('pj', PJ, (p, i) => `<div class="card pj tilt" data-i="${PJ.indexOf(p)}" style="animation-delay:${i * 60}ms"><div class="kd">${p[0].toUpperCase()}</div><h3>${p[1]}</h3><p>${p[2].slice(0, 92)}…</p><div class="tg">${tag(p[3])}</div><span class="kd">OPEN DETAILS ↗</span></div>`, 0);
$('#rs').innerHTML = RS.map(r => `<div class="card tilt"><span class="bd">${r[0]}</span><div class="kd">CASE FILE</div><div class="pj"><h3>${r[1]}</h3><p>${r[2]}</p></div></div>`).join('');
$('#cr').innerHTML = CR.map(c => `<div class="card cc tilt"><i>${c[0]}</i><div><div class="kd">${c[1]}</div><h3>${c[2]}</h3><p>${c[3]}</p><a class="vc" href="${CD + c[4]}" target="_blank" rel="noopener">View certificate <b>↗</b></a></div></div>`).join('');
$('#gl').innerHTML = PH.map((p, i) => `<button data-i="${i}" aria-label="${p[1]}"><img src="${p[0]}" alt="${p[1]}" loading="lazy" onerror="this.remove()"></button>`).join('');
$$('#gl img').forEach(i => {
    const add = () => i.parentNode.insertAdjacentHTML('beforeend', `<span>${i.alt}</span>`);
    i.complete && i.naturalWidth ? add() : i.onload = add;
});

/* ---------- modal + lightbox ---------- */
const md = $('#md');
$('#pj').onclick = e => {
        const c = e.target.closest('.pj');
        if (!c) return;
        const p = PJ[c.dataset.i];
        $('#mc').innerHTML = `<div class="kd">${p[0].toUpperCase()}</div><h3>${p[1]}</h3><p>${p[2]}</p><div class="tg">${tag(p[3])}</div><div class="mlk">${p[4].map(l => `<a class="vc" href="${l[1]}" target="_blank" rel="noopener">${l[0]} <b>↗</b></a>`).join('') || '<span class="kd">CASE FILES ON REQUEST</span>'}</div>`;
    md.classList.add('o');
};
md.onclick = e => { if (e.target == md || e.target.id == 'mx') md.classList.remove('o') };

const lb = $('#lb');
$('#gl').onclick = e => {
    const b = e.target.closest('button');
    if (!b || !$('img', b)) return;
    const p = PH[b.dataset.i];
    $('img', lb).src = p[0];
    $('p', lb).textContent = p[1];
    lb.classList.add('o');
};
lb.onclick = () => lb.classList.remove('o');

addEventListener('keydown', e => {
    if (e.key == 'Escape') {
        md.classList.remove('o');
        lb.classList.remove('o');
    }
});

/* ---------- class selector + typing ---------- */
const AUTO = 6500; /* ms between automatic class changes (6.5 seconds). Make it smaller to switch faster */
let cls = 'qa', tm;
const CL = ['qa', 'be', 'ai'];
const RC = {
    qa: [["✳", "Bug Hunter", "Finding issues, improving quality"], ["⌘", "Quality Focused", "Testing every possibility"]],
    be: [["⚙", "Web Builder", "APIs and interfaces that work"], ["◈", "Clean & Careful", "Readable, tested code"]],
    ai: [["◉", "Vision Explorer", "Teaching models to see"], ["✦", "Research Minded", "Asking why models fail"]]
};

function paint(c) {
    [1, 2].forEach(n => {
        const r = RC[c][n - 1];
        $('#f' + n + 'i').textContent = r[0];
        $('#f' + n + 't').textContent = r[1];
        $('#f' + n + 'd').textContent = r[2];
    });
}


let heroOn = true;
new IntersectionObserver(e => { heroOn = e[0].isIntersecting; }, { threshold: .2 }).observe($('#home'));

function setClass(c, filter) {
    cls = c;
    if (!heroOn) {
        root.classList.add('lite');
        clearTimeout(setClass.l);
        setClass.l = setTimeout(() => root.classList.remove('lite'), 900);
    }
    root.dataset.c = c;
    $$('#cb button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c == c));
    const f = $$('.fc');
    f.forEach(x => x.classList.add('sw'));
    clearTimeout(setClass.t);
    setClass.t = setTimeout(() => {
        paint(c);
        f.forEach(x => x.classList.remove('sw'));
    }, 280);
    if (filter) pf.run(MAP[c]);
}

function auto() {
    clearInterval(tm);
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    tm = setInterval(() => {
        if (!document.hidden) setClass(CL[(CL.indexOf(cls) + 1) % CL.length]);
    }, AUTO);
}

$('#cb').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    setClass(b.dataset.c, true);
    auto();
};
[$('#cb'), $('#hv')].forEach(e => {
    e.onmouseenter = () => clearInterval(tm);
    e.onmouseleave = auto;
});
auto();

/* ---------- scroll effects ---------- */
const io = new IntersectionObserver(e => e.forEach(x => {
    x.target.classList.toggle('in', x.isIntersecting);
}), { threshold: .1 });
$$('.rv').forEach(e => io.observe(e));

const so = new IntersectionObserver(e => e.forEach(x => {
    if (x.isIntersecting) $$('#nl a').forEach(a => a.classList.toggle('on', a.hash == '#' + x.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section,header').forEach(s => so.observe(s));

addEventListener('scroll', () => {
    $('#pg').style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%';
}, { passive: true });

/* ---------- misc ---------- */
$('#pl').onclick = function () {
    const on = $('#vz').classList.toggle('on');
    this.textContent = on ? '❚❚ Pause visualizer' : '▶ Play visualizer';
};
$('#mb').onclick = () => $('#nl').classList.toggle('o');
$$('#nl a').forEach(a => a.onclick = () => $('#nl').classList.remove('o'));

try {
    const s = localStorage.getItem('t');
    if (s) root.dataset.t = s;
} catch (e) {}

$('#th').onclick = () => {
    const v = root.dataset.t == 'dark' ? 'light' : 'dark';
    root.dataset.t = v;
    try {
        localStorage.setItem('t', v);
    } catch (e) {}
};

$('#yr').textContent = new Date().getFullYear();
addEventListener('load', () => setTimeout(() => $('#ld').classList.add('h'), 500));

/* looping typewriter: type, pause, backspace, next phrase */
const TW = ["I break software on purpose.", "I build APIs and interfaces.", "I teach models to read Dhaka roads.", "I take photos and ride motorbikes."];
(function () {
    const el = $('#tw');
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
        el.textContent = TW[0];
        return;
    }
    let i = 0, c = 0, d = 0;
    (function t() {
        const w = TW[i];
        el.textContent = w.slice(0, c);
        if (!d && c < w.length) {
            c++;
            setTimeout(t, 80);
        } else if (!d) {
            d = 1;
            setTimeout(t, 1700);
        } else if (c > 0) {
            c--;
            setTimeout(t, 48);
        } else {
            d = 0;
            i = (i + 1) % TW.length;
            setTimeout(t, 450);
        }
    })();
})();

/* photo and chips drift slightly toward / away from the cursor */
(function () {
    const hv = $('#hv');
    if (!hv || matchMedia('(hover:none)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    addEventListener('mousemove', e => {
        const r = hv.getBoundingClientRect(),
            x = (e.clientX - (r.left + r.width / 2)) / innerWidth,
            y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        hv.style.setProperty('--mx', (x * 40).toFixed(1) + 'px');
        hv.style.setProperty('--my', (y * 40).toFixed(1) + 'px');
    }, { passive: true });
})();