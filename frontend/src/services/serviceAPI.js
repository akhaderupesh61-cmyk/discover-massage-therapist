const API_URL = "https://discover-massage-backend.onrender.com/api/services";

export async function getServices() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch services");
  }

  return await response.json();
}

export async function addService(service) {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(service),
  });

  if (!response.ok) {
    throw new Error("Failed to add service");
  }

  return await response.json();
}

export async function updateService(id, service) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(service),
  });

  if (!response.ok) {
    throw new Error("Failed to update service");
  }

  return await response.json();
}

export async function deleteService(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete service");
  }

  return await response.text();
}
