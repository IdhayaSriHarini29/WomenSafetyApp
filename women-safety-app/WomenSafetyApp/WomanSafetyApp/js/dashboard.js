document.getElementById("sosBtn").addEventListener("click", function () {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(function (position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const mapsLink = `https://www.google.com/maps?q=${lat},${lon}`;
    const message = encodeURIComponent(`🚨 EMERGENCY!\nI need help.\nHere is my location: ${mapsLink}`);

    // ✅ Add multiple trusted contact numbers here (with country code)
    const contacts = [
      "912345678900",
      "911234567890",
      "919876543210",
    ];

    // ✅ Open WhatsApp message in a new tab for each contact
    contacts.forEach((phone, index) => {
      setTimeout(() => {
        window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
      }, index * 1000); // 1 second delay between each tab
    });

    alert("📤 SOS message is ready! Please send it manually on WhatsApp.");
  }, function () {
    alert("❌ Unable to retrieve location.");
  });
});
