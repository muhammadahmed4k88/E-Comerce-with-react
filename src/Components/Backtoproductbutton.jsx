import React from 'react'
import { useNavigate } from 'react-router-dom';

function Backtoproduct() {
    const navigate = useNavigate();
    const handleBack = () => {
        navigate('/products');
    };
  return (
    <div>
        <div>
        <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all cursor-pointer" onClick={handleBack}>
                Back to Products
            </button>
    </div>
    </div>
  )
}

export default Backtoproduct