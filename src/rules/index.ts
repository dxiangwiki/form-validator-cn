// 校验函数类型
type ValidateFn = (value: any) => string | null

// 必填
export const required: ValidateFn = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === '' ||
    (Array.isArray(value) && value.length === 0)
  ) {
    return '该项为必填项'
  }
  return null
}

// 手机号
export const mobile: ValidateFn = (value) => {
  if (!value) return null
  const reg = /^1[3-9]\d{9}$/
  if (!reg.test(String(value))) {
    return '请输入正确的手机号'
  }
  return null
}

// 邮箱
export const email: ValidateFn = (value) => {
  if (!value) return null
  const reg = /^[\w.-]+@[\w.-]+\.\w+$/
  if (!reg.test(String(value))) {
    return '请输入正确的邮箱地址'
  }
  return null
}

// 身份证
export const idCard: ValidateFn = (value) => {
  if (!value) return null
  const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
  if (!reg.test(String(value))) {
    return '请输入正确的身份证号码'
  }
  return null
}

// 密码
export const password: ValidateFn = (value) => {
  if (!value) return null
  if (String(value).length < 6) {
    return '密码长度不能少于6位'
  }
  return null
}