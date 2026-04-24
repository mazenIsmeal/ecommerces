import { getAllCategory } from "@/services/category.service";
import Image from "next/image";
import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";

export default async function Category() {
    let categories = [];

    try {
        const data = await getAllCategory();
        categories = data?.data || [];
    } catch (error) {
        console.log("Category API Error:", error);
    }

    return (
        <section id="categories" className="py-10">
            <div className="container mx-auto px-4">

                {/* 🔥 Header static */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
                    <div className="flex items-center gap-3 my-8">
                        <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full" />
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                            Shop By <span className="text-emerald-600">Category</span>
                        </h2>
                    </div>

                    <a
                        className="text-green-600 self-end sm:self-auto hover:text-primary-700 font-medium flex items-center cursor-pointer"
                        href="categories"
                    >
                        View All Categories
                        <FaLongArrowAltRight />
                    </a>
                </div>

                {/* 🔥 Dynamic part */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

                    {categories.length === 0 ? (
                        <p className="col-span-full text-center font-semibold text-gray-500">
                            No categories available right now 👀
                        </p>
                    ) : (
                        categories.map((cate) => (
                            <Link
                                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group cursor-pointer"
                                href={`/category/${cate._id}`}
                                key={cate._id}
                            >
                                <div className="h-20 w-20 overflow-hidden bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-200 transition">
                                    <Image
                                        src={cate.image}
                                        width={300}
                                        height={300}
                                        alt={cate.name}
                                    />
                                </div>
                                <h3 className="font-medium">{cate.name}</h3>
                            </Link>
                        ))
                    )}

                </div>
            </div>
        </section>
    );
}
