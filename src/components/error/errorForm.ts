
export const errorForms = {
  FIELD_REQUIRED: (field: string) => `${field} không được để trống`,
  MIN: (field: string, min: number) =>
    `${field} phải có ít nhất ${min} ký tự`,
  MAX: (field: string, max: number) =>
    `${field} được có tối đa ${max} ký tự`,
  INVALID: (field: string) => `${field} không hợp lệ`,
  GEATER: (field: string, number: number) => `${field} phải lớn hơn ${number}`,
};
