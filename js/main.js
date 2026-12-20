const cardsContainer = document.getElementById("cards-container");
const issueCount = document.getElementById("issue-count");

// all issues from the API will be stored here
let allIssues = [];

// ===== Loading spinner =====
function showLoading() {
    cardsContainer.innerHTML = `
        <div class="loading">
            <span class="spinner"></span>
        </div>
    `;
}

// ===== Load all issues =====
const loadAllIssues = async () => {
    showLoading();
    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
    const res = await fetch(url);
    const data = await res.json();
    allIssues = data.data;
    displayIssues(allIssues);
};

// ===== Make label badges =====
function getLabelsHTML(labels) {
    let html = "";
    labels.forEach(label => {
        let className = "label-default";
        let icon = "ph-tag";

        if (label === "bug") {
            className = "label-bug";
            icon = "ph-bug-droid";
        } else if (label === "help wanted") {
            className = "label-help";
            icon = "ph-lifebuoy";
        } else if (label === "enhancement") {
            className = "label-enhancement";
            icon = "ph-sparkle";
        } else if (label === "good first issue") {
            className = "label-good";
            icon = "ph-star";
        } else if (label === "documentation") {
            className = "label-docs";
            icon = "ph-file-text";
        }

        html += `<span class="label ${className}"><i class="ph ${icon}"></i>${label}</span>`;
    });
    return html;
}

// ===== Format date like 1/15/2024 =====
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US");
}

// ===== Display issue cards =====
function displayIssues(issues) {
    cardsContainer.innerHTML = "";
    issueCount.innerText = issues.length;

    if (issues.length === 0) {
        cardsContainer.innerHTML = `<p class="no-issue">No issues found.</p>`;
        return;
    }

    issues.forEach(issue => {
        const statusIcon = issue.status === "open" ? "assets/Open-Status.png" : "assets/Closed-Status.png";

        const card = document.createElement("div");
        card.className = `card-border ${issue.status}`;
        card.addEventListener("click", function () {
            loadIssueDetails(issue.id);
        });
        card.innerHTML = `
            <div class="card">
                <div class="card-top">
                    <div class="card-status-row">
                        <img src="${statusIcon}" alt="${issue.status}">
                        <span class="priority priority-${issue.priority}">${issue.priority}</span>
                    </div>
                    <div class="card-texts">
                        <h4 class="card-title">${issue.title}</h4>
                        <p class="card-description">${issue.description}</p>
                    </div>
                    <div class="labels">
                        ${getLabelsHTML(issue.labels)}
                    </div>
                </div>
                <div class="card-bottom">
                    <p>#${issue.id} by ${issue.author}</p>
                    <p>${formatDate(issue.createdAt)}</p>
                </div>
            </div>
        `;
        cardsContainer.appendChild(card);
    });
}

// ===== Issue details modal =====
const issueModal = document.getElementById("issue-modal");
const modalContent = document.getElementById("modal-content");

const loadIssueDetails = async (id) => {
    modalContent.innerHTML = `
        <div class="loading">
            <span class="spinner"></span>
        </div>
    `;
    issueModal.showModal();

    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`;
    const res = await fetch(url);
    const data = await res.json();
    displayIssueDetails(data.data);
};

function displayIssueDetails(issue) {
    const date = new Date(issue.createdAt).toLocaleDateString("en-GB");
    const statusText = issue.status === "open" ? "Opened" : "Closed";
    const assignee = issue.assignee ? issue.assignee : "Unassigned";

    modalContent.innerHTML = `
        <div class="modal-head">
            <h2 class="modal-title">${issue.title}</h2>
            <div class="modal-info">
                <span class="status-badge ${issue.status}">${statusText}</span>
                <span class="small-dot"></span>
                <span>${statusText} by ${issue.author}</span>
                <span class="small-dot"></span>
                <span>${date}</span>
            </div>
        </div>

        <div class="labels">
            ${getLabelsHTML(issue.labels)}
        </div>

        <p class="modal-description">${issue.description}</p>

        <div class="modal-details">
            <div>
                <p class="details-title">Assignee:</p>
                <p class="details-value">${assignee}</p>
            </div>
            <div>
                <p class="details-title">Priority:</p>
                <span class="priority priority-${issue.priority}">${issue.priority}</span>
            </div>
        </div>

        <div class="modal-action">
            <button class="btn-close" onclick="issueModal.close()">Close</button>
        </div>
    `;
}

// close modal when clicking outside the box
issueModal.addEventListener("click", function (event) {
    if (event.target === issueModal) {
        issueModal.close();
    }
});

// ===== Tab buttons =====
const tabButtons = document.querySelectorAll(".tab-btn");

function setActiveTab(clickedButton) {
    tabButtons.forEach(btn => btn.classList.remove("active"));
    clickedButton.classList.add("active");
}

function filterIssues(status, clickedButton) {
    setActiveTab(clickedButton);
    showLoading();

    // small delay so the spinner is visible
    setTimeout(() => {
        if (status === "all") {
            displayIssues(allIssues);
        } else {
            const filtered = allIssues.filter(issue => issue.status === status);
            displayIssues(filtered);
        }
    }, 300);
}

document.getElementById("tab-all").addEventListener("click", function () {
    filterIssues("all", this);
});

document.getElementById("tab-open").addEventListener("click", function () {
    filterIssues("open", this);
});

document.getElementById("tab-closed").addEventListener("click", function () {
    filterIssues("closed", this);
});

// ===== Search =====
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

const searchIssues = async () => {
    const searchText = searchInput.value.trim();

    // search works on all issues, so make "All" tab active
    setActiveTab(document.getElementById("tab-all"));

    if (searchText === "") {
        displayIssues(allIssues);
        return;
    }

    showLoading();
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${searchText}`;
    const res = await fetch(url);
    const data = await res.json();
    displayIssues(data.data);
};

searchBtn.addEventListener("click", searchIssues);

searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchIssues();
    }
    // when input is cleared, show all issues again
    if (searchInput.value === "") {
        searchIssues();
    }
});

loadAllIssues();
