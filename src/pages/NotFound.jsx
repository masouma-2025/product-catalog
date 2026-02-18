import { Link } from "react-router-dom";

export default function NotFound(){
    return(
        <div>
            <h1>404- Page Not found.</h1>
            <Link to="/" className="btn btn-danger">Go Home</Link>
        </div>
    )
}