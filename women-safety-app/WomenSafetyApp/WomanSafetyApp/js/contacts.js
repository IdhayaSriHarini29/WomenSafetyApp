function toggleContacts() {
  const section = document.getElementById("trusted-contacts");
  section.style.display = section.style.display === "none" ? "block" : "none";
}

function loadContacts() {
  const list = document.getElementById("contacts-list");
  list.innerHTML = "";
  const contacts = JSON.parse(localStorage.getItem("trustedContacts")) || [];

  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${contact.name}</strong> - ${contact.number}
      <button onclick="sendLocationTo('${contact.number}')">📍 Send Location</button>
      <button onclick="deleteContact(${index})">❌</button>
    `;
    list.appendChild(li);
  });
}

function deleteContact(index) {
  const contacts = JSON.parse(localStorage.getItem("trustedContacts")) || [];
  contacts.splice(index, 1);
  localStorage.setItem("trustedContacts", JSON.stringify(contacts));
  loadContacts();
}

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const number = document.getElementById("contact-number").value.trim();

  if (!name || !number) return;

  const contacts = JSON.parse(localStorage.getItem("trustedContacts")) || [];
  contacts.push({ name, number });
  localStorage.setItem("trustedContacts", JSON.stringify(contacts));

  document.getElementById("contact-form").reset();
  loadContacts();
});

function sendLocationTo(phoneNumber) {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const mapsLink = `https://maps.google.com/?q=${lat},${lon}`;
        const msg = `Hey, here is my live location: ${mapsLink}`;
        const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
        window.open(waLink, "_blank");
      },
      function () {
        alert("Failed to get your location.");
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
}

// Load contacts on page load
window.onload = loadContacts;
