/* =====================================================================
   ALL THE WORDS ON YOUR SITE LIVE HERE.
   - Anything with  draft: true  is hidden from visitors. Fill it in,
     delete the "draft: true," part, and it goes live.
   - See the hidden parts by adding  ?draft  to your site address.
   - This file is public on GitHub, so keep private notes out of it.
   ===================================================================== */
window.SITE = {
  name: "Chandana Bhat Thambrahalli",
  email: "bhatthambrahalli.chandana@gmail.com",

  // Paste values between the quotes when you have them.
  resumeFile: "Chandana_Bhat_Resume.pdf",  // public version: no phone number, no client names
  formEndpoint: "",      // Formspree link. Until then the form opens the visitor's email app
  substack: "",          // "https://yourname.substack.com" turns on newsletter sign-up
  medium: "",            // "https://medium.com/@yourname"
  cloudflareToken: "",   // the token from your Cloudflare Web Analytics snippet
  linkedin: "https://www.linkedin.com/in/chandana-bhat-thambrahalli/",
  github: "https://github.com/Chandanabhatt4",

  hero: {
    line: "Hi, this is Chandana. I finish half-baked ideas.",
    sub: "You bring the rough idea and the messy data. I talk to the people who need answers, then design, build, test and launch something they’ll use.",
    open: "Data analyst and BI developer in Atlanta. Open to new roles.",
    certs: ["Microsoft Certified: Power BI Data Analyst (PL-300)", "Google Data Analytics Professional"]
  },

  // ---------- HOW YOU WORK: eight steps, each with a drawing ----------
  process: [
    ["Gather requirements", "I start with what you need to decide. The list of charts comes later."],
    ["Interview users", "I join the user interviews and listen for the workaround nobody wrote down."],
    ["Design the dashboard", "I sketch the layout first, while changing your mind still costs a minute."],
    ["Engineer the data", "I connect the sources, clean them up and model them, so the numbers agree with each other."],
    ["Build the dashboard", "Now the part everyone sees, in Power BI or Oracle Analytics Cloud."],
    ["Test it with users", "Back to the same people for acceptance testing. They try to break it, and I fix what breaks."],
    ["Deploy", "It goes live, and the old spreadsheet gets to retire."],
    ["Write the user guide", "So nobody has to track down the one person who knows how it works."]
  ],

  // ---------- CASE STUDIES: none for now. The section appears when this has entries ----------
  cases: [],

  // ---------- RESEARCH ----------
  research: {
    lab: "Infinity Lab, with Dr. Adam Gao",
    title: "Spotting a fall before it happens",
    paper: "Dynamic Fall Risk Assessment in At-Risk Populations Using Biomechanical Stability Metrics and Deep Learning",
    text: [
      "Falls are one of the leading causes of injury in older adults. I’m working on a system that uses wearable sensors and AI to help predict when someone might be at risk.",
      "We look at how people walk and move, and how fear might affect their balance. The goal is fall prevention that’s more accessible, more affordable and a step ahead."
    ]
  },

  // ---------- CAREER TIMELINE: one slide each ----------
  timeline: [
    { year: 2020, what: "Electronics engineer", text: "A bachelor’s in Electronics and Communication Engineering in Mysuru, India. Mostly noise. I learned to look for the signal." },
    { year: 2021, what: "Capgemini", text: "Joined in Bengaluru as an Analyst, and became a Senior Analyst a year later. Supply chain dashboards, 100+ workspaces and 2,000+ people counting on fresh data." },
    { year: 2023, what: "Data science at DePaul", text: "Moved to Chicago for a master’s in Data Science. Finished in 2025 with a 4.0." },
    { year: 2024, what: "The help desk", text: "First point of contact for frustrated users at DePaul. The best UX training there is. I also built dashboards of the tickets to see what kept breaking." },
    { year: 2025, what: "Client work, twice over", text: "Data Analyst, then Data Scientist, at the DePaul Innovation & Development Lab. From October, also Data Analyst and Scrum Master at Segthlon." },
    { year: 2026, what: "Omron Healthcare", text: "Where I work now, on data science for sales reporting. Dashboards, data integration, and a chatbot that answers questions in plain language." }
  ],

  // ---------- EXPERIENCE LISTS ----------
  experience: [
    { title: "Work experience", items: [
      { name: "Data Science, Omron Healthcare", text: "June 2026 to present, remote" },
      { name: "Data Analyst, Segthlon", text: "October 2025 to June 2026, remote" },
      { name: "Data Scientist, DePaul Innovation & Development Lab", text: "July 2025 to June 2026, Chicago" },
      { name: "Data Analyst, DePaul Innovation & Development Lab", text: "March to June 2025, Chicago" },
      { name: "Help Desk Associate, DePaul University", text: "March 2024 to June 2025, Chicago" },
      { name: "Analyst, then Senior Analyst, Capgemini", text: "May 2021 to August 2023, Bengaluru" }
    ]},
    { title: "Projects", items: [
      { name: "Why are airline passengers unhappy?", text: "I analyzed more than 129,000 passenger records in Tableau. Booking and pre-boarding services stood out, so I recommended ways to close the gap." },
      { name: "This website", text: "Wireframed in Figma, with charts you can play with." }
    ]},
    { title: "Tools", items: [
      { name: "Dashboards", text: "Power BI (DAX, Power Query, Report Server), Oracle Analytics Cloud, Tableau, Looker, Qlik, Excel" },
      { name: "Data", text: "SQL, Snowflake, Python, R, Microsoft Fabric, SSIS, SSRS, MongoDB, Azure, AWS" },
      { name: "Teamwork and design", text: "Agile and Scrum, acceptance testing, Figma, Jira, ServiceNow, Confluence, Retool, Copilot" }
    ]},
    { title: "Courses and certifications", items: [
      { name: "Microsoft Power BI Data Analyst (PL-300)", text: "Certified" },
      { name: "Google Data Analytics Professional", text: "Certified" },
      { name: "Microsoft Fabric Analytics Engineer (DP-600)", text: "In progress" },
      { name: "Master of Science in Data Science", text: "DePaul University, 2025, 4.0 GPA" },
      { name: "Bachelor’s in Electronics and Communication Engineering", text: "MIT Thandavapura, Mysuru, 2020" }
    ]}
  ],

  // ---------- EVENTS: upload photos to the images folder ----------
  events: [
    { photo: "images/id-lab.jpg", alt: "Chandana in a beige suit and volunteer badge in front of a DePaul University iD Lab backdrop", caption: "Volunteering at ODI ’24 with the DePaul iD Lab" },
    { wide: true, photo: "images/snowflake.jpg", alt: "The audience facing a large Snowflake World Tour Chicago screen", caption: "Snowflake World Tour, Chicago" }
  ],

  // ---------- TESTIMONIALS: real quotes only, with permission ----------
  testimonials: [
    { draft: true, quote: "A real quote from a manager about working with you.", who: "Name", role: "Title, company" },
    { draft: true, quote: "A real quote from a teammate or professor.", who: "Name", role: "Title, company" }
  ],

  about: {
    photo: "images/me.jpg",
    heading: "A bit about me",
    paragraphs: [
      "I studied electronics engineering in Mysuru, started my career at Capgemini in Bengaluru, then moved to Chicago for a master’s in data science at DePaul. Now I’m settling into Atlanta.",
      "I like the people side of data as much as the technical side. I’ve worked a help desk, joined user interviews and run team meetings. They all taught me the same thing: listen first, build second."
    ],
    facts: [
      ["Working on", "Research into preventing falls in older adults"],
      ["Looking for", "Data analyst, BI analyst and Power BI developer roles"],
      ["Off the clock", "Baking, reading and fashion, with a good coffee"]
    ]
  }
};
