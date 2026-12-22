const API_URL = "https://discover-massage-backend.onrender.com/api/contact";

export async function saveContact(contact) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return await response.json();

  //   const data = await response.json();

  //   return data;
}

export async function getContacts() {
  try {
    const token = localStorage.getItem("token");

    console.log("Token exists:", !!token);
    console.log("Token length:", token?.length);

    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/admin-login";
      return [];
    }

    if (!response.ok) {
      throw new Error("Failed to fetch contacts");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log("Error:", error.message);
    return [];
  }
}

export async function deleteContact(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete contact");
  }

  return true;
}
