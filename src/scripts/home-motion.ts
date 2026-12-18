import { EmeraldMist } from "./mist-shader";

// Math helpers
function clamp(v: number, min = 0, max = 1): number {
  return Math.min(Math.max(v, min), max);
}

function range(v: number, a: number, b: number): number {
  return clamp((v - a) / (b - a));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface PinProgress {
  p: number;
  rect: DOMRect;
  vh: number;
}

function pinProgress(el: HTMLElement): PinProgress {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const height = Math.max(1, rect.height - vh);
  return {
    p: clamp(-rect.top / height),
    rect,
    vh
  };
}

// OS metadata
interface OSStep {
  tag: string;
  text: string;
}

const OS_STEPS: OSStep[] = [
  { tag: "01 / PROCESSES -> SESSIONS", text: "A prompt starts a durable session backed by storage, not an ephemeral turn." },
  { tag: "02 / SCHEDULER -> TRIGGERS", text: "Cron, delayed, webhook and channel triggers wake new or parked sessions on time." },
  { tag: "03 / FILE SYSTEM -> WORKSPACES & COLLECTIONS", text: "Agents write artifacts into real workspaces and query indexed collections." },
  { tag: "04 / IPC -> EVENTS & WAITS", text: "Sessions park without holding compute and resume the moment an event or reply lands." },
  { tag: "05 / DRIVERS -> PROVIDERS & MCP", text: "Swap Anthropic, OpenAI, Gemini, Ollama or MCP toolsets without rewriting agents." },
  { tag: "06 / PROGRAMS -> AGENTS & GRAPHS", text: "Compose specialized agents into graphs where critics review work before shipping." },
  { tag: "07 / SHELL -> CONSOLE & PRIMER AGENT", text: "Inspect live traces, answer gates, or ask the primer agent to build the whole workflow." }
];

function init(): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
    return;
  }

  // Single RAF loop: clean subscriber set with force flag on resize
  const subscribers = new Set<{ fn: (force: boolean) => void; lastP: number }>();
  const loop = (): void => {
    subscribers.forEach((sub) => sub.fn(false));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // On resize, force re-render to bypass progress guard
  window.addEventListener("resize", () => {
    subscribers.forEach((sub) => {
      sub.lastP = -1;
      sub.fn(true);
    });
  });

  // 1. Scroll progress gauge for nav
  function updateScrollProgress(): void {
    const doc = document.documentElement;
    const p = clamp(window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight));
    doc.style.setProperty("--scroll-p", p.toFixed(4));
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 2. Theme toggle
  const themeBtn = document.querySelector<HTMLButtonElement>("button.home-theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const doc = document.documentElement;
      const current = doc.dataset.theme;
      const next = current === "dark" ? "light" : "dark";
      doc.dataset.theme = next;
      localStorage.setItem("starlight-theme", next);
    });
  }

  // 3. Copy buttons
  const copyButtons = document.querySelectorAll<HTMLButtonElement>("button[data-copy]");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") ?? "";
      try {
        await navigator.clipboard.writeText(text);
        btn.dataset.copied = "true";
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.dataset.copied = "";
          btn.textContent = "Copy";
        }, 1800);
      } catch (err) {
        console.error("Clipboard write failed:", err);
      }
    });
  });

  // 4. Reveals with IntersectionObserver + 1500ms fallback
  const reveals = document.querySelectorAll("[data-reveal]");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Fallback timeout to ensure no blanks
    setTimeout(() => {
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 1.15) {
          el.classList.add("is-in");
        }
      });
    }, 1500);
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // 5. Horizontal Pillar Showcase Reel
  const pillarsSection = document.querySelector<HTMLElement>("#pillars");
  if (pillarsSection) {
    const track = document.querySelector<HTMLElement>(".home-reel-track");
    const viewport = document.querySelector<HTMLElement>(".home-reel-viewport");
    const cards = document.querySelectorAll<HTMLElement>(".home-reel-card");
    const imgs = document.querySelectorAll<HTMLImageElement>(".home-reel-card img");
    const bar = document.querySelector<HTMLElement>(".home-reel-bar > span");
    const nowEl = document.querySelector<HTMLElement>(".home-reel-now");
    const jumpButtons = document.querySelectorAll<HTMLButtonElement>("button[data-pillar-jump]");

    let activePillar = -1;

    function updatePillars(p: number): void {
      if (window.innerWidth < 900 || prefersReduced) return;
      if (!track || !cards.length || !bar || !nowEl) return;

      const k = range(p, 0.05, 0.95);
      const vw = window.innerWidth;
      const vpWidth = viewport ? viewport.clientWidth : vw * 0.65;
      const travel = Math.max(0, track.scrollWidth - vpWidth + 48);
      track.style.transform = `translate3d(${(-k * travel).toFixed(2)}px, 0, 0)`;

      // Read rects once after track transform update
      const rects = Array.from(cards).map((c) => c.getBoundingClientRect());

      // Focus relative to viewport center
      const vpRect = viewport ? viewport.getBoundingClientRect() : null;
      const focusX = vpRect ? vpRect.left + vpRect.width * 0.42 : vw * 0.60;
      let nearest = 0;
      let minDist = Infinity;

      rects.forEach((r, i) => {
        const off = (r.left + r.width / 2 - focusX) / Math.max(1, vpWidth);
        const a = clamp(Math.abs(off) * 1.35);
        const card = cards[i];
        const img = imgs[i];

        card.style.opacity = String(1 - a * 0.42);
        card.style.transform = `scale(${(1 - a * 0.055).toFixed(4)})`;

        if (img) {
          img.style.transform = `translate3d(${(off * -18).toFixed(1)}px, 0, 0) scale(1.03)`;
        }

        // Find nearest
        const dist = Math.abs(off);
        if (dist < minDist) {
          minDist = dist;
          nearest = i;
        }
      });

      // Update bar
      bar.style.transform = `scaleX(${k.toFixed(4)})`;

      // Update active pillar only when changed
      if (nearest !== activePillar) {
        activePillar = nearest;
        nowEl.textContent = String(nearest + 1).padStart(2, "0");

        cards.forEach((card, i) => {
          card.classList.toggle("is-active", i === nearest);
        });

        jumpButtons.forEach((btn, i) => {
          btn.classList.toggle("is-active", i === nearest);
        });
      }
    }

    function clearPillarStyles(): void {
      if (track) track.style.transform = "";
      cards.forEach((card) => {
        card.style.opacity = "";
        card.style.transform = "";
      });
      imgs.forEach((img) => {
        img.style.transform = "";
      });
      if (bar) bar.style.transform = "";
    }

    function handlePillarResize(): void {
      const vw = window.innerWidth;
      const reduced = prefersReduced;
      if (vw < 900 || reduced) {
        clearPillarStyles();
      } else {
        drivePillars();
      }
    }

    // Drive loop for pillars
    let pillarSubscriber: { fn: (force: boolean) => void; lastP: number } | null = null;
    function drivePillars(): void {
      if (!pillarsSection || pillarSubscriber) return;
      const vw = window.innerWidth;
      const reduced = prefersReduced;

      if (vw >= 900 && !reduced) {
        let lastP = -1;
        const sub = {
          fn: (force: boolean) => {
            const { p, rect, vh } = pinProgress(pillarsSection);
            if (rect.bottom < -vh || rect.top > vh * 2) return;
            if (force || Math.abs(p - lastP) >= 0.00005) {
              updatePillars(p);
              lastP = p;
            }
          },
          lastP: -1
        };
        pillarSubscriber = sub;
        subscribers.add(sub);
      }
    }

    // Jump button clicks
    jumpButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const vw = window.innerWidth;
        const reduced = prefersReduced;
        const jumpIdx = parseInt(btn.getAttribute("data-pillar-jump") ?? "0");

        if (vw >= 900 && !reduced && pillarsSection) {
          const sectionTop = pillarsSection.offsetTop;
          const scrollTarget = sectionTop + (0.08 + (jumpIdx / 3) * 0.84) * (pillarsSection.offsetHeight - window.innerHeight);
          window.scrollTo({ top: scrollTarget, behavior: "smooth" });
        } else if (cards[jumpIdx]) {
          cards[jumpIdx].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        }
      });
    });

    // Initial setup: Call once at startup
    handlePillarResize();
    drivePillars();
    window.addEventListener("resize", handlePillarResize);
  }

  // 6. OS Map Trajectory
  const osSection = document.querySelector<HTMLElement>("#os-map");
  if (osSection) {
    const legs = document.querySelectorAll<SVGPathElement>(".home-os-legs path");
    const nodes = document.querySelectorAll<SVGGElement>(".home-os-node");
    const rider = document.querySelector<SVGGElement>(".home-os-rider");
    const clock = document.querySelector<HTMLElement>(".home-os-clock");
    const layerEl = document.querySelector<HTMLElement>(".home-os-layer");
    const calloutTag = document.querySelector<HTMLElement>(".home-os-callout-tag");
    const calloutText = document.querySelector<HTMLElement>(".home-os-callout-text");
    const rows = document.querySelectorAll<HTMLElement>("tr[data-os-row]");

    let lastOSActive = -1;

    function updateOSMap(u: number): void {
      if (window.innerWidth < 900 || prefersReduced) return;
      if (!legs.length || !clock || !layerEl || !calloutTag || !calloutText || !rider) return;

      const active = clamp(Math.floor(u), 0, legs.length - 1);

      // Update legs
      legs.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String((1 - k).toFixed(4));

        if (i === active && rider) {
          const len = path.getTotalLength();
          const point = path.getPointAtLength(len * k);
          rider.setAttribute("transform", `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
        }
      });

      // Update clock
      const totalSeconds = Math.floor((u / legs.length) * 48 * 3600);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      clock.textContent = `T+ ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

      // Update active layer and callout only when changed
      if (active !== lastOSActive) {
        lastOSActive = active;

        layerEl.textContent = `${String(active + 1).padStart(2, "0")} / ${String(legs.length).padStart(2, "0")}`;

        nodes.forEach((node, i) => {
          node.classList.toggle("is-active", i === active);
        });

        rows.forEach((row, i) => {
          row.classList.toggle("is-active", i === active);
          row.classList.toggle("is-done", i < active);
        });

        const step = OS_STEPS[active];
        calloutTag.textContent = step.tag;
        calloutText.textContent = step.text;
      }
    }

    function clearOSStyles(): void {
      legs.forEach((path) => {
        path.style.strokeDashoffset = "0";
      });
      if (rider) {
        rider.setAttribute("transform", "translate(544 68)");
      }
      if (clock) clock.textContent = "T+ 48:00:00";
      if (layerEl) layerEl.textContent = "07 / 07";
      nodes.forEach((node) => node.classList.remove("is-active"));
      rows.forEach((row, i) => {
        row.classList.remove("is-active");
        row.classList.add("is-done");
      });
    }

    function handleOSResize(): void {
      const vw = window.innerWidth;
      const reduced = prefersReduced;
      if (vw < 900 || reduced) {
        clearOSStyles();
      } else {
        driveOSMap();
      }
    }

    // Drive loop for OS Map
    let osSubscriber: { fn: (force: boolean) => void; lastP: number } | null = null;
    function driveOSMap(): void {
      if (!osSection || osSubscriber) return;
      const vw = window.innerWidth;
      const reduced = prefersReduced;

      if (vw >= 900 && !reduced) {
        let lastP = -1;
        const sub = {
          fn: (force: boolean) => {
            const { p, rect, vh } = pinProgress(osSection);
            if (rect.bottom < -vh || rect.top > vh * 2) return;
            if (force || Math.abs(p - lastP) >= 0.00005) {
              const u = range(p, 0.06, 0.92) * legs.length;
              updateOSMap(u);
              lastP = u;
            }
          },
          lastP: -1
        };
        osSubscriber = sub;
        subscribers.add(sub);
      }
    }

    // OS row click listener
    rows.forEach((row, idx) => {
      row.addEventListener("click", () => {
        const vw = window.innerWidth;
        const reduced = prefersReduced;

        if (vw >= 900 && !reduced) {
          // Jump to position in #os-map for this row
          const sectionTop = osSection.offsetTop;
          const scrollTarget = sectionTop + (0.06 + (idx / 7) * 0.86) * (osSection.offsetHeight - window.innerHeight);
          window.scrollTo({ top: scrollTarget, behavior: "smooth" });
        } else {
          row.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        }
      });
    });

    // Initial setup: Call once at startup
    handleOSResize();
    driveOSMap();
    window.addEventListener("resize", handleOSResize);
  }

  // 7. EmeraldMist initialization
  const mistCanvas = document.querySelector<HTMLCanvasElement>(".home-mist");
  const mistPanel = document.querySelector<HTMLElement>(".home-close-panel");
  if (mistCanvas && mistPanel) {
    try {
      const mist = new EmeraldMist(mistCanvas, prefersReduced);
      if (mist.ok) {
        mistPanel.dataset.mist = "on";
        mistPanel.addEventListener("pointermove", (e) => {
          mist.setPointer(e.clientX, e.clientY, true);
        });
        mistPanel.addEventListener("pointerleave", () => {
          mist.setPointer(0, 0, false);
        });
      }
    } catch (err) {
      console.warn("EmeraldMist failed to initialize:", err);
    }
  }
}

// FitText for giant wordmark: scale to fill the container edge to edge
function fitText(): void {
  const el = document.querySelector<HTMLElement>("[data-fit-text]");
  if (!el) return;
  const parent = el.parentElement;
  if (!parent) return;

  const PROBE = 100;
  el.style.fontSize = `${PROBE}px`;
  const natural = el.scrollWidth;
  if (!natural) return;

  const style = getComputedStyle(parent);
  const paddingLeft = parseFloat(style.paddingLeft) || 0;
  const paddingRight = parseFloat(style.paddingRight) || 0;
  const available = parent.clientWidth - paddingLeft - paddingRight;
  if (available <= 0) return;

  const fontSize = (PROBE * available) / natural;
  el.style.fontSize = `${fontSize}px`;
}

// Initialize on load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    init();
    fitText();
  });
} else {
  init();
  fitText();
}

// Re-fit on font load and resize
document.fonts?.ready.then(() => fitText());
window.addEventListener("resize", fitText);

// Re-fit when the parent container changes size
const fitTarget = document.querySelector<HTMLElement>("[data-fit-text]");
if (fitTarget?.parentElement) {
  const ro = new ResizeObserver(() => fitText());
  ro.observe(fitTarget.parentElement);
}