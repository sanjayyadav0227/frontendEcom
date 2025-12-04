import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import './Cart.css'
import { decrementQty, incrementQty, toggleCart } from './slice/cartSlice';

//wishList
const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const mode = useSelector((state) => state.view.mode);
  const data = useSelector((state)=>state.cart.items)
  const cart = useSelector(state => state.cart.items);
  
const address = useSelector((state)=>state.user.value)
  let total =0;
  for(let d of data){
    total+=d.price * d.qty
  }
  console.log("total",total)

  const handleAddress=()=>{
    if(address.length <= 0 ){
      navigate("/address")
    }else{
      navigate("/orderForm")
    }
  }
      return (
          <>
          <div style={{display:"flex", alignItems:"left", marginBottom:"30px", gap:"30px" }}>
            <button  onClick=  {() => navigate(-1)}>Go Back</button>
            <button onClick={handleAddress}>Products Order</button>
          </div>
          
        {data.length <= 0 && <h1>Empty cart</h1>}
          {mode === 'grid' ?
          (
           
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", placeContent: "center", gap: "20px" }}>
              {data.map((item) => {
                  return (

                      <div key={item._id} className="card">

              <LazyLoadImage
                      className="product-image"
                      effect="blur"
                      wrapperProps={{ style: { transitionDelay: "1s" } }}
                      src={item.image}
                      alt={item.title}
                    />

              <h3>{item.title}</h3>

              <p className="price">₹ {item.price}</p>

              <p>Category : {item.category}</p>

              <p>Rating : {item.rating}</p>

              
              <div>
                <button onClick={()=>dispatch(incrementQty(item._id))}>+</button>
                  {item.qty}
                 <button onClick={()=>dispatch(decrementQty(item._id))}>-</button>
              </div>
              <button onClick={() => dispatch(toggleCart(item))}>
                              {cart.find(i => i._id === item._id) ? "Remove" : "Add to Cart"}
                          </button>
            </div>
                  )
              })}
          </div>
          
            )  
          : <table className="product-table">
    

    <tbody>
      {data.map((item) => (
        <tr key={item._id}>
          <td>
            <LazyLoadImage
              className="table-image"
              effect="blur"
              src={item.image}
              alt={item.title}
            />
          </td>

          <td>{item.title}</td>

          <td>₹ {item.price}</td>

          <td>{item.category}</td>

          <td>⭐ {item.rating}</td>

          <td>
            <div>
                <button onClick={()=>dispatch(incrementQty(item._id))}>+</button>
                  {item.qty}
                 <button onClick={()=>dispatch(decrementQty(item._id))}>-</button>
              </div>
            </td>
            <td>
              <button onClick={() => dispatch(toggleCart(item))}>
                  {cart.find(i => i._id === item._id) ? "Remove" : "Add to Cart"}
              </button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
    
     }

        <div>
        <h4>Total Cart Price : {total}</h4>
        </div>
          </>
      )
}

export default Cart