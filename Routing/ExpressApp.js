import express from "express";

const app = express();// instance

app.use(express.json());// middleware

let users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
];

app.post("/data", (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    res.send('User added successfully');
})

app.get("/data", (req, res) => {
    res.json(users);
})


app.get("/data/:id", (req, res) => {
    const user = users.find(i => i.id == req.params.id);
    res.json(user);
})

app.put("/user/:id", (req, res) => {
    const id = req.params.id;

    users = users.map(u => u.id == id ? {
        ...u,
        name: req.body.name
    } : u)
    res.send("User updated successfully")
})

app.delete("/user/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id)
    res.send("User Deleted")
})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})




// app.get("/", (req, res) => {
//     res.send("<h5>Hello, World!</h5>");
// });

// app.listen(3000, () => {
//     console.log("Server is running on http://localhost:3000");
// });