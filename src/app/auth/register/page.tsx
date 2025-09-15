import { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Sign Up | Office Reservation",
  description: "Create your Office Reservation account",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
