import { useRef, useState } from "react";
import { Button } from "./Button";
import { CrossIcon } from "./icons/CrossIcon";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContentType {
  Youtube = "youtube",
  Twitter = "twitter"
}
console.log(BACKEND_URL)

export function CreateContentModel({ open, onClose }) {
  const titleref = useRef<HTMLInputElement>();
  const linkref = useRef<HTMLInputElement>();
  const [type, setType] = useState(ContentType.Youtube);

  async function addContent() {
    const title = titleref.current?.value;
    const link = linkref.current?.value;
    const token = localStorage.getItem("token");
   await axios.post(`${BACKEND_URL}/api/v1/content`,{
   link,
   title,
   type
   },{
    headers:{
      "Authorization":localStorage.getItem("token")
    }
   })

   onClose();
   
  }

  return (
    <div>
      {open && (
        <>
          {/* App background blur or shade overlay */}
          <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-50 z-40" />

          {/* Modal popup */}
          <div className="w-screen h-screen fixed top-0 left-0 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
              <div className="flex justify-end mb-2">
                <div className="cursor-pointer" onClick={onClose}>
                  <CrossIcon />
                </div>
              </div>

              <div className="flex flex-col space-y-4">
                <Input ref={titleref} placeholder="Title" />
                <Input ref={linkref} placeholder="Link" />

                <div className="flex space-x-2">
                  <Button
                    title="Youtube"
                    variant={type === ContentType.Youtube ? "primary" : "secondary"}
                    onClick={() => setType(ContentType.Youtube)}
                  />
                  <Button
                    title="Twitter"
                    variant={type === ContentType.Twitter ? "primary" : "secondary"}
                    onClick={() => setType(ContentType.Twitter)}
                  />
                </div>

                <div className="flex justify-center pt-4">
                  <Button onClick={addContent} variant="primary" size="lg" title="Submit" />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
