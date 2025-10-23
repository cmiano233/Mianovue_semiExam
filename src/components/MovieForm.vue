<template>
  <form @submit.prevent="submitForm">
    <div class="mb-3">
      <label for="title" class="form-label">Movie Title</label>
      <input
        type="text"
        class="form-control"
        id="title"
        v-model="newMovie.title"
        required
      />
    </div>
    <div class="mb-3">
      <label for="year" class="form-label">Release Year</label>
      <input
        type="number"
        class="form-control"
        id="year"
        v-model="newMovie.year"
        required
      />
    </div>
    <div class="mb-3">
      <label for="description" class="form-label">Description</label>
      <textarea
        class="form-control"
        id="description"
        v-model="newMovie.description"
      ></textarea>
    </div>
    <button type="submit" class="btn btn-primary">Add Movie</button>
  </form>
</template>

<script>
import { ref } from 'vue';
import Movie from '../models/Movie'; 

export default {
  name: 'MovieForm',
  setup() {
    const newMovie = ref(new Movie('', '', ''));

    const submitForm = () => {
     
      const storedMovies = JSON.parse(localStorage.getItem('movies')) || [];
      storedMovies.push(newMovie.value);
      localStorage.setItem('movies', JSON.stringify(storedMovies));

     
      newMovie.value = new Movie('', '', '');
    };

    return {
      newMovie,
      submitForm
    };
  }
};
</script>

<style scoped>
/* Custom styling for the form */
</style>
