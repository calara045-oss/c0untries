import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import LoadingComponent from "../components/LoadingComponent";
import Header from "../components/Header";

const CountryDetail = () => {
  const { countryId } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountryData = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/alpha/${countryId}`,
        );
        const data = await res.json();
        setCountry(data[0]);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountryData();
  }, [countryId]);

  if (loading) return <LoadingComponent />;

  if (!country)
    return (
      <div className="text-white bg-[#1c1d1f] h-screen p-10">
        Country not found.
      </div>
    );

  return (
    <div className="pb-8 bg-[#1C1D1F] min-h-screen">
      <Header />
      <div className="bg-[#1C1D1F] px-4 py-8 w-[95%] mx-auto rounded-2xl -mt-31 z-10 relative text-amber-50 lg:w-11/12 lg:px-8 lg:py-6 shadow shadow-amber-50/10 lg:-mt-16">
        <button
          className="cursor-pointer py-2 px-4 rounded-lg transition-all hover:bg-[#282b30]"
          onClick={() => navigate(-1)}
        >
          {"<"} Back
        </button>

        <div className="flex flex-col lg:flex-row gap-12 mt-8">
          <div className="grow">
            <img
              src={country.flags.svg}
              alt={`${country.name.common} flag`}
              className="max-w-105 w-full"
            />
            <h2 className="text-3xl font-semibold mb-4 mt-8">
              {country.name.common}
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-gray-300">
              <div className="space-y-2">
                <p>
                  <span className="font-semibold text-white">Native Name:</span>{" "}
                  {Object.values(country.name.nativeName || {})[0]?.common ||
                    "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-white">Population:</span>{" "}
                  {country.population.toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold text-white">Region:</span>{" "}
                  {country.region}
                </p>
                <p>
                  <span className="font-semibold text-white">Sub Region:</span>{" "}
                  {country.subregion}
                </p>
                <p>
                  <span className="font-semibold text-white">Capital:</span>{" "}
                  {country.capital?.[0]}
                </p>
              </div>

              <div className="space-y-2">
                <p>
                  <span className="font-semibold text-white">
                    Top Level Domain:
                  </span>{" "}
                  {country.tld?.[0]}
                </p>
                <p>
                  <span className="font-semibold text-white">Currencies:</span>{" "}
                  {Object.values(country.currencies || {})
                    .map((c) => c.name)
                    .join(", ")}
                </p>
                <p>
                  <span className="font-semibold text-white">Languages:</span>{" "}
                  {Object.values(country.languages || {}).join(", ")}
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:w-78.75">
            <h2 className="font-semibold mb-4">
              Neighbouring Countries (
              {country.borders ? country.borders.length : 0})
            </h2>
            <div className="flex flex-wrap gap-4">
              {country.borders ? (
                country.borders.map((border) => (
                  <Link
                    key={border}
                    to={`/country/${border.toLowerCase()}`}
                    className="px-3 py-1 bg-[#282b30] rounded-lg transition-all hover:bg-[#3a3d42]"
                  >
                    {border}
                  </Link>
                ))
              ) : (
                <span>No neighbouring countries found.</span>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;
