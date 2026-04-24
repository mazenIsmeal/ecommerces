'use server'
import { getDecodedUserToken } from "@/lib/getUserToken";


export async function addWishlist(productId: string) {
    const token = await getDecodedUserToken();
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
        method: 'POST',
        body: JSON.stringify({productId}),
        headers: {
            token: token as string,
            'Content-Type': 'application/json'
        }
    })
    const data = await res.json();
    console.log(data, 'wishlist item');
}