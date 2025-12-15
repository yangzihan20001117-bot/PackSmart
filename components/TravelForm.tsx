import React, { useState } from "react";
import { TravelDetails, TravelIntensity } from "../types";
import { MapPin, Calendar, Activity, Info, Loader2 } from "lucide-react";

interface TravelFormProps {
  onSubmit: (details: TravelDetails) => void;
  isLoading: boolean;
}

const TravelForm: React.FC<TravelFormProps> = ({ onSubmit, isLoading }) => {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [intensity, setIntensity] = useState<TravelIntensity>(TravelIntensity.STANDARD);
  const [specialConditions, setSpecialConditions] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !startDate || !endDate) return;
    onSubmit({
      destination,
      startDate,
      endDate,
      intensity,
      specialConditions,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Where to next?</h2>
        <p className="text-gray-500">Let AI plan your perfect packing list.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Destination */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <MapPin className="w-4 h-4 mr-2 text-blue-500" />
            Destination
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Tokyo, Japan"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
          />
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-700">
              <Calendar className="w-4 h-4 mr-2 text-blue-500" />
              Start Date
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-700">
              <Calendar className="w-4 h-4 mr-2 text-blue-500" />
              End Date
            </label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            />
          </div>
        </div>

        {/* Intensity */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <Activity className="w-4 h-4 mr-2 text-blue-500" />
            Travel Style
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.values(TravelIntensity).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setIntensity(value)}
                className={`px-4 py-3 rounded-lg text-sm font-medium border text-left transition-all ${
                  intensity === value
                    ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        {/* Special Conditions */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <Info className="w-4 h-4 mr-2 text-blue-500" />
            Special Considerations (Optional)
          </label>
          <textarea
            placeholder="e.g., traveling with a toddler, plan to hike a volcano, allergic to seafood..."
            value={specialConditions}
            onChange={(e) => setSpecialConditions(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Analyzing Weather & Creating List...
            </>
          ) : (
            "Generate Packing List"
          )}
        </button>
      </form>
    </div>
  );
};

export default TravelForm;
