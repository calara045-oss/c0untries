import React from "react";

const FilterByRegion = ({ region, isChecked, setRegionFilter }) => {
  const handleChange = (e) => {
    setRegionFilter((prev) =>
      prev.includes(e.target.value)
        ? prev.filter((r) => r !== e.target.value)
        : [...prev, e.target.value],
    );
  };
  return (
    <label>
      <input
        type="checkbox"
        value={region}
        className="hidden peer"
        id="region"
        checked={isChecked}
        onChange={handleChange}
      />
      <span
        className={`font-semibold p-2 rounded-xl cursor-pointer me-4 inline-block mb-4 ${isChecked ? "peer-checked:bg-[#282b30]" : "peer-checked:bg-[#1c1d1f]"}`}
      >
        {region}
      </span>
    </label>
  );
};

export default FilterByRegion;
