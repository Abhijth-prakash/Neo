import { Route, Routes } from "react-router-dom";
import Chatapp from "./components/Chatapp";
import Login from "./pages/Login";
import Register from "./pages/Register";


function App() {

  return (
    <>
    <Routes>
      <Route  path="/" element={<Chatapp></Chatapp>}></Route>
      <Route  path="/auth/register" element={<Register></Register>}></Route>
      <Route  path="/auth/login" element={<Login></Login>}></Route>
    </Routes>
    
    </>
      );
}

export default App;