import UserNavbar from "../components/UserNavbar";

export default function UserDashboard() {
  return (
    <>
      <UserNavbar />
      <div className="p-10">
        <h2 className="text-3xl font-bold">Welcome User 🎉</h2>
      </div>
    </>
  );
}