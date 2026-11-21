const express=require('express')
const Blog=require('../models/blog')
const User=require('../models/user')

const router = express.Router();

router.post('/reset', async (req, res, next) => {
  try {
    await Blog.deleteMany({});
    await User.deleteMany({});

    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

module.exports=router