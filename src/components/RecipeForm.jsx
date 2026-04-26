"use client";

import { useState } from "react";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert"];
const CUISINES = ["Italian", "Mexican", "Asian", "American", "Mediterranean", "Indian", "French", "Middle Eastern", "Other"];

const initialForm = {
  name: "",
  cuisine: "",
  difficulty: "",
  prepTimeMinutes: "",
  cookTimeMinutes: "",
  servings: "",
  caloriesPerServing: "",
  mealType: [],
  ingredients: [""],
  instructions: [""],
};

export default function RecipeForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  // --- Generic field handler ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // --- Meal type multi-select ---
  const toggleMealType = (type) => {
    setForm((prev) => ({
      ...prev,
      mealType: prev.mealType.includes(type) ? prev.mealType.filter((t) => t !== type) : [...prev.mealType, type],
    }));
  };

  // --- Dynamic list helpers (ingredients & instructions) ---
  const handleListChange = (field, index, value) => {
    setForm((prev) => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const addListItem = (field) => {
    setForm((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
  };

  const removeListItem = (field, index) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  // --- Submit ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      prepTimeMinutes: Number(form.prepTimeMinutes),
      cookTimeMinutes: Number(form.cookTimeMinutes),
      servings: Number(form.servings),
      caloriesPerServing: Number(form.caloriesPerServing),
      ingredients: form.ingredients.filter(Boolean),
      instructions: form.instructions.filter(Boolean),
    };

    try {
      const res = await fetch("https://dummyjson.com/recipes/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Opskrift oprettet:", data);
      setSubmitted(true);
    } catch (err) {
      console.error("Fejl ved indsendelse:", err);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center max-w-sm">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-stone-800 mb-2">Opskrift oprettet!</h2>
          <p className="text-stone-500 text-sm mb-6">Din opskrift er sendt til API'et.</p>
          <button
            onClick={() => {
              setForm(initialForm);
              setSubmitted(false);
            }}
            className="w-full py-2.5 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            Opret ny opskrift
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Ny opskrift</h1>
          <p className="text-stone-500 mt-1 text-sm">Udfyld felterne nedenfor for at oprette en ny opskrift</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* ── Basisoplysninger ── */}
          <section className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Basisoplysninger</h2>

            {/* Navn */}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Opskriftens navn <span className="text-red-400">*</span>
              </label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="fx Klassisk lasagne" className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 transition" />
            </div>

            {/* Cuisine + Difficulty */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Køkken</label>
                <select name="cuisine" value={form.cuisine} onChange={handleChange} className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-stone-300 transition">
                  <option value="">Vælg køkken</option>
                  {CUISINES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Sværhedsgrad</label>
                <select name="difficulty" value={form.difficulty} onChange={handleChange} className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-stone-300 transition">
                  <option value="">Vælg niveau</option>
                  {DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tider + portioner */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: "prepTimeMinutes", label: "Forberedelse (min)" },
                { name: "cookTimeMinutes", label: "Tilberedningstid (min)" },
                { name: "servings", label: "Portioner" },
              ].map(({ name, label }) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">{label}</label>
                  <input type="number" name={name} value={form[name]} onChange={handleChange} min="0" placeholder="0" className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 transition" />
                </div>
              ))}
            </div>

            {/* Kalorier */}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">Kalorier per portion</label>
              <input type="number" name="caloriesPerServing" value={form.caloriesPerServing} onChange={handleChange} min="0" placeholder="fx 450" className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 transition" />
            </div>
          </section>

          {/* ── Måltidstype ── */}
          <section className="bg-white rounded-2xl border border-stone-200 p-6">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-4">Måltidstype</h2>
            <div className="flex flex-wrap gap-2">
              {MEAL_TYPES.map((type) => {
                const active = form.mealType.includes(type);
                return (
                  <button key={type} type="button" onClick={() => toggleMealType(type)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${active ? "bg-stone-800 text-white border-stone-800" : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"}`}>
                    {type}
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Ingredienser ── */}
          <section className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Ingredienser</h2>
            <div className="space-y-2">
              {form.ingredients.map((ingredient, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <span className="text-stone-300 text-xs font-mono w-5 text-right shrink-0">{i + 1}</span>
                  <input type="text" value={ingredient} onChange={(e) => handleListChange("ingredients", i, e.target.value)} placeholder={`fx 200g pasta`} className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 transition" />
                  {form.ingredients.length > 1 && (
                    <button type="button" onClick={() => removeListItem("ingredients", i)} className="text-stone-300 hover:text-red-400 transition-colors p-1" aria-label="Fjern ingrediens">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addListItem("ingredients")} className="text-sm text-stone-500 hover:text-stone-800 flex items-center gap-1.5 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Tilføj ingrediens
            </button>
          </section>

          {/* ── Instruktioner ── */}
          <section className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Instruktioner</h2>
            <div className="space-y-3">
              {form.instructions.map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="mt-2.5 text-stone-300 text-xs font-mono w-5 text-right shrink-0">{i + 1}</span>
                  <textarea value={step} onChange={(e) => handleListChange("instructions", i, e.target.value)} placeholder={`Beskriv trin ${i + 1}…`} rows={2} className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 transition resize-none" />
                  {form.instructions.length > 1 && (
                    <button type="button" onClick={() => removeListItem("instructions", i)} className="mt-2.5 text-stone-300 hover:text-red-400 transition-colors p-1" aria-label="Fjern trin">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addListItem("instructions")} className="text-sm text-stone-500 hover:text-stone-800 flex items-center gap-1.5 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Tilføj trin
            </button>
          </section>

          {/* ── Submit ── */}
          <button type="submit" className="w-full py-3.5 rounded-xl bg-stone-800 text-white font-semibold text-sm hover:bg-stone-700 active:scale-[0.99] transition-all">
            Opret opskrift
          </button>
        </form>
      </div>
    </div>
  );
}
