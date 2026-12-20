
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);


  const getWhatsAppNumber = (phone) => {
    let number = String(phone).replace(/\D/g, "");

    if (number.startsWith("03")) {
      number = "92" + number.slice(1);
    } else if (number.startsWith("3")) {
      number = "92" + number;
    } else if (number.startsWith("0092")) {
      number = number.slice(2);
    }

    return number;
  };

 
  const handleWhatsApp = (phone) => {
    const number = getWhatsAppNumber(phone);

    if (!number) {
      alert("Invalid phone number");
      return;
    }

    window.open(
      `https://wa.me/${number}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("/api/admin/getcontact");
        const data = await response.json();

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            router.replace("/admin/login");
            return;
          }

          throw new Error(data.message || "Failed to fetch contacts");
        }

        setContacts(data.contacts);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [router]);

  // Logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const response = await fetch("/api/admin/logout", {
        method: "POST"
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/");
      router.refresh();

    } catch (error) {
      alert(error.message);
      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F3EEE6] px-5 py-10 md:px-12">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between gap-4">

        <h1 className="text-3xl font-semibold text-[#292B27]">
        Queries :
        </h1>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-lg border border-[#68745B] px-5 py-2.5 text-sm font-medium text-[#68745B] transition hover:bg-[#68745B] hover:text-white disabled:opacity-50"
        >
          {loggingOut ? "Logging out..." : "Logout"}
        </button>

      </div>

      {/* Loading */}
      {loading && (
        <p className="text-[#68745B]">Loading contacts...</p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="text-red-600">{error}</p>
      )}

      {/* Empty State */}
      {!loading && !error && contacts.length === 0 && (
        <p className="text-gray-500">No contacts found.</p>
      )}

      {/* Contact Cards */}
      {!loading && !error && (
        <div className="space-y-5">

          {contacts.map((contact) => (
            <div
              key={contact._id}
              className="rounded-xl border border-[#DED5C8] bg-white p-6 shadow-sm"
            >

              {/* Contact Header */}
              <div className="flex flex-col justify-between gap-3 border-b border-gray-200 pb-4 sm:flex-row">

                <div>
                  <h2 className="text-xl font-semibold text-[#292B27]">
                    {contact.fullName}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    ID: {contact._id}
                  </p>
                </div>

                <p className="text-sm text-gray-500">
                  {new Date(contact.createdAt).toLocaleString()}
                </p>

              </div>

              {/* Contact Information */}
              <div className="grid gap-5 py-5 sm:grid-cols-2">

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Email
                  </p>

                  <p className="mt-1 break-all text-[#292B27]">
                    {contact.email}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Phone Number
                  </p>

                  <p className="mt-1 text-[#292B27]">
                    {contact.phoneNumber}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Project Type
                  </p>

                  <p className="mt-1 text-[#292B27]">
                    {contact.projectType}
                  </p>
                </div>

              </div>

              {/* Project Details */}
              <div className="rounded-lg bg-[#F3EEE6] p-4">

                <p className="mb-2 text-xs uppercase tracking-wider text-[#68745B]">
                  Project Details
                </p>

                <p className="whitespace-pre-wrap text-sm leading-7 text-[#292B27]">
                  {contact.projectDetails}
                </p>

              </div>

              {/* WhatsApp */}
              <div className="mt-5 flex justify-end">

                <button
                  onClick={() => handleWhatsApp(contact.phoneNumber)}
                  className="flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1DA851]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.56 0 .22 5.34.22 11.9c0 2.1.55 4.15 1.6 5.96L.12 24l6.3-1.65a11.85 11.85 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.5-8.42ZM12.13 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.23-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.4c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.25-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" />
                  </svg>

                  WhatsApp
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </main>
  );
}
