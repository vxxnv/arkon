
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = `Ошибка ${response.status}: ${response.statusText}`;
    try {
      const errorData = await response.json();
      if (errorData.error) errorMessage = errorData.error;
    } catch (e) {
    }
    throw new Error(errorMessage);
  }
  
  if (response.status === 204) {
    return null as T;
  }
  
  return response.json();
}