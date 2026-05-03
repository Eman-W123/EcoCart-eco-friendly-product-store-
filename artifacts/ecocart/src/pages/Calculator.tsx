import { useState } from "react";

// Carbon Footprint Calculator — client-side JavaScript logic only, no backend

// Emission factors in kg CO₂ per item (demonstration values for educational purposes)
const productOptions = [
  { value: "plastic_bottle",    label: "Plastic Bottle",           factor: 0.08  },
  { value: "plastic_bag",       label: "Plastic Shopping Bag",     factor: 0.03  },
  { value: "paper_notebook",    label: "Paper Notebook",           factor: 1.20  },
  { value: "disposable_cup",    label: "Disposable Coffee Cup",    factor: 0.10  },
  { value: "food_container",    label: "Plastic Food Container",   factor: 0.15  },
];

// Eco-friendly alternatives (for educational suggestion)
const alternativeOptions = [
  { value: "stainless_bottle",  label: "Reusable Stainless Steel Bottle" },
  { value: "cotton_bag",        label: "Organic Cotton Shopping Bag"     },
  { value: "recycled_notebook", label: "Recycled Paper Notebook"         },
  { value: "reusable_cup",      label: "Reusable Coffee Cup"             },
  { value: "compostable",       label: "Compostable Food Container"      },
  { value: "not_sure",          label: "Not sure yet"                    },
];

// Usage period multipliers
const periodMultipliers: Record<string, number> = {
  weekly:  1,
  monthly: 4,
  yearly:  52,
};

const periodLabels: Record<string, string> = {
  weekly:  "per week",
  monthly: "per month",
  yearly:  "per year",
};

// Calculate CO₂ rating label for feedback
function getRating(co2: number): { label: string; color: string; message: string } {
  if (co2 < 1)   return { label: "Low",    color: "hsl(148 55% 36%)", message: "Great! Your carbon footprint from this product use is relatively low." };
  if (co2 < 5)   return { label: "Medium", color: "hsl(40 80% 45%)",  message: "Moderate impact. Consider switching to an eco-friendly alternative to reduce this." };
  if (co2 < 20)  return { label: "High",   color: "hsl(20 90% 45%)",  message: "This is a significant impact. An eco-friendly alternative could make a big difference." };
  return            { label: "Very High", color: "hsl(0 72% 45%)",   message: "Very high impact! Switching to a sustainable alternative would greatly reduce your footprint." };
}

export default function Calculator() {
  const [productType, setProductType]   = useState("");
  const [quantity, setQuantity]         = useState("");
  const [period, setPeriod]             = useState("weekly");
  const [alternative, setAlternative]   = useState("");
  const [result, setResult]             = useState<number | null>(null);
  const [errors, setErrors]             = useState<Record<string, string>>({});
  const [calculated, setCalculated]     = useState(false);

  // Validate inputs and run calculation
  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!productType) newErrors.productType = "Please select a product type.";
    if (!quantity || Number(quantity) <= 0) newErrors.quantity = "Please enter a quantity greater than zero.";
    if (!period) newErrors.period = "Please select a usage period.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Find the emission factor for the selected product
    const product = productOptions.find(p => p.value === productType);
    if (!product) return;

    const multiplier = periodMultipliers[period] ?? 1;
    const co2 = Number(quantity) * product.factor * multiplier;

    setResult(Math.round(co2 * 100) / 100);
    setCalculated(true);
  }

  // Reset the form
  function handleReset() {
    setProductType("");
    setQuantity("");
    setPeriod("weekly");
    setAlternative("");
    setResult(null);
    setCalculated(false);
    setErrors({});
  }

  const rating = result !== null ? getRating(result) : null;
  const selectedProduct = productOptions.find(p => p.value === productType);

  return (
    <main style={{ paddingBottom: "4rem" }}>
      {/* Page header */}
      <div className="hero-gradient" style={{ padding: "3.5rem 1.25rem 3rem", textAlign: "center", color: "white" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
          Carbon Footprint Calculator
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", maxWidth: 520, margin: "0 auto" }}>
          Estimate the environmental impact of your everyday product choices and discover greener alternatives.
        </p>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 1.25rem" }}>
        {/* Ethical notice */}
        <div className="info-box" style={{ marginBottom: "2rem" }}>
          <strong>Educational Tool:</strong> This calculator provides estimated results for awareness purposes only.
          Actual carbon footprint values may vary depending on manufacturing, transportation, usage, and disposal methods.
          Results are not scientifically certified.
        </div>

        {/* Calculator form */}
        <div className="eco-card" style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.3rem", color: "hsl(148 40% 12%)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span aria-hidden="true">🌍</span> Calculate Your Footprint
          </h2>

          <form onSubmit={handleCalculate} noValidate aria-label="Carbon footprint calculator form">

            {/* Product type */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label htmlFor="productType" className="eco-label">
                Product Type <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
              </label>
              <select
                id="productType"
                className={`eco-input${errors.productType ? " error" : ""}`}
                value={productType}
                onChange={e => setProductType(e.target.value)}
                aria-required="true"
                aria-describedby={errors.productType ? "productType-error" : "productType-help"}
              >
                <option value="">— Select a product —</option>
                {productOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.factor} kg CO₂/item)
                  </option>
                ))}
              </select>
              {errors.productType
                ? <p id="productType-error" className="form-error" role="alert">{errors.productType}</p>
                : <p id="productType-help" style={{ fontSize: "0.8rem", color: "hsl(148 20% 50%)", marginTop: "0.3rem" }}>
                    Emission factors are demonstration values for educational purposes.
                  </p>
              }
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label htmlFor="quantity" className="eco-label">
                Quantity Used <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
              </label>
              <input
                id="quantity"
                type="number"
                className={`eco-input${errors.quantity ? " error" : ""}`}
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
                min="1"
                placeholder="e.g. 5"
                aria-required="true"
                aria-describedby={errors.quantity ? "quantity-error" : undefined}
              />
              {errors.quantity && (
                <p id="quantity-error" className="form-error" role="alert">{errors.quantity}</p>
              )}
            </div>

            {/* Usage period */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label htmlFor="period" className="eco-label">
                Usage Period <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
              </label>
              <select
                id="period"
                className={`eco-input${errors.period ? " error" : ""}`}
                value={period}
                onChange={e => setPeriod(e.target.value)}
                aria-required="true"
              >
                <option value="weekly">Per week</option>
                <option value="monthly">Per month</option>
                <option value="yearly">Per year</option>
              </select>
              {errors.period && (
                <p className="form-error" role="alert">{errors.period}</p>
              )}
            </div>

            {/* Eco alternative */}
            <div style={{ marginBottom: "1.75rem" }}>
              <label htmlFor="alternative" className="eco-label">
                Eco-Friendly Alternative You Could Use <span style={{ color: "hsl(148 20% 55%)", fontWeight: 400 }}>(optional)</span>
              </label>
              <select
                id="alternative"
                className="eco-input"
                value={alternative}
                onChange={e => setAlternative(e.target.value)}
              >
                <option value="">— Select an alternative —</option>
                {alternativeOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button type="submit" className="btn-eco" style={{ flex: 1, minWidth: 140, textAlign: "center" }}>
                Calculate
              </button>
              {calculated && (
                <button type="button" className="btn-eco-outline" onClick={handleReset} style={{ flex: 1, minWidth: 140, textAlign: "center" }}>
                  Reset
                </button>
              )}
            </div>
          </form>

          {/* Results */}
          {result !== null && rating && (
            <div
              className="calc-result"
              role="region"
              aria-label="Calculation result"
              aria-live="polite"
            >
              <div style={{ fontSize: "0.9rem", opacity: 0.85, marginBottom: "0.5rem" }}>
                {selectedProduct?.label} · {quantity} items · {periodLabels[period]}
              </div>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "0.25rem" }}>
                {result} <span style={{ fontSize: "1.2rem", fontWeight: 600 }}>kg CO₂</span>
              </div>
              <div style={{ display: "inline-block", background: "rgba(255,255,255,0.18)", borderRadius: 9999, padding: "0.25rem 1rem", fontSize: "0.85rem", fontWeight: 700, marginBottom: "1rem", border: `2px solid rgba(255,255,255,0.3)` }}>
                Impact Level: {rating.label}
              </div>
              <p style={{ fontSize: "0.92rem", opacity: 0.95, lineHeight: 1.7 }}>
                {rating.message}
              </p>
              {alternative && (
                <p style={{ marginTop: "0.75rem", fontSize: "0.88rem", background: "rgba(255,255,255,0.15)", borderRadius: "0.5rem", padding: "0.65rem 1rem", lineHeight: 1.65 }}>
                  ♻ By choosing a <strong>{alternativeOptions.find(a => a.value === alternative)?.label}</strong>, you may significantly reduce waste and support more sustainable consumption.
                </p>
              )}
              {!alternative && (
                <p style={{ marginTop: "0.75rem", fontSize: "0.88rem", opacity: 0.85, lineHeight: 1.65 }}>
                  By choosing an eco-friendly alternative, you may reduce waste and support more sustainable consumption.
                </p>
              )}
            </div>
          )}
        </div>

        {/* How it works */}
        <div className="eco-card" style={{ marginTop: "2rem" }}>
          <h2 style={{ fontSize: "1.1rem", color: "hsl(148 40% 12%)", marginBottom: "1rem" }}>
            How the Calculator Works
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
            {[
              { step: "1", title: "Select product", desc: "Choose the single-use or conventional product you currently use." },
              { step: "2", title: "Enter quantity", desc: "How many of that item do you use in the selected period?" },
              { step: "3", title: "Choose period", desc: "Select weekly, monthly, or yearly to scale your estimate." },
              { step: "4", title: "See your impact", desc: "Get an estimated CO₂ footprint and tips on greener alternatives." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "hsl(148 55% 36%)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.9rem", flexShrink: 0 }}>
                  {item.step}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "hsl(148 40% 12%)", marginBottom: "0.2rem" }}>{item.title}</div>
                  <div style={{ fontSize: "0.83rem", color: "hsl(148 20% 40%)", lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="info-box" style={{ marginTop: "1.5rem" }}>
          <strong>Disclaimer:</strong> This calculator provides an estimated result for educational purposes only.
          Actual carbon footprint values may vary depending on manufacturing, transportation, usage, and disposal methods.
          The emission factors used here are illustrative — they are not intended as scientifically certified data.
        </div>
      </div>
    </main>
  );
}
