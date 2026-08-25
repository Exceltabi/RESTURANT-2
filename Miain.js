let menulist = document.getElementById('menulist')
menulist.style.maxHeight = "0px";

function toggleMenu() {
    if (menulist.style.maxHeight == "opx") {
    (menulist.style.maxHeight == "30opx") 
    } else {menulist.stlye.maxHeight = "opx"}
}



// Simple reservation form feedback (no backend — for demo purposes)
const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');

reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formMessage.textContent = "Thank you! Your reservation request has been received.";
  reservationForm.reset();
});