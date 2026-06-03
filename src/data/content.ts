export interface CaseStudy {
  id: string;
  tag: string;
  platform: string;
  company: string;
  title: string;
  summary: string;
  problem: string;
  contributions: string[];
  solutions: string[];
  outcome: string;
  screens: { label: string; gradient: string }[];
  accentGradient: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "idcode",
    tag: "Identity Verification",
    platform: "Web App",
    company: "IDcode Nigeria Limited",
    title: "IDCODE — Verification Platform",
    summary:
      "A platform enabling businesses to generate and manage identity, access, and product authentication codes through a streamlined digital experience — no technical expertise required.",
    problem:
      "Businesses needed a secure, user-friendly way to generate and manage verification codes without technical expertise. Existing solutions were complex, untrustworthy, and inefficient — leading to poor adoption and operational bottlenecks.",
    contributions: [
      "UX Research & Discovery",
      "User Flow Design",
      "Information Architecture",
      "Wireframing",
      "UI Design",
      "Dashboard Design",
      "Design System Creation",
    ],
    solutions: [
      "Single & Bulk Code Generation",
      "Verification Management Dashboard",
      "Receipt Code Tracking",
      "Administrative Controls",
      "Role-based Access System",
    ],
    outcome:
      "A simplified verification ecosystem that measurably improves usability, operational transparency, and trust — removing the technical barrier for non-developer business users and enabling faster code management at scale.",
    screens: [
      { label: "Dashboard overview", gradient: "from-purple-mid to-purple-deep" },
      { label: "Code generation", gradient: "from-purple-brand to-purple-mid" },
      { label: "Bulk management", gradient: "from-purple-deep to-brand-offblack" },
      { label: "Verification flow", gradient: "from-purple-mid to-purple-brand" },
      { label: "Receipt tracking", gradient: "from-brand-offblack to-purple-deep" },
    ],
    accentGradient: "from-purple-brand/20 to-purple-mid/10",
  },
  {
    id: "submitar",
    tag: "Workflow Management",
    platform: "Web Platform",
    company: "IDcode Nigeria Limited",
    title: "Submitar — Workflow Platform",
    summary:
      "A centralized platform for submitting, tracking, and managing requests through structured digital workflows — replacing fragmented manual communication channels.",
    problem:
      "Manual communication channels caused process delays, poor visibility into request status, and fragmented workflows that frustrated both requesters and approvers. Teams had no single source of truth.",
    contributions: [
      "UX Research",
      "User Flow Mapping",
      "Dashboard Design",
      "Workflow & Approval Design",
      "Notification System Design",
      "UI Design",
    ],
    solutions: [
      "Centralized Submission Dashboard",
      "Real-time Request Tracking",
      "Multi-stage Approval Workflows",
      "Smart Notification System",
      "Administrative Controls & Analytics",
    ],
    outcome:
      "Improved process transparency and accountability across teams. Reduced workflow complexity, giving every user clear visibility into every stage of their submissions and approvals.",
    screens: [
      { label: "Submission dashboard", gradient: "from-[#26215C] to-[#1A1640]" },
      { label: "Request tracker", gradient: "from-[#1A1640] to-[#0D0D0D]" },
      { label: "Approval flow", gradient: "from-[#534AB7] to-[#26215C]" },
      { label: "Notifications", gradient: "from-[#26215C] to-[#534AB7]" },
      { label: "Admin controls", gradient: "from-[#1A1640] to-[#26215C]" },
    ],
    accentGradient: "from-purple-deep/30 to-purple-mid/10",
  },
  {
    id: "computerservice",
    tag: "Service Marketplace",
    platform: "Web App",
    company: "Lead Designer · IDcode Nigeria Limited",
    title: "ComputerService — Repair Marketplace",
    summary:
      "A service marketplace connecting users with trusted computer repair and IT support professionals — with full visibility into repair progress and transparent service delivery.",
    problem:
      "Users lacked a reliable, transparent way to find vetted technicians and monitor repair status. The market was fragmented, trust was low, and there was zero visibility post-booking.",
    contributions: [
      "Product Strategy",
      "UX Design",
      "User Flow Design",
      "Technician Matching System",
      "Dashboard Design",
      "Visual Design",
    ],
    solutions: [
      "Service Booking Flow",
      "Technician Matching System",
      "Repair Progress Tracker",
      "Integrated Payment Flow",
      "Service Management Dashboard",
    ],
    outcome:
      "A transparent service experience that improves user trust, reduces anxiety around repairs, and streamlines communication between users and technicians throughout the full service lifecycle.",
    screens: [
      { label: "Service booking", gradient: "from-[#111] to-[#26215C]" },
      { label: "Technician match", gradient: "from-[#26215C] to-[#111]" },
      { label: "Repair tracking", gradient: "from-[#534AB7] to-[#111]" },
      { label: "Payment flow", gradient: "from-[#1A1640] to-[#534AB7]" },
      { label: "Admin dashboard", gradient: "from-[#111] to-[#1A1640]" },
    ],
    accentGradient: "from-purple-brand/15 to-purple-deep/10",
  },
  {
    id: "capstone",
    tag: "Capstone Project",
    platform: "End-to-end Design",
    company: "Product Designer",
    title: "Capstone Project",
    summary:
      "A focused end-to-end design project demonstrating research, information architecture, visual design, and systematic thinking — from brief to final high-fidelity screens.",
    problem:
      "Identified through research and discovery, this project demonstrates applied problem-solving from ambiguity through to delivery, with clear documentation of every design decision made along the way.",
    contributions: [
      "End-to-end Design Ownership",
      "User Research & Synthesis",
      "Information Architecture",
      "Wireframing & Prototyping",
      "Final UI Design",
      "Design System Development",
    ],
    solutions: [
      "Research Synthesis Framework",
      "Core User Flows",
      "High-fidelity Screen Design",
      "Interactive Prototype",
      "Documented Design Decisions",
    ],
    outcome:
      "Demonstrated the full design process with a focus on decision-making transparency, user-centered thinking, and measurable outcomes. Key learning: clarity requires courage to remove, not add.",
    screens: [
      { label: "Research synthesis", gradient: "from-[#26215C] to-[#AFA9EC]/10" },
      { label: "Core flow", gradient: "from-[#1A1640] to-[#534AB7]" },
      { label: "Key screen A", gradient: "from-[#534AB7] to-[#26215C]" },
      { label: "Key screen B", gradient: "from-[#26215C] to-[#111]" },
      { label: "Final UI", gradient: "from-[#111] to-[#26215C]" },
    ],
    accentGradient: "from-purple-light/10 to-purple-deep/20",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Discover & Define",
    desc: "User interviews, competitive analysis, and stakeholder alignment to define the real problem — not the assumed one.",
  },
  {
    num: "02",
    title: "Structure & Architect",
    desc: "User flows, information architecture, and task mapping to make sure the skeleton is right before the skin goes on.",
  },
  {
    num: "03",
    title: "Design & Prototype",
    desc: "Low to high fidelity — fast iteration in Figma, testing assumptions before investing in polish.",
  },
  {
    num: "04",
    title: "Test & Validate",
    desc: "Usability testing, stakeholder review, and iteration until the design earns its confidence.",
  },
  {
    num: "05",
    title: "Deliver & Handoff",
    desc: "Production-ready Figma files, design systems, and developer handoffs that get built as designed.",
  },
];

export const tools = [
  {
    icon: "✦",
    name: "Figma",
    desc: "Design, prototyping, design systems, and developer handoff.",
  },
  {
    icon: "◈",
    name: "UX Research",
    desc: "Interviews, surveys, usability testing, and synthesis frameworks.",
  },
  {
    icon: "⬡",
    name: "Design Systems",
    desc: "Component libraries, tokens, and documentation for scalable design.",
  },
  {
    icon: "◎",
    name: "Product Thinking",
    desc: "Business alignment, metrics thinking, and outcome-driven design decisions.",
  },
];

export const skills = [
  "UX Research",
  "User Flows",
  "Wireframing",
  "UI Design",
  "Design Systems",
  "Information Architecture",
  "Dashboard Design",
  "Figma",
  "Product Strategy",
  "Prototyping",
];
