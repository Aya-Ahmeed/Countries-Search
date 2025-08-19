import { useEffect, useState } from "react";
import CardSection from "./Componants/CardSection";
import Nav from "./Componants/Nav";
import SearchAndFilter from "./Componants/SearchAndFilter";
import "./Componants/App.css";

function App() {

  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,region,capital,flags")
      .then((result) => result.json())
      .then((data) => {
        setCountries(data);
        setFiltered(data);
      });
  }, []);

  useEffect(() => {
    let result = countries;

    if (search) {
      result = result.filter((coun) =>
        coun.name.common.includes(search)
      );
    }

    if (region) {
      result = result.filter((coun) => coun.region == region);
    }

    setFiltered(result);
  }, [search, region, countries]);

  return (
    <div>
      <Nav />
      <SearchAndFilter setSearch={setSearch} setRegion={setRegion} />
      <CardSection countries={filtered} />
    </div>
  );
}

export default App;