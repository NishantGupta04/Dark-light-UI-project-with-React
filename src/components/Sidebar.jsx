import React from 'react'
import { FaHome } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";
import { FaBagShopping } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { RiLogoutBoxFill } from "react-icons/ri";
import { IoChatboxEllipses } from "react-icons/io5";

const Sidebar = ({bgColor, color}) => {
  return (
    <div>
      <div className="side_bar_content" style={{
        backgroundColor:`${bgColor}`,
        color:`${color}`
      }}>
        <div className="top_content">
          <div className="items"><FaHome className='icons'/> Home</div>
          <div className="items"><IoIosNotifications className='icons' /> Notifications</div>
          <div className="items"><FaBagShopping className='icons' /> Shop</div>
          <div className="items"><IoChatboxEllipses className='icons' /> Conversation</div>
          <div className="items"><FaWallet className='icons' /> Wallet</div>
          <div className="items"><FaYoutube className='icons' /> Subscription</div>
          <div className="items"><CgProfile className='icons' /> My Profile</div>
        </div>

        <div className="bottom_content">
         <div className="items"> <RiLogoutBoxFill /> Log Out</div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar