export const fakeGames = [
  {
    title: "DOTA 2",
    hours: 520, // total (sum of last 12 months + earlier play)
    recentHours: 8, // last 14 days
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/570/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900.jpg",
    // monthly hours Mar 2024 ... Feb 2025 (Feb partial)
    monthlyHours: [8, 10, 12, 14, 18, 50, 60, 55, 25, 18, 15, 10],
    lastOpened: "2025-02-10",
  },
  {
    title: "Counter-Strike 2",
    hours: 1400,
    recentHours: 14,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/730/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg",
    monthlyHours: [40, 45, 0, 55, 70, 150, 160, 155, 80, 70, 65, 30],
    lastOpened: "2025-02-11",
  },
  {
    title: "Overwatch 2",
    hours: 480,
    recentHours: 5,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/library_600x900.jpg",
    monthlyHours: [6, 8, 0, 12, 15, 45, 50, 48, 20, 15, 14, 8],
    lastOpened: "2025-02-06",
  },
  {
    title: "Cyberpunk 2077",
    hours: 220,
    recentHours: 2,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_600x900.jpg",
    monthlyHours: [4, 5, 0, 8, 12, 40, 18, 10, 7, 6, 4, 3],
    lastOpened: "2025-02-01",
  },
  {
    title: "Elden Ring",
    hours: 420,
    recentHours: 4,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg",
    monthlyHours: [12, 14, 0, 18, 20, 55, 58, 50, 22, 20, 18, 10],
    lastOpened: "2025-02-09",
  },
  {
    title: "Baldur's Gate 3",
    hours: 300,
    recentHours: 6,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/library_600x900.jpg",
    monthlyHours: [10, 12, 0, 16, 18, 35, 40, 38, 18, 16, 14, 9],
    lastOpened: "2025-02-08",
  },
  {
    title: "Apex Legends",
    hours: 1800,
    recentHours: 18,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_600x900.jpg",
    monthlyHours: [50, 55, 0, 70, 90, 0, 190, 185, 90, 80, 75, 30],
    lastOpened: "2025-02-07",
  },
  {
    title: "The Witcher 3",
    hours: 240,
    recentHours: 1,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/library_600x900.jpg",
    monthlyHours: [4, 5, 6, 7, 12, 28, 30, 20, 10, 8, 7, 3],
    lastOpened: "2025-02-04",
  },
  {
    title: "GTA V",
    hours: 420,
    recentHours: 2,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_600x900.jpg",
    monthlyHours: [12, 14, 16, 18, 22, 50, 55, 52, 25, 22, 20, 10],
    lastOpened: "2025-02-02",
  },
  {
    title: "Rust",
    hours: 160,
    recentHours: 0,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/library_600x900.jpg",
    monthlyHours: [4, 5, 6, 7, 9, 30, 12, 8, 7, 6, 5, 1],
    lastOpened: "2024-12-15",
  },
  {
    title: "Terraria",
    hours: 130,
    recentHours: 0,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/library_600x900.jpg",
    monthlyHours: [4, 5, 5, 6, 8, 25, 20, 10, 8, 6, 5, 2],
    lastOpened: "2024-08-02",
  },
  {
    title: "Stardew Valley",
    hours: 220,
    recentHours: 3,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/library_600x900.jpg",
    monthlyHours: [6, 7, 8, 10, 12, 30, 32, 28, 14, 12, 10, 6],
    lastOpened: "2025-02-09",
  },
  {
    title: "Left 4 Dead 2",
    hours: 95,
    recentHours: 2,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/550/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/550/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/550/library_600x900.jpg",
    monthlyHours: [3, 4, 5, 5, 6, 15, 12, 10, 7, 6, 5, 2],
    lastOpened: "2025-02-03",
  },
  {
    title: "PAYDAY 3",
    hours: 110,
    recentHours: 1,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1272080/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1272080/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1272080/library_600x900.jpg",
    monthlyHours: [4, 5, 6, 3, 7, 8, 6, 5, 7, 10, 40, 1],
    lastOpened: "2025-02-05",
  },
  {
    title: "Team Fortress 2",
    hours: 90,
    recentHours: 0,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/440/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/440/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/440/library_600x900.jpg",
    monthlyHours: [5, 5, 6, 4, 6, 6, 5, 4, 6, 10, 36, 0],
    lastOpened: "2024-11-02",
  },
  {
    title: "Phasmophobia",
    hours: 140,
    recentHours: 5,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/library_600x900.jpg",
    monthlyHours: [8, 10, 12, 8, 14, 16, 10, 9, 12, 18, 28, 5],
    lastOpened: "2025-02-08",
  },
  {
    title: "Sea of Thieves",
    hours: 420,
    recentHours: 10,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172620/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1172620/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1172620/library_600x900.jpg",
    monthlyHours: [20, 25, 22, 18, 30, 28, 22, 20, 25, 30, 110, 10],
    lastOpened: "2025-02-06",
  },
  {
    title: "Rainbow Six Siege",
    hours: 1250,
    recentHours: 12,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/library_600x900.jpg",
    monthlyHours: [60, 70, 75, 60, 85, 90, 78, 72, 75, 90, 150, 18],
    lastOpened: "2025-02-11",
  },
  {
    title: "Dead by Daylight",
    hours: 820,
    recentHours: 7,
    pic: "https://cdn.cloudflare.steamstatic.com/steam/apps/381210/header.jpg",
    picCapsule:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/381210/capsule_231x87.jpg",
    picVertical:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/381210/library_600x900.jpg",
    monthlyHours: [30, 28, 32, 24, 40, 38, 34, 30, 35, 40, 160, 8],
    lastOpened: "2025-02-07",
  },
];
