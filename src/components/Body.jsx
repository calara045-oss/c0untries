import React, { useEffect, useMemo, useState } from "react";
import CountriesList from "./CountriesList";
import FilterCheckbox from "./FilterCheckbox";
import SearchCountries from "./SearchCountries";
import FilterByRegion from "./FilterByRegion";
import Pagination from "./Pagination";
import SortCountries from "./SortCountries";
import LoadingComponent from "./LoadingComponent";

const Body = () => {
  const [countries, setCountries] = useState([]);
  const [filters, setFilters] = useState([]);
  const [sortBy, setSortBy] = useState("plh");
  const [searchTerm, setSearchTerm] = useState("");
  const [regionFilter, setRegionFilter] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 12;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=flags,name,population,area,independent,unMember,region,subregion,cca3",
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setCountries(json);
      } catch (err) {
        console.error("Failed to load countries:", err);
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  const handleSorting = (e) => setSortBy(e.target.value);

  const handleFilters = (value) => {
    setFilters((prev) =>
      prev.includes(value)
        ? prev.filter((filter) => filter !== value)
        : [...prev, value],
    );
  };

  // Derive the final list on the fly based on data, filters, and sort options.
  // useMemo ensures this only recalculates when these specific dependencies change.
  const displayedCountries = useMemo(() => {
    let result = countries;

    // 1. Apply Search Filter
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      result = result.filter((country) => {
        const { name, region, subregion } = country;
        return (
          name.common.toLowerCase().includes(lowerSearchTerm) ||
          (region && region.toLowerCase().includes(lowerSearchTerm)) ||
          (subregion && subregion.toLowerCase().includes(lowerSearchTerm))
        );
      });
    }

    // 2. Apply Filters
    if (regionFilter.length > 0) {
      result = result.filter((country) =>
        regionFilter.includes(country.region),
      );
    }

    if (filters.includes("independent")) {
      result = result.filter((country) => country.independent);
    }

    if (filters.includes("unmember")) {
      result = result.filter((country) => country.unMember);
    }

    // 3. Apply Sorting
    // We create a shallow copy [...result] so we don't mutate the original array
    result = [...result];

    switch (sortBy) {
      case "plh": // Population: Low to High
        return result.sort((a, b) => a.population - b.population);
      case "phl": // Population: High to Low
        return result.sort((a, b) => b.population - a.population);
      case "alh": // Area: Low to High
        return result.sort((a, b) => a.area - b.area);
      case "ahl": // Area: High to Low
        return result.sort((a, b) => b.area - a.area);
      case "naz": // Name: A to Z
        return result.sort((a, b) =>
          a.name.common.localeCompare(b.name.common),
        );
      case "nza": // Name: Z to A
        return result.sort((a, b) =>
          b.name.common.localeCompare(a.name.common),
        );
    }
  }, [countries, filters, sortBy, searchTerm, regionFilter]);

  const { paginatedCountries, totalPages } = useMemo(() => {
    const lastIndex = currentPage * countriesPerPage;
    const firstIndex = lastIndex - countriesPerPage;
    return {
      paginatedCountries: displayedCountries.slice(firstIndex, lastIndex),
      totalPages: Math.ceil(displayedCountries.length / countriesPerPage),
    };
  }, [displayedCountries, currentPage]);

  // if (loading) return <LoadingComponent />;

  return (
    <div className="bg-[#1C1D1F] px-4 py-8 w-[95%] mx-auto rounded-2xl -mt-31 z-10 relative text-amber-50 lg:w-11/12 lg:px-8 lg:py-6 shadow shadow-amber-50/10 lg:-mt-16">
      <div className="lg:flex lg:items-center lg:justify-between">
        <h2 className="font-semibold">
          Found {displayedCountries.length} countries
        </h2>
        <SearchCountries setSearchTerm={setSearchTerm} />
      </div>

      {/* Sidebar + Body */}
      <div className="lg:flex lg:gap-8">
        <aside className="lg:max-w-65">
          <div className="mt-8">
            <SortCountries handleSorting={handleSorting} />
          </div>

          <div className="mt-7">
            <div className="flex flex-wrap">
              <FilterByRegion
                region="Americas"
                isChecked={regionFilter.includes("Americas")}
                setRegionFilter={setRegionFilter}
              />
              <FilterByRegion
                region="Antarctic"
                isChecked={regionFilter.includes("Antarctic")}
                setRegionFilter={setRegionFilter}
              />
              <FilterByRegion
                region="Africa"
                isChecked={regionFilter.includes("Africa")}
                setRegionFilter={setRegionFilter}
              />
              <FilterByRegion
                region="Asia"
                isChecked={regionFilter.includes("Asia")}
                setRegionFilter={setRegionFilter}
              />
              <FilterByRegion
                region="Europe"
                isChecked={regionFilter.includes("Europe")}
                setRegionFilter={setRegionFilter}
              />
              <FilterByRegion
                region="Oceania"
                isChecked={regionFilter.includes("Oceania")}
                setRegionFilter={setRegionFilter}
              />
            </div>
          </div>

          <div className="mt-8">
            <span className="block text-sm font-semibold mb-2">Status</span>

            <FilterCheckbox
              label="Member of the United Nations"
              value="unmember"
              id="unmember"
              onChange={handleFilters}
              isChecked={filters.includes("unmember")}
            />

            <FilterCheckbox
              label="Independent"
              value="independent"
              id="independent"
              onChange={handleFilters}
              isChecked={filters.includes("independent")}
            />
          </div>
        </aside>

        <div className="grow">
          {loading ? (
            <LoadingComponent />
          ) : (
            <>
              <CountriesList countries={paginatedCountries} />
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Body;
