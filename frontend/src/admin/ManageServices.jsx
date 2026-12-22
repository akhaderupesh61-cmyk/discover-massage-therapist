import { useEffect, useState } from "react";
import {
  getServices,
  deleteService,
} from "../services/serviceAPI";

export default function ManageServices() {
  const [services, setServices] = useState([]);

  async function loadServices() {
    try {
      const data = await getServices();
      setServices(data);
    } catch (error) {
      console.error("Failed to load services:", error);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      await deleteService(id);
      loadServices();
      alert("Service deleted successfully!");
    } catch (error) {
      alert("Failed to delete service.");
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Services</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Image</th>
              <th className="border p-3">Service Name</th>
              <th className="border p-3">60 Min</th>
              <th className="border p-3">90 Min</th>
              <th className="border p-3">120 Min</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {services.map((service) => (
              <tr key={service.id}>
                <td className="border p-3">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-16 h-12 object-cover rounded"
                  />
                </td>

                <td className="border p-3">{service.name}</td>
                <td className="border p-3">₹{service.price60}</td>
                <td className="border p-3">₹{service.price90}</td>
                <td className="border p-3">₹{service.price120}</td>

                <td className="border p-3">
                  {service.active ? "Active" : "Inactive"}
                </td>

                <td className="border p-3">
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {services.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center p-5">
                  No services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}