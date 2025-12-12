// frontend/script.js
const form = document.getElementById("addDeviceForm");
const table = document.getElementById("deviceTable");

// Global array to store fetched devices
let devices = [];

// Fetch and render devices
async function loadDevices() {
  const res = await fetch("/api/devices");
  devices = await res.json();
  table.innerHTML = "";

  devices.forEach(d => {
    const tr = document.createElement("tr");

    // Use contenteditable for name and IP
    tr.innerHTML = `
      <td contenteditable="true" class="editable" data-id="${d._id}" data-field="name">${d.name}</td>
      <td contenteditable="true" class="editable" data-id="${d._id}" data-field="ip">${d.ip}</td>
      <td class="${d.status}">${d.status}</td>
      <td>
        <button onclick="deleteDevice('${d._id}')">Delete</button>
      </td>
    `;
    table.appendChild(tr);
  });
}

// Add device
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const ip = document.getElementById("ip").value.trim();
  if (!name || !ip) return;

  await fetch("/api/devices", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, ip })
  });

  form.reset();
  loadDevices();
});

// Delete device
async function deleteDevice(id) {
  const confirmed = confirm("Are you sure you want to delete this device?");
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/devices/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Device deleted successfully");
      loadDevices();
    } else {
      alert("Error deleting device");
    }
  } catch (err) {
    console.error(err);
    alert("Error deleting device");
  }
}

// Inline edit: update on Enter key
table.addEventListener("keydown", async (e) => {
  if (e.target.classList.contains("editable") && e.key === "Enter") {
    e.preventDefault(); // prevent newline
    const cell = e.target;
    const id = cell.dataset.id;
    const field = cell.dataset.field;
    const value = cell.innerText.trim();

    if (!value) {
      alert(`${field} cannot be empty`);
      return;
    }

    const confirmed = confirm(`Update ${field} to "${value}"?`);
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/devices/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value })
      });

      if (res.ok) {
        alert("Device updated successfully");
        loadDevices(); // refresh table
      } else {
        alert("Error updating device");
      }
    } catch (err) {
      console.error(err);
      alert("Error updating device");
    }
  }
});

// Auto-refresh every 30 sec
setInterval(loadDevices, 30000);

// Initial load
loadDevices();
