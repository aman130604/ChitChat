import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.listen(3000, ()=> console.log('Server running on port 3000'));
app.get('/api/auth/signup', (req,res)=>res.send("Signup route"));
app.get('/api/auth/login', (req,res)=>res.send("Login route"));
app.get('/api/auth/logout', (req,res)=>res.send("Logout route"));