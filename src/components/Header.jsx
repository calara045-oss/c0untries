import React from "react";
import logo from "../assets/Logo.svg";
import heroSm from "../assets/hero-image-sm.jpg";
import hero from "../assets/hero-image.jpg";

const Header = () => {
  return (
    <header className="h-75 relative overflow-hidden">
      <img
        src={logo}
        alt="Logo"
        className="absolute top-16 left-[50%] translate-x-[-50%] lg:top-30"
      />
      <img
        src={heroSm}
        alt="Hero"
        className="object-cover h-100 lg:hidden object-center"
      />
      <img
        src={hero}
        alt="Hero"
        className="hidden lg:inline object-cover h-100 object-center"
      />
    </header>
  );
};

export default Header;
