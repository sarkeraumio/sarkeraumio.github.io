// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to make the site yours.
//  Images: drop files in /public/images and reference them as
//  "/images/my-photo.jpg". An empty `images` array shows a placeholder.
// ─────────────────────────────────────────────────────────────

export type Project = {
  title: string
  summary: string
  details?: string[]
  images: string[]
  tags?: string[]
}

export type Category = {
  slug: string
  title: string
  navLabel: string
  countLabel: string
  blurb: string
  projects: Project[]
}

export type Experience = {
  company: string
  role: string
  dates: string
  location: string
  bullets?: string[]
  projects?: Project[]
}

export const profile = {
  name: 'Your Name',
  headline: 'Mechanical & Robotics Engineer',
  photo: '', // e.g. "/images/me.jpg" — leave empty to show initials
  bio: "I'm an engineering student working across mechanical design, robotics and AI. I design parts in CAD, build and program mobile robots with ROS 2, and write the software that ties hardware together — from LiDAR mapping to computer vision.",
  status: 'Open to internships and graduate roles in engineering and technology.',
  location: 'Your City',
  cvUrl: '/cv.pdf', // put your CV at public/cv.pdf
  email: 'you@example.com',
  phone: '+00 0000 0000',
  linkedin: 'https://www.linkedin.com/in/your-handle',
  github: 'https://github.com/your-handle',
}

export const categories: Category[] = [
  {
    slug: 'mechanical',
    title: 'Mechanical Design',
    navLabel: 'Mechanical',
    countLabel: '',
    blurb: 'Enclosures, brackets and assemblies designed in CAD, prototyped with 3D printing.',
    projects: [
      {
        title: 'IMU Wearable Strap',
        summary: 'A wearable strap housing an IMU module for motion tracking.',
        details: [
          'Designed a low-profile housing with snap-fit lid and strap slots.',
          'Iterated three prototypes to improve comfort and sensor alignment.',
        ],
        images: [],
        tags: ['Fusion 360', '3D printing'],
      },
      {
        title: 'Sensor Mount Bracket',
        summary: 'Adjustable bracket for mounting a LiDAR and camera on a mobile robot.',
        details: ['Tilt-adjustable camera plate', 'Vibration-damping standoffs'],
        images: [],
        tags: ['CAD', 'DFM'],
      },
    ],
  },
  {
    slug: 'robotics',
    title: 'Robotics & AI',
    navLabel: 'Robotics & AI',
    countLabel: '',
    blurb: 'ROS 2 autonomy, LiDAR SLAM and navigation, computer vision and control.',
    projects: [
      {
        title: 'Autonomous Mobile Robot',
        summary:
          'Set up a ROS 2 robot on a Raspberry Pi 5 with an RPLIDAR C1 and USB camera, running in Docker.',
        details: [
          'Built 2D maps with SLAM and ran autonomous navigation with Nav2.',
          'Fixed device mapping so the LiDAR is reliably detected inside the container.',
        ],
        images: [],
        tags: ['ROS 2', 'SLAM', 'Nav2', 'Docker'],
      },
      {
        title: 'Coverage Path Planner',
        summary: 'A Python planner that generates cleaning paths covering a mapped room.',
        details: ['Boustrophedon decomposition over an occupancy grid.'],
        images: [],
        tags: ['Python', 'Path planning'],
      },
    ],
  },
  {
    slug: 'design',
    title: 'Graphic Design',
    navLabel: 'Design',
    countLabel: '',
    blurb: 'Logos, posters and visuals for clubs and projects.',
    projects: [
      {
        title: 'Project Logos',
        summary: 'Logo set for student engineering projects.',
        images: [],
        tags: ['Illustrator'],
      },
    ],
  },
]

export const experience: Experience[] = [
  {
    company: 'Company Name',
    role: 'Mechanical Design Intern',
    dates: 'June 2026 – August 2026',
    location: 'City',
    projects: [
      {
        title: 'Robot Enclosure',
        summary: 'Designed and 3D-printed an enclosure with PCB standoffs and cable routing.',
        images: [],
      },
      {
        title: 'Test Fixture',
        summary: 'Built a fixture to hold parts during load testing.',
        images: [],
      },
    ],
  },
  {
    company: 'Lab or Team Name',
    role: 'Robotics Research Assistant',
    dates: 'January 2026 – May 2026',
    location: 'City',
    bullets: [
      'Wrote ROS 2 nodes for sensor fusion between LiDAR and wheel odometry.',
      'Tuned PID controllers for differential-drive motion.',
    ],
  },
  {
    company: 'Student Club',
    role: 'Designer',
    dates: 'September 2024 – May 2025',
    location: 'City',
    bullets: ['Designed posters and social media visuals for events.'],
  },
]

// Fill in count labels automatically
for (const c of categories) {
  const n = c.projects.length
  c.countLabel = `${n} project${n === 1 ? '' : 's'}`
}
