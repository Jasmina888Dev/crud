import React from "react";
import { GoPencil } from "react-icons/go";
import "./admin.scss";
import { useState } from "react";
import { addTask } from "../../redux/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const Admin = () => {
  const [image, setImage] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [number, setNumber] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const nav = useNavigate();
  const dispatch = useDispatch();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  function addProduct() {
    if (!name || !phone || !number || !image || !date || !email) {
      alert(404);
    } else {
      let newProduct = {
        id: Date.now(),
        name,
        email,
        date,
        number,
        phone,
        image,
      };
      dispatch(addTask(newProduct));
    }

    setEmail("");
    setDate("");
    setNumber("");
    setPhone("");
    setName("");
    setImage(null);
  }
  return (
    <div id="admin">
      <div className="container">
        <h1 onClick={() => nav("/")}>home</h1>
        <div className="admin">
          <div className="admin--image">
            {image ? (
              <img src={image} alt="Preview" style={{ width: "90px" }} />
            ) : (
              <p>No image uploaded</p>
            )}
            <button
              onClick={() => document.getElementById("fileUpload").click()}
            >
              ADD AVATAR <GoPencil />
            </button>
            <div>
              <input
                type="file"
                id="fileUpload"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
            </div>
          </div>
          <div className="admin--input">
            <input
              type="text"
              placeholder="NAME"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <input
              type="text"
              placeholder="EMAIL"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <input
              type="text"
              placeholder="PHONE"
              onChange={(e) => setPhone(e.target.value)}
              value={phone}
            />
            <input
              type="text"
              placeholder="ENROLL NUMBER"
              onChange={(e) => setNumber(e.target.value)}
              value={number}
            />
            <input
              type="date"
              placeholder="Date of admission"
              onChange={(e) => setDate(e.target.value)}
              value={date}
            />
          </div>
          <button onClick={() => addProduct()}>ADD NEW STUDENT</button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
