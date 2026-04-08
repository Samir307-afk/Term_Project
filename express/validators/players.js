const postPlayerValidator = (req, res, next) => {
    res.locals.errors = [];

    if (!req.body.name || req.body.name.trim() === "") {
        res.locals.errors.push({
            field: 'name',
            message: 'Name is required'
        });
    }

    if (req.body.c_size <= 0 || req.body.c_size > 15) {
        res.locals.errors.push({
            field: 'c_size',
            message: 'Cleat size must be between 1 - 15'
        });
    }

    if (!req.body.sp_size || req.body.sp_size.trim() === "") {
        res.locals.errors.push({
            field: 'sp_size',
            message: 'Shoulder pad size is required (XS - XXL)'
        });
    }

    next();
};

export default postPlayerValidator;