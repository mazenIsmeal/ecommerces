'use client'
import { getDataCart } from "@/app/cart/cart.action";
import { createContext, useEffect, useState } from "react";


export const CartContext = createContext({});

export default function CartContextProvider({ children }: { children: React.ReactNode; }) {
    const [cartItem, setCartItem] = useState(0)

    async function getCountCart() {
        try {
            const data = await getDataCart()
            setCartItem(data.numOfCartItems)
            console.log('context data cart => ', cartItem);
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getCountCart()
    }, [])

    return <>
        <CartContext.Provider value={{ cartItem, setCartItem }}>
            {children}
        </CartContext.Provider>
    </>

}