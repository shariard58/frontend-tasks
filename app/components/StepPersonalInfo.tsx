"use client";

import { FormDataType } from "@/type";

export default function StepPersonalInfo({
  setCurrentStep,
  formData,
  setFormData,
}: {
  setCurrentStep: (step: number) => void;
  formData: FormDataType;
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
}) {
  console.log("the form data in personal info is ", formData);
  return (
    <div className="flex flex-col gap-4">
      <h2>Personal Information</h2>
      <form className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 py-1.5 px-2"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 py-1.5 px-2"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="dateOfBirth"
            className="block text-sm font-medium text-gray-700"
          >
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={(e) =>
              setFormData({ ...formData, dateOfBirth: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 py-1.5 px-2 cursor-pointer"
          />
        </div>

        <div className="flex justify-end">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded min-w-20 cursor-pointer"
            onClick={() => setCurrentStep(2)}
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
