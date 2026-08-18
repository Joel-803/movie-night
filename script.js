


// Stores all movie information used throughout the page
const movies = [
    // ACTION
    {
        title: "John Wick",
        genre: "action",
        year: 2014,
        rating: 7.4,
        description: "An ex-hitman comes out of retirement to track down the gangsters who took everything from him.",
        image: "images/john-wick-poster.png",
    },

    {
        title: "Saving Private Ryan",
        genre: "action",
        year: 1998,
        rating: 8.6,
        description: "A group of American soldiers searches for a paratrooper behind enemy lines during World War II.",
        image: "images/saving-private-ryan-poster.jpg",
    },

    {
        title: "Transformers",
        genre: "action",
        year: 2007,
        rating: 7.1,
        description: "An ancient war between two races of alien robots reaches Earth.",
        image: "images/transformers-poster.webp",
    },

    {
        title: "Die Hard",
        genre: "action",
        year: 1988,
        rating: 8.2,
        description: "A New York police officer battles terrorists who take over a Los Angeles skyscraper.",
        image: "images/die-hard-poster.webp",
    },

    {
        title: "The Terminator",
        genre: "action",
        year: 1984,
        rating: 8.1,
        description: "A cyborg assassin is sent back in time to kill the mother of a future resistance leader.",
        image: "images/the-terminator-poster.webp",
    },

    {
        title: "The Dark Knight",
        genre: "action",
        year: 2008,
        rating: 9.0,
        description: "Batman faces a criminal mastermind who plunges Gotham City into chaos.",
        image: "images/the-dark-knight-poster.webp",
    },

    // HORROR
    {
        title: "Sinners",
        genre: "horror",
        year: 2025,
        rating: 7.5,
        description: "Twin brothers return to their hometown hoping for a fresh start, only to encounter a sinister supernatural force.",
        image: "images/sinners-poster.avif",
    },

    {
        title: "An American Werewolf in London",
        genre: "horror",
        year: 1981,
        rating: 7.5,
        description: "An American backpacker in England is attacked by a werewolf and begins experiencing terrifying changes.",
        image: "images/an-american-werewolf-in-london.webp",
    },

    {
        title: "V/H/S",
        genre: "horror",
        year: 2012,
        rating: 5.8,
        description: "A group of criminals discovers a collection of disturbing videotapes while searching an abandoned house.",
        image: "images/v-h-s-poster.jpg",
    },

    {
        title: "28 Days Later",
        genre: "horror",
        year: 2002,
        rating: 7.5,
        description: "A man awakens from a coma to find Britain devastated by a highly contagious virus that causes violent rage.",
        image: "images/28-days-later-poster.jpg",
    },

    {
        title: "As Above, So Below",
        genre: "horror",
        year: 2014,
        rating: 6.3,
        description: "A group of explorers ventures into the catacombs beneath Paris and encounters increasingly terrifying phenomena.",
        image: "images/As-Above-So-Below-poster.jpg",
    },

    {
        title: "30 Days of Night",
        genre: "horror",
        year: 2007,
        rating: 6.6,
        description: "Vampires descend on an isolated Alaskan town during a month-long period without sunlight.",
        image: "images/30-days-night-poster.webp",
    },

    // CRIME
    {
        title: "Reservoir Dogs",
        genre: "crime",
        year: 1992,
        rating: 8.3,
        description: "A group of criminals begins to suspect that one of them is an informant after a jewelry heist goes disastrously wrong.",
        image: "images/reservoir-dogs-poster.webp",
    },

    {
        title: "The Departed",
        genre: "crime",
        year: 2006,
        rating: 8.5,
        description: "An undercover officer and a criminal informant attempt to uncover each other's identities within the Boston police and organized crime.",
        image: "images/the-departed-poster.webp",
    },

    {
        title: "Goodfellas",
        genre: "crime",
        year: 1990,
        rating: 8.7,
        description: "A young man rises through the ranks of organized crime and experiences the rewards and consequences of life in the mob.",
        image: "images/goodfellas-poster.webp",
    },

    {
        title: "City of God",
        genre: "crime",
        year: 2002,
        rating: 8.6,
        description: "Two young men take different paths while growing up amid escalating gang violence in a neighborhood of Rio de Janeiro.",
        image: "images/city-of-god-poster.png",
    },

    {
        title: "Training Day",
        genre: "crime",
        year: 2001,
        rating: 7.8,
        description: "A rookie police officer spends a day with a corrupt narcotics detective whose methods become increasingly dangerous.",
        image: "images/training-day-poster.webp",
    },

    {
        title: "Menace II Society",
        genre: "crime",
        year: 1993,
        rating: 7.5,
        description: "A young man growing up in Los Angeles struggles to escape the violence and crime surrounding him.",
        image: "images/menace-ii-society-poster.webp",
    },

    // DRAMA
    {
        title: "No Country for Old Men",
        genre: "drama",
        year: 2007,
        rating: 8.2,
        description: "A man discovers the aftermath of a drug deal and takes a case of money, drawing the attention of a relentless killer.",
        image: "images/no-country-for-old-men-poster.webp",
    },

    {
        title: "Se7en",
        genre: "drama",
        year: 1995,
        rating: 8.6,
        description: "Two detectives hunt a serial killer who bases his murders on the seven deadly sins.",
        image: "images/se7en-poster.webp",
    },

    {
        title: "Brokeback Mountain",
        genre: "drama",
        year: 2005,
        rating: 7.7,
        description: "Two cowboys develop a complicated relationship that continues across decades despite the lives they build apart.",
        image: "images/brokeback-mountain-poster.webp",
    },

    {
        title: "Dances with Wolves",
        genre: "drama",
        year: 1990,
        rating: 8.0,
        description: "A Civil War soldier stationed on the frontier forms a close relationship with a Lakota community.",
        image: "images/dances-with-wolves-poster.webp",
    },

    {
        title: "Rocky",
        genre: "drama",
        year: 1976,
        rating: 8.1,
        description: "A struggling Philadelphia boxer receives an unexpected opportunity to fight the heavyweight champion.",
        image: "images/rocky-poster.webp",
    },

    {
        title: "Gone Girl",
        genre: "drama",
        year: 2014,
        rating: 8.1,
        description: "A man becomes the focus of suspicion and intense media attention after his wife mysteriously disappears.",
        image: "images/gone-girl-poster.webp",
    },

    // COMEDY
    {
        title: "Friday",
        genre: "comedy",
        year: 1995,
        rating: 7.2,
        description: "Two friends spend an eventful Friday in their Los Angeles neighborhood while trying to solve a problem with a local drug dealer.",
        image: "images/friday-poster.webp",
    },

    {
        title: "White Chicks",
        genre: "comedy",
        year: 2004,
        rating: 5.8,
        description: "Two FBI agents go undercover as wealthy socialites while protecting a pair of sisters from a kidnapping plot.",
        image: "images/white-chicks.webp",
    },

    {
        title: "Rush Hour",
        genre: "comedy",
        year: 1998,
        rating: 7.0,
        description: "A Hong Kong detective and a fast-talking Los Angeles police officer reluctantly team up to rescue a kidnapped girl.",
        image: "images/rush-hour-poster.webp",
    },

    {
        title: "Ted",
        genre: "comedy",
        year: 2012,
        rating: 6.9,
        description: "A man's childhood wish brings his teddy bear to life, creating an unusual friendship that follows them into adulthood.",
        image: "images/ted-poster.webp",
    },

    {
        title: "Taxi",
        genre: "comedy",
        year: 2004,
        rating: 4.6,
        description: "A reckless New York cab driver teams up with a clumsy police detective to pursue a group of bank robbers.",
        image: "images/taxi-poster.webp",
    },

    {
        title: "She's the Man",
        genre: "comedy",
        year: 2006,
        rating: 6.4,
        description: "A teenage girl disguises herself as her twin brother to join a boys' soccer team and prove her abilities.",
        image: "images/she's-the-man-poster.webp",
    },
]


// Creates the information and poster for the featured movie
const featuredInfo = document.createElement("div");
featuredInfo.classList.add("featured-info");

const title = document.createElement("h3");
title.textContent = movies[0].title;

const featuredMovie = document.getElementById("featured-movie");
featuredInfo.appendChild(title);

const year = document.createElement("p");
year.textContent = movies[0].year;

featuredInfo.appendChild(year);

const rating = document.createElement("p");
rating.textContent = "Rating: " + movies[0].rating;

featuredInfo.appendChild(rating);

const description = document.createElement("p");
description.textContent = movies[0].description;

featuredInfo.appendChild(description);

const genre = document.createElement("p");
genre.textContent = "Genre: " + movies[0].genre;

featuredInfo.appendChild(genre);

const poster = document.createElement("img");
poster.src = movies[0].image;
poster.alt = movies[0].title + "poster";

poster.classList.add("movie-poster");

featuredMovie.appendChild(featuredInfo);
featuredMovie.appendChild(poster);


// Gets the container where all genre sections will be displayed
const movieResults = document.getElementById("movie-results");


// Creates the Action section and its carousel controls
const actionSection = document.createElement("div");
actionSection.classList.add("genre-section");
actionSection.id = "action";

const actionTitle = document.createElement("h3");
actionTitle.textContent = "ACTION";

actionSection.appendChild(actionTitle);

const actionRow = document.createElement("div");
actionRow.classList.add("movie-row");

actionSection.appendChild(actionRow);

const actionNext = document.createElement("button");
actionNext.classList.add("carousel-button", "next-button");
actionNext.textContent = ">";
actionSection.appendChild(actionNext);

const actionPrevious = document.createElement("button");
actionPrevious.classList.add("carousel-button", "previous-button");
actionPrevious.textContent = "<";
actionSection.appendChild(actionPrevious);


// Creates the Horror section and its carousel controls
const horrorSection = document.createElement("div");
horrorSection.classList.add("genre-section");
horrorSection.id = "horror";

const horrorTitle = document.createElement("h3");
horrorTitle.textContent = "HORROR";

horrorSection.appendChild(horrorTitle);

const horrorRow = document.createElement("div");
horrorRow.classList.add("movie-row");

horrorSection.appendChild(horrorRow);

const horrorNext = document.createElement("button");
horrorNext.classList.add("carousel-button", "next-button");
horrorNext.textContent = ">";
horrorSection.appendChild(horrorNext);

horrorPrevious = createCarouselButton("<", "previous-button");
horrorSection.appendChild(horrorPrevious);

setupCarousel(horrorNext, horrorPrevious, horrorRow);


// Creates the Crime section and its carousel controls
const crimeSection = document.createElement("div");
crimeSection.classList.add("genre-section");
crimeSection.id = "crime";

const crimeTitle = document.createElement("h3");
crimeTitle.textContent = "CRIME";

crimeSection.appendChild(crimeTitle);

const crimeRow = document.createElement("div");
crimeRow.classList.add("movie-row");

crimeSection.appendChild(crimeRow);

const crimeNext = document.createElement("button");
crimeNext.classList.add("carousel-button", "next-button");
crimeNext.textContent = ">";
crimeSection.appendChild(crimeNext);

crimePrevious = createCarouselButton("<", "previous-button");
crimeSection.appendChild(crimePrevious);

setupCarousel(crimeNext, crimePrevious, crimeRow);


// Creates the Drama section and its carousel controls
const dramaSection = document.createElement("div");
dramaSection.classList.add("genre-section");
dramaSection.id = "drama";

const dramaTitle = document.createElement("h3");
dramaTitle.textContent = "DRAMA";

dramaSection.appendChild(dramaTitle);

const dramaRow = document.createElement("div");
dramaRow.classList.add("movie-row");

dramaSection.appendChild(dramaRow);

const dramaNext = document.createElement("button");
dramaNext.classList.add("carousel-button", "next-button");
dramaNext.textContent = ">";
dramaSection.appendChild(dramaNext);

dramaPrevious = createCarouselButton("<", "previous-button");
dramaSection.appendChild(dramaPrevious);

setupCarousel(dramaNext, dramaPrevious, dramaRow);


// Creates the Comedy section and its carousel controls
const comedySection = document.createElement("div");
comedySection.classList.add("genre-section");
comedySection.id = "comedy";

const comedyTitle = document.createElement("h3");
comedyTitle.textContent = "COMEDY";

comedySection.appendChild(comedyTitle);

const comedyRow = document.createElement("div");
comedyRow.classList.add("movie-row");

comedySection.appendChild(comedyRow);

const comedyNext = document.createElement("button");
comedyNext.classList.add("carousel-button", "next-button");
comedyNext.textContent = ">";
comedySection.appendChild(comedyNext);

comedyPrevious = createCarouselButton("<", "previous-button");
comedySection.appendChild(comedyPrevious);

setupCarousel(comedyNext, comedyPrevious, comedyRow);


// Creates a reusable previous or next carousel button
function createCarouselButton(symbol, buttonClass) {
    const button = document.createElement("button");
    button.classList.add("carousel-button", buttonClass);
    button.textContent = symbol;

    return button;
};


// Adds scrolling behavior to the next and previous carousel buttons
function setupCarousel(nextButton, previousButton, movieRow) {
    nextButton.addEventListener("click", function() {
        movieRow.scrollBy({
            left: 280,
            behavior: "smooth"
        });
    });

    previousButton.addEventListener("click", function() {
        movieRow.scrollBy({
            left: -280,
            behavior: "smooth"
        });
    });
};


// Adds carousel scrolling behavior to the Action buttons
actionNext.addEventListener("click", function() {
    actionRow.scrollBy({
        left: 280,
        behavior: "smooth"
    });
});

actionPrevious.addEventListener("click", function() {
    actionRow.scrollBy({
        left: -280,
        behavior: "smooth"
    });
});


// Creates a card for every movie in the movies array
for (let i = 0; i < movies.length; i++) {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    const cardTitle = document.createElement("h3");
    cardTitle.textContent = movies[i].title;

    const cardYear = document.createElement("p");
    cardYear.textContent = movies[i].year;

    const cardRating = document.createElement("p");
    cardRating.textContent = movies[i].rating;

    const cardDescription = document.createElement("p");
    cardDescription.classList.add("card-description");
    cardDescription.textContent = movies[i].description;

    const cardGenre = document.createElement("p");
    cardGenre.textContent = movies[i].genre;

    const cardPoster = document.createElement("img");
    cardPoster.src = movies[i].image;
    cardPoster.alt = movies[i].title + "poster";
    cardPoster.classList.add("card-poster");

    const cardMeta = document.createElement("div");
    cardMeta.classList.add("card-meta");

    cardMeta.appendChild(cardYear);
    cardMeta.appendChild(cardGenre);
    cardMeta.appendChild(cardRating);

    movieCard.appendChild(cardPoster);
    movieCard.appendChild(cardTitle);
    movieCard.appendChild(cardMeta);
    movieCard.appendChild(cardDescription);

    // Places each movie card into its correct genre row
    if (movies[i].genre === "action") {
        actionRow.appendChild(movieCard);
    }
    else if (movies[i].genre === "horror") {
        horrorRow.appendChild(movieCard);
    }
    else if (movies[i].genre === "crime") {
        crimeRow.appendChild(movieCard);
    }
    else if (movies[i].genre === "drama") {
        dramaRow.appendChild(movieCard);
    }
    else if (movies[i].genre === "comedy") {
        comedyRow.appendChild(movieCard);
    }
}


// Adds each completed genre section to the movie results area
movieResults.appendChild(actionSection);
movieResults.appendChild(horrorSection);
movieResults.appendChild(crimeSection);
movieResults.appendChild(dramaSection);
movieResults.appendChild(comedySection);


// Gets the movie cards, search box, and filter menus from the page
const movieCards = document.querySelectorAll(".movie-card");
const movieSearch = document.getElementById("movie-search");
const searchForm = document.getElementById("search-form");
const genreFilter = document.getElementById("genre-filter");
const ratingFilter = document.getElementById("rating-filter");
const yearFilter = document.getElementById("year-filter");


// Filters the movies when the search form is submitted
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterMovies();

    movieResults.scrollIntoView({
        behavior: "smooth"
    });
});


// Updates the displayed movies whenever a search or filter value changes
movieSearch.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);
ratingFilter.addEventListener("change", filterMovies);
yearFilter.addEventListener("change", filterMovies);


// Clears the search box and resets all filters
const clearFilters = document.getElementById("clear-filters");

clearFilters.addEventListener("click", function() {
    movieSearch.value = "";
    genreFilter.value = "";
    ratingFilter.value = "";
    yearFilter.value = "";

    filterMovies();
});


// Checks every movie against the search and selected filters
function filterMovies() {
    const searchValue = movieSearch.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    const selectedRating = Number(ratingFilter.value);
    const selectedYear = Number(yearFilter.value);

    // Keeps track of how many movies still match the filters
    let visibleMovies = 0;

    for (let i = 0; i < movies.length; i++) {
        const movieTitle = movies[i].title.toLowerCase();
        const matchesSearch = movieTitle.includes(searchValue);

        const matchesGenre = movies[i].genre === selectedGenre || selectedGenre === "";

        const matchesRating = movies[i].rating >= selectedRating;

        const matchesYear = selectedYear === 0 ||
        (movies[i].year >= selectedYear && movies[i].year < selectedYear + 10);

        if (matchesSearch && matchesGenre && matchesRating && matchesYear) {
            movieCards[i].style.display = "block";
            visibleMovies++;
        }
        else {
            movieCards[i].style.display = "none";
        }
    }

    // Shows a message if no movies match the current search and filters
    const noResults = document.getElementById("no-results");

    if (visibleMovies === 0) {
        noResults.style.display = "block";
    }
    else {
        noResults.style.display = "none";
    }
}
