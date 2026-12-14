'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export type CalculatorType =
  | 'software-cost-calculator'
  | 'erp-cost-calculator'
  | 'ai-cost-calculator';

export function CostCalculator({ calculatorId }: { calculatorId: CalculatorType }) {
  // Software calc state
  const [softwareScope, setSoftwareScope] = useState(2);
  const [softwarePlatform, setSoftwarePlatform] = useState(1);
  const [softwareIntegrations, setSoftwareIntegrations] = useState(2);

  // ERP calc state
  const [erpStaff, setErpStaff] = useState(100);
  const [erpModules, setErpModules] = useState(2);

  // AI calc state
  const [aiAgents, setAiAgents] = useState(2);
  const [aiFineTune, setAiFineTune] = useState(0);

  let budgetMin = 0;
  let budgetMax = 0;
  let timelineMin = 0;
  let timelineMax = 0;

  if (calculatorId === 'software-cost-calculator') {
    budgetMin =
      8000 +
      (softwareScope - 1) * 15000 +
      (softwarePlatform - 1) * 12000 +
      (softwareIntegrations - 1) * 10000;
    budgetMax = budgetMin + 8000;
    timelineMin =
      4 +
      (softwareScope - 1) * 6 +
      (softwarePlatform - 1) * 4 +
      (softwareIntegrations - 1) * 4;
    timelineMax = timelineMin + 4;
  } else if (calculatorId === 'erp-cost-calculator') {
    budgetMin = 12000 + erpStaff * 15 + erpModules * 9000;
    budgetMax = budgetMin + 10000;
    timelineMin = 8 + erpModules * 3;
    timelineMax = timelineMin + 4;
  } else {
    budgetMin = 10000 + aiAgents * 7000 + aiFineTune * 18000;
    budgetMax = budgetMin + 12000;
    timelineMin = 6 + aiAgents * 2 + aiFineTune * 6;
    timelineMax = timelineMin + 3;
  }

  const scopeLabels = ['MVP Sandbox', 'Core SaaS Suite', 'Enterprise Cluster'];
  const platformLabels = ['Web App Portal', 'Mobile Client', 'Unified Cross-Platform'];
  const integrationLabels = ['Isolated DB Only', '3 to 5 APIs Hub', '10+ Microservices Cloud'];
  const erpModuleLabels = [
    'Inventory Block Only',
    'Shift Biometrics & Staffing',
    'Full Ledger Balancing',
    'Multi-Warehouse Supply',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Controls */}
      <div className="lg:col-span-7 surface-card p-6 sm:p-8 space-y-8">
        {calculatorId === 'software-cost-calculator' && (
          <>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  1. Project Scope &amp; Complexity
                </label>
                <span className="bpx-chip-tag font-mono text-xs">{scopeLabels[softwareScope - 1]}</span>
              </div>
              <input
                type="range"
                min={1}
                max={3}
                value={softwareScope}
                onChange={(e) => setSoftwareScope(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  2. Target Platform
                </label>
                <span className="bpx-chip-tag font-mono text-xs">{platformLabels[softwarePlatform - 1]}</span>
              </div>
              <input
                type="range"
                min={1}
                max={3}
                value={softwarePlatform}
                onChange={(e) => setSoftwarePlatform(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  3. API &amp; Cloud Integrations
                </label>
                <span className="bpx-chip-tag font-mono text-xs">
                  {integrationLabels[softwareIntegrations - 1]}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={3}
                value={softwareIntegrations}
                onChange={(e) => setSoftwareIntegrations(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
          </>
        )}

        {calculatorId === 'erp-cost-calculator' && (
          <>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  1. Organization Staff Size
                </label>
                <span className="bpx-chip-tag font-mono text-xs">{erpStaff} Active Team Members</span>
              </div>
              <input
                type="range"
                min={20}
                max={1000}
                step={20}
                value={erpStaff}
                onChange={(e) => setErpStaff(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  2. Core ERP Modules
                </label>
                <span className="bpx-chip-tag font-mono text-xs">{erpModuleLabels[erpModules - 1]}</span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                value={erpModules}
                onChange={(e) => setErpModules(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
          </>
        )}

        {calculatorId === 'ai-cost-calculator' && (
          <>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  1. Number of Autonomous AI Agents
                </label>
                <span className="bpx-chip-tag font-mono text-xs">
                  {aiAgents} Dynamic Agent{aiAgents > 1 ? 's' : ''}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={aiAgents}
                onChange={(e) => setAiAgents(Number(e.target.value))}
                className="w-full accent-[#00a8ff] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <label className="font-display font-bold text-[#0f2d59] dark:text-white">
                  2. Model Training Strategy
                </label>
                <span className="bpx-chip-tag font-mono text-xs">
                  {aiFineTune === 1 ? 'Custom LLM Fine-Tuning Required' : 'Base RAG Index Only'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAiFineTune(0)}
                  className={`bpx-filter-tab py-3 text-center ${aiFineTune === 0 ? 'is-active' : ''}`}
                >
                  {aiFineTune === 0 ? '[X] ' : '[ ] '}Base RAG Index Only
                </button>
                <button
                  type="button"
                  onClick={() => setAiFineTune(1)}
                  className={`bpx-filter-tab py-3 text-center ${aiFineTune === 1 ? 'is-active' : ''}`}
                >
                  {aiFineTune === 1 ? '[X] ' : '[ ] '}Custom LLM Fine-Tuning
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Results Card */}
      <div className="lg:col-span-5 rounded-[25px] bg-gradient-to-br from-[#023098] via-[#0940bd] to-[#6b48dc] text-white p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#ff847f]/25 blur-3xl pointer-events-none" />
        <span className="inline-block px-3 py-1 rounded-[6px] bg-white/15 font-poppins text-[11px] font-semibold uppercase tracking-wider text-white mb-5">
          Instant Architecture Estimate
        </span>
        <div className="space-y-6 relative z-10">
          <div>
            <p className="font-poppins text-xs uppercase tracking-wider text-white/80 mb-1.5">
              Estimated Investment Range
            </p>
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-white">
              ${budgetMin.toLocaleString()} - ${budgetMax.toLocaleString()}
            </p>
          </div>
          <div className="border-t border-white/15 pt-5">
            <p className="font-poppins text-xs uppercase tracking-wider text-white/80 mb-1.5">
              Estimated Delivery Timeline
            </p>
            <p className="font-sans text-2xl font-bold text-[#ff847f]">
              {timelineMin} - {timelineMax} Weeks
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#023098] hover:bg-[#f7f4ff] font-poppins font-semibold w-full py-3.5 px-6 text-sm transition-colors shadow-md"
            >
              Lock In Detailed Technical Proposal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
