const cookieParser = require('cookie-parser');
const express = require('express')
const authRoutes  = require('./routes/authRoutes')
const ticketRoutes = require('./routes/ticketRoutes')
const errorHandler = require("./middlewares/errorHandler")
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../src/config/swagger');

const app = express();


app.use(express.json());
app.use(cookieParser())


app.use("/auth", authRoutes);
app.use("/tickets", ticketRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.use(errorHandler);


module.exports = app;