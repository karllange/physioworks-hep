# Exercise drawings still needed

Last updated 2026-12-23. **388 drawings**: 6 redraws of wrong pictures, then 382 new ones. **388 done; 0 remaining.** All 647 active exercises now have a drawing.

Grok image generation is approved for these drawings (the illustration exception in `AGENTS.md`), as is any other image tool the project allows. Paste only the prompts from this repo: never patient details, patient photos, or a real person's likeness. Grok makes the image only; a person or an approved agent checks each drawing against the prompt and commits it.

The full prompt for every drawing is already written in `docs/asset_batches/` (batch 19, 20, 21, and 22). This page says what to draw first, how each file must look, and how to put finished drawings on the site. The table's last column says which batch file and number holds each prompt.

## Style (every drawing)

- Clean navy blue line art (#1A365D) on a plain white background (#FFFFFF). Light shading only.
- Square, 1:1, at least 1024 x 1024 pixels. PNG.
- One adult figure in a plain navy t-shirt and shorts and white sneakers. No logos, no text, no labels, no background scenery, no real person's likeness.
- Show the start and the finish of the movement. Either two frames side by side in one image, or two separate files (see file names below). Use a simple arrow for the direction of movement.
- Match the existing drawings in `assets/` (for example `assets/knee-101.webp`) for line weight and figure style.
- Only the equipment the prompt names (band, dumbbell, step, ball). Bands are drawn as a single line with an anchor point.

Tips by type:
- **Vestibular** (eye and head exercises): show the head and shoulders large, a small target card held at arm's length, and a curved arrow for the head turn. The eyes stay on the target.
- **Plyometric and agility**: show takeoff and landing, with a motion arrow along the path.
- **Stretch**: show the held position, with a small arrow for the direction of the stretch.
- **Passive ROM**: show what does the moving (the other hand, a strap, a table slide).

## File names

Name each file after the exercise ID in the table, all lowercase:

- One image with both frames: `pull-ups.png`
- Two images: `pull-ups-start.png` and `pull-ups-finish.png`

## Putting drawings on the site (whoever commits)

1. Put the PNG files in a folder named `raw_grok_outputs/` at the top of the repo. It is not committed; the folder name is historical and the script expects it.
2. Run `python3 scripts/optimize_assets.py`. It turns each file into an 800 x 800 WebP in `assets/`, finds the exercise by its ID, and sets `photos`, `image_url`, and `image_status: "active"` in `exercises.json`.
3. Run `python3 scripts/build_drawing_fit.py` so the pages crop each drawing correctly.
4. Open the builder, search the exercise, and check the drawing matches the instructions. Tick it in the table below.
5. Remove the finished IDs from `docs/asset_gaps.md` and `missing-illustrations-queue.json`, then open a pull request from an approved branch (`antigravity/*`, `feat/*`, `fix/*`, `docs/*`, `cursor/*`). Drawings and `exercises.json` changes can auto-merge under AGENTS.md once the review passes.

Check every drawing against its instructions before committing. A wrong picture is worse than the placeholder: five of the redraws below were drawings of the wrong exercise.

## 1. Redraws first (6)

These have a drawing on the site that shows the wrong movement. The reason is in batch 19 under "Redraws".

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 1 | [x] | `shld-403` | Sleeper Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #1 |
| 2 | [x] | `hand-101` | Tendon Glides | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #2 |
| 3 | [x] | `seated-internal-rotation-external-rotation` | Seated Hip Internal and External Rotation | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #3 |
| 4 | [x] | `band-resisted-seated-internal-rotation-external-rotation` | Seated Hip Rotation with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #4 |
| 5 | [x] | `rolling-patterns` | Rolling Patterns | 3 | Core | Active ROM | batch_19_dec_2026_review.md #5 |
| 6 | [x] | `hand-102` | Finger Spread | 1 | Hand | Active ROM | batch_19_dec_2026_review.md |

## 2. Used in Dr. Carson protocols or the Starter 50 (2)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 7 | [x] | `shoulder-flexion-dumbbell` | Standing Shoulder Flexion with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #9 |
| 8 | [x] | `countermovement-jump` | Squat Jump (Countermovement Jump) | 5 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #53 |

## 3. Phases 1 to 3 (259)

Most patients are in these phases, so these get seen the most.

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 9 | [x] | `ankle-alphabet` | Ankle Alphabet | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #61 |
| 10 | [x] | `ankle-inversion-eversion-arom` | Ankle Inversion and Eversion AROM | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #60 |
| 11 | [x] | `ankle-towel-calf-stretch` | Long-Sitting Calf Stretch with Towel | 1 | Ankle | Stretch | batch_19_dec_2026_review.md #63 |
| 12 | [x] | `plantar-fascia-ball-roll` | Plantar Fascia Roll with Small Ball | 1 | Ankle | Passive ROM | batch_20_dec_2026_review_2.md #1 |
| 13 | [x] | `seated-heel-raise` | Seated Heel Raise | 1 | Ankle | Resistance | batch_20_dec_2026_review_2.md #2 |
| 14 | [x] | `seated-plantar-fascia-stretch` | Seated Plantar Fascia Stretch | 1 | Ankle | Stretch | batch_20_dec_2026_review_2.md #3 |
| 15 | [x] | `toe-yoga` | Toe Yoga | 1 | Ankle | Active ROM | batch_20_dec_2026_review_2.md #4 |
| 16 | [x] | `corner-balance-feet-together-eo` | Corner Balance, Feet Together, Eyes Open | 1 | Balance | Balance | batch_20_dec_2026_review_2.md #13 |
| 17 | [x] | `staggered-stance-weight-shift` | Staggered Stance Weight Shift | 1 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #54 |
| 18 | [x] | `diaphragmatic-breathing` | Belly Breathing | 1 | Core | Active ROM | batch_22_dec_2026_clinical_audit.md #43 |
| 19 | [x] | `elbow-flexion-stretch-assisted` | Assisted Elbow Bend Stretch | 1 | Elbow/Wrist | Passive ROM | batch_22_dec_2026_clinical_audit.md #34 |
| 20 | [x] | `elbow-extension-stretch-towel` | Elbow Straightening Stretch on Towel | 1 | Elbow/Wrist | Passive ROM | batch_22_dec_2026_clinical_audit.md #33 |
| 21 | [x] | `elbow-forearm-rotation-arom` | Forearm Pronation and Supination AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #22 |
| 22 | [x] | `median-nerve-glide-hand` | Median Nerve Glide at the Wrist | 1 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #35 |
| 23 | [x] | `wrist-flexion-extension-arom` | Wrist Bends Up and Down | 1 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #27 |
| 24 | [x] | `wrist-isometric-extension` | Wrist Extension Hold | 1 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #29 |
| 25 | [x] | `wrist-isometric-flexion` | Wrist Flexion Hold | 1 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #30 |
| 26 | [x] | `wrist-deviation-arom` | Wrist Radial and Ulnar Deviation AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #28 |
| 27 | [x] | `hand-finger-lifts-table` | Finger Lifts off Table | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #7 |
| 28 | [x] | `hand-dip-blocking` | Fingertip Bend with Joint Blocked (FDP) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #1 |
| 29 | [x] | `hand-fist-arom` | Make a Fist and Open (Finger AROM) | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #37 |
| 30 | [x] | `hand-pip-blocking` | Middle Joint Bend with Knuckle Blocked | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #2 |
| 31 | [x] | `hand-mirror-therapy` | Mirror Hand Movements | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #26 |
| 32 | [x] | `hand-overhead-fist-pump` | Overhead Fist Pumps | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #24 |
| 33 | [x] | `hand-pick-up-small-objects` | Pick Up Small Objects | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #17 |
| 34 | [x] | `hand-place-and-hold-fist` | Place and Hold Fist | 1 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #11 |
| 35 | [x] | `hand-fds-isolation` | Single Finger Bend, Other Fingers Held Straight (FDS) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #3 |
| 36 | [x] | `hand-tabletop-lumbrical` | Tabletop Hand (Bend Big Knuckles, Fingers Straight) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #6 |
| 37 | [x] | `hand-texture-desensitization` | Texture Rub for Sensitive Skin | 1 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #22 |
| 38 | [x] | `hand-thumb-opposition-arom` | Thumb Opposition AROM | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #35 |
| 39 | [x] | `hand-thumb-abduction-arom` | Thumb Out and Up (Abduction AROM) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #5 |
| 40 | [x] | `hand-thumb-ip-blocking` | Thumb Tip Bend with Joint Blocked | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #4 |
| 41 | [x] | `hooklying-iso-hip-flexion` | Hooklying Isometric Hip Flexion | 1 | Hip | Resistance | batch_20_dec_2026_review_2.md #56 |
| 42 | [x] | `supine-hip-rotation-arom` | Supine Hip Internal and External Rotation | 1 | Hip | Active ROM | batch_20_dec_2026_review_2.md #57 |
| 43 | [x] | `seated-heel-slide-towel` | Long-Sitting Heel Slide with Towel | 1 | Knee | Assisted ROM | batch_20_dec_2026_review_2.md #81 |
| 44 | [x] | `seated-knee-extension-stretch-chair` | Seated Knee Extension Stretch with Chair | 1 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #82 |
| 45 | [x] | `knee-heel-prop` | Supine Heel Prop (Knee Extension Stretch) | 1 | Knee | Passive ROM | batch_19_dec_2026_review.md #43 |
| 46 | [x] | `supine-short-arc-quad` | Supine Short Arc Quad | 1 | Knee | Resistance | batch_20_dec_2026_review_2.md #83 |
| 47 | [x] | `cat-cow-childs-pose` | Cat-Cow to Child's Pose | 1 | Low back | Active ROM | batch_20_dec_2026_review_2.md #112 |
| 48 | [x] | `childs-pose-sidebend` | Child's Pose with Side Bend | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #113 |
| 49 | [x] | `log-roll-bed-mobility` | Log Roll to Sit | 1 | Low back | Active ROM | batch_22_dec_2026_clinical_audit.md #47 |
| 50 | [x] | `seated-flexion-stretch-ball` | Seated Flexion Stretch with Ball | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #114 |
| 51 | [x] | `lumbar-seated-trunk-rotation-arom` | Seated Trunk Rotation AROM | 1 | Low back | Active ROM | batch_19_dec_2026_review.md #71 |
| 52 | [x] | `standing-lumbar-flexion-counter` | Standing Lumbar Flexion Stretch at Counter | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #115 |
| 53 | [x] | `lumbar-standing-side-glide` | Standing Side Glide at Wall | 1 | Low back | Assisted ROM | batch_22_dec_2026_clinical_audit.md #44 |
| 54 | [x] | `thor-seated-extension-chair` | Seated Thoracic Extension over Chair | 1 | Mid back | Active ROM | batch_19_dec_2026_review.md #73 |
| 55 | [x] | `cerv-isometric-extension` | Cervical Isometric Extension | 1 | Neck | Resistance | batch_19_dec_2026_review.md #66 |
| 56 | [x] | `cerv-isometric-flexion` | Cervical Isometric Flexion | 1 | Neck | Resistance | batch_19_dec_2026_review.md #65 |
| 57 | [x] | `cerv-isometric-rotation` | Cervical Isometric Rotation | 1 | Neck | Resistance | batch_19_dec_2026_review.md #68 |
| 58 | [x] | `cerv-isometric-sidebend` | Cervical Isometric Side Bend | 1 | Neck | Resistance | batch_19_dec_2026_review.md #67 |
| 59 | [x] | `lower-cervical-upper-thoracic-stretch` | Standing Lower Neck and Upper Back Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #28 |
| 60 | [x] | `scm-stretch` | Sternocleidomastoid Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #29 |
| 61 | [x] | `supine-chin-tuck` | Supine Chin Tuck | 1 | Neck | Active ROM | batch_20_dec_2026_review_2.md #30 |
| 62 | [x] | `suboccipital-release-ball` | Supine Suboccipital Release with Tennis Ball | 1 | Neck | Passive ROM | batch_20_dec_2026_review_2.md #31 |
| 63 | [x] | `iso-shoulder-abduction-wall` | Isometric Shoulder Abduction at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #122 |
| 64 | [x] | `iso-shoulder-extension-wall` | Isometric Shoulder Extension at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #123 |
| 65 | [x] | `iso-shoulder-er` | Isometric Shoulder External Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #124 |
| 66 | [x] | `iso-shoulder-flexion-wall` | Isometric Shoulder Flexion at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #125 |
| 67 | [x] | `iso-shoulder-ir` | Isometric Shoulder Internal Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #126 |
| 68 | [x] | `seated-shoulder-abduction-towel-slide` | Seated Shoulder Abduction Towel Slide | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #127 |
| 69 | [x] | `pulley-shoulder-flexion` | Seated Shoulder Flexion with Pulley | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #128 |
| 70 | [x] | `wall-slide-shoulder-flexion-towel` | Shoulder Flexion Wall Slide with Towel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #129 |
| 71 | [x] | `table-lean-shoulder-flexion` | Standing Shoulder and Trunk Flexion at Table | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #132 |
| 72 | [x] | `standing-shoulder-er-dowel` | Standing Shoulder External Rotation with Dowel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #130 |
| 73 | [x] | `wall-walk-shoulder-flexion` | Standing Shoulder Flexion Wall Walk | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #131 |
| 74 | [x] | `supine-chest-stretch` | Supine Chest Stretch with Elbows Bent | 1 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #133 |
| 75 | [x] | `supine-flexion-hands-clasped` | Supine Shoulder Flexion with Hands Clasped | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #135 |
| 76 | [x] | `shoulder-table-slide-flexion` | Table Slide Shoulder Flexion | 1 | Shoulder | Assisted ROM | batch_19_dec_2026_review.md #6 |
| 77 | [x] | `brock-string` | Brock String | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #172 |
| 78 | [x] | `vor-x1-seated` | Gaze Stabilization (VOR x1), Seated | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #173 |
| 79 | [x] | `liberatory-maneuver` | Liberatory (Semont) Maneuver, Posterior Canal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #174 |
| 80 | [x] | `pencil-pushups` | Pencil Push-Ups | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #175 |
| 81 | [x] | `saccades-diagonal` | Saccades, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #176 |
| 82 | [x] | `saccades-horizontal` | Saccades, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #177 |
| 83 | [x] | `saccades-vertical` | Saccades, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #178 |
| 84 | [x] | `habituation-seated-fold-over` | Seated Fold-Over Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #179 |
| 85 | [x] | `habituation-head-nods` | Seated Head Nods Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #180 |
| 86 | [x] | `habituation-head-turns` | Seated Head Turns Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #181 |
| 87 | [x] | `habituation-nose-to-knee` | Seated Nose to Knee Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #182 |
| 88 | [x] | `self-epley` | Self-Epley Maneuver | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #183 |
| 89 | [x] | `smooth-pursuit-diagonal` | Smooth Pursuit, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #184 |
| 90 | [x] | `smooth-pursuit-horizontal` | Smooth Pursuit, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #185 |
| 91 | [x] | `smooth-pursuit-vertical` | Smooth Pursuit, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #187 |
| 92 | [x] | `habituation-supine-to-sidelying` | Supine to Sidelying Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #188 |
| 93 | [x] | `ankle-dorsiflexion-band` | Band Ankle Dorsiflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #56 |
| 94 | [x] | `ankle-eversion-band` | Band Ankle Eversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #59 |
| 95 | [x] | `ankle-inversion-band` | Band Ankle Inversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #58 |
| 96 | [x] | `ankle-plantarflexion-band` | Band Ankle Plantarflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #57 |
| 97 | [x] | `knee-to-wall-ankle-mobility` | Knee to Wall Ankle Stretch | 2 | Ankle | Active ROM | batch_22_dec_2026_clinical_audit.md #50 |
| 98 | [x] | `standing-calf-stretch-step` | Standing Calf Stretch on Step | 2 | Ankle | Stretch | batch_20_dec_2026_review_2.md #5 |
| 99 | [x] | `corner-balance-feet-together-ec` | Corner Balance, Feet Together, Eyes Closed | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #14 |
| 100 | [x] | `romberg-to-tandem` | Romberg to Tandem Stance Progression | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #15 |
| 101 | [x] | `semi-tandem-corner-eo` | Semi-Tandem Corner Balance, Eyes Open | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #16 |
| 102 | [x] | `tandem-stance` | Tandem Stance | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #17 |
| 103 | [x] | `abdominal-press-ball` | Abdominal Press into Ball | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #36 |
| 104 | [x] | `hooklying-march-and-lower` | Hooklying Sequential Leg March and Lower | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #37 |
| 105 | [x] | `quadruped-arm-lift` | Quadruped Alternating Arm Lift | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #38 |
| 106 | [x] | `supine-9090-bracing` | Supine 90/90 Abdominal Bracing | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #39 |
| 107 | [x] | `supine-9090-toe-touch` | Supine 90/90 Alternating Toe Touch | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #40 |
| 108 | [x] | `forearm-assisted-rotation-hammer` | Assisted Forearm Rotation Stretch with Hammer | 2 | Elbow/Wrist | Stretch | batch_22_dec_2026_clinical_audit.md #31 |
| 109 | [x] | `elbow-bicep-curl-band` | Band Bicep Curl | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #24 |
| 110 | [x] | `elbow-tricep-pushdown-band` | Band Tricep Pushdown | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #26 |
| 111 | [x] | `wrist-extension-band` | Band Wrist Extension | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #32 |
| 112 | [x] | `wrist-flexion-band` | Band Wrist Flexion | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #31 |
| 113 | [x] | `wrist-dart-throwers-motion` | Dart Thrower's Wrist Motion | 2 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #28 |
| 114 | [x] | `radial-nerve-glide` | Radial Nerve Glide | 2 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #36 |
| 115 | [x] | `standing-median-nerve-glide` | Standing Median Nerve Glide | 2 | Elbow/Wrist | Active ROM | batch_20_dec_2026_review_2.md #49 |
| 116 | [x] | `wrist-flexor-stretch` | Wrist Flexor Stretch | 2 | Elbow/Wrist | Stretch | batch_19_dec_2026_review.md #27 |
| 117 | [x] | `wrist-prayer-stretch` | Wrist Prayer Stretch | 2 | Elbow/Wrist | Stretch | batch_20_dec_2026_review_2.md #50 |
| 118 | [x] | `hand-passive-pip-extension` | Assisted Finger Straightening Stretch | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #9 |
| 119 | [x] | `hand-passive-composite-flexion` | Assisted Full Fist Stretch | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #8 |
| 120 | [x] | `hand-card-turning` | Card Turning | 2 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #19 |
| 121 | [x] | `hand-finger-extension-band` | Finger Extension with Rubber Band | 2 | Hand | Resistance | batch_19_dec_2026_review.md #34 |
| 122 | [x] | `hand-sensory-reeducation` | Name the Object with Eyes Closed | 2 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #23 |
| 123 | [x] | `hand-finger-adduction-putty` | Putty Finger Squeeze (Side to Side) | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #14 |
| 124 | [x] | `hand-key-pinch-putty` | Putty Key Pinch | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #12 |
| 125 | [x] | `hand-putty-pinch` | Putty Pinch (Pad to Pad) | 2 | Hand | Resistance | batch_19_dec_2026_review.md #36 |
| 126 | [x] | `hand-tripod-pinch-putty` | Putty Three-Finger Pinch | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #13 |
| 127 | [x] | `rice-bucket` | Rice Bucket Hand Exercises | 2 | Hand | Resistance | batch_20_dec_2026_review_2.md #54 |
| 128 | [x] | `hand-scar-massage` | Scar Massage | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #25 |
| 129 | [x] | `hand-thumb-c-stability` | Thumb "C" Hold with Index Push | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #15 |
| 130 | [x] | `hand-web-space-stretch` | Thumb Web Space Stretch | 2 | Hand | Stretch | batch_22_dec_2026_clinical_audit.md #10 |
| 131 | [x] | `bridge-ball-between-knees` | Bridge with Ball Between Knees | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #58 |
| 132 | [x] | `hooklying-clamshell-band` | Hooklying Clamshell with Band | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #60 |
| 133 | [x] | `seated-piriformis-stretch` | Seated Piriformis Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #61 |
| 134 | [x] | `side-stepping-counter` | Side Stepping with Counter Support | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #62 |
| 135 | [x] | `sidelying-reverse-clamshell` | Sidelying Reverse Clamshell | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #63 |
| 136 | [x] | `hip-abduction-standing-arom` | Standing Hip Abduction | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #39 |
| 137 | [x] | `hip-flexion-band-standing` | Standing Hip Flexion with Band | 2 | Hip | Resistance | batch_19_dec_2026_review.md #38 |
| 138 | [x] | `standing-hip-flexor-stretch` | Standing Hip Flexor Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #64 |
| 139 | [x] | `standing-itb-stretch` | Standing IT Band Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #65 |
| 140 | [x] | `supine-butterfly-stretch` | Supine Butterfly Groin Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #66 |
| 141 | [x] | `supine-itb-stretch-strap` | Supine IT Band Stretch with Strap | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #67 |
| 142 | [x] | `supine-pelvic-floor-stretch` | Supine Pelvic Floor Stretch (Happy Baby) | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #68 |
| 143 | [x] | `supine-piriformis-stretch-leg-straight` | Supine Piriformis Stretch with Leg Straight | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #69 |
| 144 | [x] | `supine-piriformis-stretch-heel-to-hip` | Supine Piriformis Stretch, Knee to Opposite Shoulder | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #70 |
| 145 | [x] | `walking-program` | Walking Program | 2 | Hip | Gait and cardio | batch_22_dec_2026_clinical_audit.md #58 |
| 146 | [x] | `knee-hamstring-curl-band-seated` | Seated Hamstring Curl with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #46 |
| 147 | [x] | `knee-extension-band-seated` | Seated Knee Extension with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #45 |
| 148 | [x] | `sit-to-stand` | Sit to Stand | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #84 |
| 149 | [x] | `squat-to-chair` | Squat with Chair Touch | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #85 |
| 150 | [x] | `stair-training` | Stair Climbing Practice | 2 | Knee | Gait and cardio | batch_22_dec_2026_clinical_audit.md #56 |
| 151 | [x] | `standing-hamstring-stretch-step` | Standing Hamstring Stretch on Step | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #86 |
| 152 | [x] | `standing-quad-stretch` | Standing Quadriceps Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #87 |
| 153 | [x] | `standing-quad-stretch-chair` | Standing Quadriceps Stretch with Chair | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #88 |
| 154 | [x] | `supine-hamstring-stretch` | Supine Hamstring Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #89 |
| 155 | [x] | `supine-hamstring-stretch-strap` | Supine Hamstring Stretch with Strap | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #90 |
| 156 | [x] | `heel-prop-with-weight` | Supine Knee Extension Stretch with Weight | 2 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #91 |
| 157 | [x] | `prone-femoral-nerve-glide` | Prone Femoral Nerve Glide | 2 | Low back | Active ROM | batch_22_dec_2026_clinical_audit.md #45 |
| 158 | [x] | `seated-slump-nerve-glide` | Seated Slump Nerve Glide (Slider) | 2 | Low back | Active ROM | batch_20_dec_2026_review_2.md #117 |
| 159 | [x] | `ql-stretch-chair` | Standing Quadratus Lumborum Stretch with Chair | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #118 |
| 160 | [x] | `supine-sciatic-nerve-glide` | Supine Sciatic Nerve Glide | 2 | Low back | Active ROM | batch_20_dec_2026_review_2.md #119 |
| 161 | [x] | `seated-thoracic-extension-overhead-reach` | Seated Thoracic Extension with Overhead Reach | 2 | Mid back | Active ROM | batch_20_dec_2026_review_2.md #170 |
| 162 | [x] | `standing-l-stretch-counter` | Standing L Stretch at Counter | 2 | Mid back | Stretch | batch_20_dec_2026_review_2.md #171 |
| 163 | [x] | `seated-cervical-rotation-towel` | Seated Assisted Cervical Rotation with Towel | 2 | Neck | Assisted ROM | batch_20_dec_2026_review_2.md #32 |
| 164 | [x] | `band-er-scapular-retraction` | Band External Rotation with Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #136 |
| 165 | [x] | `band-scapular-retraction` | Band Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #137 |
| 166 | [x] | `shoulder-abduction-band` | Band Shoulder Abduction | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #11 |
| 167 | [x] | `shoulder-flexion-band` | Band Shoulder Flexion | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #8 |
| 168 | [x] | `corner-pec-stretch` | Corner Pec Major Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #138 |
| 169 | [x] | `corner-pec-minor-stretch` | Corner Pec Minor Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #139 |
| 170 | [x] | `shoulder-cross-body-stretch` | Cross-Body Shoulder Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #17 |
| 171 | [x] | `doorway-pec-stretch-120` | Doorway Pec Stretch at 120 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #140 |
| 172 | [x] | `doorway-pec-stretch-60` | Doorway Pec Stretch at 60 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #141 |
| 173 | [x] | `doorway-pec-stretch-90` | Doorway Pec Stretch at 90 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #142 |
| 174 | [x] | `shoulder-ir-arom-hand-behind-back` | Hand Behind Back Reach (Internal Rotation AROM) | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #15 |
| 175 | [x] | `quadruped-serratus-push` | Hands and Knees Shoulder Blade Push | 2 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #40 |
| 176 | [x] | `low-trap-setting-wall` | Low Trap Setting at Wall | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #143 |
| 177 | [x] | `sidelying-shoulder-abduction` | Sidelying Shoulder Abduction, Palm Forward | 2 | Shoulder | Active ROM | batch_20_dec_2026_review_2.md #144 |
| 178 | [x] | `shoulder-sidelying-er-arom` | Sidelying Shoulder External Rotation AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #13 |
| 179 | [x] | `standing-band-row` | Standing Band Row | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #145 |
| 180 | [x] | `standing-biceps-stretch-wall` | Standing Biceps Stretch at Wall | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #146 |
| 181 | [x] | `shoulder-abduction-arom` | Standing Shoulder Abduction AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #10 |
| 182 | [x] | `shoulder-extension-arom` | Standing Shoulder Extension AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #12 |
| 183 | [x] | `standing-shoulder-extension-dowel` | Standing Shoulder Extension with Dowel | 2 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #147 |
| 184 | [x] | `shoulder-flexion-arom` | Standing Shoulder Flexion AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #7 |
| 185 | [x] | `shoulder-supine-flexion-arom` | Supine Arm Raise (Active) | 2 | Shoulder | Active ROM | batch_22_dec_2026_clinical_audit.md #37 |
| 186 | [x] | `supine-band-horizontal-abduction` | Supine Band Horizontal Abduction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #148 |
| 187 | [x] | `shoulder-serratus-punch-dumbbell` | Supine Serratus Punch with Dumbbell | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #20 |
| 188 | [x] | `wall-push-up` | Wall Push-Up | 2 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #38 |
| 189 | [x] | `vor-x1-standing` | Gaze Stabilization (VOR x1), Standing | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #189 |
| 190 | [x] | `habituation-side-to-side` | Sidelying to Sidelying Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #191 |
| 191 | [x] | `standing-head-nods` | Standing Balance with Head Nods | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #192 |
| 192 | [x] | `standing-head-rotation` | Standing Balance with Head Turns | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #193 |
| 193 | [x] | `ball-circles-eyes-follow` | Standing Ball Circles with Eyes Following | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #194 |
| 194 | [x] | `habituation-supine-to-sit` | Supine to Long Sitting Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #195 |
| 195 | [x] | `vor-cancellation-seated` | VOR Cancellation, Seated | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #196 |
| 196 | [x] | `bent-knee-calf-raise` | Bent-Knee Calf Raise | 3 | Ankle | Resistance | batch_22_dec_2026_clinical_audit.md #51 |
| 197 | [x] | `plantar-fascia-heel-raise` | Heel Raise with Toes on Towel | 3 | Ankle | Resistance | batch_22_dec_2026_clinical_audit.md #52 |
| 198 | [x] | `ankle-seated-calf-raise-weight` | Seated Calf Raise with Weight | 3 | Ankle | Resistance | batch_19_dec_2026_review.md #62 |
| 199 | [x] | `standing-eccentric-heel-raise` | Standing Eccentric Heel Raise | 3 | Ankle | Resistance | batch_20_dec_2026_review_2.md #6 |
| 200 | [x] | `forward-t-balance` | Forward T Balance | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #23 |
| 201 | [x] | `four-square-stepping` | Four-Square Stepping | 3 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #55 |
| 202 | [x] | `floor-to-stand-transfer` | Getting Up from the Floor | 3 | Balance | Resistance | batch_22_dec_2026_clinical_audit.md #57 |
| 203 | [x] | `semi-tandem-corner-ec` | Semi-Tandem Corner Balance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #19 |
| 204 | [x] | `tandem-stance-foam` | Tandem Stance on Foam | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #20 |
| 205 | [x] | `tandem-stance-eyes-closed` | Tandem Stance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #21 |
| 206 | [x] | `walking-dual-task` | Walking While Counting | 3 | Balance | Gait and cardio | batch_22_dec_2026_clinical_audit.md #59 |
| 207 | [x] | `elbow-bicep-curl-dumbbell` | Bicep Curl with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #23 |
| 208 | [x] | `flexbar-twist` | FlexBar Twist (Tyler Twist) | 3 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #51 |
| 209 | [x] | `wrist-weight-shift-table` | Hand Weight Shifts on Table | 3 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #32 |
| 210 | [x] | `elbow-tricep-extension-dumbbell` | Overhead Tricep Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #25 |
| 211 | [x] | `wrist-deviation-hammer` | Radial and Ulnar Deviation with Hammer | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #33 |
| 212 | [x] | `wrist-flexion-dumbbell` | Wrist Curl (Flexion) with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #29 |
| 213 | [x] | `wrist-extension-dumbbell` | Wrist Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #30 |
| 214 | [x] | `hand-fasteners-practice` | Buttons, Zippers and Ties Practice | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #20 |
| 215 | [x] | `hand-clothespin-pinch` | Clothespin Pinch and Place | 3 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #16 |
| 216 | [x] | `hand-coin-translation` | Coin Palm to Fingertip | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #18 |
| 217 | [x] | `hand-nuts-bolts` | Nuts and Bolts Assembly | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #21 |
| 218 | [x] | `work-tool-simulation` | Tool Turning Practice | 3 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #67 |
| 219 | [x] | `backward-monster-walks` | Backward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #71 |
| 220 | [x] | `couch-stretch` | Couch Stretch | 3 | Hip | Stretch | batch_22_dec_2026_clinical_audit.md #48 |
| 221 | [x] | `forward-monster-walks` | Forward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #72 |
| 222 | [x] | `half-kneeling-hip-flexor-stretch-sidebend` | Half-Kneeling Hip Flexor Stretch with Side Bend | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #73 |
| 223 | [x] | `marching-bridge` | Marching Bridge | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #74 |
| 224 | [x] | `hip-extension-prone-ankle-weight` | Prone Hip Extension with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #42 |
| 225 | [x] | `side-lunge-adductor-stretch` | Side Lunge Adductor Stretch | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #75 |
| 226 | [x] | `hip-abduction-sidelying-ankle-weight` | Sidelying Hip Abduction with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #41 |
| 227 | [x] | `hip-adduction-band-standing` | Standing Hip Adduction with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #40 |
| 228 | [x] | `work-low-level-tolerance` | Kneeling and Crouching Tolerance | 3 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #65 |
| 229 | [x] | `knee-laq-ankle-weight` | Long Arc Quad with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #44 |
| 230 | [x] | `spanish-squat-hold` | Spanish Squat Hold | 3 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #49 |
| 231 | [x] | `knee-hamstring-curl-ankle-weight` | Standing Hamstring Curl with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #47 |
| 232 | [x] | `hip-hinge-dowel` | Hip Hinge with Dowel | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #120 |
| 233 | [x] | `prone-alternating-arm-leg-lift` | Prone Alternating Arm and Leg Lifts | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #121 |
| 234 | [x] | `seated-sciatic-nerve-tensioner` | Seated Sciatic Nerve Tensioner | 3 | Low back | Active ROM | batch_20_dec_2026_review_2.md #116 |
| 235 | [x] | `lumbar-band-trunk-rotation` | Standing Band Trunk Rotation | 3 | Low back | Resistance | batch_19_dec_2026_review.md #72 |
| 236 | [x] | `thor-prone-extension-lift` | Prone Upper Back Lift | 3 | Mid back | Resistance | batch_22_dec_2026_clinical_audit.md #46 |
| 237 | [x] | `quadruped-neck-reach` | Four-Point Neck Stability with Arm Reach | 3 | Neck | Resistance | batch_21_dec_2026_phase7.md #36 |
| 238 | [x] | `prone-cervical-extension-hold` | Prone Neck Extension Hold | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #33 |
| 239 | [x] | `quadruped-cervical-stabilization` | Quadruped Neck Stabilization | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #34 |
| 240 | [x] | `cerv-chin-tuck-head-lift` | Supine Chin Tuck with Head Lift | 3 | Neck | Resistance | batch_19_dec_2026_review.md #69 |
| 241 | [x] | `shoulder-band-chest-fly` | Band Chest Fly (Horizontal Adduction) | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #18 |
| 242 | [x] | `band-diagonal-horizontal-abduction` | Band Diagonal Horizontal Abduction | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #149 |
| 243 | [x] | `counter-push-up` | Counter Push-Up | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #39 |
| 244 | [x] | `prone-chest-stretch-chair` | Kneeling Chest and Lat Stretch on Chair | 3 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #150 |
| 245 | [x] | `work-overhead-tolerance` | Overhead Reach Tolerance | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #64 |
| 246 | [x] | `prone-t` | Prone T Raise (Horizontal Abduction) | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #151 |
| 247 | [x] | `prone-w` | Prone W Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #152 |
| 248 | [x] | `prone-y` | Prone Y Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #153 |
| 249 | [x] | `chair-press-up` | Seated Chair Press-Up | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #41 |
| 250 | [x] | `shoulder-shrugs-dumbbell` | Shoulder Shrugs with Dumbbells | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #19 |
| 251 | [x] | `shoulder-sidelying-er-dumbbell` | Sidelying Shoulder External Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #14 |
| 252 | [x] | `shoulder-sidelying-ir-dumbbell` | Sidelying Shoulder Internal Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #16 |
| 253 | [x] | `wall-ball-circles` | Standing Wall Ball Circles | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #154 |
| 254 | [x] | `wall-clock-band` | Wall Clock with Band | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #155 |
| 255 | [x] | `ball-toss-eye-tracking` | Ball Toss with Eye Tracking | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #197 |
| 256 | [x] | `corner-balance-feet-apart-ec-head-turns` | Corner Balance, Feet Apart, Eyes Closed with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #198 |
| 257 | [x] | `vor-x2-standing` | Gaze Stabilization (VOR x2), Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #199 |
| 258 | [x] | `imaginary-target-head-nod` | Remembered Target with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #200 |
| 259 | [x] | `imaginary-target-head-rotation` | Remembered Target with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #201 |
| 260 | [x] | `semi-tandem-corner-head-nods` | Semi-Tandem Corner Balance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #202 |
| 261 | [x] | `ball-diagonal-eyes-follow` | Standing Diagonal Ball Lift with Eyes Following | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #203 |
| 262 | [x] | `tandem-stance-head-nods` | Tandem Stance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #204 |
| 263 | [x] | `vor-cancellation-standing` | VOR Cancellation, Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #205 |
| 264 | [x] | `vor-walking` | Walking Gaze Stabilization | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #206 |
| 265 | [x] | `walk-turns` | Walking Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #207 |
| 266 | [x] | `walking-head-nods` | Walking with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #208 |
| 267 | [x] | `walking-head-turns` | Walking with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #209 |

## 4. Phases 4 to 7 (121)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 268 | [x] | `single-leg-calf-raise` | Single-Leg Calf Raise | 4 | Ankle | Resistance | batch_20_dec_2026_review_2.md #7 |
| 269 | [x] | `weighted-calf-raise` | Weighted Calf Raise | 4 | Ankle | Resistance | batch_20_dec_2026_review_2.md #10 |
| 270 | [x] | `backward-tandem-walking` | Backward Tandem Walking | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #22 |
| 271 | [x] | `reactive-multidirectional-step` | Reactive Multidirectional Step | 4 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #70 |
| 272 | [x] | `single-leg-ball-catch` | Single-Leg Balance with Ball Catch | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #26 |
| 273 | [x] | `perturbation-foam` | Single-Leg Balance with Perturbations | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #27 |
| 274 | [x] | `single-leg-balance-eyes-closed` | Single-Leg Balance, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #24 |
| 275 | [x] | `tandem-stance-foam-eyes-closed` | Tandem Stance on Foam, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #25 |
| 276 | [x] | `ab-wheel-rollout` | Ab Wheel Rollout from Knees | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #43 |
| 277 | [x] | `bear-crawl` | Bear Crawl | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #44 |
| 278 | [x] | `work-box-carry` | Front Box Carry | 4 | Core | Resistance | batch_22_dec_2026_clinical_audit.md #63 |
| 279 | [x] | `hanging-knee-raise` | Hanging Knee Raise | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #18 |
| 280 | [x] | `landmine-rotation` | Landmine Rotation | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #16 |
| 281 | [x] | `work-pivot-lift` | Lift and Turn with Feet | 4 | Core | Resistance | batch_22_dec_2026_clinical_audit.md #62 |
| 282 | [x] | `loaded-carry-medley` | Loaded Carry Medley | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #17 |
| 283 | [x] | `pallof-press-rotation` | Pallof Press with Rotation | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #41 |
| 284 | [x] | `plank-with-reach` | Plank with Arm Reach | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #42 |
| 285 | [x] | `side-plank-rotation` | Side Plank with Rotation | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #45 |
| 286 | [x] | `turkish-get-up` | Turkish Get-Up | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #48 |
| 287 | [x] | `leverage-hammer-rotations` | Leverage Bar Rotations | 4 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #7 |
| 288 | [x] | `wrist-roller` | Wrist Roller | 4 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #52 |
| 289 | [x] | `farmer-carry-grip` | Grip Carry with Thick Handles | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #55 |
| 290 | [x] | `towel-wring-max` | Max-Effort Towel Wring | 4 | Hand | Resistance | batch_21_dec_2026_phase7.md #35 |
| 291 | [x] | `plate-pinch` | Plate Pinch Hold | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #53 |
| 292 | [x] | `supported-hang-grip` | Supported Bar Hang | 4 | Hand | Resistance | batch_21_dec_2026_phase7.md #10 |
| 293 | [x] | `heavy-hip-thrust` | Barbell Hip Thrust | 4 | Hip | Resistance | batch_21_dec_2026_phase7.md #22 |
| 294 | [x] | `copenhagen-plank` | Copenhagen Side Plank | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #78 |
| 295 | [x] | `hip-airplane` | Hip Airplane | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #79 |
| 296 | [x] | `kb-deadlift` | Kettlebell Deadlift | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #76 |
| 297 | [x] | `single-leg-bridge` | Single-Leg Bridge | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #77 |
| 298 | [x] | `single-leg-db-rdl` | Single-Leg Dumbbell Romanian Deadlift | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #80 |
| 299 | [x] | `forward-lunge` | Forward Lunge | 4 | Knee | Resistance | batch_19_dec_2026_review.md #49 |
| 300 | [x] | `goblet-squat` | Goblet Squat | 4 | Knee | Resistance | batch_19_dec_2026_review.md #48 |
| 301 | [x] | `lateral-lunge` | Lateral Lunge | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #92 |
| 302 | [x] | `nordic-hamstring-curl` | Nordic Hamstring Curl | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #96 |
| 303 | [x] | `runners-step-up` | Runner's Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #93 |
| 304 | [x] | `single-leg-squat-to-box` | Single-Leg Squat to Box | 4 | Knee | Resistance | batch_19_dec_2026_review.md #50 |
| 305 | [x] | `work-ladder-climb` | Step Ladder Climbing | 4 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #66 |
| 306 | [x] | `weighted-step-up` | Weighted Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #94 |
| 307 | [x] | `work-floor-to-waist-lift` | Floor to Waist Box Lift | 4 | Low back | Resistance | batch_22_dec_2026_clinical_audit.md #60 |
| 308 | [x] | `lumbar-dumbbell-side-bend` | Standing Side Bend with Dumbbell | 4 | Low back | Resistance | batch_19_dec_2026_review.md #70 |
| 309 | [x] | `trap-bar-deadlift` | Trap Bar Deadlift | 4 | Low back | Resistance | batch_21_dec_2026_phase7.md #14 |
| 310 | [x] | `band-cervical-isometrics` | Band Neck Isometric Walkouts | 4 | Neck | Resistance | batch_20_dec_2026_review_2.md #35 |
| 311 | [x] | `heavy-band-neck-4-way` | Heavy Band Neck Strengthening, 4-Way | 4 | Neck | Resistance | batch_21_dec_2026_phase7.md #12 |
| 312 | [x] | `neck-partner-perturbation` | Neck Stability with Partner Pushes | 4 | Neck | Resistance | batch_21_dec_2026_phase7.md #11 |
| 313 | [x] | `arnold-press` | Arnold Press | 4 | Shoulder | Resistance | batch_19_dec_2026_review.md #21 |
| 314 | [x] | `bottoms-up-kb-press` | Bottoms-Up Kettlebell Press | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #165 |
| 315 | [x] | `landmine-press` | Half-Kneeling Landmine Press | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #160 |
| 316 | [x] | `overhead-carry` | Overhead Carry | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #163 |
| 317 | [x] | `pull-ups` | Pull-Ups | 4 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #1 |
| 318 | [x] | `band-er-reactive` | Reactive Band External Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #156 |
| 319 | [x] | `band-ir-reactive` | Reactive Band Internal Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #157 |
| 320 | [x] | `band-er-90-90` | Standing Band External Rotation at 90 Degrees | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #158 |
| 321 | [x] | `work-waist-to-shoulder-lift` | Waist to Shoulder Shelf Lift | 4 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #61 |
| 322 | [x] | `vor-walking-backward` | Backward Walking Gaze Stabilization | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #210 |
| 323 | [x] | `ball-toss-walking` | Ball Toss with Eye Tracking While Walking | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #211 |
| 324 | [x] | `narrow-stance-eyes-closed-head-nods` | Narrow Stance, Eyes Closed, with Head Nods | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #212 |
| 325 | [x] | `dribble-and-scan` | Scanning While Dribbling or Carrying a Ball | 4 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #38 |
| 326 | [x] | `walking-diagonal-head-turns` | Walking with Diagonal Head Turns | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #213 |
| 327 | [x] | `jump-rope` | Jump Rope | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #8 |
| 328 | [x] | `pogo-hops` | Pogo Hops | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #9 |
| 329 | [x] | `single-leg-hops-in-place` | Single-Leg Hops in Place | 5 | Ankle | Plyometric and agility | batch_19_dec_2026_review.md #64 |
| 330 | [x] | `ball-slams` | Medicine Ball Slams | 5 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #46 |
| 331 | [x] | `rotational-ball-throw` | Rotational Medicine Ball Throw | 5 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #47 |
| 332 | [x] | `forearm-snap-passes` | Medicine Ball Forearm Snap Passes | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #33 |
| 333 | [x] | `one-hand-reactive-catch` | One-Hand Reactive Ball Catches | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #8 |
| 334 | [x] | `wrist-flick-throws` | Wrist Flick Ball Throws | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #6 |
| 335 | [x] | `grip-power-catch-squeeze` | Grip Power Catch and Squeeze | 5 | Hand | Resistance | batch_21_dec_2026_phase7.md #9 |
| 336 | [x] | `finger-band-snaps` | Rubber Band Finger Snaps for Speed | 5 | Hand | Resistance | batch_21_dec_2026_phase7.md #34 |
| 337 | [x] | `box-jump` | Box Jump | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #97 |
| 338 | [x] | `broad-jump` | Broad Jump | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #98 |
| 339 | [x] | `deceleration-snap-downs` | Deceleration Snap-Downs | 5 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #51 |
| 340 | [x] | `hop-and-stick` | Hop and Stick | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #95 |
| 341 | [x] | `jog-walk-progression` | Jog-Walk Progression | 5 | Knee | Gait and cardio | batch_19_dec_2026_review.md #52 |
| 342 | [x] | `shuttle-double-leg-jump` | Shuttle Double-Leg Jump | 5 | Knee | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #53 |
| 343 | [x] | `wall-dribble-90-90` | Ball Dribbles at 90/90 | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #159 |
| 344 | [x] | `chest-pass-wall` | Medicine Ball Chest Pass to Wall | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #161 |
| 345 | [x] | `wall-dribble-overhead` | Overhead Ball Dribbles | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #162 |
| 346 | [x] | `overhead-ball-throw` | Overhead Medicine Ball Throw | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #166 |
| 347 | [x] | `plyo-pushup-wall` | Plyometric Wall Push-Up | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #164 |
| 348 | [x] | `lateral-line-hops` | Lateral Line Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #11 |
| 349 | [x] | `repeated-lateral-hops-sl` | Repeated Single-Leg Lateral Hops | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #25 |
| 350 | [x] | `sl-multidirectional-hops` | Single-Leg Multidirectional Hop Circuit | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #24 |
| 351 | [x] | `single-leg-pogo-hops` | Single-Leg Pogo Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #12 |
| 352 | [x] | `acceleration-starts` | Sprint Acceleration Starts | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #26 |
| 353 | [x] | `reactive-sl-sport-task` | Single-Leg Balance with Sport Task | 6 | Balance | Balance | batch_21_dec_2026_phase7.md #27 |
| 354 | [x] | `sl-landing-perturbation` | Single-Leg Landing with Partner Push | 6 | Balance | Plyometric and agility | batch_21_dec_2026_phase7.md #28 |
| 355 | [x] | `carioca` | Carioca (Grapevine) | 6 | Hip | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #68 |
| 356 | [x] | `lateral-bound-to-sprint` | Lateral Bound to Sprint | 6 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #20 |
| 357 | [x] | `single-leg-box-jump` | Single-Leg Box Jump | 6 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #19 |
| 358 | [x] | `bounding` | Bounding | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #104 |
| 359 | [x] | `depth-drop` | Depth Drop to Stick | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #99 |
| 360 | [x] | `lateral-bounds` | Lateral Bounds | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #100 |
| 361 | [x] | `running-build-ups` | Running Build-Ups (Strides) | 6 | Knee | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #69 |
| 362 | [x] | `shuttle-run` | Shuttle Run | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #107 |
| 363 | [x] | `single-leg-lateral-hop` | Single-Leg Lateral Hop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #101 |
| 364 | [x] | `skater-hops` | Skater Hops | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #102 |
| 365 | [x] | `sprint-decel` | Sprint to Deceleration Stop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #103 |
| 366 | [x] | `t-test-agility` | T-Test Agility Drill | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #109 |
| 367 | [x] | `tuck-jumps` | Tuck Jumps | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #111 |
| 368 | [x] | `neck-reaction-drill` | Neck Bracing on Cue | 6 | Neck | Resistance | batch_21_dec_2026_phase7.md #13 |
| 369 | [x] | `ue-line-touches` | Plank Line Touches for Time | 6 | Shoulder | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #42 |
| 370 | [x] | `plyo-pushup` | Plyometric Push-Up | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #169 |
| 371 | [x] | `prone-ball-drops-90-90` | Prone Ball Drops at 90/90 | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #167 |
| 372 | [x] | `reverse-catch-decel` | Reverse Catch Deceleration Throws | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #3 |
| 373 | [x] | `one-arm-med-ball-throw` | Single-Arm Overhead Medicine Ball Throw | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #5 |
| 374 | [x] | `plyo-throw-90-90` | Single-Arm Plyometric Ball Throws at 90/90 | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #2 |
| 375 | [x] | `backpedal-head-turns` | Backpedal with Head Turns | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #37 |
| 376 | [x] | `head-turns-running` | Head Turns While Jogging | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #30 |
| 377 | [x] | `catch-while-turning` | Turn and Catch | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #29 |
| 378 | [x] | `depth-jump-vertical` | Depth Jump to Vertical Jump | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #23 |
| 379 | [x] | `max-rotational-throw` | Max-Effort Rotational Medicine Ball Throw | 7 | Core | Plyometric and agility | batch_21_dec_2026_phase7.md #15 |
| 380 | [x] | `swing-implement-progression` | Swing Progression with Bat, Racket, or Club | 7 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #32 |
| 381 | [x] | `contrast-squat-jump` | Contrast Pair: Heavy Squat then Jump | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #105 |
| 382 | [x] | `crossover-hop` | Crossover Hop for Distance | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #106 |
| 383 | [x] | `single-leg-hop-for-distance` | Single-Leg Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #54 |
| 384 | [x] | `sport-specific-drills` | Sport-Specific Drills | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #108 |
| 385 | [x] | `timed-6m-hop` | Timed 6-Meter Single-Leg Hop | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #110 |
| 386 | [x] | `triple-hop-for-distance` | Triple Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #55 |
| 387 | [x] | `interval-throwing` | Interval Throwing Program | 7 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #168 |
| 388 | [x] | `overhead-sport-swing` | Overhead Sport Swing Progression | 7 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #4 |
