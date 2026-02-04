"use client";

import Container from "@/components/layout/Container";
import {
  useGetUserProfileQuery,
  useSendContactMessageMutation,
} from "@/redux/apiSlices/authSlice";
import { Mail, Phone, Instagram } from "lucide-react";
import * as React from "react";
import { toast } from "react-hot-toast";

const ContactForm = () => {
  const [sendContactMessage, { isLoading: isSending }] =
    useSendContactMessageMutation();
  const { data: userData } = useGetUserProfileQuery(undefined);

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    if (userData?.data) {
      if (userData.data.name) {
        // Attempt to split name if firstName/lastName not provided directly
        const parts = userData.data.name.split(" ");
        setFirstName(parts[0] || "");
        setLastName(parts.slice(1).join(" ") || "");
      }
      // Ideally fetched data should have firstName/lastName if schema supports it,
      // fallback to name splitting or direct assignment if fields exist.
      // Based on previous convos, we might have split fields. Let's check if we can rely on them.
      // If the API returns firstName/lastName directly:
      if (userData.data.firstName) setFirstName(userData.data.firstName);
      if (userData.data.lastName) setLastName(userData.data.lastName);

      if (userData.data.email) setEmail(userData.data.email);
      if (userData.data.phoneNumber)
        setPhone(userData.data.phoneNumber); // Assuming phoneNumber is the key
      else if (userData.data.phone) setPhone(userData.data.phone);
    }
  }, [userData]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      toast.error("Please fill all required fields.");
      return;
    }
    try {
      const body = { firstName, lastName, email, phone, message };
      const res = await sendContactMessage(body).unwrap();
      toast.success(res?.message || "Message sent successfully.");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to send message.");
    }
  };

  return (
    <div className="my-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-16">
          {/* Left: form */}
          <form
            className="lg:col-span-2 flex flex-col h-full"
            onSubmit={onSubmit}
          >
            <h2 className="text-3xl font-semibold">Get In Touch</h2>
            <p className="mt-3 text-gray-600 max-w-2xl">
              Have a question about a plumbing job, need a custom quote, or want
              to book a service? Our team at ENR Services is here to help. Fill
              out the form and tell us what you need, we’ll review your request
              and get back to you quickly with clear next steps and an accurate
              estimate.
            </p>

            <div className="mt-8 space-y-6 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    First Name*
                  </label>
                  <input
                    type="text"
                    placeholder="Édith"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-xl border-2 border-blue-400 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Last Name*
                  </label>
                  <input
                    type="text"
                    placeholder="Piaf"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-xl border-2 border-blue-400 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Email*
                  </label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border-2 border-blue-400 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+33 06 12 34 56 78"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border-2 border-blue-400 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Message
                </label>
                <textarea
                  rows={8}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border-2 border-blue-400 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="mt-6 rounded-xl cursor-pointer bg-red-500 hover:bg-red-600 text-white px-8 py-4 font-semibold shadow-md w-fit disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Right: contact details card */}
          <aside className="rounded-2xl bg-blue-800 hover:shadow-2xl hover:scale-95 hover:transition-all text-white p-8 md:h-[630px] h-fit self-start">
            <h3 className="text-lg font-semibold">Contact details</h3>
            <p className="mt-3 text-white/80 text-sm">
              Whether it’s an urgent repair, a renovation, or routine
              maintenance, you’ll be connected with the right expert, without
              the usual back-and-forth circus. <br /> Let’s get your project
              moving. 🚀
            </p>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3"></div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-0.5" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-white/80">
                    enrservices78@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-sm text-white/80">+33 01 30 95 75 74</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-medium">Follow us</p>
              <div className="mt-4 flex items-center gap-4 text-white/90">
                <Instagram className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
                <svg
                  className="w-5 h-5 cursor-pointer hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};

export default ContactForm;
