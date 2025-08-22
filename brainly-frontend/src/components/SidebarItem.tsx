import type { ReactElement } from "react";

export function SidebarItem({
    icon,
    text
}:
{
    icon:ReactElement,
    text:string;
}){

return <div className="flex text-gray-700 py-2 cursor-pointer hover:bg-gray-200 rounded max-w-48 pl-4 transition-all" >

    <div className="pr-2 ">
    {icon} 
    </div>
    <div >
   {text}
   </div>
</div>

}