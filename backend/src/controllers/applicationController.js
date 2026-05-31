import Application from '../models/Application.js'
import Job from '../models/Job.js'
import asyncHandler from 'express-async-handler'

export const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate({
      path: 'job',
      populate: { path: 'postedBy', select: 'name companyName' }
    })
  res.json(applications)
})

export const getCompanyApplications = asyncHandler(async (req, res) => {
  // Find all applications for jobs posted by this company
  const jobs = await Job.find({ postedBy: req.user._id }).select('_id')
  const jobIds = jobs.map(j => j._id)

  const applications = await Application.find({ job: { $in: jobIds } })
    .populate('job', 'title')
    .populate('applicant', 'name email profile')

  res.json(applications)
})
