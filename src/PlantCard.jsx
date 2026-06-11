function PlantCard ({plant, addToCart}) {
    return (
        <li >
            <img src={plant.image} alt={plant.name}/>
            <h2>{plant.name}</h2>
            <button onClick={() => addToCart(plant)}>Add to cart</button>
        </li>
    )
}

export default PlantCard;