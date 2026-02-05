import React from 'react';

const Watch = ({watch}) => {
    const {name,price,brand,features} = watch;
    return (
        <div>
            <h2>1-Watches : {name}</h2>
            <p>2-Price: {price}</p>
            <p>3-Brand: {brand}</p>
            <p>4-Brand: {features}</p>

        </div>
    );
};

export default Watch;