"use client";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function TeamMemberForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
    department: "",
  });
  const [members, setMembers] = useState<
    {
      id: number;
      name: string;
      email: string;
    }[]
  >([
    {
      id: 1,
      name: "",
      email: "",
    },
  ]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", role: "", department: "" });
  };

  const handleMemberAdd = () => {
    const id = members[members.length - 1].id + 1;
    setMembers([...members, { id: id, email: "", name: "" }]);
    console.log("the new id is", id);
    console.log("fucntion clicked");
  };

  const handleMemberRemove = (id) => {
    console.log("the id to remvoe", id);
  };

  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full min-w-lg max-h-[80vh] overflow-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Add New Team
          </h1>
          <p className="text-gray-600 text-sm">
            Fill in the details for a new team
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="fullName"
              className="text-sm font-semibold text-gray-800"
            >
              Team Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="
                w-full
                rounded-lg
                border-2
                border-gray-200
                px-4
                py-3
                text-sm
                outline-none
                transition-all
                duration-200
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-200
                hover:border-gray-300
              "
              required
            />
          </div>

          {members.map((data) => (
            <div key={data.id} className="flex flex-col gap-4">
              {/* Email */}
              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <label
                    htmlFor="fullName"
                    className="text-md font-semibold text-gray-800"
                  >
                    Team Name <span className="text-red-500">*</span>
                  </label>

                  <Trash2
                    onClick={() => {
                      handleMemberRemove(data.id);
                    }}
                    size={20}
                    className="text-red-500 cursor-pointer"
                  />
                </div>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="
                w-full
                rounded-lg
                border-2
                border-gray-200
                px-4
                py-3
                text-sm
                outline-none
                transition-all
                duration-200
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-200
                hover:border-gray-300
              "
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-semibold text-gray-800"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className="
                w-full
                rounded-lg
                border-2
                border-gray-200
                px-4
                py-3
                text-sm
                outline-none
                transition-all
                duration-200
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-200
                hover:border-gray-300
              "
                  required
                />
              </div>
            </div>
          ))}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              disabled={members.length >= 4}
              onClick={handleMemberAdd}
              type="submit"
              className={`
                flex-1
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                font-semibold
                py-3
                rounded-lg
                transition-all
                duration-200
                transform
                hover:scale-105
                active:scale-95
                cursor-pointer
                 disabled:bg-indigo-400
  disabled:cursor-not-allowed
  disabled:opacity-60
  disabled:hover:bg-indigo-400
  disabled:hover:scale-100
  disabled:active:scale-100
              `}
            >
              Add Member
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="
                cursor-pointer
                flex-1
                bg-gray-200
                hover:bg-gray-300
                text-gray-800
                font-semibold
                py-3
                rounded-lg
                transition-all
                duration-200
                transform
                hover:scale-105
                active:scale-95
              "
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
