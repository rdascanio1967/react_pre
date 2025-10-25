import { useState,useEffect } from "react";

export  const ItemListContainer = ( ) => {
    const[products, setProducts] = useState([])
    useEffect(() => {
        fetch('/data/products.json')
            .then((res) =>{
                if(!res.ok){
                    throw new Error ('Hubo un problema con su producto');
                } 
                return res.json();
            })
            .then((data)=>{
                setProducts(data);
            })
            .catch((err)=>{console.log(err)});
    }, []);

    return ( <section>
        <h1>Bienvenido</h1>
        <ItemList list={products}/>
        </section>
        );
};