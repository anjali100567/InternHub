import Job from '../models/Job.js'
import Application from '../models/Application.js'
import User from '../models/User.js'
import asyncHandler from 'express-async-handler'

export const getJobs = asyncHandler(async (req, res) => {
  const { location, category, duration, isRemote } = req.query
  const query = {}

  if (location) query.location = { $regex: location, $options: 'i' }
  if (category) query.category = { $regex: category, $options: 'i' }
  if (duration) query.duration = { $regex: duration, $options: 'i' }
  if (isRemote === 'true') query.isRemote = true

  const jobs = await Job.find(query).populate('postedBy', 'name companyName profile')
  res.json(jobs)
})

export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('postedBy', 'name companyName profile')
  if (job) {
    res.json(job)
  } else {
    res.status(404)
    throw new Error('Job not found')
  }
})

export const createJob = asyncHandler(async (req, res) => {
  const { title, company, location, description, requirements, salary, tags, category, duration, isRemote } = req.body

  const job = await Job.create({
    title, company, location, description, requirements, salary, tags, category, duration, isRemote,
    postedBy: req.user._id
  })

  res.status(201).json(job)
})

export const applyToJob = asyncHandler(async (req, res) => {
  const { coverLetter } = req.body
  const job = await Job.findById(req.params.id)

  if (!job) {
    res.status(404)
    throw new Error('Job not found')
  }

  const applicationExists = await Application.findOne({
    job: job._id,
    applicant: req.user._id
  })

  if (applicationExists) {
    res.status(400)
    throw new Error('You have already applied to this job')
  }

  const application = await Application.create({
    job: job._id,
    applicant: req.user._id,
    coverLetter
  })

  res.status(201).json(application)
})

export const saveJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
  if (!job) {
    res.status(404)
    throw new Error('Job not found')
  }

  const user = await User.findById(req.user._id)
  const isSaved = user.savedJobs.includes(job._id)

  if (isSaved) {
    user.savedJobs = user.savedJobs.filter(id => id.toString() !== job._id.toString())
  } else {
    user.savedJobs.push(job._id)
  }

  await user.save()
  res.json({ message: isSaved ? 'Job unsaved' : 'Job saved', savedJobs: user.savedJobs })
})

export const getSavedJobs = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'savedJobs',
    populate: { path: 'postedBy', select: 'name companyName' }
  })
  res.json(user.savedJobs)
})

export const getJobMatchScore = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
  const user = await User.findById(req.user._id)

  if (!job) {
    res.status(404)
    throw new Error('Job not found')
  }

  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }

  const userSkills = user.profile?.skills || []
  const jobRequirements = job.requirements || []

  if (jobRequirements.length === 0 || userSkills.length === 0) {
    return res.json({ matchPercentage: 0 })
  }

  const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim())
  const normalizedJobReqs = jobRequirements.map(s => s.toLowerCase().trim())

  let matchCount = 0
  for (const reqSkill of normalizedJobReqs) {
    // If user has a skill that includes the requirement or vice versa
    const hasSkill = normalizedUserSkills.some(userSkill => 
      userSkill.includes(reqSkill) || reqSkill.includes(userSkill)
    )
    if (hasSkill) matchCount++
  }

  const matchPercentage = Math.round((matchCount / jobRequirements.length) * 100)
  
  res.json({ matchPercentage: Math.min(matchPercentage, 100) })
})
