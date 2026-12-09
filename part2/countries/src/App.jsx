import { useState, useEffect } from "react";
import axios from "axios";
import CountryDetail from "./components/countrydetail";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(response.data);
      });
  }, []);

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setSelectedCountry(null);
  };

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const renderContent = () => {
    if (!search.trim()) {
      return null;
    }

    if (selectedCountry) {
      return <CountryDetail country={selectedCountry} />;
    }

    if (filteredCountries.length > 10) {
      return <div>Too many matches, specify another filter</div>;
    }

    if (filteredCountries.length > 1) {
      return (
        <div>
          {filteredCountries.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{" "}
              <button onClick={() => setSelectedCountry(country)}>Show</button>
            </div>
          ))}
        </div>
      );
    }

    if (filteredCountries.length === 1) {
      return <CountryDetail country={filteredCountries[0]} />;
    }

    return <div>No matches found</div>;
  };

  return (
    <div>
      <div>
        find countries <input value={search} onChange={handleSearchChange} />
      </div>
      {renderContent()}
    </div>
  );
};

export default App;
