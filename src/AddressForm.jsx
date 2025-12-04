
import { useDispatch} from 'react-redux'
import { setValue } from './slice/addressSlice'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const AddressForm = () => {
    
    const dispatch = useDispatch()
    const [add,setAdd] = useState("")
    const navigate = useNavigate()
    
    const hendle =(e)=>{
        e.preventDefault();
        if(add === " " && !add) return alert("Please enter delevery address")
        dispatch(setValue(add))
        setAdd(" ")
        alert("Saved your delevary address.")
        navigate(-1)
   }
  return (
    <div style={{display:"flex", flexDirection:'column', alignItems:"center"}}>
        <h3>Add New Address</h3>
        <form action="" onSubmit={hendle}>
            <textarea rows={3} cols={50} value={add}  placeholder="Write delevery address..." onChange={(e)=>setAdd(e.target.value)}/>
           <input type="submit" />
      </form>
    </div>
  )
}

export default AddressForm
