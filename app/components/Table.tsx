type userDataType = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export default function Table({ data }: { data: userDataType[] }) {
  return (
    <div className="max-w-5xl mx-auto mt-6">
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full bg-white text-sm">
          {/* HEAD */}
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">User ID</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Body</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-gray-200">
            {data.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gray-50 transition cursor-pointer"
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {row.id}
                </td>

                <td className="px-4 py-3 text-gray-700">{row.userId}</td>

                <td className="px-4 py-3 text-gray-800 max-w-xs truncate">
                  {row.title}
                </td>

                <td className="px-4 py-3 text-gray-600 max-w-md truncate">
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
