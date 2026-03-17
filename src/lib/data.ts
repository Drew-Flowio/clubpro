export interface Sport {
  id: string;
  name: string;
  emoji: string;
  coachCount: number;
  color: string;
  img: string;
  tagline: string;
}

export interface Coach {
  id: string;
  slug: string;
  name: string;
  sport: string;
  photo: string;
  rating: number;
  price: number;
  level: number;
  bio: string;
  yearsExp: number;
  totalBookings: number;
}

export interface TimeSlot {
  hour: number;
  available: boolean;
  label: string;
}

export interface ScheduleDay {
  date: Date;
  dayLabel: string;
  dateLabel: string;
  slots: TimeSlot[];
}

export interface Booking {
  id: number;
  coach: string;
  sport: string;
  date: string;
  time: string;
  duration: number;
  total: number;
}

export const SPORTS: Sport[] = [
  {
    id: "pickleball", name: "Pickleball", emoji: "🏓", coachCount: 8,
    color: "#10B981", tagline: "The fastest-growing sport in America",
    img: "https://images.unsplash.com/photo-1526888935184-a82d2a4b7e67?w=900&q=80",
  },
  {
    id: "tennis", name: "Tennis", emoji: "🎾", coachCount: 8,
    color: "#F59E0B", tagline: "Master the court with private coaching",
    img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=900&q=80",
  },
  {
    id: "golf", name: "Golf", emoji: "⛳", coachCount: 8,
    color: "#3B82F6", tagline: "Perfect your swing, transform your game",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=900&q=80",
  },
  {
    id: "fitness", name: "Fitness", emoji: "🏋️", coachCount: 8,
    color: "#EF4444", tagline: "Personal training that gets results",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
  },
];

const FIRST_NAMES = ["Marcus","Sofia","James","Elena","David","Lucia","Thomas","Mia","Carlos","Anika","Ryan","Nina","Alex","Priya","Michael","Zara","Daniel","Yuki","Chris","Fatima","Ben","Lena","Owen","Anya","Leo","Isla","Kai","Rosa","Theo","Amara","Jake","Suki"];
const LAST_NAMES = ["Rivera","Andersen","Chen","Volkov","Okafor","Nakamura","Petrov","Singh","Torres","Kim","Müller","Santos","Ali","Johansson","Park","Costa"];

const COACH_PHOTOS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
  "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=400&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?w=400&q=80",
  "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=400&q=80",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80",
  "https://images.unsplash.com/photo-1548142813-c348350df52b?w=400&q=80",
  "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&q=80",
  "https://images.unsplash.com/photo-1464863979621-258859e62245?w=400&q=80",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
  "https://images.unsplash.com/photo-1542178243-bc20204b769f?w=400&q=80",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
  "https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=400&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80",
  "https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?w=400&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80",
  "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=400&q=80",
  "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=400&q=80",
  "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&q=80",
  "https://images.unsplash.com/photo-1530785602389-07594beb8b73?w=400&q=80",
];

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function generateCoaches(): Coach[] {
  const coaches: Coach[] = [];
  let photoIdx = 0;
  SPORTS.forEach((sport) => {
    for (let i = 0; i < 8; i++) {
      const fn = FIRST_NAMES[photoIdx % FIRST_NAMES.length];
      const ln = LAST_NAMES[(photoIdx * 3 + i) % LAST_NAMES.length];
      const name = `${fn} ${ln}`;
      const rating = parseFloat((4.3 + Math.random() * 0.7).toFixed(1));
      const price = 50 + Math.round(Math.random() * 15) * 10;
      const level = i < 3 ? 1 : i < 6 ? 2 : 3;
      coaches.push({
        id: `${sport.id}-${i}`,
        slug: slugify(name),
        name,
        sport: sport.id,
        photo: COACH_PHOTOS[photoIdx % COACH_PHOTOS.length],
        rating,
        price,
        level,
        bio: `${level === 1 ? "Beginner-friendly" : level === 2 ? "Intermediate" : "Advanced"} ${sport.name} coach`,
        yearsExp: 2 + Math.floor(Math.random() * 18),
        totalBookings: 40 + Math.floor(Math.random() * 460),
      });
      photoIdx++;
    }
  });
  return coaches;
}

export const ALL_COACHES = generateCoaches();

export function getCoachesBySport(sportId: string): Coach[] {
  return ALL_COACHES.filter((c) => c.sport === sportId);
}

export function getCoachBySlug(slug: string): Coach | undefined {
  return ALL_COACHES.find((c) => c.slug === slug);
}

export function generateSchedule(): ScheduleDay[] {
  const days: ScheduleDay[] = [];
  const today = new Date();
  for (let d = 0; d < 7; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const slots: TimeSlot[] = [];
    for (let h = 8; h <= 18; h++) {
      const available = Math.random() > 0.45;
      slots.push({
        hour: h,
        available,
        label: `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "PM" : "AM"}`,
      });
    }
    days.push({
      date,
      dayLabel: date.toLocaleDateString("en-US", { weekday: "short" }),
      dateLabel: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      slots,
    });
  }
  return days;
}
