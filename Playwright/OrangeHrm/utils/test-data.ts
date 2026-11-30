export const loginTestData = {
  validUsername: process.env.ORANGEHRM_USERNAME || "Admin",
  validPassword: process.env.ORANGEHRM_PASSWORD || "admin123",

  invalidUsername: "InvalidUser",
  invalidPassword: "WrongPassword123",

  emptyUsername: "",
  emptyPassword: "",
};
