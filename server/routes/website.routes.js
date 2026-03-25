import express from 'express'
import isAuth from '../middlewares/isAuth.js'
import { generateWebsite } from '../controllers/website.controllers.js'
import { getWebsiteById } from '../controllers/website.controllers.js'
import { getAll } from '../controllers/website.controllers.js'


const websiteRouter = express.Router()
websiteRouter.post('/generate', isAuth, generateWebsite)
websiteRouter.post("update/:id",isAuth,generateWebsite)
websiteRouter.get('/get-by-id/:id', isAuth, getWebsiteById)
websiteRouter.get("/get-all", isAuth, getAll)

export default websiteRouter
