import React from "react";
import ExpandDownIcon from "../assets/Expand_down.svg";

const SortCountries = ({ handleSorting }) => {
  return (
    <>
      <label
        htmlFor="sortCountries"
        className="block text-sm font-semibold mb-2"
      >
        Sort by
      </label>
      <div className="relative">
        <select
          name="sortCountries"
          id="sortCountries"
          className="w-full border rounded-lg p-3 font-semibold bg-[#1c1d1f] cursor-pointer appearance-none"
          onChange={handleSorting}
        >
          <option value="plh">Population (Low → High)</option>
          <option value="alh">Area (Low → High)</option>
          <option value="nza">Name (Z → A)</option>
          <option value="phl">Population (High → Low)</option>
          <option value="ahl">Area (High → Low)</option>
          <option value="naz">Name (A → Z)</option>
        </select>
        <img
          src={ExpandDownIcon}
          alt="Expand Down"
          className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none"
        />
      </div>
    </>
  );
};

export default SortCountries;
