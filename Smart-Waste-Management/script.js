const form = document.getElementById("complaintForm");
const reportList = document.getElementById("reportList");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const resolvedCount = document.getElementById("resolvedCount");

const searchInput = document.getElementById("searchInput");

let reports = JSON.parse(
    localStorage.getItem("wasteReports") || "[]"
);

function saveReports() {
    localStorage.setItem(
        "wasteReports",
        JSON.stringify(reports)
    );
}

function updateDashboard() {

    totalCount.textContent = reports.length;

    pendingCount.textContent =
        reports.filter(r => r.status === "Pending").length;

    resolvedCount.textContent =
        reports.filter(r => r.status === "Resolved").length;
}

function displayReports() {

    reportList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredReports = reports.filter(report =>
        report.name.toLowerCase().includes(searchText) ||
        report.location.toLowerCase().includes(searchText)
    );

    if (filteredReports.length === 0) {
        reportList.textContent = "No complaints found.";
        updateDashboard();
        return;
    }

    filteredReports.forEach(function(report) {

        const div = document.createElement("div");
        div.className = "report";

        const heading = document.createElement("h3");
        heading.textContent = "Complaint #" + report.id;

        const details = document.createElement("p");
        details.textContent =
            "Name: " + report.name +
            " | Location: " + report.location;

        const problem = document.createElement("p");
        problem.textContent =
            "Problem: " + report.description;

        const status = document.createElement("p");
        status.textContent =
            "Status: " + report.status;

        const statusButton = document.createElement("button");

        statusButton.textContent =
            report.status === "Pending"
            ? "Mark as Resolved"
            : "Mark as Pending";

        statusButton.addEventListener("click", function() {

            report.status =
                report.status === "Pending"
                ? "Resolved"
                : "Pending";

            saveReports();
            displayReports();

        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Complaint";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this complaint?")) {

                reports = reports.filter(
                    r => r.id !== report.id
                );

                saveReports();
                displayReports();

            }

        });

        div.append(
            heading,
            details,
            problem,
            status,
            statusButton,
            deleteButton
        );

        reportList.appendChild(div);

    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const report = {
        id: Date.now(),
        name: document.getElementById("name").value,
        location: document.getElementById("location").value,
        description: document.getElementById("description").value,
        status: "Pending"
    };

    reports.push(report);

    saveReports();

    alert("Complaint submitted successfully!");

    form.reset();

    displayReports();

});

searchInput.addEventListener("input", displayReports);

displayReports();