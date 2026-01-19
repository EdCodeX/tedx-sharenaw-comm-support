  
AOS.init({duration:800});
// Countdown Timer
// const countdownEl = document.getElementById('countdown');
// const eventDate = new Date("Jan 15, 2026 00:00:00").getTime();
// setInterval(()=> {
//   const now = new Date().getTime();
//   const distance = eventDate - now;
//   const days = Math.floor(distance/(1000*60*60*24));
//   const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
//   const minutes = Math.floor((distance%(1000*60*60))/(1000*60));
//   const seconds = Math.floor((distance%(1000*60))/1000);
//   countdownEl.innerHTML = `Event starts in: ${days}d ${hours}h ${minutes}m ${seconds}s`;
// },1000);

// Copy text to clipboard
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const text = document.getElementById(targetId).value.trim();

    navigator.clipboard.writeText(text);

    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy Message', 1500);
  });
});

// Bootstrap validation
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
      } else {
        // اگر Backend نداشته باشیم، فقط نمایش پیام موفق
        document.getElementById('formFeedback').style.display = 'block';
        form.reset();
        form.classList.remove('was-validated');
      }
    }, false);
  });
})();
const textLines = [
  "Your official hub for event info, direct support and media communication with the Communication Associate."
];


  const typedText = document.getElementById('typedText');
  let lineIndex = 0;
  let charIndex = 0;
  let currentLine = '';
  let typingSpeed = 50; // سرعت تایپ به میلی‌ثانیه

  function typeLine() {
    if (lineIndex < textLines.length) {
      currentLine = textLines[lineIndex];
      if (charIndex < currentLine.length) {
        typedText.innerHTML += currentLine.charAt(charIndex);
        charIndex++;
        setTimeout(typeLine, typingSpeed);
      } else {
        typedText.innerHTML += '<br>'; // رفتن به خط بعد
        lineIndex++;
        charIndex = 0;
        setTimeout(typeLine, 500); // فاصله بین خطوط
      }
    }
  }
  document.addEventListener("DOMContentLoaded", typeLine);
  //
  const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

const WHATSAPP_NUMBER = "93776876345";
const EMAIL_ADDRESS = "hi@tedxsharenaw.com";

let successTimeout;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const method = form.querySelector('input[name="sendMethod"]:checked').value;

  const text = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
  );

  if (method === "whatsapp") {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  } else {
    window.location.href =
      `mailto:${EMAIL_ADDRESS}?subject=New Message&body=${text}`;
  }

  // Show success message
  successMessage.style.display = "block";

  // Auto hide after 4 seconds
  clearTimeout(successTimeout);
  successTimeout = setTimeout(() => {
    successMessage.style.display = "none";
  }, 4000);

  form.reset();
  form.classList.remove("was-validated");
});

/* Hide success message when user starts typing again */
form.addEventListener("input", () => {
  successMessage.style.display = "none";
});
