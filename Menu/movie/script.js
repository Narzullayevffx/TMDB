const headerLinks = document.querySelectorAll(".header-link");

headerLinks.forEach((link) => {
  const headerLinkDiv = link.querySelector("div");
  link.addEventListener("mouseover", () => {
    headerLinkDiv.style.display = "flex";
    headerLinkDiv.style.opacity = 1;
  });
  
  link.addEventListener("mouseleave", () => {
    headerLinkDiv.style.display = "none";
    headerLinkDiv.style.opacity = 1;
  });
}); 

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");




const header = {
  accept: "application/json",
  Authorization:
    "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTEzMDQ2YzU1ZDkxYTYzNTg3MGVkYmIxNmVjNDRlOCIsIm5iZiI6MTc5NzgzNDAxMi42MDA5OTk4LCJzdWIiOiI2YjI4YzUxY2U1YzY2Yzg0MWJjOTQ1MDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s-L0RjVY_ZJRvYiaTGi2Vs7b7ScZxidIAGAHw_kF-Lg",
};

async function loadMovie() {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=videos`,
    { method: "GET", headers: header },
  );
  const movie = await res.json();

const headerTitle = document.querySelector("title");

const title = document.getElementById("title");
const genres = document.getElementById("genres");
  const tagline = document.getElementById("tagline");
const overview = document.getElementById("overview");
const release = document.getElementById("release");
const rating = document.getElementById("rating");

if(movie.title) {
  headerTitle.textContent = `${movie.title}`;
} else {
  headerTitle.textContent = `TMDB`;
}

if (movie.title) {
  title.textContent = movie.title;
} else {
  title.textContent = "No title";
}

for (let i = 0; i < movie.genres.length; i++) {
    genres.textContent += movie.release_date + " • " + movie.genres[i].name;
}

if (movie.overview) {
  overview.innerHTML = `<h2 class="overview-txt"> Overview </h2> ${movie.overview}`;
} else {
  overview.textContent = "No overview";
}

  if (movie.tagline) {
    tagline.textContent = movie.tagline;
    tagline.style.color = "gray";
  } else {

  }

  if (movie.poster_path) {
    document.getElementById("poster").src = `https://image.tmdb.org/t/p/w1280${movie.poster_path}`;
  }

  
  if (movie.backdrop_path) {
    const movieWrapper = document.querySelector(".movie-wrapper").style.background = `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`;
  }
}

loadMovie();

async function loadAside() {
  const status = document.querySelector(".status");
  const lang = document.querySelector(".lang");
  const budget = document.querySelector(".budget");
  const revenue = document.querySelector(".revenue");

  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=videos`,
    { method: "GET", headers: header },
  );
  const movie = await res.json();

  if (movie.status) {
    status.innerHTML = `Status <br> ${movie.status}`;
  }

  if (movie.original_language) {
    lang.innerHTML = `Original Language <br> ${movie.original_language}`;
  }

  if (movie.budget) {
    budget.innerHTML = `Budget <br> $${movie.budget}`;
  }

  if (movie.revenue) {
    revenue.innerHTML = `Revenue <br> $${movie.revenue}`;
  } else {
    revenue.innerHTML = ``;
  }
}

const shortcut = document.getElementById("shortcut").href = `https://www.themoviedb.org/movie/${movieId}`;
const report = document.getElementById("report").href = `https://www.themoviedb.org/movie/${movieId}/report`;


loadAside();

async function acters() {
  const url = `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US`;
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTEzMDQ2YzU1ZDkxYTYzNTg3MGVkYmIxNmVjNDRlOCIsIm5iZiI6MTc5NzgzNDAxMi42MDA5OTk4LCJzdWIiOiI2YjI4YzUxY2U1YzY2Yzg0MWJjOTQ1MDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s-L0RjVY_ZJRvYiaTGi2Vs7b7ScZxidIAGAHw_kF-Lg'
    }
  };

  fetch(url, options)
    .then(res => res.json())
    .then(json => {
      const actersWrapper = document.querySelector(".acters");
      const { cast } = json;

      cast.forEach(e => {
        actersWrapper.innerHTML += `
          <div class="acter">
            <img class="acter-img" src="https://image.tmdb.org/t/p/w1280${e.profile_path}" alt="">
            <p class="acter-name">${e.name}</p>
            <p class="acter-character">${e.character}</p>
          </div>
        `;
      });

    });
};

acters();

const movieAward = document.querySelector(".award");

async function award() {
  const url = `https://www.themoviedb.org/movie/${movieId}/awards`;

  movieAward.addEventListener("click", () => {
    window.open(url);
  });

}

award();

async function loadKeywords() {
  const url = `https://api.themoviedb.org/3/movie/${movieId}/keywords`;
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTEzMDQ2YzU1ZDkxYTYzNTg3MGVkYmIxNmVjNDRlOCIsIm5iZiI6MTc5NzgzNDAxMi42MDA5OTk4LCJzdWIiOiI2YjI4YzUxY2U1YzY2Yzg0MWJjOTQ1MDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s-L0RjVY_ZJRvYiaTGi2Vs7b7ScZxidIAGAHw_kF-Lg'
    }
  };

  await fetch(url, options)
    .then(res => res.json())
    .then(json => {
      const keywordsWrapper = document.querySelector(".keywords");
      const { keywords } = json;

      keywords.forEach(e => {
        keywordsWrapper.innerHTML += `
          <span class="keyword">${e.name}</span>
        `;

      });
    });

}

loadKeywords();

const recommendationsWrapper = document.querySelector(".recommendations");
const recommendationsDiv = document.querySelector(".recommendations-div");
const recommendationsTxt = document.querySelector(".recommendations-txt");


async function loadRecommendations() {
    const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=videos`,
    { method: "GET", headers: header },
  );
  const movie = await res.json();

  const url = `https://api.themoviedb.org/3/movie/${movieId}/recommendations?language=en-US&page=1`;
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTEzMDQ2YzU1ZDkxYTYzNTg3MGVkYmIxNmVjNDRlOCIsIm5iZiI6MTc5NzgzNDAxMi42MDA5OTk4LCJzdWIiOiI2YjI4YzUxY2U1YzY2Yzg0MWJjOTQ1MDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s-L0RjVY_ZJRvYiaTGi2Vs7b7ScZxidIAGAHw_kF-Lg'
  }
};

await fetch(url, options)
  .then(res => res.json())
  .then(json => {
    const { results } = json;

    recommendationsTxt.innerHTML += `If you liked <span>${movie.title},</span> you might also like...`; 

    results.forEach(e => {
      recommendationsDiv.innerHTML += `
         <div class="recommendation">
          <img class="recommendation-img" src="https://image.tmdb.org/t/p/w1280${e.backdrop_path}" alt="">
          <p class="recommendation-title">${e.title}</p>
        </div>
      `;
    });
  });
};

loadRecommendations();

const partTitle = document.querySelector(".part-title");
const partText = document.querySelector(".part-text");
const partWrapper = document.querySelector(".part");


function part() {
  const url = `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=videos`;
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTEzMDQ2YzU1ZDkxYTYzNTg3MGVkYmIxNmVjNDRlOCIsIm5iZiI6MTc5NzgzNDAxMi42MDA5OTk4LCJzdWIiOiI2YjI4YzUxY2U1YzY2Yzg0MWJjOTQ1MDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s-L0RjVY_ZJRvYiaTGi2Vs7b7ScZxidIAGAHw_kF-Lg'
    }
  };
  fetch(url, options)
  .then(res => res.json())
  .then(json => {console.log(json)
    const { belongs_to_collection: collection } = json;
    partWrapper.style.background = `linear-gradient(to right, #0f2236 0%, color-mix(in srgb, #032541 60%, transparent) 100%), url('https://media.themoviedb.org/t/p/w1280${collection.backdrop_path}')`;
    partTitle.textContent = collection.name;
  });
};

part();

