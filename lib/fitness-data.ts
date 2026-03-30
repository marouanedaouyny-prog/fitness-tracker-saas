export const fetchFitnessData = async () => {
  // Mock data representing a personal trainer's client ecosystem
  return {
    clients: [
      { id: "CL-001", name: "Alex Rivera", goal: "Muscle Gain", weight: "185 lbs", status: "Active", attendance: "92%" },
      { id: "CL-002", name: "Jordan Smith", goal: "Fat Loss", weight: "210 lbs", status: "Active", attendance: "85%" },
      { id: "CL-003", name: "Taylor Reed", goal: "Endurance", weight: "160 lbs", status: "Inactive", attendance: "45%" },
    ],
    workouts: [
      { id: "W-1", title: "Upper Body Power", sets: 12, duration: "45 min", intensity: "High" },
      { id: "W-2", title: "Leg Day Foundation", sets: 10, duration: "60 min", intensity: "Medium" },
    ],
    progressData: [
      { week: "Week 1", weight: 210, muscle: 38 },
      { week: "Week 2", weight: 208, muscle: 38.5 },
      { week: "Week 3", weight: 207, muscle: 39 },
      { week: "Week 4", weight: 205, muscle: 39.2 },
    ]
  };
};
