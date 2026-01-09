const Member = require("../models/Member");

exports.addMember = async (req, res, next) => {
  try {
    const member = await Member.create(req.body);
    res.json(member);
  } catch (error) {
    next(error);
  }
};

exports.getMembers = async (req, res, next) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (error) {
    next(error);
  }
};
