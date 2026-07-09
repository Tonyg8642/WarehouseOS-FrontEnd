import "./ItemCard.css";

export default function ItemCard({ item }) {
  return (
    <div className="item-card">
      <img className="item-card__image" src={item.image} alt={item.name} />

      <div className="item-card__content">
        <h3>{item.name}</h3>
        <p>{item.department}</p>
        <p>${item.price}</p>
        <p>
          {item.warehouse} • {item.aisle} / {item.bay}
        </p>
      </div>
    </div>
  );
}
