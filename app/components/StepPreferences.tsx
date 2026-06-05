"use client";
export default function StepPreferences({
  setCurrentStep,
}: {
  setCurrentStep: (step: number) => void;
}) {
  return (
    <div>
      <p>This is Step Preferences</p>
      <button onClick={() => setCurrentStep(2)}>Previous</button>
    </div>
  );
}
