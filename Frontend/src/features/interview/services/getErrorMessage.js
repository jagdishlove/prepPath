/**
 * @description read a user friendly message from a failed API call.
 */
export const getErrorMessage = async (error, fallback) => {
    if (!error.response) {
        return "Cannot reach the server. Please check your connection."
    }

    let data = error.response.data

    // file downloads return their error body as a Blob
    if (data instanceof Blob) {
        try {
            data = JSON.parse(await data.text())
        } catch {
            data = null
        }
    }

    return data?.message || fallback
}
