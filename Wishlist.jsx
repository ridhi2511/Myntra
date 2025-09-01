// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';


// const Wishlist = () => {
//     const [cart, setCart] = useState([]);

//     return (
//         <div>
//             <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
//                 <div className="container-fluid">
//                     <Link className="navbar-brand" to="/">
//                         <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
//                     </Link>
//                     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarSupportedContent">
//                         <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
//                             <li className="nav-item dropdown">
//                                 <Link className="nav-link" to="/Topwear" role="button" data-bs-toggle="dropdown">MEN</Link>
//                                 <ul className="dropdown-menu">
//                                     <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                     <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">WOMEN</a><ul className="dropdown-menu">
//                                 <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                 <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                 <li><hr className="dropdown-divider" /></li>
//                                 <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                             </ul></li>

//                             <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">KIDS</a><ul className="dropdown-menu">
//                                 <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                 <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                 <li><hr className="dropdown-divider" /></li>
//                                 <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                             </ul></li>
//                             <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">HOME</a><ul className="dropdown-menu">
//                                 <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                 <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                 <li><hr className="dropdown-divider" /></li>
//                                 <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                             </ul></li>
//                             <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">BEAUTY</a><ul className="dropdown-menu">
//                                 <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                 <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                 <li><hr className="dropdown-divider" /></li>
//                                 <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                             </ul></li>
//                             <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">GENZ</a><ul className="dropdown-menu">
//                                 <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                 <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                 <li><hr className="dropdown-divider" /></li>
//                                 <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                             </ul></li>
//                         </ul>
//                         <form className="d-flex align-items-center mx-auto" style={{ width: "40%", position: "relative" }} role="search">
//                             <input
//                                 className="form-control" type="search"
//                                 placeholder="Search for products, brands and more" aria-label="Search"
//                                 style={{
//                                     borderRadius: "0px",
//                                     paddingLeft: "40px",
//                                     boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
//                                 }}
//                             />
//                             <i
//                                 className="fa-solid fa-magnifying-glass"
//                                 style={{
//                                     position: "absolute",
//                                     left: "12px",
//                                     color: "#888",
//                                     fontSize: "18px"
//                                 }}
//                             ></i>
//                         </form>
//                         <div className="d-flex align-items-center ms-4 gap-4">
//                             <div className="nav-icon"><i className="fa-regular fa-user"></i></div>
//                             <div className="nav-icon"><i className="fa-solid fa-bag-shopping"></i></div>
//                             <Link to="/Wishlist" className="nav-icon position-relative" style={{ textDecoration: "none" }}>
//                                 <i className="fa-regular fa-heart"></i>
//                                 {cart.length > 0 && (
//                                     <span className="cart-badge">{cart.length}</span>
//                                 )}
//                             </Link>
//                         </div>
//                     </div>
//                 </div>
//             </nav>
//             <style>{`
//                 .nav-icon i{ font-weight: bold; font-size: 20px; color: #333; cursor: pointer; transition: color 0.3s ease; }
//                 .nav-icon i:hover{ color: #ff3e6c; }
//                 .nav-link { font-weight: bold; position: relative; padding-bottom: 8px; color: #333; text-decoration: none; }
//                 .nav-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0%; height: 3px; background-color:rgb(236, 8, 126); transition: width 0.3s ease; }
//                 .nav-link:hover::after { width: 100%; }
//                 .nav-item.dropdown:hover .dropdown-menu { display: block; margin-top: 0; }

//             `}</style>
// <div className="container mt-4">
//     <h6 className="ms-1 fw-semibold text-dark">My Wishlist <span className="text-muted">({cart.length} items)</span>
//     </h6>

// </div>
//         </div>
//     )
// }

// export default Wishlist



import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Footer from './Footer';
const Wishlist = () => {
    const [bag, setBag] = useState([]);
        //    useEffect(() => {
        //     localStorage.clear();
        //     setBag([]);
        // }, []);
        useEffect(() => {
            const storedBag = JSON.parse(localStorage.getItem("myBag")) || [];
            setBag(storedBag);
        }, []);

    const [cart, setCart] = useState([]);
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("myCart")) || [];
        setCart(storedCart);
    }, []);
    const removeFromCart = (itemIndex) => {
        let newCart = [];
        for (let i = 0; i < cart.length; i++) {
            if (i !== itemIndex) {
                newCart.push(cart[i]);
            }
        }
        setCart(newCart);
        localStorage.setItem("myCart", JSON.stringify(newCart));
    };
    if (cart.length === 0) {
        return (
            <div className="container my-5">
                <h2> <i className="fa-regular fa-heart"></i> Your Wishlist</h2>
                <p>Your Wishlist is Empty.</p>
            </div>
        );
    }
    const addToBag = (product, index) => {
    const updatedBag = [...bag, product];
    setBag(updatedBag);
    localStorage.setItem("myBag", JSON.stringify(updatedBag));

    
    // Remove item from wishlist
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));

    alert(`${product.title} moved to Bag!`);
};

    return (
        <div>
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
                            <Link to="/Cart" className="nav-icon"><i className="fa-solid fa-bag-shopping"></i>
                            </Link>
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
            <style>{`
                .nav-icon i{ font-weight: bold; font-size: 20px; color: #333; cursor: pointer; transition: color 0.3s ease; }
                .nav-icon i:hover{ color: #ff3e6c; }
                .nav-link { font-weight: bold; position: relative; padding-bottom: 8px; color: #333; text-decoration: none; }
                .nav-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0%; height: 3px; background-color:rgb(236, 8, 126); transition: width 0.3s ease; }
                .nav-link:hover::after { width: 100%; }
                .nav-item.dropdown:hover .dropdown-menu { display: block; margin-top: 0; }`}</style>

           <div className="container mt-4">
    <h6 className="ms-1 fw-semibold text-dark">
        My Wishlist <span className="text-muted">({cart.length} items)</span>
    </h6>

    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 gy-2 gx-1">
        {cart.map((item, index) => (
            <div className="col" key={index}style={{ paddingLeft: '6px', paddingRight: '6px' }}>
                <div className="card h-200 border-warning p-2" style={{ maxWidth: '250px', fontSize: '0.85rem' }}>
                    <img
                        src={item.img}
                        className="card-img-top"
                        alt={item.title}
                        style={{ height: '150px', objectFit: 'contain' }}
                    />
                    <div className="card-body p-2">
                        <h6 className="card-title mb-1" style={{ fontSize: '0.9rem' }}>{item.title}</h6>
                        <p className="card-text text-muted mb-1" style={{ fontSize: '0.75rem' }}>{item.subtitle}</p>
                        <p className="fw-bold text-success mb-2" style={{ fontSize: '0.85rem' }}>₹{item.price}</p>

                        <div className="d-flex gap-1">
                            <button
                                className="btn btn-outline-danger btn-sm w-50"
                                onClick={() => removeFromCart(index)}
                                style={{ fontSize: '0.7rem' }}
                            >
                                🗑 Remove
                            </button>

                            <button
                                
                                className="btn btn-outline-primary btn-sm w-50" onClick={() => addToBag(item, index)}
                                style={{ fontSize: '0.7rem' }}
                            >
                                🛒 Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
</div>
<Footer/>
</div>
);
};
export default Wishlist;