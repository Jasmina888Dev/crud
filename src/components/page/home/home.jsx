import React from "react";
import { GoPencil } from "react-icons/go";
import { MdDeleteOutline } from "react-icons/md";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./home.scss";
import { useDispatch } from "react-redux";
import { delUser } from "../../redux/userSlice";

const Home = () => {
  const nav = useNavigate();
  const { user } = useSelector((s) => s.todoRed);
  const dispatch = useDispatch();

  function deleteUser(item) {
    dispatch(delUser(item));

  }
    function editUser(item) {
      dispatch(delUser(item));
      nav("/rename")
    }

  return (
    <div id="home">
      <div className="container">
        <div className="home">
          <button onClick={() => nav("/admin")}>ADD NEW STUDENT</button>
          <div className="home--block">
            <hr />
            <div className="home--block__text">
              <a href="#">Name</a>
              <a href="#">Email</a>
              <a href="#">Phone</a>
              <a href="#">Enroll Number</a>
              <a href="#">Date of admission</a>
            </div>
            <div className="home--block__cards">
              {user?.map((el) => (
                <div className="home--block__cards--card">
                  <img src={el.image} alt="img" />
                  <h2>{el.name}</h2>
                  <a href="#">{el.email}</a>
                  <h2>{el.phone}</h2>
                  <h2>{el.number}</h2>
                  <h2>{el.date}</h2>
                  <div className="icon">
                    <h3 onClick={() => editUser(el.id)}>
                      <GoPencil />
                    </h3>
                    <h3 onClick={() => deleteUser(el.id)}>
                      <MdDeleteOutline />
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
