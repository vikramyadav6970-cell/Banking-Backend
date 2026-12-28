const express = require('express')
const cookieParser = require("cookie-parser")

const app = express()

app.use(express.json())
app.use(cookieParser())

/**
 * - Routes required
 */
const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/accounts.routes")
const transactionRoutes = require('./routes/transaction.routes')


/**
 *  -Use Routes
 */

app.get('/', (req, res)=>{
    res.status(200).send("Server is Live")
})

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});


app.use('/api/auth', authRouter)
app.use('/api/accounts',accountRouter)
app.use("/api/transactions", transactionRoutes)


module.exports = app