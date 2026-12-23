# Exercise drawings still needed

Last updated 2026-12-23. **388 drawings**: 6 redraws of wrong pictures, then 382 new ones. Until a drawing exists, the site shows a labeled placeholder card, so nothing is broken in the meantime.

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
| 1 | [ ] | `shld-403` | Sleeper Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #1 |
| 2 | [ ] | `hand-101` | Tendon Glides | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #2 |
| 3 | [ ] | `seated-internal-rotation-external-rotation` | Seated Hip Internal and External Rotation | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #3 |
| 4 | [ ] | `band-resisted-seated-internal-rotation-external-rotation` | Seated Hip Rotation with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #4 |
| 5 | [ ] | `rolling-patterns` | Rolling Patterns | 3 | Core | Active ROM | batch_19_dec_2026_review.md #5 |
| 6 | [ ] | `hand-102` | Finger Spread | 1 | Hand | Active ROM | batch_19_dec_2026_review.md |

## 2. Used in Dr. Carson protocols or the Starter 50 (2)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 7 | [ ] | `shoulder-flexion-dumbbell` | Standing Shoulder Flexion with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #9 |
| 8 | [ ] | `countermovement-jump` | Squat Jump (Countermovement Jump) | 5 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #53 |

## 3. Phases 1 to 3 (259)

Most patients are in these phases, so these get seen the most.

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 9 | [ ] | `ankle-alphabet` | Ankle Alphabet | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #61 |
| 10 | [ ] | `ankle-inversion-eversion-arom` | Ankle Inversion and Eversion AROM | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #60 |
| 11 | [ ] | `ankle-towel-calf-stretch` | Long-Sitting Calf Stretch with Towel | 1 | Ankle | Stretch | batch_19_dec_2026_review.md #63 |
| 12 | [ ] | `plantar-fascia-ball-roll` | Plantar Fascia Roll with Small Ball | 1 | Ankle | Passive ROM | batch_20_dec_2026_review_2.md #1 |
| 13 | [ ] | `seated-heel-raise` | Seated Heel Raise | 1 | Ankle | Resistance | batch_20_dec_2026_review_2.md #2 |
| 14 | [ ] | `seated-plantar-fascia-stretch` | Seated Plantar Fascia Stretch | 1 | Ankle | Stretch | batch_20_dec_2026_review_2.md #3 |
| 15 | [ ] | `toe-yoga` | Toe Yoga | 1 | Ankle | Active ROM | batch_20_dec_2026_review_2.md #4 |
| 16 | [ ] | `corner-balance-feet-together-eo` | Corner Balance, Feet Together, Eyes Open | 1 | Balance | Balance | batch_20_dec_2026_review_2.md #13 |
| 17 | [ ] | `staggered-stance-weight-shift` | Staggered Stance Weight Shift | 1 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #54 |
| 18 | [ ] | `diaphragmatic-breathing` | Belly Breathing | 1 | Core | Active ROM | batch_22_dec_2026_clinical_audit.md #43 |
| 19 | [ ] | `elbow-flexion-stretch-assisted` | Assisted Elbow Bend Stretch | 1 | Elbow/Wrist | Passive ROM | batch_22_dec_2026_clinical_audit.md #34 |
| 20 | [ ] | `elbow-extension-stretch-towel` | Elbow Straightening Stretch on Towel | 1 | Elbow/Wrist | Passive ROM | batch_22_dec_2026_clinical_audit.md #33 |
| 21 | [ ] | `elbow-forearm-rotation-arom` | Forearm Pronation and Supination AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #22 |
| 22 | [ ] | `median-nerve-glide-hand` | Median Nerve Glide at the Wrist | 1 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #35 |
| 23 | [ ] | `wrist-flexion-extension-arom` | Wrist Bends Up and Down | 1 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #27 |
| 24 | [ ] | `wrist-isometric-extension` | Wrist Extension Hold | 1 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #29 |
| 25 | [ ] | `wrist-isometric-flexion` | Wrist Flexion Hold | 1 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #30 |
| 26 | [ ] | `wrist-deviation-arom` | Wrist Radial and Ulnar Deviation AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #28 |
| 27 | [ ] | `hand-finger-lifts-table` | Finger Lifts off Table | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #7 |
| 28 | [ ] | `hand-dip-blocking` | Fingertip Bend with Joint Blocked (FDP) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #1 |
| 29 | [ ] | `hand-fist-arom` | Make a Fist and Open (Finger AROM) | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #37 |
| 30 | [ ] | `hand-pip-blocking` | Middle Joint Bend with Knuckle Blocked | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #2 |
| 31 | [ ] | `hand-mirror-therapy` | Mirror Hand Movements | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #26 |
| 32 | [ ] | `hand-overhead-fist-pump` | Overhead Fist Pumps | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #24 |
| 33 | [ ] | `hand-pick-up-small-objects` | Pick Up Small Objects | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #17 |
| 34 | [ ] | `hand-place-and-hold-fist` | Place and Hold Fist | 1 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #11 |
| 35 | [ ] | `hand-fds-isolation` | Single Finger Bend, Other Fingers Held Straight (FDS) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #3 |
| 36 | [ ] | `hand-tabletop-lumbrical` | Tabletop Hand (Bend Big Knuckles, Fingers Straight) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #6 |
| 37 | [ ] | `hand-texture-desensitization` | Texture Rub for Sensitive Skin | 1 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #22 |
| 38 | [ ] | `hand-thumb-opposition-arom` | Thumb Opposition AROM | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #35 |
| 39 | [ ] | `hand-thumb-abduction-arom` | Thumb Out and Up (Abduction AROM) | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #5 |
| 40 | [ ] | `hand-thumb-ip-blocking` | Thumb Tip Bend with Joint Blocked | 1 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #4 |
| 41 | [ ] | `hooklying-iso-hip-flexion` | Hooklying Isometric Hip Flexion | 1 | Hip | Resistance | batch_20_dec_2026_review_2.md #56 |
| 42 | [ ] | `supine-hip-rotation-arom` | Supine Hip Internal and External Rotation | 1 | Hip | Active ROM | batch_20_dec_2026_review_2.md #57 |
| 43 | [ ] | `seated-heel-slide-towel` | Long-Sitting Heel Slide with Towel | 1 | Knee | Assisted ROM | batch_20_dec_2026_review_2.md #81 |
| 44 | [ ] | `seated-knee-extension-stretch-chair` | Seated Knee Extension Stretch with Chair | 1 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #82 |
| 45 | [ ] | `knee-heel-prop` | Supine Heel Prop (Knee Extension Stretch) | 1 | Knee | Passive ROM | batch_19_dec_2026_review.md #43 |
| 46 | [ ] | `supine-short-arc-quad` | Supine Short Arc Quad | 1 | Knee | Resistance | batch_20_dec_2026_review_2.md #83 |
| 47 | [ ] | `cat-cow-childs-pose` | Cat-Cow to Child's Pose | 1 | Low back | Active ROM | batch_20_dec_2026_review_2.md #112 |
| 48 | [ ] | `childs-pose-sidebend` | Child's Pose with Side Bend | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #113 |
| 49 | [ ] | `log-roll-bed-mobility` | Log Roll to Sit | 1 | Low back | Active ROM | batch_22_dec_2026_clinical_audit.md #47 |
| 50 | [ ] | `seated-flexion-stretch-ball` | Seated Flexion Stretch with Ball | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #114 |
| 51 | [ ] | `lumbar-seated-trunk-rotation-arom` | Seated Trunk Rotation AROM | 1 | Low back | Active ROM | batch_19_dec_2026_review.md #71 |
| 52 | [ ] | `standing-lumbar-flexion-counter` | Standing Lumbar Flexion Stretch at Counter | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #115 |
| 53 | [ ] | `lumbar-standing-side-glide` | Standing Side Glide at Wall | 1 | Low back | Assisted ROM | batch_22_dec_2026_clinical_audit.md #44 |
| 54 | [ ] | `thor-seated-extension-chair` | Seated Thoracic Extension over Chair | 1 | Mid back | Active ROM | batch_19_dec_2026_review.md #73 |
| 55 | [ ] | `cerv-isometric-extension` | Cervical Isometric Extension | 1 | Neck | Resistance | batch_19_dec_2026_review.md #66 |
| 56 | [ ] | `cerv-isometric-flexion` | Cervical Isometric Flexion | 1 | Neck | Resistance | batch_19_dec_2026_review.md #65 |
| 57 | [ ] | `cerv-isometric-rotation` | Cervical Isometric Rotation | 1 | Neck | Resistance | batch_19_dec_2026_review.md #68 |
| 58 | [ ] | `cerv-isometric-sidebend` | Cervical Isometric Side Bend | 1 | Neck | Resistance | batch_19_dec_2026_review.md #67 |
| 59 | [ ] | `lower-cervical-upper-thoracic-stretch` | Standing Lower Neck and Upper Back Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #28 |
| 60 | [ ] | `scm-stretch` | Sternocleidomastoid Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #29 |
| 61 | [ ] | `supine-chin-tuck` | Supine Chin Tuck | 1 | Neck | Active ROM | batch_20_dec_2026_review_2.md #30 |
| 62 | [ ] | `suboccipital-release-ball` | Supine Suboccipital Release with Tennis Ball | 1 | Neck | Passive ROM | batch_20_dec_2026_review_2.md #31 |
| 63 | [ ] | `iso-shoulder-abduction-wall` | Isometric Shoulder Abduction at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #122 |
| 64 | [ ] | `iso-shoulder-extension-wall` | Isometric Shoulder Extension at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #123 |
| 65 | [ ] | `iso-shoulder-er` | Isometric Shoulder External Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #124 |
| 66 | [ ] | `iso-shoulder-flexion-wall` | Isometric Shoulder Flexion at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #125 |
| 67 | [ ] | `iso-shoulder-ir` | Isometric Shoulder Internal Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #126 |
| 68 | [ ] | `seated-shoulder-abduction-towel-slide` | Seated Shoulder Abduction Towel Slide | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #127 |
| 69 | [ ] | `pulley-shoulder-flexion` | Seated Shoulder Flexion with Pulley | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #128 |
| 70 | [ ] | `wall-slide-shoulder-flexion-towel` | Shoulder Flexion Wall Slide with Towel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #129 |
| 71 | [ ] | `table-lean-shoulder-flexion` | Standing Shoulder and Trunk Flexion at Table | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #132 |
| 72 | [ ] | `standing-shoulder-er-dowel` | Standing Shoulder External Rotation with Dowel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #130 |
| 73 | [ ] | `wall-walk-shoulder-flexion` | Standing Shoulder Flexion Wall Walk | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #131 |
| 74 | [ ] | `supine-chest-stretch` | Supine Chest Stretch with Elbows Bent | 1 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #133 |
| 75 | [ ] | `supine-flexion-hands-clasped` | Supine Shoulder Flexion with Hands Clasped | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #135 |
| 76 | [ ] | `shoulder-table-slide-flexion` | Table Slide Shoulder Flexion | 1 | Shoulder | Assisted ROM | batch_19_dec_2026_review.md #6 |
| 77 | [ ] | `brock-string` | Brock String | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #172 |
| 78 | [ ] | `vor-x1-seated` | Gaze Stabilization (VOR x1), Seated | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #173 |
| 79 | [ ] | `liberatory-maneuver` | Liberatory (Semont) Maneuver, Posterior Canal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #174 |
| 80 | [ ] | `pencil-pushups` | Pencil Push-Ups | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #175 |
| 81 | [ ] | `saccades-diagonal` | Saccades, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #176 |
| 82 | [ ] | `saccades-horizontal` | Saccades, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #177 |
| 83 | [ ] | `saccades-vertical` | Saccades, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #178 |
| 84 | [ ] | `habituation-seated-fold-over` | Seated Fold-Over Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #179 |
| 85 | [ ] | `habituation-head-nods` | Seated Head Nods Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #180 |
| 86 | [ ] | `habituation-head-turns` | Seated Head Turns Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #181 |
| 87 | [ ] | `habituation-nose-to-knee` | Seated Nose to Knee Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #182 |
| 88 | [ ] | `self-epley` | Self-Epley Maneuver | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #183 |
| 89 | [ ] | `smooth-pursuit-diagonal` | Smooth Pursuit, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #184 |
| 90 | [ ] | `smooth-pursuit-horizontal` | Smooth Pursuit, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #185 |
| 91 | [ ] | `smooth-pursuit-vertical` | Smooth Pursuit, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #187 |
| 92 | [ ] | `habituation-supine-to-sidelying` | Supine to Sidelying Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #188 |
| 93 | [ ] | `ankle-dorsiflexion-band` | Band Ankle Dorsiflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #56 |
| 94 | [ ] | `ankle-eversion-band` | Band Ankle Eversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #59 |
| 95 | [ ] | `ankle-inversion-band` | Band Ankle Inversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #58 |
| 96 | [ ] | `ankle-plantarflexion-band` | Band Ankle Plantarflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #57 |
| 97 | [ ] | `knee-to-wall-ankle-mobility` | Knee to Wall Ankle Stretch | 2 | Ankle | Active ROM | batch_22_dec_2026_clinical_audit.md #50 |
| 98 | [ ] | `standing-calf-stretch-step` | Standing Calf Stretch on Step | 2 | Ankle | Stretch | batch_20_dec_2026_review_2.md #5 |
| 99 | [ ] | `corner-balance-feet-together-ec` | Corner Balance, Feet Together, Eyes Closed | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #14 |
| 100 | [ ] | `romberg-to-tandem` | Romberg to Tandem Stance Progression | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #15 |
| 101 | [ ] | `semi-tandem-corner-eo` | Semi-Tandem Corner Balance, Eyes Open | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #16 |
| 102 | [ ] | `tandem-stance` | Tandem Stance | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #17 |
| 103 | [ ] | `abdominal-press-ball` | Abdominal Press into Ball | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #36 |
| 104 | [ ] | `hooklying-march-and-lower` | Hooklying Sequential Leg March and Lower | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #37 |
| 105 | [ ] | `quadruped-arm-lift` | Quadruped Alternating Arm Lift | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #38 |
| 106 | [ ] | `supine-9090-bracing` | Supine 90/90 Abdominal Bracing | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #39 |
| 107 | [ ] | `supine-9090-toe-touch` | Supine 90/90 Alternating Toe Touch | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #40 |
| 108 | [ ] | `forearm-assisted-rotation-hammer` | Assisted Forearm Rotation Stretch with Hammer | 2 | Elbow/Wrist | Stretch | batch_22_dec_2026_clinical_audit.md #31 |
| 109 | [ ] | `elbow-bicep-curl-band` | Band Bicep Curl | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #24 |
| 110 | [ ] | `elbow-tricep-pushdown-band` | Band Tricep Pushdown | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #26 |
| 111 | [ ] | `wrist-extension-band` | Band Wrist Extension | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #32 |
| 112 | [ ] | `wrist-flexion-band` | Band Wrist Flexion | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #31 |
| 113 | [ ] | `wrist-dart-throwers-motion` | Dart Thrower's Wrist Motion | 2 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #28 |
| 114 | [ ] | `radial-nerve-glide` | Radial Nerve Glide | 2 | Elbow/Wrist | Active ROM | batch_22_dec_2026_clinical_audit.md #36 |
| 115 | [ ] | `standing-median-nerve-glide` | Standing Median Nerve Glide | 2 | Elbow/Wrist | Active ROM | batch_20_dec_2026_review_2.md #49 |
| 116 | [ ] | `wrist-flexor-stretch` | Wrist Flexor Stretch | 2 | Elbow/Wrist | Stretch | batch_19_dec_2026_review.md #27 |
| 117 | [ ] | `wrist-prayer-stretch` | Wrist Prayer Stretch | 2 | Elbow/Wrist | Stretch | batch_20_dec_2026_review_2.md #50 |
| 118 | [ ] | `hand-passive-pip-extension` | Assisted Finger Straightening Stretch | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #9 |
| 119 | [ ] | `hand-passive-composite-flexion` | Assisted Full Fist Stretch | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #8 |
| 120 | [ ] | `hand-card-turning` | Card Turning | 2 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #19 |
| 121 | [ ] | `hand-finger-extension-band` | Finger Extension with Rubber Band | 2 | Hand | Resistance | batch_19_dec_2026_review.md #34 |
| 122 | [ ] | `hand-sensory-reeducation` | Name the Object with Eyes Closed | 2 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #23 |
| 123 | [ ] | `hand-finger-adduction-putty` | Putty Finger Squeeze (Side to Side) | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #14 |
| 124 | [ ] | `hand-key-pinch-putty` | Putty Key Pinch | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #12 |
| 125 | [ ] | `hand-putty-pinch` | Putty Pinch (Pad to Pad) | 2 | Hand | Resistance | batch_19_dec_2026_review.md #36 |
| 126 | [ ] | `hand-tripod-pinch-putty` | Putty Three-Finger Pinch | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #13 |
| 127 | [ ] | `rice-bucket` | Rice Bucket Hand Exercises | 2 | Hand | Resistance | batch_20_dec_2026_review_2.md #54 |
| 128 | [ ] | `hand-scar-massage` | Scar Massage | 2 | Hand | Passive ROM | batch_22_dec_2026_clinical_audit.md #25 |
| 129 | [ ] | `hand-thumb-c-stability` | Thumb "C" Hold with Index Push | 2 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #15 |
| 130 | [ ] | `hand-web-space-stretch` | Thumb Web Space Stretch | 2 | Hand | Stretch | batch_22_dec_2026_clinical_audit.md #10 |
| 131 | [ ] | `bridge-ball-between-knees` | Bridge with Ball Between Knees | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #58 |
| 132 | [ ] | `hooklying-clamshell-band` | Hooklying Clamshell with Band | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #60 |
| 133 | [ ] | `seated-piriformis-stretch` | Seated Piriformis Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #61 |
| 134 | [ ] | `side-stepping-counter` | Side Stepping with Counter Support | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #62 |
| 135 | [ ] | `sidelying-reverse-clamshell` | Sidelying Reverse Clamshell | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #63 |
| 136 | [ ] | `hip-abduction-standing-arom` | Standing Hip Abduction | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #39 |
| 137 | [ ] | `hip-flexion-band-standing` | Standing Hip Flexion with Band | 2 | Hip | Resistance | batch_19_dec_2026_review.md #38 |
| 138 | [ ] | `standing-hip-flexor-stretch` | Standing Hip Flexor Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #64 |
| 139 | [ ] | `standing-itb-stretch` | Standing IT Band Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #65 |
| 140 | [ ] | `supine-butterfly-stretch` | Supine Butterfly Groin Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #66 |
| 141 | [ ] | `supine-itb-stretch-strap` | Supine IT Band Stretch with Strap | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #67 |
| 142 | [ ] | `supine-pelvic-floor-stretch` | Supine Pelvic Floor Stretch (Happy Baby) | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #68 |
| 143 | [ ] | `supine-piriformis-stretch-leg-straight` | Supine Piriformis Stretch with Leg Straight | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #69 |
| 144 | [ ] | `supine-piriformis-stretch-heel-to-hip` | Supine Piriformis Stretch, Knee to Opposite Shoulder | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #70 |
| 145 | [ ] | `walking-program` | Walking Program | 2 | Hip | Gait and cardio | batch_22_dec_2026_clinical_audit.md #58 |
| 146 | [ ] | `knee-hamstring-curl-band-seated` | Seated Hamstring Curl with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #46 |
| 147 | [ ] | `knee-extension-band-seated` | Seated Knee Extension with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #45 |
| 148 | [ ] | `sit-to-stand` | Sit to Stand | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #84 |
| 149 | [ ] | `squat-to-chair` | Squat with Chair Touch | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #85 |
| 150 | [ ] | `stair-training` | Stair Climbing Practice | 2 | Knee | Gait and cardio | batch_22_dec_2026_clinical_audit.md #56 |
| 151 | [ ] | `standing-hamstring-stretch-step` | Standing Hamstring Stretch on Step | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #86 |
| 152 | [ ] | `standing-quad-stretch` | Standing Quadriceps Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #87 |
| 153 | [ ] | `standing-quad-stretch-chair` | Standing Quadriceps Stretch with Chair | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #88 |
| 154 | [ ] | `supine-hamstring-stretch` | Supine Hamstring Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #89 |
| 155 | [ ] | `supine-hamstring-stretch-strap` | Supine Hamstring Stretch with Strap | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #90 |
| 156 | [ ] | `heel-prop-with-weight` | Supine Knee Extension Stretch with Weight | 2 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #91 |
| 157 | [ ] | `prone-femoral-nerve-glide` | Prone Femoral Nerve Glide | 2 | Low back | Active ROM | batch_22_dec_2026_clinical_audit.md #45 |
| 158 | [ ] | `seated-slump-nerve-glide` | Seated Slump Nerve Glide (Slider) | 2 | Low back | Active ROM | batch_20_dec_2026_review_2.md #117 |
| 159 | [ ] | `ql-stretch-chair` | Standing Quadratus Lumborum Stretch with Chair | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #118 |
| 160 | [ ] | `supine-sciatic-nerve-glide` | Supine Sciatic Nerve Glide | 2 | Low back | Active ROM | batch_20_dec_2026_review_2.md #119 |
| 161 | [ ] | `seated-thoracic-extension-overhead-reach` | Seated Thoracic Extension with Overhead Reach | 2 | Mid back | Active ROM | batch_20_dec_2026_review_2.md #170 |
| 162 | [ ] | `standing-l-stretch-counter` | Standing L Stretch at Counter | 2 | Mid back | Stretch | batch_20_dec_2026_review_2.md #171 |
| 163 | [ ] | `seated-cervical-rotation-towel` | Seated Assisted Cervical Rotation with Towel | 2 | Neck | Assisted ROM | batch_20_dec_2026_review_2.md #32 |
| 164 | [ ] | `band-er-scapular-retraction` | Band External Rotation with Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #136 |
| 165 | [ ] | `band-scapular-retraction` | Band Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #137 |
| 166 | [ ] | `shoulder-abduction-band` | Band Shoulder Abduction | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #11 |
| 167 | [ ] | `shoulder-flexion-band` | Band Shoulder Flexion | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #8 |
| 168 | [ ] | `corner-pec-stretch` | Corner Pec Major Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #138 |
| 169 | [ ] | `corner-pec-minor-stretch` | Corner Pec Minor Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #139 |
| 170 | [ ] | `shoulder-cross-body-stretch` | Cross-Body Shoulder Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #17 |
| 171 | [ ] | `doorway-pec-stretch-120` | Doorway Pec Stretch at 120 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #140 |
| 172 | [ ] | `doorway-pec-stretch-60` | Doorway Pec Stretch at 60 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #141 |
| 173 | [ ] | `doorway-pec-stretch-90` | Doorway Pec Stretch at 90 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #142 |
| 174 | [ ] | `shoulder-ir-arom-hand-behind-back` | Hand Behind Back Reach (Internal Rotation AROM) | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #15 |
| 175 | [ ] | `quadruped-serratus-push` | Hands and Knees Shoulder Blade Push | 2 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #40 |
| 176 | [ ] | `low-trap-setting-wall` | Low Trap Setting at Wall | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #143 |
| 177 | [ ] | `sidelying-shoulder-abduction` | Sidelying Shoulder Abduction, Palm Forward | 2 | Shoulder | Active ROM | batch_20_dec_2026_review_2.md #144 |
| 178 | [ ] | `shoulder-sidelying-er-arom` | Sidelying Shoulder External Rotation AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #13 |
| 179 | [ ] | `standing-band-row` | Standing Band Row | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #145 |
| 180 | [ ] | `standing-biceps-stretch-wall` | Standing Biceps Stretch at Wall | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #146 |
| 181 | [ ] | `shoulder-abduction-arom` | Standing Shoulder Abduction AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #10 |
| 182 | [ ] | `shoulder-extension-arom` | Standing Shoulder Extension AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #12 |
| 183 | [ ] | `standing-shoulder-extension-dowel` | Standing Shoulder Extension with Dowel | 2 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #147 |
| 184 | [ ] | `shoulder-flexion-arom` | Standing Shoulder Flexion AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #7 |
| 185 | [ ] | `shoulder-supine-flexion-arom` | Supine Arm Raise (Active) | 2 | Shoulder | Active ROM | batch_22_dec_2026_clinical_audit.md #37 |
| 186 | [ ] | `supine-band-horizontal-abduction` | Supine Band Horizontal Abduction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #148 |
| 187 | [ ] | `shoulder-serratus-punch-dumbbell` | Supine Serratus Punch with Dumbbell | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #20 |
| 188 | [ ] | `wall-push-up` | Wall Push-Up | 2 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #38 |
| 189 | [ ] | `vor-x1-standing` | Gaze Stabilization (VOR x1), Standing | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #189 |
| 190 | [ ] | `habituation-side-to-side` | Sidelying to Sidelying Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #191 |
| 191 | [ ] | `standing-head-nods` | Standing Balance with Head Nods | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #192 |
| 192 | [ ] | `standing-head-rotation` | Standing Balance with Head Turns | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #193 |
| 193 | [ ] | `ball-circles-eyes-follow` | Standing Ball Circles with Eyes Following | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #194 |
| 194 | [ ] | `habituation-supine-to-sit` | Supine to Long Sitting Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #195 |
| 195 | [ ] | `vor-cancellation-seated` | VOR Cancellation, Seated | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #196 |
| 196 | [ ] | `bent-knee-calf-raise` | Bent-Knee Calf Raise | 3 | Ankle | Resistance | batch_22_dec_2026_clinical_audit.md #51 |
| 197 | [ ] | `plantar-fascia-heel-raise` | Heel Raise with Toes on Towel | 3 | Ankle | Resistance | batch_22_dec_2026_clinical_audit.md #52 |
| 198 | [ ] | `ankle-seated-calf-raise-weight` | Seated Calf Raise with Weight | 3 | Ankle | Resistance | batch_19_dec_2026_review.md #62 |
| 199 | [ ] | `standing-eccentric-heel-raise` | Standing Eccentric Heel Raise | 3 | Ankle | Resistance | batch_20_dec_2026_review_2.md #6 |
| 200 | [ ] | `forward-t-balance` | Forward T Balance | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #23 |
| 201 | [ ] | `four-square-stepping` | Four-Square Stepping | 3 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #55 |
| 202 | [ ] | `floor-to-stand-transfer` | Getting Up from the Floor | 3 | Balance | Resistance | batch_22_dec_2026_clinical_audit.md #57 |
| 203 | [ ] | `semi-tandem-corner-ec` | Semi-Tandem Corner Balance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #19 |
| 204 | [ ] | `tandem-stance-foam` | Tandem Stance on Foam | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #20 |
| 205 | [ ] | `tandem-stance-eyes-closed` | Tandem Stance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #21 |
| 206 | [ ] | `walking-dual-task` | Walking While Counting | 3 | Balance | Gait and cardio | batch_22_dec_2026_clinical_audit.md #59 |
| 207 | [ ] | `elbow-bicep-curl-dumbbell` | Bicep Curl with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #23 |
| 208 | [ ] | `flexbar-twist` | FlexBar Twist (Tyler Twist) | 3 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #51 |
| 209 | [ ] | `wrist-weight-shift-table` | Hand Weight Shifts on Table | 3 | Elbow/Wrist | Resistance | batch_22_dec_2026_clinical_audit.md #32 |
| 210 | [ ] | `elbow-tricep-extension-dumbbell` | Overhead Tricep Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #25 |
| 211 | [ ] | `wrist-deviation-hammer` | Radial and Ulnar Deviation with Hammer | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #33 |
| 212 | [ ] | `wrist-flexion-dumbbell` | Wrist Curl (Flexion) with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #29 |
| 213 | [ ] | `wrist-extension-dumbbell` | Wrist Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #30 |
| 214 | [ ] | `hand-fasteners-practice` | Buttons, Zippers and Ties Practice | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #20 |
| 215 | [ ] | `hand-clothespin-pinch` | Clothespin Pinch and Place | 3 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #16 |
| 216 | [ ] | `hand-coin-translation` | Coin Palm to Fingertip | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #18 |
| 217 | [ ] | `hand-nuts-bolts` | Nuts and Bolts Assembly | 3 | Hand | Active ROM | batch_22_dec_2026_clinical_audit.md #21 |
| 218 | [ ] | `work-tool-simulation` | Tool Turning Practice | 3 | Hand | Resistance | batch_22_dec_2026_clinical_audit.md #67 |
| 219 | [ ] | `backward-monster-walks` | Backward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #71 |
| 220 | [ ] | `couch-stretch` | Couch Stretch | 3 | Hip | Stretch | batch_22_dec_2026_clinical_audit.md #48 |
| 221 | [ ] | `forward-monster-walks` | Forward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #72 |
| 222 | [ ] | `half-kneeling-hip-flexor-stretch-sidebend` | Half-Kneeling Hip Flexor Stretch with Side Bend | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #73 |
| 223 | [ ] | `marching-bridge` | Marching Bridge | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #74 |
| 224 | [ ] | `hip-extension-prone-ankle-weight` | Prone Hip Extension with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #42 |
| 225 | [ ] | `side-lunge-adductor-stretch` | Side Lunge Adductor Stretch | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #75 |
| 226 | [ ] | `hip-abduction-sidelying-ankle-weight` | Sidelying Hip Abduction with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #41 |
| 227 | [ ] | `hip-adduction-band-standing` | Standing Hip Adduction with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #40 |
| 228 | [ ] | `work-low-level-tolerance` | Kneeling and Crouching Tolerance | 3 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #65 |
| 229 | [ ] | `knee-laq-ankle-weight` | Long Arc Quad with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #44 |
| 230 | [ ] | `spanish-squat-hold` | Spanish Squat Hold | 3 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #49 |
| 231 | [ ] | `knee-hamstring-curl-ankle-weight` | Standing Hamstring Curl with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #47 |
| 232 | [ ] | `hip-hinge-dowel` | Hip Hinge with Dowel | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #120 |
| 233 | [ ] | `prone-alternating-arm-leg-lift` | Prone Alternating Arm and Leg Lifts | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #121 |
| 234 | [ ] | `seated-sciatic-nerve-tensioner` | Seated Sciatic Nerve Tensioner | 3 | Low back | Active ROM | batch_20_dec_2026_review_2.md #116 |
| 235 | [ ] | `lumbar-band-trunk-rotation` | Standing Band Trunk Rotation | 3 | Low back | Resistance | batch_19_dec_2026_review.md #72 |
| 236 | [ ] | `thor-prone-extension-lift` | Prone Upper Back Lift | 3 | Mid back | Resistance | batch_22_dec_2026_clinical_audit.md #46 |
| 237 | [ ] | `quadruped-neck-reach` | Four-Point Neck Stability with Arm Reach | 3 | Neck | Resistance | batch_21_dec_2026_phase7.md #36 |
| 238 | [ ] | `prone-cervical-extension-hold` | Prone Neck Extension Hold | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #33 |
| 239 | [ ] | `quadruped-cervical-stabilization` | Quadruped Neck Stabilization | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #34 |
| 240 | [ ] | `cerv-chin-tuck-head-lift` | Supine Chin Tuck with Head Lift | 3 | Neck | Resistance | batch_19_dec_2026_review.md #69 |
| 241 | [ ] | `shoulder-band-chest-fly` | Band Chest Fly (Horizontal Adduction) | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #18 |
| 242 | [ ] | `band-diagonal-horizontal-abduction` | Band Diagonal Horizontal Abduction | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #149 |
| 243 | [ ] | `counter-push-up` | Counter Push-Up | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #39 |
| 244 | [ ] | `prone-chest-stretch-chair` | Kneeling Chest and Lat Stretch on Chair | 3 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #150 |
| 245 | [ ] | `work-overhead-tolerance` | Overhead Reach Tolerance | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #64 |
| 246 | [ ] | `prone-t` | Prone T Raise (Horizontal Abduction) | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #151 |
| 247 | [ ] | `prone-w` | Prone W Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #152 |
| 248 | [ ] | `prone-y` | Prone Y Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #153 |
| 249 | [ ] | `chair-press-up` | Seated Chair Press-Up | 3 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #41 |
| 250 | [ ] | `shoulder-shrugs-dumbbell` | Shoulder Shrugs with Dumbbells | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #19 |
| 251 | [ ] | `shoulder-sidelying-er-dumbbell` | Sidelying Shoulder External Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #14 |
| 252 | [ ] | `shoulder-sidelying-ir-dumbbell` | Sidelying Shoulder Internal Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #16 |
| 253 | [ ] | `wall-ball-circles` | Standing Wall Ball Circles | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #154 |
| 254 | [ ] | `wall-clock-band` | Wall Clock with Band | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #155 |
| 255 | [ ] | `ball-toss-eye-tracking` | Ball Toss with Eye Tracking | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #197 |
| 256 | [ ] | `corner-balance-feet-apart-ec-head-turns` | Corner Balance, Feet Apart, Eyes Closed with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #198 |
| 257 | [ ] | `vor-x2-standing` | Gaze Stabilization (VOR x2), Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #199 |
| 258 | [ ] | `imaginary-target-head-nod` | Remembered Target with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #200 |
| 259 | [ ] | `imaginary-target-head-rotation` | Remembered Target with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #201 |
| 260 | [ ] | `semi-tandem-corner-head-nods` | Semi-Tandem Corner Balance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #202 |
| 261 | [ ] | `ball-diagonal-eyes-follow` | Standing Diagonal Ball Lift with Eyes Following | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #203 |
| 262 | [ ] | `tandem-stance-head-nods` | Tandem Stance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #204 |
| 263 | [ ] | `vor-cancellation-standing` | VOR Cancellation, Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #205 |
| 264 | [ ] | `vor-walking` | Walking Gaze Stabilization | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #206 |
| 265 | [ ] | `walk-turns` | Walking Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #207 |
| 266 | [ ] | `walking-head-nods` | Walking with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #208 |
| 267 | [ ] | `walking-head-turns` | Walking with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #209 |

## 4. Phases 4 to 7 (121)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 268 | [ ] | `single-leg-calf-raise` | Single-Leg Calf Raise | 4 | Ankle | Resistance | batch_20_dec_2026_review_2.md #7 |
| 269 | [ ] | `weighted-calf-raise` | Weighted Calf Raise | 4 | Ankle | Resistance | batch_20_dec_2026_review_2.md #10 |
| 270 | [ ] | `backward-tandem-walking` | Backward Tandem Walking | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #22 |
| 271 | [ ] | `reactive-multidirectional-step` | Reactive Multidirectional Step | 4 | Balance | Balance | batch_22_dec_2026_clinical_audit.md #70 |
| 272 | [ ] | `single-leg-ball-catch` | Single-Leg Balance with Ball Catch | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #26 |
| 273 | [ ] | `perturbation-foam` | Single-Leg Balance with Perturbations | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #27 |
| 274 | [ ] | `single-leg-balance-eyes-closed` | Single-Leg Balance, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #24 |
| 275 | [ ] | `tandem-stance-foam-eyes-closed` | Tandem Stance on Foam, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #25 |
| 276 | [ ] | `ab-wheel-rollout` | Ab Wheel Rollout from Knees | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #43 |
| 277 | [ ] | `bear-crawl` | Bear Crawl | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #44 |
| 278 | [ ] | `work-box-carry` | Front Box Carry | 4 | Core | Resistance | batch_22_dec_2026_clinical_audit.md #63 |
| 279 | [ ] | `hanging-knee-raise` | Hanging Knee Raise | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #18 |
| 280 | [ ] | `landmine-rotation` | Landmine Rotation | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #16 |
| 281 | [ ] | `work-pivot-lift` | Lift and Turn with Feet | 4 | Core | Resistance | batch_22_dec_2026_clinical_audit.md #62 |
| 282 | [ ] | `loaded-carry-medley` | Loaded Carry Medley | 4 | Core | Resistance | batch_21_dec_2026_phase7.md #17 |
| 283 | [ ] | `pallof-press-rotation` | Pallof Press with Rotation | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #41 |
| 284 | [ ] | `plank-with-reach` | Plank with Arm Reach | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #42 |
| 285 | [ ] | `side-plank-rotation` | Side Plank with Rotation | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #45 |
| 286 | [ ] | `turkish-get-up` | Turkish Get-Up | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #48 |
| 287 | [ ] | `leverage-hammer-rotations` | Leverage Bar Rotations | 4 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #7 |
| 288 | [ ] | `wrist-roller` | Wrist Roller | 4 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #52 |
| 289 | [ ] | `farmer-carry-grip` | Grip Carry with Thick Handles | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #55 |
| 290 | [ ] | `towel-wring-max` | Max-Effort Towel Wring | 4 | Hand | Resistance | batch_21_dec_2026_phase7.md #35 |
| 291 | [ ] | `plate-pinch` | Plate Pinch Hold | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #53 |
| 292 | [ ] | `supported-hang-grip` | Supported Bar Hang | 4 | Hand | Resistance | batch_21_dec_2026_phase7.md #10 |
| 293 | [ ] | `heavy-hip-thrust` | Barbell Hip Thrust | 4 | Hip | Resistance | batch_21_dec_2026_phase7.md #22 |
| 294 | [ ] | `copenhagen-plank` | Copenhagen Side Plank | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #78 |
| 295 | [ ] | `hip-airplane` | Hip Airplane | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #79 |
| 296 | [ ] | `kb-deadlift` | Kettlebell Deadlift | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #76 |
| 297 | [ ] | `single-leg-bridge` | Single-Leg Bridge | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #77 |
| 298 | [ ] | `single-leg-db-rdl` | Single-Leg Dumbbell Romanian Deadlift | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #80 |
| 299 | [ ] | `forward-lunge` | Forward Lunge | 4 | Knee | Resistance | batch_19_dec_2026_review.md #49 |
| 300 | [ ] | `goblet-squat` | Goblet Squat | 4 | Knee | Resistance | batch_19_dec_2026_review.md #48 |
| 301 | [ ] | `lateral-lunge` | Lateral Lunge | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #92 |
| 302 | [ ] | `nordic-hamstring-curl` | Nordic Hamstring Curl | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #96 |
| 303 | [ ] | `runners-step-up` | Runner's Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #93 |
| 304 | [ ] | `single-leg-squat-to-box` | Single-Leg Squat to Box | 4 | Knee | Resistance | batch_19_dec_2026_review.md #50 |
| 305 | [ ] | `work-ladder-climb` | Step Ladder Climbing | 4 | Knee | Resistance | batch_22_dec_2026_clinical_audit.md #66 |
| 306 | [ ] | `weighted-step-up` | Weighted Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #94 |
| 307 | [ ] | `work-floor-to-waist-lift` | Floor to Waist Box Lift | 4 | Low back | Resistance | batch_22_dec_2026_clinical_audit.md #60 |
| 308 | [ ] | `lumbar-dumbbell-side-bend` | Standing Side Bend with Dumbbell | 4 | Low back | Resistance | batch_19_dec_2026_review.md #70 |
| 309 | [ ] | `trap-bar-deadlift` | Trap Bar Deadlift | 4 | Low back | Resistance | batch_21_dec_2026_phase7.md #14 |
| 310 | [ ] | `band-cervical-isometrics` | Band Neck Isometric Walkouts | 4 | Neck | Resistance | batch_20_dec_2026_review_2.md #35 |
| 311 | [ ] | `heavy-band-neck-4-way` | Heavy Band Neck Strengthening, 4-Way | 4 | Neck | Resistance | batch_21_dec_2026_phase7.md #12 |
| 312 | [ ] | `neck-partner-perturbation` | Neck Stability with Partner Pushes | 4 | Neck | Resistance | batch_21_dec_2026_phase7.md #11 |
| 313 | [ ] | `arnold-press` | Arnold Press | 4 | Shoulder | Resistance | batch_19_dec_2026_review.md #21 |
| 314 | [ ] | `bottoms-up-kb-press` | Bottoms-Up Kettlebell Press | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #165 |
| 315 | [ ] | `landmine-press` | Half-Kneeling Landmine Press | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #160 |
| 316 | [ ] | `overhead-carry` | Overhead Carry | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #163 |
| 317 | [ ] | `pull-ups` | Pull-Ups | 4 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #1 |
| 318 | [ ] | `band-er-reactive` | Reactive Band External Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #156 |
| 319 | [ ] | `band-ir-reactive` | Reactive Band Internal Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #157 |
| 320 | [ ] | `band-er-90-90` | Standing Band External Rotation at 90 Degrees | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #158 |
| 321 | [ ] | `work-waist-to-shoulder-lift` | Waist to Shoulder Shelf Lift | 4 | Shoulder | Resistance | batch_22_dec_2026_clinical_audit.md #61 |
| 322 | [ ] | `vor-walking-backward` | Backward Walking Gaze Stabilization | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #210 |
| 323 | [ ] | `ball-toss-walking` | Ball Toss with Eye Tracking While Walking | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #211 |
| 324 | [ ] | `narrow-stance-eyes-closed-head-nods` | Narrow Stance, Eyes Closed, with Head Nods | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #212 |
| 325 | [ ] | `dribble-and-scan` | Scanning While Dribbling or Carrying a Ball | 4 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #38 |
| 326 | [ ] | `walking-diagonal-head-turns` | Walking with Diagonal Head Turns | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #213 |
| 327 | [ ] | `jump-rope` | Jump Rope | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #8 |
| 328 | [ ] | `pogo-hops` | Pogo Hops | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #9 |
| 329 | [ ] | `single-leg-hops-in-place` | Single-Leg Hops in Place | 5 | Ankle | Plyometric and agility | batch_19_dec_2026_review.md #64 |
| 330 | [ ] | `ball-slams` | Medicine Ball Slams | 5 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #46 |
| 331 | [ ] | `rotational-ball-throw` | Rotational Medicine Ball Throw | 5 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #47 |
| 332 | [ ] | `forearm-snap-passes` | Medicine Ball Forearm Snap Passes | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #33 |
| 333 | [ ] | `one-hand-reactive-catch` | One-Hand Reactive Ball Catches | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #8 |
| 334 | [ ] | `wrist-flick-throws` | Wrist Flick Ball Throws | 5 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #6 |
| 335 | [ ] | `grip-power-catch-squeeze` | Grip Power Catch and Squeeze | 5 | Hand | Resistance | batch_21_dec_2026_phase7.md #9 |
| 336 | [ ] | `finger-band-snaps` | Rubber Band Finger Snaps for Speed | 5 | Hand | Resistance | batch_21_dec_2026_phase7.md #34 |
| 337 | [ ] | `box-jump` | Box Jump | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #97 |
| 338 | [ ] | `broad-jump` | Broad Jump | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #98 |
| 339 | [ ] | `deceleration-snap-downs` | Deceleration Snap-Downs | 5 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #51 |
| 340 | [ ] | `hop-and-stick` | Hop and Stick | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #95 |
| 341 | [ ] | `jog-walk-progression` | Jog-Walk Progression | 5 | Knee | Gait and cardio | batch_19_dec_2026_review.md #52 |
| 342 | [ ] | `shuttle-double-leg-jump` | Shuttle Double-Leg Jump | 5 | Knee | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #53 |
| 343 | [ ] | `wall-dribble-90-90` | Ball Dribbles at 90/90 | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #159 |
| 344 | [ ] | `chest-pass-wall` | Medicine Ball Chest Pass to Wall | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #161 |
| 345 | [ ] | `wall-dribble-overhead` | Overhead Ball Dribbles | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #162 |
| 346 | [ ] | `overhead-ball-throw` | Overhead Medicine Ball Throw | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #166 |
| 347 | [ ] | `plyo-pushup-wall` | Plyometric Wall Push-Up | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #164 |
| 348 | [ ] | `lateral-line-hops` | Lateral Line Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #11 |
| 349 | [ ] | `repeated-lateral-hops-sl` | Repeated Single-Leg Lateral Hops | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #25 |
| 350 | [ ] | `sl-multidirectional-hops` | Single-Leg Multidirectional Hop Circuit | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #24 |
| 351 | [ ] | `single-leg-pogo-hops` | Single-Leg Pogo Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #12 |
| 352 | [ ] | `acceleration-starts` | Sprint Acceleration Starts | 6 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #26 |
| 353 | [ ] | `reactive-sl-sport-task` | Single-Leg Balance with Sport Task | 6 | Balance | Balance | batch_21_dec_2026_phase7.md #27 |
| 354 | [ ] | `sl-landing-perturbation` | Single-Leg Landing with Partner Push | 6 | Balance | Plyometric and agility | batch_21_dec_2026_phase7.md #28 |
| 355 | [ ] | `carioca` | Carioca (Grapevine) | 6 | Hip | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #68 |
| 356 | [ ] | `lateral-bound-to-sprint` | Lateral Bound to Sprint | 6 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #20 |
| 357 | [ ] | `single-leg-box-jump` | Single-Leg Box Jump | 6 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #19 |
| 358 | [ ] | `bounding` | Bounding | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #104 |
| 359 | [ ] | `depth-drop` | Depth Drop to Stick | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #99 |
| 360 | [ ] | `lateral-bounds` | Lateral Bounds | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #100 |
| 361 | [ ] | `running-build-ups` | Running Build-Ups (Strides) | 6 | Knee | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #69 |
| 362 | [ ] | `shuttle-run` | Shuttle Run | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #107 |
| 363 | [ ] | `single-leg-lateral-hop` | Single-Leg Lateral Hop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #101 |
| 364 | [ ] | `skater-hops` | Skater Hops | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #102 |
| 365 | [ ] | `sprint-decel` | Sprint to Deceleration Stop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #103 |
| 366 | [ ] | `t-test-agility` | T-Test Agility Drill | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #109 |
| 367 | [ ] | `tuck-jumps` | Tuck Jumps | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #111 |
| 368 | [ ] | `neck-reaction-drill` | Neck Bracing on Cue | 6 | Neck | Resistance | batch_21_dec_2026_phase7.md #13 |
| 369 | [ ] | `ue-line-touches` | Plank Line Touches for Time | 6 | Shoulder | Plyometric and agility | batch_22_dec_2026_clinical_audit.md #42 |
| 370 | [ ] | `plyo-pushup` | Plyometric Push-Up | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #169 |
| 371 | [ ] | `prone-ball-drops-90-90` | Prone Ball Drops at 90/90 | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #167 |
| 372 | [ ] | `reverse-catch-decel` | Reverse Catch Deceleration Throws | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #3 |
| 373 | [ ] | `one-arm-med-ball-throw` | Single-Arm Overhead Medicine Ball Throw | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #5 |
| 374 | [ ] | `plyo-throw-90-90` | Single-Arm Plyometric Ball Throws at 90/90 | 6 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #2 |
| 375 | [ ] | `backpedal-head-turns` | Backpedal with Head Turns | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #37 |
| 376 | [ ] | `head-turns-running` | Head Turns While Jogging | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #30 |
| 377 | [ ] | `catch-while-turning` | Turn and Catch | 6 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #29 |
| 378 | [ ] | `depth-jump-vertical` | Depth Jump to Vertical Jump | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #23 |
| 379 | [ ] | `max-rotational-throw` | Max-Effort Rotational Medicine Ball Throw | 7 | Core | Plyometric and agility | batch_21_dec_2026_phase7.md #15 |
| 380 | [ ] | `swing-implement-progression` | Swing Progression with Bat, Racket, or Club | 7 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #32 |
| 381 | [ ] | `contrast-squat-jump` | Contrast Pair: Heavy Squat then Jump | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #105 |
| 382 | [ ] | `crossover-hop` | Crossover Hop for Distance | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #106 |
| 383 | [ ] | `single-leg-hop-for-distance` | Single-Leg Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #54 |
| 384 | [ ] | `sport-specific-drills` | Sport-Specific Drills | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #108 |
| 385 | [ ] | `timed-6m-hop` | Timed 6-Meter Single-Leg Hop | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #110 |
| 386 | [ ] | `triple-hop-for-distance` | Triple Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #55 |
| 387 | [ ] | `interval-throwing` | Interval Throwing Program | 7 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #168 |
| 388 | [ ] | `overhead-sport-swing` | Overhead Sport Swing Progression | 7 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #4 |
