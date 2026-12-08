const API_BASE_URL = "http://localhost:3000/api";

async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, options);

    let result;
    try {
        result = await response.json();
    } catch {
        throw new Error("Server returned an invalid response.");
    }

    if (!response.ok || !result.success) {
        throw new Error(result.message ?? "Request failed.");
    }

    return result;
}

export function loadOpenedCalendarFields() {
    return request("/calendar/opened");
}

export function openCalendarField(fieldNumber) {
    return request(`/calendar/${fieldNumber}/open`, {
        method: "POST",
    });
}