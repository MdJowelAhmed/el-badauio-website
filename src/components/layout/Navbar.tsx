"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { mainNavigation } from "@/constants/navigation";
import logo from "@/assets/home/logo.png";
import Image from "next/image";
import { useGetUserProfileQuery } from "@/redux/apiSlices/authSlice";
import Loading from "@/app/loading";
import { getImageUrl } from "@/utils/getImageUrl";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const hideOnMobile = pathname.startsWith("/profile");

  const [lang, setLang] = useState<"en" | "fr">("fr");

  const setTranslate = (value: "en" | "fr") => {
    setLang(value);
    try {
      const expires = new Date(
        Date.now() + 365 * 24 * 60 * 60 * 1000
      ).toUTCString();
      document.cookie = `googtrans=/en/${value}; expires=${expires}; path=/`;
      const applyGlobal = (globalThis as any)?.__applyTranslate;
      if (typeof applyGlobal === "function") {
        applyGlobal(value);
        return;
      }
      const combo = document.querySelector(
        ".goog-te-combo"
      ) as HTMLSelectElement | null;
      if (combo) {
        combo.value = value;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        let attempts = 0;
        const timer = setInterval(() => {
          const cmb = document.querySelector(
            ".goog-te-combo"
          ) as HTMLSelectElement | null;
          if (cmb) {
            cmb.value = value;
            cmb.dispatchEvent(new Event("change", { bubbles: true }));
            clearInterval(timer);
          } else {
            attempts++;
            if (attempts > 40) clearInterval(timer);
          }
        }, 200);
      }
    } catch {}
  };

  useEffect(() => {
    try {
      const c = document.cookie
        .split(";")
        .find((x) => x.trim().startsWith("googtrans="));
      if (c) {
        const v = decodeURIComponent(c.split("=")[1] || "");
        const parts = v.split("/");
        const tgt = parts[parts.length - 1] || "en";
        if (tgt === "fr" || tgt === "en") setLang(tgt as any);
      } else {
        setTranslate("fr");
      }
    } catch {}
  }, []);

  const {
    data: userProfile,
    isLoading,
    isError,
  } = useGetUserProfileQuery(undefined);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loading />
      </div>
    );
  }

  const userData = userProfile?.data;
  console.log(userData);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className={`bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 ${
        hideOnMobile ? "hidden lg:block" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="El Badaoui"
                width={86754100}
                height={8657450}
                className="w-32 h-12"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {mainNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <select
              value={lang}
              onChange={(e) => setTranslate(e.target.value as any)}
              className="ml-4 text-gray-700 bg-white px-3 mx-5 py-2 rounded-md text-sm border border-gray-200 hover:border-gray-300"
              aria-label="Language"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
            <Link
              href="/estimate-my-work"
              className="bg-[#F22542] hover:bg-[#F22542]/80 text-white px-8 py-4 rounded-tr-3xl rounded-bl-3xl text-sm font-medium transition-colors duration-200"
            >
              Estimate your project
            </Link>

            {!isError && userData ? (
              <Link
                href={"/profile"}
                className="text-gray-700 hover:text-red-600 border px-3 py-2 ml-5 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {(userData.firstName || userData.name || "Profile").toString()}
              </Link>
            ) : (
              <Link
                href={"/login"}
                className="text-gray-700 hover:text-red-600 px-3 py-2 ml-5 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Profile & Menu */}
          <div className="lg:hidden flex items-center gap-4">
            {!isError && userData && (
              <Link
                href="/profile"
                className="flex items-center justify-center w-8 h-8 rounded-full overflow-hidden border border-gray-200"
              >
                {userData.image ? (
                  <Image
                    src={getImageUrl(userData.image)}
                    alt="Profile"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="w-full h-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                    {userData.firstName?.[0] || userData.name?.[0] || "U"}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm text-gray-700">Language</span>
              <select
                value={lang}
                onChange={(e) => setTranslate(e.target.value as any)}
                className="text-gray-700 bg-white px-3 py-2 rounded-md text-sm border border-gray-200"
                aria-label="Language"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {/* <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link> */}
          </div>
        </div>
      )}
    </nav>
  );
}
