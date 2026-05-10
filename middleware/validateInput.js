const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;

  // Subtask 3.1: Check Required Fields
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data: All fields are required."
    });
  }

  // Subtask 3.2: Email Format Validation (Regex)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data: Please provide a valid email address."
    });
  }

  // Subtask 3.3: Password Length Validation
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data: Password must be at least 6 characters long."
    });
  }

  // If all checks pass, move to the next function (Subtask 5.2)
  next();
};

module.exports = { validateRegistration };