// Dark / Light mode toggle
const toggle = document.getElementById('darkModeToggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Load GitHub projects dynamically
const projectsContainer = document.getElementById("projects-container");
fetch("https://api.github.com/users/Sajani11/repos")
  .then(res => res.json())
  .then(data => {
    const filtered = data.filter(repo => !repo.fork).sort((a,b)=> new Date(b.updated_at)-new Date(a.updated_at)).slice(0,6);
    filtered.forEach(repo => {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-4 animate__animated animate__fadeInUp";
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="images/projects/${repo.name}.png" class="card-img-top" onerror="this.style.display='none'">
          <div class="card-body">
            <h5 class="card-title">${repo.name}</h5>
            <p class="card-text">${repo.description || "No description available"}</p>
            <p><strong>Tech:</strong> ${repo.language || "HTML/CSS/JS"}</p>
            <a href="${repo.html_url}" target="_blank" class="btn btn-primary">GitHub</a>
          </div>
        </div>
      `;
      projectsContainer.appendChild(col);
    });
  })
  .catch(err => {
    projectsContainer.innerHTML = "<p class='text-danger'>Failed to load projects.</p>";
    console.error(err);
  });
