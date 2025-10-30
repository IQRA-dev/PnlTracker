import { useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
import { motion } from "framer-motion";
import {
  Calculator,
  PieChart,
  TrendingUp,
  Gauge,
  BarChart3,
  PiggyBank,
  Wallet,
  Coins,
  ArrowUpRight,
  Edit3,
  Trash2,
  Check,
  X,
} from "lucide-react";

function fmtNum(n) {
  if (n === null || n === undefined || isNaN(n)) return "—";
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function shortNum(n) {
  const num = parseFloat(n);
  if (isNaN(num)) return "";
  if (num >= 1_000_000_000)
    return (num / 1_000_000_000).toFixed(2).replace(/\.0+$/, "") + "B";
  if (num >= 1_000_000)
    return (num / 1_000_000).toFixed(2).replace(/\.0+$/, "") + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(2).replace(/\.0+$/, "") + "K";
  return num.toString();
}

function formatGainFromEntry(entryValue, targetPrice) {
  const entryNum = parseFloat(entryValue);
  const priceNum = parseFloat(targetPrice);
  if (isNaN(entryNum) || entryNum <= 0 || isNaN(priceNum)) {
    return { percent: "—", multiple: "—" };
  }

  const pctGain = ((priceNum - entryNum) / entryNum) * 100;
  const percent =
    `${pctGain > 0 ? "+" : ""}${fmtNum(pctGain)}`.replace(/\u2212/, "-") + "%";
  const multiple = `${fmtNum(priceNum / entryNum)}X`;

  return { percent, multiple };
}

function StatCard({ icon: Icon, label, primary, secondary, tone = "default" }) {
  const tones = {
    default: {
      badge: "bg-emerald-100 text-emerald-700",
      primary: "text-slate-900",
      secondary: "text-slate-500",
    },
    value: {
      badge: "bg-emerald-100 text-emerald-700",
      primary: "text-emerald-700",
      secondary: "text-slate-500",
    },
    accent: {
      badge: "bg-emerald-500 text-white",
      primary: "text-emerald-600",
      secondary: "text-emerald-500/80",
    },
  };

  const palette = tones[tone] ?? tones.default;

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(20,184,166,0.65)]">
      <div
        className={`flex w-max items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${palette.badge}`}
      >
        <Icon className="h-4 w-4" strokeWidth={1.8} />
        {label}
      </div>
      <div className={`text-2xl font-semibold leading-tight ${palette.primary}`}>
        {primary}
      </div>
      {secondary && (
        <div
          className={`text-xs font-medium uppercase tracking-[0.2em] ${palette.secondary}`}
        >
          {secondary}
        </div>
      )}
    </div>
  );
}

function PerformanceSummaryCard({
  result,
  investment,
  wrapperClassName = "",
  cardClassName = "",
}) {
  if (!result) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`flex flex-col ${wrapperClassName}`}
    >
      <Card
        className={`rounded-3xl border border-emerald-100/70 bg-white/95 shadow-[0_45px_95px_-60px_rgba(16,185,129,0.55)] min-w-[360px] sm:min-w-[420px] w-full ${cardClassName}`}
      >
        <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-emerald-600">
              <TrendingUp className="h-4 w-4" strokeWidth={1.8} />
              Performance Summary
            </div>

            <div className="grid gap-4 grid-cols-1 xl:grid-cols-2">
              <StatCard
                icon={PieChart}
                label="Sold Portion"
                primary={`${fmtNum(result.soldPercent)}%`}
                secondary={`Remaining ${fmtNum(result.remainingPercent)}%`}
              />
              <StatCard
                icon={TrendingUp}
                label="Realized Profit"
                primary={`${fmtNum(result.realizedPct)}%`}
                secondary="Weighted by exited capital"
              />
              <StatCard
                icon={Gauge}
                label="Unrealized Profit"
                primary={
                  result.unrealizedPct === null
                    ? "—"
                    : `${fmtNum(result.unrealizedPct)}%`
                }
                secondary="Based on remaining position"
              />
              <StatCard
                icon={BarChart3}
                label="Total Profit"
                primary={`${fmtNum(result.totalPct)}%`}
                secondary="Realized + Unrealized"
              />
              <StatCard
                icon={Gauge}
                label="Weighted Avg Sell Cap"
                primary={fmtNum(result.weightedAvgSell)}
                secondary="Across executed sell steps"
              />
            </div>

            <div className="grid gap-4 grid-cols-1 xl:grid-cols-2">
              <StatCard
                icon={PiggyBank}
                label="Realized Value"
                primary={`$${fmtNum(result.realizedValue)}`}
                tone="value"
              />
              <StatCard
                icon={Wallet}
                label="Unrealized Value"
                primary={
                  result.unrealizedPct === null
                    ? "—"
                    : `$${fmtNum(result.unrealizedValue)}`
                }
                tone="value"
              />
              <StatCard
                icon={Coins}
                label="Total Portfolio Value"
                primary={`$${fmtNum(result.totalValue)}`}
                tone="value"
              />
              <StatCard
                icon={ArrowUpRight}
                label="Total Profit"
                primary={`$${fmtNum(result.profitDollars)}`}
                tone="accent"
              />
              <StatCard
                icon={TrendingUp}
                label="Total Multiplier"
                primary={`${fmtNum(
                  result.totalValue / parseFloat(investment)
                )}X`}
                secondary="Portfolio value vs investment"
                tone="accent"
              />
              <StatCard
                icon={Wallet}
                label="Initial Investment"
                primary={`$${fmtNum(investment)}`}
                secondary="Starting capital"
                tone="value"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function ProfitCalculator() {
  const [tab, setTab] = useState("manual");
  const [entry, setEntry] = useState("");
  const [finalPrice, setFinalPrice] = useState("");
  const [investment, setInvestment] = useState("");
  const [sells, setSells] = useState([{ price: "", percent: "" }]);
  const [autoCount, setAutoCount] = useState("");
  const [autoSells, setAutoSells] = useState([]);
  const [editingAuto, setEditingAuto] = useState(null);
  const [smartSells, setSmartSells] = useState([]);
  const [editingSmart, setEditingSmart] = useState(null);
  const [smartMode, setSmartMode] = useState("incremental"); // "incremental" or "fixed"
  const [result, setResult] = useState(null);

  const addSell = () => setSells([...sells, { price: "", percent: "" }]);

  const updateSell = (index, field, value) => {
    const updated = [...sells];
    updated[index][field] = value;
    setSells(updated);
  };

  const cleanSells = (arr) =>
    arr
      .map((s) => ({
        price: parseFloat(s.price),
        percent: parseFloat(s.percent),
      }))
      .filter((s) => !isNaN(s.price) && !isNaN(s.percent) && s.percent > 0);

  const calculate = (customSells = sells) => {
    const e = parseFloat(entry);
    const inv = parseFloat(investment);
    const f = finalPrice === "" ? NaN : parseFloat(finalPrice);

    if (isNaN(e) || e <= 0 || isNaN(inv) || inv <= 0) {
      setResult({ error: "Enter valid market cap and investment amount." });
      return;
    }

    const validSells = cleanSells(customSells);

    let remainingPortion = 100;
    let realizedPct = 0;
    let realizedValue = 0;

    for (const s of validSells) {
      const actualSellPercent = (remainingPortion * s.percent) / 100;
      remainingPortion -= actualSellPercent;
      const gainPctAtSell = ((s.price - e) / e) * 100;
      realizedPct += gainPctAtSell * (actualSellPercent / 100);

      const portion = inv * (actualSellPercent / 100);
      const sellValue = portion * (s.price / e);
      realizedValue += sellValue;
    }

    const totalSoldPercent = 100 - remainingPortion;

    let unrealizedPct = null;
    let unrealizedValue = 0;

    if (remainingPortion > 0) {
      if (!isNaN(f)) {
        const gainPctAtFinal = ((f - e) / e) * 100;
        unrealizedPct = gainPctAtFinal * (remainingPortion / 100);
        const remainingInvestment = inv * (remainingPortion / 100);
        unrealizedValue = remainingInvestment * (f / e);
      }
    } else {
      unrealizedPct = 0;
    }

    const totalPct = realizedPct + (unrealizedPct ?? 0);
    const totalValue = realizedValue + unrealizedValue;
    const profitDollars = totalValue - inv;

    // Calculate weighted average based on actual sell fractions (sequential partial sells)
    let weightedSum = 0;
    let totalActualFraction = 0;
    let tempRemaining = 100;

    for (const s of validSells) {
      const actualSellFraction = (tempRemaining * s.percent) / 100;
      weightedSum += s.price * actualSellFraction;
      totalActualFraction += actualSellFraction;
      tempRemaining -= actualSellFraction;
    }

    const weightedAvgSell =
      totalActualFraction > 0 ? weightedSum / totalActualFraction : NaN;

    setResult({
      soldPercent: totalSoldPercent,
      remainingPercent: remainingPortion,
      realizedPct,
      unrealizedPct,
      totalPct,
      weightedAvgSell: isNaN(weightedAvgSell) ? null : weightedAvgSell,
      realizedValue,
      unrealizedValue,
      totalValue,
      profitDollars,
    });
  };

  const generateRandomSells = () => {
    const e = parseFloat(entry);
    const f = parseFloat(finalPrice);
    const count = parseInt(autoCount);
    if (isNaN(e) || isNaN(f) || isNaN(count) || count <= 0) return;

    const step = (f - e) / (count - 1);
    let sells = [];
    for (let i = 0; i < count - 1; i++) {
      const price = e + step * i + Math.random() * step * 0.4; // small randomness
      sells.push({ price, percent: 25 });
    }
    sells.push({ price: f, percent: 100 });
    setAutoSells(sells);
    setEditingAuto(null);
  };

  const startEditAutoSell = (index) => {
    if (editingAuto?.index === index) {
      setEditingAuto(null);
      return;
    }
    const target = autoSells[index];
    if (!target) return;
    setEditingAuto({
      index,
      price: target.price?.toString() ?? "",
      percent: target.percent?.toString() ?? "",
    });
  };

  const updateEditingAuto = (field, value) => {
    setEditingAuto((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const cancelEditAutoSell = () => setEditingAuto(null);

  const applyAutoSellEdit = () => {
    if (!editingAuto) return;
    const price = parseFloat(editingAuto.price);
    const percent = parseFloat(editingAuto.percent);
    if (isNaN(price) || isNaN(percent) || price <= 0 || percent <= 0) return;
    setAutoSells((prev) =>
      prev.map((item, idx) =>
        idx === editingAuto.index ? { price, percent } : item
      )
    );
    setEditingAuto(null);
  };

  const removeAutoSell = (index) => {
    setAutoSells((prev) => prev.filter((_, idx) => idx !== index));
    if (editingAuto?.index === index) {
      setEditingAuto(null);
    } else if (editingAuto && editingAuto.index > index) {
      setEditingAuto({ ...editingAuto, index: editingAuto.index - 1 });
    }
  };

  const generateSmartSells = () => {
    const e = parseFloat(entry);
    const f = parseFloat(finalPrice);
    if (isNaN(e) || isNaN(f) || e <= 0 || f <= e) return;

    const totalGrowth = f / e;
    let numSells;

    // Adaptive number of sells based on growth
    if (totalGrowth <= 3) {
      numSells = Math.min(5, Math.max(3, Math.floor(totalGrowth * 2)));
    } else if (totalGrowth <= 10) {
      numSells = Math.min(8, Math.max(6, Math.floor(totalGrowth * 0.8)));
    } else {
      numSells = Math.min(12, Math.max(8, Math.floor(totalGrowth * 0.6)));
    }

    // Cap at 15 sells max
    numSells = Math.min(15, numSells);

    let sells = [];

    if (totalGrowth <= 3) {
      // Fixed profit targets for small moves
      const targets = [1.25, 1.5, 2.0, 2.5]; // +25%, +50%, +100%, +150%
      const percents = [25, 25, 25, 25]; // 25% each

      for (let i = 0; i < Math.min(targets.length, numSells - 1); i++) {
        const price = e * targets[i];
        if (price <= f) {
          sells.push({ price, percent: percents[i] });
        }
      }
    } else {
      // Smart spacing for larger moves
      const spacing = Math.pow(f / e, 1 / (numSells - 1));

      for (let i = 0; i < numSells - 1; i++) {
        const price = e * Math.pow(spacing, i + 1);
        if (price <= f) {
          let percent;

          if (smartMode === "fixed") {
            // Fixed Mode: every sell (except last) sells 25% of total
            percent = 25;
          } else {
            // Incremental Mode: progressive partial-profit model
            if (i < numSells * 0.3) {
              // Early sells: 10-15%
              percent = 10 + (i / (numSells * 0.3)) * 5;
            } else if (i < numSells * 0.7) {
              // Mid sells: 20-25%
              percent = 20 + ((i - numSells * 0.3) / (numSells * 0.4)) * 5;
            } else {
              // Late sells: 40-50%
              percent = 40 + ((i - numSells * 0.7) / (numSells * 0.3)) * 10;
            }
          }

          sells.push({ price, percent: Math.round(percent) });
        }
      }
    }

    // Always finish with 100% sell at final cap
    sells.push({ price: f, percent: 100 });

    setSmartSells(sells);
    setEditingSmart(null);
  };

  const startEditSmartSell = (index) => {
    if (editingSmart?.index === index) {
      setEditingSmart(null);
      return;
    }
    const target = smartSells[index];
    if (!target) return;
    setEditingSmart({
      index,
      price: target.price?.toString() ?? "",
      percent: target.percent?.toString() ?? "",
    });
  };

  const updateEditingSmart = (field, value) => {
    setEditingSmart((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const cancelEditSmartSell = () => setEditingSmart(null);

  const applySmartSellEdit = () => {
    if (!editingSmart) return;
    const price = parseFloat(editingSmart.price);
    const percent = parseFloat(editingSmart.percent);
    if (isNaN(price) || isNaN(percent) || price <= 0 || percent <= 0) return;
    setSmartSells((prev) =>
      prev.map((item, idx) =>
        idx === editingSmart.index ? { price, percent } : item
      )
    );
    setEditingSmart(null);
  };

  const removeSmartSell = (index) => {
    setSmartSells((prev) => prev.filter((_, idx) => idx !== index));
    if (editingSmart?.index === index) {
      setEditingSmart(null);
    } else if (editingSmart && editingSmart.index > index) {
      setEditingSmart({ ...editingSmart, index: editingSmart.index - 1 });
    }
  };

  const renderInputWithLabel = (label, value, onChange, placeholder) => (
    <label className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-[0_4px_18px_-12px_rgba(15,118,110,0.35)]">
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>{label}</span>
        {value && (
          <span className="font-medium text-emerald-600">
            {shortNum(value)}
          </span>
        )}
      </div>
      <Input
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-lg border-slate-200 bg-white text-base text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
      />
    </label>
  );

  const showSummaryCard = result && !result.error;

  return (
    <div className="min-h-screen bg-[#f6faf6] text-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`mx-auto flex w-full flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8 ${
          showSummaryCard ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <header className="flex flex-col gap-4 rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-[0_30px_80px_-45px_rgba(16,185,129,0.55)] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Calculator className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                Realized Profit Calculator
              </h1>
              <p className="text-sm text-slate-500">
                Model exits, track realized value, and monitor what&apos;s still
                on the table.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-inner">
              <Coins className="h-5 w-5" strokeWidth={1.8} />
            </div>
            Minimal focus • Clean numbers
          </div>
        </header>

        <div
          className={`flex flex-col gap-6 ${
            showSummaryCard ? "lg:flex-row lg:items-start lg:gap-10 xl:gap-12" : ""
          }`}
        >
          <Card
            className={`rounded-3xl border border-emerald-100/70 bg-white/95 shadow-[0_45px_95px_-60px_rgba(16,185,129,0.55)] ${
              showSummaryCard ? "lg:flex-[0_0_60%]" : ""
            }`}
          >
            <CardContent className="flex flex-col gap-8 p-6 sm:p-8">
              <Tabs defaultValue="manual" value={tab} onValueChange={setTab}>
                <TabsList className="grid w-full grid-cols-3 gap-1 rounded-2xl bg-emerald-50 p-1">
                  <TabsTrigger
                    value="manual"
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      tab === "manual"
                        ? "bg-white text-emerald-700 shadow-[0_12px_30px_-20px_rgba(16,185,129,0.8)]"
                        : "text-emerald-600/70 hover:text-emerald-700"
                    }`}
                  >
                    Manual
                  </TabsTrigger>
                  <TabsTrigger
                    value="auto"
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      tab === "auto"
                        ? "bg-white text-emerald-700 shadow-[0_12px_30px_-20px_rgba(16,185,129,0.8)]"
                        : "text-emerald-600/70 hover:text-emerald-700"
                    }`}
                  >
                    Auto Generate
                  </TabsTrigger>
                  <TabsTrigger
                    value="smart"
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      tab === "smart"
                        ? "bg-white text-emerald-700 shadow-[0_12px_30px_-20px_rgba(16,185,129,0.8)]"
                        : "text-emerald-600/70 hover:text-emerald-700"
                    }`}
                  >
                    Smart Mode
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="manual" className="mt-6">
                  <div className="flex flex-col gap-4">
                    {renderInputWithLabel(
                      "Entry Market Cap",
                      entry,
                      setEntry,
                      "e.g. 1,000,000"
                    )}
                    {renderInputWithLabel(
                      "Investment Amount ($)",
                      investment,
                      setInvestment,
                      "e.g. 2,500"
                    )}
                    {renderInputWithLabel(
                      "Current / Final Market Cap",
                      finalPrice,
                      setFinalPrice,
                      "optional"
                    )}

                    <div className="flex flex-col gap-3">
                      <div className="text-sm font-medium text-slate-500">
                        Sell Steps
                      </div>
                      {sells.map((sell, i) => (
                        <div
                          key={i}
                          className="grid gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-[0_12px_32px_-24px_rgba(15,118,110,0.45)] sm:grid-cols-[minmax(0,1fr)_auto]"
                        >
                          <label className="flex flex-col gap-2">
                            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              Sell Market Cap
                            </span>
                            <Input
                              type="number"
                              placeholder="Sell Market Cap"
                              value={sell.price}
                              onChange={(e) =>
                                updateSell(i, "price", e.target.value)
                              }
                              className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                            />
                          </label>
                          <label className="flex flex-col gap-2 sm:items-end">
                            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              % Sold (of remaining)
                            </span>
                            <Input
                              type="number"
                              placeholder="% Sold"
                              value={sell.percent}
                              onChange={(e) =>
                                updateSell(i, "percent", e.target.value)
                              }
                              className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 sm:w-36"
                            />
                          </label>
                        </div>
                      ))}
                      <Button
                        onClick={addSell}
                        className="h-11 w-full rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:w-auto"
                      >
                        + Add Sell Step
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={() => calculate()}
                    className="mt-6 h-12 w-full rounded-xl bg-emerald-600 text-base font-semibold text-white transition hover:bg-emerald-500"
                  >
                    Calculate
                  </Button>
                </TabsContent>

                <TabsContent value="auto" className="mt-6">
                  <div className="flex flex-col gap-4">
                    {renderInputWithLabel(
                      "Entry Market Cap",
                      entry,
                      setEntry,
                      "e.g. 1,000,000"
                    )}
                    {renderInputWithLabel(
                      "Investment Amount ($)",
                      investment,
                      setInvestment,
                      "e.g. 2,500"
                    )}
                    {renderInputWithLabel(
                      "Target Market Cap",
                      finalPrice,
                      setFinalPrice,
                      "where you expect to exit"
                    )}
                    <label className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-[0_4px_18px_-12px_rgba(15,118,110,0.35)]">
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>Number of Sell Points</span>
                        {autoCount && (
                          <span className="font-medium text-emerald-600">
                            {autoCount}
                          </span>
                        )}
                      </div>
                      <Input
                        type="number"
                        placeholder="e.g. 8"
                        value={autoCount}
                        onChange={(e) => setAutoCount(e.target.value)}
                        className="h-12 rounded-lg border-slate-200 bg-white text-base text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                      />
                    </label>

                    <Button
                      onClick={generateRandomSells}
                      className="h-11 w-full rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:w-auto"
                    >
                      Generate Random Sells
                    </Button>

                    {autoSells.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-[0_12px_32px_-24px_rgba(15,118,110,0.45)]">
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
                          <PieChart
                            className="h-4 w-4 text-emerald-500"
                            strokeWidth={1.8}
                          />
                          Generated Ladder
                        </div>
                        <div className="space-y-2 text-sm text-slate-600">
                          {autoSells.map((s, i) => (
                            <div
                              key={i}
                              className="group rounded-xl border border-emerald-100 bg-emerald-50/30 px-4 py-3 transition hover:border-emerald-200 hover:bg-emerald-50"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex flex-col gap-1">
                                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-500">
                                    Sell {i + 1}
                                  </span>
                                  <span className="text-base font-semibold text-slate-700">
                                    {shortNum(s.price)}
                                  </span>
                                  <span className="text-xs text-slate-500">
                                    {s.percent}% of remaining
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => startEditAutoSell(i)}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 bg-white text-emerald-600 opacity-0 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 group-hover:opacity-100"
                                    aria-label={`Edit sell ${i + 1}`}
                                  >
                                    <Edit3
                                      className="h-4 w-4"
                                      strokeWidth={1.8}
                                    />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeAutoSell(i)}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 bg-white text-emerald-500 opacity-0 shadow-sm transition hover:border-emerald-200 hover:text-emerald-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 group-hover:opacity-100"
                                    aria-label={`Remove sell ${i + 1}`}
                                  >
                                    <Trash2
                                      className="h-4 w-4"
                                      strokeWidth={1.8}
                                    />
                                  </button>
                                </div>
                              </div>

                              {editingAuto?.index === i && (
                                <div className="mt-4 space-y-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-[0_10px_30px_-20px_rgba(16,185,129,0.45)]">
                                  <div className="grid gap-3 sm:grid-cols-2">
                                    <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
                                      Sell Market Cap
                                      <Input
                                        type="number"
                                        value={editingAuto.price}
                                        onChange={(e) =>
                                          updateEditingAuto(
                                            "price",
                                            e.target.value
                                          )
                                        }
                                        className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                                        placeholder="e.g. 600000"
                                      />
                                    </label>
                                    <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
                                      % Sold (of remaining)
                                      <Input
                                        type="number"
                                        value={editingAuto.percent}
                                        onChange={(e) =>
                                          updateEditingAuto(
                                            "percent",
                                            e.target.value
                                          )
                                        }
                                        className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                                        placeholder="e.g. 10"
                                      />
                                    </label>
                                  </div>
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={cancelEditAutoSell}
                                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 hover:text-slate-600"
                                    >
                                      <X
                                        className="h-3.5 w-3.5"
                                        strokeWidth={1.8}
                                      />
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={applyAutoSellEdit}
                                      className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition hover:border-emerald-600 hover:bg-emerald-600"
                                    >
                                      <Check
                                        className="h-3.5 w-3.5"
                                        strokeWidth={1.8}
                                      />
                                      Save
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {autoSells.length > 0 && (
                      <Button
                        onClick={() => calculate(autoSells)}
                        className="h-12 w-full rounded-xl bg-emerald-600 text-base font-semibold text-white transition hover:bg-emerald-500"
                      >
                        Calculate Auto Plan
                      </Button>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="smart" className="mt-6">
                  <div className="flex flex-col gap-4">
                    {renderInputWithLabel(
                      "Entry Market Cap",
                      entry,
                      setEntry,
                      "e.g. 1,000,000"
                    )}
                    {renderInputWithLabel(
                      "Investment Amount ($)",
                      investment,
                      setInvestment,
                      "e.g. 2,500"
                    )}
                    {renderInputWithLabel(
                      "Target Market Cap",
                      finalPrice,
                      setFinalPrice,
                      "where you expect to exit"
                    )}

                    <div className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-[0_4px_18px_-12px_rgba(15,118,110,0.35)]">
                      <div className="mb-3 text-sm font-medium text-slate-500">
                        Trading Strategy
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSmartMode("incremental");
                            setSmartSells([]);
                            setEditingSmart(null);
                          }}
                          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                            smartMode === "incremental"
                              ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          Incremental Mode
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSmartMode("fixed");
                            setSmartSells([]);
                            setEditingSmart(null);
                          }}
                          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                            smartMode === "fixed"
                              ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          Fixed Mode
                        </button>
                      </div>
                      <div className="mt-2 text-xs text-slate-400">
                        {smartMode === "incremental"
                          ? "Progressive: 10-15% early, 20-25% mid, 40-50% late"
                          : "Consistent: 25% per sell (except final)"}
                      </div>
                    </div>

                    <Button
                      onClick={generateSmartSells}
                      className="h-11 w-full rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:w-auto"
                    >
                      Generate Smart Sells
                    </Button>

                    {smartSells.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-[0_12px_32px_-24px_rgba(15,118,110,0.45)]">
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
                          <PieChart
                            className="h-4 w-4 text-emerald-500"
                            strokeWidth={1.8}
                          />
                          Smart Trading Ladder
                        </div>
                        <div className="space-y-2 text-sm text-slate-600">
                          {smartSells.map((s, i) => {
                            const { percent, multiple } = formatGainFromEntry(
                              entry,
                              s.price
                            );

                            return (
                              <div
                                key={i}
                                className="group rounded-xl border border-emerald-100 bg-emerald-50/30 px-4 py-3 transition hover:border-emerald-200 hover:bg-emerald-50"
                              >
                                <div className="flex items-center justify-between gap-3">
                                  <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-500">
                                      Sell {i + 1}
                                    </span>
                                    <span className="text-base font-semibold text-slate-700">
                                      {shortNum(s.price)}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                      {s.percent}% of remaining
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/95 px-3 py-1 text-sm font-semibold text-emerald-600 shadow-[0_10px_30px_-24px_rgba(16,185,129,0.55)]">
                                      <span>{percent}</span>
                                      <span className="h-1 w-1 rounded-full bg-emerald-200"></span>
                                      <span>{multiple}</span>
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => startEditSmartSell(i)}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 bg-white text-emerald-600 opacity-0 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 group-hover:opacity-100"
                                        aria-label={`Edit sell ${i + 1}`}
                                      >
                                        <Edit3
                                          className="h-4 w-4"
                                          strokeWidth={1.8}
                                        />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => removeSmartSell(i)}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 bg-white text-emerald-500 opacity-0 shadow-sm transition hover:border-emerald-200 hover:text-emerald-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 group-hover:opacity-100"
                                        aria-label={`Remove sell ${i + 1}`}
                                      >
                                        <Trash2
                                          className="h-4 w-4"
                                          strokeWidth={1.8}
                                        />
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {editingSmart?.index === i && (
                                  <div className="mt-4 space-y-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-[0_10px_30px_-20px_rgba(16,185,129,0.45)]">
                                    <div className="grid gap-3 sm:grid-cols-2">
                                      <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
                                        Sell Market Cap
                                        <Input
                                          type="number"
                                          value={editingSmart.price}
                                          onChange={(e) =>
                                            updateEditingSmart(
                                              "price",
                                              e.target.value
                                            )
                                          }
                                          className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                                          placeholder="e.g. 600000"
                                        />
                                      </label>
                                      <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
                                        % Sold (of remaining)
                                        <Input
                                          type="number"
                                          value={editingSmart.percent}
                                          onChange={(e) =>
                                            updateEditingSmart(
                                              "percent",
                                              e.target.value
                                            )
                                          }
                                          className="h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                                          placeholder="e.g. 10"
                                        />
                                      </label>
                                    </div>
                                    <div className="flex items-center justify-end gap-2">
                                      <button
                                        type="button"
                                        onClick={cancelEditSmartSell}
                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 hover:text-slate-600"
                                      >
                                        <X
                                          className="h-3.5 w-3.5"
                                          strokeWidth={1.8}
                                        />
                                        Cancel
                                      </button>
                                      <button
                                        type="button"
                                        onClick={applySmartSellEdit}
                                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition hover:border-emerald-600 hover:bg-emerald-600"
                                      >
                                        <Check
                                          className="h-3.5 w-3.5"
                                          strokeWidth={1.8}
                                        />
                                        Save
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  {smartSells.length > 0 && (
                    <div className="flex w-full justify-start">
                      <Button
                        onClick={() => calculate(smartSells)}
                        className="h-12 w-full rounded-xl bg-emerald-600 text-base font-semibold text-white transition hover:bg-emerald-500 sm:w-auto"
                      >
                        Calculate Smart Plan
                      </Button>
                    </div>
                  )}
                  </div>
                </TabsContent>
              </Tabs>

              {result && result.error && tab !== "smart" && (
                <p className="rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm font-medium text-red-600">
                  {result.error}
                </p>
              )}

              {result && result.error && tab === "smart" && (
                <p className="rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm font-medium text-red-600">
                  {result.error}
                </p>
              )}
            </CardContent>
          </Card>

          {showSummaryCard && (
            <PerformanceSummaryCard
              result={result}
              investment={investment}
              wrapperClassName="lg:w-[420px] xl:w-[480px] 2xl:w-[520px]"
              cardClassName="h-full"
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
