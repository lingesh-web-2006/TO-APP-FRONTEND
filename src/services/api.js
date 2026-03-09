import axios from 'axios';

const API_BASE_URL = 'https://to-do-app-backend-production-bec5.up.railway.app/api/todos';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const todoService = {
    getAllTodos: async () => {
        const response = await api.get('');
        return response.data;
    },

    createTodo: async (todo) => {
        const response = await api.post('', todo);
        return response.data;
    },

    updateTodo: async (id, todo) => {
        const response = await api.put(`/${id}`, todo);
        return response.data;
    },

    deleteTodo: async (id) => {
        await api.delete(`/${id}`);
    }
};
