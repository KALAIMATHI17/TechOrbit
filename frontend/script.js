// Later, set this to your backend, e.g. "http://localhost:5000/api". Empty = demo mode (no server needed).
const API_URL = "";

const services = [
  ["AI Chatbots","WhatsApp and website assistants that answer questions, capture leads and book appointments 24/7."],
  ["Voice AI","Tamil and English voice agents for reminders, delivery updates and customer enquiries."],
  ["Smart Automation","Lead management, invoices, ticketing and follow-ups that run without manual effort."],
  ["Document and Data Automation","Extract data from invoices, bills and forms with OCR and AI, then export to Excel."],
  ["Machine Learning","Models trained on your data for forecasting, classification and recommendations."],
  ["Predictive Analytics","Dashboards that show trends and flag problems before they happen."],
  ["Software Development","Custom web apps, CRMs and dashboards built around your workflow."],
  ["API Integration","Connect Zoho, Tally, Google Sheets, payments and WhatsApp into one flow."]
];
const industries = [
  ["Healthcare","Appointment booking bots, reminder calls and record automation for clinics."],
  ["Retail","Product catalogue tagging, order updates and customer support automation."],
  ["Finance and Business","Invoice extraction, automated reports and reconciliation support."],
  ["Manufacturing","Machine monitoring and predictive maintenance."],
  ["Agriculture","Sensor alerts and weather-based planning insight."]
];
const $ = id => document.getElementById(id);
const card = ([t, d]) => `<article class="card"><h3>${t}</h3><p>${d}</p></article>`;
$("serviceList").innerHTML = services.map(card).join("");
$("industryList").innerHTML = industries.map(card).join("");
services.forEach(([t]) => $("serviceSelect").add(new Option(t, t)));
$("year").textContent = new Date().getFullYear();

// Mobile menu
$("menuBtn").onclick = () => {
  const open = $("menu").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
$("menu").onclick = () => $("menu").classList.remove("open");

// Contact form
$("contactForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, msg = $("formMsg"), data = Object.fromEntries(new FormData(f));
  msg.className = "";
  if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) { msg.textContent = "Please enter your name and a valid email."; msg.className = "err"; return; }
  if (data.type !== "demo" && !data.message.trim()) { msg.textContent = "Please add a short message."; msg.className = "err"; return; }
  try {
    if (API_URL) {
      const r = await fetch(API_URL + "/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error((await r.json()).message);
    }
    msg.textContent = "Thanks! We will contact you shortly."; msg.className = "ok"; f.reset();
  } catch (x) { msg.textContent = x.message || "Something went wrong. Please try again."; msg.className = "err"; }
};

// Chat widget (demo replies; connect to /ai/chat later)
const replies = { chatbot: "We build WhatsApp and website chatbots that answer customers 24/7.", voice: "Our Voice AI handles Tamil and English calls for reminders and enquiries.",
  automat: "We automate leads, invoices, tickets and follow-ups.", price: "Pricing depends on scope. Send us an enquiry and we will quote you.", demo: "Use the Request a demo form at the bottom of the page." };
$("chatBtn").onclick = () => { const b = $("chatBox"); b.hidden = !b.hidden; $("chatBtn").textContent = b.hidden ? "Ask Techorbit" : "Close chat"; };
$("chatForm").onsubmit = async e => {
  e.preventDefault();
  const q = $("chatInput").value.trim(); if (!q) return;
  $("chatInput").value = "";
  const log = $("chatLog"), add = (t, c) => { const p = document.createElement("p"); p.className = c; p.textContent = t; log.append(p); log.scrollTop = log.scrollHeight; };
  add(q, "me");
  let a;
  if (API_URL) { try { a = (await (await fetch(API_URL + "/ai/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: q }) })).json()).reply; } catch {} }
  a = a || Object.entries(replies).find(([k]) => q.toLowerCase().includes(k))?.[1] || "Tell us what you want to automate and we will suggest a solution.";
  add(a, "bot");
};