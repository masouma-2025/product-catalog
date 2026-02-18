import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Layout({isAuth}){
    return(
        <div>
            <Navbar isAuth={isAuth}></Navbar>
            <div>
                <Outlet></Outlet>
            </div>
        </div>
    )
}