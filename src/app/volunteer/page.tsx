import type { Metadata } from "next";
import VolunteerForm from "@/components/VolunteerForm";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Become a volunteer with Ajeevan Samarpan Parivaar and help us build a better Bharat.",
};

export default function VolunteerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 flex-grow w-full">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Join the Movement
        </h1>
        <p className="text-gray-600 text-lg">
          &ldquo;Samarpan se bandhe, jeevan bhar ke liye ekjut.&rdquo;
          <br />
          Become a volunteer and help us build a better Bharat.
        </p>
      </div>

      <VolunteerForm />
    </div>
  );
}
