const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("adminToken");

let allEnquiries = [];

if (!token) {
  window.location.href = "admin.html";
}

function logout() {
  localStorage.removeItem("adminToken");
  window.location.href = "admin.html";
}

function displayEnquiries(enquiries) {
  const list = document.getElementById("enquiryList");
  list.replaceChildren();
  document.getElementById("newEnquiries").textContent = enquiries.length;

  if (enquiries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No enquiries match your current filter.";
    list.appendChild(empty);
    return;
  }

  enquiries.forEach((enquiry) => {
    const card = document.createElement("article");
    card.className = "enquiry-card";

    const head = document.createElement("div");
    head.className = "enq-head";

    const name = document.createElement("h3");
    name.textContent = enquiry.name || "Unnamed";

    const typeBadge = document.createElement("span");
    typeBadge.className = "chip type";
    typeBadge.textContent = `${(enquiry.requestType || "demo").toUpperCase()} · ${enquiry.source || "website"}`;

    head.append(name, typeBadge);

    const meta = document.createElement("div");
    meta.className = "enq-meta";
    const metaParts = [
      `Email: ${enquiry.email || "—"}`,
      enquiry.company ? `Company: ${enquiry.company}` : null,
      enquiry.phone ? `Phone: ${enquiry.phone}` : null,
      enquiry.demoFormat ? `Format: ${enquiry.demoFormat}` : null
    ].filter(Boolean);
    metaParts.forEach((txt) => {
      const span = document.createElement("span");
      span.textContent = txt;
      meta.appendChild(span);
    });

    const chipRow = document.createElement("div");
    chipRow.className = "chip-row";
    const svcList = Array.isArray(enquiry.services) && enquiry.services.length > 0
      ? enquiry.services
      : (enquiry.service ? enquiry.service.split(",").map((s) => s.trim()).filter(Boolean) : ["Not specified"]);
    svcList.forEach((s) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = s;
      chipRow.appendChild(chip);
    });

    card.append(head, meta, chipRow);

    if (enquiry.message || enquiry.customRequirement) {
      const body = document.createElement("div");
      body.className = "enq-body";
      const lines = [];
      if (enquiry.customRequirement) lines.push(`Custom requirement: ${enquiry.customRequirement}`);
      if (enquiry.message) lines.push(enquiry.message);
      body.textContent = lines.join("\n");
      card.appendChild(body);
    }

    if (enquiry.serviceDetails && typeof enquiry.serviceDetails === "object") {
      const entries = Object.entries(enquiry.serviceDetails).filter(([, v]) => v);
      if (entries.length > 0) {
        const extra = document.createElement("div");
        extra.className = "enq-meta";
        entries.forEach(([k, v]) => {
          const sp = document.createElement("span");
          sp.textContent = `${k}: ${v}`;
          extra.appendChild(sp);
        });
        card.appendChild(extra);
      }
    }

    const foot = document.createElement("div");
    foot.className = "enq-foot";

    const date = document.createElement("small");
    date.textContent = enquiry.createdAt
      ? `Received: ${new Date(enquiry.createdAt).toLocaleString()} · ID: ${String(enquiry._id || "").slice(-6).toUpperCase()}`
      : "";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete Enquiry";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteEnquiry(enquiry._id));

    foot.append(date, deleteBtn);
    card.appendChild(foot);
    list.appendChild(card);
  });
}

async function deleteEnquiry(id) {
  if (!confirm("Are you sure you want to delete this enquiry?")) return;
  try {
    const response = await fetch(`${API_URL}/admin/enquiries/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const result = await response.json();
    if (!response.ok) {
      alert(result.message || "Delete failed");
      return;
    }
    await loadEnquiries();
  } catch (error) {
    console.error(error);
    alert("Unable to delete enquiry.");
  }
}

async function loadEnquiries() {
  const list = document.getElementById("enquiryList");
  try {
    const response = await fetch(`${API_URL}/admin/enquiries`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.status === 401 || response.status === 403) {
      logout();
      return;
    }
    if (!response.ok) throw new Error("Failed to fetch enquiries");
    const result = await response.json();
    allEnquiries = result.data || [];
    document.getElementById("totalEnquiries").textContent = result.total ?? allEnquiries.length;
    filterEnquiries();
  } catch (error) {
    list.innerHTML = `<div class="card"><p>Unable to load enquiries. Make sure the TechOrbit backend is running on port 5000.</p></div>`;
    console.error(error);
  }
}

const searchInput = document.getElementById("searchEnquiry");
const serviceFilter = document.getElementById("serviceFilter");
const refreshBtn = document.getElementById("refreshBtn");

function filterEnquiries() {
  const q = searchInput.value.toLowerCase().trim();
  const selected = serviceFilter.value.toLowerCase();

  const filtered = allEnquiries.filter((e) => {
    const haystack = [e.name, e.email, e.company, e.message, e.customRequirement]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesSearch = !q || haystack.includes(q);

    const svcJoined = [
      e.service || "",
      ...(Array.isArray(e.services) ? e.services : [])
    ]
      .join(" ")
      .toLowerCase();
    const matchesService = !selected || svcJoined.includes(selected);

    return matchesSearch && matchesService;
  });

  displayEnquiries(filtered);
}

searchInput.addEventListener("input", filterEnquiries);
serviceFilter.addEventListener("change", filterEnquiries);
refreshBtn?.addEventListener("click", loadEnquiries);

if (token) {
  loadEnquiries();
}
