import React, { useState, useMemo } from 'react';
import {
  Building2,
  Users,
  ShieldAlert,
  UserCheck,
  Briefcase,
  Scale,
  FileCheck2,
  UserCog,
  Landmark,
  BarChart3,
  ClipboardCheck,
  Calculator,
  GraduationCap,
  Cpu,
  MapPin,
  Eye,
  Store,
  HeartHandshake,
  Network,
  ListTree,
  Search,
  Info,
  X,
  ArrowDown,
  GitBranch,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';

/**
 * Mahuli Laghubitta Bittiya Sanstha Limited - Organizational Structure (Organogram)
 * Interactive React + Tailwind CSS implementation matching the exact governance,
 * board committee, executive, staggered departmental, and grassroots field hierarchy.
 */
export default function OrganizationalStructure() {
  // View mode: 'diagram' (Visual Organogram) or 'list' (Structured Tier Breakdown)
  const [viewMode, setViewMode] = useState('diagram');
  // Toggle to emphasize the independent Audit Committee -> Internal Audit Department oversight line
  const [highlightAuditOversight, setHighlightAuditOversight] = useState(true);
  // Selected node for the interactive detail inspector panel
  const [selectedNodeId, setSelectedNodeId] = useState('ceo');
  // Search filter for Hierarchy & List View
  const [searchQuery, setSearchQuery] = useState('');
  // Tier filter for List View
  const [activeTierFilter, setActiveTierFilter] = useState('all');

  // Complete Organizational Node Registry matching the exact Organogram
  const orgNodes = useMemo(
    () => ({
      'general-assembly': {
        id: 'general-assembly',
        tier: 'Governance Tier',
        tierBadge: 'Apex Body',
        title: 'General Assembly',
        shortTitle: 'General Assembly',
        reportsTo: 'Shareholders & Regulatory Framework (NRB)',
        directReports: ['Executive Board'],
        category: 'governance',
        icon: Users,
        summary:
          'The supreme governing body of Mahuli Laghubitta Bittiya Sanstha Limited, comprising all shareholders and setting the overarching institutional mandate.',
        responsibilities: [
          'Approves annual financial statements, audit reports, and dividend distributions.',
          'Elects members to the Executive Board and appoints external auditors.',
          'Approves major capital changes, mergers, and amendments to the Memorandum & Articles of Association.'
        ]
      },
      'executive-board': {
        id: 'executive-board',
        tier: 'Governance Tier',
        tierBadge: 'Board of Directors',
        title: 'Executive Board',
        shortTitle: 'Executive Board',
        reportsTo: 'General Assembly',
        directReports: [
          'Risk Management Committee',
          'Employee Service and Benefit Committee',
          'Chief Executive Officer (CEO)',
          'Anti Money Laundering Committee',
          'Audit Committee'
        ],
        category: 'governance',
        icon: Building2,
        summary:
          'Provides strategic leadership, policy formulation, and fiduciary oversight on behalf of the General Assembly.',
        responsibilities: [
          'Formulates long-term strategic plans, annual budgets, and institutional policies.',
          'Oversees executive management performance through the Chief Executive Officer.',
          'Ensures regulatory compliance with Nepal Rastra Bank (NRB) directives for Class "D" institutions.'
        ]
      },
      'risk-committee': {
        id: 'risk-committee',
        tier: 'Board Committees & Executive Head',
        tierBadge: 'Board Committee',
        title: 'Risk Management Committee',
        shortTitle: 'Risk Management Committee',
        reportsTo: 'Executive Board',
        directReports: ['Advisory oversight to Executive Management'],
        category: 'committee',
        icon: ShieldAlert,
        summary:
          'Board-level committee dedicated to identifying, assessing, and mitigating credit, operational, liquidity, and market risks.',
        responsibilities: [
          'Reviews institutional risk appetite, portfolio quality metrics, and stress-testing outcomes.',
          'Recommends risk mitigation frameworks and credit policy safeguards to the Board.',
          'Monitors emerging sector and geographic concentration risks.'
        ]
      },
      'employee-committee': {
        id: 'employee-committee',
        tier: 'Board Committees & Executive Head',
        tierBadge: 'Board Committee',
        title: 'Employee Service and Benefit Committee',
        shortTitle: 'Employee Service and Benefit Committee',
        reportsTo: 'Executive Board',
        directReports: ['HR Policy & Compensation Oversight'],
        category: 'committee',
        icon: UserCheck,
        summary:
          'Oversees human resource policies, employee welfare, compensation structures, and career progression frameworks.',
        responsibilities: [
          'Reviews staff service bylaws, remuneration packages, and incentive mechanisms.',
          'Ensures fair recruitment, capacity building, and employee grievance redressal standards.',
          'Aligns human capital strategy with long-term institutional sustainability.'
        ]
      },
      ceo: {
        id: 'ceo',
        tier: 'Board Committees & Executive Head',
        tierBadge: 'Executive Head',
        title: 'Chief Executive Officer (CEO)',
        shortTitle: 'Chief Executive Officer (CEO)',
        reportsTo: 'Executive Board',
        directReports: ['Deputy Chief Executive Officer (DCEO)'],
        category: 'executive',
        icon: Briefcase,
        summary:
          'The executive head responsible for day-to-day leadership, execution of Board strategies, and overall operational and financial performance.',
        responsibilities: [
          'Translates Board vision and strategic priorities into actionable operational plans.',
          'Leads senior management, represents the institution to regulators and partners, and safeguards institutional integrity.',
          'Supervises the Deputy Chief Executive Officer and all core operational functions.'
        ]
      },
      'aml-committee': {
        id: 'aml-committee',
        tier: 'Board Committees & Executive Head',
        tierBadge: 'Board Committee',
        title: 'Anti Money Laundering Committee',
        shortTitle: 'Anti Money Laundering Committee',
        reportsTo: 'Executive Board',
        directReports: ['AML/CFT Compliance Oversight'],
        category: 'committee',
        icon: Scale,
        summary:
          'Ensures institutional compliance with Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) laws and directives.',
        responsibilities: [
          'Monitors KYC/CDD implementation across branches and digital channels.',
          'Reviews suspicious transaction reporting frameworks and regulatory AML audits.',
          'Promotes staff awareness and compliance culture regarding financial crime prevention.'
        ]
      },
      'audit-committee': {
        id: 'audit-committee',
        tier: 'Board Committees & Executive Head',
        tierBadge: 'Board Oversight Committee',
        title: 'Audit Committee',
        shortTitle: 'Audit Committee',
        reportsTo: 'Executive Board',
        directReports: ['Internal Audit Department (Direct Functional Oversight)'],
        category: 'committee',
        icon: FileCheck2,
        isAuditLinked: true,
        summary:
          'Independent Board committee overseeing financial reporting integrity, internal control systems, and internal/external audit functions.',
        responsibilities: [
          'Exercises direct functional oversight over the Internal Audit Department Chief.',
          'Reviews internal audit findings, compliance status, and management remediation timelines.',
          'Ensures transparency, internal control effectiveness, and sound corporate governance.'
        ]
      },
      dceo: {
        id: 'dceo',
        tier: 'Senior Executive Tier',
        tierBadge: 'Senior Executive',
        title: 'Deputy Chief Executive Officer (DCEO)',
        shortTitle: 'Deputy Chief Executive Officer (DCEO)',
        reportsTo: 'Chief Executive Officer (CEO)',
        directReports: [
          'Department Chief: General Admin & HR Department',
          'Department Chief: Credit, Recovery & Risk Department',
          'Department Chief: Monitoring, Supervision & Planning, Research Department',
          'Department Chief: Internal Audit Department (Administrative)',
          'Department Chief: Accounts Management Department',
          'Department Chief: Training & Social Development',
          'Department Chief: MIS Department'
        ],
        category: 'executive',
        icon: UserCog,
        summary:
          'Coordinates cross-departmental operations, supervises all seven department chiefs, and bridges executive strategy with field execution.',
        responsibilities: [
          'Directly coordinates and supervises the seven functional Department Chiefs.',
          'Aligns credit operations, monitoring, finance, HR, MIS, and social development with annual targets.',
          'Acts on behalf of the CEO as delegated and drives operational efficiency across provinces.'
        ]
      },
      'dept-admin-hr': {
        id: 'dept-admin-hr',
        tier: 'Departmental Leadership (Row 1)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: General Admin & HR Department',
        shortTitle: 'General Admin & HR Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row1',
        icon: Landmark,
        summary:
          'Manages human resource lifecycle, administrative logistics, procurement, and workplace infrastructure across the institution.',
        responsibilities: [
          'Leads talent acquisition, staff deployment, performance appraisal, and HR administration.',
          'Manages office facilities, fixed assets, procurement, and general administrative support.',
          'Ensures smooth logistical support for Central, Province, Monitoring, and Branch offices.'
        ]
      },
      'dept-credit-risk': {
        id: 'dept-credit-risk',
        tier: 'Departmental Leadership (Row 1)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: Credit, Recovery & Risk Department',
        shortTitle: 'Credit, Recovery & Risk Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row1',
        icon: BarChart3,
        summary:
          'Oversees microfinance loan portfolio expansion, credit appraisal standards, delinquency recovery, and operational credit risk.',
        responsibilities: [
          'Designs and monitors micro-enterprise, agriculture, and group lending products.',
          'Tracks portfolio-at-risk (PAR), coordinates loan recovery initiatives, and enforces credit discipline.',
          'Implements operational risk controls across field lending operations.'
        ]
      },
      'dept-monitoring-planning': {
        id: 'dept-monitoring-planning',
        tier: 'Departmental Leadership (Row 1)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: Monitoring, Supervision & Planning, Research Department',
        shortTitle: 'Monitoring, Supervision & Planning, Research Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row1',
        icon: ClipboardCheck,
        summary:
          'Drives institutional planning, market research, branch supervision, and ongoing operational monitoring.',
        responsibilities: [
          'Conducts periodic supervision of Province, Monitoring, and Branch/Sub-Branch offices.',
          'Prepares annual business plans, expansion feasibility studies, and member impact research.',
          'Tracks key performance indicators (KPIs) and institutional growth targets.'
        ]
      },
      'dept-internal-audit': {
        id: 'dept-internal-audit',
        tier: 'Departmental Leadership (Row 1)',
        tierBadge: 'Department Chief • Independent Oversight',
        title: 'Department Chief: Internal Audit Department',
        shortTitle: 'Internal Audit Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Audit Committee (Direct Functional) & DCEO (Administrative)',
        directReports: ['Independent Branch & Departmental Audits'],
        category: 'department-row1',
        icon: FileCheck2,
        isAuditLinked: true,
        summary:
          'Provides independent, objective assurance on internal controls, compliance, and risk management with direct reporting to the Board Audit Committee.',
        responsibilities: [
          'Conducts independent audits of Head Office departments, Province offices, and Branch/Sub-Branches.',
          'Reports audit observations directly to the Board Audit Committee to preserve independence.',
          'Verifies compliance with NRB regulations, internal policies, and financial safeguards.'
        ]
      },
      'dept-accounts': {
        id: 'dept-accounts',
        tier: 'Departmental Leadership (Row 2)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: Accounts Management Department',
        shortTitle: 'Accounts Management Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row2',
        icon: Calculator,
        summary:
          'Manages financial accounting, treasury and liquidity management, taxation, and regulatory financial reporting.',
        responsibilities: [
          'Maintains accurate general ledger accounting, financial statements, and NFRS compliance.',
          'Manages fund mobilization, bank reconciliations, liquidity forecasting, and budgeting.',
          'Submits timely financial and prudential returns to Nepal Rastra Bank and tax authorities.'
        ]
      },
      'dept-training-social': {
        id: 'dept-training-social',
        tier: 'Departmental Leadership (Row 2)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: Training & Social Development',
        shortTitle: 'Training & Social Development',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row2',
        icon: GraduationCap,
        summary:
          'Leads staff capacity building, member financial literacy programs, entrepreneurship training, and social performance initiatives.',
        responsibilities: [
          'Organizes technical and leadership training for central and field-level staff.',
          'Delivers financial literacy, enterprise development, and social empowerment programs for members.',
          'Advances Mahuli Laghubitta’s social impact and client protection commitments.'
        ]
      },
      'dept-mis': {
        id: 'dept-mis',
        tier: 'Departmental Leadership (Row 2)',
        tierBadge: 'Department Chief',
        title: 'Department Chief: MIS Department',
        shortTitle: 'MIS Department',
        roleLabel: 'Department Chief',
        reportsTo: 'Deputy Chief Executive Officer (DCEO)',
        directReports: ['Province & Field Operational Network'],
        category: 'department-row2',
        icon: Cpu,
        summary:
          'Manages Core Banking System (CBS), IT infrastructure, cybersecurity, digital financial services, and management data analytics.',
        responsibilities: [
          'Ensures high availability, security, and integrity of Core Microfinance Banking Software.',
          'Supports digital transformation initiatives, mobile banking, and automated reporting.',
          'Provides real-time MIS dashboards and technical support across all offices.'
        ]
      },
      'province-offices': {
        id: 'province-offices',
        tier: 'Field Operations & Grassroots Hierarchy',
        tierBadge: 'Regional Coordination • Level 1',
        title: 'Province Offices',
        shortTitle: 'Province Offices',
        reportsTo: 'Head Office Departmental Leadership (via DCEO)',
        directReports: ['Monitoring Offices'],
        category: 'field',
        icon: MapPin,
        summary:
          'Regional administrative and operational hubs coordinating provincial strategy, compliance, and resource allocation.',
        responsibilities: [
          'Oversees all Monitoring Offices and Branch/Sub-Branch networks within the province.',
          'Coordinates regional business targets, HR deployment, and local stakeholder relations.',
          'Ensures uniform execution of Head Office directives across provincial territories.'
        ]
      },
      'monitoring-offices': {
        id: 'monitoring-offices',
        tier: 'Field Operations & Grassroots Hierarchy',
        tierBadge: 'Cluster Supervision • Level 2',
        title: 'Monitoring Offices',
        shortTitle: 'Monitoring Offices',
        reportsTo: 'Province Offices',
        directReports: ['Branch/Sub-Branch Offices'],
        category: 'field',
        icon: Eye,
        summary:
          'Cluster-level supervisory units conducting close operational oversight, portfolio verification, and coaching for branches.',
        responsibilities: [
          'Performs regular on-site monitoring of Branch/Sub-Branch operations and center meetings.',
          'Verifies loan utilization, group discipline, and early warning signs of portfolio stress.',
          'Provides hands-on operational guidance to Branch Managers and field staff.'
        ]
      },
      'branch-offices': {
        id: 'branch-offices',
        tier: 'Field Operations & Grassroots Hierarchy',
        tierBadge: 'Service Delivery Unit • Level 3',
        title: 'Branch/Sub-Branch Offices',
        shortTitle: 'Branch/Sub-Branch Offices',
        reportsTo: 'Monitoring Offices',
        directReports: ['Center / Group / Member'],
        category: 'field',
        icon: Store,
        summary:
          'Frontline service delivery outlets executing savings mobilization, credit disbursement, repayments, and member support.',
        responsibilities: [
          'Forms and nurtures grassroots Centers and Groups in rural and semi-urban communities.',
          'Processes member savings, micro-loans, insurance facilitation, and remittance services.',
          'Maintains accurate daily books and conducts regular center-level financial literacy.'
        ]
      },
      'center-group-member': {
        id: 'center-group-member',
        tier: 'Field Operations & Grassroots Hierarchy',
        tierBadge: 'Grassroots Foundation • Level 4',
        title: 'Center / Group / Member',
        shortTitle: 'Center / Group / Member',
        reportsTo: 'Branch/Sub-Branch Offices',
        directReports: ['Community Economic Empowerment'],
        category: 'field',
        icon: HeartHandshake,
        summary:
          'The core grassroots foundation of Mahuli Laghubitta—empowering individual members organized into solidarity groups and community centers.',
        responsibilities: [
          'Participates in regular center meetings, peer support, and disciplined savings habits.',
          'Utilizes responsible microfinance credit for income-generating enterprises and household resilience.',
          'Drives inclusive, sustainable economic prosperity at the community level.'
        ]
      }
    }),
    []
  );

  // Ordered groups for rendering the Organogram accurately
  const committeeAndCeoRow = [
    orgNodes['risk-committee'],
    orgNodes['employee-committee'],
    orgNodes['ceo'],
    orgNodes['aml-committee'],
    orgNodes['audit-committee']
  ];

  const deptRow1 = [
    orgNodes['dept-admin-hr'],
    orgNodes['dept-credit-risk'],
    orgNodes['dept-monitoring-planning'],
    orgNodes['dept-internal-audit']
  ];

  const deptRow2 = [
    orgNodes['dept-accounts'],
    orgNodes['dept-training-social'],
    orgNodes['dept-mis']
  ];

  const fieldChain = [
    orgNodes['province-offices'],
    orgNodes['monitoring-offices'],
    orgNodes['branch-offices'],
    orgNodes['center-group-member']
  ];

  const selectedNode = orgNodes[selectedNodeId] || orgNodes['ceo'];
  const SelectedIcon = selectedNode.icon;

  // Check if a node is part of the Audit Oversight relationship
  const isAuditHighlighted = (nodeId) =>
    highlightAuditOversight &&
    (nodeId === 'audit-committee' || nodeId === 'dept-internal-audit');

  // Structured tiers for List View
  const structuredTiers = [
    {
      id: 'governance',
      title: '1. Governance & Board Committees',
      subtitle: 'Supreme shareholder authority, Board of Directors, and specialized Board oversight committees',
      nodes: [
        orgNodes['general-assembly'],
        orgNodes['executive-board'],
        orgNodes['risk-committee'],
        orgNodes['employee-committee'],
        orgNodes['aml-committee'],
        orgNodes['audit-committee']
      ]
    },
    {
      id: 'executive',
      title: '2. Executive Leadership',
      subtitle: 'Institutional executive head and senior operational leadership',
      nodes: [orgNodes['ceo'], orgNodes['dceo']]
    },
    {
      id: 'departments',
      title: '3. Departmental Leadership (7 Department Chiefs)',
      subtitle: 'Functional heads overseeing operations, risk, finance, audit, HR, social development, and MIS',
      nodes: [...deptRow1, ...deptRow2]
    },
    {
      id: 'field',
      title: '4. Field Operations & Grassroots Network',
      subtitle: 'Cascading regional supervision down to branches and community members',
      nodes: fieldChain
    }
  ];

  // Filtered tiers for List View
  const filteredTiers = structuredTiers
    .filter((t) => activeTierFilter === 'all' || t.id === activeTierFilter)
    .map((tier) => ({
      ...tier,
      nodes: tier.nodes.filter(
        (n) =>
          n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.tierBadge.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter((tier) => tier.nodes.length > 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      {/* Top Institutional Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-teal-700 via-cyan-600 to-teal-500" />

      {/* Header Section */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200/90">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-cyan-50/90 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-50/80 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-4 shadow-2xs">
                <Network className="w-3.5 h-3.5 text-teal-600" />
                <span>Mahuli Laghubitta Bittiya Sanstha Limited • Organizational Structure</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                Organizational Structure
                <span className="block sm:inline sm:ml-3 bg-gradient-to-r from-teal-700 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                  (Organogram)
                </span>
              </h1>

              <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Transparent governance, clear executive accountability, and a structured
                field hierarchy connecting our General Assembly and Executive Board to
                grassroots centers, groups, and members.
              </p>
            </div>

            {/* Interactive Controls Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {/* Audit Oversight Line Toggle */}
              <button
                type="button"
                onClick={() => setHighlightAuditOversight((prev) => !prev)}
                aria-pressed={highlightAuditOversight}
                className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  highlightAuditOversight
                    ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
                title="Highlight the independent reporting line between the Audit Committee and Internal Audit Department"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    highlightAuditOversight ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'
                  }`}
                />
                <span>Audit Oversight Line</span>
              </button>

              {/* View Mode Switcher */}
              <div
                role="group"
                aria-label="Organogram View Mode"
                className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('diagram')}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'diagram'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Visual Organogram</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ListTree className="w-3.5 h-3.5" />
                  <span>Hierarchy &amp; List View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Legend Strip */}
          <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Hierarchy Legend:</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-teal-700 inline-block" />
              Governance &amp; Executive Head
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-cyan-50 border border-cyan-400 inline-block" />
              Board Committees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-white border border-teal-400 inline-block" />
              Department Chiefs (7)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-5 border-t-2 border-dashed border-amber-500 inline-block" />
              Direct Audit Committee Oversight
            </span>
            <span className="ml-auto hidden md:inline-flex items-center gap-1 text-teal-700 font-medium">
              <Info className="w-3.5 h-3.5" />
              Click any node to inspect mandate &amp; reporting lines
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area: Organogram / List + Interactive Inspector Drawer/Sidebar */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Primary Canvas Column (8 cols on XL) */}
          <div className="xl:col-span-8">
            {viewMode === 'diagram' ? (
              /* ============================================================
                 VIEW 1: VISUAL ORGANOGRAM (Interactive Tree Diagram)
                 ============================================================ */
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-8 overflow-x-auto">
                {/* Inner min-width container ensures crisp connector alignment on narrow viewports with smooth horizontal scroll */}
                <div className="min-w-[760px] flex flex-col items-center select-none py-2">
                  {/* Chart Title Banner */}
                  <div className="mb-6 text-center">
                    <span className="inline-block px-4 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold tracking-widest uppercase">
                      ORGANOGRAM
                    </span>
                  </div>

                  {/* TIER 1A: GENERAL ASSEMBLY */}
                  <OrganogramNodeCard
                    node={orgNodes['general-assembly']}
                    isSelected={selectedNodeId === 'general-assembly'}
                    onSelect={() => setSelectedNodeId('general-assembly')}
                    variant="apex"
                  />

                  {/* Vertical Connector: General Assembly -> Executive Board */}
                  <div className="w-0.5 h-7 bg-slate-400 relative">
                    <ArrowDown className="w-3.5 h-3.5 text-slate-500 absolute -bottom-1.5 -left-[6px]" />
                  </div>

                  {/* TIER 1B: EXECUTIVE BOARD */}
                  <OrganogramNodeCard
                    node={orgNodes['executive-board']}
                    isSelected={selectedNodeId === 'executive-board'}
                    onSelect={() => setSelectedNodeId('executive-board')}
                    variant="board"
                  />

                  {/* Vertical Stem down from Executive Board to Horizontal Branch Bus */}
                  <div className="w-0.5 h-6 bg-slate-400" />

                  {/* TIER 2: BOARD COMMITTEES & CEO (5-Column Horizontal Bus) */}
                  <div className="w-full relative">
                    {/* Horizontal Bus Line spanning center of col 1 (10%) to center of col 5 (90%) */}
                    <div
                      aria-hidden="true"
                      className="h-0.5 bg-slate-400 mx-[10%]"
                    />

                    <div className="grid grid-cols-5 gap-2.5 items-stretch">
                      {committeeAndCeoRow.map((node) => {
                        const isAudit = node.id === 'audit-committee';
                        return (
                          <div
                            key={node.id}
                            className="flex flex-col items-center relative"
                          >
                            {/* Vertical Drop Stem from Horizontal Bus */}
                            <div className="w-0.5 h-6 bg-slate-400 relative">
                              <ArrowDown className="w-3 h-3 text-slate-500 absolute -bottom-1 -left-[5px]" />
                            </div>

                            <OrganogramNodeCard
                              node={node}
                              isSelected={selectedNodeId === node.id}
                              onSelect={() => setSelectedNodeId(node.id)}
                              variant={node.id === 'ceo' ? 'ceo' : 'committee'}
                              auditHighlight={isAuditHighlighted(node.id)}
                            />

                            {/* Special Direct/Dotted Oversight Line from Audit Committee down to Internal Audit Dept */}
                            {isAudit && (
                              <div
                                aria-hidden="true"
                                className="hidden md:flex flex-col items-center pointer-events-none"
                                style={{
                                  position: 'absolute',
                                  top: '100%',
                                  right: '14%',
                                  height: '188px',
                                  zIndex: 10
                                }}
                              >
                                <div
                                  className={`h-full border-r-2 border-dashed transition-colors duration-300 ${
                                    highlightAuditOversight
                                      ? 'border-amber-500'
                                      : 'border-slate-300'
                                  }`}
                                />
                                <span
                                  className={`mt-0.5 text-[9px] font-bold uppercase tracking-tighter px-1.5 py-0.5 rounded whitespace-nowrap transition-colors ${
                                    highlightAuditOversight
                                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                      : 'bg-slate-100 text-slate-400'
                                  }`}
                                >
                                  Direct Audit Oversight
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vertical Connector: CEO (Center Column) -> DCEO */}
                  <div className="w-0.5 h-8 bg-teal-600 relative">
                    <ArrowDown className="w-3.5 h-3.5 text-teal-600 absolute -bottom-1.5 -left-[6px]" />
                  </div>

                  {/* TIER 3: DEPUTY CHIEF EXECUTIVE OFFICER (DCEO) */}
                  <OrganogramNodeCard
                    node={orgNodes['dceo']}
                    isSelected={selectedNodeId === 'dceo'}
                    onSelect={() => setSelectedNodeId('dceo')}
                    variant="dceo"
                  />

                  {/* Vertical Stem down from DCEO to Departmental Bus */}
                  <div className="w-0.5 h-6 bg-teal-600" />

                  {/* TIER 4: DEPARTMENTAL LEADERSHIP (7 Department Chiefs in 2 Staggered Rows) */}
                  <div className="w-full relative">
                    {/* Top Departmental Distribution Bus (12.5% to 87.5%) */}
                    <div
                      aria-hidden="true"
                      className="h-0.5 bg-teal-600 mx-[12.5%]"
                    />

                    {/* ROW 1: 4 Primary Operational & Oversight Department Chiefs */}
                    <div className="grid grid-cols-4 gap-3 items-stretch">
                      {deptRow1.map((dept) => (
                        <div
                          key={dept.id}
                          className="flex flex-col items-center relative"
                        >
                          {/* Drop stem to Row 1 Card */}
                          <div className="w-0.5 h-6 bg-teal-600 relative">
                            <ArrowDown className="w-3 h-3 text-teal-600 absolute -bottom-1 -left-[5px]" />
                          </div>

                          <OrganogramNodeCard
                            node={dept}
                            isSelected={selectedNodeId === dept.id}
                            onSelect={() => setSelectedNodeId(dept.id)}
                            variant="department"
                            auditHighlight={isAuditHighlighted(dept.id)}
                          />

                          {/* Vertical stem continuing down to the unified bottom departmental collector bar */}
                          <div className="w-0.5 flex-1 min-h-[96px] bg-slate-300 relative">
                            <ArrowDown className="w-3 h-3 text-slate-400 absolute -bottom-1 -left-[5px]" />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* ROW 2: 3 Specialized Support & Technical Department Chiefs (Staggered cleanly beneath Row 1) */}
                    <div className="-mt-[84px] mb-2 px-[11%]">
                      <div className="grid grid-cols-3 gap-4 items-stretch">
                        {deptRow2.map((dept) => (
                          <div
                            key={dept.id}
                            className="flex flex-col items-center relative z-10"
                          >
                            {/* Staggered drop stem from top departmental bus */}
                            <div className="w-0.5 h-4 bg-cyan-600 relative">
                              <ArrowDown className="w-3 h-3 text-cyan-600 absolute -bottom-1 -left-[5px]" />
                            </div>

                            <OrganogramNodeCard
                              node={dept}
                              isSelected={selectedNodeId === dept.id}
                              onSelect={() => setSelectedNodeId(dept.id)}
                              variant="department-sub"
                            />

                            {/* Stem down to unified collector line */}
                            <div className="w-0.5 h-5 bg-slate-400 relative">
                              <ArrowDown className="w-3 h-3 text-slate-500 absolute -bottom-1 -left-[5px]" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Unified Horizontal Collector Line feeding Field Operations */}
                    <div
                      aria-hidden="true"
                      className="h-1 bg-gradient-to-r from-teal-700 via-cyan-600 to-teal-700 rounded-full mx-[10%]"
                    />
                  </div>

                  {/* TIER 5: FIELD OPERATIONS & GRASSROOTS CASCADE */}
                  <div className="flex flex-col items-center w-full max-w-xs">
                    {fieldChain.map((fieldNode, index) => (
                      <React.Fragment key={fieldNode.id}>
                        <div className="w-0.5 h-6 bg-teal-600 relative">
                          <ArrowDown className="w-3.5 h-3.5 text-teal-600 absolute -bottom-1.5 -left-[6px]" />
                        </div>
                        <OrganogramNodeCard
                          node={fieldNode}
                          isSelected={selectedNodeId === fieldNode.id}
                          onSelect={() => setSelectedNodeId(fieldNode.id)}
                          variant={
                            index === fieldChain.length - 1
                              ? 'grassroots'
                              : 'field'
                          }
                        />
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* ============================================================
                 VIEW 2: HIERARCHY & LIST VIEW (Mobile-Friendly Breakdown)
                 ============================================================ */
              <div className="space-y-6">
                {/* Search & Tier Filter Bar */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search department, committee, or office..."
                      aria-label="Search organizational units"
                      className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: 'all', label: 'All Tiers' },
                      { id: 'governance', label: 'Governance' },
                      { id: 'executive', label: 'Executive' },
                      { id: 'departments', label: 'Departments (7)' },
                      { id: 'field', label: 'Field & Grassroots' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTierFilter(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          activeTierFilter === tab.id
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tier Sections */}
                {filteredTiers.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                    <p className="text-slate-500 text-sm">
                      No organizational units matched &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveTierFilter('all');
                      }}
                      className="mt-3 text-sm font-semibold text-teal-700 hover:underline cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  filteredTiers.map((tier) => (
                    <section
                      key={tier.id}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden"
                    >
                      <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200/80">
                        <h2 className="text-lg font-bold text-slate-900">
                          {tier.title}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {tier.subtitle}
                        </p>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {tier.nodes.map((node) => {
                          const IconComp = node.icon;
                          const isSelected = selectedNodeId === node.id;
                          const auditLink = isAuditHighlighted(node.id);
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => setSelectedNodeId(node.id)}
                              className={`w-full text-left px-6 py-4 flex items-start sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-teal-50/80'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-start sm:items-center gap-4">
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                                    isSelected
                                      ? 'bg-teal-700 text-white border-teal-700'
                                      : auditLink
                                      ? 'bg-amber-50 text-amber-700 border-amber-300'
                                      : 'bg-teal-50 text-teal-700 border-teal-100'
                                  }`}
                                >
                                  <IconComp className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-slate-900 text-sm sm:text-base">
                                      {node.title}
                                    </span>
                                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                      {node.tierBadge}
                                    </span>
                                    {auditLink && (
                                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                                        Audit Oversight Link
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
                                    {node.summary}
                                  </p>
                                </div>
                              </div>

                              <ChevronRight
                                className={`w-5 h-5 shrink-0 transition-transform ${
                                  isSelected
                                    ? 'text-teal-700 translate-x-0.5'
                                    : 'text-slate-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Interactive Role & Mandate Detail Panel (4 cols on XL, sticky on desktop) */}
          <aside
            aria-label="Selected Organizational Unit Details"
            className="xl:col-span-4 xl:sticky xl:top-6"
          >
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              {/* Top Gradient Header */}
              <div className="bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-700 p-6 text-white">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-teal-50 border border-white/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selectedNode.tierBadge}
                  </span>
                  <span className="text-xs font-medium text-cyan-100">
                    {selectedNode.tier}
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <SelectedIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold leading-snug text-white">
                      {selectedNode.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Body Details */}
              <div className="p-6 space-y-6">
                {/* Audit Oversight Callout when applicable */}
                {selectedNode.isAuditLinked && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200/90 p-3.5 text-xs text-amber-900 leading-relaxed">
                    <strong className="font-bold block mb-0.5">
                      Independent Audit Oversight Line:
                    </strong>
                    To preserve audit objectivity and governance independence, the
                    Internal Audit Department reports functionally to the Board
                    Audit Committee while coordinating administratively with the DCEO.
                  </div>
                )}

                {/* Overview */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Mandate &amp; Overview
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedNode.summary}
                  </p>
                </div>

                {/* Reporting Lines */}
                <div className="grid grid-cols-1 gap-3 pt-4 border-t border-slate-100">
                  <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200/70">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block mb-1">
                      Reports To
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {selectedNode.reportsTo}
                    </span>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200/70">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700 block mb-1.5">
                      Direct Oversight / Downstream
                    </span>
                    <ul className="space-y-1">
                      {selectedNode.directReports.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm font-medium text-slate-700 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Responsibilities */}
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Key Institutional Responsibilities
                  </h3>
                  <ul className="space-y-2.5">
                    {selectedNode.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Clean Institutional Footer */}
      <footer className="bg-white border-t border-slate-200/80 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
            <span className="font-semibold text-slate-800">
              Mahuli Laghubitta Bittiya Sanstha Limited
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Organizational Structure • Governance, Executive &amp; Field Operations
          </p>
        </div>
      </footer>
    </div>
  );
}

/**
 * Reusable Organogram Node Card with tailored visual styling per hierarchical tier
 */
function OrganogramNodeCard({
  node,
  isSelected,
  onSelect,
  variant = 'default',
  auditHighlight = false
}) {
  const IconComp = node.icon;

  // Style tokens per tier variant
  const variantStyles = {
    apex: 'bg-gradient-to-r from-teal-800 to-teal-700 text-white border-teal-800 px-7 py-3 min-w-[220px] shadow-sm',
    board:
      'bg-gradient-to-r from-cyan-700 to-teal-700 text-white border-cyan-700 px-7 py-3 min-w-[230px] shadow-sm',
    ceo: 'bg-teal-700 text-white border-teal-700 px-3 py-3 w-full shadow-sm',
    dceo: 'bg-white text-slate-900 border-2 border-teal-600 px-6 py-3 min-w-[290px] shadow-xs',
    committee:
      'bg-cyan-50/80 hover:bg-cyan-50 text-slate-800 border-cyan-300/90 px-2.5 py-2.5 w-full',
    department:
      'bg-white hover:bg-teal-50/40 text-slate-800 border-cyan-400/90 px-2.5 py-2.5 w-full shadow-2xs',
    'department-sub':
      'bg-slate-50/90 hover:bg-white text-slate-800 border-teal-400/90 px-2.5 py-2.5 w-full shadow-xs',
    field:
      'bg-white hover:bg-teal-50/50 text-slate-800 border-cyan-400 px-5 py-2.5 w-full shadow-2xs',
    grassroots:
      'bg-gradient-to-r from-teal-50 to-cyan-50 hover:from-teal-100/70 hover:to-cyan-100/70 text-teal-950 border-teal-500 px-5 py-3 w-full shadow-xs'
  };

  const isDarkSurface =
    variant === 'apex' || variant === 'board' || variant === 'ceo';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative rounded-xl border text-center transition-all duration-200 flex flex-col items-center justify-center cursor-pointer ${
        variantStyles[variant] || variantStyles.default
      } ${
        isSelected
          ? 'ring-3 ring-teal-500/40 scale-[1.02] z-20'
          : 'hover:-translate-y-0.5'
      } ${
        auditHighlight && !isDarkSurface
          ? '!border-amber-500 !bg-amber-50/90 ring-2 ring-amber-400/30'
          : ''
      }`}
    >
      {/* Department Chief Micro-Header matching the exact image labels */}
      {node.roleLabel && (
        <span
          className={`text-[10px] font-bold uppercase tracking-wider underline decoration-teal-500/60 underline-offset-2 mb-1 ${
            auditHighlight ? 'text-amber-800' : 'text-teal-700'
          }`}
        >
          {node.roleLabel}
        </span>
      )}

      <div className="flex items-center justify-center gap-1.5">
        <IconComp
          className={`w-3.5 h-3.5 shrink-0 ${
            isDarkSurface
              ? 'text-cyan-200'
              : auditHighlight
              ? 'text-amber-700'
              : 'text-teal-700'
          }`}
        />
        <span
          className={`font-bold leading-snug ${
            variant === 'apex' || variant === 'board' || variant === 'dceo'
              ? 'text-sm'
              : 'text-xs'
          }`}
        >
          {node.shortTitle}
        </span>
      </div>
    </button>
  );
}