import { Link} from "react-router-dom";
import { products } from "../../Data/Data";
export default function ProductMainpage(){
    return(
        <div>
            {products.map((p)=>(
                    <li key={p.id} className="list-group-item d-flex justify-content-between">
                        <strong>{p.name} </strong>-${p.price}
                        <Link to={`/product/${p.id}`} className="btn btn-primary mb-2">View Detils</Link>
                    </li>
                ))} 
        </div>
    )
}