import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api } from '~/api';

export const useFilmStore = defineStore('film', () => {
    const films = ref([]);
    const loading = ref(false);

const fetchFilms = async () => {
    try {
        const res = await api.get('/films');
        films.value = res.data.films || []; 
    } catch (error) {
        console.error('Ошибка загрузки:', error);
        films.value = [];
    }
}

    return {
        films,
        loading,
        fetchFilms,
    }
});