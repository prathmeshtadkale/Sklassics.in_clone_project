const journeyData = {
  2021: {
    image: "images/journey-2021.jpg",
    title: "The Beginning of Sklassics Academy",
    desc: "Founded with the vision to make quality education accessible to all, Sklassics Academy started its journey by offering workshops and foundational courses in various disciplines."
  },

  2022: {
    image: "images/journey-2022.jpg",
    title: "Expanding Programs & Mentorship",
    desc: "Introduced structured IT training tracks, hands-on projects, and dedicated mentor support."
  },

  2023: {
    image: "images/journey-2023.jpg",
    title: "Community & Career Outcomes",
    desc: "Scaled student cohorts and built stronger placement and certification pathways."
  },

  2024: {
    image: "images/journey-2024.jpg",
    title: "Multi-Domain Digital Ecosystem",
    desc: "Connected LMS, AI learning tools, quizzes, and workshops into one unified platform."
  }
};

const yearButtons = document.querySelectorAll(".year-btn");
const journeyImage = document.getElementById("journey-image");
const journeyTitle = document.getElementById("journey-title");
const journeyDesc = document.getElementById("journey-desc");

yearButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    yearButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const item = journeyData[btn.dataset.year];

    if (item) {
      journeyImage.src = item.image;
      journeyTitle.textContent = item.title;
      journeyDesc.textContent = item.desc;
    }
  });
});

const newsletterForm = document.getElementById("newsletter-form");
const newsletterStatus = document.getElementById("newsletter-status");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletterForm.reset();

    if (newsletterStatus) {
      newsletterStatus.textContent = "Subscribed for updates.";
    }
  });
}