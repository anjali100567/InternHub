import express from 'express'
import { getJobs, getJobById, createJob, applyToJob, saveJob, getSavedJobs, getJobMatchScore } from '../controllers/jobController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/')
  .get(getJobs)
  .post(protect, authorize('company', 'admin'), createJob)

router.route('/saved')
  .get(protect, authorize('student'), getSavedJobs)

router.route('/:id')
  .get(getJobById)

router.route('/:id/apply')
  .post(protect, authorize('student'), applyToJob)

router.route('/:id/save')
  .post(protect, authorize('student'), saveJob)

router.route('/:id/match')
  .get(protect, authorize('student'), getJobMatchScore)

export default router
