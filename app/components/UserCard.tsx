import { User } from "@/type";

interface IUSER {
  user: User;
}
export default function UserCard({ user }: IUSER) {
  return (
    <div className="col-span-1 cursor-pointer bg-white rounded-2xl p-5 shadow-md transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <h2 className="text-lg font-semibold text-gray-800 mb-3">{user.name}</h2>

      {/* Body */}
      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-700">Email:</span>{" "}
          <span className="text-blue-500 hover:underline">{user.email}</span>
        </p>

        <p>
          <span className="font-medium text-gray-700">Phone:</span> {user.phone}
        </p>
      </div>
    </div>
  );
}
