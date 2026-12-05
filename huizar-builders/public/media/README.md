Short silent films (H.264 MP4, muted, seamless loop), named after their slot in content/site.ts.
Each plays muted and inline with a pause button; its poster is /images/{key}.jpg (the film's exact
first frame). Variants of a film are cuts of the same film, not films of their own:
  {key}.sm.mp4               smaller copy: H.264, faststart, silent, long side <= 1280 px, about
                             0.3-0.65 Mb/s (CRF 29-30, capped at 1.2 Mb/s), same duration and first
                             frame as {key}.mp4 (same poster). Played when the film box's longest
                             CSS side x devicePixelRatio <= 1400, decided when the film starts.
  {key}.portrait.mp4         optional 9:16 cut (720x1280, centre crop of the 4K source) for phones,
  {key}.portrait.poster.jpg  with its first frame as its poster; on phones it wins over the other
                             two. Only for films whose phone frame is tall: today the hero and the
                             process plate (a phone plays it in a 374x844 box). Do not add one for a
                             film shown in a wide phone frame (the home plates): it would be cropped
                             to a narrow strip of the scene there.
Today every film here is a PLACEHOLDER: licensed stock from Mixkit (content/credits.ts, where each
film lists its variants), shown with the tag "(Representative image)" and credited on /credits.
To replace one, overwrite the file, its poster and its variants (or delete the variants), update
imageAlt in content/site.ts and delete its entry in content/credits.ts.
See ../../README.md ("Photographs & films").

How the loops are cut (so no loop ever shows a double exposure):
  - Never cross-fade the end of a shot into its start: two camera positions blended together read
    as a ghosted double image. A cross-fade only works for a locked-off, unchanging shot.
  - Camera moves (pans, tilts, drone shots) and slow gestures: a palindrome. A 3-4 s segment plays
    forward, then backward, so the last frame is the first frame and there is no edit at all. The
    speed eases to zero into each turn (sine ramps over the first and last 30% of each pass), so
    the turn reads as a slow sway, never a bounce; the run in between plays at no more than real
    time. Positions between two source frames are made by moving both neighbours by the measured
    camera motion (feature tracking, similarity transform) and mixing them, so nothing is doubled.
  - Keep anything that looks wrong backwards out of the segment: people walking, cars, the airplane
    in the crane shot (process.mp4 uses only the 2.5 s before it appears).
  - Every cut (main, .sm, .portrait) uses the same timing, so they share frame 0 and its poster.
  - Main files: 1920 px long side, 24 fps, CRF 23 (the busy aerial: 25), max 5 Mb/s, High profile,
    +faststart, no audio. Portrait cuts: CRF 27. Small copies: CRF 29 (the aerial: 30).
  - Check: the step from the last frame to the first must be no worse than an ordinary step.
