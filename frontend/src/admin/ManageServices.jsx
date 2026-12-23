import { useEffect, useState } from "react";
import {
  getServices,
  addService,
  updateService,
  deleteService,
} from "../services/serviceAPI";

import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Image as ImageIcon,
  Clock,
  IndianRupee,
  Flower2,
  LoaderCircle,
} from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  image: "",
  price60: "",
  price90: "",
  price120: "",
  active: true,
};

const inputClass =
  "w-full bg-white text-[#3D332D] border border-[#DED2C5] rounded-xl px-4 py-3 outline-none focus:border-[#A87952] focus:ring-2 focus:ring-[#A87952]/20 placeholder:text-[#A89B90] transition";

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadServices() {
    try {
      setLoading(true);
      setError("");

      const data = await getServices();
      setServices(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load services. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleAdd() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
    setError("");
  }

  function handleEdit(service) {
    setForm({
      name: service.name || "",
      description: service.description || "",
      image: service.image || "",
      price60: service.price60 ?? "",
      price90: service.price90 ?? "",
      price120: service.price120 ?? "",
      active: service.active,
    });

    setEditingId(service.id);
    setShowForm(true);
    setError("");
  }

  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const serviceData = {
      ...form,
      price60: Number(form.price60),
      price90: Number(form.price90),
      price120: Number(form.price120),
    };

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        await updateService(editingId, serviceData);
        alert("Service updated successfully!");
      } else {
        await addService(serviceData);
        alert("Service added successfully!");
      }

      handleCancel();
      await loadServices();
    } catch (err) {
      console.error(err);
      setError(
        "Failed to save service. Please check your details and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?",
    );

    if (!confirmed) return;

    try {
      await deleteService(id);
      await loadServices();
      alert("Service deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete service.");
    }
  }

  return (
    <section className="min-h-screen bg-[#FAF7F2] p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-[#A87952] mb-2">
            <Flower2 size={20} />
            <span className="text-sm font-medium tracking-wider uppercase">
              Discover Massage Therapist
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-semibold text-[#3D332D]">
            Manage Services
          </h1>

          <p className="text-[#88796D] mt-2">
            Add, update and manage your massage services.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-[#8B6246] hover:bg-[#704B34] text-white px-5 py-3 rounded-xl transition shadow-sm"
        >
          <Plus size={19} />
          Add Service
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
          {error}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E8DED2] rounded-2xl p-5 md:p-8 mb-8 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-[#3D332D]">
                {editingId !== null ? "Edit Service" : "Add New Service"}
              </h2>

              <p className="text-sm text-[#88796D] mt-1">
                Enter your massage service details below.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCancel}
              className="p-2 rounded-full hover:bg-[#F5EEE6] text-[#705B4C]"
              aria-label="Close form"
            >
              <X size={22} />
            </button>
          </div>

          {/* Service Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#59483B] mb-2">
              Service Name *
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter service name"
              className={inputClass}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#59483B] mb-2">
              Description *
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter service description"
              rows={4}
              className={`${inputClass} resize-y`}
              required
            />
          </div>

          {/* Image URL */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-medium text-[#59483B] mb-2">
              <ImageIcon size={17} />
              Service Image URL *
            </label>

            <input
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={inputClass}
              required
            />

            {form.image && (
              <div className="mt-3">
                <img
                  src={form.image}
                  alt="Service preview"
                  className="w-full max-w-xs h-40 object-cover rounded-xl border border-[#E8DED2]"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-[#59483B] mb-3">
              <IndianRupee size={17} />
              Service Pricing
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-[#88796D] mb-2">
                  60 Minutes Price (₹)
                </label>

                <input
                  name="price60"
                  type="number"
                  min="0"
                  value={form.price60}
                  onChange={handleChange}
                  placeholder="1000"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-[#88796D] mb-2">
                  90 Minutes Price (₹)
                </label>

                <input
                  name="price90"
                  type="number"
                  min="0"
                  value={form.price90}
                  onChange={handleChange}
                  placeholder="1200"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-[#88796D] mb-2">
                  120 Minutes Price (₹)
                </label>

                <input
                  name="price120"
                  type="number"
                  min="0"
                  value={form.price120}
                  onChange={handleChange}
                  placeholder="1800"
                  className={inputClass}
                  required
                />
              </div>
            </div>
          </div>

          {/* Active Status */}
          <div className="bg-[#FAF7F2] border border-[#E8DED2] rounded-xl p-4 mb-6">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-[#3D332D]">Service Status</p>

                <p className="text-sm text-[#88796D]">
                  Enable this service to display it on the website.
                </p>
              </div>

              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
                className="w-5 h-5 accent-[#8B6246] cursor-pointer"
              />
            </label>
          </div>

          {/* Form Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 bg-[#8B6246] hover:bg-[#704B34] disabled:opacity-60 text-white px-6 py-3 rounded-xl transition"
            >
              {saving ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Service"
                  : "Save Service"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center justify-center gap-2 bg-[#F1E9DF] hover:bg-[#E8DED2] text-[#59483B] px-6 py-3 rounded-xl transition"
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Services Table */}
      <div className="bg-white border border-[#E8DED2] rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 md:p-6 border-b border-[#E8DED2]">
          <h2 className="text-lg font-semibold text-[#3D332D]">
            All Services ({services.length})
          </h2>

          <p className="text-sm text-[#88796D] mt-1">
            Manage your available massage services.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 p-12 text-[#8B6246]">
            <LoaderCircle size={22} className="animate-spin" />
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="text-center p-12 text-[#88796D]">
            <Flower2 size={35} className="mx-auto mb-3 text-[#A87952]" />
            <p>No services found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F5EEE6] text-[#59483B]">
                <tr>
                  <th className="p-4 font-medium">Image</th>
                  <th className="p-4 font-medium">Service Name</th>
                  <th className="p-4 font-medium">60 Min</th>
                  <th className="p-4 font-medium">90 Min</th>
                  <th className="p-4 font-medium">120 Min</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EEE5DC]">
                {services.map((service) => (
                  <tr
                    key={service.id}
                    className="hover:bg-[#FAF7F2] transition"
                  >
                    <td className="p-4">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-20 h-14 object-cover rounded-lg border border-[#E8DED2]"
                      />
                    </td>

                    <td className="p-4">
                      <p className="font-medium text-[#3D332D]">
                        {service.name}
                      </p>

                      <p className="text-xs text-[#88796D] mt-1">
                        ID: {service.id}
                      </p>
                    </td>

                    <td className="p-4 text-[#59483B]">₹{service.price60}</td>

                    <td className="p-4 text-[#59483B]">₹{service.price90}</td>

                    <td className="p-4 text-[#59483B]">₹{service.price120}</td>

                    <td className="p-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          service.active
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {service.active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(service)}
                          className="flex items-center gap-1 bg-[#F1E9DF] hover:bg-[#E8DED2] text-[#704B34] px-3 py-2 rounded-lg transition text-sm"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(service.id)}
                          className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg transition text-sm"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
