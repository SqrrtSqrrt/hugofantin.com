// Single source for the resume: the /resume/ page and resume.pdf are both built from this.
export interface ResumeEntry {
  title: string;
  where?: string;
  badge?: string;
  date: string;
  text?: string;
  bullets?: string[];
  tech?: string;
}

export const resume = {
  role: 'Master of Cyber Security student · Defensive security',
  location: 'Gold Coast, QLD',
  profile:
    "Master of Cyber Security student at Griffith University, with a Bachelor of Computer Science from the University of New Caledonia. I'm drawn to the defensive side of security: detection, monitoring and incident response. I co-created CargoSentinel, a GPS spoofing and jamming detection system that reached the final of Telstra IoT Fest 2026, and competed in HacKagou, New Caledonia's cyber security CTF. I'm looking for a graduate role in a SOC or incident response team from July 2028.",
  projects: [
    {
      title: 'CargoSentinel',
      where: 'Telstra IoT Fest 2026',
      badge: 'Top 5 finalist',
      date: '2026',
      text: "Detects GPS spoofing and tracker jamming on trucks by checking each tracker report against the Telstra network's own view of the device.",
      bullets: [
        'Came up with the idea and started the project; built it as a team of two, with the work split evenly.',
        'Wrote the threat model behind the engine: the network bounds how far a tracker can lie, and each attack that breaks that bound gets its own detection rule. Known limits are documented.',
        'Report integrity checks reject spoofed SIMs, replayed or out-of-order reports, and reports without a valid per-truck HMAC signature.',
        'Pitched the project in the preliminary round and again in the Melbourne final, in front of the judges and the other finalists.',
      ],
      tech: 'Python · FastAPI · CAMARA network APIs (location verification, loss of connectivity) · threat modelling',
    },
    {
      title: 'HacKagou 2025',
      where: "New Caledonia's cyber security CTF, OPEN NC",
      badge: '21st of 78 teams',
      date: 'Oct 2025',
      bullets: [
        'Three-hour on-site CTF with team error402: cryptography, OSINT, forensics and reverse engineering, plus hardware challenges using Bluetooth, NFC and RFID.',
        'Finished 21st of 78 teams on the official scoreboard (62 teams on site) with 1,831 points.',
      ],
    },
  ] as ResumeEntry[],
  experience: [
    {
      title: 'Full-stack developer intern',
      where: 'ENGIE Pacifique Informatique, New Caledonia',
      date: '2025 · 12 weeks',
      bullets: [
        "Developed features on both ends of the company's projects: Angular front ends and Spring Boot back ends.",
        "Worked within the team's existing stack, conventions and development workflow.",
      ],
      tech: 'Angular · TypeScript · Spring Boot · Java',
    },
    {
      title: 'Capstone project',
      where: "OPT-NC (New Caledonia's post and telecom operator)",
      date: '2025',
      bullets: [
        "Designed and built an HR tool: a relational database holding the organisation's job catalogue, loaded from its spreadsheets with a Python tool, and a chatbot that matches a user's profile to suitable positions.",
      ],
      tech: 'Python · SQL · React · Supabase',
    },
    {
      title: 'Other work',
      date: '2023 – 2024',
      text: 'Delivery driver at Ohana Poke (2024) and salesperson at Kitesurf Attitude (2023), alongside my studies.',
    },
  ] as ResumeEntry[],
  education: [
    { title: 'Master of Cyber Security', where: 'Griffith University, Gold Coast', date: '2026 – July 2028' },
    { title: 'Bachelor of Computer Science', where: 'University of New Caledonia', date: '2024 – 2026' },
  ] as ResumeEntry[],
  skills: [
    ['Security', 'threat modelling, detection rules, CTF (crypto, OSINT, forensics, reverse engineering)'],
    ['Languages', 'Python, C, Java, SQL, TypeScript, JavaScript, HTML/CSS'],
    ['Frameworks & tools', 'FastAPI, Spring Boot, Angular, React, Git, GitHub Actions, Linux, Arduino'],
  ],
  spoken: ['French: native', 'English: fluent'],
};
