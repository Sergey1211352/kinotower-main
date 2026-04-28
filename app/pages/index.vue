<template>
  <div class="py-4">
    <div class="d-flex gap-2 mb-4 overflow-auto pb-2">
      <select class="form-select w-auto">
        <option value="">Genre</option>
        <option v-for="cat in categoryStore.categories" :key="cat.id" :value="cat.id">
          {{ cat.name }}
        </option>
      </select>

      <select class="form-select w-auto">
        <option value="">Country</option>
        <option v-for="country in countryStore.countries" :key="country.id" :value="country.id">
          {{ country.name }}
        </option>
      </select>

      <button v-for="btn in ['NAME', 'YEAR', 'RATING', '||', 'RESET']" :key="btn" class="btn btn-dark btn-sm">
        {{ btn }}
      </button>
    </div>

    <div class="row g-4 mb-5" v-if="filmStore.films && filmStore.films.length">
      <div class="col-12 col-md-4" v-for="film in filmStore.films" :key="film.id">
        <div class="card h-100 border-dark">
          
          <div class="bg-light border-bottom d-flex justify-content-center align-items-center" style="height: 250px; overflow: hidden;">
            <img 
              v-if="film.link_img" 
              :src="film.link_img" 
              class="w-100 h-100" 
              style="object-fit: cover;"
            />
            <div v-else class="text-center text-muted">
              <div class="rounded-circle bg-secondary-subtle p-4 mb-2 mx-auto" style="width: 50px;"></div>
              <small>No poster</small>
            </div>
          </div>

          <div class="card-body">
            <h5 class="fw-bold mb-1">{{ film.name }}</h5>
            <small class="d-block text-muted mb-1">
              Rating: {{ film.ratingAvg ? parseFloat(film.ratingAvg).toFixed(1) : '0' }}
            </small>
            <small class="d-block text-muted mb-2">
              {{ film.year_of_issue }} | {{ film.duration }} min
            </small>
            
            <p class="small text-secondary mb-3">
              {{ film.categories && film.categories.length ? film.categories.map(c => c.name).join(', ') : 'No genres' }}
            </p>
            
            <button class="btn btn-dark btn-sm px-4">VIEW</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p>Загрузка фильмов или список пуст...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useCategoryStore } from '~~/stores/category';
import { useCountryStore } from '~~/stores/country';
import { useFilmStore } from '~~/stores/films';

const categoryStore = useCategoryStore();
const countryStore = useCountryStore();
const filmStore = useFilmStore();

onMounted(async () => {
  // Вызываем всё параллельно
  await Promise.all([
    categoryStore.fetchCategories(),
    countryStore.fetchCountries(),
    filmStore.fetchFilms()
  ]);
});
</script>