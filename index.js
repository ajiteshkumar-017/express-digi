import express, { json } from 'express';
import { parse } from 'mathjs';

const app = express();
app.use(express.json());


const port = 3000;

let teaData = [];
let nextId = 1;

app.post('/teas', (req, res) => {
    const price =req.body.price ;
    const name = req.body.name;

    const newTea = { id: nextId++, name, price};
    teaData.push(newTea);
     res.status(201).send(newTea);
})

app.get("/teas", (req, res) => {
    res.status(200).send(teaData);
})

app.get("/teas/:id", (req, res) => {

    const tea = teaData.find(t => t.id === parseInt(req.params.id));

    if(!tea){
         return res.status(404).send("Tea not Found");
    }

     res.status(200).send(tea);
})


app.put("/teas/:id", (req, res) => {
    // const teaId = req.params.id

    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    
    // console.log(tea);

    if(!tea){
        return res.status(404).send("Tea canot Found");
    }

    const {name, price} = req.body;

    tea.name = name;
    tea.price = price;

    // console.log(tea)
     
    res.status(200).send("Updated the current data of the tea", tea);

});

app.delete("/teas/:id", (req,res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id));

    if(index == -1){
        return res.status(404).send("Tea not Found");
    }

    teaData.splice(index, 1);

    res.send("Successfully Deleted ")

})


app.listen(port,() => {
    console.log(`Server is running at http://localhost:${port}...`);
})