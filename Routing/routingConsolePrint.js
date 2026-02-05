import express from 'express'

const app = express();

app.get('/user/:id', (req, res) => {
    const userID = req.params.id;
    res.send(`User ID is ${userID}`);
});

app.get('/stud/class/rollno', (req, res) => {
    res.json(req.params);
})
app.get('/search', (req, res) => {
    res.query(`Toggle in Console You Mick`);
})


app.listen(3000, () => {
    console.log("SErver is Running");
})