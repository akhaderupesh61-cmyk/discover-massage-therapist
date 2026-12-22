const API_URL = "https://discover-massage-backend.onrender.com/api/services";

export async function getServices() {
  const response = await fetch(API_URL);

  const data = await response.json();

  return data;
}
