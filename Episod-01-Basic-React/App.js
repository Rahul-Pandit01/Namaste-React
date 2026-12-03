import React from "react";
import ReactDOM from "react-dom/client";

const TitleComponent = () =>{
  return  <h1> Namaste React using jsx 🚀🚀 </h1>
}

const HeadingComponent = () => (
    <div className="container">
      <TitleComponent/>
      {TitleComponent()}
      <TitleComponent></TitleComponent>
      <h1>Namaste React Functional Component</h1>
    </div>
);

const root=ReactDOM.createRoot(document.querySelector("#root"));

root.render(<HeadingComponent/>);
