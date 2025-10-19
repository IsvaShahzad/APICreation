let recruiters = [];

const getRecruiters = (req, res) => {
  res.json(recruiters);
};

const createRecruiter = (req, res) => {
  const recruiter = req.body;
  recruiters.push(recruiter);
  res.status(201).json(recruiter);
};

module.exports = { getRecruiters, createRecruiter };
