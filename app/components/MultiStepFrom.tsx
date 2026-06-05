"use client";
import { useState } from "react";
import { FormDataType } from "../type";
import StepAccountSetup from "./StepAccountSetup";
import StepPersonalInfo from "./StepPersonalInfo";
import StepPreferences from "./StepPreferences";
export default function MultiStepFrom() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFromData] = useState<FormDataType>({
    name: "",
    email: "",
    dateOfBirth: "",
    userName: "",
    password: "",
    newsletter: false,
    theme: "light",
  });
  return (
    <div className="w-96 p-4 bg-white rounded-lg shadow-md">
      {currentStep === 1 && (
        <StepPersonalInfo
          setCurrentStep={setCurrentStep}
          formData={formData}
          setFormData={setFromData}
        />
      )}
      {currentStep === 2 && (
        <StepAccountSetup
          setCurrentStep={setCurrentStep}
          formData={formData}
          setFormData={setFromData}
        />
      )}
      {currentStep === 3 && (
        <StepPreferences
          setCurrentStep={setCurrentStep}
          formData={formData}
          setFormData={setFromData}
        />
      )}
    </div>
  );
}
