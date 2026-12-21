// // first thing we need to create element in react using React.createElement() method

//     const heading = React.createElement("h1", {}, "Hello world from React");

//     console.log(heading);

//     // after creating the element we need to create a root using ReactDom.CreateRoot() Menthod.
//     const root = ReactDOM.createRoot(document.getElementById("root"));

//     // and finally we need to reder the element using root.render() method

//     root.render(heading);

//  <div id="parent">
//  <div id= "child">
//     <h1>I'm come from H1 tag</h1>
//     <h2>I'm come from H1 tag</h2>
//  </div>
// </div>

//  <div id="parent2">
//  <div id= "child2">
//     <h1>I'm come from H1 tag</h1>
//     <h2>I'm come from H1 tag</h2>
//  </div>
// </div>



// const testDomtree = [React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "I'm come from h1 tag"),
//     React.createElement("h2", {}, "i'm come from h2 tag")
//   ]),
// ),
// React.createElement(
//   "div",
//   { id: "parent2" },
//   React.createElement("div", { id: "child2" }, [
//     React.createElement("h1", {}, "I'm come from h1 tag"),
//     React.createElement("h2", {}, "i'm come from h2 tag")
//   ]),
// )]

// console.log(testDomtree);;

// const root = ReactDOM.createRoot(document.getElementById("parent"));

// root id came from the index.html file and we need to pass the id of the element in which we want to render our react element.

// const root= ReactDOM.createRoot(document.getElementById("root"));

// root.render(testDomtree);


// import React from "react";
import ReactDOM from "react-dom/client";


// react element is nothing but javascript object.
const Title =()=> {
return <h1>Hello we learn React!</h1>
}


const test= <div>
    <h1>Testing</h1>
</div>
// Now we are goiung to create a react component.

const HeadingComponent =() =>{
    return<div id="container">
        {test}
        <Title />
        <h1>Hello we learn React! But it comes from react component</h1>
    </div>
}

// console.log(title);

const root= ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent />);

