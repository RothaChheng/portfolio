// ============================
// Mobile Menu
// ============================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Footer year (if used)
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// ============================
// Download CV → Generate PDF
// ============================
document.getElementById("downloadCV")?.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Chheng Rotha", 20, 20);

  // Subtitle
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Junior Developer | Cloud & Web", 20, 30);

  // Contact
  doc.text("Email: rothachheng2004@gmail.com", 20, 42);
  doc.text("GitHub: https://github.com/RothaChheng", 20, 50);
  doc.text("LinkedIn: https://www.linkedin.com/in/chheng-rotha", 20, 58);

  // Profile
  doc.setFont("helvetica", "bold");
  doc.text("Profile", 20, 75);
  doc.setFont("helvetica", "normal");
  doc.text(
    "Motivated junior developer with hands-on experience in private cloud, load balancing, and web deployment.",
    20,
    83,
    { maxWidth: 170 }
  );

  // Skills
  doc.setFont("helvetica", "bold");
  doc.text("Skills", 20, 105);
  doc.setFont("helvetica", "normal");
  doc.text(
    "- HTML, CSS, JavaScript\n- Linux, Nginx\n- Git, GitHub\n- CI/CD\n- Private Cloud & Load Balancing",
    20,
    113
  );

  // Projects
  doc.setFont("helvetica", "bold");
  doc.text("Projects", 20, 145);
  doc.setFont("helvetica", "normal");
  doc.text(
    "• Private Cloud Storage (Nextcloud + MinIO)\n• Load Balancing with 3 Ubuntu Servers\n• AI Text Classification Mini Project",
    20,
    153
  );

  // Download PDF
  doc.save("Chheng_Rotha_CV.pdf");
});