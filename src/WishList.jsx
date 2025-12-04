import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Cart.css'


//wishList
const WishList = () => {
  const navigate = useNavigate();
  const mode = useSelector((state) => state.view.mode);
  const data = useSelector((state)=>state.cart.items)
  
      return (
          <>
          <div style={{display:"flex", alignItems:"left", marginBottom:"30px", gap:"30px" }}>
            <button  onClick=  {() => navigate(-1)}>Go Back</button>
          </div>
          
        {data.length <= 0 && <h1>Empty List</h1>}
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

            
        </tr>
      ))}
    </tbody>
  </table>
    
     }

          </>
      )
}

export default WishList