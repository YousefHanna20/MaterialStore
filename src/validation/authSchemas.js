import * as yup from 'yup'

export const registerSchema = yup.object(
    {
        fullName : yup.string().required('Full Name is Required').min(3 , "Full Name must be at least 3 chars"),
        userName : yup.string().required("Username is required").min(3,"Username must be at least 3 chars"),
        email: yup.string().required('Email is required').email("Invalid email format"),
        phoneNumber: yup.string().required('Phone number is required').matches(/^05\d{8}$/, "Phone number must start with 05 and be 10 digits"),
        password : yup.string().required("Password is required")
          .min(8)
          .matches(/[A-Z]/ , "Password must contain an uppercase letter")
          .matches(/[a-z]/ , "Password must contian a lowercase letter")
          .matches(/[0-9]/ , "password must contain a number")
          .matches(/[^A-Za-z0-9]/, "Add a special character (e.g. @, #, !)")

    }

);
export const loginSchema = yup.object(
    {
        
        email: yup.string().required('Email is required').email("Invalid email format"),
        password : yup.string().required("Password is required")
          .min(8)
          .matches(/[A-Z]/ , "Password must contain an uppercase letter")
          .matches(/[a-z]/ , "Password must contian a lowercase letter")
          .matches(/[0-9]/ , "password must contain a number")
          .matches(/[^A-Za-z0-9]/, "Add a special character (e.g. @, #, !)"),

    }

);
export const forgotPasswordSchema = yup.object(
    {
         email: yup.string().required('Email is required').email("Invalid email format")
    }
);

export const resetPasswordSchema = yup.object(
    {
        code: yup.string().required('Verification code is required').trim().matches(/^\d{4}$/ , "Code must be exactly 4 digits"),
        email: yup.string().required('Email is required').email("Invalid email format"),
        newPassword : yup.string().required("Password is required")
          .min(8)
          .matches(/[A-Z]/ , "Password must contain an uppercase letter")
          .matches(/[a-z]/ , "Password must contian a lowercase letter")
          .matches(/[0-9]/ , "password must contain a number")
          .matches(/[^A-Za-z0-9]/, "Add a special character (e.g. @, #, !)"),
        confirmPassword: yup.string().required("Please confirm your password").oneOf([yup.ref("newPassword")], "Passwords must match"),


    }
)
// Profile Auth
const passwordRules = yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(/[A-Z]/, "Password must contain an uppercase letter")
  .matches(/[a-z]/, "Password must contain a lowercase letter")
  .matches(/[0-9]/, "Password must contain a number")
  .matches(/[^A-Za-z0-9]/, "Add a special character (e.g. @, #, !)");

export const changeEmailSchema = yup.object({
  newEmail: yup.string().required("New email is required").email("Invalid email format"),
});

export const changePasswordSchema = yup.object({
  currentPassword: yup.string().required("Current password is required"),
  newPassword: passwordRules.required("New password is required"),
  confirmNewPassword: yup.string()
    .required("Please confirm your new password")
    .oneOf([yup.ref("newPassword")], "Passwords must match"),
});


export const reviewSchema = yup.object({
    rating: yup.number()
      .transform((value, originalValue) => (originalValue === null || originalValue === '' ? undefined : value))
      .required('Please select a rating')
      .min(1, 'Please select a rating')
      .max(5),
    comment: yup.string().trim().required('Comment is required').min(3, 'Comment must be at least 3 chars'),
});


