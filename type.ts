export type FormDataType = {
  name: string;
  email: string;
  dateOfBirth: string;
  userName: string;
  password: string;
  confirmPassword?: string;
  newsletter: boolean;
  theme: "light" | "dark";
};
