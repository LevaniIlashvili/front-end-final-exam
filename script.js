const header = document.querySelector(".header");
const headerOffset = header.offsetTop;

window.addEventListener("scroll", () => {
  if (window.pageYOffset > headerOffset) {
    header.classList.add("is-pinned");
    document.body.style.paddingTop = header.offsetHeight + "px";
  } else {
    header.classList.remove("is-pinned");
    document.body.style.paddingTop = "0";
  }
});

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav__link");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  navToggle.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  });
});

const sections = document.querySelectorAll(".section, .hero");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

async function loadMovies() {
  const moviesGrid = document.getElementById("movies-grid");
  moviesGrid.innerHTML = '<div class="loading">იტვირთება...</div>';

  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("Failed to load data.json");

    const data = await response.json();
    if (data.movies && Array.isArray(data.movies)) {
      displayMovies(data.movies);
    } else {
      throw new Error("Invalid data format");
    }
  } catch (error) {
    console.error("Error loading movies:", error);
    moviesGrid.innerHTML =
      '<div class="error">ფილმების ჩატვირთვა ვერ მოხერხდა</div>';
  }
}

function displayMovies(movies) {
  const moviesGrid = document.getElementById("movies-grid");
  moviesGrid.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.className = "movie-card";
    const imageContent = movie.image
      ? `<img src="${movie.image}" alt="${movie.title}" style="width: 100%; height: 100%; object-fit: cover;">`
      : `<span style="color: white; font-size: 3rem; font-weight: 700;">${movie.title.charAt(
          0
        )}</span>`;

    movieCard.innerHTML = `
            <div class="movie-card__image" style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); display: flex; align-items: center; justify-content: center;">
                ${imageContent}
            </div>
            <div class="movie-card__content">
                <h3 class="movie-card__title">${movie.title}</h3>
                <p class="movie-card__year">${movie.year}</p>
                <div class="movie-card__rating">
                    <span>⭐</span>
                    <span>${movie.rating}</span>
                </div>
            </div>
        `;
    moviesGrid.appendChild(movieCard);
  });
}

async function loadSeries() {
  const seriesGrid = document.getElementById("series-grid");
  seriesGrid.innerHTML = '<div class="loading">იტვირთება...</div>';

  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("Failed to load data.json");

    const data = await response.json();
    if (data.series && Array.isArray(data.series)) {
      displaySeries(data.series);
    } else {
      throw new Error("Invalid data format");
    }
  } catch (error) {
    console.error("Error loading series:", error);
    seriesGrid.innerHTML =
      '<div class="error">სერიალების ჩატვირთვა ვერ მოხერხდა</div>';
  }
}

function displaySeries(series) {
  const seriesGrid = document.getElementById("series-grid");
  seriesGrid.innerHTML = "";

  series.forEach((serie) => {
    const seriesCard = document.createElement("div");
    seriesCard.className = "series-card";
    const imageContent = serie.image
      ? `<img src="${serie.image}" alt="${serie.title}" style="width: 100%; height: 100%; object-fit: cover;">`
      : `<span style="color: white; font-size: 3rem; font-weight: 700;">${serie.title.charAt(
          0
        )}</span>`;

    seriesCard.innerHTML = `
            <div class="series-card__image" style="background: linear-gradient(135deg, var(--secondary-color), var(--accent-color)); display: flex; align-items: center; justify-content: center;">
                ${imageContent}
            </div>
            <div class="series-card__content">
                <h3 class="series-card__title">${serie.title}</h3>
                <p class="series-card__year">${serie.year}</p>
                <div class="series-card__rating">
                    <span>⭐</span>
                    <span>${serie.rating}</span>
                </div>
            </div>
        `;
    seriesGrid.appendChild(seriesCard);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadMovies();
  loadSeries();
});
