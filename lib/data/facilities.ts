export interface Facility {
  label: string;
  confirmed: boolean; // false = [TBC] — needs owner confirmation
}

export const facilities: Facility[] = [
  { label: "Olympic Barbells & Weight Plates",  confirmed: true  },
  { label: "Full Power Rack & Squat Stations",  confirmed: true  },
  { label: "CrossFit Rig & Pull-up Bars",       confirmed: true  },
  { label: "Dumbbells 2 kg – 100 kg",           confirmed: false },
  { label: "Cable Machines & Isolateral Rigs",  confirmed: false },
  { label: "Cardio Zone — Treadmill, Cycle, Elliptical", confirmed: false },
  { label: "Separate Locker Rooms (Men & Women)", confirmed: true },
  { label: "Spacious Training Floor",           confirmed: true  },
  { label: "Pro-Grade Rubber Flooring",         confirmed: false },
  { label: "Air Conditioning",                  confirmed: false },
  { label: "RO Drinking Water",                 confirmed: false },
  { label: "Parking Available",                 confirmed: false },
];
