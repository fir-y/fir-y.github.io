// Ganti nilai di bawah ini. URL berawalan "http" akan menjadi tautan aktif.
export const MAP_PAGE_URL = "[MAP_PAGE_URL]";
export const TICKETING_PAGE_URL = "[TICKETING_PAGE_URL]";
export const link = (u: string) => (u.startsWith("http") ? u : "#");

export const NAV = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "timeline", label: "Timeline" },
  { id: "map", label: "Map" }, { id: "ticket", label: "Ticket" },
];

// DATA SEMENTARA — ganti dengan rundown resmi.
export const TIMELINE = [
  { time: "08:00", title: "Pembukaan", desc: "Placeholder kegiatan" },
  { time: "09:00", title: "Sesi 1", desc: "Placeholder kegiatan" },
  { time: "10:30", title: "Sesi 2", desc: "Placeholder kegiatan" },
  { time: "12:00", title: "Sesi 3", desc: "Placeholder kegiatan" },
  { time: "13:30", title: "Penutupan", desc: "Placeholder kegiatan" },
];
