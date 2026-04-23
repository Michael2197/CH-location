export type WorkspacePageConfig = {
  category: "shared_area" | "meeting_room" | "private_office" | "dedicated_disk";
  canonicalPath: string;
  description?: string;
  heading: string;
  html: string;
  seoTitle: string;
  slug: string;
};

export const workspacePageConfigs: WorkspacePageConfig[] = [
  {
    slug: "coworking-spaces-in-jeddah",
    category: "shared_area",
    canonicalPath: "/workspaces/coworking-spaces-in-jeddah",
    heading: "Coworking Spaces in Jeddah",
    seoTitle: "Coworking Spaces in Jeddah Book with ChairLocation | Chair Location Workspaces",
    description:
      "Find top coworking spaces in Jeddah with ChairLocation. Flexible, collaborative workspaces to boost your productivity.",
    html:
      "<p>ChairLocation offers top-tier coworking spaces in Jeddah for freelancers, entrepreneurs, and remote workers. Our coworking environments are designed to foster collaboration and creativity while maintaining a professional atmosphere. You can enjoy the flexibility of choosing between hot desks, dedicated desks, and private meeting areas. With high-speed internet, comfortable workstations, and a supportive community, our coworking spaces are perfect for anyone looking to grow their business in Jeddah.</p>",
  },
  {
    slug: "meeting-rooms-in-jeddah",
    category: "meeting_room",
    canonicalPath: "/workspaces/meeting-rooms-in-jeddah",
    heading: "Meeting Rooms in Jeddah",
    seoTitle: "Meeting Rooms in Jeddah | Chair Location Workspaces",
    description:
      "Book meeting rooms in Jeddah with ChairLocation. Flexible, fully equipped rooms for client meetings, workshops, presentations, and team sessions.",
    html:
      "<p>Meeting rooms in Jeddah in Chair Location are dedicated, reservable areas designed for professional gatherings, collaboration, and presentations. They cater to the needs of freelancers, remote workers, startups, and small businesses within a flexible work environment. From client pitches and interviews to workshops and hybrid meetings, these rooms help you book the right setup without the burden of long-term office costs.</p>",
  },
  {
    slug: "offices-in-jeddah",
    category: "private_office",
    canonicalPath: "/workspaces/offices-in-jeddah",
    heading: "Offices in Jeddah",
    seoTitle: "Private Office in Jeddah | Chair Location Workspaces",
    description:
      "Explore private offices in Jeddah with ChairLocation. Fully furnished workspaces with flexible terms, privacy, and premium amenities.",
    html:
      "<p>ChairLocation offers private offices in Jeddah for businesses that need privacy, focus, and a ready-to-use professional space. These offices are designed to support teams of different sizes while keeping the experience flexible and practical. With bright workspaces, premium amenities, and the option to personalize the look and setup, they are built to help businesses work comfortably and grow with confidence.</p>",
  },
  {
    slug: "shared-area-in-jeddah",
    category: "shared_area",
    canonicalPath: "/workspaces/shared-area-in-jeddah",
    heading: "Shared Area in Jeddah",
    seoTitle: "Shared Office Spaces in Jeddah with ChairLocation | Chair Location Workspaces",
    description:
      "Discover shared office spaces in Jeddah with ChairLocation. Affordable, flexible workspaces for your growing business.",
    html:
      "<p>A shared area in Jeddah at Chair Location is a communal workspace designed for multiple members rather than a single team. These spaces encourage collaboration, flexibility, and community interaction through open workstations, lounges, bookable meeting rooms, and shared amenities. They are especially useful for freelancers, remote workers, startups, and professionals who want a flexible workspace without the cost of a private office.</p>",
  },
  {
    slug: "dedicated-desk-in-jeddah",
    category: "dedicated_disk",
    canonicalPath: "/workspaces/dedicated-desk-in-jeddah",
    heading: "Dedicated Desk in Jeddah",
    seoTitle: "Dedicated Desk | Chair Location Workspaces",
    html:
      "<p>A dedicated desk in Chair Location gives you a consistent workstation inside a shared professional environment without the commitment of a private office. It works well for remote workers, freelancers, entrepreneurs, hybrid employees, and small teams who want a stable setup, better productivity, and a more professional workspace. It combines the flexibility of coworking with the comfort of having a desk that stays yours.</p>",
  },
  {
    slug: "conference-rooms-in-jeddah",
    category: "meeting_room",
    canonicalPath: "/workspaces/conference-rooms-in-jeddah",
    heading: "Conference Rooms in Jeddah",
    seoTitle: "Conference Rooms in Jeddah | Chair Location Workspaces",
    description:
      "Book conference rooms in Jeddah with ChairLocation. Flexible room sizes, presentation-ready equipment, and premium corporate meeting spaces.",
    html:
      "<p>Whether you are hosting a small team meeting or a large-scale conference, ChairLocation has conference rooms in Jeddah that can accommodate your needs. These spaces are equipped with advanced audio-visual technology, high-speed internet, and ergonomic furniture to help your presentation or event run smoothly. With flexible room sizes and customizable setups, you can book the right venue for your next business gathering in Jeddah.</p>",
  },
];

export function getWorkspacePageConfig(slug: string) {
  return workspacePageConfigs.find((item) => item.slug === slug);
}
