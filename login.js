// TICKET-101: Employee Portal Login Validation API
function loginEmployee(email, password) {
  if (!email || !password) {
    return {
      status: 400,
      success: false,
      message: "Employee email and password are required",
    };
  }

  if (password.length < 6) {
    return {
      status: 400,
      success: false,
      message: "Password must be at least 6 characters",
    };
  }

  return {
    status: 200,
    success: true,
    message: "Employee logged in successfully",
  };
}

module.exports = { loginEmployee };

// Ready for TL review
