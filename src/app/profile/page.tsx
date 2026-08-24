import type { Metadata } from "next";
import ProfileView from "@/components/profile/ProfileView";

export const metadata: Metadata = {
  title: "Profile | Wanderlust Explorer",
  description: "Your Wanderlust Explorer profile and saved experiences.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
