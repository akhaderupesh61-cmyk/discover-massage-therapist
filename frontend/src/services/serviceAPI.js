const API_URL = "http://localhost:8080/api/services";

export async function getServices() {
  const response = await fetch(API_URL);

  const data = await response.json();

  return data;
}
