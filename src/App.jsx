import { Route, Router, Routes } from "react-router-dom";
import "./App.scss";
import Home from "./components/page/home/home";
import Admin from "./components/page/admin/admin";
import Rename from "./components/page/rename/rename";

function App() {
  let route = [
    {
      id: 1,
      link: "/",
      element: <Home />,
    },
    {
      id: 2,
      link: "/admin",
      element: <Admin />,
    },
    {
      id: 3,
      link: "/rename",
      element: <Rename />,
    },
  ];

  return (
    <>
      <Routes>
        {route.map((el) => {
          return <Route path={el.link} element={el.element} />;
        })}
      </Routes>
    </>
  );
}

export default App;
