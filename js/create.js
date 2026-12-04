
// Add a new student
async function addStudent(student) {

    // Validate student information
    if (
        student.name.trim() === "" ||
        student.course.trim() === "" ||
        !Number.isInteger(student.year_level) ||
        student.year_level < 1 ||
        student.year_level > 5
    ) {
        alert("Please enter valid student information.");
        return;
    }

    try {
        const response = await apiRequest(
            "create.php",
            "POST",
            student
        );

        if (!response.success) {
            alert(response.message);
            return;
        }

        alert("Student added successfully.");

        resetForm();
        renderTable();

    } catch (error) {
        alert("Unable to connect to the server.");
        console.error(error);
    }
}

// Reset the student form
function resetForm() {

    document.getElementById("student-id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("year").value = "";

    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

// Handle form submission
document.getElementById("student-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const id = document.getElementById("student-id").value;

        const student = {
            name: document.getElementById("name").value.trim(),
            course: document.getElementById("course").value.trim(),
            year_level: Number(document.getElementById("year").value)
        };

        // Check whether adding or updating
        if (id !== "") {
            await updateStudent(id, student);
        } else {
            await addStudent(student);
        }
    }
);
