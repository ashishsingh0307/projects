document.addEventListener("DOMContentLoaded", function () {
  // Navbar click event for smooth scrolling
  document.querySelectorAll("nav ul li a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault(); // Prevent default anchor click behavior

      // Scroll to the section smoothly
      gsap.to(window, {
        duration: 1.5,
        scrollTo: {
          y: e.target.getAttribute("href"), // Target section based on href attribute
          offsetY: 50, // Adjust this value based on your fixed navbar height
        },
        ease: "power2.inOut", // Easing function for smoothness
      });
    });
  });

  // GSAP Animations for Navbar and Hero Section
  gsap.from(".navbar", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "bounce",
  });

  gsap.from(".hero-content", {
    duration: 2,
    opacity: 0,
    delay: 1,
    y: -50,
  });

  // GSAP ScrollTrigger for reveal on scroll down and hide on scroll up
  gsap.utils.toArray(".animate").forEach((section) => {
    gsap.fromTo(
      section,
      { opacity: 0, y: 50 }, // Starting values: hidden and slightly below
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%", // When the section comes 80% into the viewport
          end: "top 20%", // End of animation when the top of the section reaches 20% from the top of the viewport
          toggleActions: "play reverse play reverse", // Play on scroll down, reverse on scroll up
          markers: false, // Set to true to see markers for debugging
        },
      }
    );
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Initialize Leaflet Map
  const map = L.map("map").setView([20.5937, 78.9629], 5); // Centered on India

  // Add OpenStreetMap tiles
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // Example: Add a marker
//   L.marker([28.6139, 77.209])
//     .addTo(map)
//     .bindPopup("This is New Delhi!")
//     .openPopup();

  var regions = [
    ["Rajasthan", 26.9124, 75.7873],
    ["Gujarat", 22.2587, 71.1924],
    ["West Bengal", 22.9868, 87.855],
    ["Tamil Nadu", 11.1271, 78.6569],
    ["Kerala", 10.8505, 76.2711],
  ];

  regions.forEach(function (region) {
    L.marker([region[1], region[2]])
      .addTo(map)
      .bindPopup(`<b>${region[0]}</b><br>Famous for its unique crafts.`);
  });
});

function checkAnswer(answer) {
  const feedback = document.getElementById("quiz-feedback");
  if (answer === "correct") {
    feedback.textContent = "Correct! Kathak originated in Northern India.";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "Incorrect. Try again.";
    feedback.style.color = "red";
  }
}
