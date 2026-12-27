// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
//  Images: drop files in /public/images and reference them as
//  "/images/my-photo.jpg". An empty `images` array shows a placeholder.
// ─────────────────────────────────────────────────────────────

export type Project = {
  title: string
  summary: string
  details?: string[]
  images: string[]
  tags?: string[]
  link?: { label: string; url: string }
  status?: string
}

// One picture in a graphic design gallery. Width and height are the picture's
// real size; they decide how much room it gets in its row.
export type Design = {
  title: string
  src: string
  width: number
  height: number
}

export type DesignGroup = {
  org: string
  subtitle: string
  location: string
  bullets: string[]
  rows: Design[][] // each inner list is shown side by side
}

export type Category = {
  slug: string
  title: string
  navLabel: string
  countLabel: string
  blurb: string
  icon: 'robot' | 'circuit' | 'box' | 'palette'
  previews: string[] // small pictures on the front-page card (4:3, in /public/images/thumbs)
  projects: Project[]
  designs?: DesignGroup[] // shows galleries instead of project cards
}

export type Experience = {
  company: string
  role: string
  dates: string
  location?: string
  bullets?: string[]
  images?: string[] // all shown together when the job is opened
}

export type Activity = {
  title: string
  bullets: string[]
}

export const profile = {
  name: 'Aumio Sarker',
  headline: 'Hardware & Robotics Engineer',
  photo: '/images/me.jpg', // e.g. "/images/me.jpg" — leave empty to show initials
  bio: "I'm a hardware and robotics engineer. My background spans robotics, power systems, power electronics, IoT wearables, hardware design, biomedical signal processing and wireless power transfer. I'm currently at NexGen Robotics, building an autonomous steam-cleaning robot end to end: electrical, mechanical, navigation and path planning.",
  bio2: 'I enjoy problems where electronics, firmware and mechanical design meet, and I like owning a system end to end until it works. The best way to learn engineering is to build things, break them, and build them better.',
  status: 'Hardware & Robotics Engineer at NexGen Robotics.',
  location: 'Hong Kong',
  cvUrl: '', // put your CV at public/cv.pdf and set this to '/cv.pdf'
  email: 'sarkeraumio@gmail.com',
  phone: '', // leave empty to hide
  linkedin: 'https://www.linkedin.com/in/aumio-sarker/',
  github: 'https://github.com/sarkeraumio',
  orcid: 'https://orcid.org/0009-0004-6897-6437',
  researchgate: 'https://www.researchgate.net/profile/Aumio-Sarker',
}

// Shown in Embedded & 3D Design and under the University of Freiburg job.
const abrEnclosure: Project = {
  title: 'Enclosure for an Auditory Evoked Response (ABR) Recording System',
  summary: 'A modular 3D-printed enclosure for an ABR/AER recording system, designed in Fusion 360.',
  details: [
    'Three stacking tiers plus a removable lid, so each electronics layer is reachable without disassembly.',
    'Holds the low-noise amplifier PCB, 9 V battery pack, electrode connections and USB sound card.',
    'Added port and cable cutouts so USB and electrode leads route cleanly through the stack.',
    'Printed in PLA on a Bambu Lab printer; it stacks and closes as modeled.',
  ],
  images: ['/images/abr-printed.jpg', '/images/abr-cad.png'],
  tags: ['Fusion 360', '3D printing'],
}

// Shown in Embedded & 3D Design and under the Visual Earth job.
const dogCollar: Project = {
  title: 'Dog Health Monitor Collar',
  summary:
    'A wearable collar device that continuously tracks a dog’s health. I designed the custom PCBs, stacked electronics layout and protective housing in Fusion 360.',
  details: [
    'Designed custom PCB outlines for a compact wearable, with cutouts for component clearance and mounting.',
    'Developed a two-board stack (display on top, battery and main components below) to minimize footprint.',
    'Designed a two-part enclosure with removable lid, display window and chamfered edges.',
    'Modeled the full assembly to verify fit before fabrication.',
  ],
  images: ['/images/dog-collar-enclosure.png', '/images/dog-collar-pcb.png'],
  tags: ['Fusion 360', 'Wearable', 'PCB'],
}

// Written here and listed by name in the PCB & Power section below.
const deskBuddy: Project = {
  title: 'Desk Buddy',
  summary:
    'A custom ESP32-C3 board for a small battery-powered desk companion that will show the time, weather and animated faces, and react to touch. The PCB design is done, but it has not been built or tested.',
  details: [
    'Designed a 44 × 35 mm 2-layer board in KiCad with 35 components. It passes the electrical and design rule checks with 0 errors.',
    'Built it around an ESP32-C3-MINI-1 module with Wi-Fi and Bluetooth LE, with its antenna extending past the board edge for better signal.',
    'Added USB-C charging with a BQ24074, which can run the board while the LiPo battery charges, plus a 3.3 V regulator and ESD protection.',
    'Built the touch button into the PCB as a copper pad, read by a TTP223 touch chip.',
    'Added a connector for a 128 × 64 OLED, battery voltage sensing, and test pads for a buzzer and an RGB LED.',
    'Calculated about 44 hours of battery life on a 500 mAh cell, based on an assumed usage pattern.',
    'Still to do: final part and footprint checks, order and test the board, then write the firmware and design the case.',
  ],
  images: ['/images/desk-buddy-board.png', '/images/desk-buddy-angled.jpg'],
  tags: ['KiCad', 'ESP32-C3', 'USB-C', 'LiPo'],
  link: { label: 'GitHub', url: 'https://github.com/sarkeraumio/desk-buddy' },
}

export const categories: Category[] = [
  {
    slug: 'robotics',
    title: 'Robotics & Autonomy',
    navLabel: 'Robotics',
    countLabel: '',
    blurb: 'ROS 2 autonomy with SLAM and navigation, wireless-controlled machines and FPV robots.',
    icon: 'robot',
    previews: [
      '/images/thumbs/autonomous-car.jpg',
      '/images/thumbs/pingpong-machine.jpg',
      '/images/thumbs/crane-car-1.jpg',
    ],
    projects: [
      {
        title: 'Autonomous Car',
        status: 'Ongoing',
        summary:
          'Full autonomy software stack for a Yahboom ROSMASTER M1 on a Raspberry Pi 5. Instead of flashing the factory image, I installed and configured ROS 2 Humble and the robot drivers on my own Pi setup.',
        details: [
          'Brought up the LiDAR, depth camera and chassis controller.',
          'The robot maps its environment with SLAM, localizes itself, and navigates to goal points on its own while avoiding obstacles.',
          'Currently adding voice-activated control.',
        ],
        images: ['/images/autonomous-car.jpg'],
        tags: ['ROS 2 Humble', 'SLAM', 'Nav2', 'Raspberry Pi 5', 'LiDAR'],
      },
      {
        title: 'Ping Pong Ball Throwing Machine',
        summary:
          'An ESP32-based launcher controlled wirelessly with a PS4 controller. A brushless motor fires the balls, two DC motors feed them, and a servo sets the launch angle and direction in real time.',
        details: [
          'Designed the complete electrical system: a single 24 V supply stepped down to clean 12 V, 6 V and 5 V rails for the brushless motor, feed motors, servo and ESP32.',
          'Wrote the ESP32 firmware to control every motor over Bluetooth from a PS4 controller.',
          'Added a hardware emergency stop that instantly cuts power to the launcher.',
          'Modeled the gears and shooter wheel in Fusion 360.',
        ],
        images: ['/images/pingpong-machine.png', '/images/pingpong-cad.png'],
        tags: ['ESP32', 'Bluetooth', 'BLDC', 'Fusion 360'],
        link: { label: 'GitHub', url: 'https://github.com/sarkeraumio/Ping-Pong-Ball-Throwing-Machine' },
      },
      {
        title: 'Robotic Car with Crane Claw',
        summary:
          'A Bluetooth-controlled robot car with a servo-driven crane claw, driven entirely through a live FPV video feed.',
        details: [
          'Designed the control circuit around an Arduino Uno with two L298N motor drivers, DC motors and a claw servo.',
          'Used an HC-05 Bluetooth module so the robot is operated from an Android phone.',
          'Added a Raspberry Pi 4 running mjpg-streamer to stream live video over Wi-Fi.',
        ],
        images: ['/images/crane-car-1.jpg', '/images/crane-car-2.png'],
        tags: ['Arduino', 'Raspberry Pi', 'FPV', 'Bluetooth'],
      },
    ],
  },
  {
    slug: 'pcb-power',
    title: 'PCB & Power Electronics',
    navLabel: 'PCB & Power',
    countLabel: '',
    blurb: 'KiCad board design from schematic to DRC, including an ESP32 desk companion, and an 85 kHz wireless charging system for drones.',
    icon: 'circuit',
    previews: [
      '/images/thumbs/buck-3d.jpg',
      '/images/thumbs/stm32-3d.jpg',
      '/images/thumbs/uav-3.jpg',
    ],
    projects: [
      {
        title: 'Wireless Charging for UAVs / Drones',
        summary:
          'An inductive charging system so a drone can land on a pad and recharge. I designed, simulated, built and tested two lightweight receivers and compared them to derive design guidelines for UAV charging.',
        details: [
          'Designed an 85 kHz Inductive Power Transfer (IPT) system aligned with SAE J2954, targeting the DJI Mavic Pro.',
          'Built two receivers: a circular air-core coil and a landing-gear-integrated coil with a nanocrystalline ribbon core.',
          'Designed an LCC-S compensation network for constant-voltage output and calculated all component values.',
          'Achieved up to 94.47% DC-to-DC efficiency with over 54 W output across 24–48 V inputs (circular coil).',
          'Fabricated Litz-wire couplers and assembled the full test platform: inverter, compensation networks and rectifier.',
          'Simulated in MATLAB Simulink, then validated with an oscilloscope, electronic load and thermal camera.',
        ],
        images: ['/images/uav-4.png', '/images/uav-3.png', '/images/uav-1.png', '/images/uav-2.png'],
        tags: ['IPT', 'LCC-S', 'Simulink', 'SAE J2954'],
      },
      deskBuddy,
      {
        title: '3.3 V Buck Converter',
        summary:
          'A compact 2-layer step-down converter in KiCad that produces a 3.3 V rail, built around the TI LMR50410, a synchronous buck regulator rated for 4–36 V input and up to 1 A output.',
        details: [
          'Designed the power stage around the 700 kHz regulator: input and output capacitors, power inductor and bootstrap capacitor.',
          'Set the 3.3 V output with a feedback divider against the 1.0 V internal reference, placed close to the FB pin to limit noise pickup.',
          'Routed the output-voltage sense trace on the bottom layer, away from the inductor and switching node.',
          'Used wide copper for the input, output and switch-node paths, with ground pours on both layers and vias under the regulator to spread heat.',
          'Tied the enable pin to the input so the converter starts by itself when power is applied.',
          'Added labelled 3-pin input and output headers and four grounded mounting holes for use as a drop-in power module.',
        ],
        images: ['/images/buck-3d.png', '/images/buck-layout.png', '/images/buck-board.png'],
        tags: ['KiCad', 'Buck converter', 'LMR50410', '2-layer'],
      },
      {
        title: 'STM32 Microcontroller Development Board',
        summary:
          'A 2-layer STM32F411 development board in KiCad with USB, SWD programming/debug, onboard power supply, user switches and mounting holes.',
        details: [
          'Built the full schematic: MCU decoupling, crystal oscillator, boot/configuration pins and power regulation.',
          'Checked the pin-out in STM32CubeMX and passed the electrical rules check (ERC).',
          'Placed and routed decoupling capacitors and the crystal tight to the MCU first, then signals and power; clean DRC.',
          'Managed footprints and 3D models, and defined the board outline to fit mechanical constraints.',
        ],
        images: ['/images/stm32-3d.png', '/images/stm32-layout.png'],
        tags: ['KiCad', 'STM32', '2-layer'],
      },
      {
        title: 'AC-to-DC Converter',
        summary:
          'A single-layer 12 V AC-to-DC rectifier PCB with a 1N4007 bridge rectifier, 1000 µF filter capacitor, bleeder resistor and LED power indicator.',
        details: [
          'Sized the power traces and added mounting holes.',
          'Added a ground copper pour to tie GND pads together, spread heat and reduce etching.',
        ],
        images: ['/images/acdc-3d.png', '/images/acdc-layout.png', '/images/acdc-copper.png'],
        tags: ['KiCad', 'Power'],
      },
      {
        title: '555 Timer LED Flasher',
        summary:
          'A classic 555 astable LED flasher powered by a 9 V battery, using an ICM7555 timer on a two-layer board.',
        details: [
          'Took the design from schematic to a 3D-checked layout in KiCad.',
          'Placed through-hole parts for easy hand assembly, with labelled silkscreen, mounting holes and a custom outline.',
        ],
        images: ['/images/555-3d.png'],
        tags: ['KiCad', '555'],
      },
    ],
  },
  {
    slug: 'embedded-biomedical',
    title: 'Embedded & 3D Design',
    navLabel: 'Embedded & 3D',
    countLabel: '',
    blurb: 'An algae air purifier, wearable and health-monitoring devices, smart metering with ML anomaly detection, and enclosures designed in Fusion 360.',
    icon: 'box',
    previews: [
      '/images/thumbs/lantern-cad.jpg',
      '/images/thumbs/dog-collar-pcb.jpg',
      '/images/thumbs/abr-cad.jpg',
    ],
    projects: [
      {
        title: 'Lantern: Algae Air Purifier',
        summary:
          'A design study for a 1.39 m tall air purifier that combines a 41 L living algae column with a HEPA filter. Performance figures are calculated or estimated, not measured.',
        details: [
          'Modeled the full product in Fusion 360: base, algae tank, filter, fan, electronics housing and three color finishes.',
          'Put the water at the bottom and all electronics on top, so any leak runs into a tray, away from the electronics.',
          'Sealed the acrylic tank with two O-rings instead of glue. The tank twists into the base and its own weight locks it.',
          'Checked stability by calculation: it can lean 16.6° when full before tipping, against 9.1° with the tank on top.',
          'Designed bubble-driven circulation that moves the whole tank in about 13 seconds, so algae should not settle.',
          'Selected a 24 V system with an ESP32-S3 touch screen, air-quality sensor, fan, pump, LED bars and leak detection.',
          'Produced engineering drawings, a 43-part list, and assembly and care guides.',
        ],
        images: [
          '/images/lantern-model.png',
          '/images/lantern-cad.jpg',
        ],
        tags: ['Fusion 360', 'Product design', 'ESP32', 'Python'],
        link: { label: 'GitHub', url: 'https://github.com/sarkeraumio/lantern-algae-air-purifier' },
        status: 'Design study',
      },
      {
        title: 'Blood Pressure Monitoring System',
        summary: 'An automatic, cuff-based blood pressure monitor powered by a BBC micro:bit.',
        details: [
          'Programmed the inflate, hold, controlled-bleed and deflate cycle using an L9110S driver, 5 V air pump and solenoid valve.',
          'Interfaced an MPS20N0040D pressure sensor through an instrumentation amplifier into the 0–3.3 V ADC range.',
          'Implemented the oscillometric method on-device: band-pass filtering, pulse amplitude envelope and mean arterial pressure at its peak.',
          'Estimated systolic/diastolic pressure with fixed-ratio thresholds and extracted pulse rate.',
          'Calibrated against a reference manometer across 0–200 mmHg with a linear model.',
          'Displayed live readings on an SSD1306 OLED over I²C with audible and visual feedback.',
        ],
        images: ['/images/bp-monitor.png'],
        tags: ['micro:bit', 'Signal processing', 'Biomedical'],
        link: { label: 'GitHub', url: 'https://github.com/sarkeraumio/Heart-blood-pressure-monitoring-system' },
      },
      {
        title: 'Smart Electricity Meter',
        summary:
          'A meter that measures power in real time, logs data to the cloud and protects the home automatically. I owned the sensing and intelligence subsystem.',
        details: [
          'Monitored voltage, current, power and energy for the household load and a solar panel with two INA219 sensors on a shared I²C bus.',
          'Implemented fault detection with buzzer and LED alerts when limits are exceeded.',
          'Programmed the OLED to show live readings, energy and bill, RFID-protected data and anomaly warnings.',
          'Applied Isolation Forest in MATLAB to detect unusual consumption in logged ThingSpeak data.',
          'Built a Python service that polls ThingSpeak every minute, scores new readings and pushes anomaly flags back to the meter.',
          'Designed a fire alarm that cuts power and sounds an alarm above 50 °C.',
        ],
        images: ['/images/smart-meter-1.png', '/images/smart-meter-2.png', '/images/smart-meter-thingspeak.png'],
        tags: ['IoT', 'ThingSpeak', 'ML', 'Python'],
        link: { label: 'GitHub', url: 'https://github.com/sarkeraumio/Smart-Electricity-Meter' },
      },
      dogCollar,
      abrEnclosure,
    ],
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    navLabel: 'Graphic Design',
    countLabel: '',
    blurb: 'A product brochure and exhibition booth for a robotics company, and event posters, a banner and a souvenir for a CityUHK student hall.',
    icon: 'palette',
    previews: [
      '/images/thumbs/design-booth.jpg',
      '/images/thumbs/design-chess.jpg',
      '/images/thumbs/design-souvenir.jpg',
    ],
    projects: [],
    designs: [
      {
        org: 'NexGen Robotics Limited / Micro-Clean NexGen Limited',
        subtitle: 'Company brochure and exhibition booth',
        location: 'Hong Kong',
        bullets: [
          'Tri-fold brochure introducing the company, its steam-cleaning robots and its services.',
          'Exhibition booth graphics that carry the same message to visitors on the show floor.',
        ],
        rows: [
          [
            { title: 'Brochure, outside', src: '/images/design/nexgen-brochure-outside.jpg', width: 1160, height: 745 },
            { title: 'Brochure, inside', src: '/images/design/nexgen-brochure-inside.jpg', width: 1160, height: 740 },
          ],
          [
            { title: 'Printed brochure', src: '/images/design/nexgen-brochure-printed.jpg', width: 1428, height: 940 },
            { title: 'Exhibition booth', src: '/images/design/nexgen-booth.jpg', width: 1200, height: 1600 },
          ],
        ],
      },
      {
        org: 'Jockey Club Academy Hall (Hall 4), CityUHK',
        subtitle: 'Student residence activities',
        location: 'Hong Kong',
        bullets: [
          'Posters for hall events: a chess night, a FIFA 23 tournament, a Holi celebration and a jhalmuri cooking workshop.',
          'Hall banner, and a souvenir design marking 20 years of the hall.',
        ],
        rows: [
          [
            { title: 'Chess Night', src: '/images/design/chess-night.jpg', width: 678, height: 968 },
            { title: 'FIFA 23 Tournament', src: '/images/design/fifa-23.jpg', width: 706, height: 1001 },
            { title: 'Holi Fiesta', src: '/images/design/holi-fiesta.jpg', width: 675, height: 953 },
            { title: 'Zesty Bites: Jhalmuri Workshop', src: '/images/design/zesty-bites.jpg', width: 1134, height: 1600 },
          ],
          [
            { title: 'Hall banner', src: '/images/design/jcac-banner.jpg', width: 1466, height: 732 },
            { title: '20-year souvenir', src: '/images/design/jcac-souvenir.jpg', width: 518, height: 546 },
          ],
        ],
      },
    ],
  },
]

export const experience: Experience[] = [
  {
    company: 'NexGen Robotics Limited / Micro-Clean NexGen Limited',
    role: 'Hardware and Robotics Engineer (Full-time)',
    dates: 'June 2026 – Present',
    location: 'Hong Kong (On-site)',
    bullets: ['Building an autonomous steam surface-cleaning robot.'],
    images: [
      '/images/nexgen-robot-cad.jpg',
      '/images/nexgen-tank-printed.jpg',
      '/images/nexgen-robot-chassis.jpg',
      '/images/nexgen-tank-cad.jpg',
    ],
  },
  {
    company: 'Visual Earth Limited / TechPup HugVest',
    role: 'Electronic Engineer Intern',
    dates: 'December 2025 – May 2026',
    location: 'Hong Kong (On-site)',
    bullets: ['Developed a health-monitoring device for dogs.'],
    images: [...dogCollar.images, '/images/dog-vest-photo.jpg', '/images/dog-collar-worn.jpg'],
  },
  {
    company: 'Department of Microsystems Engineering (IMTEK), University of Freiburg',
    role: 'Electronic Engineer Intern',
    dates: 'May 2025 – August 2025',
    location: 'Freiburg, Germany',
    bullets: [
      'Worked on a low-cost, high-performance Auditory Evoked Response (AER) recording system to accurately capture brain responses to sound, supporting hearing research.',
    ],
    images: [
      '/images/freiburg-setup.jpg',
      ...abrEnclosure.images,
      '/images/freiburg-ring-model.png',
      '/images/freiburg-ring-photo.jpg',
      '/images/freiburg-ring-parts.png',
    ],
  },
  {
    company: 'AI Mnemonic Limited',
    role: 'Electronic Engineer Intern',
    dates: 'June 2024 – August 2024',
    location: 'Hong Kong',
    bullets: ['Worked on a BCG heartbeat monitoring system.'],
  },
  {
    company: 'Cineaste Limited',
    role: 'Marketing and Partnership Development Intern',
    dates: 'June 2024 – August 2024',
    location: 'Singapore (Remote)',
    bullets: [
      'Developed marketing strategies to promote NFTs of the film "Barbarian Invasion" in the Hong Kong and Taiwan markets.',
    ],
  },
]

export const activities: Activity[] = [
  {
    title: 'CityUHK Robocon',
    bullets: [
      'Developed color-sensor detection so the robot could identify colored targets and zones on the field.',
      'Integrated sensor readings with the robot’s control system during testing and competition runs.',
      'Worked in a multidisciplinary student team under competition deadlines.',
    ],
  },
  {
    title: 'CityUHK Underwater Robotics',
    bullets: [
      'Built a Bluetooth-controlled robot car with a string-driven crane claw.',
      'Designed a live FPV camera stream over Wi-Fi to drive it remotely from an Android phone.',
      'Worked on autonomous control using OpenCV on a Raspberry Pi.',
    ],
  },
  {
    title: 'Student Representative, EE Department',
    bullets: [
      'Gathered feedback from 30+ students on EE courses and presented it at Joint Staff-Student Consultative Committee meetings.',
      'Suggested enhancements and advocated for changes based on peer feedback.',
    ],
  },
  {
    title: 'Student Mentor, EE Department',
    bullets: [
      'Mentored 14 first-year students from mainland China through their transition to university life.',
      'Held 1-on-1 meetings with every mentee and ran group sessions for academic and personal guidance.',
    ],
  },
  {
    title: 'IT Officer, Hall 4 Residence Cabinet (CityUHK)',
    bullets: [
      'Organized hall events through 2023/24, including High Table Dinner, Poon Choi, Christmas Celebration and the JCAC Singing Contest.',
      'Planned events and timelines with a 12-person team, kept budget and attendance records, and created social media content.',
    ],
  },
  {
    title: 'Hall 4 Yearbook Editor Leader (CityUHK)',
    bullets: [
      'Led a team of 4 and edited 20+ articles, including fact-checking and style-guide adherence.',
      'Managed the editorial calendar and deadlines.',
    ],
  },
  {
    title: 'Pohela Boishakh (Bengali New Year) Organizer, 2023 & 2024',
    bullets: [
      'Helped organize the event as a Student Initiated Project promoting campus internationalisation at CityUHK.',
      'Managed logistics: venue setup, resource allocation, vendor arrangements and on-site execution.',
    ],
  },
]

// Fill in count labels automatically
for (const c of categories) {
  const n = c.designs ? c.designs.length : c.projects.length
  const word = c.designs ? 'organization' : 'project'
  c.countLabel = `${n} ${word}${n === 1 ? '' : 's'}`
}
