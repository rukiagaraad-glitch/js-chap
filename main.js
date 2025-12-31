// Clear old content and basic setup
document.body.innerHTML = "";
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#FFF0F6"; // very light pink background

// --- HEADER ---
const header = document.createElement("header");
header.textContent = "My JavaScript Website";
header.style.backgroundColor = "#FFC0CB"; // light pink
header.style.color = "#800020"; // dark red for contrast
header.style.padding = "15px";
header.style.fontSize = "24px";
header.style.textAlign = "center";
document.body.appendChild(header);

// --- TOP NAV ---
const navTop = document.createElement("nav");
navTop.style.backgroundColor = "#FFD6E7"; // pastel pink
navTop.style.display = "flex";
navTop.style.justifyContent = "center";
navTop.style.gap = "25px";
navTop.style.padding = "12px 0";
navTop.style.fontWeight = "600";

const pages = ["HOME", "SERVICE", "ABOUT US", "CONTACT US"];
const sections = {};
const navTopLinks = [];

pages.forEach(page => {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = page;
  link.style.color = "#800020"; // dark red
  link.style.textDecoration = "none";
  link.style.cursor = "pointer";
  link.style.padding = "5px 12px";
  link.style.borderRadius = "4px";
  link.style.transition = "background-color 0.3s, color 0.3s";

  link.addEventListener("mouseover", () => {
    link.style.backgroundColor = "#FFB6C1"; // lighter pink on hover
    link.style.color = "#4B0000"; // darker red on hover
  });
  link.addEventListener("mouseout", () => {
    if(!link.classList.contains('active-nav')) {
      link.style.backgroundColor = "transparent";
      link.style.color = "#800020";
    }
  });
  navTop.appendChild(link);
  navTopLinks.push(link);
});
document.body.appendChild(navTop);

// --- SIDE NAV ---
const sideNav = document.createElement("aside");
sideNav.style.width = "180px";
sideNav.style.backgroundColor = "#800020"; // dark red
sideNav.style.color = "white";
sideNav.style.position = "fixed";
sideNav.style.top = header.offsetHeight + navTop.offsetHeight + "px";
sideNav.style.left = "0";
sideNav.style.height = "calc(100vh - " + (header.offsetHeight + navTop.offsetHeight) + "px)";
sideNav.style.padding = "20px 10px";
sideNav.style.boxSizing = "border-box";
sideNav.style.fontWeight = "600";

const menuTitle = document.createElement("h3");
menuTitle.textContent = "MENU";
menuTitle.style.textAlign = "center";
menuTitle.style.marginBottom = "20px";
menuTitle.style.color = "#FFC0CB"; // light pink
sideNav.appendChild(menuTitle);

const sideNavLinks = [];

pages.forEach(page => {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = page;
  link.style.color = "#FFC0CB"; // light pink
  link.style.display = "block";
  link.style.padding = "8px 10px";
  link.style.textDecoration = "none";
  link.style.borderRadius = "4px";
  link.style.margin = "6px auto";
  link.style.width = "80%";
  link.style.textAlign = "center";
  link.style.transition = "background-color 0.3s";

  link.addEventListener("mouseover", () => {
    link.style.backgroundColor = "#FFB6C1"; // lighter pink on hover
  });
  link.addEventListener("mouseout", () => {
    if(!link.classList.contains('active-nav')) {
      link.style.backgroundColor = "transparent";
    }
  });

  sideNav.appendChild(link);
  sideNavLinks.push(link);
});
document.body.appendChild(sideNav);

// --- MAIN CONTENT ---
const main = document.createElement("main");
main.style.marginLeft = "200px";
main.style.padding = "20px";
main.style.minHeight = "80vh";
main.style.backgroundColor = "white";
main.style.marginTop = header.offsetHeight + navTop.offsetHeight + "px";
document.body.appendChild(main);

// --- SECTIONS ---
const homeSection = document.createElement("section");
homeSection.id = "home";
homeSection.innerHTML = `
  <h2 style="color:#800020;">Welcome to Home Page</h2>
  <ol style="font-size:16px; margin-left:20px;">
    <li>Item One</li>
    <li>Item Two</li>
    <li>Item Three</li>
  </ol>
`;
sections.home = homeSection;

const serviceSection = document.createElement("section");
serviceSection.id = "service";
serviceSection.style.display = "none";
serviceSection.innerHTML = `
  <h2 style="color:#800020;">Our Services</h2>
  <p style="font-size:16px;">We offer ICT Training, Web Development, and Consultancy services.</p>
`;
sections.service = serviceSection;

const aboutSection = document.createElement("section");
aboutSection.id = "about us";
aboutSection.style.display = "none";
aboutSection.innerHTML = `
  <h2 style="color:#800020;">About Us</h2>
  <p style="font-size:16px;">We are a team of passionate developers and trainers.</p>
`;
sections["about us"] = aboutSection;

const contactSection = document.createElement("section");
contactSection.id = "contact us";
contactSection.style.display = "none";

const contactTitle = document.createElement("h2");
contactTitle.textContent = "Contact Us";
contactTitle.style.color = "#800020";
contactTitle.style.marginBottom = "20px";
contactSection.appendChild(contactTitle);

const form = document.createElement("form");
form.style.display = "flex";
form.style.flexDirection = "column";
form.style.width = "300px";
form.style.gap = "12px";

// Name input
const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.placeholder = "Full Name";
nameInput.required = true;
nameInput.style.padding = "8px";
nameInput.style.fontSize = "16px";
nameInput.style.border = "1px solid #FFC0CB";
nameInput.style.borderRadius = "4px";
form.appendChild(nameInput);

// Email input
const emailInput = document.createElement("input");
emailInput.type = "email";
emailInput.placeholder = "Email";
emailInput.required = true;
emailInput.style.padding = "8px";
emailInput.style.fontSize = "16px";
emailInput.style.border = "1px solid #FFC0CB";
emailInput.style.borderRadius = "4px";
form.appendChild(emailInput);

// Message textarea
const messageInput = document.createElement("textarea");
messageInput.placeholder = "Your message";
messageInput.required = true;
messageInput.rows = 5;
messageInput.style.padding = "8px";
messageInput.style.fontSize = "16px";
messageInput.style.border = "1px solid #FFC0CB";
messageInput.style.borderRadius = "4px";
form.appendChild(messageInput);

// Submit button
const submitButton = document.createElement("button");
submitButton.type = "submit";
submitButton.textContent = "Submit";
submitButton.style.padding = "10px";
submitButton.style.fontSize = "18px";
submitButton.style.border = "none";
submitButton.style.borderRadius = "4px";
submitButton.style.backgroundColor = "#FFC0CB";
submitButton.style.color = "#800020";
submitButton.style.cursor = "pointer";
submitButton.style.transition = "background-color 0.3s";

submitButton.addEventListener("mouseover", () => {
  submitButton.style.backgroundColor = "#FFB6C1";
});
submitButton.addEventListener("mouseout", () => {
  submitButton.style.backgroundColor = "#FFC0CB";
});

form.appendChild(submitButton);

// Form submit event to show notification
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("You login");
  form.reset();
});

contactSection.appendChild(form);
sections["contact us"] = contactSection;

// Append all sections to main
Object.values(sections).forEach(section => main.appendChild(section));

// Helper function to clear active nav states
function clearActiveStates() {
  navTopLinks.forEach(link => {
    link.classList.remove("active-nav");
    link.style.backgroundColor = "transparent";
    link.style.color = "#800020";
  });
  sideNavLinks.forEach(link => {
    link.classList.remove("active-nav");
    link.style.backgroundColor = "transparent";
  });
}

// Helper function to show only selected section and highlight nav links
function showSection(key) {
  Object.entries(sections).forEach(([k, section]) => {
    section.style.display = (k === key) ? "block" : "none";
  });

  clearActiveStates();

  navTopLinks.forEach(link => {
    if (link.textContent.toLowerCase() === key) {
      link.classList.add("active-nav");
      link.style.backgroundColor = "#FFC0CB";
      link.style.color = "#800020";
    }
  });
  sideNavLinks.forEach(link => {
    if (link.textContent.toLowerCase() === key) {
      link.classList.add("active-nav");
      link.style.backgroundColor = "#FFC0CB";
    }
  });
}

// Attach event listeners to top nav links
navTopLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const key = link.textContent.toLowerCase();
    showSection(key);
  });
});

// Attach event listeners to side nav links
sideNavLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const key = link.textContent.toLowerCase();
    showSection(key);
  });
});

// Initially show Home section and highlight menu
showSection("home");

// --- FOOTER ---
const footer = document.createElement("footer");
footer.style.marginTop = "30px";
footer.style.padding = "15px";
footer.style.backgroundColor = "#800020";
footer.style.color = "#FFC0CB";
footer.style.textAlign = "center";
footer.style.position = "fixed";
footer.style.bottom = "0";
footer.style.left = "200px";
footer.style.width = "calc(100% - 200px)";
footer.style.boxSizing = "border-box";
footer.style.fontSize = "14px";
footer.textContent = "Prepared by ######";
document.body.appendChild(footer);