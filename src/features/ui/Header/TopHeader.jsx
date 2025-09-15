import { LuSquareMenu } from "react-icons/lu";
import { useState, useRef, useEffect } from "react";
import { IoIosArrowBack } from "react-icons/io";
function TopHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // const toggleMenu = () => {
  //   setIsMenuOpen((prev) => !prev);
  //   setIsSubMenuOpen(false);
  // };

  const toggleSubMenu = () => {
    setIsSubMenuOpen((prev) => !prev);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
        setIsSubMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <h1 className="text-6xl text-[#000C66] font-semibold mb-10" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>مدیای خود را وارد کنید</h1>

      {/* Menu Icon */}
      <LuSquareMenu
        size={30}
        className="hover:underline absolute top-0 right-0 text-[#000C66] cursor-pointer"
        // onClick={toggleMenu}    // open/close on click
        onMouseEnter={() => setIsMenuOpen(true)} // open on hover
      //  onMouseLeave={() => setIsMenuOpen(false)}
      />

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div
          ref={menuRef}
          className="absolute top-10 right-0 bg-white shadow-lg rounded-md p-4 z-50 w-48"
        >
          <ul className="space-y-2 text-xl text-[#05445E]">
            <li className="hover:underline cursor-pointer" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>ورود</li>

            {/* Services with hover + click submenu */}
            <li
              className="relative group"
              onClick={toggleSubMenu}
              onMouseEnter={() => setIsSubMenuOpen(true)}
              onMouseLeave={() => setIsSubMenuOpen(false)}
            >
         <span className="flex relative">
         <button className="hover:underline cursor-pointer w-full " style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>
              خدمات
              </button>
              <IoIosArrowBack className="absolute top-1/4"/>

         </span>

              {/* Submenu */}
              {isSubMenuOpen && (
                <ul className="absolute top-0 right-full mr-2 bg-white shadow-md rounded-md p-2 w-40 z-50">
                  <li className="hover:underline cursor-pointer" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>جستجوی تصاویر</li>
                  <li className="hover:underline cursor-pointer" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>جستجوی صوت</li>
                  <li className="hover:underline cursor-pointer" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>جستجوی ویدئو</li>
                </ul>
              )}
            </li>

            <li className="hover:underline cursor-pointer" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>خروج</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default TopHeader;
