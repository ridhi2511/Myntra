import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import FiltersSection from './FilterSection';
import Footer from './Footer';


const Topwearkids = () => {
    const [cart, setCart] = useState([]);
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/APRIL/16/zh6oDay8_94887e13c71946ff9dad5baffe1956d1.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/30267178/2024/8/12/877809fc-8630-4a91-9f6a-56f40c52cf1a1723440799138-HERENOW-Boys-3-Printed-Applique-T-shirt-691723440798667-1.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/30267178/2024/8/12/ad306234-bf9d-4749-9f56-382e23665a441723440799020-HERENOW-Boys-3-Printed-Applique-T-shirt-691723440798667-6.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/APRIL/14/BLIzuFPX_e93c242804b740239e9191c5a6c1805e.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/17387610/2023/12/30/5bcd00a8-c1ed-4df1-b73a-29712938f3081703912816875-YK-Disney-Boys-Blue--Red-Pack-of-3-Printed-Cotton-T-shirt-29-1.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/OCTOBER/31/KQY0D9MX_99b740e152ad495cbd674d75543f9b43.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MARCH/7/8NbcC8E7_5d547d93ae6d450298f203509bd1457c.jpg"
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
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/JANUARY/15/uqz9UCte_afc819c33cda440499a0f277708def2b.jpg"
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
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">HOME</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">BEAUTY</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">GENZ</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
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
                        <h6 className="fw-bold">Kids Topwear - <span className="text-muted">967380 items</span>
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
            <style>{`.nav-icon i{ font-weight: bold; font-size: 20px; color: #333; cursor: pointer; transition: color 0.3s ease; }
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
}`}</style>
        </>
    );
};
export default Topwearkids;