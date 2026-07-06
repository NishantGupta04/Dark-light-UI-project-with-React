import React from 'react'
import { FcSearch } from "react-icons/fc";
import { IoFilter } from "react-icons/io5";
import { FiToggleLeft } from "react-icons/fi";
import { FiToggleRight } from "react-icons/fi";

const Navbar = ({bgColor, color, toggleButton, toggle}) => {

  const bgcolor = color == 'black'?'#cbc5c5':'black'

  return (
    <div>
        
        <div className="nav_bar"
        style={{backgroundColor:`${bgcolor}`}}
      >
        <div className="logo"
          style={{
        backgroundColor:`${bgColor}`,
        color:`${color}`
      }}>
          WDM 
          <div onClick={toggleButton}>
            {toggle?(
              <FiToggleRight/>
            ):(
              <FiToggleLeft />
            )}
          {' '}
          </div>
           </div>
        <div className="search"
          style={{
        backgroundColor:`${bgColor}`,
        color:`${color}`
      }}>
            <div className="left"> {' '} <FcSearch/> Search here...</div>
            <div className="right"> <IoFilter/> Filters</div>
        </div>
        <div className="seller"
          style={{
        backgroundColor:`${bgColor}`,
        color:`${color}`
      }}>
        Become a seller
        </div>
    </div>
    </div>
  
  )
}

export default Navbar