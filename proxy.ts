import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
    console.log('req form proxy', req.nextUrl.pathname);
    if(req.nextUrl.pathname.includes('/cart') || req.nextUrl.pathname.includes('/orders')) {
        const token = await getToken({req, secret: process.env.AUTH_SECRET})
        if(!token) {
            return NextResponse.redirect(`${process.env.BASE_URL}/login`)
        } else {
            return NextResponse.next()
        }
    }
}

export const config =  {
    matcher: ['/cart', '/orders']
}