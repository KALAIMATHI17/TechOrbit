const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("adminToken");

let allEnquiries = [];

if (!token) {
    window.location.href = "admin.html";
}

// Logout
function logout() {
    localStorage.removeItem("adminToken");
    window.location.href = "admin.html";
}

// Display enquiries

function displayEnquiries(enquiries) {

    const list = document.getElementById("enquiryList");
    list.replaceChildren();

    if (enquiries.length === 0) {
        list.textContent = "No enquiries found.";
        return;
    }

    enquiries.forEach(enquiry => {

        const card = document.createElement("div");
        card.className = "card enquiry-card";

        const name = document.createElement("h3");
        name.textContent = enquiry.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + enquiry.email;

        const service = document.createElement("p");
        service.textContent =
            "Service: " + (enquiry.service || "Not specified");

        const message = document.createElement("p");
        message.textContent =
            "Message: " + (enquiry.message || "No message");

        const date = document.createElement("small");
        date.textContent = enquiry.createdAt
            ? new Date(enquiry.createdAt).toLocaleString()
            : "";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteEnquiry(enquiry._id);
        });

        card.append(name, email, service, message, date, deleteBtn);
        list.appendChild(card);
    });
}

async function deleteEnquiry(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `${API_URL}/admin/enquiries/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Delete failed");
            return;
        }

        alert("Enquiry deleted successfully!");

        await loadEnquiries();

    } catch (error) {
        console.error(error);
        alert("Unable to delete enquiry.");
    }
}

// Fetch enquiries
async function loadEnquiries() {

    const list = document.getElementById("enquiryList");

    try {

        const response = await fetch(`${API_URL}/admin/enquiries`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {
            logout();
            return;
        }

        if (!response.ok) {
            throw new Error("Failed to fetch enquiries");
        }

        const result = await response.json();

        allEnquiries = result.data || [];

        document.getElementById("totalEnquiries").textContent =
            result.total ?? allEnquiries.length;

        document.getElementById("newEnquiries").textContent =
            allEnquiries.length;

        displayEnquiries(allEnquiries);

    } catch (error) {

        list.textContent = "Unable to load enquiries.";

        console.error(error);
    }
}

// Search enquiries

 // Search and service filter
const searchInput = document.getElementById("searchEnquiry");
const serviceFilter = document.getElementById("serviceFilter");

function filterEnquiries() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedService = serviceFilter.value.toLowerCase();

    const filteredEnquiries = allEnquiries.filter(enquiry => {

        const matchesSearch =
            (enquiry.name || "").toLowerCase().includes(searchText) ||
            (enquiry.email || "").toLowerCase().includes(searchText);

        const matchesService =
            !selectedService ||
            (enquiry.service || "").toLowerCase() === selectedService;

        return matchesSearch && matchesService;
    });

    displayEnquiries(filteredEnquiries);
}

searchInput.addEventListener("input", filterEnquiries);
serviceFilter.addEventListener("change", filterEnquiries);


// Start dashboard
if (token) {
    loadEnquiries();
}
