// src/pages/Products.jsx
import { useEffect, useState } from "react";
import { fetchData } from "../Components/Api";
import Addtocart from "../Components/Addtocartbutton";
import { Link } from "react-router-dom";

export default function Products() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const getProducts = async () => {
            const products = await fetchData();
            setData(products);
        };
        getProducts();
    }, []);

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
                🛍️ Products List
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data.map((item) => (
                        <Link
                            key={item.id}
                            to={`/product/${item.id}`} 
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-4 flex flex-col items-center text-center"
                        >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-48 h-48 object-cover rounded-xl mb-4"
                        />
                        <h1 className="text-lg font-semibold mb-1">{item.title}</h1>
                        <p className="text-sm text-gray-500 capitalize">
                            Category: {item.category}
                        </p>
                        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                            {item.description}
                        </p>
                        <p className="text-blue-600 font-bold text-lg mb-1">
                            ${item.price}
                        </p>
                        <p className="text-yellow-500 text-sm mt-1">
                            ⭐ Rating: {item.rating?.rate} ({item.rating?.count} reviews)
                        </p>
                        <Addtocart />
                        </Link>
                ))}
            </div>
        </div>

    );
}
