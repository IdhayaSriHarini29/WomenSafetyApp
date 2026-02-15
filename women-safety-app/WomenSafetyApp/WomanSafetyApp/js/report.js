document.getElementById("reportForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const description = document.getElementById("description").value.trim();
  const location = document.getElementById("location").value.trim();
  const timestamp = new Date().toLocaleString();

  if (!description) {
    alert("Please enter a description.");
    return;
  }

  const textContent =
    `📅 Timestamp: ${timestamp}\n` +
    `📍 Location: ${location || "Not provided"}\n\n` +
    `📝 Description:\n${description}`;

  const blob = new Blob([textContent], { type: "text/plain" });
  const filename = `incident_report_${Date.now()}.txt`;

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();

  document.getElementById("successMsg").textContent = "✅ Report saved as .txt file!";
  document.getElementById("reportForm").reset();
  document.getElementById("location").value = "";
});
