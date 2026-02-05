import express from "express";

const app = express();

function globleMiddleware(req, res, next) {
    console.log("globle middleware");
    console.log("URL: ", req.url);
    next();
}

app.use(globleMiddleware);

app.get('/', (req, res) => {
    res.send("Home page");
})

app.use('/admin', (req, res) => {
    res.send("Admin PAge");
})

app.get('/crash', (req, res) => {
    throw new Error("Oops")
})

app.get('/Firstcrash', (req, res) => {
    throw new Error("First crash")
})

app.get('/Secondcrash', (req, res) => {
    throw new Error("Second crash")
})

app.get('/Thirdcrash', (req, res) => {
    throw new Error("Third crash")
})


const asyncwork = () => {
    Promise.reject(new Error("async eror"));
}

app.get('test', async (req, res) => {
    asyncwork().catch(next);
    res.send("Success");
})

app.use((err, req, res, next) => {
    res.send('Error caught');
})



app.use((err, req, res, next) => {
    console.log(err);
    console.log(err.message);
    res.status(500).send("Internal Server Error");
})




app.listen(3000, () => {
    console.log("Server 3000 running");
})


