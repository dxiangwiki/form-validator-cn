# form-validator-cn

A lightweight, zero-dependency, TypeScript-friendly form validation library for Chinese scenarios.

## Installation
```bash
npm install form-validator-cn
```

## Usage
```javascript
import validator from 'form-validator-cn'

const form = {
  phone: '13812345678',
  email: 'test@example.com',
  password: '123456'
}

const errors = validator.validate(form, {
  phone: [validator.required, validator.mobile],
  email: [validator.required, validator.email],
  password: [validator.required, validator.password]
})

console.log(errors)
```

## Validators
- `required` — field cannot be empty
- `mobile` — validate Chinese mainland mobile phone number
- `email` — validate email format
- `idCard` — validate Chinese ID number format
- `password` — password at least 6 characters

## License
MIT

## Author
Dong Xiang
