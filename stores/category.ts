import { ref } from 'vue';
import { defineStore} from 'pinia'
import { api } from '~/api';

export const useCategoryStore = defineStore('category', () => {
    const categories = ref([]);

    const fetchCategories = async () => {
        const res = await api.get('/categories');
        categories.value = res.data.categories
    }

    return {
        categories,
        fetchCategories,
    }
});