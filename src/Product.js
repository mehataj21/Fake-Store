import { useEffect, useState } from "react";

function Product(){
    const [getProduct,setProduct]=useState([])
    useEffect(function(){
        fetch("https://fakestoreapi.com/products/1")
        .then(function(res){
            return res.json();
        })
        .then(function(json){
            setProduct(json);
        })
    },
    [])
    return (
        <div>
            {
            getProduct.map(p=><p>Title:{p.tile}</p>)
       }
        </div>
    )
}
export default Product