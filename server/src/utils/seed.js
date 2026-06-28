/**
 * Seeds the database with realistic sample data for local development/testing.
 *
 * Run from the server/ folder:
 *   node src/utils/seed.js
 *
 * Safe to re-run — it wipes existing Job/Application/SavedJob/Contact data
 * and non-admin users each time, then recreates everything fresh.
 */
import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";
import { Job, Application, SavedJob, Contact } from "../models/index.js";

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Connected to MongoDB");

// ───────────────────────────────────────────────────────────────
// 1. Wipe existing sample data (keeps admin users untouched)
// ───────────────────────────────────────────────────────────────
await Job.deleteMany({});
await Application.deleteMany({});
await SavedJob.deleteMany({});
await Contact.deleteMany({});
await User.deleteMany({ role: { $ne: "admin" } });
console.log("🗑️  Cleared old Jobs, Applications, SavedJobs, Contacts, and non-admin Users");

// ───────────────────────────────────────────────────────────────
// 2. Employers
// ───────────────────────────────────────────────────────────────
const employerSeeds = [
  {
    first_name: "Sarah", last_name: "Chen", username: "sarahchen", email: "sarah@technova.com",
    company_name: "TechNova Solutions", company_website: "https://technova.example.com",
    company_description: "We build cloud infrastructure tools used by thousands of engineering teams worldwide.",
    location: "San Francisco, CA",
  },
  {
    first_name: "Michael", last_name: "Okafor", username: "mokafor", email: "michael@greenleaf.com",
    company_name: "GreenLeaf Finance", company_website: "https://greenleaf.example.com",
    company_description: "A fintech startup making investing accessible for everyday people.",
    location: "New York, NY",
  },
  {
    first_name: "Priya", last_name: "Sharma", username: "priyasharma", email: "priya@healthbridge.com",
    company_name: "HealthBridge", company_website: "https://healthbridge.example.com",
    company_description: "Connecting patients with care providers through smarter scheduling software.",
    location: "Austin, TX",
  },
  {
    first_name: "Daniel", last_name: "Kim", username: "dkim", email: "daniel@brightedu.com",
    company_name: "BrightEdu", company_website: "https://brightedu.example.com",
    company_description: "Online learning platform for K-12 students and tutors.",
    location: "Seattle, WA",
  },
];

const employers = [];
for (const e of employerSeeds) {
  const user = await User.create({
    ...e,
    password: "Passw0rd!",
    user_type: "employer",
    phone: "+1 415 555 0100",
    is_verified: true,
    is_active: true,
  });
  employers.push(user);
}
console.log(`✅ Created ${employers.length} employers`);

// ───────────────────────────────────────────────────────────────
// 3. Seekers
// ───────────────────────────────────────────────────────────────
const seekerSeeds = [
  {
    first_name: "John", last_name: "Doe", username: "johndoe", email: "john@example.com",
    skills: "React, JavaScript, Node.js, CSS", experience_years: 3,
    education: "B.Sc. Computer Science, MIT", location: "New York, NY",
    bio: "Frontend-leaning full stack developer who loves clean UI and fast load times.",
  },
  {
    first_name: "Emma", last_name: "Watson", username: "emmaw", email: "emma@example.com",
    skills: "Python, Django, PostgreSQL, Docker", experience_years: 5,
    education: "M.Sc. Software Engineering, Stanford", location: "Austin, TX",
    bio: "Backend engineer focused on scalable APIs and clean data models.",
  },
  {
    first_name: "Carlos", last_name: "Mendes", username: "carlosm", email: "carlos@example.com",
    skills: "Java, Spring Boot, AWS, Kubernetes", experience_years: 6,
    education: "B.Eng. Computer Engineering, UC Berkeley", location: "Seattle, WA",
    bio: "Cloud-native backend developer with a passion for system design.",
  },
  {
    first_name: "Aisha", last_name: "Khan", username: "aishak", email: "aisha@example.com",
    skills: "Figma, UI Design, React, Tailwind CSS", experience_years: 2,
    education: "B.A. Design, Parsons", location: "Remote",
    bio: "Product designer who codes — bridging the gap between design and dev.",
  },
  {
    first_name: "Liam", last_name: "Murphy", username: "liamm", email: "liam@example.com",
    skills: "SQL, Excel, Tableau, Python", experience_years: 1,
    education: "B.Sc. Statistics, University of Michigan", location: "Chicago, IL",
    bio: "Entry-level data analyst eager to grow into a data science role.",
  },
  {
    first_name: "Sofia", last_name: "Rossi", username: "sofiar", email: "sofia@example.com",
    skills: "Marketing, SEO, Content Strategy, Google Ads", experience_years: 4,
    education: "B.A. Marketing, NYU", location: "Boston, MA",
    bio: "Growth marketer with a track record of scaling organic traffic.",
  },
];

const seekers = [];
for (const s of seekerSeeds) {
  const user = await User.create({
    ...s,
    password: "Passw0rd!",
    user_type: "seeker",
    phone: "+1 212 555 0100",
    is_verified: true,
    is_active: true,
    resume: "https://example.com/sample-resume.pdf",
  });
  seekers.push(user);
}
console.log(`✅ Created ${seekers.length} seekers`);

// ───────────────────────────────────────────────────────────────
// 4. Jobs (spread across employers, categories, and job types)
// ───────────────────────────────────────────────────────────────
const jobSeeds = [
  {
    employer: employers[0], title: "Senior Frontend Engineer",
    description: "Join our platform team to build the next generation of our cloud dashboard. You'll work closely with designers and backend engineers to ship features used by thousands of teams daily.",
    responsibilities: "Build reusable React components. Collaborate with design on UX. Write unit and integration tests. Participate in code reviews.",
    requirements: "4+ years with React. Strong TypeScript skills. Experience with state management libraries. Good eye for UI detail.",
    category: "it", job_type: "full-time", location: "San Francisco, CA",
    salary_min: 110000, salary_max: 150000, experience_required: 4,
    skills_required: "React, TypeScript, CSS, REST APIs",
  },
  {
    employer: employers[0], title: "DevOps Engineer",
    description: "Help us scale our infrastructure as we grow. You'll own CI/CD pipelines and our Kubernetes clusters across multiple regions.",
    responsibilities: "Manage Kubernetes clusters. Improve CI/CD pipelines. Monitor system reliability. On-call rotation participation.",
    requirements: "3+ years DevOps experience. Strong AWS or GCP knowledge. Experience with Terraform and Docker.",
    category: "it", job_type: "full-time", location: "Remote",
    salary_min: 100000, salary_max: 140000, experience_required: 3,
    skills_required: "AWS, Kubernetes, Docker, Terraform, CI/CD",
  },
  {
    employer: employers[0], title: "Frontend Intern",
    description: "A 12-week internship for students or recent grads looking to break into frontend development. You'll ship real features under mentorship from senior engineers.",
    responsibilities: "Build small features under guidance. Fix bugs. Write tests. Attend daily standups.",
    requirements: "Familiarity with HTML/CSS/JS. Currently enrolled in or recently graduated from a CS program.",
    category: "it", job_type: "internship", location: "San Francisco, CA",
    salary_min: 25, salary_max: 30, experience_required: 0,
    skills_required: "HTML, CSS, JavaScript, Git",
  },
  {
    employer: employers[1], title: "Backend Engineer (Payments)",
    description: "Work on the core payments infrastructure that powers transactions for hundreds of thousands of users. High ownership role with direct impact on revenue.",
    responsibilities: "Design and build payment APIs. Ensure PCI compliance. Optimize database queries. Write thorough tests for financial logic.",
    requirements: "4+ years backend experience. Experience with payment systems a plus. Strong SQL skills.",
    category: "finance", job_type: "full-time", location: "New York, NY",
    salary_min: 120000, salary_max: 160000, experience_required: 4,
    skills_required: "Node.js, PostgreSQL, Payment APIs, AWS",
  },
  {
    employer: employers[1], title: "Financial Analyst",
    description: "Support our finance team with modeling, forecasting, and reporting as we scale our product across new markets.",
    responsibilities: "Build financial models. Prepare monthly reports. Support fundraising data requests. Analyze unit economics.",
    requirements: "2+ years in finance or analytics. Excel/Google Sheets mastery. SQL is a plus.",
    category: "finance", job_type: "full-time", location: "New York, NY",
    salary_min: 70000, salary_max: 95000, experience_required: 2,
    skills_required: "Excel, SQL, Financial Modeling, Forecasting",
  },
  {
    employer: employers[2], title: "Product Designer",
    description: "Shape the patient and provider experience for our scheduling platform. You'll own design from research through to high-fidelity prototypes.",
    responsibilities: "Conduct user research. Create wireframes and prototypes. Collaborate with PMs and engineers. Maintain design system.",
    requirements: "3+ years product design experience. Strong Figma skills. Portfolio required.",
    category: "other", job_type: "full-time", location: "Austin, TX",
    salary_min: 90000, salary_max: 120000, experience_required: 3,
    skills_required: "Figma, UI Design, UX Research, Prototyping",
  },
  {
    employer: employers[2], title: "Registered Nurse Consultant (Part-Time)",
    description: "Provide clinical insight to our product team to ensure our scheduling tools meet real-world healthcare needs.",
    responsibilities: "Review product features for clinical accuracy. Join user interviews. Advise on healthcare compliance topics.",
    requirements: "Active RN license. 3+ years clinical experience. Comfortable working with product teams.",
    category: "healthcare", job_type: "part-time", location: "Austin, TX",
    salary_min: 40, salary_max: 55, experience_required: 3,
    skills_required: "Clinical Care, Healthcare Compliance, Communication",
  },
  {
    employer: employers[3], title: "Curriculum Developer",
    description: "Design engaging K-12 lesson plans and interactive content for our growing library of online courses.",
    responsibilities: "Write lesson plans aligned to standards. Collaborate with instructional designers. Review content for accuracy and engagement.",
    requirements: "Teaching background preferred. Strong writing skills. Experience with EdTech a plus.",
    category: "education", job_type: "contract", location: "Remote",
    salary_min: 35, salary_max: 50, experience_required: 2,
    skills_required: "Curriculum Design, Writing, EdTech",
  },
  {
    employer: employers[3], title: "Growth Marketing Manager",
    description: "Own our top-of-funnel growth strategy across paid, organic, and content channels as we expand into new school districts.",
    responsibilities: "Run paid acquisition campaigns. Own SEO strategy. Analyze funnel metrics. Manage content calendar.",
    requirements: "4+ years growth marketing experience. Strong analytics skills. Experience in EdTech or B2C SaaS preferred.",
    category: "marketing", job_type: "full-time", location: "Seattle, WA",
    salary_min: 85000, salary_max: 115000, experience_required: 4,
    skills_required: "SEO, Google Ads, Content Strategy, Analytics",
  },
  {
    employer: employers[1], title: "Sales Development Representative",
    description: "Be the first point of contact for prospective customers. Great entry point into a tech sales career with a clear path to Account Executive.",
    responsibilities: "Prospect new leads. Qualify inbound interest. Book demos for the sales team. Maintain CRM hygiene.",
    requirements: "0-2 years experience. Excellent communication skills. Resilient and coachable mindset.",
    category: "sales", job_type: "full-time", location: "New York, NY",
    salary_min: 55000, salary_max: 70000, experience_required: 0,
    skills_required: "Communication, CRM, Cold Outreach",
  },
];

const jobs = [];
for (const j of jobSeeds) {
  const { employer, ...rest } = j;
  const job = await Job.create({
    ...rest,
    employer: employer._id,
    company_name: employer.company_name,
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
  });
  jobs.push(job);
}
console.log(`✅ Created ${jobs.length} jobs`);

// ───────────────────────────────────────────────────────────────
// 5. Applications (seekers applying to a handful of jobs each)
// ───────────────────────────────────────────────────────────────
const applicationPairs = [
  [seekers[0], jobs[0], "shortlisted"],
  [seekers[0], jobs[2], "pending"],
  [seekers[3], jobs[5], "reviewed"],
  [seekers[1], jobs[3], "accepted"],
  [seekers[1], jobs[4], "pending"],
  [seekers[2], jobs[1], "shortlisted"],
  [seekers[4], jobs[4], "rejected"],
  [seekers[5], jobs[8], "pending"],
];

let appCount = 0;
for (const [seeker, job, status] of applicationPairs) {
  await Application.create({
    job: job._id,
    applicant: seeker._id,
    resume: "https://example.com/sample-resume.pdf",
    cover_letter: `I'm excited to apply for the ${job.title} role. My background in ${seeker.skills} aligns well with what you're looking for, and I'd love the opportunity to contribute to your team.`,
    contact_email: seeker.email,
    contact_phone: seeker.phone,
    status,
  });
  appCount++;
}
console.log(`✅ Created ${appCount} applications`);

// ───────────────────────────────────────────────────────────────
// 6. Saved jobs
// ───────────────────────────────────────────────────────────────
const savedPairs = [
  [seekers[0], jobs[3]],
  [seekers[0], jobs[6]],
  [seekers[2], jobs[0]],
  [seekers[4], jobs[8]],
  [seekers[5], jobs[7]],
];

for (const [seeker, job] of savedPairs) {
  await SavedJob.create({ user: seeker._id, job: job._id });
}
console.log(`✅ Created ${savedPairs.length} saved jobs`);

// ───────────────────────────────────────────────────────────────
// 7. Contact messages
// ───────────────────────────────────────────────────────────────
const contactSeeds = [
  { name: "Rachel Green", email: "rachel@example.com", subject: "Question about remote roles", message: "Hi, I noticed most of your remote listings are engineering-focused — do you have any remote marketing roles coming up soon?", is_resolved: false },
  { name: "Tom Baker", email: "tom@example.com", subject: "Issue applying to a job", message: "I tried to upload my resume but the form kept rejecting it. It's a standard PDF under 2MB. Could you help me figure out what's wrong?", is_resolved: false },
  { name: "Nina Patel", email: "nina@example.com", subject: "Partnership inquiry", message: "I run a coding bootcamp and would love to discuss a potential partnership to help place our graduates through your platform.", is_resolved: true },
];

for (const c of contactSeeds) {
  await Contact.create(c);
}
console.log(`✅ Created ${contactSeeds.length} contact messages`);

// ───────────────────────────────────────────────────────────────
// Done
// ───────────────────────────────────────────────────────────────
console.log("\n🎉 Seed complete!\n");
console.log("Sample login credentials (password for all: Passw0rd!):");
console.log("─────────────────────────────────────────────");
console.log("Employers:");
employerSeeds.forEach((e) => console.log(`  ${e.username}  /  ${e.email}`));
console.log("\nSeekers:");
seekerSeeds.forEach((s) => console.log(`  ${s.username}  /  ${s.email}`));
console.log("─────────────────────────────────────────────");

await mongoose.disconnect();
process.exit(0);
