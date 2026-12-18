
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigation } from "@/data/navigation";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-wrap">

        {/* LOGO */}
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="SmileCare Dental Studio Home"
        >
          <Image
            src="/images/logo/log.jpeg"
            alt="SmileCare Dental Studio"
            width={190}
            height={65}
            priority
            className="brand-logo"
          />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`mobile-toggle ${open ? "active" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="toggle-icon">
            {open ? <X size={25} /> : <Menu size={25} />}
          </span>
        </button>

        {/* NAVIGATION */}
        <nav
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
        >
          <div className="nav-links">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={{
                  "--item-index": index,
                } as React.CSSProperties}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            <span>Book Appointment</span>
            <ArrowUpRight size={18} />
          </Link>
        </nav>
      </div>

      {/* MOBILE OVERLAY */}
      <button
        className={`nav-overlay ${open ? "show" : ""}`}
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
