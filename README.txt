PINK GOOSE GYM — PROTOTYPE 1.6
LEFT MACHINE REPLACEMENT

What changed:
- Replaced the previous empty left machine and separate woman sprite with one combined
  machine-and-trainee artwork based on the latest user-provided image.
- The combined transparent sprite is assets/machine_left_occupied.png.
- It is drawn at x=320, y=270, size 260 x 321.
- Depth anchor is Y=591. The goose sorts behind or in front of this complete occupied machine.
- The old baked-in left machine was removed from the background with a localized inpaint patch.
- The untouched original background is preserved as assets/gym_original_backup.png.

What stayed unchanged:
- Goose sprite and movement controls.
- User-drawn collision polygons (pink-goose-collision.json).
- All other gym scenery and equipment outside the small left-machine cleanup patch.

Run:
1. Extract the ZIP.
2. Open index.html in Chrome or Edge.
3. Move with WASD / arrow keys, hold Shift to run, Space to honk.
4. Toggle collision view with F1.


PROTOTYPE 1.7 ADJUSTMENTS
- Removed remaining neutral checkerboard pixels from four internal machine-frame openings.
  Only bright neutral pixels inside the specified openings were made transparent; the
  original RGB values and dark/pink machine details were preserved.
- Expanded the left seated machine's blocked collision footprint 12 px to the left,
  moving only its two leftmost polygon vertices.
- Updated both pink-goose-collision.json and the game's embedded collision polygon data.
- All other collision areas, movement, goose art and depth-sorting code are unchanged.


COLLISION MERGE — PROTOTYPE 1.8
- Kept the four pre-existing non-left-machine collision areas exactly unchanged.
- Replaced only the previous left-machine collision area with the single polygon
  from the user's latest editor export (left-machine-collision-new.json).
- Updated both pink-goose-collision.json and the embedded collisionZones array.
- No artwork, sprite placement, movement, or rendering code changed.


COLLISION UPDATE — PROTOTYPE 1.9
- Expanded the left-machine collision polygon by 10% in all directions.
- Expansion is a uniform 1.10 scale from the polygon's vertex centroid.
- The other four collision polygons are unchanged.
- Both pink-goose-collision.json and the embedded collisionZones array were updated.
- No artwork, sprite position, goose movement, or rendering logic was changed.


PROTOTYPE 2.0 ADJUSTMENTS
- Left-machine collision polygon expanded by 25% from its vertex centroid (replacing the
  previous 10% expansion). Other four collision polygons remain unchanged.
- Left-machine depth-sort threshold moved from Y=591 to Y=555. The goose remains rendered
  in front of the occupied machine until its feet move farther upward into the rear side.
- Artwork, sprites, movement controls, and all other areas remain unchanged.


PROTOTYPE 2.1 — STAMINA-DRIVEN LEG EXTENSION
- The left machine now uses a four-frame pose sequence:
  resting, early lift, mid lift, full extension.
- The four frames are aligned to the same image canvas and drawn at the same in-game size.
- Athlete stamina starts at 100.
- Current-repetition progress runs from 0 to 100 and selects the corresponding pose.
- Lift speed scales with current stamina (base rate 1.55 * stamina fraction).
- Stamina is consumed as the lift progresses; lowering and resting recover stamina.
- Below 28 stamina, she waits and recovers to 70 before beginning another repetition.
- Pause / resume training is available in the station HUD.
- Goose movement, honking, machine depth sorting, background, and collision polygons are unchanged.


STAMINA / ANIMATION SYSTEM
- Athlete stamina starts at 100.
- Current-repetition progress is stored from 0 to 1 and displayed as 0-100%.
- Four aligned sprite poses are selected from progress: rest, early lift, mid-lift, full extension.
- Lift speed scales with stamina (base rate 1.55 * stamina fraction).
- Stamina cost is 16 points per full lift; lowering recovers stamina.
- When stamina falls below 28 at the bottom of a rep, she rests and recovers to 70 before lifting again.
- Pause / resume training is available in the station HUD.


PROTOTYPE 2.2 — MACHINE INTERNAL TRANSPARENCY FIX
- Cleared the remaining bright checkerboard/background pixels inside the guide-rod and
  weight-stack openings in all four machine animation sprites.
- Kept the pink towel's white fabric stripes and the machine's metal highlights intact.
- Only alpha channels of the four animation sprites were changed; their RGB artwork was
  preserved.
- Stamina logic, animation timing, game UI, goose, gym background, depth sorting, and
  collision polygons are unchanged.


COLLISION TRIM — PROTOTYPE 2.3
- Removed the green-marked strip from the right side of the left-machine collision polygon.
- The polygon remains a single continuous area with a notch along the marked region.
- All other collision areas remain exactly unchanged.
- Both pink-goose-collision.json and the game's embedded collisionZones are synchronized.
- Machine sprites, their corrected transparency, stamina animation, goose, background,
  and depth sorting are unchanged.


PROTOTYPE 2.4 — GREEN-MARKED COLLISION GAPS
- Removed the two green-marked clear-floor regions from the left-machine collision area: the narrow vertical strip at the machine left side and the small rounded gap below it.
- The small detached collision remnant inside the lower marked gap was also removed.
- Other collision areas, machine art, stamina frames, animation logic, background, goose, and depth sorting are unchanged.
- Collision JSON and embedded collisionZones are synchronized.


PROTOTYPE 2.6 — COLLISION STRIP + MACHINE WHITE BACKGROUND FIX
- Removed the narrow leftover vertical collision strip marked by the green arrow from
  the left-machine collision polygon only. The remaining footprint is one connected area.
- Cleared neutral white/off-white background from four enclosed machine-frame cavities
  in all four animation sprites: the main trapezoid opening, lower-left triangle,
  roller-side opening, and small upper-right triangle.
- White removals are restricted to manually traced openings; skin, hair, pink fabric,
  towel stripes, and dark/silver machine parts are not globally color-keyed.
- All other collision areas, stamina code, animation timing, goose, background,
  and depth sorting are unchanged.


PROTOTYPE 2.7 — LEFT MACHINE COLLISION APPENDIX REMOVED
- Removed five consecutive vertices (old indices 10–14) that formed the small
  lower-left collision appendix marked in the user's latest screenshot.
- The polygon now connects the neighboring boundary anchors directly.
- All other collision areas, machine transparency, all four exercise poses,
  stamina mechanics, movement, background, and depth sorting are unchanged.
- pink-goose-collision.json and the game's embedded collisionZones are synchronized.


PROTOTYPE 2.8 — HONK-POWERED STAMINA
- Stamina starts at 100 and drains while she lifts.
- Stamina can reach 0. At zero she lowers the weight and waits in the resting pose.
- No passive stamina regeneration occurs during lowering, resting, or while paused.
- Every honk within 185 game pixels of the trainer's floor anchor (450,535) restores
  25 stamina points, capped at 100.
- Honks outside the interaction radius do not restore stamina and display a 'GET CLOSER'
  message. Successful boosts show the amount restored.
- When exhausted, a successful nearby honk automatically resumes lifting if training is enabled.
- All existing graphics, the four machine frames, collision polygons, goose movement,
  honk sound, and depth sorting are preserved.


PROTOTYPE 2.9 — GAMBIT CHARACTER LEVEL PROGRESS
- Station title changed from the exercise name to GAMBIT.
- The second bar is now long-term progress toward the next character level; it no longer
  displays the current repetition animation progress. The repetition progress still drives
  the four lifting poses internally.
- At 50–100 stamina (inclusive): +2 percentage points per second.
- At 25–less than 50 stamina: +1 percentage point per second.
- Below 25 stamina: no level progress.
- Level progress advances only while training is enabled. Pausing training stops it.
- At 100%, Gambit gains one level and the bar rolls over to progress toward the next level.
- Stamina costs, honk restoration, exercise animation, collision geometry, graphics, and
  goose movement are unchanged.


PROTOTYPE 3.0 — GAMBIT LEVEL 2 SPRITE UNLOCK
- Added four corrected transparent Level 2 sprites to assets/.
- At the first Level 1 -> Level 2 transition (level progress reaching 100%), the game
  switches to the Level 2 rest/early/mid/full exercise frames.
- The same lift frame index drives both sprite sets, so animation progress continues
  without restarting or changing the exercise timing.
- The machine uses a fixed source crop (55,0)-(550,590) for all Level 2 frames, keeping
  its world position and depth-sort anchor aligned with the Level 1 station.
- On unlock, the combined sprite flashes three times in white over 900 ms. The flash uses
  the sprite alpha, so transparent machine openings remain transparent.
- A floating LEVEL UP! label and temporary HUD status mark the transition.
- Existing Level 1 art, background, collision geometry, stamina/honk mechanics, goose,
  movement, and depth sorting are preserved.


PROTOTYPE 3.1 — LEVEL 2 SPRITE WHITE-BACKGROUND CLEANUP
- Removed the white flat-color wedge under Gambit's legs in the Level 2 lifting poses.
- Removed the white gaps below the moving weight stack in the early/mid lift frames.
- Removed the three white background channels between the elevated weight plates in
  the full-extension frame.
- The removals are limited to hand-traced empty openings and near-white pixels.
- Intentional silver highlights, hair highlights, skin, clothing and towel stripes remain.
- All four Level 2 animation frames were checked; only their alpha channels were changed.
- No game logic, stamina rates, level progression, flash effect, collision data, Level 1
  sprites, goose, background, or world placement was changed.


PROTOTYPE 3.2 — GAMBIT LEVEL 3 + PROGRESS CHEAT
- Added four Level 3 transparent sprites (rest, early lift, mid-lift, full extension).
- When long-term progress reaches 100% at Level 2, Gambit advances to Level 3,
  switches to the Level 3 sprite set, and receives the same three-pulse white flash.
- The Level 3 sprite uses the full 627 x 627 canvas, drawn at x=280, y=270, size 321 x 321.
  This keeps the machine base near the existing station while making room for the wider
  legs in the extension poses.
- Added a LEVEL SPEED toggle. OFF = normal progression; ON = 10x level progress.
- The cheat affects only long-term level progress. It does not accelerate reps,
  increase stamina, or change honk restoration.
- Existing Level 1/2 sprites, stamina rules, collision JSON, background, goose,
  movement, honk behavior and depth sorting are preserved.


PROTOTYPE 3.3 — LEVEL 3 FRAME ALIGNMENT
- Fixed visible horizontal jumping between Gambit's Level 3 animation frames.
- Used the stationary upper-left machine arch as the registration reference.
- Frame order (rest, early lift, mid lift, full extension) uses source-pixel X offsets:
  [0, +11, 0, +11], with no vertical offset.
- At the current 321px display size, the adjustment is about +5.6 screen/world pixels
  for frames 2 and 4.
- The offsets are applied in the render function so the original transparent PNGs remain
  unchanged. The level-up flash uses the same aligned drawing function.
- Level 1 and Level 2 rendering, stamina, honk restoration, level progression, 10x cheat,
  collision geometry, goose movement, background, and depth sorting are unchanged.


PROTOTYPE 3.4 — LEVEL 3 MACHINE SCALE REGISTRATION
- Corrected apparent machine size changes across Level 3 animation frames.
- All four frames were registered to Level 1-style static geometry within Level 3 frame 1,
  using two stationary reference regions: upper machine arch/towel and lower chassis/base.
- Frame 2 scale/translation: 0.99653, (+11.58, +0.33) source pixels.
- Frame 3 scale/translation: 0.99578, (+0.64, -0.24) source pixels.
- Frame 4 scale/translation: 0.99265, (+13.26, -2.87) source pixels.
- The corrections are baked into the transparent PNG files using premultiplied-alpha
  resampling to prevent fringes. Rotation was not applied.
- All Level 3 images remain 627 x 627 and are now drawn at identical in-game
  coordinates (280,270) with size 321 x 321. No per-frame runtime offsets remain.
- The previous unaligned Level 3 PNGs are preserved in source_level3_unaligned/.
- Level 1/2 art, collisions, stamina, honk mechanics, level progress, flash, cheat,
  goose movement, background and depth sorting remain unchanged.


PROTOTYPE 3.5 — STATIC LEVEL 3 MACHINE LAYER
- Replaced whole-image Level 3 animation with a shared static base + moving overlays.
- The machine arch, towel, Gambit's upper body, seat, and stationary chassis are drawn
  from one identical bitmap on all four poses, eliminating whole-machine scale pulsing.
- Pose-specific overlays contain the moving leg-extension assembly (legs, feet, roller,
  connecting lever) and the weight stack only.
- Every layer uses the same 627x627 source canvas and the same destination rectangle.
- Flash effects use the same two-layer composite, so the complete character still flashes.
- All Level 1/2 art, stamina, honk restoration, level-up progress, 10x cheat, collisions,
  goose movement, background, and depth sorting remain unchanged.


PROTOTYPE 4.0 — GAMBIT LEVEL 4 INTEGRATION
- Added four cleaned Level 4 source frames and registered them against the stationary
  upper machine arch and lower chassis.
- Built a single shared Level 4 static base from the resting pose.
- Added four transparent moving overlays for the leg/roller assembly and weight stack.
- At Level 4, the game draws the shared static base + matching moving overlay at exactly
  the Level 3 destination rectangle (x=280, y=270, 321x321).
- Level 3 -> Level 4 unlock triggers the existing three-pulse white flash and LEVEL UP UI.
- 10x progress cheat remains available for testing.
- Stamina, honk restoration, level-up progress rates, goose movement, collision map,
  gym background and Levels 1–3 are preserved.


PROTOTYPE 5.0 — GAMBIT LEVEL 5 + 20x PROGRESS CHEAT
- Added four cleaned Level 5 sprite poses and registered them against the resting frame.
- Registration uses the stationary upper machine arch/towel and lower chassis as references.
- Created one shared Level 5 static base (machine frame, towel, upper body, seat and fixed
  chassis) and four moving overlays (legs, feet, roller mechanism and weight stack).
- All Level 5 layers render at the same rectangle as Levels 3 and 4:
  x=280, y=270, width=321, height=321.
- At Level 5, the game selects the new four-frame overlay set; reaching Level 5 triggers
  the familiar three-pulse white flash and LEVEL UP notification.
- Changed LEVEL SPEED cheat multiplier from 10x to 20x. The cheat only accelerates
  long-term level progression; stamina, lifting cadence and honk recovery are unchanged.
- Level 1–4 assets, collision polygons, background, goose movement, honk system and
  all previous progression rules are preserved.


PROTOTYPE 5.1 — LEVEL 5 THIGH JOIN FIX
- Expanded the Level 5 animated leg/roller mask upward into the upper thighs.
- The previous mask edge crossed the thighs just above the knees, leaving a visible
  join between the static body and moving legs.
- The new mask reaches farther toward the shorts/hip attachment to create a wider
  overlap and a more natural connection through all four poses.
- Rebuilt the shared static base and all four moving overlays from the already-registered
  Level 5 source frames. The Level 5 world placement remains unchanged.
- The weight-stack mask is unchanged.
- Level 1–4 assets, collision polygons, stamina, honk restoration, level progression,
  20x cheat, flash effect, goose movement, background and depth sorting are unchanged.


PROTOTYPE 5.2 — FULL LEG-TO-HIP ANIMATION
- Extended the Level 5 moving leg mask all the way to the hip attachment beneath the shorts.
- The previous mask boundary cut across the quadriceps/upper leg; the new boundary follows
  a higher contour around the hip roots so the complete visible leg moves as one piece.
- Rebuilt the shared static base and all four moving overlays from the registered source frames.
- The weight-stack mask, Level 5 placement, and all runtime drawing code are unchanged.
- Level 1–4 assets, collision polygons, stamina, honk restoration, level progression, 20x cheat,
  transformation flash, goose movement, background and depth sorting are unchanged.


PROTOTYPE 6.0 — SECOND CHARACTER STATIC PLACEMENT
- Replaced assets/gym.png with the user's corrected empty-mat gym background.
- Added assets/benchpress_trainee_static.png from the supplied transparent sprite.
- Both supplied images are 1672 x 941; the sprite is drawn at (0,0) at native canvas size, without crop, resize, or offset.
- Added the right bench press as a single depth-sorted world object with floor anchor Y=850.
- Existing Gambit training, animation, stamina, collision zones, goose controls, and HUD logic are unchanged.
\n\nPrototype 6.2: Right bench-press depth anchor set to y=858 (frontmost floor edge of its collision footprint). Goose foot anchor is compared against this value in the depth-sorted render queue.\n

Prototype 6.3: Tuned right bench-press depth anchor from y=858 to y=820. This delays the transition to behind the combined bench-press sprite, keeping the goose visible in front for longer as it approaches the station.


Prototype 6.4: Right bench-press depth anchor moved 10 pixels farther back, from y=820 to y=810. All collision data and other gameplay systems are unchanged.


Prototype 6.5: Right bench-press depth anchor reduced by another 10 pixels, from y=810 to y=800. No other gameplay or collision data changed.


Prototype 6.9 is the clean rigging baseline. It restores the original static
bench-press sprite and the working 6.5 game systems. No generated animation
frames are shipped. See BENCHPRESS_RIG_STATUS.txt for the next asset requirement.


Prototype 6.10 — Bench-press two-layer animation
- Added user-supplied static and moving layer PNGs, both 1672x941.
- Frame 0 uses the original full sprite unchanged.
- Frames 1–3 animate only the supplied moving layer. The static torso, bench,
  rack, and scene perspective remain fixed.
- The bar/arms layer is warped with shoulder attachment points anchored while
  the hands follow the bar's downward/upward movement.
- Animation loops independently of Gambit's existing frame/progression.
- Existing collision areas and right-station depth anchor remain unchanged.


Prototype 6.11 — Articulated bench-press arms
- Replaced the translation-only moving arm layer with the five user-separated PNG parts.
- Upper arms rotate around fixed shoulder anchors.
- Forearms rotate around elbow anchors and translate to meet the wrists on the bar.
- Both elbows are solved with two-segment inverse kinematics and flare outward.
- Bar + hands use the same previously accepted 0 / 8 / 20 / 12 px vertical travel.
- Frame 0 displays the original full sprite directly, unchanged.
- Static body/equipment, collision map, station sortY=800, and Gambit systems are preserved.


Rig refinement: elbow pivots are centered on the overlap between each upper-arm and forearm layer; wrist pivots are centered on the overlap between forearm and bar/hands layer. Shoulder points remain fixed. This improves the joins when the elbows bend.


Prototype 6.12 — Shoulder and depth-order correction
- Screen-left/far arm layers are now drawn BEFORE the static body layer, so
  the torso naturally occludes their overlap and they no longer sit on top
  of the chest.
- Screen-right/near arm remains in front of the torso.
- Right shoulder pivot moved from (1151,714) to (1150,683), the shoulder
  insertion point. Upper-arm length recalculated to 44.511234 px.
- Elbow and wrist positions, bar path (0/8/20/12 px), frame timing, collision,
  depth sorting and Gambit's systems are otherwise unchanged.


Prototype 6.13 — Right shoulder pivot correction
- Moved the right shoulder pivot from (1150,683) to (1150,710), the proximal
  attachment end of the supplied right-upper-arm cutout.
- Recomputed upper-arm segment length from the fixed top elbow position.
- Right elbow/wrist and bar path remain unchanged.
- Left/far arm stays behind the static torso; right/near arm stays in front.
- Top frame remains the exact original sprite. Collision, Y-sorting, frame
  timing, and Gambit's systems are unchanged.


Prototype 6.15 — Right shoulder/neck connection
- Added a torso-fixed bridge patch following the user's marked triangular region between the neck and right shoulder.
- Patch pixels are sampled directly from the original 1672x941 sprite, preserving original skin shading and the pink clothing edge.
- Render order: static base, shoulder/neck bridge, animated right upper arm, right forearm, then bar/hands.
- Left arm depth, right shoulder pivot, elbow/wrist IK, bar travel, animation timing, collision and Y-sorting unchanged.
- The original rest/top frame remains pixel-identical and does not receive the patch.


Prototype 6.15 — Sharp pink-seam retouch
- Based on the user's updated 6.15 shoulder-bridge build.
- Recoloured only the pink/magenta stripe pixels in:
  * assets/benchpress_right_shoulder_neck_bridge.png
  * assets/benchpress_right_upper_arm.png
- Replacement colours were sampled from adjacent skin pixels in the same layer.
- Both layers retain their original 1672x941 canvas, alpha channel, outlines,
  position, and all pixels outside the small retouch masks.
- No blur, scaling, rotation, animation-code, pivot, timing, collision, or
  scene-layering changes were made.
- The original full static/rest sprite remains unchanged.


Prototype 6.17 — Aryadne Level 1 complete-pose sprites
- Replaced runtime arm-layer / inverse-kinematics rendering with four complete
  user-corrected, full-canvas pose sprites.
- Assets: aryadne_l1_top.png, aryadne_l1_lowering.png,
  aryadne_l1_bottom.png, aryadne_l1_rising.png.
- All four sprites are 1672 x 941 with aligned visible bounds.
- The existing benchpressAnimation clock/frame duration still selects the
  current pose; no arm transforms are performed at runtime.
- The original game background, station position, collision geometry,
  depth sorting and Gambit logic are unchanged.
- The previous separated arm layers remain in the project as source assets.


Prototype 6.18 — Aryadne Level 2
- Added four complete Level-2 Aryadne sprites at 1672 x 941:
  top, lowering, bottom, and rising.
- drawRightBenchpress() now chooses the Level-1 or Level-2 pose set based on
  athlete.level (Level 1 uses the hand-corrected Level-1 PNGs; Level 2 uses
  the new Level-2 set).
- The same benchpressAnimation.frameIndex is used for both levels, retaining
  the current four-frame cycle and timing.
- Existing Level-1 sprites, position, collision, station layering, Gambit,
  and gameplay mechanics are preserved.
- Level-2 images are draft generated artwork normalized to Level-1 visible
  bounds (x=969..1344, y=507..849). Review the generated equipment details
  before treating them as final art.


Prototype 6.19 — Aryadne Level 2 heart-shaped ahoge
- Restored Aryadne's heart-shaped hair tuft to all four Level 2 full-frame sprites.
- The tuft uses dark purple hair with magenta highlights.
- Bar pixels remain in front wherever the tuft intersects the bar line.
- Level 2 body/physique, pose, scale, scene placement, foot position, machine,
  animation selection, and all other game logic are unchanged.
- Level 1 sprites are unchanged.


Prototype 6.20 — Independent Aryadne training
- Integrated Aryadne Level 1 and Level 2 four-frame full-canvas sprite sets.
- Aryadne now selects her sprite level from ariadne.level, not Gambit's athlete.level.
- Added a second bottom information panel with separate stamina, level progress,
  pause/resume, and 20x level-speed testing controls.
- Added an independent Aryadne stamina/training/animation update loop. Her stamina
  drains separately and low stamina slows her own four-frame cycle.
- Honking selects the nearest trainer within that trainer's own interaction radius.
  A successful honk restores 25 stamina to only that trainer; the other is untouched.
- Aryadne's current visual level cap is Level 2 until further sprite sets are supplied.
- Gambit's original update, progression, five-level artwork, and controls remain intact.


Prototype 6.21 — Aryadne Level 3 integration
- Added four complete Level-3 sprites: top, lowering, bottom, rising.
- All four L3 frames use 1672 x 941 canvases and identical visible bounds
  (969,507)–(1344,849), matching the existing Level-1/Level-2 sprite placement.
- The rack uprights remain at a consistent height across the four L3 poses;
  the barbell changes height as part of the bench-press animation.
- Aryadne now progresses independently from Level 1 to 2 and then Level 3.
  Per-level progress resets when Level 2 unlocks, so she can earn Level 3.
- drawRightBenchpress selects the L1, L2, or L3 four-frame sprite set using
  Aryadne's own level state.
- Gambit's systems, Aryadne's independent stamina/honk interaction, and the
  existing collision geometry/Y-layering were not changed.
- Note: the generated L3 artwork is stylistically consistent with L2 but
  re-illustrates some equipment details; it is not a pixel-identical copy of
  every machine pixel from L2.


Prototype 6.22 — Level 3 edge and equipment consistency pass
- Replaced four Level-3 sprites with the cleaned four-panel sheet.
- Checkerboard background removed and transparent PNG edges cleaned.
- All four full-canvas sprites share identical bounds (969,507)-(1344,849).
- Level 1/2 sprites, index.html, progression, stamina, honk targeting, and animation logic unchanged.


PROTOTYPE 6.24 — ARYADNE LEVEL 4
- Added four approved medium-definition Level-4 complete-pose sprites.
- Aryadne's maximum visual level is now 4 and Level 4 is selected independently from her level state.
- Levels 1–3 and their art remain unchanged.
- Gambit, stamina, independent honking, progression rates, pause controls, test-speed controls,
  collision and Y-layering are unchanged.


PROTOTYPE 6.25 — ARYADNE LEVEL 5
- Added four approved transparent Level-5 complete-pose sprites.
- Aryadne's maximum visual level is now 5; Level 5 is selected from her independent level state.
- Levels 1–4 and their art remain unchanged.
- Gambit, stamina, independent honking, progression rates, pause controls, test-speed controls,
  collision and Y-layering are unchanged.
- The requested L1/L2 weight-plate reduction is deferred; the original assets are retained because
  the automated edit trials caused visible artifacts.


PROTOTYPE 6.26 — MATCHED STAMINA SLOWDOWN + GAMBIT LEVEL CAP
- Aryadne's bench-press animation now uses the same stamina scaling as Gambit's lift:
  the upward/pushing phase duration is 1 / (1.55 * stamina / 100). At lower stamina,
  her rising phase slows proportionally; lowering and hold phases retain fixed timing.
  Her four complete sprites, independent stamina, honk targeting and progression remain separate.
- Aryadne continues to spend 16 stamina per completed four-pose rep and rests at the top
  when exhausted until a nearby honk restores stamina.
- Gambit now has maxLevel=5. Long-term progress stops at Level 5, the progress meter fills
  to 100%, and the HUD displays MAX / MAX LEVEL · LVL 5. The 20x test toggle cannot exceed
  Level 5. His existing Level 1–5 artwork and animation remain unchanged.


Prototype 6.27 — Aryadne animation timing correction
- Replaced the independent elapsed-cycle timing with a phase-based state machine.
- Aryadne now uses the same 1.55-unit/s stamina-scaled lifting speed, continuous 16-stamina-per-full-rep drain, and 1.60-unit/s lowering speed as Gambit.
- Added a visible 0.18-second bottom hold and retained the 0.20-second top hold.
- The transitional frames remain visible for the actual movement duration; no 0.08-second bottom-frame flash remains.
- If stamina runs out mid-lift, Aryadne lowers safely and waits at the bottom for a honk.
- Pause/resume freezes and restores the current animation phase. A honk restarts an exhausted Aryadne from the bottom position.
- All sprite assets, levels, Gambit's mechanics, and world/collision data are otherwise unchanged.


Prototype 6.28 — Aryadne balanced pose timing
- Top hold increased to 0.65 s; bottom hold increased to 0.65 s.
- Lowering phase sped up to 2.00 progress units/s (about 0.50 s per full stroke).
- Rising phase uses 2.10 base progress units/s with a bounded stamina factor (0.65–1.00), preserving a visible low-stamina slowdown without letting the rising pose dominate the cycle.
- Initial state now begins in the top hold; honk recovery begins with the full bottom hold.
- Gambit's timings and mechanics are unchanged.


PROTOTYPE 6.30 — SILVER-HAIRED TREADMILL RUNNER (VISUAL PASS)\n- Added the silver-haired runner as a separate transparent four-frame sprite loop on the existing right treadmill.\n- Uses the approved reversed playback order (source frames 4, 3, 2, 1) at 180 ms per frame.\n- Runner is placed at x=1267, y=166, 254 x 289 px, aligned to the right treadmill in the 1672 x 941 gym scene.\n- The treadmill and gym background remain the original static assets.\n- Visual-only: no new stamina, progression, honk targeting, HUD or controls were added.\n- Gambit and Aryadne assets, mechanics, animation, stamina and training UI are unchanged.\n

PROTOTYPE 6.31 — SILVER RUNNER ANIMATION REPLACEMENT
- Replaced the earlier undersized runner sprites with the verified four-frame running animation supplied in the RAR archive.
- Extracted the runner from the close-up GIF and composited her onto the existing 1672 x 941 game scene as four transparent full-scene layers.
- Preserved the supplied frame order and 180 ms per frame (720 ms loop).
- Matched the runner's scale and foot placement to the right treadmill in the existing game background; the treadmill and other gym equipment remain unchanged.
- Rendering now draws each transparent runner layer at the full canvas size; depth sorting remains at sortY 455.
- Visual-only change: no stamina, progression, honk targeting, HUD, controls, or other character mechanics were changed.
- Previous four small runner sprites are preserved as silver_runner_old_01.png through silver_runner_old_04.png; the original GIF is retained as silver_runner_source_4frame.gif.


PROTOTYPE 6.33 — SILVER RUNNER FULL-BODY EXTRACTION
- Replaced only the four Silver Runner transparent scene layers.
- Restored the original Prototype 6.31 character scale and world anchor (0.49 extraction scale).
- Kept the entire hair/head silhouette and both shoes in every frame.
- Removed the previous connected-component pruning/erosion that discarded detached foot pixels.
- Animation order and 180 ms frame timing unchanged.
- All other game assets, mechanics, collision data, and characters unchanged.


PROTOTYPE 6.43 — ARYA GAMEPLAY INTEGRATION
- Promoted the silver-haired treadmill runner to a third independent trainer named Arya.
- Added independent stamina, five-level progression, pause/resume and 20x level-speed testing.
- Running drains 7 stamina points per second; a nearby honk restores 25 to the nearest trainer only.
- Level progress follows the shared stamina thresholds: 2%/s at 50–100%, 1%/s at 25–49%, none below 25%.
- Arya's four-frame running cycle slows with stamina and stops when exhausted or paused.
- Added a dedicated Arya HUD panel and level-up/honk feedback.
- Existing Gambit and Aryadne systems and art are unchanged. Arya currently uses one four-frame art set across all five gameplay levels.


PROTOTYPE 6.44 — ARYA LEVEL 2 SPRITE SET
- Added a four-frame Level 2 running sprite set for Arya.
- Level 2 art automatically activates when Arya reaches level 2; Level 1 art remains active before that.
- Four full-canvas sprites use the same frame index and 180 ms timing as the Level 1 cycle.
- Sprite footprint is aligned to the existing Level 1 character position and scale.


PROTOTYPE 6.45 — ARYA LEVEL 2 EDGE CLEANUP
- Removed black matte fringe / isolated specks from all four Level 2 running sprites.
- Character pose, position, scale, frame order and gameplay remain unchanged.

PROTOTYPE 6.46 — ARYA LEVEL 2 EDGE DEFRINGE
- Corrected dark matte color contamination along the outer edges of all four Level 2 frames without changing alpha silhouette or placement.


PROTOTYPE 6.47 — ARYA LEVEL 2 MUSCULAR REVISION
- Replaced all four Level 2 running sprites with a more muscular art pass.
- Removed detached sprite-sheet artifacts and retained transparent sprite layers.
- Preserved original canvas dimensions, per-frame sprite footprint, position and 180ms timing.
- Gameplay mechanics and Level 1 art remain unchanged.


PROTOTYPE 6.48 — ARYA LEVEL 2 FRAME 2/3 PROPORTION FIX
- Reworked only Level 2 frames 2 and 3 to match frame 1's exact 130x294 sprite footprint and placement.
- Frames 1 and 4 remain byte-for-byte unchanged.
- Animation timing/order and gameplay unchanged.


PROTOTYPE 6.49 — ARYA LEVEL 2 FRAME 2/3 ANATOMY MATCH
- Replaced frames 2 and 3 with newly generated poses using consistent Level 2 anatomy and art style.
- Frames 1 and 4 remain untouched.
- Frames 2 and 3 use the same 130x294 footprint and placement as frame 1.
- Animation timing/order and gameplay unchanged.


PROTOTYPE 6.50 — ARYA LEVEL 2 FRAME 2/3 WIDTH BALANCE
- Frame 2 widened 13%; frame 3 narrowed 12%.
- Frames 1 and 4 untouched; vertical scale and animation timing preserved.
- Gameplay unchanged.


PROTOTYPE 6.51 — ARYA LEVEL 2 APPROVED FRAMES INTEGRATED
- Integrated approved final artwork into Level 2.
- Replaced only frames 2 and 3 with clean transparent cutouts from the approved sheet.
- Preserved approved proportions; 294px sprite height and common horizontal center anchor.
- Frames 1 and 4 untouched; frame order and 180ms timing unchanged.
- No gameplay mechanics changed.


PROTOTYPE 6.57 — ARYA LEVEL 5 RUN CYCLE
- Added the approved three-frame Arya Level 5 running sprite set.
- Replaced Level 5 frame 1 with the latest user-approved transparent image.
- Frames 2 and 3 are unchanged.
- Level 5 automatically switches to its own three-frame set; Levels 1–4 remain unchanged.
- Existing 180 ms animation timing and stamina-dependent speed are preserved.

PROTOTYPE 6.72 — LEVEL-BASED STAMINA PRESSURE + SCORE
- Stamina consumption now increases by 20% for each level above Level 1:
  Level 1 = 1.0x, Level 2 = 1.2x, Level 3 = 1.4x, Level 4 = 1.6x, Level 5 = 1.8x.
- Applied to Gambit's stamina cost per lift, Aryadne's stamina cost per lift,
  and Arya's continuous treadmill stamina drain. Existing exercise-specific mechanics
  and base drain values are unchanged.
- Replaced elapsed-time scoring with level-based points per second for each active,
  non-exhausted trainer: Level 1 = 1, Level 2 = 2, Level 3 = 4, Level 4 = 8,
  Level 5 = 16 points per second.
- Paused and exhausted trainers do not generate points. Scores accumulate fractionally
  during play and are rounded down for the game-over display and high-score comparison.
- Uses a new localStorage high-score key so the old time-based high score is not
  incorrectly compared against the new points-based scoring system.
- No sprite, animation, collision, movement, or layout changes.
