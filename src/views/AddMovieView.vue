<template>
  <div class="container mt-4">
    <h3>Add a Movie</h3>
    <MovieForm />
  </div>
</template>

<script>
import MovieForm from '../components/MovieForm.vue';

export default {
  name: 'AddMovieView',
  components: {
    MovieForm
  }
};
</script>

<style scoped>
</style>
