"use client";
import { FormDataType } from "@/type";
import { useState } from "react";
export default function StepPersonalInfo({
  setCurrentStep,
  formData,
  setFormData,
}: {
  setCurrentStep: (step: number) => void;
  formData: FormDataType;
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
}) {
  const [errors, setErrors] = useState<
    Partial<Pick<FormDataType, "name" | "email" | "dateOfBirth">>
  >({
    name: "",
    email: "",
    dateOfBirth: "",
  });

  function validateStep1() {
    const errors: Partial<FormDataType> = {};
    if (!formData.name) {
      errors.name = "Name is required";
    }
    if (!formData.email) {
      errors.email = "Email is required";
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.dateOfBirth) {
      errors.dateOfBirth = "Date of Birth is required";
    }

    return errors;
  }
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Personal Information
        </h2>
        <p className="text-sm text-gray-500">
          Please fill your basic information
        </p>
      </div>

      <form className="flex flex-col gap-4">
        {/* Name */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData?.name ?? ""}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              setErrors({ ...errors, name: "" });
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
            placeholder="Enter your name"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData?.email ?? ""}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              setErrors({ ...errors, email: "" });
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData?.dateOfBirth ?? ""}
            onChange={(e) => {
              setFormData({ ...formData, dateOfBirth: e.target.value });
              setErrors({ ...errors, dateOfBirth: "" });
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition cursor-pointer"
          />
          {errors.dateOfBirth && (
            <p className="text-red-500 text-sm">{errors.dateOfBirth}</p>
          )}
        </div>

        {/* Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            // onClick={() => setCurrentStep(2)}
            onClick={() => {
              // validate the form data before moving to next steap
              const errors = validateStep1();
              if (Object.keys(errors).length > 0) {
                setErrors(errors);
              } else {
                setCurrentStep(2);
              }
            }}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95
                       text-white font-medium px-5 py-2 rounded-lg cursor-pointer
                       transition"
          >
            Next →
          </button>
        </div>
      </form>
    </div>
  );
}
