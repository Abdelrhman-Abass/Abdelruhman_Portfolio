import React from "react";
import { footerContent, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mb-10 px-4 text-center text-gray-500 dark:text-gray-400">
      <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        {footerContent.tagline}
      </p>
      <p className="mb-4 text-xs">{footerContent.availability}</p>
      <p className="text-xs">
        <span className="font-semibold">About this website:</span>{" "}
        {footerContent.builtWith}
      </p>
      <p className="mt-4 text-xs">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
