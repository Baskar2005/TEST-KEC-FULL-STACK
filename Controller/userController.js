let userModel = require("../Model/userSchema");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, isAdmin: Boolean(user.isAdmin) },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
};

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;
    const existed = await userModel.findOne({ email });
    if (existed) {
      return res.status(400).json({ mse: "User already existed..." });
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    const userData = await userModel.create({
      name,
      email,
      password: hashedpassword,
      isAdmin: Boolean(isAdmin),
    });

    return res.status(201).json({ mse: "User Added Successfully", user: userData });
  } catch (err) {
    return res.status(500).json({ mse: "Something went Wrong", error: err.message });
  }
};

exports.Login = async (req, res) => {
  try {
    const { email, password, isAdmin } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ mse: "User not registered..." });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(400).json({ mse: "Invalid email or password" });
    }

    if (Boolean(isAdmin) && !user.isAdmin) {
      return res.status(403).json({ mse: "This account is not an administrator" });
    }

    return res.status(201).json({
      mse: "Login successfully",
      user,
      token: generateToken(user),
    });
  } catch (err) {
    return res.status(500).json({ mse: "Something went Wrong", error: err.message });
  }
};