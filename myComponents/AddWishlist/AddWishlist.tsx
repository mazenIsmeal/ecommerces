'use client'
import { addWishlist } from '@/app/wishlist/wishlist.action'
import React from 'react'
import { CiHeart } from 'react-icons/ci'

export default function AddWishlist({ id }: { id: string }) {
    async function handleAddWishlist() {
        addWishlist(id)
        console.log(id);

    }
    return <>
        <div onClick={handleAddWishlist} className="iconCircle">
            <CiHeart />
        </div>
    </>
}
