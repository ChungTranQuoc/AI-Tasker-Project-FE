
export const errorForms = {
  FIELD_REQUIRED: (field: string) => `${field} cannot be null`,
  MIN: (field: string, min: number) =>
    `${field} must be at least ${min} characters long`,
  MAX: (field: string, max: number) =>
    `${field} must have a maximum of ${max} characters`,
  INVALID: (field: string) => `${field} invalid`,
  GEATER: (field: string, number: number) => `${field} must be greater than ${number}`,
};