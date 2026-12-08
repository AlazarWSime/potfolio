export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
};

// Add more projects here. Each object becomes an entry on /projects.
export const projects: Project[] = [
  {
    title: "Hub and Resource Management System",
    description:
      "An ERP-style system for the iceaddis innovation hub that manages members, events, rooms, visitors, and equipment.",
    highlights: [
      "Supabase (PostgreSQL) schema for members, events, rooms, reservations, visitors, inventory, and equipment",
      "Role-based access for admin and staff",
      "Booking logic that checks availability and prevents double bookings",
    ],
    tech: ["Node.js", "TypeScript", "React", "Supabase"],
  },
  {
    title: "Axumit Games desktop app",
    description:
      "A desktop app for a game studio, with an automated build and release pipeline.",
    highlights: [
      "GitHub Actions pipeline: builds, tests, and installer packaging on every push",
      "Feature development with Tauri, React, and TypeScript",
    ],
    tech: ["Tauri", "React", "TypeScript", "GitHub Actions"],
  },
  {
    title: "Smart Event Organizer API",
    description:
      "A REST API for creating and discovering events and tracking RSVPs.",
    highlights: [
      "15+ endpoints for events, discovery, and RSVPs (going, maybe, declined)",
      "JWT authentication and role-based access control",
      "Filtering, searching, and pagination",
    ],
    tech: ["Django REST Framework", "Python", "JWT"],
    github: "https://github.com/AlazarWSime",
  },
];
