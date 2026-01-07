// src/config/defaults.js

export const DEFAULT_TESTS = [
  { 
    id: "sprint100m", 
    title: "100m Sprint", 
    desc: "Run 100 meters as fast as possible.", 
    metric: "seconds", 
    icon: "🏃" 
  },
  { 
    id: "pushups", 
    title: "Push-ups (60s)", 
    desc: "Max correct push-ups in 60 seconds.", 
    metric: "reps", 
    icon: "💪" 
  },
  { 
    id: "squats", 
    title: "Bodyweight Squats (60s)", 
    desc: "Max full-depth squats in 60 seconds.", 
    metric: "reps", 
    icon: "🦵" 
  },
  { 
    id: "jumpingjacks", 
    title: "Jumping Jacks (30s)", 
    desc: "Max full-extension jumping jacks in 30 seconds.", 
    metric: "reps", 
    icon: "⭐" 
  },
  { 
    id: "plank", 
    title: "Forearm Plank Hold", 
    desc: "Hold a straight plank as long as possible.", 
    metric: "seconds", 
    icon: "🔥" 
  },
];

export const LEVEL_2_DRILLS = [
  "Short Dribble Cones (video)",
  "20m Sprint with Ball (video)",
  "Target Shooting – 5 attempts (video)"
];