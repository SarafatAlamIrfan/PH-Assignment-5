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

loadAllIssues();
