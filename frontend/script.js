const API_URL = "http://localhost:5000";
const AI_API_URL = "https://techorbit-tgig.onrender.com";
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
const menu = $("menu"), menuBtn = $("menuBtn");
const closeMenu = () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
};
menuBtn.onclick = () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
};
menu.onclick = closeMenu;
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    closeMenu();
    menuBtn.focus();
  }
});

// Contact form
$("contactForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, msg = $("formMsg"), data = Object.fromEntries(new FormData(f));
  msg.className = "";
  if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) { msg.textContent = "Please enter your name and a valid email."; msg.className = "err"; return; }
  if (data.type !== "demo" && !data.message.trim()) { msg.textContent = "Please add a short message."; msg.className = "err"; return; }
  try {
    if (API_URL) {
      const r = await fetch(API_URL + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
    name: data.name,
    email: data.email,
    service: data.type,
    message: data.message
}) });
      if (!r.ok) throw new Error((await r.json()).message);
    }
    msg.textContent = "Thanks! We will contact you shortly."; msg.className = "ok"; f.reset();
  } catch (x) { msg.textContent = x.message || "Something went wrong. Please try again."; msg.className = "err"; }
};

// Chat widget (demo replies; connect to /ai/chat later)
// AI Chat Widget
$("chatBtn").onclick = () => {
    const b = $("chatBox");
    b.hidden = !b.hidden;
    $("chatBtn").textContent = b.hidden
        ? "Ask Techorbit"
        : "Close chat";
};

$("chatForm").onsubmit = async e => {
    e.preventDefault();

    const input = $("chatInput");
    const q = input.value.trim();

    if (!q) return;

    input.value = "";

    const log = $("chatLog");

    const add = (text, className) => {
        const p = document.createElement("p");
        p.className = className;
        p.textContent = text;
        log.append(p);
        log.scrollTop = log.scrollHeight;
    };

    add(q, "me");
    add("Thinking...", "bot");

    const loadingMessage = log.lastElementChild;

    try {
        const response = await fetch(AI_API_URL + "/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: q
            })
        });

        if (!response.ok) {
            throw new Error("AI service error");
        }

        const data = await response.json();

        loadingMessage.textContent = data.reply;

    } catch (error) {
        loadingMessage.textContent =
            "Sorry! Our AI assistant is temporarily unavailable.";
        console.error(error);
    }
};