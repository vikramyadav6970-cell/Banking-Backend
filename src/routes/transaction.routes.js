const { Router } = require('express')
const authMiddleware = require('../middleware/auth.middleware')


const transactionRoutes = Router()



const transactionController = require('../controllers/transaction.controller')


/**
 * - POST /api/transactions/
 * - Create a new transaction
 */
transactionRoutes.post("/",authMiddleware.authMiddleware, transactionController.createTransaction)

/** 
 * - POST /api/transactions/system/initial-funds
 * - Create initial funds transactions from system user
*/
transactionRoutes.post("/system/initial-funds", authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction)

module.exports = transactionRoutes;