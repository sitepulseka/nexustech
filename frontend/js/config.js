const API_BASE_URL = "https://nexustech-1-nwow.onrender.com";

const API = {
    BASE_URL: API_BASE_URL,

    HEALTH: `${API_BASE_URL}/api/v1/health`,

    DB_CHECK: `${API_BASE_URL}/api/v1/db-check`
};

window.NEXUSTECH_API = API;