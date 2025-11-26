// services/api.js
const API_KEY = '13a9726e';
const BASE_URL = 'https://www.omdbapi.com/';

// Default movies (like "popular") – we fake it with a common search term
export const getPopularMovies = async () => {
 const response = await fetch(`${BASE_URL}?s=marvel&apikey=${API_KEY}`);
 const data = await response.json();

 // OMDb returns { Search: [...], totalResults, Response }
 return data.Search || [];
};

export const searchMovies = async (query) => {
 const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
 const data = await response.json();

 if (data.Response === "True") {
  return data.Search; // array of movies
 } else {
  // when no result: { Response: "False", Error: "Movie not found!" }
  return [];
 }
};
