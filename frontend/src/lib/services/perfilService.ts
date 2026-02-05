// src/lib/services/perfilService.ts
const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Función auxiliar para manejar peticiones fetch con credenciales y errores que se puedan presentar
 */
async function apiFetch(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        // Importante para mantener la sesión de Spring Boot (HttpSession)
        credentials: 'include'
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Error en la petición al servidor');
    }

    return response.json();
}

export const perfilService = {
    // --- Catálogos para los Selects ---

    async getModalidades() {
        return apiFetch('/academico/modalidades');
    },

    async getCategorias() {
        return apiFetch('/academico/categorias');
    },

    async getJornadas() {
        return apiFetch('/academico/jornadas');
    },

    async getCiudades() {
        return apiFetch('/academico/ciudades');
    }
};