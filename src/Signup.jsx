import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './SignUp.css'


const Signup = () => {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [dob,setDob] = useState("")
    const [phone,setPhone] = useState("")
    const [pass,setPass] = useState("")

    const navigate = useNavigate()

const hendSubmit = (e) =>{
    e.preventDefault()
    
    if(!email) return alert("please Enter Email")
    if(!dob) return alert("please Enter DOB")
    if(!pass) return alert("please Enter password")
    if(pass.length < 8) return alert("pleasse Enter 8 digit password")

    const currYear = new Date().getFullYear();
    const dob2 = currYear-dob.slice(0,4);
    if(dob2 < 18) return alert("age lessthen 18")
    const data = {name,email,dob,phone,pass}
    localStorage.setItem("user",JSON.stringify(data))
    
    setName("")
    setEmail("")
    setDob("")
    setPhone("")
    setPass("")

    navigate("/")
}



  return (
    <div className='contener'>
        <form action="" onSubmit={hendSubmit}>
            <label htmlFor="">Name : </label>
            <input type="text" placeholder='Name' value={name}  onChange={(e)=>setName(e.target.value)} />


            <label htmlFor="">Email : </label>
            <input type="email" placeholder='Email' value={email}  onChange={(e)=>setEmail(e.target.value)} />


            <label htmlFor="">DOB : </label>
            <input type="date"  value={dob}  onChange={(e)=>setDob(e.target.value)}/>


            <label htmlFor="">Phone No. : </label>
            <input type="number" placeholder='Phone number' value={phone}  onChange={(e)=>setPhone(e.target.value)}/>

            <label htmlFor="">Password : </label>
            <input type="password" placeholder='Password' value={pass}  onChange={(e)=>setPass(e.target.value)}/>
            <input type="submit" />
        </form>
    </div>
  )
}

export default Signup