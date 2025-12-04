import { useSelector } from 'react-redux';
import './OrderForm.css'
import { useNavigate } from "react-router-dom";

const OrderForm = () => {
 
  const navigate = useNavigate()
  const addresses = useSelector((state)=>state.user.value)

  const selectAdd =(e)=>{
    alert(`select your address : ${e}`)
    navigate(-1)
  }

  return (
    <div style={{ maxWidth: "450px", margin: "auto", marginTop: "30px",display:"flex", flexDirection:"column"  }}>
      <button onClick={()=>navigate("/address")}>Add New Address</button>
      <h2>Send Your Order</h2>
        {addresses.map((e)=>
          <div style={{background:"lightBlue", padding:'5px', margin:"2px",textAlign:"center", cursor:"pointer"}} onClick={()=>selectAdd(e)}>
            <p>{e}</p>
          </div>
        )}
    </div>
  );
};

export default OrderForm;
