import React from "react";

const FilterCheckbox = ({ label, id, isChecked, onChange }) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        id={id}
        checked={isChecked}
        onChange={() => onChange(id)}
        className="cursor-pointer"
      />
      <label htmlFor={id} className="font-semibold ms-2 cursor-pointer">
        {label}
      </label>
    </div>
  );
};

export default FilterCheckbox;
