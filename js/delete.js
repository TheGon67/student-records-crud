// Member 5: Delete feature

async function deleteStudent(id) {
  // 1. Confirm
  if (!confirm("Delete this student?")) {
    return;
  }

  // 2. Call the backend
  const result = await apiRequest("delete.php", "DELETE", { id });

  // 3. Handle failure
  if (!result.success) {
    alert(result.message || "Failed to delete student.");
    return;
  }

  // 4. Refresh the table
  renderTable();
}//final version - ready for review