const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const express = require('express');
const path = require('path');
const { rateLimit } = require('express-rate-limit');
module.exports = app => {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) throw new Error('Configura SESSION_SECRET (mínimo 32 caracteres)');
  const config = {host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'root', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME || 'decant_perfumery'};
  const db = mysql.createPool(config);
  const store = new MySQLStore(config);
  const middleware = session({name:'decant.sid', secret:process.env.SESSION_SECRET, store, resave:false, saveUninitialized:false, cookie:{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:86400000}});
  for (const file of ['login.html','login.css','login.js','cuenta.js']) app.get('/'+file, (_,res)=>res.sendFile(path.join(__dirname,file)));
  app.get('/login', (_,res)=>res.sendFile(path.join(__dirname,'login.html')));
  app.use('/api/auth', express.json({limit:'8kb'}), middleware, (req,res,next)=>{res.set('Cache-Control','no-store'); if(req.method==='POST' && !req.is('application/json')) return res.sendStatus(415); next();});
  const limiter=rateLimit({windowMs:15*60*1000,limit:20,message:{error:'Demasiados intentos. Intenta más tarde.'}});
  const wrap=fn=>async(req,res)=>{try{await fn(req,res);}catch(e){console.error(e.code||e.name);res.status(500).json({error:'No se pudo completar la operación. Revisa la conexión MySQL.'});}};
  const start=(req,user)=>new Promise((resolve,reject)=>req.session.regenerate(err=>{if(err)return reject(err);req.session.usuario=user;req.session.save(e=>e?reject(e):resolve());}));
  app.post('/api/auth/registro',limiter,wrap(async(req,res)=>{
    const {nombre,correo,password}=req.body||{};
    if(typeof nombre!=='string'||!nombre.trim()||nombre.length>100||typeof correo!=='string'||correo.length>254||!/^\S+@\S+\.\S+$/.test(correo)||typeof password!=='string'||password.length<8||Buffer.byteLength(password)>72) return res.status(400).json({error:'Revisa tus datos. Usa una contraseña de 8 caracteres como mínimo y hasta 72 bytes.'});
    const email=correo.trim().toLowerCase();
    let result; try{[result]=await db.execute('INSERT INTO usuarios (nombre,correo,password_hash) VALUES (?,?,?)',[nombre.trim(),email,await bcrypt.hash(password,12)]);}catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({error:'Este correo ya está registrado.'});throw e;}
    await start(req,{id:result.insertId,nombre:nombre.trim(),correo:email});res.status(201).json({ok:true});
  }));
  app.post('/api/auth/login',limiter,wrap(async(req,res)=>{
    const {correo,password}=req.body||{};
    if(typeof correo!=='string'||typeof password!=='string'||correo.length>254||Buffer.byteLength(password)>72)return res.status(400).json({error:'Datos inválidos.'});
    const [rows]=await db.execute('SELECT id,nombre,correo,password_hash FROM usuarios WHERE correo=?',[correo.trim().toLowerCase()]);
    const u=rows[0];if(!u||!await bcrypt.compare(password,u.password_hash))return res.status(401).json({error:'Correo o contraseña incorrectos.'});
    await start(req,{id:u.id,nombre:u.nombre,correo:u.correo});res.json({ok:true});
  }));
  app.get('/api/auth/yo',(req,res)=>res.json({usuario:req.session.usuario||null}));
  app.post('/api/auth/logout',wrap(async(req,res)=>{await new Promise((resolve,reject)=>req.session.destroy(e=>e?reject(e):resolve()));res.clearCookie('decant.sid');res.json({ok:true});}));
};
