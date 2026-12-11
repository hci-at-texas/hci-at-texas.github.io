// Edit this file to add universities and people. Nothing else needs to change.
//
// UNIVERSITIES: one entry per campus. `lat`/`lon` place the dot on the map
// (right-click the campus in Google Maps to copy its coordinates).
// `labelSide` ("left" or "right") picks which side of the dot the name goes on.
//
// PEOPLE: `university` must match an `id` above. `photo` is optional; without
// it, initials are shown. `keywords` holds 2–3 short research areas.
// Put headshots in images/ (roughly square, ~600px).

const UNIVERSITIES = [
  {
    id: "ut-austin",
    name: "The University of Texas at Austin",
    short: "UT Austin",
    city: "Austin",
    lat: 30.2849,
    lon: -97.7341,
    labelSide: "left",
  },
  {
    id: "ut-dallas",
    name: "The University of Texas at Dallas",
    short: "UT Dallas",
    city: "Richardson",
    lat: 32.9857,
    lon: -96.7502,
    labelSide: "right",
  },
];

const PEOPLE = [
  {
    name: "Michelle Lam",
    university: "ut-austin",
    department: "Computer Science",
    website: "https://michelle123lam.github.io/",
    photo: "images/michelle.jpg",
    keywords: ["responsible AI", "social computing"],
  },
  {
    name: "Karthik Mahadevan",
    university: "ut-austin",
    department: "Computer Science",
    website: "https://karthikmahadevan.ca/",
    photo: "images/karthik.jpg",
    keywords: ["human-robot interaction", "intelligent robotics"],
  },
  {
    name: "Yudai Tanaka",
    university: "ut-austin",
    department: "Computer Science",
    website: "https://symbiotic-interfaces.cs.utexas.edu/",
    photo: "images/yudai.jpg",
    keywords: ["wearable", "neural interfaces", "haptics"],
  },
  {
    name: "Rawan Alghofaili",
    university: "ut-dallas",
    department: "Computer Science",
    website: "https://rawanmg.com/",
    photo: "images/rawan.jpg",
    keywords: ["AR/VR", "adaptive interfaces"],
  },
  {
    name: "Liang He",
    university: "ut-dallas",
    department: "Computer Science",
    website: "https://www.de4m.xyz/",
    photo: "images/liang.jpg",
    keywords: ["computational fabrication", "physical intelligence", "haptics"],
  },
  {
    name: "Hao Zhou",
    university: "ut-dallas",
    department: "Computer Science",
    website: "https://hzhou3.github.io/",
    photo: "images/hao.jpg",
    keywords: ["wearable sensing", "human-centered AI"],
  },
];
