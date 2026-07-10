const { body, validationResult } = require("express-validator");

const validateBook =[

    body("title")
    .trim()
    .notEmpty()
    .withMessage("Book title is require.")
    .isLength({ min: 3})
    .withMessage("Title must contain at laest 3 characters."),

    body("author")
    .trim()
    .notEmpty()
    .withMessage("Author name is required."),

    body("description")
    .optional()
    .isLength({ max: 500})
    .withMessage("Decsription cannot exceed 500 characters."),

    body("published_date")
    .optional()
    .isISO8601()
    .withMessage("Invalid date formate."),

    (req, res, next)=> {
        const errors=validationResult(req);

        if(!errors .isEmpty()){
            return res.status(400).json({
                success:false,
                errors:errors.array()
            });
        }
        next();
    }
];
module.exports={
    validateBook
};