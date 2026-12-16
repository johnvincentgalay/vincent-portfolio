// Only owner-approved public facts belong in this module.
export const profile = {
  name: "John Vincent Galay",
  initials: "JVG",
  characterClass: "Systems Builder",
  hometown: "San Vincente, Sinacaban, Misamis Occidental, Philippines",
  degree: "Bachelor of Science in Information Systems",
  shortDegree: "BS Information Systems",
  institution: "Mindanao State University – Iligan Institute of Technology",
  school: "MSU-IIT",
  availability: "20–30 hours per week",
  work: "Remote, part-time",
  intro:
    "I’m studying Information Systems because I want to understand how people, organizations and technology fit together. I’m looking for remote part-time work where I can help a team make sense of a problem and build something useful.",
  interests: [
    "Data analysis",
    "Project assistance and management",
    "Business process analysis",
    "Information Systems",
    "Software development",
    "Game development",
  ],
  opportunities: "I’m open to startups and technology roles that don’t involve programming.",
  values: "My relationship with God is important to me. My guiding scripture is Proverbs 3:5–6.",
  outlook:
    "I’m imaginative, resourceful and somewhere between an introvert and an extrovert. More than anything, I hope people remember me as a positive person.",
  origin: [
    "Video games and television got me curious about technology. One of my earliest memories is playing games on a laptop. Eventually I wanted to know what made a game work.",
    "In Minecraft, I’d download maps from other players and look inside their command blocks. Once I figured out a mechanic, I’d try to recreate it in a map my friends and I could play together.",
    "I started learning programming formally in college. Syntax was a challenge. Using development tools to put what I’d learned into practice gave me confidence. I’m proud of the systems my teammates and I have worked on to help our community.",
  ],
  approach:
    "When I’m stuck, I take a step back, look at the problem carefully and weigh my options before trying another way through.",
  hobbies:
    "Outside my studies, I enjoy video games, cooking and food. I’m curious about game development and how systems work.",
} as const

// These are areas of interest, never evidence of proficiency.
export const branches = [
  {
    id: "software",
    name: "Software development",
    note: "I want to turn what I’m learning in college into meaningful software. My long-term goal is to become an experienced developer working remotely from home.",
  },
  {
    id: "data",
    name: "Data analysis",
    note: "I’d like to gain experience in data analysis through remote part-time work.",
  },
  {
    id: "systems",
    name: "Information Systems",
    note: "My studies connect technology, people and organizations. I’m particularly interested in business process analysis.",
  },
  {
    id: "planning",
    name: "Project management",
    note: "I’m interested in helping a team coordinate its work and gaining experience in project management.",
  },
  {
    id: "games",
    name: "Game development",
    note: "Studying the mechanics in other players’ maps sparked my curiosity. I want to explore building games of my own.",
  },
] as const

export const quests = [
  { kind: "Main quest", name: "Continue studying Information Systems", note: profile.institution },
  { kind: "Active quest", name: "Find remote part-time work", note: profile.availability },
  {
    kind: "Long-term goal",
    name: "Become an experienced developer",
    note: "Work from home and develop meaningful software.",
  },
  {
    kind: "Side quest",
    name: "Explore game development",
    note: "Take the curiosity that began with playing games into making them.",
  },
] as const
