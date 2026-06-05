"use client";
export default function StepPreferences({
  setCurrentStep,
  formData,
  setFormData,
}: {
  setCurrentStep: (step: number) => void;
  formData: FormDataType;
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
}) {
  console.log(formData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("The data ready for submission is ", formData);
  };
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Personal Preferences
        </h2>
        <p className="text-sm text-gray-500">
          Please fill your personal preferences
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="flex items-center gap-2 text-md text-gray-700">
            <input
              type="checkbox"
              checked={formData.newsletter}
              onChange={(e) =>
                setFormData({ ...formData, newsletter: e.target.checked })
              }
              className="w-5 h-5"
            />
            Subscribe to newsletter
          </label>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-2">
            <p className="text-md text-gray-700 font-medium">
              Choose Your Mode
            </p>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="mode"
                checked={formData.mode === "light"}
                onChange={() => setFormData({ ...formData, mode: "light" })}
                className="w-5 h-5"
              />
              Light
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="mode"
                checked={formData.mode === "dark"}
                onChange={() => setFormData({ ...formData, mode: "dark" })}
                className="w-5 h-5"
              />
              Dark
            </label>
          </div>
        </div>
        <div className="pt-4 flex justify-between">
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="px-5 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition active:scale-95 cursor-pointer"
          >
            ← Previous
          </button>

          <button
            type="submit"
            className="px-5 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition active:scale-95 cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
