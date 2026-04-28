import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api } from '~/api';

export const useCountryStore = defineStore('country', () => {
    const countries = ref([]);

    const fetchCountries = async () => {
        try {
            const res = await api.get('/countries');
            countries.value = res.data.countries;
        } catch (error) {
            console.error('Ошибка при загрузке стран:', error);
        }
    }

    return {
        countries,
        fetchCountries,
    }
});