import React, { useEffect, useState } from "react";
import searchIcon from "../assets/Search.svg";

const SearchCountries = ({ setSearchTerm }) => {
  const [keyword, setKeyword] = useState("");
  const handleKeywordChange = (e) => {
    setKeyword(e.target.value);
  };

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      setSearchTerm(keyword.trim());
    }, 300);
    return () => clearTimeout(debounceTimeout);
  }, [keyword, setSearchTerm]);

  return (
    <div className="relative mt-8 lg:w-80 lg:mt-0">
      <input
        type="search"
        placeholder="Search by Name, Region, Subregion"
        className="min-w-full bg-[#282b30] py-3 pe-2 ps-10 text-sm rounded-xl font-semibold"
        onChange={handleKeywordChange}
        value={keyword}
      />
      <img
        src={searchIcon}
        alt="Search Icon"
        className="absolute top-1/2 transform -translate-y-1/2 left-2"
      />
    </div>
  );
};

export default SearchCountries;
