let movie_input = document.getElementById("movie-input");
let search_button = document.getElementById("search-button");
let movie_results = document.getElementById("movie-results");

async function getting_Api() {
    // Get the movie title from the input
    const movieTitle = movie_input.value;

    // Fetch data from the OMDb API using the movie title
    let api = await fetch(`http://www.omdbapi.com/?t=${encodeURIComponent(movieTitle)}&apikey=74fdc294`);
    
    // Parse the JSON response
    let api_result = await api.json();

    console.log(api_result); // Log the entire API response for debugging

    // Check if the movie was found
    if (api_result.Response === "True") {
        // Display movie details
        movie_results.innerHTML = `
            <h2>${api_result.Title}</h2>
            <p><strong>Year:</strong> ${api_result.Year}</p>
            <p><strong>Genre:</strong> ${api_result.Genre}</p>
            <p><strong>Director:</strong> ${api_result.Director}</p>
            <img src="${api_result.Poster}" alt="${api_result.Title} poster">

        `;
    } else {
        // Display error message
        movie_results.innerHTML = `<p>${api_result.Error}</p>`;
    }
    movieTitle="";
}

// Add click event listener to the search button
search_button.addEventListener("click", () => {
    getting_Api();
});
