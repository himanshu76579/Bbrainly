import { SidebarItem } from "./SidebarItem";
import {  TwitterIcon } from "./TwitterIcon";
import { YoutubeIcon } from "./YoutubeIcon";
import { Logo } from "./Logo";

export function Sidebar(){
    return <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-6">
       
        <div className="flex text-2xl pt-8 items-center">
        <div className="pr-2 text-purple-600">
        <Logo/>
       </div>
            brainly
        </div>
        <div className="pt-4 pl-4">
        <SidebarItem text={"twitter"} icon={<TwitterIcon />} />
        <SidebarItem text={"Youtube"} icon={<YoutubeIcon />} />
        </div>
      
    </div>
}