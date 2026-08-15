import ListOfEmployees from "./Services/ListOfEmployees";
import HeaderComp from "./Services/HeaderComp";
import 'bootstrap/dist/css/bootstrap.min.css'
import FooterComp from "./Services/FooterComp";
import './App.css'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import EmployeeComponent from "./Services/EmployeeComponent";

function App(){
  return(
    <>
    <BrowserRouter>
    <HeaderComp/>
    <Routes>
      //http://localhost:5173
      <Route path='/' element={<ListOfEmployees/>}></Route>
      //http://localhost:8083/employees
      <Route path='/employee' element={<ListOfEmployees/>}></Route>
      //http://locahost:5173/add-employees
      <Route path='/add-employees' element={<EmployeeComponent/>}></Route>
      //http://localhost:5173/
      <Route path='/update-employee/:id' element={<EmployeeComponent/>}></Route>
</Routes>
    <FooterComp/>
   
    </BrowserRouter>
    </>
  )
}
export default App;