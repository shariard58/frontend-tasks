"use client";
export default function StepAccountSetup({
  setCurrentStep,
}: {
  setCurrentStep: (step: number) => void;
}) {
  return (
    <div>
      <p>This is Step Account Setup</p>
      <button onClick={() => setCurrentStep(3)}>Next</button>
    </div>
  );
}
