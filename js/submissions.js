const tableBody = document.getElementById("tableBody");
const noData = document.getElementById("noData");

const data = JSON.parse(localStorage.getItem("contactSubmissions")) || [];

if (data.length === 0) {
  noData.innerText = "No submissions found.";
} else {
  data.forEach(item => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.email}</td>
      <td>${item.message}</td>
      <td>${item.date}</td>
    `;

    tableBody.appendChild(row);
  });
}
