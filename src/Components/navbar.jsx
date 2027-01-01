import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import language from '../assets/icons/lang.png';
import logo from '../assets/logo.png';

function Navbar() {
  const [isDropDown, setIsDropDown] = useState(false);
  const { t, i18n } = useTranslation();
  const isEng = i18n.resolvedLanguage !== 'my';

  const navLinks = [
    { name: t("navbar.services"), href: "#services" },
    { name: t("navbar.booking"), href: "#booking" },
    { name: t("navbar.contact"), href: "#contact" }
  ];

  const toggleLanguage = () => {
    const nextLanguage = isEng ? 'my' : 'en';
    localStorage.setItem('lang', nextLanguage);
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-10 py-3 gap-4">
        
        {/* ဘယ်ဘက်: Logo + နာမည် */}
        <div className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="Naung Yoe Logo" className="size-10 sm:size-12 object-contain shrink-0" />
          <div>
            <h1 className="text-[0.8rem] sm:text-[0.95rem] font-bold font-sans text-main leading-tight">
              {t("navbar.name of business")}
            </h1>
            <h3 className="font-bold text-[0.65rem] sm:text-[0.8rem] font-sans text-gray-700">
              {t("navbar.location and phone")}
            </h3>
          </div>
        </div>

        {/* အလယ်: Nav Links (1024px အထက်မှ ပေါ်မယ်) */}
        <div className="hidden lg:flex items-center gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg font-medium text-[1rem] hover:text-button text-main"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* ညာဘက်: Eng + Login/Register (1024px အထက်မှ ပေါ်မယ်) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={toggleLanguage}
            className="flex items-center justify-center gap-1 border border-main rounded-sm py-1 px-2.5 shadow-sm font-medium text-[0.9rem]"
          >
            <img src={language} alt="language switch icon" className="w-4" />
            <span>{isEng ? "Eng" : "MM"}</span>
          </button>

          <button className="rounded-sm py-1.5 px-3 bg-main text-white font-sans text-[0.9rem] font-medium">
            {t("navbar.login and register")}
          </button>
        </div>

        {/* ညာဘက်: Hamburger ခလုတ် (1024px အောက်မှာပဲ ပေါ်မယ်) */}
        <button
          onClick={() => setIsDropDown(!isDropDown)}
          className="lg:hidden p-2 text-2xl text-main shrink-0"
          aria-label="Toggle Menu"
        >
          {isDropDown ? <span>&times;</span> : <span>&#9776;</span>}
        </button>

      </div>

      {/* Mobile Dropdown Menu (1024px အောက်မှာ ☰ နှိပ်မှ ပေါ်မယ်) */}
      {isDropDown && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-md flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsDropDown(false)}
              className="py-2 font-medium text-[0.9rem] text-main hover:text-button border-b border-gray-100"
            >
              {link.name}
            </a>
          ))}

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={toggleLanguage}
              className="flex-1 flex items-center justify-center gap-1.5 border border-main rounded-sm py-2 font-medium text-[0.9rem]"
            >
              <img src={language} alt="language switch icon" className="w-4" />
              <span>{isEng ? "Eng" : "MM"}</span>
            </button>

            <button className="flex-1 rounded-sm py-2 bg-main text-white font-sans text-[0.9rem] font-medium">
              {t("navbar.login and register")}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;