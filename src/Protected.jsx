import React from 'react'
import { Navigate } from 'react-router-dom'

const Protected = ({children}) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if(!user){
        return <Navigate to="/signup"/>
    }
    console.log(user)
  return (
    children
)}

export default Protected
