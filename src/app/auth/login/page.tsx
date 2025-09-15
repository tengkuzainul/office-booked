import { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Office Reservation",
  description: "Sign in to your Office Reservation account",
};

export default function LoginPage() {
  return <LoginForm />;
}
