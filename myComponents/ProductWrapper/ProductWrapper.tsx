import { Product } from '@/Interfaces/products.interface'
import { getAllProducts } from '@/services/allProducts.service'
import React from 'react'
import ProductCard from '../ProductCard/ProductCard'

export default async function ProductWrapper() {
    let products: Product[] = [];

    try {
        const productData = await getAllProducts();
        products = productData?.data || [];
    } catch (error) {
        console.log("API Error:", error);
    }

    return (
        <section className="py-10">
            <div className="container">

                <h2 className="text-2xl font-bold mb-4">
                    Featured Products
                </h2>

                <span className="text-sm text-gray-500">
                    Showing {products.length} products
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-8">

                    {products.length === 0 ? (
                        // 🔥 fallback (زي اللي إنت شايفه في مواقع كبيرة)
                        <>
                            <div className="col-span-full text-center py-10">
                                <p className="text-lg font-semibold">
                                    No products available now 👀
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Please check again later
                                </p>
                            </div>
                        </>
                    ) : (
                        products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    )}

                </div>
            </div>
        </section>
    );
}
