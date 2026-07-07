const ideaText = document.getElementById("ideaText");
const domainSelect = document.getElementById("domainSelect");
const skillSelect = document.getElementById("skillSelect");
const analyzeBtn = document.getElementById("analyzeBtn");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const statusPill = document.getElementById("statusPill");

const sampleIdea = "An AI platform where students upload a project idea and get instant innovation analysis. It checks similar existing projects, suggests improvements, finds research papers, estimates feasibility, searches patent keywords, gives startup suggestions, market analysis, SWOT analysis, and creates an 8-week development roadmap.";

const domainData = {
  Education: {
    users: "students, project mentors, innovation cells, and college incubators",
    competitors: "project repositories, research databases, and basic idea generators",
    papers: ["Learning analytics for student innovation", "AI-assisted project-based learning", "Knowledge graphs for academic recommendation systems"],
    market: "Colleges need faster idea validation for hackathons, final-year projects, and incubation programs."
  },
  Healthcare: {
    users: "patients, doctors, clinics, and public health teams",
    competitors: "symptom checkers, telemedicine tools, and hospital dashboards",
    papers: ["Clinical decision support using machine learning", "Responsible AI in digital health", "Patient triage systems in low-resource settings"],
    market: "Healthcare tools need strong trust, privacy, and expert validation before adoption."
  },
  Agriculture: {
    users: "farmers, agri officers, cooperatives, and rural startups",
    competitors: "crop advisory apps, weather tools, and disease detection systems",
    papers: ["Deep learning for plant disease detection", "Precision agriculture using IoT", "Decision support systems for small farms"],
    market: "Low-cost agriculture intelligence has high social impact when it works offline or in local languages."
  },
  FinTech: {
    users: "students, small businesses, families, and first-time investors",
    competitors: "budgeting apps, UPI tools, credit scoring systems, and finance dashboards",
    papers: ["AI for personal financial management", "Explainable credit scoring", "Fraud detection using anomaly detection"],
    market: "Financial products need strong security, explainability, and regulatory awareness."
  },
  Environment: {
    users: "citizens, municipalities, NGOs, and sustainability teams",
    competitors: "carbon calculators, waste tracking systems, and civic reporting apps",
    papers: ["AI for environmental monitoring", "Smart waste management systems", "Remote sensing for climate resilience"],
    market: "Environmental tools work best when they produce measurable savings or visible community impact."
  },
  "Smart Cities": {
    users: "city planners, residents, transport teams, and local service providers",
    competitors: "civic issue apps, traffic dashboards, and public service portals",
    papers: ["Urban analytics for smart city planning", "IoT-enabled civic infrastructure", "AI for traffic and resource optimization"],
    market: "Smart city pilots need simple dashboards, reliable reporting, and integration with existing departments."
  }
};

const roadmap = [
  ["Week 1", "Problem research", "Interview target users, define pain points, and collect existing solutions."],
  ["Week 2", "Dataset and sources", "List research databases, project repositories, patent portals, and market sources."],
  ["Week 3-4", "Prototype build", "Create idea submission, scoring logic, report cards, and export-ready output."],
  ["Week 5", "AI layer", "Add prompts or API calls for improvement suggestions, papers, SWOT, and roadmap."],
  ["Week 6", "Validation", "Test with classmates, mentors, and 10-15 sample ideas from different domains."],
  ["Week 7", "Pitch pack", "Prepare demo video, architecture diagram, business model, and limitations."],
  ["Week 8", "Final polish", "Improve UI, add citations, handle edge cases, and prepare viva answers."],
  ["Launch", "College pilot", "Offer it to an innovation club or project coordinator for feedback."]
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function scoreIdea(text, domain, skill) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const hasAi = /ai|machine learning|ml|automation|intelligent/i.test(text);
  const hasUsers = /student|farmer|patient|user|mentor|doctor|customer|citizen|college/i.test(text);
  const hasResearch = /paper|research|patent|market|analysis|data|roadmap/i.test(text);
  const lengthBoost = clamp(words.length * 1.4, 15, 38);
  const skillPenalty = skill === "Beginner" ? 8 : skill === "Advanced" ? -4 : 0;

  const novelty = clamp(48 + lengthBoost + (hasAi ? 8 : 0) + (hasResearch ? 7 : 0), 54, 96);
  const feasibility = clamp(82 - skillPenalty - (words.length > 95 ? 8 : 0) + (hasUsers ? 5 : 0), 48, 94);
  const market = clamp(58 + (hasUsers ? 14 : 0) + (domain === "Education" ? 8 : 5) + (hasAi ? 5 : 0), 45, 93);

  return { novelty, feasibility, market };
}

function getKeywords(text, domain) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(word => word.length > 4 && !["where", "their", "about", "after", "using", "gives", "ideas"].includes(word));
  return [...new Set([domain.toLowerCase(), ...words])].slice(0, 10);
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderStack(containerId, items, className) {
  const container = document.getElementById(containerId);
  container.className = "stack-list";
  container.innerHTML = items.map(item => `
    <div class="${className}">
      <strong>${item.title}</strong>
      <p>${item.body}</p>
    </div>
  `).join("");
}

function renderList(id, items) {
  document.getElementById(id).innerHTML = items.map(item => `<li>${item}</li>`).join("");
}

function renderRoadmap() {
  document.getElementById("roadmapList").innerHTML = roadmap.map(item => `
    <div class="timeline-item">
      <span>${item[0]}</span>
      <strong>${item[1]}</strong>
      <p>${item[2]}</p>
    </div>
  `).join("");
}

function renderSwot(domainInfo) {
  const swot = [
    ["Strengths", "Clear college use case, structured reports, and strong demo value for innovation cells."],
    ["Weaknesses", "Real similarity, paper, and patent search need external APIs for production accuracy."],
    ["Opportunities", domainInfo.market],
    ["Threats", "Generic AI tools can copy parts of the workflow, so the project should focus on student-specific scoring."]
  ];

  document.getElementById("swotGrid").innerHTML = swot.map(item => `
    <div class="swot-card">
      <strong>${item[0]}</strong>
      <p>${item[1]}</p>
    </div>
  `).join("");
}

function analyzeIdea() {
  const text = ideaText.value.trim();
  if (!text) {
    statusPill.textContent = "Add idea first";
    ideaText.focus();
    return;
  }

  const domain = domainSelect.value;
  const skill = skillSelect.value;
  const domainInfo = domainData[domain];
  const scores = scoreIdea(text, domain, skill);
  const keywords = getKeywords(text, domain);

  statusPill.textContent = "Analysis complete";
  setText("noveltyScore", `${scores.novelty}%`);
  setText("feasibilityScore", `${scores.feasibility}%`);
  setText("marketScore", `${scores.market}%`);
  setText("noveltyText", scores.novelty > 82 ? "Uncommon enough for a strong college demo." : "Good base idea; sharpen the unique feature.");
  setText("feasibilityText", scores.feasibility > 75 ? "Buildable as a mini project with a simulated AI layer." : "Scope should be reduced for the first prototype.");
  setText("marketText", `${domainInfo.users} are the strongest early audience.`);
  setText("matchBadge", scores.novelty > 80 ? "Low overlap" : "Moderate overlap");

  renderStack("similarIdeas", [
    {
      title: "Project recommendation portals",
      body: "Similar tools suggest project topics, but usually do not combine patents, papers, market analysis, and roadmap planning."
    },
    {
      title: "AI research assistants",
      body: "Research tools can summarize papers, but they are not designed around student project validation."
    },
    {
      title: "Startup idea validators",
      body: "Startup tools analyze market fit, but they rarely estimate college-level technical feasibility."
    }
  ], "idea-card");

  renderStack("paperList", domainInfo.papers.map((paper, index) => ({
    title: paper,
    body: `Use this as search query ${index + 1} in Google Scholar, Semantic Scholar, IEEE, or ACM.`
  })), "paper-card");

  renderList("improvementList", [
    "Add a citation score so every suggestion shows source confidence.",
    "Separate the report into student, mentor, and investor views.",
    "Include a originality warning when the idea is too close to existing final-year projects.",
    "Generate a viva-ready explanation with architecture, modules, limitations, and future scope.",
    "Add export to PDF so students can attach the report to a project proposal."
  ]);

  document.getElementById("patentList").innerHTML = keywords.map(keyword => `<span>${keyword}</span>`).join("");

  document.getElementById("marketAnalysis").innerHTML = `
    <strong>Target users:</strong> ${domainInfo.users}.<br>
    <strong>Positioning:</strong> A validation assistant for college projects, hackathons, and incubation screening.<br>
    <strong>Revenue ideas:</strong> campus license, mentor dashboard, premium PDF reports, and incubator analytics.<br>
    <strong>Competitor angle:</strong> ${domainInfo.competitors}. Your advantage is combining research, novelty, feasibility, and roadmap in one student-focused workflow.
  `;

  renderSwot(domainInfo);
}

loadSampleBtn.addEventListener("click", () => {
  ideaText.value = sampleIdea;
  domainSelect.value = "Education";
  skillSelect.value = "Intermediate";
  analyzeIdea();
});

analyzeBtn.addEventListener("click", analyzeIdea);
renderRoadmap();
renderSwot(domainData.Education);
