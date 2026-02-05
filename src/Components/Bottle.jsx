const Bottle = ({Bottle,handleAddToCart}) => {
    const {name,img,price} =Bottle;
    return (
        <div>
            <div>
            <h3>Bottle : {name}</h3>
            <img src={img} alt="" />
            <p>Price:{price}</p>
            <button onClick={() => handleAddToCart(Bottle)}>Purchase</button>
        </div>
        <div>
      <h3>Memorable water Bottle </h3>
        </div>
        </div>
    );
};

export default Bottle;