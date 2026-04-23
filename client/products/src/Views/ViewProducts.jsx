import { useEffect, useState } from "react";
import Card from "../Componnets/Card";
import { getProducts } from "../apis/api";

// ViewProducts.js
export default function ViewProducts() {

  const [products, setProducts] = useState();

  async function load() {
    const products = await getProducts();

    setProducts(products)

  }

  useEffect(() => {


    load();
  }, [])

  console.log(products)

  return (
    <> <h2>View Products Page</h2>

{products.map( (product, i) =>{
 return <Card data={product} />
})}

      
    </>)
    ;
}