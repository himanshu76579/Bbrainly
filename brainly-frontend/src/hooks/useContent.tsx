import axios from "axios";
import { BACKEND_URL } from "../config";
import { useState, useEffect } from "react";

export function useContent() {
  const [contents, setContents] = useState([]);

  function refresh(){
    axios.get(`${BACKEND_URL}/api/v1/content`, {
      headers: {
        "Authorization": localStorage.getItem("token"),
      },
    })
    .then((response) => {
      setContents(response.data.content);
    })
    .catch((error) => {
      console.error("Failed to fetch content:", error);
    });
  }
    
  

  useEffect(()=>{
    refresh()
    let interval=setInterval(()=>{
      refresh()
    },10*1000)

    return ()=>{
      clearInterval(interval);
    }
  })

  return {contents,setContents,refresh};
}
