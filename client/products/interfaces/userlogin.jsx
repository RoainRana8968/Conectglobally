import { React, useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { faBuilding } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from 'react-router-dom';
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import Navbar from '../components/navbar';
import axios from "axios";

const Userlogin = () => {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [phone, setphone] = useState("");
    const navigate = useNavigate();
    async function handlelogin() {
        let logininfo = {
            email: email,
            password: password,
        }
        try {
            let response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/users/login`, logininfo);
            if (response.data.success) {
                // localStorage.setItem("token", response.data.token);
                localStorage.setItem("userToken", response.data.token);
                navigate("/userdashboard");
            }
            else{
                alert(response.data.message);
            }
        }
        catch (err) {
            console.log(err);
        alert(err.response?.data?.message || "Login failed");
        }


    }
    return (
        <>  <Navbar></Navbar>

            <div className="min-h-screen bg-gray-100 px-3 pb-8 pt-24 flex justify-center items-start sm:px-6 sm:pt-28 sm:items-center">

                <div className="w-full max-w-6xl rounded-xl bg-white p-4 shadow-lg sm:p-6">

                    {/* Header */}

                    <div className="flex justify-center items-center border-b pb-3">

                        <div className="text-3xl p-2 rounded-full border-2 border-black bg-blue-400 mr-3">
                            <FontAwesomeIcon icon={faGlobe} />
                        </div>

                        <h1 className="text-center text-2xl font-bold sm:text-3xl">
                            Connect Globally
                        </h1>

                    </div>

                    {/* Buyer */}

                    <div className="flex flex-col items-center py-3">

                        <FontAwesomeIcon
                            icon={faUser}
                            className="text-5xl"
                        />

                        <h2 className="text-xl font-semibold mt-2">
                            Buyer Login
                        </h2>

                    </div>

                    {/* Personal */}

                    <h2 className="font-bold text-lg mb-3">
                        Personal Details
                    </h2>

                    <div className="mb-3 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <input placeholder="Name" className="border rounded-lg p-2" value={name} onChange={(e) => setname(e.target.value)} required/>

                        <input placeholder="Email" className="border rounded-lg p-2" value={email} onChange={(e) => setemail(e.target.value)} required />

                        <input placeholder="Phone" className="border rounded-lg p-2" value={phone} onChange={(e) => setphone(e.target.value)} required/>
                        <input placeholder="password" className="border rounded-lg p-2" type='password' value={password} onChange={(e) => {
                            setpassword(e.target.value);
                        }} required />

                    </div>



                    <div className='w-full justify-center flex'>
                        <button className='py-2 px-3 bg-blue-600 rounded-xl text-white font-semibold' onClick={handlelogin}>Login</button>
                    </div>
                    <div className='w-full flex justify-center font-semibold'>
                        <span>Donot have an Account?</span>&nbsp;<Link className='text-blue-400' to={"/usersignup"}>Signup here</Link>

                    </div>


                </div>

            </div>


        </>)
}

export default Userlogin;