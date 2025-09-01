import React from "react";
import { Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const FiltersSection = () => {
  return (
    
      <div>
        {/* <div className="col-12 mb-3">
          <h6 className="fw-bold">Men Topwear - <span className="text-muted">967380 items</span>
          </h6>
        </div> */}

        <div className="col-12 d-flex justify-content-between align-items-center">
          <h6 className="fw-bold mb-0">FILTERS</h6>
          {/* <div className="d-flex align-items-center">
            <label className="me-2 fw-semibold mb-0">Sort by :</label>
            <select
              className="form-select d-inline-block w-auto"
              defaultValue="Recommended"
              >
              <option>Recommended</option>
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div> */}
        </div>

        <div className="col-12 mb-2">
          <hr className="my-2" />
        </div>

        <div className="col-md-2">
          <div className="p-3 border rounded">
            <div className="mb-3">
              <h6 className="fw-bold">CATEGORIES</h6>
              {[
                "Tshirts (234897)",
                "Shirts (213243)",
                "Kurtas (39486)",
                "Sweatshirts (32336)",
                "Jackets (23374)",
                "Sweaters (12535)",
                "Blazers (6578)",
                "Tunics (1)",
              ].map((cat, index) => (
                <Form.Check
                  key={index}
                  type="checkbox"
                  label={cat}
                  className="my-1 text-muted"
                />
              ))}
            </div>

            <div>
              <h6 className="fw-bold">BRAND</h6>
              {[
                "Roadster (16108)",
                "WOOSTRO (11672)",
                "HIGHLANDER (11172)",
                "Van Heusen (6552)",
                "Greylongg (6492)",
                "U.S. Polo Assn. (6487)",
                "Mast & Harbour (6484)",
              ].map((brand, index) => (
                <Form.Check
                  key={index}
                  type="checkbox"
                  label={brand}
                  className="my-1 text-muted"
                />
              ))}
            </div>
          </div>
        </div>

              </div>
  );
};

export default FiltersSection;
