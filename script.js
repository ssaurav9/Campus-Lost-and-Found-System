/* ================= STORAGE KEYS & DEFAULT DATA ================= */
const KEYS = {
  USERS: "lpu_lf_users_final",
  ITEMS: "lpu_lf_items_final",
  ITEMS: "lpu_lf_items_v2",
  MESSAGES: "lpu_lf_messages_final",
  THEME: "lpu_lf_theme_final",
  SESSION: "lpu_lf_session_final"
};

const defaultUsers = [
  { id: "admin", name: "Campus Admin", role: "Admin", password: "admin" },
  { id: "12619209", name: "Saurav Kumar", role: "Student", password: "Saurav00" },
  { id: "12612345", name: "Rahul Verma", role: "Student", password: "123456" }
];

const defaultItems = [
  {
    id: "LF-101",
    name: "Casio Scientific Calculator",
    category: "Electronics",
    status: "Found",
    location: "Block 34, Room 204",
    date: "2026-11-24",
    reporterId: "12619209",
    reportedBy: "Saurav Kumar (12619209)",
    desc: "Black FX-991EX found on the second row desk.",
    privateDetails: "Has a small Batman sticker and initials 'R.V.' scratched on the back cover.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null,
    image: ""
  },
  {
    id: "LF-102",
    name: "LPU Student ID Card",
    category: "ID Card",
    status: "Lost",
    location: "Central Library Gate",
    date: "2026-11-25",
    reporterId: "12612345",
    reportedBy: "Rahul Verma (12612345)",
    desc: "Lost my ID card with blue lanyard near the scanner.",
    privateDetails: "Reg No. ends in 5678, holder has a small crack on the top right.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null,
    image: ""
  }
  {
    id: "LF-103",
    name: "boAt Airdopes 141",
    category: "Electronics",
    status: "Found",
    location: "Uni Mall Food Court",
    date: "2026-11-26",
    reporterId: "12619209",
    reportedBy: "Saurav Kumar (12619209)",
    desc: "Black charging case found near the Domino's seating area.",
    privateDetails: "Only the right earbud is inside; charging port has slight scratches.",
    pendingClaim: {
      by: "Rahul Verma (12605678)",
      id: "12605678",
      proof: "Black case with only the right earbud inside, lost during lunch."
    },
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-104",
    name: "Wildcraft Laptop Backpack",
    category: "Accessories",
    status: "Lost",
    location: "Block 38, Ground Floor",
    date: "2026-11-27",
    reporterId: "12612345",
    reportedBy: "Rahul Verma (12612345)",
    desc: "Dark grey backpack with a black water bottle in the side pocket.",
    privateDetails: "Contains a Python lab manual and a red USB Type-C cable in the front zip.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-105",
    name: "Python Programming Textbook",
    category: "Books",
    status: "Found",
    location: "Block 32, Lecture Hall 108",
    date: "2026-11-28",
    reporterId: "admin",
    reportedBy: "Campus Admin (admin)",
    desc: "Paperback Python textbook left behind after the afternoon lecture.",
    privateDetails: "First page has 'Unit III notes' written in blue pen and a sticky note on page 42.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-106",
    name: "HP 65W Laptop Charger",
    category: "Electronics",
    status: "Lost",
    location: "Block 29, Computer Lab 3",
    date: "2026-11-29",
    reporterId: "12619209",
    reportedBy: "Saurav Kumar (12619209)",
    desc: "Black HP blue-pin adapter left plugged in near row 4.",
    privateDetails: "Has white insulation tape wrapped near the adapter brick.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-107",
    name: "Brown Leather Wallet",
    category: "Accessories",
    status: "Found",
    location: "BH-4 Hostel Entrance",
    date: "2026-11-30",
    reporterId: "admin",
    reportedBy: "Campus Admin (admin)",
    desc: "Bi-fold brown wallet turned in at the hostel security desk.",
    privateDetails: "Contains a metro card, 2 passport photos, and a hostel mess slip.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-108",
    name: "Hostel Room Keychain",
    category: "Accessories",
    status: "Lost",
    location: "LPU Sports Complex",
    date: "2026-12-01",
    reporterId: "12612345",
    reportedBy: "Rahul Verma (12612345)",
    desc: "Two silver keys on a black metal ring dropped near the badminton court.",
    privateDetails: "Attached to a small blue rubber tag with room number 412 written in marker.",
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null
  },
  {
    id: "LF-109",
    name: "Engineering Drawing Sheet Tube",
    category: "Books",
    status: "Claimed",
    location: "Block 34, Corridor",
    date: "2026-11-22",
    reporterId: "12619209",
    reportedBy: "Saurav Kumar (12619209)",
    desc: "Black expandable plastic tube with shoulder strap.",
    privateDetails: "Contains 3 A2 sheets and a Camlin roller scale inside.",
    pendingClaim: null,
    claimedBy: "Rahul Verma (12612345)",
    claimedById: "12612345",
    claimedDate: "11/23/2026",
    dispute: null
  },
  {
    id: "LF-110",
    name: "Library Membership & Bus Pass",
    category: "ID Card",
    status: "Claimed",
    location: "Main Gate Security Booth",
    date: "2026-11-23",
    reporterId: "admin",
    reportedBy: "Campus Admin (admin)",
    desc: "Transparent card pouch containing bus pass and library slip.",
    privateDetails: "Bus route Phagwara–Jalandhar, valid till December 2026.",
    pendingClaim: null,
    claimedBy: "Saurav Kumar (12619209)",
    claimedById: "12619209",
    claimedDate: "11/24/2026",
    dispute: null
  }
];

let users = JSON.parse(localStorage.getItem(KEYS.USERS)) || defaultUsers;
let items = JSON.parse(localStorage.getItem(KEYS.ITEMS)) || defaultItems;
let messages = JSON.parse(localStorage.getItem(KEYS.MESSAGES)) || [
  {
    sender: "Campus Admin (Admin)",
    text: "Welcome! Mention the Item ID when messaging. Security notices also appear here.",
    time: "10:00 AM",
    isWarning: false
  }
];

let currentUser = JSON.parse(sessionStorage.getItem(KEYS.SESSION)) || null;
let uploadedImageData = "";
let activeModalIndex = null;
let activeModalMode = "claim";

function saveData() {
  try {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(KEYS.ITEMS, JSON.stringify(items));
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
  } catch (err) {
    alert("Storage limit reached. Try using a smaller image.");
  }
}

/* ================= SLIDE / VIEW SWITCHING ================= */
const allViews = document.querySelectorAll(".view-slide");
const navButtons = document.querySelectorAll(".nav-pill[data-view]");
const headerTitle = document.getElementById("headerTitle");

function showView(viewId, titleText) {
  allViews.forEach(slide => slide.classList.add("hidden"));
  const target = document.getElementById(viewId);
  if (target) target.classList.remove("hidden");

  if (titleText) headerTitle.textContent = titleText;

  navButtons.forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewId);
  });

  window.scrollTo(0, 0);
}

function goToBrowse() {
  showView("view-home", "Home");
  document.getElementById("browse-section").scrollIntoView({ behavior: "smooth" });
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    showView(btn.getAttribute("data-view"), btn.textContent);
  });
});

function openReportSlide(type) {
  const radio = document.querySelector(`input[name="reportType"][value="${type}"]`);
  if (radio) radio.checked = true;
  updateReportSlideUI(type);
  showView("view-report", type === "Lost" ? "Report Lost Item" : "Report Found Item");
  document.getElementById("itemName").focus();
}

function updateReportSlideUI(type) {
  const heading = document.getElementById("reportFormHeading");
  const badge = document.getElementById("reportTypeBadge");
  heading.textContent = type === "Lost" ? "Report a Lost Item" : "Report a Found Item";
  badge.textContent = type === "Lost" ? "Lost Report" : "Found Report";
  badge.setAttribute("data-status", type);
}

document.querySelectorAll('input[name="reportType"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    updateReportSlideUI(e.target.value);
    headerTitle.textContent = e.target.value === "Lost" ? "Report Lost Item" : "Report Found Item";
  });
});

/* ================= AUTHENTICATION (LOGIN FIRST) ================= */
const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");

tabLogin.addEventListener("click", () => {
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
});

tabRegister.addEventListener("click", () => {
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
});

function startSession(user) {
  currentUser = { id: user.id, name: user.name, role: user.role };
  sessionStorage.setItem(KEYS.SESSION, JSON.stringify(currentUser));
  showApp();
}

function showApp() {
  if (!currentUser) {
    loginScreen.classList.remove("hidden");
    appScreen.classList.add("hidden");
    return;
  }
  loginScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");

  document.getElementById("userGreeting").textContent = `${currentUser.name} (${currentUser.role})`;
  document.getElementById("heroRoleBadge").textContent = `${currentUser.role} Dashboard`;
  document.getElementById("heroWelcomeTitle").textContent = `Welcome back, ${currentUser.name}!`;

  renderDashboard();
  renderMessages();
  showView("view-home", "Home");
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("loginId").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const errorEl = document.getElementById("loginError");
  errorEl.textContent = "";

  const found = users.find(u => u.id.toLowerCase() === id.toLowerCase() && u.password === pass);
  if (!found) {
    errorEl.textContent = "Invalid ID or password.";
    return;
  }
  loginForm.reset();
  startSession(found);
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const id = document.getElementById("regId").value.trim();
  const role = document.getElementById("regRole").value;
  const password = document.getElementById("regPass").value.trim();
  const confirmPassword = document.getElementById("regConfirmPass").value.trim();
  const errorEl = document.getElementById("regError");
  errorEl.textContent = "";

  const regNoPattern = /^\d{8}$/;
  
  if (name.length < 2) {
    errorEl.textContent = "Please enter your full name.";
    return;
  }
  if (!/^\d{8}$/.test(id)) {
    errorEl.textContent = "Registration number must be exactly 8 digits.";
    return;
  }
  if (password.length < 4) {
    errorEl.textContent = "Password must be at least 4 characters.";
    return;
  }
  if (password !== confirmPassword) {
    errorEl.textContent = "Passwords do not match.";
    return;
  }
  if (users.some(u => u.id === id)) {
    errorEl.textContent = "This Registration No. is already registered.";
    return;
  }

  const newUser = { id, name, role, password };
  users.push(newUser);
  saveData();
  registerForm.reset();
  startSession(newUser);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  currentUser = null;
  sessionStorage.removeItem(KEYS.SESSION);
  showApp();
});

/* ================= BROWSE ITEMS, VERIFICATION & DISPUTES ================= */
const itemsGrid = document.getElementById("itemsGrid");
const recordsTableBody = document.getElementById("recordsTableBody");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterCategory = document.getElementById("filterCategory");

function renderDashboard() {
  const isAdmin = currentUser && currentUser.role === "Admin";
  const query = searchInput.value.trim().toLowerCase();
  const statusVal = filterStatus.value;
  const catVal = filterCategory.value;

  document.getElementById("statTotal").textContent = items.length;
  document.getElementById("statLost").textContent = items.filter(i => i.status === "Lost").length;
  document.getElementById("statFound").textContent = items.filter(i => i.status === "Found").length;
  document.getElementById("statClaimed").textContent = items.filter(i => i.status === "Claimed").length;

  const filtered = items.filter(item => {
    const matchesQuery =
      item.name.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    const matchesStatus = statusVal === "All" || item.status === statusVal;
    const matchesCat = catVal === "All" || item.category === catVal;
    return matchesQuery && matchesStatus && matchesCat;
  });

  // Render Cards
  itemsGrid.innerHTML = "";
  if (filtered.length === 0) {
    itemsGrid.innerHTML = "<p class='muted-text'>No matching items found.</p>";
  } else {
    filtered.forEach(item => {
      const idx = items.indexOf(item);
      const isReporter = currentUser && item.reporterId === currentUser.id;
      const canVerify = isAdmin || isReporter;

      const card = document.createElement("article");
      card.className = "item-card";

      // 1. Private Details (Hidden from public; only Admin & Reporter can see)
      let privateHtml = "";
      if (item.privateDetails) {
        privateHtml = canVerify
          ? `<div class="private-box"><strong>🔒 Private Details (Admin/Reporter only):</strong><br>${item.privateDetails}</div>`
          : `<p class="item-meta">🔒 <em>Private verification details hidden from public.</em></p>`;
      }

      // 2. Pending Claim Request Box (Visible to Admin & Reporter)
      let claimHtml = "";
      if (item.pendingClaim && item.status !== "Claimed") {
        if (canVerify) {
          claimHtml = `
            <div class="claim-review-box">
              <strong>Pending Claim by ${item.pendingClaim.by}:</strong><br>
              <em>Proof:</em> "${item.pendingClaim.proof}"
              <div class="card-actions">
                <button type="button" class="btn-success" onclick="approveClaim(${idx})">Approve</button>
                <button type="button" class="btn-danger btn-small" onclick="rejectClaim(${idx})">Reject</button>
                <button type="button" class="btn-small" onclick="dmUser('${item.id}', '${item.pendingClaim.by}')">DM</button>
              </div>
            </div>
          `;
        } else {
          claimHtml = `<p class="item-meta">⏳ Claim verification pending review.</p>`;
        }
      }

      // 3. Claim History + Dispute Box (After item is Claimed)
      let historyHtml = "";
      if (item.status === "Claimed") {
        historyHtml = `<div class="claim-review-box"><strong>✅ Claimed by:</strong> ${item.claimedBy} (${item.claimedDate})</div>`;
        if (item.dispute) {
          if (canVerify) {
            historyHtml += `
              <div class="dispute-box">
                <strong>⚠️ Ownership Dispute by ${item.dispute.by}:</strong><br>
                <em>Proof:</em> "${item.dispute.proof}"
                <div class="card-actions">
                  <button type="button" class="btn-danger btn-small" onclick="finalizeDispute(${idx})">Confirm Real Owner &amp; Warn Fake</button>
                  <button type="button" class="btn-small" onclick="rejectDispute(${idx})">Reject Dispute</button>
                </div>
              </div>
            `;
          } else {
            historyHtml += `<p class="item-meta">⚠️ Ownership dispute under review by Admin/Reporter.</p>`;
          }
        }
      }

      // 4. Bottom Action Buttons
      let actionButtons = "";
      if (item.status !== "Claimed" && !item.pendingClaim && !isReporter) {
        actionButtons += `<button type="button" class="btn-primary btn-small" onclick="openClaimModal(${idx}, 'claim')">Claim Item</button>`;
      }
      if (item.status === "Claimed" && !item.dispute && item.claimedById !== currentUser.id && !isAdmin) {
        actionButtons += `<button type="button" class="btn-outline btn-small" onclick="openClaimModal(${idx}, 'dispute')">Dispute / This is Mine</button>`;
      }
      actionButtons += `<button type="button" class="btn-small" onclick="dmUser('${item.id}', '${item.reportedBy}')">DM</button>`;
      if (isAdmin) {
        actionButtons += `<button type="button" class="btn-danger btn-small" onclick="deleteItem(${idx})">Delete</button>`;
      }

      card.innerHTML = `
        <span class="status-pill" data-status="${item.status}">${item.status}</span>
        ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}
        <h3>${item.name}</h3>
        <p class="item-meta"><strong>ID:</strong> ${item.id} | <strong>Category:</strong> ${item.category}</p>
        <p class="item-meta"><strong>Location:</strong> ${item.location}</p>
        <p class="item-meta"><strong>Date:</strong> ${item.date} | <strong>By:</strong> ${item.reportedBy}</p>
        <p>${item.desc || "No public description provided."}</p>
        ${privateHtml}
        ${claimHtml}
        ${historyHtml}
        <div class="card-actions">${actionButtons}</div>
      `;
      itemsGrid.appendChild(card);
    });
  }

  // Render Records & History Table
  recordsTableBody.innerHTML = "";
  items.forEach((item, index) => {
    const tr = document.createElement("tr");
    let historyText = "—";
    if (item.status === "Claimed") {
      historyText = `Claimed by ${item.claimedBy} (${item.claimedDate})`;
      if (item.dispute) historyText += ` | ⚠️ Disputed by ${item.dispute.by}`;
    } else if (item.pendingClaim) {
      historyText = `Pending: ${item.pendingClaim.by}`;
    }

    const adminDelete = isAdmin
      ? `<button type="button" class="btn-danger btn-small" onclick="deleteItem(${index})">Delete</button>`
      : "—";

    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.location}</td>
      <td>${item.reportedBy}</td>
      <td><span class="status-pill" data-status="${item.status}">${item.status}</span></td>
      <td>${historyText}</td>
      <td>${adminDelete}</td>
    `;
    recordsTableBody.appendChild(tr);
  });
}

/* ================= CLAIM & DISPUTE MODAL LOGIC ================= */
const claimModal = document.getElementById("claimModal");
const claimProofInput = document.getElementById("claimProofInput");
const claimError = document.getElementById("claimError");

function openClaimModal(index, mode) {
  activeModalIndex = index;
  activeModalMode = mode;
  claimError.textContent = "";
  claimProofInput.value = "";

  document.getElementById("modalTitle").textContent =
    mode === "claim" ? "Verify Ownership to Claim" : "Dispute Claim — Prove It's Yours";
  document.getElementById("modalSubtitle").textContent =
    mode === "claim"
      ? "Enter specific details (marks, serial number, contents) so the Admin or Reporter can verify your claim."
      : "Explain why this item belongs to you. If verified, the previous claimant will receive a Security Office warning.";

  claimModal.classList.remove("hidden");
  claimProofInput.focus();
}

document.getElementById("closeModalBtn").addEventListener("click", () => {
  claimModal.classList.add("hidden");
});

document.getElementById("claimForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const proof = claimProofInput.value.trim();
  if (proof.length < 5) {
    claimError.textContent = "Please provide at least 5 characters of verification proof.";
    return;
  }

  const item = items[activeModalIndex];
  const claimantInfo = {
    by: `${currentUser.name} (${currentUser.id})`,
    id: currentUser.id,
    proof
  };

  if (activeModalMode === "claim") {
    item.pendingClaim = claimantInfo;
  } else {
    item.dispute = claimantInfo;
  }

  saveData();
  renderDashboard();
  claimModal.classList.add("hidden");
});

function approveClaim(index) {
  const item = items[index];
  if (!item.pendingClaim) return;
  item.status = "Claimed";
  item.claimedBy = item.pendingClaim.by;
  item.claimedById = item.pendingClaim.id;
  item.claimedDate = new Date().toLocaleDateString();
  item.pendingClaim = null;
  saveData();
  renderDashboard();
}

function rejectClaim(index) {
  const item = items[index];
  const rejectedUser = item.pendingClaim ? item.pendingClaim.by : "User";
  item.pendingClaim = null;

  messages.push({
    sender: `${currentUser.name} (${currentUser.role})`,
    text: `Claim request by ${rejectedUser} for ${item.id} (${item.name}) was rejected due to unmatched details.`,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isWarning: false
  });

  saveData();
  renderDashboard();
  renderMessages();
}

function finalizeDispute(index) {
  const item = items[index];
  if (!item.dispute) return;

  const fakeClaimant = item.claimedBy;
  const realOwner = item.dispute.by;

  item.claimedBy = realOwner;
  item.claimedById = item.dispute.id;
  item.claimedDate = new Date().toLocaleDateString() + " (Dispute Resolved)";
  item.dispute = null;

  messages.push({
    sender: "⚠️ SECURITY OFFICE NOTICE",
    text: `ATTENTION ${fakeClaimant}: Ownership of ${item.id} (${item.name}) has been disputed and verified for ${realOwner}. You must return this item or show valid proof of ownership at the Block 30 Security Office immediately.`,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isWarning: true
  });

  saveData();
  renderDashboard();
  renderMessages();
  alert(`Dispute finalized for ${realOwner}. A Security Office warning has been sent to ${fakeClaimant} in Messages.`);
}

function rejectDispute(index) {
  items[index].dispute = null;
  saveData();
  renderDashboard();
}

function deleteItem(index) {
  if (!currentUser || currentUser.role !== "Admin") return;
  items.splice(index, 1);
  saveData();
  renderDashboard();
}

function dmUser(itemId, targetName) {
  showView("view-messages", "Messages");
  const input = document.getElementById("chatInput");
  input.value = `@${targetName} regarding ${itemId}: `;
  input.focus();
}

/* ================= REPORT ITEM FORM & IMAGE UPLOAD ================= */
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    uploadedImageData = event.target.result;
    imagePreview.src = uploadedImageData;
    imagePreview.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

document.getElementById("reportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const formError = document.getElementById("formError");
  formError.textContent = "";

  const name = document.getElementById("itemName").value.trim();
  const category = document.getElementById("itemCategory").value;
  const status = document.querySelector('input[name="reportType"]:checked').value;
  const date = document.getElementById("itemDate").value;
  const location = document.getElementById("itemLocation").value.trim();
  const desc = document.getElementById("itemDesc").value.trim();
  const privateDetails = document.getElementById("itemPrivate").value.trim();

  if (name.length < 3 || !date || !location) {
    formError.textContent = "Please fill in Item Name (min 3 chars), Date, and Location.";
    return;
  }

  items.unshift({
    id: "LF-" + Math.floor(100 + Math.random() * 900),
    name,
    category,
    status,
    location,
    date,
    reporterId: currentUser.id,
    reportedBy: `${currentUser.name} (${currentUser.id})`,
    desc,
    privateDetails,
    pendingClaim: null,
    claimedBy: "",
    claimedById: "",
    claimedDate: "",
    dispute: null,
    image: uploadedImageData
  });

  saveData();
  renderDashboard();

  e.target.reset();
  document.getElementById("itemDate").valueAsDate = new Date();
  uploadedImageData = "";
  imagePreview.classList.add("hidden");

  goToBrowse();
});

/* ================= DIRECT MESSAGES ================= */
const chatBox = document.getElementById("chatBox");

function renderMessages() {
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement("div");
    div.className = msg.isWarning ? "chat-msg warning-msg" : "chat-msg";
    div.innerHTML = `<strong>${msg.sender}</strong> <small>(${msg.time})</small><br>${msg.text}`;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;

  messages.push({
    sender: `${currentUser.name} (${currentUser.role})`,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isWarning: false
  });

  saveData();
  renderMessages();
  input.value = "";
});

/* ================= DARK MODE & INIT ================= */
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem(KEYS.THEME, theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

searchInput.addEventListener("input", renderDashboard);
filterStatus.addEventListener("change", renderDashboard);
filterCategory.addEventListener("change", renderDashboard);

document.getElementById("currentYear").textContent = new Date().getFullYear();
document.getElementById("itemDate").valueAsDate = new Date();
applyTheme(localStorage.getItem(KEYS.THEME) || "light");
showApp();
