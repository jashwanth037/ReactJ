// const heading = document.createElement("h1");
// heading.innerHTML = "Its Js";

// const root = document.getElementById("root");2
// root.appendChild(heading);

const head1 = React.createElement("h1", { id: "heading" }, "I am React You KonnaYaro");
const root = ReactDOM.createRoot(document.getElementById("root"));


const parent = React.createElement("div", { id: "parent" }, [
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "I am First Child"),
        React.createElement("h1", {}, "I ma second Child")]),
    React.createElement("div", { id: "child2" }, [
        React.createElement("h1", {}, "I am Second First Child"),
        React.createElement("h1", {}, "I ma Secind second Child")])
]);

root.render([head1, parent]);

console.log(head1);
console.log(root);