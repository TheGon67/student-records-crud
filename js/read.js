
// Member 3 - Read feature

let students = [];

// Display student records
async function renderTable(search = "") {

    const tbody = document.querySelector("#student-table tbody");
    tbody.innerHTML = "";

    try {

        const query = search
            ? `?search=${encodeURIComponent(search)}`
            : "";

        const res = await apiRequest(
            `read.php${query}`,
            "GET"
        );

        console.log("Read API response:", res);

        if (!res.success) {
            showMessage(res.message || "Failed to load student records.");
            return;
        }

        students = res.data || [];

        if (students.length === 0) {
            showMessage("No records yet");
            return;
        }

        students.forEach((student) => {

            const tr = document.createElement("tr");

            const tdName = document.createElement("td");
            tdName.textContent = student.name ?? "";

            const tdCourse = document.createElement("td");
            tdCourse.textContent = student.course ?? "";

            const tdYear = document.createElement("td");
            tdYear.textContent = student.year_level ?? "";

            const tdActions = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.onclick = () => startEdit(student.id);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = () => deleteStudent(student.id);

            tdActions.append(editBtn, deleteBtn);

            tr.append(tdName, tdCourse, tdYear, tdActions);

            tbody.appendChild(tr);
        });

    } catch (error) {

        console.error("Failed to fetch student records:", error);

        showMessage("Failed to fetch student records.");
    }
}

// Display messages inside the table
function showMessage(message) {

    const tbody = document.querySelector("#student-table tbody");

    const tr = document.createElement("tr");
    const td = document.createElement("td");

    td.colSpan = 4;
    td.textContent = message;

    tr.appendChild(td);
    tbody.appendChild(tr);
}

// Search student records
document.getElementById("search").addEventListener("input", function() {

    renderTable(this.value.trim());

});

// Load records when the page opens
renderTable();
