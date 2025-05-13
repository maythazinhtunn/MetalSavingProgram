const authorizeAdmin = (req, res, next) => {
    const { userRole } = req;

    if (userRole  !==  'admin' && userRole !== 'superadmin') {
        return res.status(403).json({ error: 'Access denied. Admins only.' });
    }

    next();
};

module.exports = authorizeAdmin;