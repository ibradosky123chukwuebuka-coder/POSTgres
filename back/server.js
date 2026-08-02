require('dotenv').config();

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your_secret_key_here'; // change this!
const express = require('express');
const cors = require('cors');
const{Pool} = require ('pg');

const app = express();
const port = 5000;


app.use(cors());
app.use(express.json());

const pool = new Pool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE,
});

//Example API endpoint

app.get('/api/users', async(req, res) => {
    try{
        const result = await pool.query('SELECT * FROM public."Students_info"');
        res.json(result.rows);
         }
         catch(err) {
            res.status(500).json({ error: err.message});
         }
});


app.get('/api/banks', async(req, res) => {
    try{
        const result = await pool.query('SELECT * FROM public."Students_banks"');
        res.json(result.rows);
    }
    catch(err) {
        res.status(500).json({error: err.message});
    }
})

app.get('/api/brother', async(req, res) => {
   console.log('Request received');
    try{
        const result = await pool.query('SELECT * FROM public."Students_banks" LIMIT 1 ');
        console.log('request finally accepted');
        res.json(result.rows);
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
})

app.post('/api/banks', async(req, res) => {
   console.log('link started');
    try{
        const { bank_name, money} = req.body;
        const result = await pool.query(
            'INSERT INTO public."Students_banks"(bank_name, money) VALUES($1, $2) RETURNING* ',
            [bank_name, money] 
        );
        console.log('User bank created successfully!!');
        res.status(201).json(result.rows[0]); //sends back teh created user
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: err.message});
        }
 });

 app.put('/api/banks/:id', async(req, res) => {
    try{
        const{id} = req.params;
        const {bankname} = req.body['bank_name'];
    
        const result = await pool.query(
            'UPDATE public."Students_banks" SET "bank_name" =$1 WHERE id = $2 RETURNING*',
        [bank_name, id] 
        );


    if(result.rows.length === 0) {
        return res.status(404).json({error: 'Student not found'});
    }

    res.json(result.rows[0]);
} catch(err){
    res.status(500).json({error:err.message});
}
 });


app.get('/api/students/:id/banks', async(req, res) => {
  console.log('Request being processed....')
    try {
        const {id} = req.params;
        const result = await pool.query(
            'SELECT s."Names", b."bank_name", b.money, c.grades, c.skin_color FROM public."Students_info"s LEFT JOIN public."Students_banks"b ON s.id = b.student_id LEFT JOIN public."School_rec"c ON s.id = c.student_id WHERE s.id = $1'
             ,[id]);
             console.log('Account succesfully retreived!!')
        res.json(result.rows);
    }catch (err) {
        res.status(500).json({error: err.message});
    }
});

app.get('/api/tables', async(req, res) => {
   
    try{
            const result = await pool.query('SELECT * FROM public."User_table" ' );

    res.json(result.rows);
} catch(err){
    res.status(500).json({error:err.message});

    }
})

app.listen(port, () => console.log('Backend running on http://localhost:$(port)'));