const readMoreBtns = document.querySelectorAll('.mnb');
const overlay = document.querySelector('.overlay');
const popup = document.querySelector('.popup');

// Define different content for each popup
const popupContents = [
  {
    title: "Building My Portfolio Website",
    desc: "A quick look at how I created my personal website using HTML, CSS, and JavaScript, adding smooth designs, interactive features, and a responsive layout for a better user experience."
  },
  {
    title: "Graphic-design Tools I Use",
    desc: "An overview of my favorite tools like Photoshop, CorelDRAW, and PageMaker for creative work, where I design posters, edit images, and create attractive layouts for various projects."
  },
  {
    title: "Beginner Coding Projects",
    desc: "Simple programming ideas in C and Python to practice logic, improve coding skills, and build a strong foundation in problem-solving through small projects and real-world examples."
  },
  {
    title: "Web Design vs Web Development",
    desc: "Understanding the key differences between design and development in web creation, where design focuses on appearance and user experience, while development turns those designs into functional websites."
  },
  {
    title: "Why Tally Is Still Relevant",
    desc: "A short insight into the importance of Tally in today’s accounting world, highlighting how it simplifies financial management, helps in maintaining accurate records, and supports businesses in efficient decision-making."
  },
  {
    title: "My ADCA Course Experience",
    desc: "Sharing what I learned during my Advanced Diploma in Computer Application journey, including practical knowledge of software tools, programming, and computer fundamentals that enhanced my technical skills."
  }
];

// Add click event to all buttons
readMoreBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const content = popupContents[index];
    const popupHTML = `
      <h2>${content.title}</h2>
      <p>${content.desc}</p>
      <button class="close-btn">Close</button>
    `;
    popup.innerHTML = popupHTML;

    popup.style.display = 'block';
    overlay.style.display = 'block';
  });
});

// Close popup when clicking close button or overlay
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('close-btn') || e.target.classList.contains('overlay')) {
    popup.style.display = 'none';
    overlay.style.display = 'none';
  }
});