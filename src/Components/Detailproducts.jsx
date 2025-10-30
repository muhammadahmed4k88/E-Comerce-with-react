
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchData } from "../Components/Api";
import Backtoproduct from "./Backtoproductbutton";
import Addtocart from "./Addtocartbutton";

export default function ProductDetail() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);

 useEffect(() => {
  const productData = async () => {
    const data = await fetchData(); 
    const item = data.find(p => p.id == id);
    setProduct(item);
  };

  productData();
}, [id]);


  if (!product) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg text-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-64 h-64 object-cover mx-auto rounded-xl mb-4"
        />
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-blue-600 font-bold text-xl mb-2">
          ${product.price}
        </p>
        <p className="text-yellow-500 mb-2">
          ⭐ Rating: {product.rating?.rate} ({product.rating?.count} reviews)
        </p>
        <div>
          <Addtocart />
          <Backtoproduct />
        </div>
      </div>
    </div>
  );
}
