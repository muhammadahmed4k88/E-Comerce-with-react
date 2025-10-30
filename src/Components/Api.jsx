

export const fetchData = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const result = await response.json();
    console.log(result);
    return result; 
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
};
