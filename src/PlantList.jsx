import PlantCard from "./PlantCard";
import "./plant.css"

function PlantList ({plants, addToCart}) {
    return (
        <ul className="plants">
            {plants.map((plant) => {
                return (
                    <PlantCard key={plant.id} plant={plant} addToCart={addToCart}/>
                )
            })}
        </ul>
    )
}

export default PlantList;