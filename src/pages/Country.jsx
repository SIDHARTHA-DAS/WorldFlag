import { useEffect, useTransition } from "react";
import { getCountryData } from "../api/PostApi";
import { useState } from "react";
import Loader from "../Components/Ui/Loader";
import CountryCard from "./CountryCard";
import SearchFilter from "../Components/Ui/SearchFilter";

const Country = () => {
  const [ispending, startTransition] = useTransition();
  const [country, setCountry] = useState([]);
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      console.log(res);
      setCountry(res.data);
    });
  }, []);

  if (ispending) return <Loader />;

  console.log(search, filter);

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  const filterCountries = country.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        country={country}
        setCountry={setCountry}
      />
      <ul className="grid grid-four-cols">
        {filterCountries.map((country, i) => {
          return <CountryCard key={i} country={country} />;
        })}
      </ul>
    </section>
  );
};

export default Country;
