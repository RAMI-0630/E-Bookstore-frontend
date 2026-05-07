import { Link } from "react-router-dom";
import Logo from "../../assets/icons8-books-96.png";
import { useEffect, useState } from "react";
import { Search } from "../Sections/Search";
import { DropDownLoggedIn, DropDownLoggedOut } from "../index";
import { useCart } from "../../context";
export const Header = () => {
  const { cartList } = useCart();
  const [dark, setDark] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false,
  );
  const [showSearch, setShowSearch] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  const token = JSON.parse(sessionStorage.getItem("token"));
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(dark));
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <header>
      <nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
          <Link to="/" className="flex items-center">
            <img src={Logo} className="mr-3 h-10" alt="E-BookStore Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              E-BookStore
            </span>
          </Link>
          <div className="flex items-center relative">
            <span
              onClick={() => setDark(!dark)}
              className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-gear-fill"
            ></span>
            <span
              onClick={() => setShowSearch(!showSearch)}
              className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-search"
            ></span>
            <Link to="/cart" className="text-gray-700 dark:text-white mr-5">
              <span className="text-2xl bi bi-bag-fill relative">
                <span className="text-white text-sm absolute -top-1 left-2.5 bg-rose-500 px-1 rounded-full ">
                  {cartList.length}
                </span>
              </span>
            </Link>
            <span
              onClick={() => setDropDown(!dropDown)}
              className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-person-circle"
            ></span>
            {dropDown && (
              <div>
                {token ? (
                  <DropDownLoggedIn setDropDown={setDropDown} />
                ) : (
                  <DropDownLoggedOut setDropDown={setDropDown} />
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
      <nav className="bg-gray-50 dark:bg-gray-700"></nav>
      {showSearch && <Search setShowSearch={setShowSearch} />}
    </header>
  );
};
