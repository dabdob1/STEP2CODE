function togglePopup(e) {
    if (e) e.preventDefault();
    const popup = document.getElementById("whatsapp-popup");
    popup.style.display = (popup.style.display === "block") ? "none" : "block";
  }
  