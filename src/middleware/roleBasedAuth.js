const roleBasedAuth = (role) => {
  return (req, res, next) => {
    if (req.user && req.user.role === role) {
      return next();
    } else {
      res.status(403).json({ message: "Forbidden: Access is denied." });
    }
  };
};
export default roleBasedAuth;
