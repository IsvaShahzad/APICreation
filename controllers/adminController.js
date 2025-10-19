let admins = [];

const getAdmins = (req, res) => {
  res.json(admins);
};

const createAdmin = (req, res) => {
  const admin = req.body;
  admins.push(admin);
  res.status(201).json(admin);
};

module.exports = { getAdmins, createAdmin };
