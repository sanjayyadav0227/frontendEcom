import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./slice/apiSlice";
import {toggleTheme} from "./slice/themSlice.js"
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useNavigate } from "react-router-dom";
import "./Products.css"  
import { toggleView } from "./slice/viewSlice.js";
import { toggleCart } from "./slice/cartSlice.js";
import { toggleWish } from "./slice/wishList.js";

export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [sortData, setSortData] = useState("");
  const [categorys, setCategorys] = useState("")
 
  


// theme
  const theme = useSelector((state)=>state.theme.isDark)

 useEffect(() => {

  document.documentElement.classList.toggle('dark', theme);
  document.body.classList.toggle('dark', theme); 
  
  localStorage.setItem('theme', JSON.stringify(theme));
}, [theme]);


const mode = useSelector((state) => state.view.mode);
console.log(mode)

const wish = useSelector(state => state.wish.items);
const cart = useSelector(state => state.cart.items);
console.log("products in cart",cart)
  const { products, status, error } = useSelector((state) => state.product);

  console.log("products>>",products)
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);


  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (status === "loading") return <h2 className="loading">Loading...</h2>;
  if (status === "failed") return <h2>Error: {error}</h2>;

    const filterData = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

let  searchResults = filterData;
if (categorys && categorys !== "") {
  searchResults = searchResults.filter(
    (item) => (item.category || "").toLowerCase() === categorys.toLowerCase()
  );
}
  
  if (sortData === "lToh") searchResults.sort((a, b) => a.price - b.price);
  if (sortData === "hTol") searchResults.sort((a, b) => b.price - a.price);
  if (sortData === "lTohrt") searchResults.sort((a, b) => a.rating - b.rating);
  if (sortData === "hTolrt") searchResults.sort((a, b) => b.rating - a.rating);

  const totalCategory = products.map((e)=>e.category)
  const category = [...new Set(totalCategory)]
  console.log(categorys)
  const navigateCart = () => navigate("/cart");
  const navigateWish = () => navigate("/wishList");

  return (
    <div className="container">
      {/* header */}
      <div className="header">
        <div>
          <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSortData(e.target.value)}>
          <option value="">Sort</option>
          <option value="lToh">Low - High Price</option>
          <option value="hTol">High - Low Price</option>
          <option value="lTohrt">Low - High Rating</option>
          <option value="hTolrt">High - Low Rating</option>
        </select>
        </div>

        <div>
          <select name="" id="" onChange={(e)=>setCategorys(e.target.value)}>
            <option value="">category</option>
            {category.map((item)=><option>{item}</option>)}
          </select>

          <button onClick={navigateWish}>Wish({wish.length})</button>
          <button onClick={navigateCart}>Cart({cart.length})</button>
          <button onClick={() => dispatch(toggleView())}>
  {mode === "grid" ? "Table View" : "Grid View"}
</button>
          <button onClick={() => dispatch(toggleTheme())}>
           {theme ? " Light" : " Dark"}
          </button>
        </div>
      </div>

      {/* product */}
      {mode === "grid" ?
      (<div className="grid">
        {searchResults.map((item) => (
          <div key={item._id} className="card">
            
            <LazyLoadImage
              className="img"
              effect="blur"
              src={item.image}
              alt={item.title}
            />

            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>
            <p>{item.category}</p>
            <p>⭐ {item.rating}</p>

            <button onClick={() => dispatch(toggleCart(item))}>
                {cart.find(i => i._id === item._id) ? "Remove" : "Add to Cart"}
            </button>
            <button  onClick={()=> navigate(`/singleProduct/${item._id}`)}>view</button>
            <button onClick={() => dispatch(toggleWish(item))}>
                {wish.find(i => i._id === item._id) ? "Remove" : "Add to wish"}
            </button>

          </div>
        ))}
      </div>):
      (<div>
        {filterData.map((item)=>{
          return(
            <table>
            <tr>
              <td><LazyLoadImage
              className="img"
              effect="blur"
              src={item.image}
              alt={item.title}
            />
            </td>
            <td><h3 style={{color:"white"}}>{item.title}</h3></td>
            <td><p>₹ {item.price}</p></td>
            <td><p>{item.category}</p></td>
            <td><p>⭐ {item.rating}</p></td>
            <td>
                <button onClick={() => dispatch(toggleCart(item))}>
                  {cart.some(i => i._id === item._id) ? "Remove" : "Add to Cart"}
              </button>    
            </td>
            <td><button  onClick={()=> navigate(`/singleProduct/${item._id}`)}>view</button></td>
            <td><button onClick={() => dispatch(toggleWish(item))}>
                {wish.find(i => i._id === item._id) ? "Remove" : "Add to wish"}
            </button></td>
            </tr>
          </table>
          )
        })}
      </div>)}
    </div>
  );
}
