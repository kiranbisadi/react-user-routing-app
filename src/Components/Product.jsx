import "./Product.css"
function Product(props){
    return(
        <div className="card">
            <img src= {props.imageUrl} 
                 alt={props.productName} 
            />
            <h2>{props.productName}</h2>
            <h2>{props.price}</h2>
            {props.stockStatus ==="In Stock" ? 
                (<p className="instock">In Stock</p>)
                :(<p className="outstock">{props.stockStatus}</p>)}

        </div>
    )
}

export default Product;