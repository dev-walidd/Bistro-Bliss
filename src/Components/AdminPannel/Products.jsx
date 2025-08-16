import React, { useEffect, useState } from "react";
import "./Style/AdminPannel.scss";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Products = () => {
  const [productList, setProductList] = useState(null);  
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [getStorage, setStorage] = useState();
  
  let alarm = JSON.parse(localStorage.getItem("type"));  

   const handleDelete = async (id) => {
    try {
      if (alarm === "Admin") {
        setIsLoadingData(true);
        await axios
          .delete(`https://apis-8gnd.onrender.com/allproducts/${id}`)
          .then((e) => toast.success(e.data.msg));
        setIsLoadingData(false);
      } else {
        toast.error("Please Login As Admin");
      }
    } catch (err) {
      toast.error(err.response?.error || "An error occurred");
    }
  };

   const erro = () => {
    if (alarm !== "Admin") {
      toast.error("Please Login As Admin");
    }
  };

   useEffect(() => {
    axios
      .get("https://apis-8gnd.onrender.com/allproducts")
      .then((response) => setProductList(response.data.data))  
      .catch((err) => console.log(err));
    setStorage(alarm);  
  }, [isLoadingData, alarm]);  

  return (
    <div>
      <div className="parent-products">
        <div className="container-products">
          <div className="detalis">
            <div className="card">
              <h4>Image</h4>
            </div>
            <div className="card">
              <h4>Title</h4>
            </div>
            <div className="card">
              <h4>Description</h4>
            </div>
            <div className="card">
              <h4>Price</h4>
            </div>
            <div className="card">
              <h4>Delete</h4>
            </div>
            <div className="card">
              <h4>Update</h4>
            </div>
          </div>

           {isLoadingData ? (
            <div className="alarm">
              <div className="loader">
                Loading...!
                <span></span>
              </div>
            </div>
          ) : (
            productList?.map((product, index) => (
              <div className="detalis" key={index}>
                <div className="card">
                  <img
                    src={`https://apis-8gnd.onrender.com/${product.image}`}
                    alt="product"
                  />
                </div>
                <div className="card">
                  <p>{product.title.split(" ").splice(0, 2).join(" ")}</p>
                </div>
                <div className="card">
                  <p>{product.description.split(" ").splice(0, 3).join(" ")}</p>
                </div>
                <div className="card">
                  <p>{product.price}</p>
                </div>
                <div className="card">
                  <button onClick={() => handleDelete(product._id)}>
                    Delete
                  </button>
                </div>
                <div className="card">
                  <Link
                    onClick={() => erro()}
                    to={getStorage ? `/admin/dashbord/products/${product._id}/edit` : "#"}
                    className="edit"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
