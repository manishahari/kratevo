const EXERCISES = {
  legs: [
    "Barbell Back Squat",
    "Front Squat",
    "Leg Press",
    "Romanian Deadlift",
    "Walking Lunges",
    "Bulgarian Split Squat",
    "Leg Extension",
    "Leg Curl",
    "Calf Raises",
    "Sumo Deadlift",
    "Step Ups",
    "Hack Squat",
    "Glute Bridge",
    "Hip Thrust"
  ],
  chest: [
    "Barbell Bench Press",
    "Incline Bench Press",
    "Decline Bench Press",
    "Dumbbell Fly",
    "Cable Crossover",
    "Push Ups",
    "Chest Dips",
    "Incline Dumbbell Press",
    "Pec Deck Machine",
    "Landmine Press"
  ],
  shoulders: [
    "Overhead Press (Barbell)",
    "Dumbbell Shoulder Press",
    "Lateral Raises",
    "Front Raises",
    "Rear Delt Fly",
    "Arnold Press",
    "Face Pulls",
    "Upright Row",
    "Cable Lateral Raise",
    "Shrugs"
  ],
  upperBody: [
    "Pull Ups",
    "Chin Ups",
    "Barbell Row",
    "Dumbbell Row",
    "Lat Pulldown",
    "Seated Cable Row",
    "Bicep Curl",
    "Hammer Curl",
    "Tricep Pushdown",
    "Skull Crushers",
    "Dips",
    "Close Grip Bench Press",
    "Preacher Curl",
    "Overhead Tricep Extension"
  ],
  core: [
    "Plank",
    "Side Plank",
    "Crunches",
    "Bicycle Crunches",
    "Leg Raises",
    "Russian Twists",
    "Ab Wheel Rollout",
    "Hanging Knee Raises",
    "Cable Crunch",
    "Dead Bug",
    "Mountain Climbers",
    "Flutter Kicks"
  ],
  hiit: [
    "Burpees",
    "Box Jumps",
    "Jump Rope",
    "Battle Ropes",
    "Kettlebell Swings",
    "Sprints",
    "Jump Squats",
    "High Knees",
    "Sled Push",
    "Rowing Machine",
    "Assault Bike",
    "Stair Climber"
  ]
};

const CATEGORY_ICONS = {
  legs: {
    label: 'Legs',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="8" r="6" fill="currentColor"/>
      <path d="M32 14 L32 30" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L20 28" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L44 28" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M28 30 L22 46" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M36 30 L42 46" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M22 46 L18 58" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M42 46 L46 58" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  chest: {
    label: 'Chest',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="10" r="6" fill="currentColor"/>
      <path d="M32 16 L32 30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L10 16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L54 16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <circle cx="10" cy="16" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="54" cy="16" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M28 30 L24 44" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M36 30 L40 44" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M24 44 L20 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M40 44 L44 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  shoulders: {
    label: 'Shoulders',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="8" r="6" fill="currentColor"/>
      <path d="M32 14 L32 30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M32 20 L12 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M12 26 L8 16" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M32 20 L52 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M52 26 L56 16" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <rect x="4" y="12" width="8" height="5" rx="2" fill="currentColor"/>
      <rect x="52" y="12" width="8" height="5" rx="2" fill="currentColor"/>
      <path d="M28 30 L24 46" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M36 30 L40 46" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M24 46 L20 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M40 46 L44 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  upperBody: {
    label: 'Upper Body',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="10" r="6" fill="currentColor"/>
      <path d="M32 16 L32 32" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L14 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M14 18 L8 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M8 26 L12 34" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M32 22 L50 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M50 18 L56 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M56 26 L52 34" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M28 32 L24 46" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M36 32 L40 46" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M24 46 L20 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M40 46 L44 56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  core: {
    label: 'Core',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="10" r="6" fill="currentColor"/>
      <path d="M32 16 Q30 26 26 32" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M26 32 Q20 36 16 44" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M26 32 Q32 36 38 32" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M38 32 L50 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="52" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <path d="M16 44 L12 54" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M16 44 L26 52" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <rect x="8" y="53" width="44" height="4" rx="2" fill="currentColor"/>
    </svg>`
  },
  hiit: {
    label: 'HIIT',
    svg: `<svg width="28" height="28" viewBox="0 0 64 64">
      <circle cx="32" cy="8" r="6" fill="currentColor"/>
      <path d="M32 14 L32 28" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M32 20 L20 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M32 20 L44 26" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M28 28 L18 38" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M36 28 L46 38" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M18 38 L14 50" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M46 38 L50 50" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M14 50 L10 58" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M50 50 L54 58" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  }
};

const CATEGORIES = {
  legs:      { label: 'Legs',       icon: '🦵' },
  chest:     { label: 'Chest',      icon: '🪄' },
  shoulders: { label: 'Shoulders',  icon: '🏋️' },
  upperBody: { label: 'Upper Body', icon: '🦾' },
  core:      { label: 'Core',       icon: '🔥' },
  hiit:      { label: 'HIIT',       icon: '⚡' },
};