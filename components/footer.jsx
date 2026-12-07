"use client";
import {
  DribbbleIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const links = [
    { name: "Home", href: "#terms-of-service" },
    { name: "Paquetes", href: "#privacy-policy" },
    { name: "Galeria", href: "#security" },
    { name: "Contacto", href: "#sitemap" },
  ];
  return (
    <motion.footer
      className="flex flex-col items-center px-4 md:px-16 lg:px-24 justify-center w-full pt-16 mt-40 glass border-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <a href="https://prebuiltui.com?utm_source=genesis">
        <Image
          src="/assets/logo.svg"
          alt="logo"
          className="h-8.5 w-auto"
          width={205}
          height={48}
        />
      </a>

      <div className="flex flex-wrap items-center justify-center gap-8 py-8">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="transition hover:text-gray-300"
          >
            {link.name}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-6 pb-6">
        <a
          href="https://www.facebook.com/mqrecepciones"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="hover:-translate-y-0.5 text-gray-200 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
          </svg>
        </a>

        <a
          href="https://www.instagram.com/mqrecepciones"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:-translate-y-0.5 text-gray-200 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
          </svg>
        </a>

        <a
          href="https://www.tiktok.com/@mqrecepciones"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="hover:-translate-y-0.5 text-gray-200 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
          </svg>
        </a>

        <a
          href="https://www.youtube.com/@mqrecepciones"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="hover:-translate-y-0.5 text-gray-200 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </a>
      </div>
      <hr className="w-full border-white/20 mt-6" />
      <div className="flex flex-col md:flex-row items-center w-full justify-between gap-4 py-4">
        <p>By Pengrafic</p>
        <p>
          Copyright © 2027{" "}
          <a href="https://www.pengrafic.com">MQ - Recepciones</a>.
        </p>
      </div>
    </motion.footer>
  );
}
