import { useEffect, useState } from "react";
import Bottle from "./Bottle";

const hotBottles = () => {

    const [bottles,setBottles] = useState([]);
    const [cart,setCart] = useState([])
    useEffect(() =>{
        fetch('https://raw.githubusercontent.com/ProgrammingHero1/B10-memorable-water-bottle/refs/heads/main/public/bottles.json')
        .then(res => res.json())
        .then(data => setBottles(data))
    },[]);
    const handleAddToCart =Bottle =>{
        const newCart =[...cart,Bottle];
        setCart(newCart);
    }

    return (
        <div>
            <h2>Bottles Here:{bottles.length}</h2>
            {
                bottles.map(bottle => <Bottle 
                key={bottle.id}></Bottle>)
                Bottles={bottle}
                handleAddToCart={handleAddToCart}
            }
        </div>
    );
};

export default hotBottles;