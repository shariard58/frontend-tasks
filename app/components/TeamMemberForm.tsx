"use client";

import { Trash2, UserPlus, Users } from "lucide-react";
import { useState } from "react";

const MAX_MEMBERS = 4;

type Member = {
  id: number;
  name: string;
  email: string;
};

type SubmittedData = {
  teamName: string;
  members: { name: string; email: string }[];
};

export default function TeamMemberForm() {
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState<Member[]>([
    { id: 1, name: "", email: "" },
  ]);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── helpers ──────────────────────────────────────────────────────────────

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!teamName.trim()) {
      newErrors["teamName"] = "Team name is required.";
    }

    members.forEach((m, i) => {
      if (!m.name.trim()) {
        newErrors[`name-${m.id}`] = `Player ${i + 1} name is required.`;
      }
      if (!m.email.trim()) {
        newErrors[`email-${m.id}`] = `Player ${i + 1} email is required.`;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email)) {
        newErrors[`email-${m.id}`] = `Player ${i + 1} email is invalid.`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateMember = (
    id: number,
    field: keyof Omit<Member, "id">,
    value: string,
  ) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)),
    );
    // clear error on change
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[`${field}-${id}`];
      return updated;
    });
  };

  const handleAddMember = () => {
    if (members.length >= MAX_MEMBERS) return;
    const newId = Date.now();
    setMembers((prev) => [...prev, { id: newId, name: "", email: "" }]);
  };

  const handleRemoveMember = (id: number) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    // clean up any errors for this member
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[`name-${id}`];
      delete updated[`email-${id}`];
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const data: SubmittedData = {
      teamName: teamName.trim(),
      members: members.map(({ name, email }) => ({
        name: name.trim(),
        email: email.trim(),
      })),
    };

    console.log("Submitted:", data);
    setSubmitted(data);
  };

  const handleReset = () => {
    setTeamName("");
    setMembers([{ id: 1, name: "", email: "" }]);
    setErrors({});
    setSubmitted(null);
  };

  // ── input class helper ────────────────────────────────────────────────────

  const inputClass = (hasError: boolean) =>
    [
      "w-full rounded-lg border-2 px-4 py-3 text-sm outline-none transition-all duration-200",
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 hover:border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100",
    ].join(" ");

  // ── success screen ────────────────────────────────────────────────────────

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="shadow-2xl rounded-3xl p-8 w-full max-w-xl text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Team Created!
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            <span className="font-semibold text-indigo-600">
              {submitted.teamName}
            </span>{" "}
            has been saved successfully.
          </p>

          <div className="text-left space-y-3 mb-8">
            {submitted.members.map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">
                    {m.name}
                  </p>
                  <p className="text-gray-500 text-xs truncate">{m.email}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            Create Another Team
          </button>
        </div>
      </div>
    );
  }

  // ── main form ─────────────────────────────────────────────────────────────

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full min-w-lg max-h-[94vh] overflow-y-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users size={28} className="text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Create Team</h1>
          <p className="text-gray-500 text-sm">
            Add up to {MAX_MEMBERS} players to your team
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Team Name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="teamName"
              className="text-sm font-semibold text-gray-700"
            >
              Team Name <span className="text-red-500">*</span>
            </label>
            <input
              id="teamName"
              type="text"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
                setErrors((prev) => {
                  const u = { ...prev };
                  delete u["teamName"];
                  return u;
                });
              }}
              placeholder="e.g. Thunder Strikers"
              className={inputClass(!!errors["teamName"])}
            />
            {errors["teamName"] && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors["teamName"]}
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Players · {members.length} / {MAX_MEMBERS}
            </span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Member Cards */}
          <div className="space-y-4">
            {members.map((member, index) => (
              <div
                key={member.id}
                className="border-2 border-gray-100 rounded-2xl p-4 space-y-3 bg-gray-50/50 transition-all duration-200 hover:border-indigo-100"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                      {index + 1}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      Player {index + 1}
                    </span>
                  </div>

                  {members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member.id)}
                      className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-all duration-150 cursor-pointer"
                      aria-label={`Remove Player ${index + 1}`}
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  )}
                </div>

                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`name-${member.id}`}
                    className="text-xs font-semibold text-gray-600 uppercase tracking-wide"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`name-${member.id}`}
                    type="text"
                    value={member.name}
                    onChange={(e) =>
                      updateMember(member.id, "name", e.target.value)
                    }
                    placeholder="Enter player's full name"
                    className={inputClass(!!errors[`name-${member.id}`])}
                  />
                  {errors[`name-${member.id}`] && (
                    <p className="text-xs text-red-500">
                      {errors[`name-${member.id}`]}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`email-${member.id}`}
                    className="text-xs font-semibold text-gray-600 uppercase tracking-wide"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`email-${member.id}`}
                    type="email"
                    value={member.email}
                    onChange={(e) =>
                      updateMember(member.id, "email", e.target.value)
                    }
                    placeholder="Enter player's email"
                    className={inputClass(!!errors[`email-${member.id}`])}
                  />
                  {errors[`email-${member.id}`] && (
                    <p className="text-xs text-red-500">
                      {errors[`email-${member.id}`]}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Player Button */}
          <button
            type="button"
            onClick={handleAddMember}
            disabled={members.length >= MAX_MEMBERS}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-indigo-300 text-indigo-600 font-semibold py-3 rounded-xl transition-all duration-200 hover:bg-indigo-50 hover:border-indigo-400 active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-indigo-300"
          >
            <UserPlus size={16} />
            {members.length >= MAX_MEMBERS
              ? "Max players reached"
              : "Add Player"}
          </button>

          {/* Submit / Reset */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Create Team
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
