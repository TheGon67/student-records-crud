// Member 3 - Read feature
let students = [];

async function renderTable(search = "") {
  const tbody = document.querySelector("#student-table tbody");
  tbody.innerHTML = "";

  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const res = await apiRequest(`read.php${query}`, "GET");

  if (!res.success) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = res.message || "Failed to load";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  students = res.data || [];

  if (students.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "No records yet";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  students.forEach((s) => {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = s.full_name ?? s.name ?? "";
    const tdCourse = document.createElement("td");
    tdCourse.textContent = s.course ?? "";
    const tdYear = document.createElement("td");
    tdYear.textContent = s.year_level ?? "";

    const tdActions = document.createElement("td");
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => startEdit(s.id);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteStudent(s.id);

    tdActions.append(editBtn, document.createTextNode(" "), delBtn);
    tr.append(tdName, tdCourse, tdYear, tdActions);
    tbody.appendChild(tr);
  });
}

document.getElementById("search").addEventListener("input", (e) => {
  renderTable(e.target.value.trim());
});

renderTable();