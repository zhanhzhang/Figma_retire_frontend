import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Calendar, DollarSign, TrendingUp, Briefcase, CreditCard, Calculator } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

export function RetirementPlanner() {
  const [dateOfBirth, setDateOfBirth] = useState("1990-01-01");
  const [age, setAge] = useState(35);
  const [retirementAge, setRetirementAge] = useState(65);
  const [retirementDate, setRetirementDate] = useState("2054-12-31");
  
  const [currentIncome, setCurrentIncome] = useState(90000);
  const [annualExpenses, setAnnualExpenses] = useState(50000);
  const [expectedReturn, setExpectedReturn] = useState(0.05);
  const [inflationRate, setInflationRate] = useState(0.02);
  
  const [afterTaxContrib, setAfterTaxContrib] = useState(1000);
  const [taxDeferredContrib, setTaxDeferredContrib] = useState(2500);
  const [taxFreeContrib, setTaxFreeContrib] = useState(0);
  
  const [afterTaxSavings, setAfterTaxSavings] = useState(10000);
  const [taxDeferredSavings, setTaxDeferredSavings] = useState(500000);
  const [taxFreeSavings, setTaxFreeSavings] = useState(100000);
  
  const [pensionStartDate, setPensionStartDate] = useState("2035-01-01");
  const [pensionAmount, setPensionAmount] = useState(0);
  
  const [socialSecurityAge, setSocialSecurityAge] = useState(67);
  const [socialSecurityBenefit, setSocialSecurityBenefit] = useState(2772);
  const [worked30Plus, setWorked30Plus] = useState(true);
  
  const [debts, setDebts] = useState<Array<{name: string, balance: number, apr: number, payment: number}>>([]);
  
  const totalContributions = afterTaxContrib + taxDeferredContrib + taxFreeContrib;
  const totalSavings = afterTaxSavings + taxDeferredSavings + taxFreeSavings;
  const totalDebtBalance = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalDebtPayments = debts.reduce((sum, debt) => sum + debt.payment, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-blue-900 mb-2">RetireWise — Retirement Planner</h1>
          <p className="text-gray-600">Plan your financial future with confidence</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Identity & Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Identity & Timeline
              </CardTitle>
              <CardDescription>
                Change DOB or Age — the other updates automatically. Retirement Age/Date also stay in sync.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="retirementAge">Retirement Age</Label>
                  <Input
                    id="retirementAge"
                    type="number"
                    value={retirementAge}
                    onChange={(e) => setRetirementAge(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="retirementDate">Retirement Date</Label>
                  <Input
                    id="retirementDate"
                    type="date"
                    value={retirementDate}
                    onChange={(e) => setRetirementDate(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Core Assumptions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Core Assumptions
              </CardTitle>
              <CardDescription>
                Financial parameters for your retirement planning
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="income">Current Annual Income ($)</Label>
                  <Input
                    id="income"
                    type="number"
                    value={currentIncome}
                    onChange={(e) => setCurrentIncome(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expenses">Annual Expenses ($)</Label>
                  <Input
                    id="expenses"
                    type="number"
                    value={annualExpenses}
                    onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="return">Expected Return Rate (e.g., 0.05)</Label>
                  <Input
                    id="return"
                    type="number"
                    step="0.01"
                    value={expectedReturn}
                    onChange={(e) => setExpectedReturn(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inflation">Inflation Rate (e.g., 0.02)</Label>
                  <Input
                    id="inflation"
                    type="number"
                    step="0.01"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pre-Retirement Contributions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                Pre-Retirement Contributions
              </CardTitle>
              <CardDescription>Annual contributions before retirement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="afterTaxContrib">After-Tax / year</Label>
                  <Input
                    id="afterTaxContrib"
                    type="number"
                    value={afterTaxContrib}
                    onChange={(e) => setAfterTaxContrib(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxDeferredContrib">Tax-Deferred / year</Label>
                  <Input
                    id="taxDeferredContrib"
                    type="number"
                    value={taxDeferredContrib}
                    onChange={(e) => setTaxDeferredContrib(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxFreeContrib">Tax-Free / year</Label>
                  <Input
                    id="taxFreeContrib"
                    type="number"
                    value={taxFreeContrib}
                    onChange={(e) => setTaxFreeContrib(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-blue-900">
                  <span>Total: </span>
                  <span className="font-semibold">${totalContributions.toLocaleString()}</span>
                  <span className="text-blue-600"> / year</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Current Savings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-600" />
                Current Savings
              </CardTitle>
              <CardDescription>Your existing retirement accounts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="afterTaxSavings">After-Tax $</Label>
                  <Input
                    id="afterTaxSavings"
                    type="number"
                    value={afterTaxSavings}
                    onChange={(e) => setAfterTaxSavings(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxDeferredSavings">Tax-Deferred $</Label>
                  <Input
                    id="taxDeferredSavings"
                    type="number"
                    value={taxDeferredSavings}
                    onChange={(e) => setTaxDeferredSavings(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxFreeSavings">Tax-Free $</Label>
                  <Input
                    id="taxFreeSavings"
                    type="number"
                    value={taxFreeSavings}
                    onChange={(e) => setTaxFreeSavings(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <p className="text-sm text-purple-900">
                  <span>Total: </span>
                  <span className="font-semibold">${totalSavings.toLocaleString()}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Defined-Benefit Pension */}
          <Card>
            <CardHeader>
              <CardTitle>Defined-Benefit Pension</CardTitle>
              <CardDescription>Expected pension income details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pensionStart">Start Date</Label>
                  <Input
                    id="pensionStart"
                    type="date"
                    value={pensionStartDate}
                    onChange={(e) => setPensionStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pensionAmount">Amount / year</Label>
                  <Input
                    id="pensionAmount"
                    type="number"
                    value={pensionAmount}
                    onChange={(e) => setPensionAmount(Number(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Security */}
          <Card>
            <CardHeader>
              <CardTitle>Social Security</CardTitle>
              <CardDescription>
                SS benefit is auto-prefilled from income as a 30-year average. You can overwrite it.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ssAge">Starting Age</Label>
                  <Input
                    id="ssAge"
                    type="number"
                    value={socialSecurityAge}
                    onChange={(e) => setSocialSecurityAge(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ssBenefit">Benefit / month</Label>
                  <Input
                    id="ssBenefit"
                    type="number"
                    value={socialSecurityBenefit}
                    onChange={(e) => setSocialSecurityBenefit(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="worked30"
                  checked={worked30Plus}
                  onCheckedChange={(checked) => setWorked30Plus(checked as boolean)}
                />
                <Label htmlFor="worked30" className="cursor-pointer">
                  Worked 30+ Years?
                </Label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Debts Section */}
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-red-600" />
                Debts
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDebts([...debts, { name: "", balance: 0, apr: 0, payment: 0 }])}
              >
                + Add Debt
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {debts.length > 0 && (
              <div className="space-y-3">
                {/* Header Row */}
                <div className="grid grid-cols-[2fr_1.5fr_1fr_1.5fr_auto] gap-3 px-3">
                  <Label>Label</Label>
                  <Label>Balance ($)</Label>
                  <Label>APR %</Label>
                  <Label>Payment / year ($)</Label>
                  <div className="w-8"></div>
                </div>
                
                {/* Debt Rows */}
                {debts.map((debt, index) => (
                  <div key={index} className="grid grid-cols-[2fr_1.5fr_1fr_1.5fr_auto] gap-3 items-center">
                    <Input
                      placeholder="e.g., House, Car, School"
                      value={debt.name}
                      onChange={(e) => {
                        const newDebts = [...debts];
                        newDebts[index].name = e.target.value;
                        setDebts(newDebts);
                      }}
                    />
                    <Input
                      type="number"
                      placeholder="0"
                      value={debt.balance || ""}
                      onChange={(e) => {
                        const newDebts = [...debts];
                        newDebts[index].balance = Number(e.target.value);
                        setDebts(newDebts);
                      }}
                    />
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0"
                      value={debt.apr || ""}
                      onChange={(e) => {
                        const newDebts = [...debts];
                        newDebts[index].apr = Number(e.target.value);
                        setDebts(newDebts);
                      }}
                    />
                    <Input
                      type="number"
                      placeholder="0"
                      value={debt.payment || ""}
                      onChange={(e) => {
                        const newDebts = [...debts];
                        newDebts[index].payment = Number(e.target.value);
                        setDebts(newDebts);
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        const newDebts = debts.filter((_, i) => i !== index);
                        setDebts(newDebts);
                      }}
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            )}
            {debts.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-red-50 rounded-lg p-3">
                  <p className="text-sm text-red-900">
                    <span>Total Balance: </span>
                    <span className="font-semibold">${totalDebtBalance.toLocaleString()}</span>
                  </p>
                </div>
                <div className="bg-red-50 rounded-lg p-3">
                  <p className="text-sm text-red-900">
                    <span>Total Annual Payments: </span>
                    <span className="font-semibold">${totalDebtPayments.toLocaleString()}</span>
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Calculate Button */}
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="px-12">
            <Calculator className="w-5 h-5 mr-2" />
            Calculate Retirement Plan
          </Button>
        </div>
      </div>
    </div>
  );
}