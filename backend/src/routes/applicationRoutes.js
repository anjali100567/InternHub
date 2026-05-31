import express from 'express'
import { getMyApplications, getCompanyApplications } from '../controllers/applicationController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/me')
  .get(protect, authorize('student'), getMyApplications)

router.route('/company')
  .get(protect, authorize('company', 'admin'), getCompanyApplications)

export default router
