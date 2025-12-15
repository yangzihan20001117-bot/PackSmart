import React, { useState } from "react";
import TravelForm from "./components/TravelForm";
import PackingList from "./components/PackingList";
import { TravelDetails, PackingData } from "./types";
import { generatePackingList } from "./services/geminiService";
import { Luggage } from "lucide-react";

const App: React.FC = () => {
  const [packingData, setPackingData] = useState<PackingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (details: TravelDetails) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await generatePackingList(details);
      setPackingData(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your API key and internet connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPackingData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-blue-200">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
               <Luggage className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              PackSmart AI
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center justify-center">
            {error}
          </div>
        )}

        {!packingData ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <TravelForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            <div className="mt-8 text-center text-sm text-gray-400 max-w-md">
              <p>
                Powered by Gemini 2.5 Flash. We use real-time search grounding to check the weather at your destination.
              </p>
            </div>
          </div>
        ) : (
          <PackingList initialData={packingData} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;
