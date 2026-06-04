const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let productos = [
  { id:1, nombre:'Laptop' }
];

app.get('/productos', (req,res)=>{
  res.json(productos);
});

app.post('/productos',(req,res)=>{

  productos.push(req.body);

  res.json({
    ok:true,
    producto:req.body
  });

});

app.listen(3000);