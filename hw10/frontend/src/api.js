export function authHeaders() {
    return {Authorization: 'Bearer ' + localStorage.getItem('jwt')};
}

export function errorText(error) {
    const data = error.response?.data;
    if (typeof data === 'string' && data) {
        return data;
    }
    return data?.message || 'Request failed. Please try again.';
}
