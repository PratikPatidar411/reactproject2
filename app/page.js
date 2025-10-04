"use client"
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function page() {

  const gettost = () => {
  toast("wow")
  }
  return (
    <>
    <button onClick={gettost} className="w-32 h-12 bg-orange-300 rounded-full mt-48 ml-64"
      >Get tos</button>
    <ToastContainer /></>
  )
}

export default page