
import { useEffect, useState } from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchData } from "../Components/Api";

export default function Home() {
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchData();
      const randomItems = data.sort(() => 0.5 - Math.random()).slice(0, 3);
      setTopProducts(randomItems);
    };
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-blue-950 from-blue-600 to-indigo-700 text-white flex flex-col items-center py-10 px-6">
      
      <div className="text-center max-w-2xl mb-12">
        <div className="flex justify-center mb-6">
          <ShoppingBag size={64} className="text-yellow-300" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
          Welcome to <span className="text-yellow-300">ShopEase</span>
        </h1>
        <p className="text-lg sm:text-xl mb-8 text-gray-200">
          Discover amazing products at unbeatable prices.  
          Browse our latest collection and enjoy a seamless shopping experience!
        </p>
       
      </div>

      
      <div className="max-w-5xl w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          🛍️ Top Picks for You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white text-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition-transform duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">
                {item.description}
              </p>
              <p className="font-semibold text-blue-600 mt-2">${item.price}</p>
              <Link
                to={`/product/${item.id}`}
                className="inline-block mt-3 text-yellow-600 font-medium hover:underline"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Link
            to="/products"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-full transition-all"
          >
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
}
