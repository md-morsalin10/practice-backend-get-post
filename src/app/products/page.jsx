import ProductsCard from '@/components/ProductsCard/ProductsCard';
import ProductsModal from '@/components/ProductsModal/ProductsModal';
import React from 'react';

const ProductsPage = async() => {
    const res = await fetch('http://localhost:8000/products');
    const products = await res.json();

    return (
        <div>
            <h2>Products: {products.length}</h2>

            <div className='container mx-auto grid grid-cols-3 gap-4'>
                {
                    products.map(product=> <ProductsCard key={product.id} product={product}></ProductsCard>)
                }
            </div>

            <div className='flex justify-center items-center py-5'>
                <ProductsModal/>
            </div>
        </div>
    );
};

export default ProductsPage;