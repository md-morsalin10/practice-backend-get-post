import React from 'react';

const ProductsCard = ({ product }) => {
    console.log(product);

    return (
        <div className='p-4 border border-slate-600 rounded-2xl flex justify-between items-center'>
            <div>
                <h2 className='text-xl text-white font-bold'>{product.name}</h2>
                <p className='text-gray-300'>{product.colors}</p>
            </div>
            <div>
                <h2 className='text-3xl font-bold text-green-600'>${product.price}</h2>
            </div>
        </div>
    );
};

export default ProductsCard;