import React, { useState } from "react";
import { PackingData, Language } from "../types";
import { Check, Plus, Trash2, ArrowLeft, Sun } from "lucide-react";

interface PackingListProps {
  initialData: PackingData;
  onReset: () => void;
  language: Language;
}

const translations = {
  en: {
    back: "Plan New Trip",
    title: "Your Packing Guide",
    forecastTitle: "Trip Forecast & Tips",
    addItemPlaceholder: "Add item...",
    add: "Add",
    cancel: "Cancel",
    addItemBtn: "Add Item"
  },
  zh: {
    back: "规划新行程",
    title: "您的打包指南",
    forecastTitle: "天气与出行提示",
    addItemPlaceholder: "添加物品...",
    add: "添加",
    cancel: "取消",
    addItemBtn: "添加物品"
  }
};

const PackingList: React.FC<PackingListProps> = ({ initialData, onReset, language }) => {
  const [data, setData] = useState<PackingData>(initialData);
  const [newItemName, setNewItemName] = useState("");
  const [addingToCategory, setAddingToCategory] = useState<string | null>(null);

  const t = translations[language];

  // Calculate progress
  const totalItems = data.categories.reduce((acc, cat) => acc + cat.items.length, 0);
  const checkedItems = data.categories.reduce(
    (acc, cat) => acc + cat.items.filter((i) => i.checked).length,
    0
  );
  const progress = totalItems === 0 ? 0 : Math.round((checkedItems / totalItems) * 100);

  const toggleItem = (categoryId: string, itemId: string) => {
    setData((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          items: cat.items.map((item) =>
            item.id === itemId ? { ...item, checked: !item.checked } : item
          ),
        };
      }),
    }));
  };

  const deleteItem = (categoryId: string, itemId: string) => {
    setData((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          items: cat.items.filter((item) => item.id !== itemId),
        };
      }),
    }));
  };

  const addItem = (categoryId: string) => {
    if (!newItemName.trim()) return;
    setData((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          items: [
            ...cat.items,
            { id: Math.random().toString(36).substring(7), name: newItemName, checked: false },
          ],
        };
      }),
    }));
    setNewItemName("");
    setAddingToCategory(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header & Back */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onReset}
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          {t.back}
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
      </div>

      {/* Weather/Summary Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
             <Sun className="w-8 h-8 text-yellow-300" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">{t.forecastTitle}</h3>
            <p className="text-indigo-100 leading-relaxed text-sm md:text-base">
              {data.weatherSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar (Sticky) */}
      <div className="sticky top-4 z-20 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-md border border-gray-100 flex items-center gap-4">
        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-sm font-bold text-gray-700 whitespace-nowrap min-w-[3rem]">
          {progress}%
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 gap-6">
        {data.categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">{category.name}</h3>
              <span className="text-xs font-medium bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                {category.items.filter((i) => i.checked).length}/{category.items.length}
              </span>
            </div>

            <div className="divide-y divide-gray-50">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className={`group flex items-center justify-between px-6 py-3 transition-colors ${
                    item.checked ? "bg-green-50/50" : "hover:bg-gray-50"
                  }`}
                >
                  <div
                    onClick={() => toggleItem(category.id, item.id)}
                    className="flex-1 flex items-center cursor-pointer gap-3"
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        item.checked
                          ? "bg-green-500 border-green-500"
                          : "border-gray-300 group-hover:border-blue-400"
                      }`}
                    >
                      {item.checked && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span
                      className={`text-gray-700 transition-all ${
                        item.checked ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteItem(category.id, item.id)}
                    className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {/* Add Item Row */}
              <div className="px-6 py-3 bg-gray-50/50">
                {addingToCategory === category.id ? (
                  <div className="flex gap-2">
                    <input
                      autoFocus
                      type="text"
                      className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder={t.addItemPlaceholder}
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") addItem(category.id);
                        if (e.key === "Escape") setAddingToCategory(null);
                      }}
                    />
                    <button
                      onClick={() => addItem(category.id)}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700"
                    >
                      {t.add}
                    </button>
                    <button
                      onClick={() => setAddingToCategory(null)}
                      className="text-gray-500 px-3 py-1.5 text-sm hover:text-gray-700"
                    >
                      {t.cancel}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setAddingToCategory(category.id);
                      setNewItemName("");
                    }}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium py-1"
                  >
                    <Plus className="w-4 h-4 mr-1" /> {t.addItemBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackingList;
