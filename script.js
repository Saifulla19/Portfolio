// Smooth internal link scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// Reveal elements when scrolled into view
const revealEls = document.querySelectorAll('.reveal, .section-title, .project, .card, .skill, .hero-left, .hero-right, .edu-item, .contact-form');

function revealOnScroll(){
  revealEls.forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80){
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', ()=>{
  // initial reveals
  document.querySelectorAll('.hero-left, .hero-right, .section-title').forEach(e=> e.classList.add('show'));
  revealOnScroll();
  
  // set footer year
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});

// Contact form
document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contact-form");
  const status = document.getElementById("formStatus");

  // ✅ SAFETY CHECK (PREVENTS CRASH)
  if (!form || !status) {
    console.warn("Contact form not found on this page");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get("user_name")?.trim();
    const email = data.get("user_email")?.trim();
    const message = data.get("message")?.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill all required fields.";
      return;
    }

    status.textContent = "Opening mail client...";

    const subject = encodeURIComponent("Portfolio Contact from " + name);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:youremail@example.com?subject=${subject}&body=${body}`;
  });

});



// ---- TAB SWITCHING ----
const buttons = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        // Remove active
        buttons.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        // Add active
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

// ---- SCROLL REVEAL ----
function revealTimeline() {
    document.querySelectorAll('.reveal').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
}

window.addEventListener('scroll', revealTimeline);
window.addEventListener('load', revealTimeline);

 const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 100;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();



  // contact//
  (function(){
  emailjs.init("YOUR_PUBLIC_KEY"); // from EmailJS dashboard
})();

document.getElementById("contact-form")
.addEventListener("submit", function(e){
  e.preventDefault();

  emailjs.sendForm(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    this
  ).then(
    function(){
      alert("Message sent successfully ✅");
      document.getElementById("contact-form").reset();
    },
    function(error){
      alert("Failed to send ❌");
      console.log(error);
    }
  );
});

// hero
document.addEventListener("DOMContentLoaded", () => {
  const textArray = ["Web Developer", "Frontend Developer", "Java Programmer"];
  let index = 0;
  let charIndex = 0;
  const speed = 150;
  const delay = 1500;

  const element = document.getElementById("typewriter");

  if (!element) {
    console.error("Typewriter element not found");
    return;
  }

  function typeEffect() {
    if (charIndex < textArray[index].length) {
      element.textContent += textArray[index].charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, speed);
    } else {
      setTimeout(eraseEffect, delay);
    }
  }

  function eraseEffect() {
    if (charIndex > 0) {
      element.textContent = textArray[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseEffect, speed / 2);
    } else {
      index = (index + 1) % textArray.length;
      setTimeout(typeEffect, speed);
    }
  }

  typeEffect();
});


// hamburger for navbar
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

// toggle on hamburger click
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// AUTO CLOSE when clicking any nav link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});




  