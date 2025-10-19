const express = require('express');
const router = express.Router();

let recruiters = [
  { id: 1, name: "RecruiterOne", email: "recruiter1@example.com", company: "TalentCorp" },
  { id: 2, name: "RecruiterTwo", email: "recruiter2@example.com", company: "HireX" },
  { id: 3, name: "RecruiterThree", email: "recruiter3@example.com", company: "WorkNest" }
];

// GET all recruiters
router.get('/', (req, res) => {
  res.json(recruiters);
});

// GET single recruiter
router.get('/:id', (req, res) => {
  const recruiter = recruiters.find(r => r.id == req.params.id);
  if (!recruiter) return res.status(404).json({ message: "Recruiter not found" });
  res.json(recruiter);
});

// POST new recruiter
router.post('/', (req, res) => {
  const recruiter = req.body;
  if (recruiters.some(r => r.id === recruiter.id)) {
    return res.status(400).json({ message: "Recruiter ID already exists" });
  }
  recruiters.push(recruiter);
  res.status(201).json(recruiter);
});

// PUT update recruiter
router.put('/:id', (req, res) => {
  const recruiter = recruiters.find(r => r.id == req.params.id);
  if (!recruiter) return res.status(404).json({ message: "Recruiter not found" });

  Object.assign(recruiter, req.body);
  res.json(recruiter);
});

// DELETE recruiter
router.delete('/:id', (req, res) => {
  const index = recruiters.findIndex(r => r.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Recruiter not found" });

  const deleted = recruiters.splice(index, 1);
  res.json({ message: "Recruiter deleted", recruiter: deleted[0] });
});

module.exports = router;
