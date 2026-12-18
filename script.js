// Replace "#" links with your real GitHub repo or live demo URLs
const projects = [
  {
    title: "Pathfinding Visualizer",
    desc: "Grid-based BFS/DFS/Dijkstra visualizer — place walls, watch the shortest path light up node by node.",
    tags: ["JavaScript", "DSA", "Graphs"],
    link: "#"
  },
  {
    title: "DSA Tracker",
    desc: "Personal LeetCode log — tags problems by topic, tracks streaks and acceptance rate.",
    tags: ["HTML", "CSS", "JS", "localStorage"],
    link: "#"
  },
  {
    title: "Bank Account Simulator",
    desc: "OOP simulation in Java — Savings/Current account subclasses, transaction history, interest calc.",
    tags: ["Java", "OOP"],
    link: "#"
  },
  {
    title: "Library Management System",
    desc: "C++ console app modeling Book, Member, and Library classes with inheritance and encapsulation.",
    tags: ["C++", "OOP"],
    link: "#"
  }
];

const grid = document.getElementById("projectsGrid");
projects.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "project-card reveal";
  card.innerHTML = `
    <p class="project-index">Strike 0${i + 1}</p>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <a class="project-link" href="${p.link}" target="_blank" rel="noopener">View strike →</a>
  `;
  grid.appendChild(card);
});

const revealEls = document.querySelectorAll(".section, .reveal");
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05 }
);

revealEls.forEach(el => observer.observe(el));

const statNums = document.querySelectorAll(".stat-num");
const statObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const tick = () => {
        current += step;
        if (current >= target) {
          el.textContent = `${target}${suffix}`;
        } else {
          el.textContent = `${current}${suffix}`;
          requestAnimationFrame(tick);
        }
      };
      tick();
      statObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
statNums.forEach(el => statObserver.observe(el));