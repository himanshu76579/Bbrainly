import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { useRef } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signin(){
    const usernameRef = useRef<HTMLInputElement>();
const passwordRef = useRef<HTMLInputElement>();
const navigate = useNavigate();
  
async function signin(){
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;
   const response = await axios.post(BACKEND_URL +"/api/v1/signin",{
        username,
        password
    })

    const jwt = response.data.token
    localStorage.setItem("token",jwt);
    navigate("/App");
    alert("you have signed up");
}
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center ">
        <div className="bg-white rounded-xl border min-w-48 p-8">
        <Input ref = {usernameRef} placeholder="username"/>
        <Input ref={passwordRef} placeholder="password"/>
        <div className="flex justify-center pt-4">
        <Button onClick={signin} variant="primary" title="Signin" fullwidth = {true} loading={true}/>

        </div>
       
        </div>
      
    </div> 
}