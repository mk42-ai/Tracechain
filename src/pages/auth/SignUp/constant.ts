export const passwordValidation = [
  {
    test: (val: string) => val.length > 0,
    message: "Password is required",
  },
  {
    test: (val: string) => val.length >= 8,
    message: "Password must be at least 8 characters long",
  },
  {
    test: (val: string) => /[A-Z]/.test(val),
    message: "Password must contain at least one uppercase letter",
  },
  {
    test: (val: string) => /[a-z]/.test(val),
    message: "Password must contain at least one lowercase letter",
  },
  {
    test: (val: string) => /[0-9]/.test(val),
    message: "Password must contain at least one number",
  },
];


export const emailValidation = [
  {
    test: (val: string) => val.length > 0,
    message: "Email is required",
  },
  {
    test: (val: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    message: "Email must be a valid email address",
  },
];
