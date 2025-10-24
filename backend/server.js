// const express=require('express');
// const cors=require('cors');
// const mysql=require('mysql2');
// const app=express();
// app.use(cors());//to open server for all frontends
// app.use(express.json());
// const db=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:',......',
//     database:'todo'
// });
// db.connect((err)=>{
//     if(err){
//         console.log("DB connection error",err);
//         return
//     }
//  console.log("DB connected");
//     })
// app.get('/',(req,res)=>{
//     console.log("Default Route");
//     db.query('select * from todoItems;',(err,result)=>{
//         if(err){
//             console.log("DB query error",err);
//             return;
//         }
//         console.log("DB query success",result);
//         res.send(result);
//     })
// })
// app.post('/add-item',(req,res)=>{
//     console.log(req.body);
//     db.query(`insert into todoItems(itemDescription) values ('${req.body.text}');`,(err,result)=>{
//         if(err){
//             console.log("DB Insert error",err);
//             return;
//         }
//         console.log("DB Insert success",result);
// })
//  res.send("added successfully");
// })
// // // 🟩 Edit / Update Item
// app.put('/edit-item', (req, res) => {
//     console.log("line 54:", req.body);
//     const { ID, itemDescription } = req.body; // destructuring

//     const query = "UPDATE todoItems SET itemDescription = ? WHERE ID = ?";
//     db.query(query, [itemDescription, ID], (err, result) => {
//         if (err) {
//             console.log("DB Update error:", err);
//             return res.status(500).send("Database update failed");
//         }
//         console.log("DB Update success:", result);
//         res.send("Edited successfully");
//     });
// });

// // 🟥 Delete Item
// app.delete('/delete-item/:id', (req, res) => {
//     const { id } = req.params; // ✅ Correct way to get ID from URL

//     const query = "DELETE FROM todoItems WHERE ID = ?";
//     db.query(query, [id], (err, result) => {
//         if (err) {
//             console.log("DB Delete error:", err);
//             return res.status(500).send("Database delete failed");
//         }
//         console.log("DB Delete success:", result);
//         res.send({ success: true });
//     });
// });




// const express=require('express');
// const cors=require('cors');
// const mysql=require('mysql2');
// const app=express();
// app.use(cors());//to open server for all frontends
// app.use(express.json());
// const db=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'.......',, 
//     database:'todo'
// });  
// db.connect((err)=>{
//     if(err){
//         console.log("DB connection error",err);
//         return
//     }
//  console.log("DB connected");
//     })
// app.get('/',(req,res)=>{
//     console.log("Default Route");
//     db.query('select * from todoItems;',(err,result)=>{
//         if(err){
//             console.log("DB query error",err);
//             return;
//         }
//         console.log("DB query success",result);
//         res.send(result);
//     })
// })
// app.post('/add-item',(req,res)=>{
//     console.log(req.body);
//     db.query(`insert into todoItems(itemDescription) values ('${req.body.text}');`,(err,result)=>{
//         if(err){
//             console.log("DB Insert error",err);
//             return;
//         }
//         console.log("DB Insert success",result);
// })
//  res.send("added successfully");
// })
// app.put('/edit-item',(req,res)=>{
//     console.log("line 54:", req.body);
//     db.query(`update todoItems set itemDescription="${req.body.itemDescription}" where ID=${req.body.ID};`,(err,result)=>{
//         if(err){
//             console.log("DB Insert error",err);
//             return
//         } 
//         console.log("DB Insert success",result);
//     })
//     res.send("edited successfully");
// });
// app.delete('/delete-item/:id', (req, res) => {
    
//     db.query('DELETE FROM todoItems WHERE ID = ?', [id], (err, result) => {
//         if(err) return console.log("DB Delete error", err);
//         res.send({ success: true });
//     });
// });

// app.listen(3000,()=>{
//     console.log("server started running at port 3000");  
// })


const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your password', // ← నీ MySQL password ఇక్కడ ఇవ్వాలి
    database: 'todo'
});

db.connect(err => {
    if (err) {
        console.log("❌ DB connection error:", err);
        return;
    }
    console.log("✅ DB connected successfully");
});

// ✅ Get all todos
app.get('/', (req, res) => {
    db.query('SELECT * FROM todoItems;', (err, result) => {
        if (err) {
            console.log("DB query error", err);
            return res.status(500).send("Error fetching data");
        }
        res.send(result);
    });
});

// ✅ Add new todo
app.post('/add-item', (req, res) => {
    const { text } = req.body;
    db.query('INSERT INTO todoItems (itemDescription) VALUES (?)', [text], (err, result) => {
        if (err) {
            console.log("DB Insert error", err);
            return res.status(500).send("Insert failed");
        }
        res.send("Added successfully");
    });
});

// ✅ Edit / Update todo
app.put('/edit-item', (req, res) => {
    const { ID, itemDescription } = req.body;
    db.query('UPDATE todoItems SET itemDescription = ? WHERE ID = ?', [itemDescription, ID], (err, result) => {
        if (err) {
            console.log("DB Update error", err);
            return res.status(500).send("Update failed");
        }
        res.send("Edited successfully");
    });
});

// ✅ Delete todo
app.delete('/delete-item/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM todoItems WHERE ID = ?', [id], (err, result) => {
        if (err) {
            console.log("DB Delete error", err);
            return res.status(500).send("Delete failed");
        }
        res.send({ success: true });
    });
});

// ✅ Start server
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
