const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Chyby ve validaci',
      errors: errors.array()
    });
  }
  next();
};

const validateRegister = [
  body('email')
    .isEmail()
    .withMessage('Zadejte platný email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Heslo musí mít alespoň 6 znaků'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Hesla se neshodují');
      }
      return true;
    }),
  handleValidationErrors
];

const validateLogin = [
  body('email')
    .isEmail()
    .withMessage('Zadejte platný email'),
  body('password')
    .notEmpty()
    .withMessage('Heslo je povinné'),
  handleValidationErrors
];

const validateNote = [
  body('title')
    .optional()
    .isLength({ max: 255 })
    .withMessage('Název může mít maximálně 255 znaků'),
  body('content')
    .optional()
    .isLength({ max: 10000 })
    .withMessage('Obsah může mít maximálně 10000 znaků'),
  body('categoryId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('ID kategorie musí být kladné číslo'),
  handleValidationErrors
];

const validateCategory = [
  body('name')
    .isLength({ min: 1, max: 100 })
    .withMessage('Název kategorie musí mít 1-100 znaků'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Barva musí být ve formátu #RRGGBB'),
  handleValidationErrors
];

module.exports = {
  validateRegister,
  validateLogin,
  validateNote,
  validateCategory,
  handleValidationErrors
};
