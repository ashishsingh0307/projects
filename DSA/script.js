const el = {
    bars: document.getElementById("bars"),
    generate: document.getElementById("generate"),
    shuffle: document.getElementById("shuffle"),
    reset: document.getElementById("reset"),
    play: document.getElementById("play"),
    pause: document.getElementById("pause"),
    step: document.getElementById("step"),
    back: document.getElementById("back"),
    size: document.getElementById("size"),
    speed: document.getElementById("speed"),
    custom: document.getElementById("custom"),
    useCustom: document.getElementById("useCustom"),
    compCount: document.getElementById("compCount"),
    shiftCount: document.getElementById("shiftCount"),
    iIndex: document.getElementById("iIndex"),
    jIndex: document.getElementById("jIndex"),
    code: document.getElementById("code"),
};

// State
let baseArray = [];
let working = [];
let steps = [];
let stepIdx = 0;
let playing = false;
let timer = null;

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateArray(n) {
    const arr = Array.from({ length: n }, () => rand(5, 100));
    baseArray = arr.slice();
    resetWorking();
    drawBars();
    compileSteps();
}

function useCustomArray(text) {
    const parts = text.split(/[,\s]+/).filter(Boolean);
    const nums = parts.map(Number).filter((n) => Number.isFinite(n));
    if (nums.length === 0) {
        alert("No valid numbers found. Example: 9,3,5,2,8,1");
        return;
    }
    baseArray = nums.slice();
    el.size.value = Math.min(Math.max(nums.length, 5), 80);
    resetWorking();
    drawBars();
    compileSteps();
}

function resetWorking() {
    working = baseArray.slice();
    stepIdx = 0;
    steps = [];
    playing = false;
    clearTimer();
    updateStats({ i: 0, j: null, comps: 0, shifts: 0 });
}

function drawBars(highlight = {}) {
    const n = working.length;
    const max = Math.max(...working, 100);
    const gap = 6; // matches CSS gap
    const maxWidth = el.bars.clientWidth || window.innerWidth - 64;
    const barWidth = Math.max(
        6,
        Math.min(24, Math.floor((maxWidth - (n - 1) * gap) / n))
    );

    el.bars.innerHTML = "";
    working.forEach((v, idx) => {
        const d = document.createElement("div");
        d.className = "bar";
        d.style.height = `${(v / max) * 100}%`;
        d.style.width = `${barWidth}px`;
        if (highlight.sortedPrefix && idx < highlight.sortedPrefix)
            d.classList.add("sorted");
        if (highlight.key === idx) d.classList.add("key");
        if (highlight.compare && highlight.compare.includes(idx))
            d.classList.add("compare");
        if (highlight.shift && highlight.shift.includes(idx))
            d.classList.add("shift");
        el.bars.appendChild(d);
    });
}

function updateStats({ i, j, comps, shifts }) {
    if (i !== undefined) el.iIndex.textContent = i;
    if (j !== undefined) el.jIndex.textContent = j === null ? "-" : j;
    if (comps !== undefined) el.compCount.textContent = comps;
    if (shifts !== undefined) el.shiftCount.textContent = shifts;
}

function highlightLine(line) {
    const lines = el.code.querySelectorAll(".code-line");
    lines.forEach((l) => l.classList.remove("active"));
    const active = el.code.querySelector(`.code-line[data-line="${line}"]`);
    if (active) active.classList.add("active");
}

// Step recorder for insertion sort
function compileSteps() {
    const a = baseArray.slice();
    let comps = 0,
        shifts = 0;
    steps = [];

    steps.push({
        type: "init",
        a: a.slice(),
        i: 0,
        j: null,
        comps,
        shifts,
        line: 1,
        highlight: { sortedPrefix: 1 },
    });

    for (let i = 1; i < a.length; i++) {
        const key = a[i];
        let j = i - 1;
        steps.push({
            type: "setKey",
            a: a.slice(),
            i,
            j,
            key,
            comps,
            shifts,
            line: 2,
            highlight: { key: i, sortedPrefix: i },
        });
        steps.push({
            type: "setJ",
            a: a.slice(),
            i,
            j,
            key,
            comps,
            shifts,
            line: 3,
            highlight: { key: i, sortedPrefix: i },
        });
        while (j >= 0) {
            comps++;
            steps.push({
                type: "compare",
                a: a.slice(),
                i,
                j,
                key,
                comps,
                shifts,
                line: 4,
                highlight: { compare: [j], key: i, sortedPrefix: i },
            });
            if (a[j] > key) {
                a[j + 1] = a[j];
                shifts++;
                steps.push({
                    type: "shift",
                    a: a.slice(),
                    i,
                    j,
                    key,
                    comps,
                    shifts,
                    line: 5,
                    highlight: { shift: [j + 1], compare: [j], sortedPrefix: i },
                });
                j--;
                steps.push({
                    type: "decJ",
                    a: a.slice(),
                    i,
                    j,
                    key,
                    comps,
                    shifts,
                    line: 6,
                    highlight: { sortedPrefix: i },
                });
            } else {
                break;
            }
        }
        a[j + 1] = key;
        steps.push({
            type: "insert",
            a: a.slice(),
            i,
            j: j + 1,
            key,
            comps,
            shifts,
            line: 7,
            highlight: { sortedPrefix: i + 1 },
        });
    }
    steps.push({
        type: "done",
        a: a.slice(),
        i: a.length - 1,
        j: null,
        comps,
        shifts,
        line: 7,
        highlight: { sortedPrefix: a.length },
    });
}

function applyStep(k) {
    const s = steps[k];
    if (!s) return;
    working = s.a.slice();
    drawBars(s.highlight || {});
    updateStats({ i: s.i, j: s.j, comps: s.comps, shifts: s.shifts });
    highlightLine(s.line || 1);
}

function clearTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

function play() {
    if (playing) return;
    playing = true;
    clearTimer();
    const delay = Math.max(5, 1000 - Number(el.speed.value) * 4.5);
    timer = setInterval(() => {
        if (stepIdx >= steps.length - 1) {
            pause();
            return;
        }
        stepIdx++;
        applyStep(stepIdx);
    }, delay);
}

function pause() {
    playing = false;
    clearTimer();
}

function stepForward() {
    if (stepIdx < steps.length - 1) {
        stepIdx++;
        applyStep(stepIdx);
    }
}
function stepBack() {
    if (stepIdx > 0) {
        stepIdx--;
        applyStep(stepIdx);
    }
}

// Event bindings
el.generate.addEventListener("click", () =>
    generateArray(Number(el.size.value))
);
el.shuffle.addEventListener("click", () => {
    baseArray.sort(() => Math.random() - 0.5);
    resetWorking();
    drawBars();
    compileSteps();
});
el.reset.addEventListener("click", () => {
    resetWorking();
    drawBars();
});

el.play.addEventListener("click", play);
el.pause.addEventListener("click", pause);
el.step.addEventListener("click", stepForward);
el.back.addEventListener("click", stepBack);

el.size.addEventListener("input", () =>
    generateArray(Number(el.size.value))
);
el.speed.addEventListener("input", () => {
    if (playing) {
        pause();
        play();
    }
});

el.useCustom.addEventListener("click", () =>
    useCustomArray(el.custom.value)
);
el.custom.addEventListener("keydown", (e) => {
    if (e.key === "Enter") useCustomArray(el.custom.value);
});

// Keyboard shortcuts
window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName))
        return;
    if (e.code === "Space") {
        e.preventDefault();
        playing ? pause() : play();
    }
    if (e.code === "ArrowRight") {
        e.preventDefault();
        stepForward();
    }
    if (e.code === "ArrowLeft") {
        e.preventDefault();
        stepBack();
    }
});

// Initial
window.addEventListener("resize", () =>
    drawBars(steps[stepIdx]?.highlight || {})
);
generateArray(Number(el.size.value));
applyStep(0);