/**
 * Client-side coordination of the background films (components/media/Film.tsx).
 *
 * - Concurrency: at most 3 films play at >= 768px and 1 below. A film that
 *   starts over the limit pauses the playing film that is least on screen;
 *   when a slot frees up, the best-placed waiting film takes it.
 * - Tab hidden: every film pauses; on return, those still eligible resume.
 * - Covered scenes: any ancestor with data-covered="true" pauses the films
 *   inside it; removing the attribute (or setting "false") resumes them.
 *
 * The registry only decides who may play; each film knows whether it wants to.
 */

export type FilmHandle = {
  /** The film's box, used to rank films by how much of each is on screen. */
  el: HTMLElement;
  /** Whether the film wants to play right now (visible, allowed, not paused by the user...). */
  wants: () => boolean;
  /** Start playback (called by the registry once a slot is granted). */
  start: () => void;
  /** Pause playback (not a user pause). */
  stop: () => void;
  /** Re-read external state (data-covered, page visibility) and act on it. */
  sync: () => void;
};

const films = new Set<FilmHandle>();
const running = new Set<FilmHandle>();
let wide: MediaQueryList | undefined;
let installed = false;

const limit = () => (wide && !wide.matches ? 1 : 3);

/**
 * How much of the element is on screen, 0..1, measured now (not from a stale
 * observer entry). A box larger than the viewport counts as fully visible
 * once it fills the viewport, so tall backgrounds can still reach 0.5.
 */
export function visibleRatio(el: Element): number {
  const r = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const area = Math.min(r.width * r.height, vw * vh);
  if (area <= 0) return 0;
  const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
  const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  return Math.min(1, (w * h) / area);
}

function leastVisible(exclude?: FilmHandle) {
  let victim: FilmHandle | undefined;
  let low = Infinity;
  running.forEach((f) => {
    if (f === exclude) return;
    const r = visibleRatio(f.el);
    if (r < low) { low = r; victim = f; }
  });
  return victim;
}

/** Start waiting films, best placed first, while there is room. */
function fill() {
  const max = limit();
  if (running.size >= max) return;
  const waiting: [FilmHandle, number][] = [];
  films.forEach((f) => { if (!running.has(f) && f.wants()) waiting.push([f, visibleRatio(f.el)]); });
  waiting.sort((a, b) => b[1] - a[1]);
  for (const [f] of waiting) {
    if (running.size >= max) break;
    running.add(f);
    f.start();
  }
}

/** After the breakpoint changes, pause the least visible films until within the limit. */
function enforce() {
  while (running.size > limit()) {
    const victim = leastVisible();
    if (!victim) break;
    running.delete(victim);
    victim.stop();
  }
}

function install() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  wide = window.matchMedia("(min-width: 768px)");
  const onBreakpoint = () => { enforce(); fill(); };
  if (wide.addEventListener) wide.addEventListener("change", onBreakpoint);
  else wide.addListener(onBreakpoint);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      running.forEach((f) => f.stop());
      running.clear();
    } else {
      fill();
    }
  });

  // One observer for the whole page: sections mark a covered scene with
  // data-covered="true" on any ancestor of its films.
  if ("MutationObserver" in window) {
    new MutationObserver(() => films.forEach((f) => f.sync())).observe(document.documentElement, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-covered"],
    });
  }
}

/** Add a film. Returns its unregister function. */
export function register(film: FilmHandle) {
  install();
  films.add(film);
  return () => {
    films.delete(film);
    if (running.delete(film)) fill();
  };
}

/** The film wants to play now: grant a slot, pausing the least visible film if over the limit. */
export function request(film: FilmHandle) {
  if (running.has(film)) return;
  while (running.size >= limit()) {
    const victim = leastVisible(film);
    if (!victim) break;
    running.delete(victim);
    victim.stop();
  }
  running.add(film);
  film.start();
}

/** The film stopped on its own (off screen, covered, user pause, error): free its slot. */
export function stopped(film: FilmHandle) {
  if (running.delete(film)) fill();
}

export const isRunning = (film: FilmHandle) => running.has(film);
