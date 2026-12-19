import { DATA as D } from "./data.js";
const list = a => a.map(x => "• " + x).join("\n");
const intents = [
  { k:["skill","strong","strength","good at","expert","best at"], a:() =>
    "Strongest areas, straight from the CV:\n" + Object.entries(D.strengths).map(([k,v]) => `${k}: ${v.join(", ")}`).join("\n") },
  { k:["project","built","completed","work on","portfolio","case"], a:() =>
    "Two selected projects:\n" + D.projects.map(p => `• ${p.title} (${p.employer}, client: ${p.client}) – ${p.context}`).join("\n") + "\nAsk about GSLTS or the healthcare system for detail." },
  { k:["why","hire","fit","value","stand out","differentiat"], a:() =>
    `${D.summary}\nWhy that matters:\n• Traced a global labour-time system feeding 3 downstream applications across 4 regions, with change impact assessed per consumer.\n• Combines requirements work (BRD/FRD, user stories, traceability) with hands-on SQL and REST API checks.\n• Delivered across two domains and Agile/Scrum teams, with UAT, defect tracking and stakeholder engagement.\n• Reported outcomes include approximately 30% faster processing and 15% faster downstream data retrieval (as stated in the CV).` },
  { k:["gslts","ford","labour","labor","automotive","warranty"], a:() => { const p=D.projects[0]; return `${p.title} – delivered at ${p.employer} for client ${p.client}\n${p.context}\n${list(p.highlights)}`; } },
  { k:["health","cardinal","patient","billing","brd","frd"], a:() => { const p=D.projects[1]; return `${p.title} – delivered at ${p.employer} for client ${p.client}\n${p.context}\n${list(p.highlights)}`; } },
  { k:["result","impact","outcome","metric","improv","percent","%","number"], a:() =>
    "Outcomes listed on the CV (all approximate or targeted, as written there):\n" + list(D.projects[0].outcomes) },
  { k:["experience","company","companies","employer","career","deloitte","accenture","years"], a:() =>
    D.summary + "\n" + D.experience.map(e => `${e.company} (${e.period})\n${list(e.points)}`).join("\n") },
  { k:["tool","tech","software","stack","sql","jira","api"], a:() => "Tools: " + D.tools.join(", ") + "." },
  { k:["educat","degree","college","certif","study","qualif"], a:() =>
    D.education.map(e => `${e.what}, ${e.where}, ${e.year}`).join("\n") + "\nCertification: " + D.certifications.join(", ") },
  { k:["contact","email","phone","reach","location","where","connect","resume","cv"], a:() =>
    `Email: ${D.email}\nPhone: ${D.phone}\nBased in ${D.location}.\nResume: ${D.resume}` },
  { k:["agile","scrum","stakeholder","uat","test"], a:() =>
    "Works in Agile/Scrum teams across the SDLC. Supports UAT, prepares test scenarios, tracks defects and retests fixes, and manages stakeholder engagement and communication." }
];
export function answer(q) {
  const t = q.toLowerCase();
  let best = null, score = 0;
  for (const i of intents) { const s = i.k.filter(w => t.includes(w)).length; if (s > score) { score = s; best = i; } }
  return best ? best.a() :
    "I only answer from Sadiq's CV, so I can't answer that one. Try: his strongest skills, projects, results, tools, experience, education or how to contact him.";
}
