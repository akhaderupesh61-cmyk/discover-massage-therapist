import { useEffect, useState } from "react";
import {
  // existing icons...
  CalendarDays,
} from "lucide-react";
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
} from "lucide-react";

import { getContacts, deleteContact } from "../services/contactAPI";

export default function ContactMessages() {
  const [contacts, setContacts] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [massageFilter, setMassageFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/admin-login", { replace: true });
  }
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?",
    );

    if (!confirmDelete) return;

    try {
      await deleteContact(id);

      setContacts((previousContacts) =>
        previousContacts.filter((contact) => contact.id !== id),
      );

      setSelectedContact(null);
      alert("Enquiry deleted successfully");
    } catch (error) {
      alert("Failed to delete enquiry");
    }
  }

  useEffect(() => {
    getContacts().then((data) => {
      const sortedContacts = [...data].sort((a, b) => {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });

      setContacts(sortedContacts);
    });
  }, []);

  // Unique Massage Types
  const massageTypes = [
    ...new Set(contacts.map((contact) => contact.massageType).filter(Boolean)),
  ];

  // Search and Filter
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

  // Pagination
  const messagesPerPage = 5;
  const totalPages = Math.ceil(filteredContacts.length / messagesPerPage);
  const safeTotalPages = Math.max(totalPages, 1);
  const startIndex = (currentPage - 1) * messagesPerPage;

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

  // Export Enquiries as CSV
  function exportEnquiries() {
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

    URL.revokeObjectURL(url);
  }

  // Customer Contact Links
  function getWhatsAppLink(phone) {
    let number = (phone || "").replace(/\D/g, "");

    if (number.length === 10) {
      number = "91" + number;
    }

    return `https://wa.me/${number}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF7F2] via-[#F5F0E8] to-[#EDE3D5]">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-[#49372B] via-[#604936] to-[#795B3D] text-white px-5 md:px-10 py-5 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <div>
            <p className="text-xs tracking-[3px] text-[#E5C58D] uppercase font-medium transition-all duration-300 hover:tracking-[4px]">
              Discover Massage Therapist
            </p>

            <h1 className="text-xl md:text-2xl font-semibold mt-1 transition-all duration-300 hover:translate-x-1 hover:text-[#F0D8AD]">
              Admin Panel
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-[#A87935] hover:bg-[#C0924F] hover:scale-105 active:scale-95 px-4 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-md"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[#A87935] mb-2">
            <LayoutDashboard size={19} />
            <span className="text-sm font-medium">Dashboard Overview</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-[#49372B]">
            Welcome, Admin!
          </h2>

          <p className="text-[#88776B] mt-2">
            Manage your customers and massage enquiries from one place.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-9">
          {/* Total Enquiries */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAE1D5] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-[#C5A477] hover:scale-[1.02] cursor-pointer group">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-[#88776B]">Total Enquiries</p>
                <h3 className="text-3xl font-bold text-[#49372B] mt-2">
                  {contacts.length}
                </h3>
              </div>

              <div className="bg-[#F5F0E8] p-4 rounded-xl text-[#A87935] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#EDE0CC]">
                <Users size={25} />
              </div>
            </div>
          </div>

          {/* Today's Enquiries */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAE1D5] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-[#C5A477] hover:scale-[1.02] cursor-pointer group">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-[#88776B]">Today's Enquiries</p>
                <h3 className="text-3xl font-bold text-[#49372B] mt-2">
                  {
                    contacts.filter((contact) => {
                      if (!contact.createdAt) return false;

                      const createdDate = new Date(contact.createdAt);
                      const today = new Date();

                      return (
                        createdDate.getDate() === today.getDate() &&
                        createdDate.getMonth() === today.getMonth() &&
                        createdDate.getFullYear() === today.getFullYear()
                      );
                    }).length
                  }
                </h3>
              </div>

              <div className="bg-[#F5F0E8] p-4 rounded-xl text-[#A87935] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#EDE0CC]">
                <CalendarDays size={25} />
              </div>
            </div>
          </div>

          {/* Massage Types */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAE1D5] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-[#C5A477] hover:scale-[1.02] cursor-pointer group">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-[#88776B]">Massage Types</p>
                <h3 className="text-3xl font-bold text-[#49372B] mt-2">
                  {massageTypes.length}
                </h3>
              </div>

              <div className="bg-[#F5F0E8] p-4 rounded-xl text-[#A87935] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#EDE0CC]">
                <Flower2 size={25} />
              </div>
            </div>
          </div>

          {/* Matching Enquiries */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAE1D5] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-[#C5A477] hover:scale-[1.02] cursor-pointer group">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-[#88776B]">Matching Enquiries</p>
                <h3 className="text-3xl font-bold text-[#49372B] mt-2">
                  {filteredContacts.length}
                </h3>
              </div>

              <div className="bg-[#F5F0E8] p-4 rounded-xl text-[#A87935] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#EDE0CC]">
                <ClipboardList size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Enquiries Section */}
        <section className="bg-white rounded-2xl shadow-sm border border-[#EAE1D5] overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-[#C5A477]">
          <div className="p-5 md:p-7 border-b border-[#EAE1D5]">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#49372B] transition-all duration-300 hover:text-[#A87935] hover:translate-x-1">
                  Customer Enquiries
                </h3>

                <p className="text-sm text-[#88776B] mt-1">
                  View and manage customer requests.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h3 className="text-xl font-semibold text-[#49372B] transition-all duration-300 hover:text-[#A87935] hover:translate-x-1">
                  Customer Enquiries
                </h3>

                <button
                  onClick={exportEnquiries}
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#A17C52] px-4 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#8B6842] hover:scale-105 hover:shadow-lg active:scale-95"
                >
                  <Download size={18} />
                  Export CSV
                </button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="p-5 md:p-7 bg-[#FCFAF7] border-b border-[#EAE1D5]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search
                  size={19}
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
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D8C8B5] bg-white text-[#49372B] outline-none transition-all duration-300 hover:border-[#C5A477] focus:border-[#A87935] focus:ring-2 focus:ring-[#A87935]/20 focus:shadow-md"
                />
              </div>

              <select
                value={massageFilter}
                onChange={(e) => {
                  setMassageFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-3 rounded-xl border border-[#D8C8B5] bg-white text-[#49372B] outline-none transition-all duration-300 hover:border-[#C5A477] focus:border-[#A87935] focus:ring-2 focus:ring-[#A87935]/20 focus:shadow-md"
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
                className="w-full px-4 py-3 rounded-xl border border-[#D8C8B5] bg-white text-[#49372B] outline-none transition-all duration-300 hover:border-[#C5A477] focus:border-[#A87935] focus:ring-2 focus:ring-[#A87935]/20 focus:shadow-md"
              />
            </div>

            {(searchTerm || massageFilter !== "All" || dateFilter) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setMassageFilter("All");
                  setDateFilter("");
                  setCurrentPage(1);
                }}
                className="text-sm text-[#A87935] hover:text-[#49372B] mt-4 font-medium transition-all duration-300 hover:translate-x-1 hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Customer Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gradient-to-r from-[#EDE4D8] via-[#F3EBDD] to-[#E8DCCB] text-[#49372B] shadow-sm">
                <tr>
                  <th className="px-5 py-4 text-sm">ID</th>
                  <th className="px-5 py-4 text-sm">Customer</th>
                  <th className="px-5 py-4 text-sm">Phone</th>
                  <th className="px-5 py-4 text-sm">Massage Type</th>
                  <th className="px-5 py-4 text-sm">Address</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#8B735B] uppercase tracking-wider whitespace-nowrap">
                    Date &amp; Time
                  </th>
                  <th className="px-5 py-4 text-sm">Action</th>
                </tr>
              </thead>

              <tbody>
                {currentContacts.length > 0 ? (
                  currentContacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="border-b border-[#F0EAE2] hover:bg-[#F8F1E7] hover:shadow-sm transition-all duration-300"
                    >
                      <td className="px-5 py-4 text-sm text-[#88776B]">
                        #{contact.id}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#49372B] transition-all duration-300 hover:text-[#A87935] hover:translate-x-1">
                          {contact.name}
                        </p>
                        <p className="text-xs text-[#A18D7A] mt-1">Customer</p>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#6D5A4D]">
                        {contact.phone}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#6D5A4D] min-w-[150px]">
                        {contact.massageType || "Not provided"}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#6D5A4D] min-w-[200px] max-w-[260px]">
                        <p className="line-clamp-2">
                          {contact.address || "Not provided"}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-sm text-[#594333] whitespace-nowrap">
                        {formatDateTime(contact.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedContact(contact)}
                          className="flex items-center gap-2 bg-[#A87935] text-white px-4 py-2 rounded-lg hover:bg-[#49372B] hover:scale-105 hover:shadow-md active:scale-95 transition-all duration-300 text-sm"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-14 px-5 text-[#88776B]"
                    >
                      <ClipboardList
                        size={35}
                        className="mx-auto mb-3 text-[#B9A58D]"
                      />

                      <p className="font-medium text-[#49372B]">
                        No enquiries found
                      </p>

                      <p className="text-sm mt-1">
                        Try changing your search or filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap justify-between items-center gap-4 px-5 md:px-7 py-5">
            <p className="text-sm text-[#88776B]">
              Showing {filteredContacts.length === 0 ? 0 : startIndex + 1}
              {" - "}
              {Math.min(startIndex + messagesPerPage, filteredContacts.length)}
              {" of "}
              {filteredContacts.length}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D8C8B5] text-[#806342] hover:bg-[#F5F0E8] hover:border-[#A87935] hover:shadow-sm hover:-translate-x-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:shadow-none transition-all duration-300"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm font-medium text-[#49372B]">
                {currentPage} / {safeTotalPages}
              </span>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage >= safeTotalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#806342] text-white hover:bg-[#49372B] hover:shadow-md hover:translate-x-1 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:scale-100 disabled:hover:shadow-none transition-all duration-300"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Customer Details Popup */}
      {selectedContact && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto border border-[#EAE1D5] transition-all duration-300">
            <div className="flex justify-between items-center p-6 border-b border-[#EAE1D5] bg-gradient-to-r from-[#FAF7F2] to-[#EDE4D8]">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#A87935]">
                  Customer Information
                </p>
                <h2 className="text-2xl font-semibold text-[#49372B] mt-1 transition-all duration-300 hover:text-[#A87935] hover:translate-x-1">
                  Customer Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedContact(null)}
                className="p-2 rounded-xl bg-white/60 border border-[#EAE1D5] hover:bg-white hover:text-[#A87935] hover:rotate-90 hover:scale-110 active:scale-95 text-[#756052] transition-all duration-300 shadow-sm"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-4 md:space-y-5">
              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Customer ID</p>
                <p className="font-semibold text-[#49372B]">
                  #{selectedContact.id}
                </p>
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Customer Name</p>
                <p className="font-semibold text-[#49372B]">
                  {selectedContact.name}
                </p>
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Phone Number</p>
                <p className="font-medium text-[#49372B]">
                  {selectedContact.phone}
                </p>

                <div className="flex flex-wrap gap-3 mt-3">
                  <a
                    href={`tel:${selectedContact.phone}`}
                    className="flex items-center gap-2 bg-[#F5F0E8] text-[#806342] px-4 py-2 rounded-lg hover:bg-[#EDE4D8] hover:scale-105 hover:shadow-sm active:scale-95 transition-all duration-300 text-sm"
                  >
                    <Phone size={16} />
                    Call
                  </a>

                  {selectedContact.phone && (
                    <a
                      href={getWhatsAppLink(selectedContact.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#F5F0E8] text-[#806342] px-4 py-2 rounded-lg hover:bg-[#EDE4D8] hover:scale-105 hover:shadow-sm active:scale-95 transition-all duration-300 text-sm"
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Massage Type</p>
                <p className="font-medium text-[#49372B]">
                  {selectedContact.massageType || "Not provided"}
                </p>
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Service Address</p>

                <p className="font-medium text-[#49372B] break-words">
                  {selectedContact.address || "Not provided"}
                </p>

                {selectedContact.address && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selectedContact.address,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#A87935] hover:text-[#49372B] font-medium text-sm mt-3 transition-all duration-300 hover:translate-x-1 hover:underline"
                  >
                    <MapPin size={17} />
                    View on Google Maps
                  </a>
                )}
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs font-semibold text-[#A17C52] uppercase tracking-wider">
                  Date &amp; Time
                </p>
                <p className="mt-1 text-sm text-[#594333]">
                  {formatDateTime(selectedContact.createdAt)}
                </p>
              </div>

              <div className="bg-[#FCFAF7] border border-[#EAE1D5] rounded-xl p-4 transition-all duration-300 hover:border-[#C5A477] hover:shadow-sm">
                <p className="text-xs text-[#A18D7A] mb-1">Customer Message</p>

                <p className="text-[#49372B] bg-[#FCFAF7] p-4 rounded-xl border border-[#EAE1D5] break-words transition-all duration-300 hover:bg-[#F8F1E7] hover:border-[#C5A477]">
                  {selectedContact.message || "No message provided"}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleDelete(selectedContact.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 hover:scale-[1.02] hover:shadow-lg active:scale-95 transition-all duration-300"
              >
                <Trash2 size={17} />
                Delete Enquiry
              </button>

              <button
                onClick={() => setSelectedContact(null)}
                className="flex-1 bg-[#A87935] text-white py-3 rounded-lg hover:bg-[#49372B] hover:scale-[1.02] hover:shadow-lg active:scale-95 transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
