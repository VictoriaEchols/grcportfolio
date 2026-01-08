import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

// ============ DATA ============

// NIST CSF Maturity Assessment Data
const nistCSFData = [
  { category: 'Identify', score: 3.2, target: 4.0, fullName: 'Asset Management, Risk Assessment, Governance' },
  { category: 'Protect', score: 2.8, target: 4.0, fullName: 'Access Control, Training, Data Security' },
  { category: 'Detect', score: 2.5, target: 3.5, fullName: 'Continuous Monitoring, Detection Processes' },
  { category: 'Respond', score: 3.0, target: 4.0, fullName: 'Response Planning, Communications, Mitigation' },
  { category: 'Recover', score: 2.3, target: 3.5, fullName: 'Recovery Planning, Improvements, Communications' },
];

// Vendor Risk Assessment Data
const vendorRiskData = [
  { 
    vendor: 'CloudStore Pro', 
    type: 'SaaS Provider',
    overall: 'Medium',
    soc2: 'Compliant',
    hipaa: 'Partial',
    gdpr: 'Compliant',
    score: 72,
    gaps: ['BAA not executed', 'Annual pen test overdue'],
    recommendation: 'Conditional approval with remediation plan'
  },
  { 
    vendor: 'DataSync Corp', 
    type: 'Data Processor',
    overall: 'Low',
    soc2: 'Compliant',
    hipaa: 'Compliant',
    gdpr: 'Compliant',
    score: 91,
    gaps: ['Minor documentation updates needed'],
    recommendation: 'Approved for sensitive data processing'
  },
  { 
    vendor: 'QuickPay Systems', 
    type: 'Payment Processor',
    overall: 'High',
    soc2: 'Partial',
    hipaa: 'N/A',
    gdpr: 'Non-Compliant',
    score: 45,
    gaps: ['No SOC 2 Type II', 'GDPR DPA missing', 'Encryption gaps'],
    recommendation: 'Do not onboard until critical gaps resolved'
  },
];

// CMDB Asset Data
const cmdbData = [
  { id: 'SRV-001', name: 'Production Web Server', type: 'Server', owner: 'IT Ops', criticality: 'High', controls: ['AC-2', 'AC-6', 'AU-2', 'SC-7'] },
  { id: 'SRV-002', name: 'Database Server (PII)', type: 'Server', owner: 'DBA Team', criticality: 'Critical', controls: ['AC-2', 'AC-6', 'AU-2', 'SC-28', 'MP-6'] },
  { id: 'APP-001', name: 'Customer Portal', type: 'Application', owner: 'Dev Team', criticality: 'High', controls: ['AC-2', 'IA-2', 'SC-8', 'SI-10'] },
  { id: 'NET-001', name: 'Firewall Cluster', type: 'Network', owner: 'Security', criticality: 'Critical', controls: ['AC-4', 'SC-7', 'SI-4', 'AU-2'] },
  { id: 'WKS-GRP', name: 'End User Workstations', type: 'Endpoint', owner: 'IT Support', criticality: 'Medium', controls: ['AC-2', 'AC-11', 'SC-28', 'SI-3'] },
];

// Incident Response Steps
const incidentResponseSteps = [
  { phase: 'Preparation', icon: '🛡️', activities: ['Establish IR team', 'Define communication channels', 'Maintain tools & playbooks', 'Conduct tabletop exercises'] },
  { phase: 'Detection', icon: '🔍', activities: ['Monitor SIEM alerts', 'Analyze anomalies', 'Validate indicators', 'Initial triage'] },
  { phase: 'Containment', icon: '🚧', activities: ['Isolate affected systems', 'Preserve evidence', 'Short-term containment', 'System backup'] },
  { phase: 'Eradication', icon: '🧹', activities: ['Remove malware/threats', 'Patch vulnerabilities', 'Reset credentials', 'Harden systems'] },
  { phase: 'Recovery', icon: '🔄', activities: ['Restore from clean backups', 'Validate system integrity', 'Monitor for recurrence', 'Return to production'] },
  { phase: 'Lessons Learned', icon: '📝', activities: ['Document timeline', 'Root cause analysis', 'Update playbooks', 'Report to stakeholders'] },
];

// ISO 27001 ISMS Components
const ismsComponents = [
  { name: 'Risk Register', description: 'Documented inventory of identified risks with likelihood, impact, and treatment plans', status: 'Complete', artifacts: ['Risk assessment methodology', 'Risk matrix', 'Treatment tracker'] },
  { name: 'Statement of Applicability', description: 'Mapping of ISO 27001 Annex A controls to organizational context', status: 'Complete', artifacts: ['114 controls assessed', 'Justifications documented', 'Control ownership assigned'] },
  { name: 'Internal Audit Checklist', description: 'Structured assessment tool for ISMS effectiveness evaluation', status: 'Complete', artifacts: ['Audit procedures', 'Evidence requirements', 'Finding templates'] },
  { name: 'Policies & Procedures', description: 'Core security policies aligned with ISO 27001 requirements', status: 'Complete', artifacts: ['Information Security Policy', 'Access Control Policy', 'Incident Response Procedure'] },
];

// ============ COMPONENTS ============

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-slate-900">
            VE
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Victoria N. Echols</h1>
          <p className="text-xl text-emerald-400 mb-2">Risk & Compliance Analyst</p>
          <p className="text-slate-400">GRC | Cybersecurity | NIST | ISO 27001</p>
        </div>

        {/* Contact Links */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <a href="https://www.linkedin.com/in/victoria-echols" target="_blank" rel="noopener noreferrer" 
             className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
          <a href="mailto:victoria.clay423@gmail.com" 
             className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
            📧 Email
          </a>
        </div>

        {/* Certifications */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30">ISO 27001 Lead Auditor</span>
          <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm border border-cyan-500/30">CompTIA Security+</span>
          <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm border border-purple-500/30">Public Trust Cleared</span>
        </div>

        {/* About */}
        <div className="bg-slate-800/50 rounded-2xl p-6 mb-12 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">About This Portfolio</h2>
          <p className="text-slate-300 leading-relaxed">
            This portfolio demonstrates my approach to governance, risk, and compliance through interactive examples 
            and sample deliverables. Each project showcases practical GRC skills including <strong>NIST CSF assessments</strong>, 
            <strong> ISO 27001 ISMS development</strong>, <strong>third-party risk management</strong>, and <strong>incident response planning</strong>. 
            All examples use simulated data to demonstrate methodology while maintaining confidentiality standards.
          </p>
        </div>

        {/* Project Cards */}
        <h2 className="text-2xl font-bold mb-6 text-center">Portfolio Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* NIST CSF */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-emerald-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/20 rounded-lg text-2xl">📊</div>
              <h3 className="text-xl font-semibold">NIST CSF Maturity Assessment</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Interactive maturity assessment across all five NIST Cybersecurity Framework functions with gap analysis and prioritized remediation roadmap.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">NIST CSF</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Gap Analysis</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Roadmap</span>
            </div>
            <button onClick={() => onNavigate('nist')} className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-medium transition-colors">
              View Assessment →
            </button>
          </div>

          {/* ISO 27001 */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/20 rounded-lg text-2xl">🔒</div>
              <h3 className="text-xl font-semibold">ISO 27001 ISMS</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Complete Information Security Management System documentation including risk register, Statement of Applicability, and internal audit checklist.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">ISO 27001</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Risk Register</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">SoA</span>
            </div>
            <button onClick={() => onNavigate('isms')} className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-medium transition-colors">
              View ISMS →
            </button>
          </div>

          {/* Vendor Risk */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-amber-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-500/20 rounded-lg text-2xl">🏢</div>
              <h3 className="text-xl font-semibold">Third-Party Risk Assessment</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Vendor risk scorecard mapping controls against SOC 2, HIPAA, and GDPR standards with compliance gap identification and recommendations.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">TPRM</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">SOC 2</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">HIPAA</span>
            </div>
            <button onClick={() => onNavigate('vendor')} className="w-full py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-medium transition-colors">
              View Assessment →
            </button>
          </div>

          {/* CMDB */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-purple-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/20 rounded-lg text-2xl">🗄️</div>
              <h3 className="text-xl font-semibold">CMDB & Asset Inventory</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Configuration Management Database documenting IT assets, control ownership, system dependencies, and criticality ratings.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">CMDB</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Asset Mgmt</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Controls</span>
            </div>
            <button onClick={() => onNavigate('cmdb')} className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors">
              View CMDB →
            </button>
          </div>

          {/* Incident Response - Full Width */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-red-500/50 transition-colors md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-500/20 rounded-lg text-2xl">🚨</div>
              <h3 className="text-xl font-semibold">Incident Response Plan</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Security awareness and incident response plan aligned with NIST SP 800-61, including response phases, communication protocols, and recovery procedures.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">NIST 800-61</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">IR Planning</span>
              <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">Playbooks</span>
            </div>
            <button onClick={() => onNavigate('ir')} className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors">
              View IR Plan →
            </button>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-12 bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Frameworks & Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['NIST 800-53', 'NIST CSF', 'ISO 27001', 'FedRAMP', 'HIPAA', 'PCI DSS', 'SOX', 'GDPR'].map((skill, idx) => (
              <div key={idx} className="px-3 py-2 bg-slate-700/50 rounded-lg text-sm text-center text-slate-300">
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-slate-500 text-sm">
          Built with React • © 2025 Victoria Echols
        </div>
      </div>
    </div>
  );
};

// NIST CSF Assessment Page
const NISTAssessment = ({ onBack }) => {
  const radarData = nistCSFData.map(d => ({ ...d, fullMark: 5 }));
  
  const getScoreColor = (score) => {
    if (score >= 3.5) return 'text-emerald-400';
    if (score >= 2.5) return 'text-amber-400';
    return 'text-red-400';
  };

  const getGapPriority = (current, target) => {
    const gap = target - current;
    if (gap >= 1.5) return { label: 'Critical', color: 'bg-red-500/20 text-red-400' };
    if (gap >= 1.0) return { label: 'High', color: 'bg-amber-500/20 text-amber-400' };
    if (gap >= 0.5) return { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-400' };
    return { label: 'Low', color: 'bg-emerald-500/20 text-emerald-400' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 flex items-center gap-1">
          ← Back to Portfolio
        </button>
        
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">NIST CSF Maturity Assessment</h1>
          <p className="text-slate-400">Cybersecurity Framework gap analysis for simulated SaaS environment</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {nistCSFData.map((item, idx) => (
            <div key={idx} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-xs text-slate-400 uppercase mb-1">{item.category}</p>
              <p className={`text-2xl font-bold ${getScoreColor(item.score)}`}>{item.score.toFixed(1)}</p>
              <p className="text-xs text-slate-500">Target: {item.target}</p>
            </div>
          ))}
        </div>

        {/* Radar Chart */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4">Maturity Radar</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#475569" />
                <PolarAngleAxis dataKey="category" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 5]} stroke="#475569" tick={{ fontSize: 10 }} />
                <Radar name="Current" dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.3} strokeWidth={2} />
                <Radar name="Target" dataKey="target" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span className="flex items-center gap-2"><span className="w-3 h-3 bg-emerald-500 rounded"></span> Current</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 bg-amber-500 rounded"></span> Target</span>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4">Gap Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={nistCSFData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" domain={[0, 5]} stroke="#94a3b8" />
                <YAxis type="category" dataKey="category" stroke="#94a3b8" width={80} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="score" name="Current" fill="#10b981" radius={[0, 4, 4, 0]} />
                <Bar dataKey="target" name="Target" fill="#475569" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Remediation Roadmap */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Prioritized Remediation Roadmap</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="text-left py-3 px-4">Function</th>
                  <th className="text-center py-3 px-4">Current</th>
                  <th className="text-center py-3 px-4">Target</th>
                  <th className="text-center py-3 px-4">Gap</th>
                  <th className="text-center py-3 px-4">Priority</th>
                  <th className="text-left py-3 px-4">Key Actions</th>
                </tr>
              </thead>
              <tbody>
                {nistCSFData.sort((a, b) => (b.target - b.score) - (a.target - a.score)).map((item, idx) => {
                  const gap = item.target - item.score;
                  const priority = getGapPriority(item.score, item.target);
                  return (
                    <tr key={idx} className="border-b border-slate-700/50">
                      <td className="py-3 px-4 font-medium">{item.category}</td>
                      <td className={`py-3 px-4 text-center ${getScoreColor(item.score)}`}>{item.score.toFixed(1)}</td>
                      <td className="py-3 px-4 text-center text-slate-400">{item.target.toFixed(1)}</td>
                      <td className="py-3 px-4 text-center text-red-400">{gap.toFixed(1)}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs ${priority.color}`}>{priority.label}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-300 text-xs">{item.fullName}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="mt-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
          <h4 className="text-emerald-400 font-semibold mb-2">Assessment Methodology</h4>
          <p className="text-slate-300 text-sm">
            Maturity levels scored on a 1-5 scale aligned with NIST CSF Implementation Tiers. Assessment conducted 
            through control documentation review, stakeholder interviews, and technical validation. Scores represent 
            organizational capability to perform and sustain cybersecurity practices.
          </p>
        </div>
      </div>
    </div>
  );
};

// ISO 27001 ISMS Page
const ISMSPage = ({ onBack }) => {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const riskRegisterSample = [
    { id: 'R-001', risk: 'Unauthorized access to PII', likelihood: 'Medium', impact: 'High', rating: 'High', treatment: 'Mitigate', control: 'AC-2, AC-6', status: 'In Progress' },
    { id: 'R-002', risk: 'Ransomware infection', likelihood: 'Medium', impact: 'Critical', rating: 'Critical', treatment: 'Mitigate', control: 'SI-3, CP-9', status: 'Implemented' },
    { id: 'R-003', risk: 'Third-party data breach', likelihood: 'Low', impact: 'High', rating: 'Medium', treatment: 'Transfer', control: 'SA-9, PS-7', status: 'Implemented' },
    { id: 'R-004', risk: 'Insider threat', likelihood: 'Low', impact: 'High', rating: 'Medium', treatment: 'Mitigate', control: 'PS-3, AU-2', status: 'In Progress' },
  ];

  const getRatingColor = (rating) => {
    if (rating === 'Critical') return 'bg-red-500/20 text-red-400';
    if (rating === 'High') return 'bg-amber-500/20 text-amber-400';
    if (rating === 'Medium') return 'bg-yellow-500/20 text-yellow-400';
    return 'bg-emerald-500/20 text-emerald-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 flex items-center gap-1">
          ← Back to Portfolio
        </button>
        
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">ISO 27001 ISMS</h1>
          <p className="text-slate-400">Information Security Management System documentation</p>
        </div>

        {/* ISMS Components */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {ismsComponents.map((comp, idx) => (
            <div 
              key={idx} 
              className={`bg-slate-800/50 rounded-xl p-4 border cursor-pointer transition-all ${
                selectedComponent === idx ? 'border-cyan-500' : 'border-slate-700 hover:border-slate-600'
              }`}
              onClick={() => setSelectedComponent(selectedComponent === idx ? null : idx)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{comp.name}</h3>
                <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded">{comp.status}</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">{comp.description}</p>
              <div className="flex flex-wrap gap-1">
                {comp.artifacts.map((artifact, aidx) => (
                  <span key={aidx} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">{artifact}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Risk Register Sample */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-4">Sample Risk Register</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="text-left py-3 px-4">ID</th>
                  <th className="text-left py-3 px-4">Risk Description</th>
                  <th className="text-center py-3 px-4">Likelihood</th>
                  <th className="text-center py-3 px-4">Impact</th>
                  <th className="text-center py-3 px-4">Rating</th>
                  <th className="text-center py-3 px-4">Treatment</th>
                  <th className="text-left py-3 px-4">Controls</th>
                  <th className="text-center py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {riskRegisterSample.map((risk, idx) => (
                  <tr key={idx} className="border-b border-slate-700/50">
                    <td className="py-3 px-4 font-mono text-xs">{risk.id}</td>
                    <td className="py-3 px-4">{risk.risk}</td>
                    <td className="py-3 px-4 text-center text-slate-300">{risk.likelihood}</td>
                    <td className="py-3 px-4 text-center text-slate-300">{risk.impact}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded text-xs ${getRatingColor(risk.rating)}`}>{risk.rating}</span>
                    </td>
                    <td className="py-3 px-4 text-center text-slate-300">{risk.treatment}</td>
                    <td className="py-3 px-4 font-mono text-xs text-cyan-400">{risk.control}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded text-xs ${risk.status === 'Implemented' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {risk.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SoA Summary */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Statement of Applicability Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-700/30 rounded-lg">
              <p className="text-3xl font-bold text-cyan-400">114</p>
              <p className="text-sm text-slate-400">Total Controls</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-lg">
              <p className="text-3xl font-bold text-emerald-400">98</p>
              <p className="text-sm text-slate-400">Applicable</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-lg">
              <p className="text-3xl font-bold text-amber-400">16</p>
              <p className="text-sm text-slate-400">Not Applicable</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-lg">
              <p className="text-3xl font-bold text-emerald-400">86%</p>
              <p className="text-sm text-slate-400">Implemented</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Vendor Risk Page
const VendorRiskPage = ({ onBack }) => {
  const [selectedVendor, setSelectedVendor] = useState(null);

  const getOverallColor = (level) => {
    if (level === 'High') return 'bg-red-500/20 text-red-400 border-red-500/30';
    if (level === 'Medium') return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  };

  const getComplianceIcon = (status) => {
    if (status === 'Compliant') return '✓';
    if (status === 'Partial') return '⚠';
    if (status === 'N/A') return '—';
    return '✗';
  };

  const getComplianceColor = (status) => {
    if (status === 'Compliant') return 'text-emerald-400';
    if (status === 'Partial') return 'text-amber-400';
    if (status === 'N/A') return 'text-slate-500';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 flex items-center gap-1">
          ← Back to Portfolio
        </button>
        
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Third-Party Risk Assessment</h1>
          <p className="text-slate-400">Vendor compliance scorecard and gap analysis</p>
        </div>

        {/* Vendor Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {vendorRiskData.map((vendor, idx) => (
            <div 
              key={idx}
              className={`bg-slate-800/50 rounded-xl p-4 border cursor-pointer transition-all ${
                selectedVendor === idx ? 'border-amber-500' : 'border-slate-700 hover:border-slate-600'
              }`}
              onClick={() => setSelectedVendor(selectedVendor === idx ? null : idx)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">{vendor.vendor}</h3>
                  <p className="text-slate-400 text-sm">{vendor.type}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs border ${getOverallColor(vendor.overall)}`}>
                  {vendor.overall} Risk
                </span>
              </div>
              
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-400 text-sm">Risk Score</span>
                <span className="text-2xl font-bold">{vendor.score}</span>
              </div>
              
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-3">
                <div 
                  className={`h-full rounded-full ${vendor.score >= 80 ? 'bg-emerald-500' : vendor.score >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${vendor.score}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div>
                  <p className={`text-lg ${getComplianceColor(vendor.soc2)}`}>{getComplianceIcon(vendor.soc2)}</p>
                  <p className="text-xs text-slate-500">SOC 2</p>
                </div>
                <div>
                  <p className={`text-lg ${getComplianceColor(vendor.hipaa)}`}>{getComplianceIcon(vendor.hipaa)}</p>
                  <p className="text-xs text-slate-500">HIPAA</p>
                </div>
                <div>
                  <p className={`text-lg ${getComplianceColor(vendor.gdpr)}`}>{getComplianceIcon(vendor.gdpr)}</p>
                  <p className="text-xs text-slate-500">GDPR</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Vendor Details */}
        {selectedVendor !== null && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
            <h3 className="text-lg font-semibold mb-4">{vendorRiskData[selectedVendor].vendor} — Detailed Assessment</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm text-slate-400 uppercase mb-2">Identified Gaps</h4>
                <ul className="space-y-2">
                  {vendorRiskData[selectedVendor].gaps.map((gap, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <span className="text-red-400">•</span>
                      {gap}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm text-slate-400 uppercase mb-2">Recommendation</h4>
                <p className={`p-3 rounded-lg text-sm ${
                  vendorRiskData[selectedVendor].overall === 'High' ? 'bg-red-500/10 text-red-300' :
                  vendorRiskData[selectedVendor].overall === 'Medium' ? 'bg-amber-500/10 text-amber-300' :
                  'bg-emerald-500/10 text-emerald-300'
                }`}>
                  {vendorRiskData[selectedVendor].recommendation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Assessment Criteria */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Assessment Framework</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-slate-700/30 rounded-lg">
              <h4 className="font-medium text-cyan-400 mb-2">SOC 2 Type II</h4>
              <p className="text-slate-400">Security, availability, processing integrity, confidentiality, and privacy controls</p>
            </div>
            <div className="p-3 bg-slate-700/30 rounded-lg">
              <h4 className="font-medium text-cyan-400 mb-2">HIPAA</h4>
              <p className="text-slate-400">PHI handling, BAA requirements, administrative/technical/physical safeguards</p>
            </div>
            <div className="p-3 bg-slate-700/30 rounded-lg">
              <h4 className="font-medium text-cyan-400 mb-2">GDPR</h4>
              <p className="text-slate-400">Data processing agreements, cross-border transfers, subject rights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// CMDB Page
const CMDBPage = ({ onBack }) => {
  const [selectedAsset, setSelectedAsset] = useState(null);

  const getCriticalityColor = (level) => {
    if (level === 'Critical') return 'bg-red-500/20 text-red-400';
    if (level === 'High') return 'bg-amber-500/20 text-amber-400';
    return 'bg-emerald-500/20 text-emerald-400';
  };

  const getTypeIcon = (type) => {
    if (type === 'Server') return '🖥️';
    if (type === 'Application') return '📱';
    if (type === 'Network') return '🌐';
    return '💻';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 flex items-center gap-1">
          ← Back to Portfolio
        </button>
        
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Configuration Management Database</h1>
          <p className="text-slate-400">IT asset inventory with control mapping</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
            <p className="text-3xl font-bold text-purple-400">{cmdbData.length}</p>
            <p className="text-sm text-slate-400">Total Assets</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
            <p className="text-3xl font-bold text-red-400">{cmdbData.filter(a => a.criticality === 'Critical').length}</p>
            <p className="text-sm text-slate-400">Critical Assets</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
            <p className="text-3xl font-bold text-cyan-400">{[...new Set(cmdbData.map(a => a.owner))].length}</p>
            <p className="text-sm text-slate-400">Owners</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
            <p className="text-3xl font-bold text-emerald-400">{[...new Set(cmdbData.flatMap(a => a.controls))].length}</p>
            <p className="text-sm text-slate-400">Mapped Controls</p>
          </div>
        </div>

        {/* Asset Table */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-4">Asset Inventory</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="text-left py-3 px-4">Asset ID</th>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-center py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Owner</th>
                  <th className="text-center py-3 px-4">Criticality</th>
                  <th className="text-left py-3 px-4">Mapped Controls</th>
                </tr>
              </thead>
              <tbody>
                {cmdbData.map((asset, idx) => (
                  <tr 
                    key={idx} 
                    className={`border-b border-slate-700/50 cursor-pointer transition-colors ${
                      selectedAsset === idx ? 'bg-purple-500/10' : 'hover:bg-slate-700/30'
                    }`}
                    onClick={() => setSelectedAsset(selectedAsset === idx ? null : idx)}
                  >
                    <td className="py-3 px-4 font-mono text-xs text-purple-400">{asset.id}</td>
                    <td className="py-3 px-4 font-medium">{asset.name}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-lg mr-1">{getTypeIcon(asset.type)}</span>
                      <span className="text-slate-400 text-xs">{asset.type}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{asset.owner}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded text-xs ${getCriticalityColor(asset.criticality)}`}>
                        {asset.criticality}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {asset.controls.slice(0, 3).map((ctrl, cidx) => (
                          <span key={cidx} className="px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded text-xs font-mono">{ctrl}</span>
                        ))}
                        {asset.controls.length > 3 && (
                          <span className="px-1.5 py-0.5 bg-slate-600 text-slate-300 rounded text-xs">+{asset.controls.length - 3}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dependency Diagram */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">System Dependencies</h3>
          <div className="flex flex-wrap items-center justify-center gap-4 py-6">
            <div className="text-center p-4 bg-slate-700/50 rounded-lg border-2 border-red-500/50">
              <p className="text-2xl mb-1">🌐</p>
              <p className="text-sm font-medium">Firewall</p>
              <p className="text-xs text-slate-400">NET-001</p>
            </div>
            <div className="text-slate-500">→</div>
            <div className="text-center p-4 bg-slate-700/50 rounded-lg border-2 border-amber-500/50">
              <p className="text-2xl mb-1">🖥️</p>
              <p className="text-sm font-medium">Web Server</p>
              <p className="text-xs text-slate-400">SRV-001</p>
            </div>
            <div className="text-slate-500">→</div>
            <div className="text-center p-4 bg-slate-700/50 rounded-lg border-2 border-amber-500/50">
              <p className="text-2xl mb-1">📱</p>
              <p className="text-sm font-medium">Customer Portal</p>
              <p className="text-xs text-slate-400">APP-001</p>
            </div>
            <div className="text-slate-500">→</div>
            <div className="text-center p-4 bg-slate-700/50 rounded-lg border-2 border-red-500/50">
              <p className="text-2xl mb-1">🖥️</p>
              <p className="text-sm font-medium">Database (PII)</p>
              <p className="text-xs text-slate-400">SRV-002</p>
            </div>
          </div>
          <p className="text-center text-slate-500 text-sm">Critical path: Internet → Firewall → Web → App → Database</p>
        </div>
      </div>
    </div>
  );
};

// Incident Response Page
const IncidentResponsePage = ({ onBack }) => {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 flex items-center gap-1">
          ← Back to Portfolio
        </button>
        
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Incident Response Plan</h1>
          <p className="text-slate-400">NIST SP 800-61 aligned security incident handling</p>
        </div>

        {/* Phase Timeline */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-4">Response Phases</h3>
          <div className="flex flex-wrap justify-between gap-2 mb-6">
            {incidentResponseSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhase(idx)}
                className={`flex-1 min-w-[100px] p-3 rounded-lg text-center transition-all ${
                  activePhase === idx 
                    ? 'bg-red-500/20 border-2 border-red-500' 
                    : 'bg-slate-700/50 border-2 border-transparent hover:border-slate-600'
                }`}
              >
                <p className="text-2xl mb-1">{step.icon}</p>
                <p className="text-sm font-medium">{step.phase}</p>
              </button>
            ))}
          </div>

          {/* Phase Details */}
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">{incidentResponseSteps[activePhase].icon}</span>
              {incidentResponseSteps[activePhase].phase}
            </h4>
            <ul className="grid md:grid-cols-2 gap-2">
              {incidentResponseSteps[activePhase].activities.map((activity, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                  {activity}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Flowchart */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-4">Incident Escalation Flow</h3>
          <div className="flex flex-col items-center gap-2 py-4">
            <div className="px-4 py-2 bg-amber-500/20 border border-amber-500/50 rounded-lg text-center">
              <p className="text-sm font-medium">🔔 Alert Triggered</p>
            </div>
            <div className="text-slate-500">↓</div>
            <div className="px-4 py-2 bg-slate-700 rounded-lg text-center">
              <p className="text-sm">SOC Analyst Triage</p>
              <p className="text-xs text-slate-400">15 min SLA</p>
            </div>
            <div className="text-slate-500">↓</div>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 rounded-lg text-center">
                <p className="text-sm">False Positive</p>
                <p className="text-xs text-slate-400">Close & Document</p>
              </div>
              <div className="px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg text-center">
                <p className="text-sm">Confirmed Incident</p>
                <p className="text-xs text-slate-400">Escalate</p>
              </div>
            </div>
            <div className="text-slate-500">↓</div>
            <div className="px-4 py-2 bg-slate-700 rounded-lg text-center">
              <p className="text-sm">IR Team Activated</p>
              <p className="text-xs text-slate-400">Containment begins</p>
            </div>
            <div className="text-slate-500">↓</div>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-lg text-center">
                <p className="text-sm">Sev 1-2: Exec Notify</p>
                <p className="text-xs text-slate-400">Within 1 hour</p>
              </div>
              <div className="px-4 py-2 bg-slate-600 rounded-lg text-center">
                <p className="text-sm">Sev 3-4: Standard</p>
                <p className="text-xs text-slate-400">Next business day</p>
              </div>
            </div>
          </div>
        </div>

        {/* Playbooks */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Incident Playbooks</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-700/30 rounded-lg border-l-4 border-red-500">
              <h4 className="font-medium mb-2">🎣 Phishing Response</h4>
              <p className="text-sm text-slate-400">User reports, mailbox quarantine, credential reset, awareness follow-up</p>
            </div>
            <div className="p-4 bg-slate-700/30 rounded-lg border-l-4 border-amber-500">
              <h4 className="font-medium mb-2">🔐 Ransomware</h4>
              <p className="text-sm text-slate-400">Network isolation, backup validation, forensic imaging, recovery</p>
            </div>
            <div className="p-4 bg-slate-700/30 rounded-lg border-l-4 border-purple-500">
              <h4 className="font-medium mb-2">📤 Data Breach</h4>
              <p className="text-sm text-slate-400">Scope assessment, legal notification, customer comms, regulatory filing</p>
            </div>
          </div>
        </div>

        {/* NIST Reference */}
        <div className="mt-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <h4 className="text-red-400 font-semibold mb-2">Framework Reference</h4>
          <p className="text-slate-300 text-sm">
            This incident response plan is aligned with <strong>NIST SP 800-61 Rev. 2</strong> (Computer Security 
            Incident Handling Guide) and integrates with NIST CSF Respond and Recover functions. Tabletop exercises 
            are conducted quarterly to validate response procedures.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============ MAIN APP ============
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const pages = {
    home: <LandingPage onNavigate={setCurrentPage} />,
    nist: <NISTAssessment onBack={() => setCurrentPage('home')} />,
    isms: <ISMSPage onBack={() => setCurrentPage('home')} />,
    vendor: <VendorRiskPage onBack={() => setCurrentPage('home')} />,
    cmdb: <CMDBPage onBack={() => setCurrentPage('home')} />,
    ir: <IncidentResponsePage onBack={() => setCurrentPage('home')} />,
  };

  return pages[currentPage] || pages.home;
}
