let movies = JSON.parse(localStorage.getItem("movies")) || [];
let selectedIndex = null;

// let movies = JSON.parse(localStorage.getItem("movies")) || [];

function openPopup() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function stars(n) {

    let s = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= n) s += "⭐";
        else s += "☆";
    }

    return s;
}

function saveMovies() {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function loadMovies() {

    const grid = document.getElementById("movieGrid");
    grid.innerHTML = "";

    movies.forEach((m, index) => {

        grid.innerHTML += `

<div class="movie">

<div class="card" onclick="flipCard(this)">

<div class="front">

<div class="poster">

<img src="${m.poster}">

<div class="icons">
<span onclick="editMovie(${index}); event.stopPropagation()">✏</span>
<span onclick="deleteMovie(${index}); event.stopPropagation()">🗑</span>
</div>

</div>

<div class="title">${m.name}</div>

<div class="stars">
${createStars(m.rating, index)}
</div>

</div>

<div class="back">

<textarea placeholder="Write your review..." 
onchange="saveReview(${index}, this.value)">${m.review || ""}</textarea>

</div>

</div>

</div>

`;

    });

    grid.innerHTML += `

<div class="movie add" onclick="openPopup()">
<div class="plus">+</div>
</div>

`;

}

function addMovie() {

    const name = document.getElementById("movieName").value;
    const poster = document.getElementById("posterUrl").value;
    const rating = document.getElementById("rating").value;

    movies.push({
        name: name,
        poster: poster,
        rating: rating
    });

    saveMovies();
    loadMovies();
    closePopup();

}

function openMenu(event, index) {

    event.preventDefault();

    selectedIndex = index;

    let menu = document.getElementById("contextMenu");

    menu.style.display = "flex";
    menu.style.left = event.pageX + "px";
    menu.style.top = event.pageY + "px";

}

document.addEventListener("click", function () {
    document.getElementById("contextMenu").style.display = "none";
});

function deleteMovie(index) {

    movies.splice(index, 1);

    saveMovies();
    loadMovies();

}

function editMovie(index) {

    let movie = movies[index];

    document.getElementById("movieName").value = movie.name;
    document.getElementById("posterUrl").value = movie.poster;
    document.getElementById("rating").value = movie.rating;

    openPopup();

    movies.splice(index, 1);

    saveMovies();
    loadMovies();

}

function createStars(rating, index) {

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        let active = i <= rating ? "active" : "";

        stars += `<span class="star ${active}" onclick="rateMovie(${index},${i})">★</span>`;

    }

    return stars;

}

function rateMovie(index, value) {

    movies[index].rating = value;

    saveMovies();
    loadMovies();

}

function flipCard(card) {
    card.classList.toggle("flip");
}

function saveReview(index, text) {

    movies[index].review = text;

    saveMovies();

}

loadMovies();