import PlantCard from "./PlantCard";

function PlantList ({plants, addToCart}) {
    return (
        <ul className="plant-list">
            {plants.map((plant) => {
                return (
                    <PlantCard key={plant.id} plant={plant} addToCart={addToCart}/>
                )
            })}
        </ul>
    )
}

export default PlantList;