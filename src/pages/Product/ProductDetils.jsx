import { Link, useNavigate, useParams } from "react-router-dom"
import { getProduct } from "../../Data/Data";

export default function ProductDetils(){
    const {id} =useParams();
    const navigate = useNavigate();

    const product =getProduct(id);
    
       if(!product){
        return(
            <div>
                <p>Product not found.</p>
                <Link to="/product" className="btn btn-primary">
                    Back to products
                </Link>
            </div>
        )
       } 
       
       return(
        <div>
            <h1>{product.name}</h1>
            <p><strong>Price:</strong>${product.price}</p>
            <p><strong>Category:</strong>{product.category}</p>
            <p><strong>Description:</strong>{product.description}</p>

             <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
            ← Back
            </button>
        </div>
       )

}