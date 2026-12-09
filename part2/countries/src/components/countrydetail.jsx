import Weather from "./weather";

const CountryDetail = ({ country }) => {
  const capital = country.capital ? country.capital[0] : null;
  const languages = country.languages ? Object.values(country.languages) : [];

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>Capital {capital || "N/A"}</div>
      <div>Area {country.area}</div>

      <h3>Languages</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="150"
      />

      {capital && <Weather capital={capital} />}
    </div>
  );
};

export default CountryDetail;
