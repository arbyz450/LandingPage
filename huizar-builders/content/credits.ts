/**
 * PLACEHOLDER MEDIA: licensed stock photographs and films used until the firm's
 * own photography exists. None of them shows a Huizar Builders project.
 *
 * - Every file listed here is tagged "(Representative image)" on the page and
 *   credited on /credits, as its licence requires.
 * - To replace one: overwrite the file in public/ with the firm's own picture,
 *   update its imageAlt in content/site.ts, and delete its entry below.
 * - Wikimedia Commons photographs are CC BY / CC BY-SA: keep the credit while
 *   the file is used; the resized copies are shared under the same licence.
 * - Mixkit films are free for commercial use with no attribution required;
 *   they are credited anyway for transparency.
 */
export type Credit = {
  /** Public path of the file. */
  path: string;
  /** For films: the still frame used as the poster. */
  poster?: string;
  kind: "photo" | "film";
  title: string;
  author: string;
  source: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  changes: string;
};

export const credits: Credit[] = [
  {
    path: "/media/hero.mp4",
    poster: "/images/hero.jpg",
    kind: "film",
    title: "Skyscrapers during darkness falls at night",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/skyscrapers-during-darkness-falls-at-night-21573/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frames taken from the film; a 9:16 crop (hero.portrait.mp4) is shown on phones.",
  },
  {
    path: "/media/studio.mp4",
    poster: "/images/studio.jpg",
    kind: "film",
    title: "Tall building full of windows at dusk",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/tall-building-full-of-windows-at-dusk-40653/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/media/service-office-buildings.mp4",
    poster: "/images/service-office-buildings.jpg",
    kind: "film",
    title: "Construction zone in a city in an aerial shot",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/construction-zone-in-a-city-in-an-aerial-shot-42333/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/media/service-headquarters.mp4",
    poster: "/images/service-headquarters.jpg",
    kind: "film",
    title: "Skyscraper in the city seen when walking the street",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/skyscraper-in-the-city-seen-when-walking-the-street-40701/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/media/service-repositioning.mp4",
    poster: "/images/service-repositioning.jpg",
    kind: "film",
    title: "Huge building covered by windows shot from below",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/huge-building-covered-by-windows-shot-from-below-40680/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/media/service-preconstruction.mp4",
    poster: "/images/service-preconstruction.jpg",
    kind: "film",
    title: "Pointing to blueprints",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/pointing-to-blueprints-1439/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/media/process.mp4",
    poster: "/images/process.jpg",
    kind: "film",
    title: "Construction crane with an airplane flying past",
    author: "Mixkit",
    source: "Mixkit",
    sourceUrl: "https://mixkit.co/free-stock-video/construction-crane-with-an-airplane-flying-past-2010/",
    license: "Mixkit Stock Video Free License",
    licenseUrl: "https://mixkit.co/license/#videoFree",
    changes: "Trimmed, looped with a cross-fade, resized and re-encoded without sound; still frame taken from the film.",
  },
  {
    path: "/images/services.jpg",
    kind: "photo",
    title: "Skyscraper Los Angeles Downtown 2013",
    author: "Tuxyso",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Skyscraper_Los_Angeles_Downtown_2013.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/audience-owners.jpg",
    kind: "photo",
    title: "The Residences Water Square and construction from the Detroit River, Detroit, Michigan, 2025-07-27",
    author: "Chris Woodrich",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Residences_Water_Square_and_construction_from_the_Detroit_River,_Detroit,_Michigan,_2025-07-27.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/audience-occupiers.jpg",
    kind: "photo",
    title: "Highlight Towers Munich, February 2017 -01",
    author: "Martin Falbisoner",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Highlight_Towers_Munich,_February_2017_-01.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/audience-asset-managers.jpg",
    kind: "photo",
    title: "Münster, LVM-Versicherung, Skulptur \"Körper und Seele\" -- 2026 -- 1537",
    author: "Dietmar Rabich",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_LVM-Versicherung,_Skulptur_%22K%C3%B6rper_und_Seele%22_--_2026_--_1537.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/audience-advisers.jpg",
    kind: "photo",
    title: "Bremerhaven, Atlantic Hotel Sail City, Seilkonstruktion -- 2024 -- 2287",
    author: "Dietmar Rabich",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bremerhaven,_Atlantic_Hotel_Sail_City,_Seilkonstruktion_--_2024_--_2287.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/faq.jpg",
    kind: "photo",
    title: "Münster, LVM -- 2017 -- 6351-7",
    author: "Dietmar Rabich",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_LVM_--_2017_--_6351-7.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/service-office-buildings-detail.jpg",
    kind: "photo",
    title: "ABS Nürnberg–Ebensfeld Hölzla Kran-20160623-RM-222344",
    author: "Ermell",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:ABS_N%C3%BCrnberg%E2%80%93Ebensfeld_H%C3%B6lzla_Kran-20160623-RM-222344.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/service-headquarters-detail.jpg",
    kind: "photo",
    title: "Münster, LVM -- 2017 -- 9343-7",
    author: "Dietmar Rabich",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_LVM_--_2017_--_9343-7.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/service-interiors-detail.jpg",
    kind: "photo",
    title: "Bamberg Atrium Glasdach-20180417-RM-162821",
    author: "Ermell",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bamberg_Atrium_Glasdach-20180417-RM-162821.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
  {
    path: "/images/service-interiors.jpg",
    kind: "photo",
    title: "Sapporo Concert Hall Kitara-20091013-RM-122400",
    author: "Ermell",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sapporo_Concert_Hall_Kitara-20091013-RM-122400.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    changes: "Resized to 3840 px and recompressed; cropped to fit on the page.",
  },
];

const stock = new Set(credits.flatMap((c) => (c.poster ? [c.path, c.poster] : [c.path])));

/** True when a picture or film is a placeholder from a stock library, not the firm's own work. */
export const isStock = (...paths: (string | undefined)[]) => paths.some((p) => !!p && stock.has(p));
