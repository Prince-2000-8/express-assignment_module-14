function getUser(req, res) {
  res.json({ name: "John Doe", role: "Student" });
}

module.exports = { getUser };
