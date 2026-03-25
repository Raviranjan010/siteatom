import { generateResponse } from '../config/openRouter.js'
import extractJson from '../utils/extractJson.js'

export const getCurrentUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.json({ user: null })
    }

    return res.json(req.user)
  } catch (error) {
    return res.status(500).json({ message: `get current user error: ${error.message}` })
  }
}

export const generatedemo = async (req, res) => {
  try {
    // TODO: Implement your generatedemo logic here
    return res.json({ message: 'generatedemo function placeholder' });
  } catch (error) {
    return res.status(500).json({ message: `generatedemo error: ${error.message}` });
  }
}
