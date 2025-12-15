import React, { useState } from "react";
import TravelForm from "./components/TravelForm";
import PackingList from "./components/PackingList";
import { TravelDetails, PackingData, Language } from "./types";
import { generatePackingList } from "./services/geminiService";
import { Luggage, Globe } from "lucide-react";

const App: React.FC = () => {
  const [packingData, setPackingData] = useState<PackingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const handleFormSubmit = async (details: TravelDetails) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await generatePackingList(details, language);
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

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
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
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all text-sm font-medium text-gray-600"
          >
            <Globe className="w-4 h-4" />
            {language === 'en' ? 'English' : '中文'}
          </button>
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
            <TravelForm onSubmit={handleFormSubmit} isLoading={isLoading} language={language} />
            <div className="mt-8 text-center text-sm text-gray-400 max-w-md">
              <p>
                {language === 'en' 
                  ? "Powered by Gemini 2.5 Flash. We use real-time search grounding to check the weather at your destination."
                  : "由 Gemini 2.5 Flash 驱动。我们使用实时搜索来查询目的地的天气信息。"
                }
              </p>
            </div>
          </div>
        ) : (
          <PackingList initialData={packingData} onReset={handleReset} language={language} />
        )}
      </main>
    </div>
  );
};

export default App;
