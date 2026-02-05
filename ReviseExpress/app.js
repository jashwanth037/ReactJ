// import express from 'express';

// const app = express();
// app.use(express.json());

// const user = {
//     id: 1,
//     name: "Alice",
//     age: 19,
//     FavAnime: "Attack On Titan",
//     AnScore: 150
// };

// app.get("/user", (req, res) => {
//     res.send(users);
// });

// app.put("/user", (req, res) => {
//     users.id += 1;
//     res.send(`New User is created ${user.id}`);
// });

// app.put('/user', (req, res) => {
//     user = {
//         name: req.body.name,
//         age: req.body.age,
//         FavAnime: req.body.FavAnime,
//         Anscore: req.body.Anscore
//     }
//     res.send("User Replaced Sucessfully");
// })

// app.patch('/user/age', (req, res) => {
//     user.age += 1;
//     res.send(`Age is increased to $ { user.age }`)
// })

// app.patch('/user/toggle', (req, res) => {
//     user
// }


import express from 'express'

const app = express();

app.use(express.json());

let user = {
    id: 1,
    name: "Aman",
    age: 20,
    isActive: true
};

app.get("/user", (req, res) => {
    res.json(user);
});

app.post('/user', (req, res) => {
    user.id += 1;
    res.send(`new user created with id ${user.id}`);
});

app.put('/user', (req, res) => {
    user = {
        id: 1,
        name: req.body.name,
        age: req.body.age,
        isActive: req.body.isActive
    };
    res.send("user replaced completely")
});

app.patch('/user/age', (req, res) => {
    user.age += 1;
    res.send(`Age increased to ${user.age}`)
});

app.patch('/user/toggle', (req, res) => {
    user.isActive = !user.isActive;
    res.send(`isActive is now ${user.isActive}`);
});

app.patch('/user/name', (req, res) => {
    user.name = req.body.name;
    res.send(`Name set to ${user.name}`)
});

app.listen(3000, () => {
    console.log("http://localhost:3000")
})