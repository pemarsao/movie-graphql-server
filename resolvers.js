import fetch from "node-fetch";

const API_URL = "https://codeflix-api.vercel.app";

const resolvers = {
  Query: {
    async movies() {
      const response = await fetch(`${API_URL}/movies`);
      const movies = await response.json();
      return movies;
    },
    async movie(_, { id }) {
      const response = await fetch(`${API_URL}/movies/${id}`);
      const movie = await response.json();
      return movie;
    },
    async featuredMovies() {
        const response = await fetch(`${API_URL}/featured`);
        const featuredMovies = await response.json();
        return featuredMovies;
    },
    async moviesByGenre(_, { genre, limit }) {
        let url = new URL(`${API_URL}/movies`);
        url.searchParams.append('genres_like', genre);

        if (limit) {
            url.searchParams.append('_limit', limit);
        }

        const response = await fetch(url.toString());
        
        if (!response.ok) {
            throw new Error(`Failed to fetch movies by genre: ${response.statusText}`);
        }

        const movies = await response.json();
        return movies;
    },
  },
}

export default resolvers;
