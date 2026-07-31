import AuthLayout from "../layouts/AuthLayout";
import HeroSection from "../components/auth/HeroSection";
import AuthCard from "../components/auth/AuthCard";

function Signup() {
  return <AuthLayout left={<HeroSection />} right={<AuthCard />} />;
}

export default Signup;
