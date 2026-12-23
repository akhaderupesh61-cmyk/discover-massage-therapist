import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Flower2,
  Search,
  LogOut,
  Phone,
  MessageCircle,
  MapPin,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  ClipboardList,
  X,
  Download,
  CalendarDays,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { getContacts, deleteContact } from "../services/contactAPI";

export default function ContactMessages({ embedded = false }) {
  const [contacts, setContacts] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [massageFilter, setMassageFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const messagesPerPage = 10;

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/admin-login", { replace: true });
  }

  async function fetchEnquiries() {
    try {
      setLoading(true);
      setError("");

      const data = await getContacts();

      const sortedContacts = [...(Array.isArray(data) ? data : [])].sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
      );

      setContacts(sortedContacts);
    } catch (err) {
      console.error("Failed to load enquiries:", err);
      setError("Unable to load customer enquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEnquiries();
  }, []);

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?",
    );

    if (!confirmDelete) return;

    try {
      await deleteContact(id);

      setContacts((previous) =>
        previous.filter((contact) => contact.id !== id),
      );

      setSelectedContact(null);
      alert("Enquiry deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete enquiry");
    }
  }

  const massageTypes = [
    ...new Set(contacts.map((contact) => contact.massageType).filter(Boolean)),
  ];

  const today = new Date();

  const todaysEnquiries = contacts.filter((contact) => {
    if (!contact.createdAt) return false;

    const createdDate = new Date(contact.createdAt);

    return (
      createdDate.getDate() === today.getDate() &&
      createdDate.getMonth() === today.getMonth() &&
      createdDate.getFullYear() === today.getFullYear()
    );
  }).length;

  const filteredContacts = contacts.filter((contact) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (contact.name || "").toLowerCase().includes(search) ||
      (contact.phone || "").toLowerCase().includes(search) ||
      (contact.address || "").toLowerCase().includes(search);

    const matchesMassage =
      massageFilter === "All" || contact.massageType === massageFilter;

    const matchesDate =
      !dateFilter ||
      (contact.createdAt &&
        new Date(contact.createdAt).toLocaleDateString("en-CA") === dateFilter);

    return matchesSearch && matchesMassage && matchesDate;
  });

  const totalPages = Math.ceil(filteredContacts.length / messagesPerPage);
  const safeTotalPages = Math.max(totalPages, 1);
  const safeCurrentPage = Math.min(currentPage, safeTotalPages);
  const startIndex = (safeCurrentPage - 1) * messagesPerPage;

  const currentContacts = filteredContacts.slice(
    startIndex,
    startIndex + messagesPerPage,
  );

  function formatDateTime(dateTime) {
    if (!dateTime) return "Not available";

    return new Date(dateTime).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  function exportEnquiries() {
    if (contacts.length === 0) {
      alert("No enquiries available to export.");
      return;
    }

    const headers = [
      "ID",
      "Customer Name",
      "Phone",
      "Massage Type",
      "Address",
      "Message",
      "Date & Time",
    ];

    const rows = contacts.map((contact) => [
      contact.id,
      contact.name,
      contact.phone,
      contact.massageType || "Not provided",
      contact.address || "Not provided",
      contact.message || "Not provided",
      formatDateTime(contact.createdAt),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.href = url;
    link.download = "customer-enquiries.csv";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function getWhatsAppLink(phone) {
    let number = (phone || "").replace(/\D/g, "");

    if (number.length === 10) {
      number = "91" + number;
    }

    return `https://wa.me/${number}`;
  }

  function clearFilters() {
    setSearchTerm("");
    setMassageFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  }

  return (
    <div className={embedded ? "w-full" : "min-h-screen bg-[#FAF7F2]"}>
      {/* Standalone Header */}
      {!embedded && (
        <header className="sticky top-0 z-40 bg-[#594333] text-white shadow-lg">
          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-10 py-4">
            <div className="flex justify-between items-center gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <Flower2 size={23} className="text-[#D6B58E]" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm md:text-base font-serif font-bold tracking-wide">
                    Discover
                  </p>
                  <p className="text-[9px] uppercase tracking-[2.5px] text-[#D6B58E]">
                    Massage Therapist
                  </p>
                </div>

                <div className="hidden sm:block h-8 w-px bg-white/20 mx-2" />

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold">Admin Panel</p>
                  <p className="text-[11px] text-white/50">Management Portal</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="shrink-0 flex items-center gap-2 bg-white/10 border border-white/15 hover:bg-[#A17C52] px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>
      )}

      <main
        className={
          embedded
            ? "w-full py-2"
            : "max-w-[1500px] mx-auto px-4 sm:px-6 md:px-10 py-7 md:py-10"
        }
      >
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#EFE6DB] text-[#806342] px-3 py-2 rounded-full mb-4">
              <LayoutDashboard size={15} />
              <span className="text-xs font-semibold tracking-wide">
                DASHBOARD OVERVIEW
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#594333]">
              Customer Enquiries
            </h1>

            <p className="text-sm text-[#8A7A6C] mt-2">
              Manage and track all your customer booking enquiries.
            </p>
          </div>

          <button
            onClick={fetchEnquiries}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 bg-white border border-[#E8DED0] text-[#806342] px-4 py-3 rounded-xl text-sm font-semibold hover:border-[#C5A477] hover:shadow-md transition-all duration-300 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh Data
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 mb-8">
          {[
            {
              title: "Total Enquiries",
              value: contacts.length,
              description: "All customer requests",
              icon: Users,
            },
            {
              title: "Today's Enquiries",
              value: todaysEnquiries,
              description: "Received today",
              icon: CalendarDays,
            },
            {
              title: "Massage Types",
              value: massageTypes.length,
              description: "Different treatments",
              icon: Flower2,
            },
            {
              title: "Matching Enquiries",
              value: filteredContacts.length,
              description: "Based on current filters",
              icon: ClipboardList,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-4 sm:p-6 border border-[#EDE5DB] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <p className="text-xs sm:text-sm text-[#8A7A6C]">
                      {item.title}
                    </p>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#594333] mt-2 sm:mt-3">
                      {item.value}
                    </h3>

                    <p className="text-[10px] sm:text-xs text-[#A17C52] mt-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enquiries Panel */}
        <section className="bg-white rounded-2xl border border-[#EDE5DB] shadow-sm overflow-hidden">
          {/* Panel Header */}
          <div className="p-5 md:p-7 border-b border-[#EEE7DF]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                    <MessageCircle size={18} />
                  </div>

                  <h2 className="text-xl font-bold text-[#594333]">
                    All Enquiries
                  </h2>
                </div>

                <p className="text-sm text-[#8A7A6C] mt-2">
                  View, search and manage customer requests.
                </p>
              </div>

              <button
                onClick={exportEnquiries}
                className="inline-flex items-center justify-center gap-2 bg-[#594333] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#806342] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <Download size={17} />
                Export CSV
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="p-4 sm:p-5 md:p-7 bg-[#FCFAF7] border-b border-[#EEE7DF]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D7A]"
                />

                <input
                  type="text"
                  placeholder="Search name, phone or address..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-[#E8DED0] bg-white text-[#594333] text-sm outline-none focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10 transition-all duration-300"
                />
              </div>

              <select
                value={massageFilter}
                onChange={(e) => {
                  setMassageFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-3.5 rounded-xl border border-[#E8DED0] bg-white text-[#594333] text-sm outline-none focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10 transition-all duration-300"
              >
                <option value="All">All Massage Types</option>

                {massageTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-3.5 rounded-xl border border-[#E8DED0] bg-white text-[#594333] text-sm outline-none focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10 transition-all duration-300"
              />
            </div>

            {(searchTerm || massageFilter !== "All" || dateFilter) && (
              <button
                onClick={clearFilters}
                className="text-sm text-[#A17C52] font-semibold mt-4 hover:text-[#594333] transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="py-20 flex flex-col items-center justify-center">
              <LoaderCircle size={35} className="animate-spin text-[#A17C52]" />
              <p className="text-sm text-[#8A7A6C] mt-4">
                Loading customer enquiries...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-16 px-5 text-center">
              <AlertCircle size={35} className="mx-auto text-red-500 mb-4" />
              <p className="text-[#594333] font-semibold">
                Something went wrong
              </p>
              <p className="text-sm text-gray-500 mt-2">{error}</p>

              <button
                onClick={fetchEnquiries}
                className="mt-5 inline-flex items-center gap-2 bg-[#594333] text-white px-5 py-3 rounded-xl text-sm hover:bg-[#806342] transition-colors"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          )}

          {/* Enquiries List */}
          {!loading && !error && (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left min-w-[1000px]">
                  <thead className="bg-[#F6F1EA]">
                    <tr>
                      {[
                        "ID",
                        "Customer",
                        "Phone",
                        "Massage Type",
                        "Address",
                        "Date & Time",
                        "Action",
                      ].map((heading) => (
                        <th
                          key={heading}
                          className="px-5 py-4 text-[11px] font-bold text-[#806342] uppercase tracking-wider whitespace-nowrap"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {currentContacts.length > 0 ? (
                      currentContacts.map((contact) => (
                        <tr
                          key={contact.id}
                          className="border-b border-[#F0EAE2] hover:bg-[#FCFAF7] transition-colors duration-200"
                        >
                          <td className="px-5 py-5 text-sm font-semibold text-[#A17C52]">
                            #{contact.id}
                          </td>

                          <td className="px-5 py-5">
                            <p className="font-semibold text-[#594333]">
                              {contact.name || "Not provided"}
                            </p>
                            <p className="text-xs text-[#A18D7A] mt-1">
                              Customer
                            </p>
                          </td>

                          <td className="px-5 py-5 text-sm text-[#6D5A4D] whitespace-nowrap">
                            {contact.phone || "Not provided"}
                          </td>

                          <td className="px-5 py-5">
                            <span className="inline-flex items-center bg-[#F3EBE2] text-[#806342] px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap">
                              {contact.massageType || "Not provided"}
                            </span>
                          </td>

                          <td className="px-5 py-5 text-sm text-[#6D5A4D] max-w-[220px]">
                            <p className="line-clamp-2">
                              {contact.address || "Not provided"}
                            </p>
                          </td>

                          <td className="px-5 py-5 text-xs text-[#806342] whitespace-nowrap">
                            {formatDateTime(contact.createdAt)}
                          </td>

                          <td className="px-5 py-5">
                            <button
                              onClick={() => setSelectedContact(contact)}
                              className="inline-flex items-center gap-2 bg-[#F3EBE2] text-[#806342] px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#594333] hover:text-white transition-all duration-300"
                            >
                              <Eye size={16} />
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="py-20 text-center">
                          <div className="w-16 h-16 rounded-2xl bg-[#F5F0E8] text-[#A17C52] flex items-center justify-center mx-auto mb-4">
                            <ClipboardList size={30} />
                          </div>

                          <h3 className="font-semibold text-[#594333]">
                            No Enquiries Found
                          </h3>

                          <p className="text-sm text-[#8A7A6C] mt-2">
                            Try changing your search or filters.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Enquiry Cards */}
              <div className="md:hidden p-4 space-y-4">
                {currentContacts.length > 0 ? (
                  currentContacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="bg-[#FCFAF7] border border-[#EDE5DB] rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#F0E7DC] text-[#A17C52] flex items-center justify-center">
                            <Users size={21} />
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-bold text-[#594333] truncate">
                              {contact.name || "Not provided"}
                            </h3>
                            <p className="text-xs text-[#A17C52] mt-1">
                              Enquiry #{contact.id}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 text-[10px] bg-[#F3EBE2] text-[#806342] px-2.5 py-1.5 rounded-full font-semibold">
                          Customer
                        </span>
                      </div>

                      <div className="border-t border-[#EDE5DB] my-4" />

                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Phone
                            size={16}
                            className="text-[#A17C52] mt-0.5 shrink-0"
                          />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-[#A18D7A] font-semibold">
                              Phone Number
                            </p>
                            <p className="text-sm text-[#594333] font-medium mt-1">
                              {contact.phone || "Not provided"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Flower2
                            size={16}
                            className="text-[#A17C52] mt-0.5 shrink-0"
                          />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-[#A18D7A] font-semibold">
                              Massage Type
                            </p>
                            <p className="text-sm text-[#594333] font-medium mt-1">
                              {contact.massageType || "Not provided"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin
                            size={16}
                            className="text-[#A17C52] mt-0.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-wider text-[#A18D7A] font-semibold">
                              Service Address
                            </p>
                            <p className="text-sm text-[#594333] mt-1 leading-6 break-words">
                              {contact.address || "Not provided"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CalendarDays
                            size={16}
                            className="text-[#A17C52] mt-0.5 shrink-0"
                          />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-[#A18D7A] font-semibold">
                              Enquiry Date
                            </p>
                            <p className="text-sm text-[#594333] mt-1">
                              {formatDateTime(contact.createdAt)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedContact(contact)}
                        className="w-full mt-5 inline-flex items-center justify-center gap-2 bg-[#594333] text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#806342] transition-all duration-300"
                      >
                        <Eye size={16} />
                        View Customer Details
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#F5F0E8] text-[#A17C52] flex items-center justify-center mx-auto mb-4">
                      <ClipboardList size={27} />
                    </div>
                    <h3 className="font-semibold text-[#594333]">
                      No Enquiries Found
                    </h3>
                    <p className="text-sm text-[#8A7A6C] mt-2">
                      Try changing your search or filters.
                    </p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-5 md:px-7 py-5 border-t border-[#EEE7DF]">
                <p className="text-sm text-[#8A7A6C] text-center">
                  Showing {filteredContacts.length === 0 ? 0 : startIndex + 1}
                  {" - "}
                  {Math.min(
                    startIndex + messagesPerPage,
                    filteredContacts.length,
                  )}
                  {" of "}
                  {filteredContacts.length} enquiries
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCurrentPage(safeCurrentPage - 1)}
                    disabled={safeCurrentPage === 1}
                    className="flex items-center gap-1 px-3 py-2.5 rounded-xl border border-[#E8DED0] text-[#806342] text-sm hover:bg-[#F5F0E8] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  <span className="text-sm font-semibold text-[#594333] min-w-[55px] text-center">
                    {safeCurrentPage} / {safeTotalPages}
                  </span>

                  <button
                    onClick={() => setCurrentPage(safeCurrentPage + 1)}
                    disabled={safeCurrentPage >= safeTotalPages}
                    className="flex items-center gap-1 px-3 py-2.5 rounded-xl bg-[#594333] text-white text-sm hover:bg-[#806342] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>

        {!embedded && (
          <div className="mt-7 flex items-center justify-center gap-2 text-[#A18D7A]">
            <Sparkles size={14} />
            <p className="text-xs text-center">
              Discover Massage Therapist · Admin Management Portal
            </p>
          </div>
        )}
      </main>

      {/* Customer Details Modal */}
      {selectedContact && (
        <div
          className="fixed inset-0 z-50 bg-[#241A14]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-300"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedContact(null);
            }
          }}
        >
          <div className="bg-[#FAF7F2] w-full max-w-2xl rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="relative overflow-hidden bg-[#594333] px-5 py-7 sm:px-8 sm:py-8">
              <div className="absolute -right-10 -top-16 w-48 h-48 rounded-full border border-white/10" />
              <div className="absolute -right-2 -bottom-24 w-44 h-44 rounded-full border border-white/10" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#D6B58E] text-[10px] sm:text-xs uppercase tracking-[2.5px] font-bold mb-3">
                    <Sparkles size={14} />
                    Customer Information
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Customer Details
                  </h2>

                  <p className="text-white/60 text-sm mt-2">
                    Complete booking enquiry information
                  </p>
                </div>

                <button
                  onClick={() => setSelectedContact(null)}
                  aria-label="Close details"
                  className="shrink-0 w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white hover:text-[#594333] transition-all duration-300"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 space-y-5">
              {/* Customer Profile */}
              <div className="flex items-center gap-4 bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-[#F0E7DC] text-[#A17C52] flex items-center justify-center">
                  <Users size={29} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-[#A18D7A] font-semibold">
                    Customer Name
                  </p>

                  <h3 className="text-lg sm:text-xl font-bold text-[#594333] mt-1 break-words">
                    {selectedContact.name || "Not provided"}
                  </h3>

                  <p className="text-xs text-[#A17C52] font-semibold mt-1">
                    Enquiry ID: #{selectedContact.id}
                  </p>
                </div>

                <div className="hidden sm:flex w-10 h-10 rounded-full bg-[#F6F1EA] items-center justify-center text-[#A17C52]">
                  <Flower2 size={20} />
                </div>
              </div>

              {/* Phone Number */}
              <div className="bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                    <Phone size={16} />
                  </div>

                  <p className="text-xs uppercase tracking-wider text-[#8A7A6C] font-bold">
                    Phone Number
                  </p>
                </div>

                <p className="text-lg font-bold text-[#594333]">
                  {selectedContact.phone || "Not provided"}
                </p>

                {selectedContact.phone && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    <a
                      href={`tel:${selectedContact.phone}`}
                      className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-[#594333] text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#806342] transition-all duration-300"
                    >
                      <Phone size={16} />
                      Call Customer
                    </a>

                    <a
                      href={getWhatsAppLink(selectedContact.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-[#F0E7DC] text-[#806342] border border-[#E8DED0] px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#594333] hover:text-white transition-all duration-300"
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  </div>
                )}
              </div>

              {/* Massage Type and Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                      <Flower2 size={17} />
                    </div>

                    <p className="text-xs uppercase tracking-wider text-[#8A7A6C] font-bold">
                      Massage Type
                    </p>
                  </div>

                  <p className="font-bold text-[#594333] leading-6">
                    {selectedContact.massageType || "Not provided"}
                  </p>
                </div>

                <div className="bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                      <CalendarDays size={17} />
                    </div>

                    <p className="text-xs uppercase tracking-wider text-[#8A7A6C] font-bold">
                      Enquiry Date
                    </p>
                  </div>

                  <p className="font-semibold text-[#594333] text-sm leading-6">
                    {formatDateTime(selectedContact.createdAt)}
                  </p>
                </div>
              </div>

              {/* Service Address */}
              <div className="bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                    <MapPin size={17} />
                  </div>

                  <p className="text-xs uppercase tracking-wider text-[#8A7A6C] font-bold">
                    Service Address
                  </p>
                </div>

                <p className="text-sm text-[#594333] font-medium leading-7 break-words">
                  {selectedContact.address || "Not provided"}
                </p>

                {selectedContact.address && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selectedContact.address,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-[#A17C52] text-sm font-bold hover:text-[#594333] transition-colors"
                  >
                    <MapPin size={16} />
                    View on Google Maps
                  </a>
                )}
              </div>

              {/* Customer Message */}
              <div className="bg-white border border-[#EDE5DB] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3EBE2] text-[#A17C52] flex items-center justify-center">
                    <MessageCircle size={17} />
                  </div>

                  <p className="text-xs uppercase tracking-wider text-[#8A7A6C] font-bold">
                    Customer Message
                  </p>
                </div>

                <p className="text-sm text-[#594333] leading-7 whitespace-pre-wrap break-words">
                  {selectedContact.message || "No message provided"}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-8 pb-6 sm:pb-8">
              <div className="border-t border-[#E8DED0] pt-5 flex flex-col-reverse sm:flex-row gap-3">
                <button
                  onClick={() => handleDelete(selectedContact.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 px-5 py-3.5 rounded-xl text-sm font-bold hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300"
                >
                  <Trash2 size={17} />
                  Delete Enquiry
                </button>

                <button
                  onClick={() => setSelectedContact(null)}
                  className="flex-1 bg-[#594333] text-white px-5 py-3.5 rounded-xl text-sm font-bold hover:bg-[#806342] hover:shadow-lg transition-all duration-300"
                >
                  Close Details
                </button>
              </div>

              <p className="text-center text-[10px] text-[#A18D7A] mt-5 tracking-wide">
                DISCOVER MASSAGE THERAPIST · CUSTOMER MANAGEMENT
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
