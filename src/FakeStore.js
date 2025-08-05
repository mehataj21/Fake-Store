import { useEffect, useState } from "react";




function FakeStore(){

const [getCat,setCat]=useState([])
const [getPro,setPro]=useState([])

function load_catagories()
{
    fetch("https://fakestoreapi.com/products/categories")
    .then(function(res){
        return res.json();
    })
    .then(function(json){
           json.unshift("All");
           setCat(json);
    })
}
function load_products(){
    fetch("https://fakestoreapi.com/products")
    .then(function(res){
        return res.json();
    })
    .then(function(json){
           setPro(json);
    })
}
function select_cat(e){
         if(e.target.value==="All"){
            load_products();
            return
         }  
         fetch(`https://fakestoreapi.com/products/category/${e.target.value}`)
         .then(function(res){
            return res.json();
         })
         .then(function(json){
            setPro(json)
         })
}

useEffect(function(){
    load_catagories();
    load_products();
    
},[])

     return (
             <div className="continer-fluid">
                   <header className="p-2  bg-primary text-white text-center">
                    <h2>Fake Store</h2>
                   </header>
                 <div className="container">
                    <div className="row">
                        <div className="col-2">
                            <label htmlFor="cat" className="form-label">categories</label>
                            <select id="item" onChange={select_cat}>
                                {
                                    getCat.map(item=><option key={item} value={item}> {item} </option>)
                                }
                            </select>
                        </div>
                        <div className="col-10">
                            <h2 className="text-center text-white m-2 bg-info"><b>Products</b></h2>
                            <hr/>
                            <div className="row">
                              {
                                getPro.map(product=>
                                    <div className="col-4">
                                        <div className="card">
                                            <img alt="not found" src={product.image} style={{width:'80%'}}/>
                                             <div className="card-body">
                                                <h5 className="card-title">{product.title}</h5>
                                                <p className="card-title"><b>Price:</b> &#20B9; {product.price}</p>
                                             </div> 
                                             <div className="card-footer">
                                                <p><i className="bi bi-star-fill"></i>{product.rating.rate} &nbsp {product.rating.count}</p>
                                             </div>
                                        </div>
                                    </div>
                                  )
                               }
                            </div>
                        </div>
                    </div>
                 </div>
             </div>
            
     );
}
 export default FakeStore