"use client";
import { FormDataType } from "@/type";
export default function StepAccountSetup({
  setCurrentStep,
  formData,
  setFormData,
}: {
  formData: FormDataType;
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
  setCurrentStep: (step: number) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Account Setup</h2>
        <p className="text-sm text-gray-500">
          Please set up your account information
        </p>
      </div>

      <form className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">User Name</label>
          <input
            type="text"
            name="userName"
            value={formData?.userName ?? ""}
            onChange={(e) =>
              setFormData({ ...formData, userName: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
            placeholder="Enter your name"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData?.password ?? ""}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
            placeholder="Enter your password"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData?.confirmPassword ?? ""}
            onChange={(e) =>
              setFormData({ ...formData, confirmPassword: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
            placeholder="Enter your password"
          />
        </div>
        <div className="pt-4 flex justify-between">
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className="px-5 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition active:scale-95 cursor-pointer"
          >
            ← Previous
          </button>

          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="px-5 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition active:scale-95 cursor-pointer"
          >
            Next →
          </button>
        </div>
      </form>
    </div>
  );
}
