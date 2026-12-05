/**
 * Client-side coordination of the background films (components/media/Film.tsx).
 *
 * - Concurrency: at most 3 films play at >= 768px and 1 below. When a film
 *   that wants to play finds no free slot, it takes one only from a playing
 *   film it clearly beats (see `beats`); otherwise it waits. While films play,
 *   `rebalance` hands a slot to a waiting film once it clearly beats the
 *   weakest playing one, and a freed slot goes to the best-placed waiting film.
 *   The margin keeps two films on screen from pausing each other in turn while
 *   the page scrolls slowly.
 * - A film the user started with its Play toggle outranks films that started
 *   on their own; its own tap always wins a slot (`request(film, true)`).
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
  /** True when the user asked this film to play (its Play toggle). */
  chosen?: () => boolean;
};

const films = new Set<FilmHandle>();
const running = new Set<FilmHandle>();
let wide: MediaQueryList | undefined;
let installed = false;

const limit = () => (wide && !wide.matches ? 1 : 3);

/** How much more of the screen a waiting film must hold to take a playing film's slot. */
const MARGIN = 0.1;

/** What covers a picture: another section, plate or card. The fixed header and menu do not count. */
const SCENE = "section, article, footer, [data-film-scope]";
const GRID = 4;

/**
 * Share of the on-screen part of `el` that is not hidden under another scene,
 * sampled on a 4 x 4 grid. A sticky picture keeps its whole box on screen
 * while the next section slides over it; this is what tells them apart.
 * Overlays inside the picture's own scene (scrims, titles, tags) and anything
 * with pointer-events: none are not cover.
 */
function exposed(el: Element, x0: number, y0: number, x1: number, y1: number) {
  if (typeof document.elementFromPoint !== "function") return 1;
  const own = el.closest(SCENE) ?? el;
  let open = 0;
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const hit = document.elementFromPoint(x0 + ((x1 - x0) * (i + 0.5)) / GRID, y0 + ((y1 - y0) * (j + 0.5)) / GRID);
      if (!hit || own.contains(hit) || !hit.closest(SCENE)) open++;
    }
  }
  return open / (GRID * GRID);
}

/**
 * How much of the element is on screen, 0..1, measured now (not from a stale
 * observer entry). A box larger than the viewport counts as fully visible
 * once it fills the viewport, so tall backgrounds can still reach 0.5. The
 * part hidden under another scene (a section sliding over a sticky hero, the
 * next plate covering a pinned one) does not count.
 */
export function visibleRatio(el: Element): number {
  const r = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const area = Math.min(r.width * r.height, vw * vh);
  if (area <= 0) return 0;
  const x0 = Math.max(r.left, 0);
  const x1 = Math.min(r.right, vw);
  const y0 = Math.max(r.top, 0);
  const y1 = Math.min(r.bottom, vh);
  const w = Math.max(0, x1 - x0);
  const h = Math.max(0, y1 - y0);
  if (w * h <= 0) return 0;
  return Math.min(1, (w * h) / area) * exposed(el, x0, y0, x1, y1);
}

const isChosen = (f: FilmHandle) => !!f.chosen?.();

/**
 * True when film `a` (on screen `ra`) should take the slot of film `b` (`rb`):
 * a film the user started beats one that started on its own; otherwise `a`
 * must be clearly more on screen, by MARGIN, so that the two do not trade the
 * slot back and forth while the page scrolls.
 */
function beats(a: FilmHandle, ra: number, b: FilmHandle, rb: number) {
  const ca = isChosen(a);
  if (ca !== isChosen(b)) return ca;
  return ra > rb + MARGIN;
}

/** The playing film to give up a slot first: one the user did not start, then the least on screen. */
function weakest(exclude?: FilmHandle): [FilmHandle, number] | undefined {
  let pick: [FilmHandle, number] | undefined;
  running.forEach((f) => {
    if (f === exclude) return;
    const r = visibleRatio(f.el);
    if (!pick) { pick = [f, r]; return; }
    const ca = isChosen(f);
    const cb = isChosen(pick[0]);
    if (ca !== cb ? !ca : r < pick[1]) pick = [f, r];
  });
  return pick;
}

/** Waiting films that want to play, best first: those the user started, then the most on screen. */
function waiting() {
  const list: [FilmHandle, number][] = [];
  films.forEach((f) => { if (!running.has(f) && f.wants()) list.push([f, visibleRatio(f.el)]); });
  return list.sort((a, b) => Number(isChosen(b[0])) - Number(isChosen(a[0])) || b[1] - a[1]);
}

/** Start waiting films, best placed first, while there is room. */
function fill() {
  const max = limit();
  if (running.size >= max) return;
  for (const [f] of waiting()) {
    if (running.size >= max) break;
    running.add(f);
    f.start();
  }
}

/** After the breakpoint changes, pause the weakest films until within the limit. */
function enforce() {
  while (running.size > limit()) {
    const victim = weakest()?.[0];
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

/**
 * The film wants to play now. With a free slot it starts. Otherwise it takes
 * the slot of the weakest playing film only if it beats it (or `force`, for
 * the user's own tap); if not, it waits, and `fill` or `rebalance` starts it
 * later.
 */
export function request(film: FilmHandle, force = false) {
  if (running.has(film)) return;
  while (running.size >= limit()) {
    const victim = weakest(film);
    if (!victim) break;
    if (!force && !beats(film, visibleRatio(film.el), victim[0], victim[1])) return;
    running.delete(victim[0]);
    victim[0].stop();
  }
  running.add(film);
  film.start();
}

/**
 * Called by a playing film as the page scrolls: when every slot is taken and a
 * waiting film now clearly beats the weakest playing one, they swap. (A
 * waiting film that stays fully on screen gets no new observer callbacks, so
 * the playing films have to ask on its behalf.)
 */
export function rebalance() {
  if (running.size < limit()) return fill();
  const best = waiting()[0];
  if (!best) return;
  const victim = weakest();
  if (!victim || !beats(best[0], best[1], victim[0], victim[1])) return;
  running.delete(victim[0]);
  victim[0].stop();
  running.add(best[0]);
  best[0].start();
}

/** The film stopped on its own (off screen, covered, user pause, error): free its slot. */
export function stopped(film: FilmHandle) {
  if (running.delete(film)) fill();
}

export const isRunning = (film: FilmHandle) => running.has(film);
