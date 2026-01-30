import React, { useState, useEffect } from 'react';
import './App.css';

// Simple icon components
const PiggyBank = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <path d="M19 5c-1.5 0-2.8 1.1-3 2.5L15 9m4-4h2v4m-6-4v4m-4 0h4m-8 4h8m-8 4h8"/>
  </svg>
);

const TrendingUp = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const CreditCard = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
    <line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

const Sparkles = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/>
    <path d="M19 12l.75 2.25L22 15l-2.25.75L19 18l-.75-2.25L16 15l2.25-.75z"/>
    <path d="M5 5l.5 1.5L7 7l-1.5.5L5 9l-.5-1.5L3 7l1.5-.5z"/>
  </svg>
);

const Plus = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const Trash2 = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const Edit2 = ({ size = 24, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style} className={className}>
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
  </svg>
);

function App() {
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [debts, setDebts] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [webSales, setWebSales] = useState([]);
  const [salesGoal, setSalesGoal] = useState(15000);
  const [monthlySavingsGoal, setMonthlySavingsGoal] = useState(15000);
  const [monthlyDebtGoal, setMonthlyDebtGoal] = useState(1000);
  const [savingsTransactions, setSavingsTransactions] = useState([]);
  const [debtTransactions, setDebtTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('sales');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [showQuickActionModal, setShowQuickActionModal] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const loadData = () => {
      try {
        const saved = localStorage.getItem('financialGardenData');
        if (saved) {
          const data = JSON.parse(saved);
          if (data.savingsGoals) setSavingsGoals(data.savingsGoals);
          if (data.debts) setDebts(data.debts);
          if (data.milestones) setMilestones(data.milestones);
          if (data.webSales) setWebSales(data.webSales);
          if (data.salesGoal) setSalesGoal(data.salesGoal);
          if (data.monthlySavingsGoal) setMonthlySavingsGoal(data.monthlySavingsGoal);
          if (data.monthlyDebtGoal) setMonthlyDebtGoal(data.monthlyDebtGoal);
          if (data.savingsTransactions) setSavingsTransactions(data.savingsTransactions);
          if (data.debtTransactions) setDebtTransactions(data.debtTransactions);
        }
      } catch (error) {
        console.log('No saved data found');
      }
    };
    loadData();
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    const data = {
      savingsGoals,
      debts,
      milestones,
      webSales,
      salesGoal,
      monthlySavingsGoal,
      monthlyDebtGoal,
      savingsTransactions,
      debtTransactions
    };
    localStorage.setItem('financialGardenData', JSON.stringify(data));
  }, [savingsGoals, debts, milestones, webSales, salesGoal, monthlySavingsGoal, monthlyDebtGoal, savingsTransactions, debtTransactions]);

  const exportData = () => {
    const data = {
      savingsGoals,
      debts,
      milestones,
      webSales,
      salesGoal,
      monthlySavingsGoal,
      monthlyDebtGoal,
      savingsTransactions,
      debtTransactions,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `financial-garden-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (data.savingsGoals) setSavingsGoals(data.savingsGoals);
        if (data.debts) setDebts(data.debts);
        if (data.milestones) setMilestones(data.milestones);
        if (data.webSales) setWebSales(data.webSales);
        if (data.salesGoal) setSalesGoal(data.salesGoal);
        if (data.monthlySavingsGoal) setMonthlySavingsGoal(data.monthlySavingsGoal);
        if (data.monthlyDebtGoal) setMonthlyDebtGoal(data.monthlyDebtGoal);
        if (data.savingsTransactions) setSavingsTransactions(data.savingsTransactions);
        if (data.debtTransactions) setDebtTransactions(data.debtTransactions);
        
        alert('Data imported successfully! 🌱');
      } catch (error) {
        alert('Error importing data. Please make sure the file is valid.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="min-h-screen p-4 sm:p-6" style={{ backgroundColor: '#e8f5e9' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: '#2d5016' }}>
            🌱 My Financial Garden
          </h1>
          <p className="text-lg" style={{ color: '#4a7c59' }}>
            Watch your dreams grow, one seed at a time
          </p>
          
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={exportData}
              className="px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shadow-md"
              style={{ backgroundColor: '#86c49b', color: '#ffffff' }}
            >
              📥 Export Data
            </button>
            <label className="px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shadow-md cursor-pointer"
                   style={{ backgroundColor: '#9370db', color: '#ffffff' }}>
              📤 Import Data
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <p className="text-center text-lg font-bold" style={{ color: '#2d5016' }}>
          App is working! Your financial garden awaits! 🌱
        </p>
      </div>
    </div>
  );
}

export default App;
