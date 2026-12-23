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
  IndianRupee,
  Flower2,
  LoaderCircle,
  Sparkles,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  Search,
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
  "w-full bg-[#FCFAF7] text-[#3D332D] border border-[#E8DED2] rounded-xl px-4 py-3 outline-none focus:border-[#A87952] focus:ring-4 focus:ring-[#A87952]/10 placeholder:text-[#B4A79B] transition-all duration-300";

export default function ManageServices({ embedded = false }) {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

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

  function scrollToForm() {
    setTimeout(() => {
      document.getElementById("service-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  }

  function handleAdd() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
    setError("");
    scrollToForm();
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
    scrollToForm();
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
        "Failed to save service. Please check your details and try again."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?"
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

  const activeCount = services.filter((s) => s.active).length;
  const inactiveCount = services.length - activeCount;

  const filteredServices = services.filter((service) =>
    service.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      className={
        embedded
          ? "w-full py-2"
          : "min-h-screen bg-[#FAF7F2] p-4 sm:p-6 lg:p-9"
      }
    >
      <div className="max-w-[1500px] mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
          <div>
            {!embedded && (
              <div className="inline-flex items-center gap-2 text-[#A87952] bg-[#F0E5D9] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.15em] uppercase mb-4">
                <Sparkles size={14} />
                Discover Massage Therapist
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl font-semibold text-[#3D332D] tracking-tight">
              Manage Services
            </h1>

            <p className="text-[#88796D] mt-2 text-sm sm:text-base">
              Manage your wellness treatments and service offerings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadServices}
              disabled={loading}
              className="flex items-center justify-center gap-2 border border-[#DED2C5] bg-white hover:bg-[#F5EEE6] text-[#705B4C] px-4 py-3 rounded-xl transition-all duration-300 disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              onClick={handleAdd}
              className="group flex items-center justify-center gap-2 bg-[#8B6246] hover:bg-[#704B34] text-white px-6 py-3 rounded-xl shadow-lg shadow-[#8B6246]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Plus
                size={19}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
              Add Service
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="group bg-white border border-[#EAE0D6] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#88796D]">Total Services</p>
                <h2 className="text-3xl font-semibold text-[#3D332D] mt-2">
                  {services.length}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#F3E8DC] text-[#8B6246] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Flower2 size={23} />
              </div>
            </div>
          </div>

          <div className="group bg-white border border-[#EAE0D6] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#88796D]">Active Services</p>
                <h2 className="text-3xl font-semibold text-green-700 mt-2">
                  {activeCount}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckCircle2 size={23} />
              </div>
            </div>
          </div>

          <div className="group bg-white border border-[#EAE0D6] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#88796D]">Inactive Services</p>
                <h2 className="text-3xl font-semibold text-gray-600 mt-2">
                  {inactiveCount}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <EyeOff size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <form
            id="service-form"
            onSubmit={handleSubmit}
            className="bg-white border border-[#E8DED2] rounded-3xl p-5 sm:p-8 mb-8 shadow-lg shadow-[#594333]/5 scroll-mt-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="flex items-start justify-between gap-3 mb-8">
              <div>
                <div className="flex items-center gap-2 text-[#A87952] text-xs uppercase tracking-widest font-semibold mb-2">
                  <Sparkles size={15} />
                  Service Configuration
                </div>

                <h2 className="text-2xl font-semibold text-[#3D332D]">
                  {editingId !== null
                    ? "Edit Service"
                    : "Create New Service"}
                </h2>

                <p className="text-sm text-[#88796D] mt-2">
                  Fill in the details to manage your massage service.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="p-2.5 rounded-full bg-[#F7F1EA] hover:bg-[#EEE2D5] text-[#705B4C] transition-all hover:rotate-90 duration-300"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {/* Left side */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#59483B] mb-2">
                    Service Name *
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Swedish Massage"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#59483B] mb-2">
                    Description *
                  </label>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your massage service..."
                    rows={5}
                    className={`${inputClass} resize-y`}
                    required
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#59483B] mb-2">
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
                </div>
              </div>

              {/* Right side */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#59483B] mb-2">
                    Image Preview
                  </label>

                  <div className="relative w-full h-48 sm:h-56 bg-[#F5EEE6] rounded-2xl overflow-hidden border border-[#E8DED2]">
                    {form.image ? (
                      <img
                        src={form.image}
                        alt="Service preview"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-[#A87952]">
                        <ImageIcon size={35} />
                        <p className="text-sm mt-3">
                          Image preview will appear here
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#59483B] mb-3">
                    <IndianRupee size={17} />
                    Service Pricing
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { name: "price60", label: "60 Min", placeholder: "1000" },
                      { name: "price90", label: "90 Min", placeholder: "1500" },
                      { name: "price120", label: "120 Min", placeholder: "2000" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EEE5DC]"
                      >
                        <label className="block text-xs font-semibold text-[#88796D] mb-2">
                          {item.label}
                        </label>

                        <div className="flex items-center gap-1">
                          <span className="text-[#A87952] font-medium">₹</span>

                          <input
                            name={item.name}
                            type="number"
                            min="0"
                            value={form[item.name]}
                            onChange={handleChange}
                            placeholder={item.placeholder}
                            className="w-full min-w-0 bg-transparent outline-none text-[#3D332D] font-semibold"
                            required
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mt-7 bg-[#FAF7F2] border border-[#E8DED2] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#3D332D] font-semibold">
                  {form.active ? <Eye size={17} /> : <EyeOff size={17} />}
                  Service Visibility
                </div>

                <p className="text-xs sm:text-sm text-[#88796D] mt-1">
                  {form.active
                    ? "This service is visible on your website."
                    : "This service is hidden from your website."}
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="active"
                  checked={form.active}
                  onChange={handleChange}
                  className="sr-only peer"
                />

                <div className="w-12 h-6 bg-[#D8CEC4] rounded-full peer-checked:bg-[#8B6246] transition-colors duration-300 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:w-4 after:h-4 after:rounded-full after:transition-transform after:duration-300 peer-checked:after:translate-x-6" />
              </label>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-[#8B6246] hover:bg-[#704B34] disabled:opacity-60 text-white px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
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
                className="flex items-center justify-center gap-2 bg-[#F1E9DF] hover:bg-[#E8DED2] text-[#59483B] px-7 py-3.5 rounded-xl transition-all duration-300"
              >
                <X size={18} />
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Services List */}
        <div className="bg-white border border-[#E8DED2] rounded-3xl shadow-sm overflow-hidden">
          <div className="p-5 sm:p-7 border-b border-[#EEE5DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#3D332D]">
                All Services
                <span className="ml-2 text-sm font-medium text-[#A87952] bg-[#F5EEE6] px-3 py-1 rounded-full">
                  {services.length}
                </span>
              </h2>

              <p className="text-sm text-[#88796D] mt-2">
                Manage your available massage treatments.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A89B90]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services..."
                className="w-full bg-[#FAF7F2] border border-[#E8DED2] rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-[#A87952] focus:ring-4 focus:ring-[#A87952]/10 transition"
              />
            </div>
          </div>

          {/* Loading / Empty / Table */}
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 p-16 text-[#8B6246]">
              <LoaderCircle size={32} className="animate-spin" />
              <p className="text-sm">Loading your services...</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center p-14 text-[#88796D]">
              <Flower2 size={40} className="mx-auto mb-3 text-[#A87952]" />
              <p className="font-medium">
                {search ? "No matching services found." : "No services found."}
              </p>
              <p className="text-sm mt-1">
                {search
                  ? "Try another search."
                  : "Add your first massage service to get started."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F8F3ED] text-[#705B4C]">
                  <tr>
                    {["Service", "60 Min", "90 Min", "120 Min", "Status", "Actions"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="p-5 text-xs uppercase tracking-wider font-semibold"
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#EEE5DC]">
                  {filteredServices.map((service) => (
                    <tr
                      key={service.id}
                      className="group hover:bg-[#FCFAF7] transition-colors duration-300"
                    >
                      <td className="p-4 sm:p-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-16 h-14 object-cover rounded-xl border border-[#E8DED2] group-hover:scale-105 transition-transform duration-300"
                          />

                          <div>
                            <p className="font-semibold text-[#3D332D]">
                              {service.name}
                            </p>
                            <p className="text-xs text-[#A89B90] mt-1">
                              Service ID: {service.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="p-5 text-sm font-medium text-[#59483B]">
                        ₹{service.price60}
                      </td>

                      <td className="p-5 text-sm font-medium text-[#59483B]">
                        ₹{service.price90}
                      </td>

                      <td className="p-5 text-sm font-medium text-[#59483B]">
                        ₹{service.price120}
                      </td>

                      <td className="p-5">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                            service.active
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              service.active ? "bg-green-500" : "bg-gray-400"
                            }`}
                          />
                          {service.active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(service)}
                            className="flex items-center gap-1.5 bg-[#F1E9DF] hover:bg-[#E8D7C5] text-[#704B34] px-3 py-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5 text-sm"
                          >
                            <Pencil size={14} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(service.id)}
                            className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5 text-sm"
                          >
                            <Trash2 size={14} />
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

        {!embedded && (
          <p className="text-center text-xs text-[#A89B90] mt-7">
            Discover Massage Therapist · Service Management
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
