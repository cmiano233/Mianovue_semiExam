<template>
  <div class="container mt-4">
    <h3>Your Movie Watchlist</h3>
    <div v-if="movies.length === 0" class="alert alert-info">
      Your watchlist is empty!
    </div>
    <div class="row">
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
        @deleteMovie="deleteMovie"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import MovieCard from '../components/MovieCard.vue';

export default {
  name: 'HomeView',
  components: {
    MovieCard
  },
  setup() {
    const movies = ref([]);

    onMounted(() => {
      const storedMovies = JSON.parse(localStorage.getItem('movies')) || [];
      movies.value = storedMovies;
    });

    const deleteMovie = (id) => {
      movies.value = movies.value.filter(movie => movie.id !== id);
      localStorage.setItem('movies', JSON.stringify(movies.value));
    };

    return {
      movies,
      deleteMovie
    };
  }
};
</script>

<style scoped>
/* Custom Home styling */
</style>
