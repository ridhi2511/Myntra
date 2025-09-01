import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useEffect, useState } from 'react';
import Footer from './Footer';

const Cart = () => {
  const [bag, setBag] = useState([]);
  const [quantities, setQuantities] = useState([]);
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    const storedBag = JSON.parse(localStorage.getItem("myBag")) || [];
    setBag(storedBag);

    setQuantities(storedBag.map(() => 1));
    setSizes(storedBag.map(() => "M"));
  }, []);

  const removeFromBag = (itemIndex) => {
    const newBag = bag.filter((_, i) => i !== itemIndex);
    setBag(newBag);
    localStorage.setItem("myBag", JSON.stringify(newBag));
  };

  const handleSizeChange = (index, newSize) => {
    const updatedSizes = [...sizes];
    updatedSizes[index] = newSize;
    setSizes(updatedSizes);
  };

  const changeQuantity = (index, delta) => {
    const updatedQuantities = [...quantities];
    const newQty = updatedQuantities[index] + delta;
    if (newQty >= 1) {
      updatedQuantities[index] = newQty;
      setQuantities(updatedQuantities);
    }
  };

  const totalPrice = bag.reduce((total, item, i) => total + item.price * quantities[i], 0);

  if (bag.length === 0) {
    return (
      <div className="container my-5">
        <h2><i className="fa-regular fa-heart"></i> Your Bag</h2>
        <p>Your Bag is Empty.</p>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
          </Link>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav gap-5 ms-auto me-auto">
              <li className="nav-item"><a className="nav-link active" href="#">BAG</a></li>
              <li className="nav-item"><a className="nav-link" href="#">ADDRESS</a></li>
              <li className="nav-item"><a className="nav-link" href="#">PAYMENT</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-8">
            {bag.map((item, index) => (
              <div key={index} className="card mb-3 p-3 shadow-sm">
                <div className="row g-2">
                  <div className="col-md-3 text-center">
                    <img src={item.img} alt={item.title} className="img-fluid" style={{ maxHeight: '150px' }} />
                  </div>
                  <div className="col-md-9">
                    <h6>{item.title}</h6>
                    <p className="text-muted mb-1">{item.subtitle}</p>
                    <strong>₹{item.price}</strong>

                    <div className="mt-2">
                      <label className="me-2">Size:</label>
                      <select value={sizes[index]} onChange={(e) => handleSizeChange(index, e.target.value)}>
                        <option>M</option>
                        <option>S</option>
                        <option>L</option>
                        <option>XL</option>
                      </select>
                    </div>

                    <div className="mt-2 d-flex align-items-center">
                      <label className="me-2">Qty:</label>
                      <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => changeQuantity(index, -1)}>-</button>
                      <span>{quantities[index]}</span>
                      <button className="btn btn-sm btn-outline-secondary ms-1" onClick={() => changeQuantity(index, 1)}>+</button>
                    </div>

                    <button className="btn btn-sm btn-danger mt-2" onClick={() => removeFromBag(index)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Price Details */}
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h6 className="mb-3">PRICE DETAILS ({bag.length} Items)</h6>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Total MRP</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <span>Discount</span>
                <span className="text-success"> ₹0</span>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <span>Platform Fee</span>
                <span>₹20</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total Amount</span>
                <span>₹{totalPrice + 20}</span>
              </div>
              <button className="btn btn-danger mt-3 w-100">PLACE ORDER</button>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Cart;
