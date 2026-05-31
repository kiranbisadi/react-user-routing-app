import Product from "./Components/Product"
import ProductList from "./Components/ProductList";
import "./App.css"


function App() {

  return (
    <div className="container">
      
    {ProductList.map((item) =>(
      <Product 
      key={item.id}
      imageUrl={item.imageUrl}
      productName={item.productName} 
      price={item.price}
      stockStatus={item.stockStatus}

      />
    ))}
    </div>
  )
}

export default App;