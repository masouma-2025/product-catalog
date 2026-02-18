import {NavLink} from "react-router-dom"

const linkClass=({isActive})=>
    "nav-link"+(isActive?" text-primary" : "")
export default function Navbar({isActive}){
    
    return(
        <nav className="navbar navbar-expand bg-light border-bottom">
            <div className="container">
                <span className="navbar-brand fw-bold">
                    Shopify
                </span>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="navbar-nav  me-auto mb-2 mb-lg-0">
                    <NavLink to="/" className={linkClass}>Home</NavLink>
                    <NavLink to="/product" className={linkClass}>Products</NavLink>
                </div>
            </div>
        </nav>
    )
}