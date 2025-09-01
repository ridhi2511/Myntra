import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import FiltersSection from './FilterSection';
import Footer from './Footer'

const Topwearwomen = () => {
    const [cart, setCart] = useState([]);
    // const [cart, setCart] = useState([]);
        //    useEffect(() => {
        //     localStorage.clear();
        //     setCart([]);
        // }, []);
        useEffect(() => {
            const storedCart = JSON.parse(localStorage.getItem("myCart")) || [];
            setCart(storedCart);
        }, []);
const addToCart = (product) => {
        const updatedCart = [...cart, product];
        setCart(updatedCart);
        localStorage.setItem("myCart", JSON.stringify(updatedCart));
        alert(`${product.title} added to Wishlist!`);
    };
    const products = [
        {
            id: 1,
            title: "Raymond",
            subtitle: "Pure Cotton Formal Shirt",
            price: 989,
            originalPrice: 2199,
            discount: "55% OFF",
            rating: 4.7,
            reviews: 98,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/29075332/2024/5/29/3322dc43-8e32-4008-a806-633ba5ec2e7f1716983229986-DressBerry-Sunset-Silhouette-Cami-Crop-Top-6571716983229163-1.jpg"
        },
        {
            id: 2,
            title: "Park Avenue",
            subtitle: "Pure Cotton Formal Shirt",
            price: 1214,
            originalPrice: 2699,
            discount: "55% OFF",
            rating: 3.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/33529079/2025/5/2/caeaa8ab-1493-4a47-a623-2b39f979b18f1746176767500-MANGO-Conversational-Print-Off-Shoulder-Smocked-Detail-Pure--1.jpg"
        },
        {
            id: 3,
            title: "Van Heusen",
            subtitle: "Slim Fit Casual Shirt",
            price: 998,
            originalPrice: 2495,
            discount: "60% OFF",
            rating: 4.3,
            reviews: 267,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/30055333/2024/6/28/d8bed574-9d28-4c59-ae1b-7969a5fe99011719523913366PopwingsCropTop1.jpg"
        },
        {
            id: 4,
            title: "Highlander",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/30154720/2024/7/8/09732f78-b604-483c-8da3-d13ab2dfc6c01720462763325Ribbedvesttop1.jpg"
        },
        {
            id: 1,
            title: "U.S. Polo Assn.",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/34340478/2025/6/3/a9b0bf0d-699e-41f7-b561-110792612ad11748958190988-MANGO-Women-Tops-6011748958190497-1.jpg"
        },
        {
            id: 1,
            title: "INVICTUS",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/29958952/2024/6/13/083d2300-b0d9-4c2e-b807-9660ba9cfa6e1718280632773AnoukAnimalPrintCottonWrapTop7.jpg"
        },
        {
            id: 1,
            title: "Roadster",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/29844794/2024/5/30/835b4c01-f05c-4ca2-9088-beabfd11a3ba1717055333046VENIVIDIVICIMaroonRuchedTop1.jpg"
        },
        {
            id: 1,
            title: "Van Heusen",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/17883614/2022/4/14/28a441d3-56ec-4375-abdc-ce5629c2c7651649908889390Croppedvesttop1.jpg"
        }
    ];

    
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
                            <li className="nav-item dropdown">
                                <Link className="nav-link" to="/Topwear" role="button" data-bs-toggle="dropdown">MEN</Link>
                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                    <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                                </ul>
                            </li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">WOMEN</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwearwomen">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>

                            <li className="nav-item dropdown"><Link className="nav-link" role="button" data-bs-toggle="dropdown">KIDS</Link><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwearkids">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Toys</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">HOME</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Bed Linen & Furnishing</Link></li>
                                <li><a className="dropdown-item" href="#">Flooring</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Bath</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">BEAUTY</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Makeup</Link></li>
                                <li><a className="dropdown-item" href="#">Skin Care</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Hair Care</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">GENZ</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Lingerie & Loungewear</Link></li>
                                <li><a className="dropdown-item" href="#">Accessories</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Footwear</a></li>
                            </ul></li>
                        </ul>
                        <form className="d-flex align-items-center mx-auto" style={{ width: "40%", position: "relative" }} role="search">
                            <input
                                className="form-control" type="search"
                                placeholder="Search for products, brands and more" aria-label="Search"
                                style={{
                                    borderRadius: "0px",
                                    paddingLeft: "40px",
                                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                                }}
                            />
                            <i
                                className="fa-solid fa-magnifying-glass"
                                style={{
                                    position: "absolute",
                                    left: "12px",
                                    color: "#888",
                                    fontSize: "18px"
                                }}
                            ></i>
                        </form>
                        <div className="d-flex align-items-center ms-4 gap-4">
                            <div className="nav-icon"><i className="fa-regular fa-user"></i></div>
                            <Link to="/Cart" className="nav-icon"><i className="fa-solid fa-bag-shopping"></i></Link>
                            <Link to="/Wishlist" className="nav-icon position-relative" style={{ textDecoration: "none" }}>
                                <i className="fa-regular fa-heart"></i>
                                {cart.length > 0 && (
                                    <span className="cart-badge">{cart.length}</span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container-fluid">
                <div className="row align-items-start">
                    <div className="col-12 mb-3">
                        <h6 className="fw-bold">Women Topwear - <span className="text-muted">967380 items</span>
                        </h6>
                    </div>
                    <FiltersSection />
                    <div className="col-md-2"></div>
                    {/* Product Cards */}
                    <div className="col-md-10">
                        <div className="container my-5">
                            <div className="row row-cols-1 row-cols-md-4 g-4">
                                {products.map((product) => (
                                    <div className="col" key={product.id}>
                                        <div className="card h-100 position-relative product-card">
                                            <img src={product.img} className="card-img-top" alt={product.title} />
                                            <div className="card-body">
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="badge bg-success me-2">{product.rating} ★</span>
                                                    <small>({product.reviews})</small>
                                                </div>
                                                <h5 className="card-title">{product.title}</h5>
                                                <p className="card-text">{product.subtitle}</p>
                                                <p className="fw-bold">
                                                    ₹{product.price}{' '}
                                                    <small className="text-muted text-decoration-line-through">₹{product.originalPrice}</small>{' '}
                                                    <span className="text-danger">{product.discount}</span>
                                                </p>

                                                <button className="btn btn-primary w-100 add-to-cart-btn" onClick={() => addToCart(product)}><i className="fa-regular fa-heart"></i> Wishlist</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
            <style>{`
                .nav-icon i{ font-weight: bold; font-size: 20px; color: #333; cursor: pointer; transition: color 0.3s ease; }
                .nav-icon i:hover{ color: #ff3e6c; }
                .nav-link { font-weight: bold; position: relative; padding-bottom: 8px; color: #333; text-decoration: none; }
                .nav-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0%; height: 3px; background-color:rgb(236, 8, 126); transition: width 0.3s ease; }
                .nav-link:hover::after { width: 100%; }
                .nav-item.dropdown:hover .dropdown-menu { display: block; margin-top: 0; }
                .cart-badge {
                    position: absolute;
                    top: -8px;
                    right: -10px;
                    background: red;
                    color: white;
                    font-size: 12px;
                    padding: 2px 6px;
                    border-radius: 50%;
                    font-weight: bold;
                }
                 .col-md-10{
                    margin-top:-570px;
                 } 
                    .product-card .add-to-cart-btn {
    display: none;
    transition: all 0.3s ease;
}

.product-card:hover .add-to-cart-btn {
    display: block;
}  
            `}</style>
        </>
    );
};
export default Topwearwomen;