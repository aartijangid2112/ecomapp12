import { navigate, useNavigate, useParams } from "react-router-dom";
import { useApi } from "../useApi"

function Productd() {
    const navigate = useNavigate();
    const params = useParams();
    console.log(params.pid);

    const { products } = useApi(`http://localhost:3000/products/${params.pid}`);
    console.log(products);
    return (
        <   >
            <p>Product Detail</p>
            <div className="card" style={{ width: 400 }}>
                <img className="card-img-top" src={products.img} alt="Card image" />
                <div className="card-body">
                    <h4 className="card-title">{products.name}</h4>
                    <p className="card-text">{products.price}</p>
                    <a href="#" className="btn btn-primary">AddToCart</a>
                    <button className="btn btn-primary"
                        onClick={() =>
                            setTimeout(() => {
                                navigate("/home")
                            }, 3000)
                        }
                    >GoBack</button>
                </div>
            </div>
        </>
    );
}
export default Productd;