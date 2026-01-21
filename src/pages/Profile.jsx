import ProfileHeader from "../components/ProfileHeader";
import PlatformSettings from "../components/PlatformSettings";
import ProfileInfo from "../components/ProfileInfo";

export default function Profile() {
  return (
    <main className="p-6 space-y-6">
      <ProfileHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PlatformSettings />
        <ProfileInfo />
      </div>
    </main>
  );
}
