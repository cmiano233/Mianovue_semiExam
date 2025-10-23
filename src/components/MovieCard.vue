<template>
  <div class="col-md-4">
    <div class="card mb-4">
      <div class="card-body">
        <h5 class="card-title">{{ movie.title }} ({{ movie.year }})</h5>
        <p class="card-text">{{ movie.description }}</p>
        <button
          class="btn btn-danger"
          @click="$emit('deleteMovie', movie.id)"
        >
          Delete
        </button>
        <router-link class="btn btn-secondary mt-2" :to="'/movie/' + movie.id">
          Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MovieCard',
  props: {
    movie: Object
  }
};
</script>

<style scoped>

</style>
