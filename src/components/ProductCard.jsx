
function ProductCard(props) {
  return (
    <div className="product-card">
      <img src={props.image} alt={props.name} />

      <h3>{props.name}</h3>

      <p className="price">Rs. {props.price}</p>

      <p className={props.available ? "in-stock" : "out-stock"}>
        {props.available ? "In Stock" : "Out of Stock"}
      </p>

      <button disabled={!props.available}>
        {props.available ? "Buy Now" : "Unavailable"}
      </button>
    </div>
  )
}

export default ProductCard
