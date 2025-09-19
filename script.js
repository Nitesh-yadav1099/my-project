// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Dynamic Greeting
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning 🌅";
  if (hour < 18) return "Good Afternoon 🌞";
  return "Good Evening 🌙";
}

document.addEventListener("DOMContentLoaded", () => {
  const homeSection = document.getElementById("home");
  const greeting = document.createElement("h3");
  greeting.textContent = getGreeting();
  homeSection.appendChild(greeting);
});

// Contact Button Alert
const contactSection = document.getElementById("contact");
const btn = document.createElement("button");
btn.textContent = "Say Hi 👋";
btn.style.padding = "10px 20px";
btn.style.marginTop = "10px";
btn.style.cursor = "pointer";
contactSection.appendChild(btn);

btn.addEventListener("click", () => {
  alert("Thanks for visiting, Nitesh will get back to you soon!");
});
