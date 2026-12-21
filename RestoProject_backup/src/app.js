import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import MainBody from "./components/MainBody";









const App = () => {
  return (
    <>
      <Header />
      <MainBody />
    </>
  );
};

// const root= ReactDOM.createRoot(document.getElementById("root"));
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);

console.log("We are developeing a app");
