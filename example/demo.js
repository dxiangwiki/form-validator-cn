// form-validator-cn example
const { validator } = require('../dist/index.js')

const form = {
  phone: '13812345678',
  email: 'test@example.com',
  idCard: '110101199001011234',
  password: '123456'
}

const errors = validator.validate(form, {
  phone: [validator.required, validator.mobile],
  email: [validator.required, validator.email],
  idCard: [validator.required, validator.idCard],
  password: [validator.required, validator.password]
})

console.log('Validation errors:', errors)