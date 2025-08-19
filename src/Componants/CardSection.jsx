import Card from "./Card";
import "./App.css";

function CardSection({ countries }) {
  return (
    <div className="card-section">
      {countries.map((coun) => (
        <Card key={coun.name.common} country={coun} />
      ))}
    </div>
  );
}

export default CardSection;