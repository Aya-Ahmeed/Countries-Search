import "./App.css";

function Card({ country }) {
 
  return (
    <div className="card">
      <img src={country.flags.png} alt={country.name.common} />
      <h4>{country.name.common}</h4>
      <p>
        <strong>Region:</strong> {country.region}
      </p>
      <p>
        <strong>Capital:</strong> {country.capital ? country.capital[0] : "Nothing"}
      </p>
    </div>
  );
}

export default Card;