import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";
import {App} from "./pages/App";
import { BrowserRouter,Routes,Route } from "react-router-dom";


function App1(){
    return <BrowserRouter>
    {/* hi */}
    <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/Signin" element={<Signin />} />
        <Route path="/App" element ={<App />} />
    </Routes>
    </BrowserRouter>
}

export default App1