import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { useRef } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup(){
const usernameRef = useRef<HTMLInputElement>();
const passwordRef = useRef<HTMLInputElement>();
const navigate = useNavigate()
  
async function signup(){
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;
   await axios.post(BACKEND_URL +"/api/v1/signup",{
        username,
        password
    })

  
    
    alert("you have signed up");
    navigate("/Signin");
}

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center ">
        <div className="bg-white rounded-xl border min-w-48 p-8">
        <Input ref = {usernameRef} placeholder="username"/>
        <Input ref={passwordRef} placeholder="password"/>
        <div className="flex justify-center pt-4">
        <Button onClick={signup} variant="primary" title="Signup" fullwidth = {true} loading={true}/>

        </div>
       
        </div>
      
    </div> 
}