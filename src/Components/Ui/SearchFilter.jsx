import React from "react";

const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  country,
  setCountry,
}) => {
  const handelinputchnage = (event) => {
    event.preventDefault();
    setSearch(event.target.value);
  };

  const handleSelectChange = (event) => {
    event.preventDefault();
    setFilter(event.target.value);
  };

  const sortCountries = (value) => {
    const sortCountries = [...country].sort((a, b) => {
      return value === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountry(sortCountries);
  };
  return (
    <section
      className="section-searchFilter container 
        flex flex-wrap items-center gap-4 md:gap-6 lg:gap-10"
    >
      {/* 🔍 Search Box */}
      <div className=" bg-green-box min-w-5">
        <input
          type="text"
          placeholder="search"
          value={search}
          onChange={handelinputchnage}
          name="text"
          // className="w-full p-2 outline-none"
        />
      </div>

      {/* Asc Button */}
      <div className="w-full sm:w-auto">
        <button
          onClick={() => sortCountries("asc")}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Asc
        </button>
      </div>

      {/* Desc Button */}
      <div className="w-full sm:w-auto">
        <button
          onClick={() => sortCountries("des")}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Desc
        </button>
      </div>

      {/* Select Filter */}
      <div className="w-full sm:w-auto">
        <select
          className="select-section min-w-5 sm:w-auto px-3 py-2"
          value={filter}
          onChange={handleSelectChange}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};

export default SearchFilter;
