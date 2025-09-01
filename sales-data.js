// Enhanced Sales Director Data - Comprehensive drill-down capabilities
// This provides detailed breakdown of all sales metrics shown in the dashboard

const salesData = {
    // Detailed Revenue Breakdown
    revenueBreakdown: {
        currentMRR: 16916,
        previousMRR: 15603,
        mrrGrowthRate: 8.42, // percentage
        
        // Monthly MRR breakdown by client
        mrrByClient: [
            { clientId: 1, clientName: "TechCorp Solutions", mrr: 1250, contractValue: 15000, growthRate: 5.2 },
            { clientId: 2, clientName: "MedHealth Partners", mrr: 1833, contractValue: 22000, growthRate: 12.1 },
            { clientId: 3, clientName: "FinanceFirst Credit Union", mrr: 2917, contractValue: 35000, growthRate: 8.7 },
            { clientId: 4, clientName: "RetailMax Stores", mrr: 1500, contractValue: 18000, growthRate: -2.1 },
            { clientId: 5, clientName: "EduTech Academy", mrr: 1000, contractValue: 12000, growthRate: 15.3 },
            { clientId: 6, clientName: "Manufacturing Plus", mrr: 2333, contractValue: 28000, growthRate: 6.8 },
            { clientId: 7, clientName: "LegalEase Partners", mrr: 1333, contractValue: 16000, growthRate: 22.4 },
            { clientId: 8, clientName: "CloudFirst Consulting", mrr: 1667, contractValue: 20000, growthRate: -8.9 },
            { clientId: 9, clientName: "GreenEnergy Solutions", mrr: 2083, contractValue: 25000, growthRate: 11.2 },
            { clientId: 10, clientName: "StartupHub Incubator", mrr: 667, contractValue: 8000, growthRate: 28.1 }
        ],

        // Revenue by service category
        revenueByService: [
            { service: "Azure Infrastructure Management", revenue: 7250, percentage: 42.8, clients: 10 },
            { service: "Microsoft 365 Support", revenue: 3380, percentage: 20.0, clients: 8 },
            { service: "Security & Compliance", revenue: 2708, percentage: 16.0, clients: 6 },
            { service: "Backup & Disaster Recovery", revenue: 1692, percentage: 10.0, clients: 4 },
            { service: "IoT Solutions", revenue: 1015, percentage: 6.0, clients: 2 },
            { service: "AI/ML Consulting", revenue: 508, percentage: 3.0, clients: 1 },
            { service: "Training & Support", revenue: 363, percentage: 2.2, clients: 3 }
        ],

        // Quarterly performance
        quarterlyPerformance: [
            { quarter: "Q1 2024", revenue: 48750, target: 50000, achievement: 97.5, newClients: 2, lostClients: 0 },
            { quarter: "Q2 2024", revenue: 51200, target: 52000, achievement: 98.5, newClients: 3, lostClients: 1 },
            { quarter: "Q3 2024", revenue: 49800, target: 54000, achievement: 92.2, newClients: 1, lostClients: 0 },
            { quarter: "Q4 2024", revenue: 53250, target: 56000, achievement: 95.1, newClients: 4, lostClients: 1 }
        ]
    },

    // Enhanced Sales Pipeline with detailed stages
    salesPipeline: {
        totalValue: 93000,
        weightedValue: 55800, // probability-adjusted
        averageDealSize: 31000,
        averageSalesCycle: 89, // days
        
        // Detailed pipeline stages
        pipelineStages: [
            {
                stage: "Lead",
                count: 8,
                value: 124000,
                averageDealSize: 15500,
                conversionRate: 45,
                averageTimeInStage: 14 // days
            },
            {
                stage: "Qualified",
                count: 5,
                value: 87500,
                averageDealSize: 17500,
                conversionRate: 60,
                averageTimeInStage: 21
            },
            {
                stage: "Discovery",
                count: 3,
                value: 71000,
                averageDealSize: 23667,
                conversionRate: 75,
                averageTimeInStage: 28
            },
            {
                stage: "Proposal",
                count: 2,
                value: 63000,
                averageDealSize: 31500,
                conversionRate: 85,
                averageTimeInStage: 18
            },
            {
                stage: "Negotiation",
                count: 1,
                value: 45000,
                averageDealSize: 45000,
                conversionRate: 90,
                averageTimeInStage: 12
            }
        ],

        // Detailed prospects with full sales cycle data
        detailedProspects: [
            {
                id: 1,
                prospect: "DataDriven Analytics",
                industry: "Data Analytics",
                stage: "proposal",
                value: 30000,
                probability: 75,
                expectedClose: "2024-01-15",
                contact: "Dr. James Wilson - CEO",
                email: "j.wilson@datadriven.com",
                phone: "+1 (555) 234-5678",
                source: "Referral",
                salesRep: "Sarah Martinez",
                daysInStage: 12,
                totalDaysInPipeline: 67,
                nextAction: "Final pricing review meeting",
                nextActionDate: "2023-12-18",
                services: ["Azure Infrastructure", "Analytics", "AI/ML"],
                competitors: ["TechFlow MSP", "CloudNext Solutions"],
                pain_points: ["Data silos", "Scaling analytics workloads", "Cost optimization"],
                decision_criteria: ["Technical expertise", "Cost", "Azure specialization"],
                budget_range: "25000-35000",
                decision_timeline: "Q1 2024",
                stakeholders: [
                    { name: "Dr. James Wilson", role: "CEO", influence: "High", champion: true },
                    { name: "Maria Rodriguez", role: "CTO", influence: "High", champion: false },
                    { name: "Kevin Park", role: "CFO", influence: "Medium", champion: false }
                ]
            },
            {
                id: 2,
                prospect: "SecureBank Regional",
                industry: "Banking",
                stage: "negotiation",
                value: 45000,
                probability: 60,
                expectedClose: "2024-02-01",
                contact: "Michelle Brown - IT Director",
                email: "m.brown@securebank.com",
                phone: "+1 (555) 345-6789",
                source: "Cold Outreach",
                salesRep: "Michael Torres",
                daysInStage: 8,
                totalDaysInPipeline: 89,
                nextAction: "Contract terms negotiation",
                nextActionDate: "2023-12-20",
                services: ["Azure Infrastructure", "Security", "Compliance", "Backup"],
                competitors: ["FinTech MSP", "Secure Cloud Partners"],
                pain_points: ["Regulatory compliance", "Security concerns", "Legacy system integration"],
                decision_criteria: ["Compliance expertise", "Security track record", "Industry experience"],
                budget_range: "40000-50000",
                decision_timeline: "Q1 2024",
                stakeholders: [
                    { name: "Michelle Brown", role: "IT Director", influence: "High", champion: true },
                    { name: "Robert Kim", role: "Compliance Officer", influence: "High", champion: false },
                    { name: "Lisa Wang", role: "President", influence: "Very High", champion: false }
                ]
            },
            {
                id: 3,
                prospect: "HealthTech Innovations",
                industry: "Healthcare Technology",
                stage: "discovery",
                value: 18000,
                probability: 40,
                expectedClose: "2024-03-15",
                contact: "Dr. Ahmed Hassan - CTO",
                email: "a.hassan@healthtech.com",
                phone: "+1 (555) 456-7890",
                source: "Industry Event",
                salesRep: "Jennifer Lopez",
                daysInStage: 18,
                totalDaysInPipeline: 34,
                nextAction: "Technical architecture review",
                nextActionDate: "2023-12-22",
                services: ["Azure Infrastructure", "M365", "Compliance"],
                competitors: ["HealthCloud MSP", "MedTech Solutions"],
                pain_points: ["HIPAA compliance", "Scalability", "Integration challenges"],
                decision_criteria: ["Healthcare experience", "Compliance capabilities", "Cost"],
                budget_range: "15000-22000",
                decision_timeline: "Q1 2024",
                stakeholders: [
                    { name: "Dr. Ahmed Hassan", role: "CTO", influence: "High", champion: true },
                    { name: "Nancy Johnson", role: "COO", influence: "High", champion: false },
                    { name: "Carlos Rodriguez", role: "CFO", influence: "Medium", champion: false }
                ]
            }
        ]
    },

    // Client Expansion and Upsell Tracking
    clientExpansion: {
        totalExpansionRevenue: 24800, // Annual expansion from existing clients
        expansionRate: 12.2, // percentage
        upsellConversionRate: 34.6, // percentage
        
        // Expansion opportunities by client
        expansionOpportunities: [
            {
                clientId: 1,
                clientName: "TechCorp Solutions",
                currentValue: 15000,
                expansionPotential: 8000,
                services: ["AI/ML Consulting", "Advanced Analytics"],
                probability: 80,
                timeframe: "Q1 2024",
                champion: "Sarah Johnson - CTO",
                status: "Proposal Submitted"
            },
            {
                clientId: 2,
                clientName: "MedHealth Partners",
                currentValue: 22000,
                expansionPotential: 6500,
                services: ["Advanced Security", "IoT Solutions"],
                probability: 65,
                timeframe: "Q2 2024",
                champion: "Dr. Emily Chen - IT Director",
                status: "Discovery Phase"
            },
            {
                clientId: 6,
                clientName: "Manufacturing Plus",
                currentValue: 28000,
                expansionPotential: 12000,
                services: ["AI/ML for Predictive Maintenance", "Advanced IoT"],
                probability: 75,
                timeframe: "Q1 2024",
                champion: "Tom Wilson - Plant Manager",
                status: "Technical Evaluation"
            },
            {
                clientId: 9,
                clientName: "GreenEnergy Solutions",
                currentValue: 25000,
                expansionPotential: 9500,
                services: ["Advanced Analytics", "Machine Learning"],
                probability: 70,
                timeframe: "Q2 2024",
                champion: "Rachel Green - CTO",
                status: "Budget Approval"
            }
        ],

        // Service adoption analysis
        serviceAdoption: [
            { service: "Azure Infrastructure", adoptionRate: 100, expansionPotential: "Low" },
            { service: "Microsoft 365", adoptionRate: 80, expansionPotential: "Medium" },
            { service: "Security & Compliance", adoptionRate: 60, expansionPotential: "High" },
            { service: "Backup & Disaster Recovery", adoptionRate: 40, expansionPotential: "High" },
            { service: "IoT Solutions", adoptionRate: 20, expansionPotential: "Very High" },
            { service: "AI/ML Consulting", adoptionRate: 10, expansionPotential: "Very High" }
        ]
    },

    // Sales Team Performance
    salesTeam: {
        totalReps: 4,
        avgDealsPerRep: 7.5,
        avgDealSize: 23125,
        avgSalesCycle: 89,
        
        // Individual rep performance
        repPerformance: [
            {
                name: "Sarah Martinez",
                title: "Senior Sales Executive",
                territory: "Enterprise",
                quota: 180000,
                achievement: 195000,
                achievementRate: 108.3,
                dealsWon: 8,
                avgDealSize: 24375,
                avgSalesCycle: 78,
                activePipeline: 125000,
                pipelineDeals: 5,
                topSkills: ["Enterprise Sales", "Azure Expertise", "Consultative Selling"],
                recentWins: ["TechCorp Solutions", "LegalEase Partners"],
                coachingFocus: ["Pipeline Velocity", "Deal Sizing"]
            },
            {
                name: "Michael Torres",
                title: "Sales Executive",
                territory: "Mid-Market",
                quota: 150000,
                achievement: 142000,
                achievementRate: 94.7,
                dealsWon: 6,
                avgDealSize: 23667,
                avgSalesCycle: 85,
                activePipeline: 98000,
                pipelineDeals: 4,
                topSkills: ["Relationship Building", "Technical Sales", "Objection Handling"],
                recentWins: ["Manufacturing Plus", "MedHealth Partners"],
                coachingFocus: ["Closing Techniques", "Qualification"]
            },
            {
                name: "Jennifer Lopez",
                title: "Sales Executive",
                territory: "SMB",
                quota: 120000,
                achievement: 118500,
                achievementRate: 98.8,
                dealsWon: 7,
                avgDealSize: 16929,
                avgSalesCycle: 67,
                activePipeline: 76000,
                pipelineDeals: 6,
                topSkills: ["SMB Focus", "Quick Decision Making", "Value Selling"],
                recentWins: ["EduTech Academy", "StartupHub Incubator"],
                coachingFocus: ["Account Expansion", "Referral Generation"]
            },
            {
                name: "David Kim",
                title: "Inside Sales Representative",
                territory: "Inbound/SMB",
                quota: 100000,
                achievement: 89500,
                achievementRate: 89.5,
                dealsWon: 9,
                avgDealSize: 9944,
                avgSalesCycle: 45,
                activePipeline: 54000,
                pipelineDeals: 8,
                topSkills: ["Lead Qualification", "Phone Sales", "CRM Management"],
                recentWins: ["CloudFirst Consulting", "GreenEnergy Solutions"],
                coachingFocus: ["Deal Sizing", "Enterprise Transition"]
            }
        ]
    },

    // Market Intelligence and Competitive Analysis
    marketIntelligence: {
        marketSize: 2400000000, // Total Addressable Market (TAM) in USD
        serviceableMarket: 240000000, // Serviceable Addressable Market (SAM)
        marketGrowthRate: 12.5, // percentage annually
        umbrellarMarketShare: 0.085, // percentage
        
        // Competitive landscape
        competitors: [
            {
                name: "TechFlow MSP",
                marketShare: 15.2,
                strengths: ["Large enterprise focus", "Global presence", "Deep Azure partnership"],
                weaknesses: ["Higher pricing", "Less personal service", "Slower implementation"],
                winRate: 25, // percentage when competing head-to-head
                avgDealSize: 45000,
                recentActivity: "Acquired CloudSecure Partners for $12M"
            },
            {
                name: "CloudNext Solutions",
                marketShare: 12.8,
                strengths: ["Strong AWS practice", "DevOps expertise", "Automation tools"],
                weaknesses: ["Limited Azure depth", "Higher turnover", "Complex pricing"],
                winRate: 35,
                avgDealSize: 38000,
                recentActivity: "Launched new AI consulting practice"
            },
            {
                name: "Regional IT Partners",
                marketShare: 8.4,
                strengths: ["Local presence", "Industry specialization", "Long relationships"],
                weaknesses: ["Limited Azure skills", "Smaller scale", "Legacy focus"],
                winRate: 60,
                avgDealSize: 22000,
                recentActivity: "Partnership with Microsoft for Azure training"
            }
        ],

        // Win/Loss analysis
        winLossAnalysis: {
            totalCompetitiveDeals: 34,
            won: 18,
            lost: 16,
            winRate: 52.9,
            
            // Reasons for winning
            winReasons: [
                { reason: "Azure expertise", frequency: 78, impact: "High" },
                { reason: "Personal service", frequency: 67, impact: "High" },
                { reason: "Competitive pricing", frequency: 56, impact: "Medium" },
                { reason: "Implementation speed", frequency: 44, impact: "Medium" },
                { reason: "Local presence", frequency: 33, impact: "Low" }
            ],
            
            // Reasons for losing
            lossReasons: [
                { reason: "Price too high", frequency: 44, impact: "High" },
                { reason: "Limited enterprise experience", frequency: 38, impact: "High" },
                { reason: "Existing vendor relationship", frequency: 31, impact: "Medium" },
                { reason: "Feature gaps", frequency: 25, impact: "Medium" },
                { reason: "References requested", frequency: 19, impact: "Low" }
            ]
        }
    },

    // Sales Forecasting and Predictions
    salesForecast: {
        // Next 12 months forecast
        monthlyForecast: [
            { month: "Jan 2024", pipeline: 125000, committed: 85000, bestCase: 140000, conservative: 70000 },
            { month: "Feb 2024", pipeline: 132000, committed: 88000, bestCase: 145000, conservative: 75000 },
            { month: "Mar 2024", pipeline: 128000, committed: 92000, bestCase: 150000, conservative: 78000 },
            { month: "Apr 2024", pipeline: 145000, committed: 95000, bestCase: 160000, conservative: 82000 },
            { month: "May 2024", pipeline: 155000, committed: 105000, bestCase: 175000, conservative: 88000 },
            { month: "Jun 2024", pipeline: 162000, committed: 110000, bestCase: 185000, conservative: 92000 }
        ],

        // Key forecast assumptions
        assumptions: [
            "Current win rate of 53% maintained",
            "Average sales cycle of 89 days",
            "15% quarterly growth in pipeline generation",
            "2 new sales reps hired in Q2 2024",
            "Market growth rate of 12.5% annually"
        ],

        // Risk factors
        riskFactors: [
            { risk: "Economic downturn affecting IT budgets", probability: 30, impact: "High" },
            { risk: "Increased competition in mid-market", probability: 60, impact: "Medium" },
            { risk: "Key sales rep departure", probability: 20, impact: "High" },
            { risk: "Microsoft Azure pricing changes", probability: 40, impact: "Medium" },
            { risk: "Major customer churn", probability: 15, impact: "High" }
        ]
    }
};

// Utility functions for sales data analysis
const salesUtils = {
    // Calculate total pipeline value by stage
    getPipelineByStage: (stage) => {
        const stageData = salesData.salesPipeline.pipelineStages.find(s => s.stage.toLowerCase() === stage.toLowerCase());
        return stageData || null;
    },

    // Get expansion revenue potential
    getTotalExpansionPotential: () => {
        return salesData.clientExpansion.expansionOpportunities.reduce(
            (total, opp) => total + opp.expansionPotential, 0
        );
    },

    // Calculate team quota achievement
    getTeamQuotaAchievement: () => {
        const team = salesData.salesTeam.repPerformance;
        const totalQuota = team.reduce((sum, rep) => sum + rep.quota, 0);
        const totalAchievement = team.reduce((sum, rep) => sum + rep.achievement, 0);
        return Math.round(totalAchievement / totalQuota * 100 * 10) / 10;
    },

    // Get top performing rep
    getTopPerformer: (metric = 'achievementRate') => {
        const team = salesData.salesTeam.repPerformance;
        return team.reduce((top, rep) => 
            rep[metric] > top[metric] ? rep : top
        );
    },

    // Calculate competitive win rate against specific competitor
    getWinRateVsCompetitor: (competitorName) => {
        const competitor = salesData.marketIntelligence.competitors.find(
            c => c.name.toLowerCase() === competitorName.toLowerCase()
        );
        return competitor ? competitor.winRate : null;
    },

    // Get forecast for specific month
    getForecastByMonth: (month) => {
        return salesData.salesForecast.monthlyForecast.find(
            f => f.month.toLowerCase().includes(month.toLowerCase())
        );
    },

    // Calculate revenue by service category
    getRevenueByServiceCategory: () => {
        return salesData.revenueBreakdown.revenueByService.sort(
            (a, b) => b.revenue - a.revenue
        );
    }
};