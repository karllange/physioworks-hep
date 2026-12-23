# Exercise phases (COMEBACK 1 to 7)

Every exercise in `exercises.json` has `phase` (the first COMEBACK phase it fits) and `phase_max` (the last). The builder shows the first phase as a numbered, color-coded badge and the range as "Phases 2 to 6". The phase filter and Round Out use the whole range. The clinician still decides what each patient is ready for.

| Phase | Letter | Patient name | Clinical phase | Typical timeline |
|---|---|---|---|---|
| 1 | C | Calm and protect | Max protection | 0-3 weeks (up to 6) |
| 2 | O | Open up loading | Protection and early loading | 2-8 weeks |
| 3 | M | Move well | Functional restoration | 4-14 weeks |
| 4 | E | Expand the load | Progressive overload | 8-20 weeks |
| 5 | B | Bound | Intro to impact and power | 10-24 weeks |
| 6 | A | Agility and deceleration | Deceleration and agility | 4-8 months |
| 7 | C | Compete | Return to sport or performance | 5-12+ months |

## How each phase was set

- **Dr. Carson**: the exercise is in Dr. Carson's protocols. `phase` is the earliest phase it appears in; `phase_max` is the latest (protocol phase names such as "Progressive Overload" were matched to COMEBACK phases).
- **judgment**: not in Dr. Carson's protocols; set from the movement type and difficulty.
- **new**: added in the December 2026 reviews, set by judgment.
- **staff audit**: phase set or changed by the December 22, 2026 clinical audit (PT and OT staff). **staff audit (new)** and **AI review (new)** mark exercises added by that audit.
- `phase_max` is extended past the protocols where the exercise still fits: stretches 3 phases past their start (or through the last protocol phase that uses them, if later), strength work 2 phases past its start, impact work from phase 5 on through 7.

**Type** is each exercise's `exerciseType` (Passive ROM, Assisted ROM, Active ROM, Stretch, Resistance, Balance, Plyometric and agility, Gait and cardio, or Vestibular). Strengthening exercises also have a `contraction`: isometric (a hold), concentric (standard lift and lower), or eccentric (slow lowering, step-downs, landing, or deceleration focus). The builder's Type and Contraction filters use these two fields.

Please mark any you would place differently. Change `phase`, `phase_max`, `exerciseType`, or `contraction` in `exercises.json`; nothing else needs to change.

## Starts in phase 1: Calm and protect (152)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Ankle Alphabet | Ankle | Active ROM | 1 to 3 | new |
| Ankle Circles | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Ankle Inversion and Eversion AROM | Ankle | Active ROM | 1 to 3 | new |
| Ankle Inversion and Eversion Isometrics | Ankle | Resistance · Isometric | 1 to 5 | staff audit |
| Ankle Pumps | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Great Toe ROM | Ankle | Active ROM | 1 to 4 | staff audit |
| Long-Sitting Calf Stretch with Towel | Ankle | Stretch | 1 to 4 | new |
| Plantar Fascia Roll with Small Ball | Ankle | Passive ROM | 1 to 2 | new |
| Seated Heel Raise | Ankle | Resistance · Concentric | 1 to 3 | new |
| Seated Plantar Fascia Stretch | Ankle | Stretch | 1 to 4 | new |
| Short Foot | Ankle | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Toe Curling | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Lifts | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Spreading | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Yoga | Ankle | Active ROM | 1 to 3 | new |
| Towel Scrunch | Ankle | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Corner Balance, Feet Together, Eyes Open | Balance, Ankle, Hip | Balance | 1 to 3 | new |
| Staggered Stance Weight Shift | Balance, Hip, Knee, Ankle | Balance | 1 to 3 | staff audit (new) |
| Belly Breathing | Core, Low back, Mid back | Active ROM | 1 to 3 | staff audit (new) |
| Quadruped Transverse Abdominis Drawing-In | Core, Low back | Resistance · Isometric | 1 to 3 | judgment |
| Supine Transversus Abdominis Bracing | Core, Low back | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Assisted Elbow Bend Stretch | Elbow/Wrist | Passive ROM | 1 to 3 | staff audit (new) |
| Elbow Straightening Stretch on Towel | Elbow/Wrist | Passive ROM | 1 to 3 | staff audit (new) |
| Forearm Pronation and Supination AROM | Elbow/Wrist | Active ROM | 1 to 3 | new |
| Median Nerve Glide at the Wrist | Elbow/Wrist, Hand | Active ROM | 1 to 3 | staff audit (new) |
| Wrist and Hand AROM | Elbow/Wrist | Active ROM | 1 to 3 | Dr. Carson |
| Wrist Bends Up and Down | Elbow/Wrist | Active ROM | 1 to 3 | staff audit (new) |
| Wrist Extension Hold | Elbow/Wrist | Resistance · Isometric | 1 to 3 | staff audit (new) |
| Wrist Flexion Hold | Elbow/Wrist | Resistance · Isometric | 1 to 3 | staff audit (new) |
| Wrist Radial and Ulnar Deviation AROM | Elbow/Wrist | Active ROM | 1 to 3 | new |
| Ball Squeezes | Hand | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Finger Lifts off Table | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Finger Spread | Hand | Active ROM | 1 to 3 | judgment |
| Fingertip Bend with Joint Blocked (FDP) | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Make a Fist and Open (Finger AROM) | Hand | Active ROM | 1 to 3 | new |
| Middle Joint Bend with Knuckle Blocked | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Mirror Hand Movements | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Overhead Fist Pumps | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Pick Up Small Objects | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Place and Hold Fist | Hand | Resistance · Isometric | 1 to 3 | staff audit (new) |
| Single Finger Bend, Other Fingers Held Straight (FDS) | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Tabletop Hand (Bend Big Knuckles, Fingers Straight) | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Tendon Glides | Hand | Active ROM | 1 to 4 | judgment |
| Texture Rub for Sensitive Skin | Hand | Passive ROM | 1 to 3 | staff audit (new) |
| Thumb Opposition AROM | Hand | Active ROM | 1 to 3 | new |
| Thumb Out and Up (Abduction AROM) | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Thumb Tip Bend with Joint Blocked | Hand | Active ROM | 1 to 3 | staff audit (new) |
| Ball-Assisted Hip Flexion | Hip | Assisted ROM | 1 to 2 | Dr. Carson |
| Contract-Relax for Hip Rotation (Assisted) | Hip | Stretch | 1 to 4 | Dr. Carson |
| Glute Bridge | Hip | Resistance · Concentric | 1 to 6 | new |
| Hip Abduction Hold with Belt | Hip | Resistance · Isometric | 1 to 3 | new |
| Hip Circumduction at 30 Degrees (Assisted) | Hip | Passive ROM | 1 to 3 | Dr. Carson |
| Hooklying Isometric Hip Flexion | Hip | Resistance · Isometric | 1 to 3 | new |
| Long Sitting Isometric Hip Adduction and Extension with Ball at Knees | Hip | Resistance · Isometric | 1 to 3 | judgment |
| Prone Lying | Hip | Stretch | 1 to 4 | Dr. Carson |
| Seated Hip Rotations on Stool | Hip | Active ROM | 1 to 3 | Dr. Carson |
| Side-Lying Clamshell | Hip | Resistance · Concentric | 1 to 5 | Dr. Carson |
| Supine Gluteal Sets | Hip | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Supine Hip Adduction Isometric with Ball | Hip | Resistance · Isometric | 1 to 3 | judgment |
| Supine Hip Internal and External Rotation | Hip | Active ROM | 1 to 3 | new |
| Supine Hip Internal Rotation | Hip | Active ROM | 1 to 3 | Dr. Carson |
| Upright Stationary Bike | Hip, Knee | Gait and cardio | 1 to 3 | new |
| Heel Slide | Knee | Assisted ROM | 1 to 3 | Dr. Carson |
| Long Arc Quad | Knee | Active ROM | 1 to 6 | Dr. Carson |
| Long-Sitting Heel Slide with Towel | Knee | Assisted ROM | 1 to 2 | new |
| NuStep | Knee, Hip, Ankle | Gait and cardio | 1 to 4 | Dr. Carson |
| Physioball Knee Flexion | Knee | Assisted ROM | 1 to 2 | Dr. Carson |
| Prone Knee Extension Hang | Knee | Passive ROM | 1 to 3 | Dr. Carson |
| Quad Set with Towel Roll | Knee | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Seated Inferior Patellar Glide | Knee | Passive ROM | 1 to 2 | judgment |
| Seated Knee Bend Off Table | Knee | Assisted ROM | 1 to 3 | Dr. Carson |
| Seated Knee Extension Isometric into Ball | Knee | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Seated Knee Extension Stretch with Chair | Knee | Passive ROM | 1 to 2 | new |
| Seated Patellar Glides | Knee | Passive ROM | 1 to 2 | judgment |
| Stationary Bike | Knee, Hip, Ankle | Gait and cardio | 1 to 3 | new |
| Straight Leg Raise (Supine) | Knee | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Supine Heel Prop (Knee Extension Stretch) | Knee | Passive ROM | 1 to 2 | new |
| Supine Isometric Hamstring Set | Knee | Resistance · Isometric | 1 to 3 | judgment |
| Supine Short Arc Quad | Knee | Resistance · Concentric | 1 to 3 | new |
| Walking with a Rolling Walker | Knee, Ankle | Gait and cardio | 1 to 4 | staff audit |
| Walking with Crutches | Knee, Ankle | Gait and cardio | 1 to 3 | Dr. Carson |
| Wall Slides for Knee Bend | Knee | Assisted ROM | 1 to 2 | Dr. Carson |
| Cat-Camel | Low back | Active ROM | 1 to 4 | judgment |
| Cat-Cow to Child's Pose | Low back | Active ROM | 1 to 3 | new |
| Child's Pose Stretch | Low back | Stretch | 1 to 4 | judgment |
| Child's Pose with Side Bend | Low back | Stretch | 1 to 4 | new |
| Hooklying Single Knee to Chest Stretch | Low back | Stretch | 1 to 4 | judgment |
| Log Roll to Sit | Low back, Hip | Functional | 1 to 3 | staff audit (new) |
| Pelvic Tilt | Low back | Active ROM | 1 to 3 | judgment |
| Prone Press-Up (McKenzie Extension) | Low back | Assisted ROM | 1 to 4 | judgment |
| Prone Press-Up on Elbows | Low back | Stretch | 1 to 4 | judgment |
| Seated Flexion Stretch with Ball | Low back | Stretch | 1 to 4 | new |
| Seated Lumbar Extension | Low back | Active ROM | 1 to 4 | judgment |
| Seated Lumbar Flexion | Low back | Stretch | 1 to 4 | judgment |
| Seated Trunk Rotation AROM | Low back | Active ROM | 1 to 3 | new |
| Standing Lumbar Extension | Low back | Active ROM | 1 to 4 | judgment |
| Standing Lumbar Flexion Stretch at Counter | Low back | Stretch | 1 to 4 | new |
| Standing Side Glide at Wall | Low back | Assisted ROM | 1 to 3 | staff audit (new) |
| Supine Double Knee to Chest | Low back | Stretch | 1 to 4 | judgment |
| Supine Lower Trunk Rotation | Low back | Active ROM | 1 to 4 | judgment |
| Seated Thoracic Extension over Chair | Mid back | Active ROM | 1 to 3 | new |
| Cervical Isometric Extension | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Flexion | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Rotation | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Side Bend | Neck | Resistance · Isometric | 1 to 3 | new |
| Levator Scapulae Stretch | Neck | Stretch | 1 to 4 | judgment |
| Seated Cervical Extension AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Flexion AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Rotation AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Sidebending AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Chin Tuck with Retraction | Neck | Active ROM | 1 to 3 | judgment |
| Standing Lower Neck and Upper Back Stretch | Neck | Stretch | 1 to 4 | new |
| Sternocleidomastoid Stretch | Neck | Stretch | 1 to 4 | new |
| Supine Chin Tuck | Neck | Active ROM | 1 to 3 | new |
| Supine Suboccipital Release with Tennis Ball | Neck | Passive ROM | 1 to 2 | new |
| Upper Trapezius Stretch | Neck | Stretch | 1 to 4 | judgment |
| Arm Hangs Out of the Sling | Shoulder | Passive ROM | 1 to 2 | Dr. Carson |
| Isometric Shoulder Abduction at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Extension at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder External Rotation | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Flexion at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Internal Rotation | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Scapular Retraction and Depression | Shoulder, Neck | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Seated Shoulder Abduction Towel Slide | Shoulder | Assisted ROM | 1 to 2 | new |
| Seated Shoulder Flexion with Pulley | Shoulder | Assisted ROM | 1 to 2 | new |
| Shoulder Flexion Wall Slide with Towel | Shoulder | Assisted ROM | 1 to 2 | new |
| Shoulder Isometrics In Neutral | Shoulder | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Standing Pendulum | Shoulder | Passive ROM | 1 to 2 | Dr. Carson |
| Standing Shoulder and Trunk Flexion at Table | Shoulder | Assisted ROM | 1 to 2 | new |
| Standing Shoulder External Rotation with Dowel | Shoulder | Assisted ROM | 1 to 2 | new |
| Standing Shoulder Flexion Wall Walk | Shoulder | Assisted ROM | 1 to 2 | new |
| Supine Chest Stretch with Elbows Bent | Shoulder | Stretch | 1 to 4 | new |
| Supine Shoulder External Rotation with Wand | Shoulder | Passive ROM | 1 to 5 | staff audit |
| Supine Shoulder Flexion with Dowel | Shoulder | Assisted ROM | 1 to 4 | Dr. Carson |
| Supine Shoulder Flexion with Hands Clasped | Shoulder | Assisted ROM | 1 to 2 | new |
| Table Slide Shoulder Flexion | Shoulder | Assisted ROM | 1 to 2 | new |
| Brock String | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Gaze Stabilization (VOR x1), Seated | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Liberatory (Semont) Maneuver, Posterior Canal | Vestibular, Balance | Vestibular | 1 to 2 | new |
| Pencil Push-Ups | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Diagonal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Horizontal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Vertical | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Fold-Over Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Head Nods Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Head Turns Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Nose to Knee Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Self-Epley Maneuver | Vestibular, Balance | Vestibular | 1 to 2 | new |
| Smooth Pursuit, Diagonal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Smooth Pursuit, Horizontal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Smooth Pursuit, Vertical | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Supine to Sidelying Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |

## Starts in phase 2: Open up loading (176)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| 4-Way Ankle with Elastic Band | Ankle | Resistance · Concentric | 2 to 4 | judgment |
| Band Ankle Dorsiflexion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Eversion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Inversion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Plantarflexion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Knee to Wall Ankle Stretch | Ankle | Active ROM | 2 to 4 | staff audit (new) |
| Seated BAPS Board | Ankle, Balance | Active ROM | 2 to 4 | Dr. Carson |
| Standing Calf Stretch on Step | Ankle | Stretch | 2 to 5 | new |
| Standing Gastrocnemius Wall Stretch | Ankle | Stretch | 2 to 6 | staff audit |
| Standing Short Foot (Arch Lift) | Ankle | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing Soleus Wall Stretch | Ankle | Stretch | 2 to 5 | judgment |
| Corner Balance, Feet Together, Eyes Closed | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Lateral Weight Shift on Airex Pad | Balance, Ankle | Balance | 2 to 4 | Dr. Carson |
| Romberg to Tandem Stance Progression | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Semi-Tandem Corner Balance, Eyes Open | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Single-Leg Stance | Balance, Ankle | Balance | 2 to 5 | Dr. Carson |
| Tandem Stance | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Abdominal Press into Ball | Core, Low back | Resistance · Isometric | 2 to 4 | new |
| Hooklying Sequential Leg March and Lower | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Modified Curl-Up (McGill) | Core, Low back | Resistance · Concentric | 2 to 4 | judgment |
| Pallof Press | Core, Low back | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Plank on Knees | Core, Low back | Resistance · Isometric | 2 to 4 | judgment |
| Quadruped Alternating Arm Lift | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Side Plank from Knees | Core, Low back | Resistance · Isometric | 2 to 4 | staff audit |
| Supine 90/90 Abdominal Bracing | Core, Low back | Resistance · Isometric | 2 to 4 | new |
| Supine 90/90 Alternating Toe Touch | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Supine Marching with Core Brace | Core, Low back | Resistance · Concentric | 2 to 4 | judgment |
| Assisted Forearm Rotation Stretch with Hammer | Elbow/Wrist | Stretch | 2 to 4 | staff audit (new) |
| Band Bicep Curl | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Tricep Pushdown | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Wrist Extension | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Wrist Flexion | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Dart Thrower's Wrist Motion | Elbow/Wrist | Active ROM | 2 to 4 | staff audit (new) |
| Eccentric Wrist Extension | Elbow/Wrist | Resistance · Eccentric | 2 to 4 | judgment |
| Elbow AROM | Elbow/Wrist | Active ROM | 2 to 4 | Dr. Carson |
| Forearm Pronation and Supination with Hammer or Weight | Elbow/Wrist | Resistance · Concentric | 2 to 4 | judgment |
| Radial Nerve Glide | Elbow/Wrist, Shoulder | Active ROM | 2 to 4 | staff audit (new) |
| Standing Median Nerve Glide | Elbow/Wrist | Active ROM | 2 to 5 | new |
| Ulnar Nerve Glide | Elbow/Wrist | Active ROM | 2 to 5 | new |
| Wrist Extensor Stretch | Elbow/Wrist | Stretch | 2 to 5 | judgment |
| Wrist Flexor Stretch | Elbow/Wrist | Stretch | 2 to 5 | new |
| Wrist Prayer Stretch | Elbow/Wrist | Stretch | 2 to 5 | new |
| Assisted Finger Straightening Stretch | Hand | Passive ROM | 2 to 4 | staff audit (new) |
| Assisted Full Fist Stretch | Hand | Passive ROM | 2 to 4 | staff audit (new) |
| Card Turning | Hand, Elbow/Wrist | Active ROM | 2 to 4 | staff audit (new) |
| Finger Extension with Rubber Band | Hand | Resistance · Concentric | 2 to 4 | new |
| Name the Object with Eyes Closed | Hand | Active ROM | 2 to 4 | staff audit (new) |
| Putty Finger Squeeze (Side to Side) | Hand | Resistance · Concentric | 2 to 4 | staff audit (new) |
| Putty Grip Squeeze | Hand | Resistance · Concentric | 2 to 4 | judgment |
| Putty Key Pinch | Hand | Resistance · Concentric | 2 to 4 | staff audit (new) |
| Putty Pinch (Pad to Pad) | Hand | Resistance · Concentric | 2 to 4 | new |
| Putty Three-Finger Pinch | Hand | Resistance · Concentric | 2 to 4 | staff audit (new) |
| Rice Bucket Hand Exercises | Hand | Resistance · Concentric | 2 to 6 | staff audit |
| Scar Massage | Hand | Passive ROM | 2 to 4 | staff audit (new) |
| Thumb "C" Hold with Index Push | Hand | Resistance · Isometric | 2 to 4 | staff audit (new) |
| Thumb Web Space Stretch | Hand | Stretch | 2 to 4 | staff audit (new) |
| Bent Knee Fallouts | Hip | Active ROM | 2 to 4 | judgment |
| Bridge with Ball Between Knees | Hip | Resistance · Concentric | 2 to 4 | new |
| Clamshell with Resistance | Hip | Resistance · Concentric | 2 to 5 | staff audit |
| Figure-4 Piriformis Stretch | Hip | Stretch | 2 to 5 | judgment |
| Gentle Hip Circles | Hip | Active ROM | 2 to 4 | Dr. Carson |
| Half-Kneeling Hip Flexor Stretch | Hip | Stretch | 2 to 5 | Dr. Carson |
| Hooklying Clamshell with Band | Hip | Resistance · Concentric | 2 to 4 | new |
| Modified Thomas Stretch | Hip | Stretch | 2 to 5 | judgment |
| Prone Hip Extension | Hip | Resistance · Concentric | 2 to 4 | judgment |
| Prone Hip Extension Holds over Bench | Hip | Resistance · Isometric | 2 to 5 | staff audit |
| Prone Hip Extension, Hips at Table Edge | Hip | Resistance · Concentric | 2 to 4 | new |
| Prone Hip Internal Rotation with Band | Hip | Resistance · Concentric | 2 to 4 | new |
| Quadruped Hip Extension On Bench | Hip | Resistance · Concentric | 2 to 5 | staff audit |
| Seated Hip Flexion | Hip | Active ROM | 2 to 5 | staff audit |
| Seated Hip Internal and External Rotation | Hip | Active ROM | 2 to 4 | Dr. Carson |
| Seated Piriformis Stretch | Hip | Stretch | 2 to 5 | new |
| Side Stepping with Counter Support | Hip | Resistance · Concentric | 2 to 4 | new |
| Side-Lying Hip Abduction | Hip | Resistance · Concentric | 2 to 5 | staff audit |
| Sidelying Hip Adduction | Hip | Resistance · Concentric | 2 to 4 | judgment |
| Sidelying Reverse Clamshell | Hip | Resistance · Concentric | 2 to 4 | new |
| Sidelying TFL Stretch | Hip | Stretch | 2 to 5 | judgment |
| Standing Hip Abduction | Hip | Active ROM | 2 to 4 | new |
| Standing Hip Extension | Hip | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing Hip Flexion | Hip | Active ROM | 2 to 5 | staff audit |
| Standing Hip Flexion with Band | Hip | Resistance · Concentric | 2 to 4 | new |
| Standing Hip Flexor Stretch | Hip | Stretch | 2 to 5 | new |
| Standing Hip Rotations On Stool | Hip | Active ROM | 2 to 4 | Dr. Carson |
| Standing IT Band Stretch | Hip | Stretch | 2 to 5 | new |
| Supine Butterfly Groin Stretch | Hip | Stretch | 2 to 5 | new |
| Supine IT Band Stretch with Strap | Hip | Stretch | 2 to 5 | new |
| Supine Pelvic Floor Stretch (Happy Baby) | Hip | Stretch | 2 to 5 | new |
| Supine Piriformis Stretch with Foot on Ground | Hip | Stretch | 2 to 5 | judgment |
| Supine Piriformis Stretch with Leg Straight | Hip | Stretch | 2 to 5 | new |
| Supine Piriformis Stretch, Knee to Opposite Shoulder | Hip | Stretch | 2 to 5 | new |
| Walking Program | Hip, Knee, Ankle, Whole body | Gait and cardio | 2 to 4 | staff audit (new) |
| Double-Leg Shuttle Press | Knee | Resistance · Concentric | 2 to 4 | new |
| Eccentric Shuttle Press | Knee | Resistance · Eccentric | 2 to 7 | staff audit |
| Feet Together On Foam | Knee, Ankle, Balance | Balance | 2 to 5 | staff audit |
| Knee Bend Stretch on Step | Knee | Assisted ROM | 2 to 3 | Dr. Carson |
| Low Hurdle Step-Overs | Knee, Hip | Gait and cardio | 2 to 4 | Dr. Carson |
| Mini Squat with Counter Support | Knee, Hip, Ankle | Resistance · Concentric | 2 to 5 | staff audit |
| Prone Hamstring Curl | Knee | Resistance · Concentric | 2 to 5 | staff audit |
| Prone Quad Stretch | Knee | Stretch | 2 to 5 | Dr. Carson |
| Quadruped Rock Backs | Knee, Hip | Active ROM | 2 to 5 | Dr. Carson |
| Seated Hamstring Curl with Band | Knee | Resistance · Concentric | 2 to 4 | new |
| Seated Hamstring Stretch | Knee | Stretch | 2 to 5 | judgment |
| Seated Knee Extension with Band | Knee | Resistance · Concentric | 2 to 4 | new |
| Seated Table Hamstring Stretch | Knee | Stretch | 2 to 5 | judgment |
| Sit to Stand | Knee, Hip, Ankle | Resistance · Concentric | 2 to 4 | new |
| Squat with Chair Touch | Knee, Hip, Ankle | Resistance · Concentric | 2 to 4 | new |
| Stair Climbing Practice | Knee, Hip, Ankle, Balance | Functional | 2 to 4 | staff audit (new) |
| Standing Hamstring Activation | Knee | Resistance · Isometric | 2 to 6 | staff audit |
| Standing Hamstring Curl | Knee | Resistance · Concentric | 2 to 3 | staff audit |
| Standing Hamstring Stretch on Step | Knee | Stretch | 2 to 5 | new |
| Standing Quadriceps Stretch | Knee | Stretch | 2 to 5 | new |
| Standing Quadriceps Stretch with Chair | Knee | Stretch | 2 to 5 | new |
| Supine Hamstring Stretch | Knee | Stretch | 2 to 5 | new |
| Supine Hamstring Stretch with Strap | Knee | Stretch | 2 to 5 | new |
| Supine Knee Extension Stretch with Weight | Knee | Passive ROM | 2 to 3 | new |
| Supine Leg Press into Ball | Knee | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Terminal Knee Extension (Band) | Knee | Resistance · Concentric | 2 to 5 | Dr. Carson |
| Tibial Rotation | Knee | Active ROM | 2 to 5 | staff audit |
| Walking with a Cane or Assistive Device | Knee, Ankle | Gait and cardio | 2 to 5 | staff audit |
| Bird Dog | Low back, Core | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Dead Bug | Low back, Core | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Prone Femoral Nerve Glide | Low back, Hip, Knee | Active ROM | 2 to 4 | staff audit (new) |
| Seated Slump Nerve Glide (Slider) | Low back | Active ROM | 2 to 5 | new |
| Standing Quadratus Lumborum Stretch with Chair | Low back | Stretch | 2 to 5 | new |
| Standing Sidebends | Low back | Active ROM | 2 to 5 | judgment |
| Supine Sciatic Nerve Glide | Low back | Active ROM | 2 to 5 | new |
| Foam Roller Thoracic Extension | Mid back | Stretch | 2 to 5 | judgment |
| Quadruped Thread the Needle | Mid back | Stretch | 2 to 5 | judgment |
| Seated Thoracic Extension with Overhead Reach | Mid back | Active ROM | 2 to 4 | new |
| Side-Lying Open Book | Mid back | Stretch | 2 to 5 | judgment |
| Standing L Stretch at Counter | Mid back | Stretch | 2 to 5 | new |
| Seated Assisted Cervical Rotation with Towel | Neck | Assisted ROM | 2 to 3 | new |
| Band External Rotation at 0° with Towel Roll | Shoulder | Resistance · Concentric | 2 to 3 | staff audit |
| Band External Rotation with Scapular Retraction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Internal Rotation at 0° | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Band Internal Rotation in Scapular Plane | Shoulder | Resistance · Concentric | 2 to 3 | staff audit |
| Band Resisted Seated Row | Shoulder | Resistance · Concentric | 2 to 5 | staff audit |
| Band Scapular Retraction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Shoulder Abduction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Shoulder Extension | Shoulder | Resistance · Concentric | 2 to 5 | staff audit |
| Band Shoulder Flexion | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Corner Pec Major Stretch | Shoulder | Stretch | 2 to 5 | new |
| Corner Pec Minor Stretch | Shoulder | Stretch | 2 to 5 | new |
| Cross-Body Shoulder Stretch | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 120 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 60 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 90 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Hand Behind Back Reach (Internal Rotation AROM) | Shoulder | Active ROM | 2 to 4 | new |
| Hands and Knees Shoulder Blade Push | Shoulder | Resistance · Concentric | 2 to 4 | staff audit (new) |
| Low Trap Setting at Wall | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Prone Scapular Row off Table | Shoulder | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Rhythmic Stabilization (Assisted) | Shoulder | Resistance · Isometric | 2 to 3 | staff audit |
| Scaption to Shoulder Height (Under 90 Degrees) | Shoulder | Active ROM | 2 to 3 | staff audit |
| Serratus Wall Slide with Band | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Shoulder Doorway Isometrics (25 to 50% Effort) | Shoulder | Resistance · Isometric | 2 to 4 | Dr. Carson |
| Sidelying Shoulder Abduction, Palm Forward | Shoulder | Active ROM | 2 to 4 | new |
| Sidelying Shoulder External Rotation AROM | Shoulder | Active ROM | 2 to 4 | new |
| Sleeper Stretch | Shoulder | Stretch | 2 to 5 | judgment |
| Standing Band Horizontal Abduction | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Standing Band Row | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Standing Biceps Stretch at Wall | Shoulder | Stretch | 2 to 5 | new |
| Standing Shoulder Abduction AROM | Shoulder | Active ROM | 2 to 4 | new |
| Standing Shoulder Extension AROM | Shoulder | Active ROM | 2 to 4 | new |
| Standing Shoulder Extension with Dowel | Shoulder | Assisted ROM | 2 to 3 | new |
| Standing Shoulder Flexion AROM | Shoulder | Active ROM | 2 to 4 | new |
| Supine Arm Raise (Active) | Shoulder | Active ROM | 2 to 4 | staff audit (new) |
| Supine Band Horizontal Abduction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Supine Serratus Punch with Dumbbell | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Wall Push-Up | Shoulder | Resistance · Concentric | 2 to 4 | staff audit (new) |
| Gaze Stabilization (VOR x1), Standing | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Sidelying to Sidelying Habituation | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Balance with Head Nods | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Balance with Head Turns | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Ball Circles with Eyes Following | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Supine to Long Sitting Habituation | Vestibular, Balance | Vestibular | 2 to 4 | new |
| VOR Cancellation, Seated | Vestibular, Balance | Vestibular | 2 to 4 | new |

## Starts in phase 3: Move well (134)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Backward Walking | Ankle | Gait and cardio | 3 to 5 | Dr. Carson |
| Bent-Knee Calf Raise | Ankle | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Half-Kneeling Ankle Circles | Ankle | Active ROM | 3 to 6 | staff audit |
| Heel Raise with Toes on Towel | Ankle | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Seated Calf Raise with Weight | Ankle | Resistance · Concentric | 3 to 5 | new |
| Standing BAPS Board | Ankle, Balance | Balance | 3 to 5 | Dr. Carson |
| Standing Eccentric Heel Raise | Ankle | Resistance · Eccentric | 3 to 5 | new |
| Standing Heel Raise, Both Legs | Ankle, Knee, Balance | Resistance · Concentric | 3 to 7 | staff audit |
| Star Drill | Ankle, Balance | Balance | 3 to 5 | Dr. Carson |
| Star Drill On Wedge | Ankle, Balance | Balance | 3 to 5 | Dr. Carson |
| Tandem Walking | Ankle, Balance | Balance | 3 to 6 | staff audit |
| Toe Raises | Ankle | Resistance · Concentric | 3 to 7 | staff audit |
| Treadmill Walking | Ankle | Gait and cardio | 3 to 5 | Dr. Carson |
| 3-Way Balance Reach | Balance, Ankle | Balance | 3 to 5 | new |
| Forward T Balance | Balance, Hip, Knee, Ankle | Balance | 3 to 6 | staff audit |
| Four-Square Stepping | Balance, Hip, Knee, Ankle | Balance | 3 to 5 | staff audit (new) |
| Getting Up from the Floor | Balance, Hip, Knee, Whole body | Functional | 3 to 5 | staff audit (new) |
| Semi-Tandem Corner Balance, Eyes Closed | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Tandem Romberg Stance with Head Turns | Balance, Ankle | Balance | 3 to 5 | Dr. Carson |
| Tandem Stance on Foam | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Tandem Stance, Eyes Closed | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Walking While Counting | Balance, Hip, Ankle | Gait and cardio | 3 to 5 | staff audit (new) |
| Cable Column Rotation | Core, Low back | Resistance · Concentric | 3 to 4 | staff audit |
| Half-Kneeling Diagonal Chops with Medicine Ball | Core, Knee, Ankle, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Half-Kneeling Diagonal Lift with Resistance | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Modified Side Plank with Hip Abduction | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Mountain Climbers, Slow | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Rolling Patterns | Core, Hip, Low back | Active ROM | 3 to 4 | Dr. Carson |
| Side Plank on Elbow | Core, Low back | Resistance · Isometric | 3 to 5 | judgment |
| Standard Plank | Core, Low back | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Standing Diagonal Chops with Medicine Ball | Core, Knee, Ankle, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Swiss Ball March | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Bicep Curl with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| FlexBar Twist (Tyler Twist) | Elbow/Wrist | Resistance · Eccentric | 3 to 6 | staff audit |
| Hand Weight Shifts on Table | Elbow/Wrist, Shoulder | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Overhead Tricep Extension with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Radial and Ulnar Deviation with Hammer | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Wrist Curl (Flexion) with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Wrist Extension with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Buttons, Zippers and Ties Practice | Hand | Functional | 3 to 5 | staff audit (new) |
| Clothespin Pinch and Place | Hand, Elbow/Wrist | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Coin Palm to Fingertip | Hand | Active ROM | 3 to 5 | staff audit (new) |
| Nuts and Bolts Assembly | Hand, Elbow/Wrist | Active ROM | 3 to 5 | staff audit (new) |
| Tool Turning Practice | Hand, Elbow/Wrist | Functional | 3 to 5 | staff audit (new) |
| Back Extension Holds (45 Degree Bench) | Hip | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Back Extensions (45 Degree Bench) | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Backward Monster Walks | Hip | Resistance · Concentric | 3 to 5 | new |
| Bridge with Heels on Swiss Ball | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Bridge with Hip Abduction and Resistance | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Cable Resisted 4 Way Hip Strengthening | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Couch Stretch | Hip, Knee | Stretch | 3 to 5 | staff audit (new) |
| Forward Monster Walks | Hip | Resistance · Concentric | 3 to 5 | new |
| Half-Kneeling Hip Flexor Stretch with Side Bend | Hip | Stretch | 3 to 6 | new |
| Hip 90/90 Stretch | Hip | Stretch | 3 to 7 | staff audit |
| Hip Abduction with Resistance Loop | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Hip Extension with Resistance Loop | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Hip Hike Holds | Hip | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Hip Hikes | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Marching Bridge | Hip | Resistance · Concentric | 3 to 5 | new |
| Prone Hip Extension with Ankle Weight | Hip | Resistance · Concentric | 3 to 5 | new |
| Runner’s Stretch | Hip | Stretch | 3 to 7 | staff audit |
| Seated Hip Rotation with Band | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Side Lunge Adductor Stretch | Hip | Stretch | 3 to 6 | new |
| Side Stepping with Resistance at Ankles | Hip, Knee, Ankle | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Side Stepping with Resistance at Feet | Hip, Knee | Resistance · Concentric | 3 to 5 | judgment |
| Sidelying Hip Abduction with Ankle Weight | Hip | Resistance · Concentric | 3 to 5 | new |
| Single-Leg Bridge with Leg Supported | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Single-Leg Romanian Deadlift Reach | Hip, Knee, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Standing Hip Adduction with Band | Hip | Resistance · Concentric | 3 to 5 | new |
| Sumo Squat | Hip, Knee, Ankle | Resistance · Concentric | 3 to 6 | staff audit |
| World’s Greatest Stretch | Hip | Stretch | 3 to 7 | staff audit |
| Forward Step Up | Knee, Hip, Ankle | Resistance · Concentric | 3 to 6 | Dr. Carson |
| High Hurdle Step-Overs | Knee, Hip, Ankle | Gait and cardio | 3 to 4 | staff audit |
| Incline Treadmill Walking | Knee, Ankle | Gait and cardio | 3 to 6 | staff audit |
| Kneeling and Crouching Tolerance | Knee, Hip, Whole body | Functional | 3 to 5 | staff audit (new) |
| Lateral Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 3 to 7 | staff audit |
| Leg Press Machine | Knee | Resistance · Concentric | 3 to 7 | staff audit |
| Long Arc Quad with Ankle Weight | Knee | Resistance · Concentric | 3 to 5 | new |
| Machine Leg Curls | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Marching On Foam | Knee, Hip, Balance | Balance | 3 to 5 | Dr. Carson |
| Sidelying Shuttle Press | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Single-Leg Shuttle Press | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Spanish Squat Hold | Knee, Hip | Resistance · Isometric | 3 to 5 | staff audit (new) |
| Split Squat | Knee, Hip, Ankle | Resistance · Concentric | 3 to 7 | staff audit |
| Split Squat with Wedge | Knee, Hip, Ankle | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Squat | Knee, Hip, Ankle | Resistance · Concentric | 3 to 6 | Dr. Carson |
| Standing Hamstring Curl with Ankle Weight | Knee | Resistance · Concentric | 3 to 5 | new |
| Wall Sits | Knee | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Full Superman on Table | Low back, Core | Resistance · Concentric | 3 to 5 | judgment |
| Hip Hinge with Dowel | Low back, Hip | Resistance · Concentric | 3 to 5 | new |
| Prone Alternating Arm and Leg Lifts | Low back, Core | Resistance · Concentric | 3 to 5 | new |
| Seated Sciatic Nerve Tensioner | Low back | Active ROM | 3 to 5 | staff audit |
| Standing Band Trunk Rotation | Low back | Resistance · Concentric | 3 to 5 | new |
| Prone Upper Back Lift | Mid back, Shoulder | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Four-Point Neck Stability with Arm Reach | Neck | Resistance · Isometric | 3 to 7 | staff audit |
| Prone Neck Extension Hold | Neck | Resistance · Isometric | 3 to 5 | new |
| Quadruped Neck Stabilization | Neck | Resistance · Concentric | 3 to 5 | new |
| Supine Chin Tuck with Head Lift | Neck | Resistance · Concentric | 3 to 5 | new |
| Arm Bike (UBE), Light Resistance | Shoulder | Gait and cardio | 3 to 5 | Dr. Carson |
| Band Chest Fly (Horizontal Adduction) | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Band Diagonal Horizontal Abduction | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Behind-the-Back Stretch with Strap | Shoulder | Stretch | 3 to 7 | staff audit |
| Counter Push-Up | Shoulder | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Cross Symmetry Walk Outs | Shoulder | Resistance · Concentric | 3 to 4 | staff audit |
| I, Y, T Wall Slides | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Kneeling Chest and Lat Stretch on Chair | Shoulder | Stretch | 3 to 6 | new |
| Overhead Reach Tolerance | Shoulder, Neck | Functional | 3 to 5 | staff audit (new) |
| Prone Row on Incline Bench | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Prone T Raise (Horizontal Abduction) | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Prone W Raise | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Prone Y Raise | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Seated Chair Press-Up | Shoulder, Elbow/Wrist | Resistance · Concentric | 3 to 5 | staff audit (new) |
| Shoulder Shrugs with Dumbbells | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Sidelying Shoulder External Rotation with Dumbbell | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Sidelying Shoulder Internal Rotation with Dumbbell | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Standing Scaption (Full Can) | Shoulder | Resistance · Concentric | 3 to 7 | staff audit |
| Standing Shoulder Abduction with Dumbbells | Shoulder | Resistance · Concentric | 3 to 7 | staff audit |
| Standing Shoulder Flexion with Dumbbell | Shoulder | Resistance · Concentric | 3 to 7 | staff audit |
| Standing Wall Ball Circles | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Wall Clock with Band | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Wall End Range Isometrics | Shoulder | Resistance · Isometric | 3 to 6 | staff audit |
| Ball Toss with Eye Tracking | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Corner Balance, Feet Apart, Eyes Closed with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Gaze Stabilization (VOR x2), Standing | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Remembered Target with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Remembered Target with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Semi-Tandem Corner Balance with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Standing Diagonal Ball Lift with Eyes Following | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Tandem Stance with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| VOR Cancellation, Standing | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking Gaze Stabilization | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |

## Starts in phase 4: Expand the load (104)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Heel Walks and Toe Walks | Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Single-Leg Calf Raise | Ankle, Knee, Balance | Resistance · Concentric | 4 to 6 | new |
| Star Drill On Unstable Surface | Ankle, Balance | Balance | 4 to 6 | Dr. Carson |
| Tib Bar Raises | Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Toe Walks | Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Weighted Calf Raise | Ankle, Knee | Resistance · Concentric | 4 to 7 | staff audit |
| Backward Tandem Walking | Balance, Ankle, Hip | Balance | 4 to 6 | new |
| Reactive Multidirectional Step | Balance, Hip, Knee, Ankle | Balance | 4 to 7 | AI review (new) |
| Single-Leg Balance with Ball Catch | Balance, Hip, Knee, Ankle | Balance | 4 to 7 | staff audit |
| Single-Leg Balance with Perturbations | Balance, Hip, Knee, Ankle | Balance | 4 to 7 | staff audit |
| Single-Leg Balance, Eyes Closed | Balance, Ankle, Knee, Hip | Balance | 4 to 6 | new |
| Tandem Stance on Foam, Eyes Closed | Balance, Ankle, Hip | Balance | 4 to 6 | new |
| Ab Wheel Rollout from Knees | Core, Low back | Resistance · Concentric | 4 to 7 | staff audit |
| Bear Crawl | Core, Hip, Knee, Low back, Shoulder, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Bird Dog on Foam Roll | Core, Balance, Low back | Resistance · Concentric | 4 to 5 | judgment |
| Farmer Walks | Core, Hip, Knee, Ankle, Low back | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Front Box Carry | Core, Low back, Whole body | Functional | 4 to 6 | staff audit (new) |
| Half-Kneeling Halos | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Hanging Knee Raise | Core, Low back | Resistance · Concentric | 4 to 7 | staff audit |
| Kettlebell Pass-Through | Core, Low back | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Landmine Rotation | Core, Hip, Low back | Resistance · Concentric | 4 to 7 | staff audit |
| Lift and Turn with Feet | Core, Low back, Hip | Functional | 4 to 6 | staff audit (new) |
| Loaded Carry Medley | Core, Hip, Knee, Ankle, Low back, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Pallof Press with Rotation | Core, Low back | Resistance · Concentric | 4 to 6 | new |
| Plank with Arm Reach | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | new |
| Side Plank with Rotation | Core, Hip, Low back, Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Suitcase Carry | Core, Hip, Knee, Ankle, Low back, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Tall Kneeling Halos | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Turkish Get-Up | Core, Hip, Knee, Low back, Shoulder, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Leverage Bar Rotations | Elbow/Wrist | Resistance · Concentric | 4 to 7 | staff audit |
| Wrist Roller | Elbow/Wrist | Resistance · Concentric | 4 to 6 | new |
| Grip Carry with Thick Handles | Hand, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Max-Effort Towel Wring | Hand | Resistance · Isometric | 4 to 7 | staff audit |
| Plate Pinch Hold | Hand | Resistance · Isometric | 4 to 6 | new |
| Supported Bar Hang | Hand | Resistance · Isometric | 4 to 7 | staff audit |
| Barbell Hip Thrust | Hip | Resistance · Concentric | 4 to 7 | staff audit |
| Copenhagen Side Plank | Hip | Resistance · Isometric | 4 to 7 | staff audit |
| Dumbbell Romanian Deadlift (DB RDL) | Hip, Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Hip Airplane | Hip, Knee, Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Kettlebell Deadlift | Hip, Knee | Resistance · Concentric | 4 to 6 | new |
| Rotational Deadlift | Hip, Knee | Resistance · Concentric | 4 to 7 | staff audit |
| Single-Leg Bridge | Hip | Resistance · Concentric | 4 to 6 | new |
| Single-Leg Dumbbell Romanian Deadlift | Hip, Knee, Ankle, Balance | Resistance · Concentric | 4 to 7 | staff audit |
| TRX Cossack Squat | Hip, Knee, Ankle | Resistance · Concentric | 4 to 5 | staff audit |
| Wall Knee Drives | Hip | Active ROM | 4 to 6 | Dr. Carson |
| Bulgarian Split Squat | Knee, Hip, Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Dip Bar Assisted Slantboard Squat | Knee, Hip, Ankle | Resistance · Eccentric | 4 to 6 | Dr. Carson |
| Double-Leg Machine Knee Extension | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Double-Leg Machine Knee Extension, Full Range | Knee | Resistance · Eccentric | 4 to 7 | staff audit |
| Flywheel Squat (Exxentric) | Knee, Hip, Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Forward Lunge | Knee, Hip, Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Forward Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 4 to 7 | staff audit |
| Goblet Squat | Knee, Hip, Ankle | Resistance · Concentric | 4 to 7 | staff audit |
| Hamstring Ball Curls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Heavy Single-Leg Machine Knee Extension | Knee | Resistance · Eccentric | 4 to 7 | staff audit |
| Kickstand Squat | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Lateral Lunge | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Lateral Lunge with Slider | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lunge Matrix | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lunge Matrix on Slider | Knee, Hip, Ankle | Resistance · Concentric | 4 to 5 | staff audit |
| Lunge on Slider | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Nordic Hamstring Curl | Knee | Resistance · Eccentric | 4 to 7 | staff audit |
| Runner's Step-Up | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Single-Leg Knee Extension Holds | Knee | Resistance · Isometric | 4 to 6 | Dr. Carson |
| Single-Leg Machine Knee Extension | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Single-Leg Pallof Press on Foam | Knee, Ankle, Balance | Resistance · Concentric | 4 to 7 | staff audit |
| Single-Leg Squat to Box | Knee, Hip, Ankle, Balance | Resistance · Concentric | 4 to 6 | new |
| Slantboard Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 4 to 7 | staff audit |
| Sled Pulls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Sled Pushes | Knee | Resistance · Concentric | 4 to 7 | staff audit |
| Sled Pushes and Pulls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Split Squat Isometric Holds | Knee, Hip, Ankle | Resistance · Isometric | 4 to 7 | staff audit |
| Step Ladder Climbing | Knee, Hip, Ankle, Shoulder, Balance | Functional | 4 to 6 | staff audit (new) |
| Weighted Step-Up | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Floor to Waist Box Lift | Low back, Hip, Knee, Whole body | Functional | 4 to 6 | staff audit (new) |
| Standing Side Bend with Dumbbell | Low back | Resistance · Concentric | 4 to 6 | new |
| Trap Bar Deadlift | Low back, Hip, Knee | Resistance · Concentric | 4 to 7 | staff audit |
| Band Neck Isometric Walkouts | Neck | Resistance · Isometric | 4 to 6 | new |
| Heavy Band Neck Strengthening, 4-Way | Neck | Resistance · Concentric | 4 to 7 | staff audit |
| Neck Stability with Partner Pushes | Neck | Resistance · Isometric | 4 to 7 | staff audit |
| Arnold Press | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Barbell Inverted Row | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Bent Over Rows | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Bottoms-Up Kettlebell Press | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| D2 Diagonal with Band | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Dumbbell Chest Press | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Half-Kneeling Landmine Press | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Lat Pulldown | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Overhead Carry | Shoulder, Hip, Knee, Ankle, Whole body | Resistance · Concentric | 4 to 7 | staff audit |
| Prone Y, T, I, W | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Push Ups | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Reactive Band External Rotation Hold | Shoulder | Resistance · Isometric | 4 to 6 | new |
| Reactive Band Internal Rotation Hold | Shoulder | Resistance · Isometric | 4 to 6 | new |
| Shoulder Press | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Shoulder Taps | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Standing Band External Rotation at 90 Degrees | Shoulder | Resistance · Concentric | 4 to 6 | new |
| TRX Rows | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| TRX Ys | Shoulder | Resistance · Concentric | 4 to 7 | staff audit |
| Waist to Shoulder Shelf Lift | Shoulder, Core, Whole body | Functional | 4 to 6 | staff audit (new) |
| Backward Walking Gaze Stabilization | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Ball Toss with Eye Tracking While Walking | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Narrow Stance, Eyes Closed, with Head Nods | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Scanning While Dribbling or Carrying a Ball | Vestibular, Balance | Vestibular | 4 to 7 | staff audit |
| Walking with Diagonal Head Turns | Vestibular, Balance | Vestibular | 4 to 6 | new |

## Starts in phase 5: Bound (29)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Agility Ladder | Ankle, Knee | Plyometric and agility | 5 to 7 | Dr. Carson |
| Hop Over Hurdle | Ankle, Hip, Knee, Balance | Plyometric and agility | 5 to 7 | staff audit |
| Jump Rope | Ankle, Knee | Plyometric and agility | 5 to 7 | new |
| Medicine Ball Drops | Ankle | Plyometric and agility | 5 to 7 | staff audit |
| Mini Hops | Ankle, Knee, Balance | Plyometric and agility | 5 to 7 | Dr. Carson |
| Pogo Hops | Ankle, Knee, Balance | Plyometric and agility | 5 to 7 | new |
| Single-Leg Hops in Place | Ankle, Knee, Hip, Balance | Plyometric and agility | 5 to 7 | new |
| Medicine Ball Slams | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 5 to 7 | staff audit |
| Rotational Medicine Ball Throw | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 5 to 7 | staff audit |
| Medicine Ball Forearm Snap Passes | Elbow/Wrist | Plyometric and agility | 5 to 7 | staff audit |
| One-Hand Reactive Ball Catches | Elbow/Wrist | Plyometric and agility | 5 to 7 | staff audit |
| Wrist Flick Ball Throws | Elbow/Wrist | Plyometric and agility | 5 to 7 | staff audit |
| Grip Power Catch and Squeeze | Hand | Resistance · Concentric | 5 to 7 | staff audit |
| Rubber Band Finger Snaps for Speed | Hand | Resistance · Concentric | 5 to 7 | staff audit |
| Kettlebell Swings | Hip | Resistance · Concentric | 5 to 7 | staff audit |
| Box Jump | Knee, Hip, Ankle | Plyometric and agility | 5 to 7 | staff audit |
| Broad Jump | Knee, Hip, Ankle | Plyometric and agility | 5 to 7 | staff audit |
| Cable Decels | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 5 to 7 | Dr. Carson |
| Deceleration Snap-Downs | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 5 to 7 | new |
| Hop and Stick | Knee, Hip, Ankle, Balance | Plyometric and agility · Eccentric | 5 to 7 | new |
| Jog-Walk Progression | Knee, Hip, Ankle | Gait and cardio | 5 to 7 | new |
| Shuttle Double-Leg Jump | Knee, Ankle, Hip | Plyometric and agility | 5 to 7 | staff audit (new) |
| Squat Jump (Countermovement Jump) | Knee, Hip, Ankle | Plyometric and agility | 5 to 7 | staff audit |
| Ball Dribbles at 90/90 | Shoulder | Plyometric and agility | 5 to 7 | new |
| Medicine Ball Chest Pass to Wall | Shoulder | Plyometric and agility | 5 to 7 | new |
| Overhead Ball Dribbles | Shoulder | Plyometric and agility | 5 to 7 | new |
| Overhead Medicine Ball Throw | Shoulder | Plyometric and agility | 5 to 7 | staff audit |
| Plyometric Wall Push-Up | Shoulder | Plyometric and agility | 5 to 7 | new |
| Push Press | Shoulder | Resistance · Concentric | 5 to 7 | staff audit |

## Starts in phase 6: Agility and deceleration (40)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| 3-way Hurdle Hop | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | Dr. Carson |
| Cone Cutting | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Cutting Footwork Drill | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Lateral Line Hops | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | new |
| Lateral Shuffles | Ankle | Plyometric and agility | 6 to 7 | Dr. Carson |
| Multiplanar Hops | Ankle, Knee, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Pro Agility | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Reactive Cutting | Ankle, Knee, Vestibular | Plyometric and agility | 6 to 7 | Dr. Carson |
| Repeated Single-Leg Lateral Hops | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Single-Leg Forward Hop Over Hurdle | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | Dr. Carson |
| Single-Leg Multidirectional Hop Circuit | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Single-Leg Pogo Hops | Ankle, Knee, Balance | Plyometric and agility | 6 to 7 | new |
| Sprint Acceleration Starts | Ankle, Hip, Knee | Plyometric and agility | 6 to 7 | staff audit |
| Sprinting Drills | Ankle, Knee | Plyometric and agility | 6 to 7 | staff audit |
| Single-Leg Balance with Sport Task | Balance, Hip, Knee, Ankle | Balance | 6 to 7 | staff audit |
| Single-Leg Landing with Partner Push | Balance, Hip, Knee, Ankle | Plyometric and agility · Eccentric | 6 to 7 | staff audit |
| Carioca (Grapevine) | Hip, Knee, Ankle | Plyometric and agility | 6 to 7 | staff audit (new) |
| Lateral Bound to Sprint | Hip, Knee, Ankle, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Single-Leg Box Jump | Hip, Knee, Ankle, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Bounding | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | staff audit |
| Depth Drop to Stick | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 6 to 7 | new |
| Ladder Decels | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 6 to 7 | staff audit |
| Lateral Bounds | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Running Build-Ups (Strides) | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | staff audit (new) |
| Shuttle Run | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | staff audit |
| Single-Leg Lateral Hop | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Skater Hops | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Sprint to Deceleration Stop | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 6 to 7 | new |
| T-Test Agility Drill | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | staff audit |
| Tuck Jumps | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | staff audit |
| Neck Bracing on Cue | Neck | Resistance · Isometric | 6 to 7 | staff audit |
| Plank Line Touches for Time | Shoulder, Core | Plyometric and agility | 6 to 7 | staff audit (new) |
| Plyometric Push-Up | Shoulder | Plyometric and agility | 6 to 7 | staff audit |
| Prone Ball Drops at 90/90 | Shoulder | Plyometric and agility | 6 to 7 | new |
| Reverse Catch Deceleration Throws | Shoulder | Plyometric and agility · Eccentric | 6 to 7 | staff audit |
| Single-Arm Overhead Medicine Ball Throw | Shoulder | Plyometric and agility | 6 to 7 | staff audit |
| Single-Arm Plyometric Ball Throws at 90/90 | Shoulder | Plyometric and agility | 6 to 7 | staff audit |
| Backpedal with Head Turns | Vestibular, Balance | Vestibular | 6 to 7 | staff audit |
| Head Turns While Jogging | Vestibular, Balance | Vestibular | 6 to 7 | staff audit |
| Turn and Catch | Vestibular, Balance | Vestibular | 6 to 7 | staff audit |

## Starts in phase 7: Compete (12)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Depth Jump to Vertical Jump | Ankle, Hip, Knee | Plyometric and agility | 7 | new |
| Max-Effort Rotational Medicine Ball Throw | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 7 | new |
| Swing Progression with Bat, Racket, or Club | Elbow/Wrist | Resistance · Concentric | 7 | new |
| Contrast Pair: Heavy Squat then Jump | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Crossover Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Single-Leg Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Sport-Specific Drills | Knee, Hip, Ankle, Whole body | Plyometric and agility | 7 | new |
| Timed 6-Meter Single-Leg Hop | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Triple Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Interval Throwing Program | Shoulder | Plyometric and agility | 7 | new |
| Overhead Sport Swing Progression | Shoulder | Resistance · Concentric | 7 | new |
| Pull-Ups | Shoulder | Resistance · Concentric | 7 | staff audit |
