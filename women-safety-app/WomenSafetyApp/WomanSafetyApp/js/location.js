function sendLiveLocation() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const googleMapsLink = `https://maps.google.com/?q=${lat},${lon}`;
        const whatsappMessage = `Hey, I am in trouble this is my live location: ${googleMapsLink}`;

        // Replace with actual trusted contact number here !!
        const phoneNumber = "919876543210";

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(url, "_blank");
      },
      function (error) {
        alert("Unable to get location. Please enable location access.");
      }
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}
