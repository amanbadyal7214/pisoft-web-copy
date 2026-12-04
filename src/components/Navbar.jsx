import React from 'react';
import imgscr from "/PI-LOGO.png";

export default function Navbar() {
  return (
    <nav className="shrink-0">
      <a
        href="/"
        className="inline-flex items-center mt-3 ml-2 lg:mt-0 lg:ml-0"
      >
        <img
          src={imgscr}
          alt="Pisoft Innovative IT Solutions logo"
          width="240"
          height="80"
          loading="eager"
          sizes="(max-width: 640px) 130px, (max-width: 768px) 160px, 240px"
          className="h-10 sm:h-11 md:h-12 lg:h-14 xl:h-16 w-auto object-contain"
        />
      </a>
    </nav>
  );
}
