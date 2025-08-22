import type { ReactElement } from "react"



 interface ButtonInterface{
    title:string|ReactElement
    size:"lg"|"sm"|"md"
    startIcon?:ReactElement,
    endIcon?:ReactElement,
    variant:"primary"|"secondary",
    onClick?:()=>void,
    fullwidth?:boolean,
    loading ?:boolean
    
}
const variantStyles={
    "primary":"bg-blue-400 text-white ",
    "secondary":"bg-purple-400 text-purple-600"
}



const sizeStyles = {
    lg: "px-5 py-2 text-base rounded-lg",
    md: "px-3 py-1 text-sm rounded-lg",
    sm: "px-2 py-0.5 text-xs rounded-lg"
  };
  

  
export function Button(props:ButtonInterface){
 
    
    return (
        <button
          onClick={props.onClick}
          className={
            sizeStyles[props.size] +
            " " +
            variantStyles[props.variant] +
            (props.fullwidth ? " w-full flex justify-center items-center" : "") +
            (props.loading ? " opacity-100" : "")
           
          }
        >
          <div className="flex">
            {props.startIcon}
            <div className="px-1">{props.title}</div>
            {props.endIcon}
          </div>
        </button>
      );
    }
      

    
      

