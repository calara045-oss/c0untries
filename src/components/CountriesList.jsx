import React from "react";
import { useNavigate } from "react-router-dom";

const CountriesList = ({ countries }) => {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto grow">
      <table className="w-full mt-9 border-collapse">
        <thead className="border-b text-sm text-left">
          <tr>
            <th className="pb-3 pe-10 ps-2 font-medium">Flag</th>
            <th className="pb-3 pe-4 font-medium">Name</th>
            {/* Added text-right for numbers, which is standard for tables */}
            <th className="pb-3 pe-4 font-medium text-right">Population</th>
            <th className="pb-3 pe-4 font-medium text-right">
              Area (km<sup>2</sup>)
            </th>
            <th className="pb-3 pe-2 font-medium">Region</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country) => (
            <tr
              key={country.name.common}
              className="relative hover:bg-[#282B30] cursor-pointer"
              onClick={() => navigate(`/country/${country.cca3.toLowerCase()}`)}
            >
              <td className="py-4 ps-2">
                <img
                  src={country.flags.png}
                  alt={country.flags.alt || "Flag"}
                  className="w-12 h-auto"
                />
              </td>
              <td className="py-4 pe-4 font-semibold">{country.name.common}</td>
              {/* Added text-right for numbers, which is standard for tables */}
              <td className="py-4 pe-4 text-right">
                {country.population.toLocaleString()}
              </td>
              <td className="py-4 pe-4 text-right">
                {country.area.toLocaleString()}
              </td>
              <td className="py-4 pe-2">{country.region}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CountriesList;
