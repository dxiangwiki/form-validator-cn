// 正确引入方式
const { validator } = require('./dist/index.js')

// 测试表单
const form = {
  phone: '13812345678',
  email: 'test@test.com',
  idCard: '110101199001011234',
  password: '123'
}

// 校验
const errors = validator.validate(form, {
  phone: [validator.required, validator.mobile],
  email: [validator.required, validator.email],
  idCard: [validator.required, validator.idCard],
  password: [validator.required, validator.password]
})

console.log('校验结果：', errors)