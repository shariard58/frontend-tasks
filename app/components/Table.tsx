import type { Post } from "../types";

export default function Table({ data }: { data: Post[] }) {
  if (data.length === 0) {
    return (
      <div className="max-w-5xl mx-auto mt-6 py-16 text-center text-gray-400 border border-gray-200 rounded-lg bg-white">
        No records found.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wide">
            <tr>
              <th className="px-4 py-3 text-left w-12">ID</th>
              <th className="px-4 py-3 text-left w-20">User ID</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Body</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {data.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-blue-50 transition-colors duration-100"
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {row.id}
                </td>
                <td className="px-4 py-3 text-gray-600">{row.userId}</td>
                <td className="px-4 py-3 text-gray-800 max-w-xs truncate capitalize">
                  {row.title}
                </td>
                <td className="px-4 py-3 text-gray-500 max-w-md truncate">
                  {row.body}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
