import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faCog } from "@fortawesome/free-solid-svg-icons";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { faBoxesStacked } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { Link,useNavigate } from "react-router-dom"
const Hostsidebar = ({email,name}) => {
    let navigate=useNavigate();
    function handleLogout(){
        let token=localStorage.getItem("hosttoken");
        if(token){
            localStorage.removeItem("hosttoken");
            navigate("/hostlogin")
        }
    }
  return (
    <div className="w-full shrink-0 bg-white p-3 shadow-lg lg:min-h-screen lg:w-64 lg:p-6">
          <div className='flex items-center justify-center border-b-2 border-gray px-2 pb-3'>
            <div className='mr-2 rounded-full border-2 border-black bg-blue-400 px-1 py-1 text-2xl'><FontAwesomeIcon icon={faGlobe} className="text-black" /></div>
            <h1 className="text-lg font-bold">connect globally</h1>
          </div>

          <div className='my-4 hidden h-[100px] w-full items-center rounded-xl bg-blue-100 p-3 px-5 lg:flex'>
            <div className="h-[60px] w-[60px] shrink-0 rounded-full bg-blue-600 text-white flex justify-center items-center border-black border-3">
              <span>R</span>
            </div>
            <div className="ml-3 flex min-w-0 flex-col text-sm">
              <span className="break-all">{email}</span>
              <span>{name}</span>

            </div>
          </div>


          <div className="mt-2 font-semibold lg:mt-5">
            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:block">
              <li className="min-w-0 rounded-xl px-2 py-3 text-sm hover:bg-blue-400 hover:text-white sm:px-3 lg:w-full lg:px-4 lg:py-4"><FontAwesomeIcon icon={faHome} className="mr-1.5 text-black sm:mr-2" /><Link className="break-words" to="/hostdashboard">Dashboard</Link></li>
              <li className="min-w-0 rounded-xl px-2 py-3 text-sm hover:bg-blue-400 hover:text-white sm:px-3 lg:w-full lg:px-4 lg:py-4"><FontAwesomeIcon icon={faShoppingCart} className="mr-1.5 text-black sm:mr-2" /><Link className="break-words" to="/vieworders">Manage orders</Link></li>
              <li className="min-w-0 rounded-xl px-2 py-3 text-sm hover:bg-blue-400 hover:text-white sm:px-3 lg:w-full lg:px-4 lg:py-4"><FontAwesomeIcon icon={faBoxesStacked} className="mr-1.5 text-black sm:mr-2" /><Link className="break-words" to="/viewproducts">Products</Link></li>
              <li className="min-w-0 rounded-xl px-2 py-3 text-sm hover:bg-blue-400 hover:text-white sm:px-3 lg:w-full lg:px-4 lg:py-4"><FontAwesomeIcon icon={faShoppingCart} className="mr-1.5 text-black sm:mr-2" /><Link className="break-words" to="/hostorderhistory">Orders History</Link></li>
              <li className="min-w-0 rounded-xl px-2 py-3 text-sm hover:bg-blue-400 hover:text-white sm:px-3 lg:w-full lg:px-4 lg:py-4"><FontAwesomeIcon icon={faCog} className="mr-1.5 text-black sm:mr-2" /><Link className="break-words" to="/hostsettings">Settings</Link></li>

              <li className="min-w-0">
                <button type="button" className="flex w-full items-center rounded-xl px-2 py-3 text-left text-sm text-red-600 hover:bg-red-100 sm:px-3 lg:px-4 lg:py-4" onClick={handleLogout}>
                  <FontAwesomeIcon icon={faSignOutAlt} className="mr-1.5 text-red-600 sm:mr-2" />Logout
                </button>
              </li>

            </ul>
          </div>
        </div>
  )
}

export default Hostsidebar