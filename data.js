// Umbrellar MSP Dashboard - Sample Data
// This simulates data that would come from Azure Monitor, Log Analytics, and CRM systems

const umbrellarData = {
    clients: [
        {
            id: 1,
            name: "TechCorp Solutions",
            industry: "Software Development",
            contractValue: 285000,
            startDate: "2023-01-15",
            renewalDate: "2024-01-15",
            status: "active",
            healthScore: 92,
            services: ["Azure Infrastructure", "M365", "Security", "DevOps", "App Development"],
            azureSubscription: "sub-techcorp-001",
            resourceGroups: 24,
            vms: 85,
            databases: 15,
            storageGB: 45000,
            monthlySpend: 18500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.8,
                resourceHealth: 98.5,
                advisorScore: 87,
                securityScore: 92,
                costOptimizationPotential: 15.2 // percentage savings
            },
            azureServices: {
                appServices: 12,
                functionApps: 8,
                aksCluster: 2,
                keyVaults: 4,
                applicationGateways: 2,
                loadBalancers: 3
            },
            tickets: {
                open: 2,
                resolved: 45,
                avgResolutionTime: 4.2
            },
            sla: {
                target: 99.5,
                actual: 99.8,
                incidents: 1
            },
            contacts: {
                primary: "Sarah Johnson - CTO",
                billing: "Mark Davis - CFO"
            }
        },
        {
            id: 2,
            name: "MedHealth Partners",
            industry: "Healthcare",
            contractValue: 425000,
            startDate: "2022-08-20",
            renewalDate: "2024-08-20",
            status: "active",
            healthScore: 88,
            services: ["Azure Infrastructure", "HIPAA Compliance", "Backup & DR", "M365", "Security"],
            azureSubscription: "sub-medhealth-001",
            resourceGroups: 32,
            vms: 125,
            databases: 28,
            storageGB: 125000,
            monthlySpend: 28500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.6,
                resourceHealth: 97.8,
                advisorScore: 91,
                securityScore: 96,
                costOptimizationPotential: 12.8
            },
            azureServices: {
                appServices: 18,
                functionApps: 6,
                aksCluster: 1,
                keyVaults: 8,
                applicationGateways: 3,
                loadBalancers: 6,
                recoveryVaults: 4
            },
            tickets: {
                open: 1,
                resolved: 67,
                avgResolutionTime: 3.8
            },
            sla: {
                target: 99.9,
                actual: 99.6,
                incidents: 2
            },
            contacts: {
                primary: "Dr. Emily Chen - IT Director",
                billing: "Robert Kim - Administrator"
            }
        },
        {
            id: 3,
            name: "FinanceFirst Credit Union",
            industry: "Financial Services",
            contractValue: 680000,
            startDate: "2023-03-10",
            renewalDate: "2024-03-10",
            status: "active",
            healthScore: 95,
            services: ["Azure Infrastructure", "Security", "SOC Compliance", "Disaster Recovery", "DevSecOps"],
            azureSubscription: "sub-financefirst-001",
            resourceGroups: 45,
            vms: 180,
            databases: 35,
            storageGB: 250000,
            monthlySpend: 42000,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.95,
                resourceHealth: 99.2,
                advisorScore: 94,
                securityScore: 98,
                costOptimizationPotential: 8.5
            },
            azureServices: {
                appServices: 25,
                functionApps: 15,
                aksCluster: 3,
                keyVaults: 12,
                applicationGateways: 6,
                loadBalancers: 8,
                recoveryVaults: 6,
                sentinelWorkspaces: 2
            },
            tickets: {
                open: 0,
                resolved: 89,
                avgResolutionTime: 2.9
            },
            sla: {
                target: 99.9,
                actual: 99.95,
                incidents: 0
            },
            contacts: {
                primary: "Michael Torres - CISO",
                billing: "Lisa Wang - Finance Director"
            }
        },
        {
            id: 4,
            name: "RetailMax Stores",
            industry: "Retail",
            contractValue: 195000,
            startDate: "2022-11-05",
            renewalDate: "2023-11-05",
            status: "renewal_due",
            healthScore: 78,
            services: ["Azure Infrastructure", "M365", "PCI Compliance", "IoT Edge", "Analytics"],
            azureSubscription: "sub-retailmax-001",
            resourceGroups: 18,
            vms: 65,
            databases: 12,
            storageGB: 85000,
            monthlySpend: 14500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 98.2,
                resourceHealth: 96.5,
                advisorScore: 78,
                securityScore: 85,
                costOptimizationPotential: 22.5
            },
            azureServices: {
                appServices: 8,
                functionApps: 4,
                aksCluster: 0,
                keyVaults: 3,
                applicationGateways: 2,
                loadBalancers: 4,
                iotHubs: 12 // For store IoT devices
            },
            tickets: {
                open: 5,
                resolved: 78,
                avgResolutionTime: 6.1
            },
            sla: {
                target: 99.0,
                actual: 98.2,
                incidents: 4
            },
            contacts: {
                primary: "Jennifer Lopez - Operations Manager",
                billing: "Carlos Rodriguez - Accounting"
            }
        },
        {
            id: 5,
            name: "EduTech Academy",
            industry: "Education",
            contractValue: 155000,
            startDate: "2023-06-01",
            renewalDate: "2024-06-01",
            status: "active",
            healthScore: 91,
            services: ["Azure Infrastructure", "M365 Education", "Teams Management", "Student Data Security"],
            azureSubscription: "sub-edutech-001",
            resourceGroups: 15,
            vms: 45,
            databases: 8,
            storageGB: 35000,
            monthlySpend: 8500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.1,
                resourceHealth: 97.8,
                advisorScore: 89,
                securityScore: 94,
                costOptimizationPotential: 18.3
            },
            azureServices: {
                appServices: 15,
                functionApps: 8,
                aksCluster: 1,
                keyVaults: 5,
                applicationGateways: 2,
                loadBalancers: 3,
                privateDnsZones: 4
            },
            tickets: {
                open: 1,
                resolved: 34,
                avgResolutionTime: 3.5
            },
            sla: {
                target: 99.0,
                actual: 99.4,
                incidents: 1
            },
            contacts: {
                primary: "Prof. David Kim - IT Coordinator",
                billing: "Nancy Johnson - Business Manager"
            }
        },
        {
            id: 6,
            name: "Manufacturing Plus",
            industry: "Manufacturing",
            contractValue: 485000,
            startDate: "2022-04-15",
            renewalDate: "2024-04-15",
            status: "active",
            healthScore: 85,
            services: ["Azure Infrastructure", "IoT Solutions", "Analytics", "Predictive Maintenance", "ERP Integration"],
            azureSubscription: "sub-mfgplus-001",
            resourceGroups: 35,
            vms: 150,
            databases: 25,
            storageGB: 180000,
            monthlySpend: 32500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.1,
                resourceHealth: 96.8,
                advisorScore: 82,
                securityScore: 88,
                costOptimizationPotential: 19.7
            },
            azureServices: {
                appServices: 22,
                functionApps: 18,
                aksCluster: 2,
                keyVaults: 6,
                applicationGateways: 4,
                loadBalancers: 7,
                iotHubs: 25, // Manufacturing sensors
                timeSeriesInsights: 3,
                machineLearningWorkspaces: 2
            },
            tickets: {
                open: 3,
                resolved: 112,
                avgResolutionTime: 5.2
            },
            sla: {
                target: 99.5,
                actual: 99.1,
                incidents: 3
            },
            contacts: {
                primary: "Tom Wilson - Plant Manager",
                billing: "Amy Chang - Controller"
            }
        },
        {
            id: 7,
            name: "LegalEase Partners",
            industry: "Legal Services",
            contractValue: 225000,
            startDate: "2023-09-10",
            renewalDate: "2024-09-10",
            status: "active",
            healthScore: 89,
            services: ["Azure Infrastructure", "M365", "Security", "Document Management", "Legal Compliance"],
            azureSubscription: "sub-legalease-001",
            resourceGroups: 20,
            vms: 55,
            databases: 12,
            storageGB: 95000,
            monthlySpend: 15500,
            // Azure native monitoring data
            azureHealth: {
                serviceHealth: 99.3,
                resourceHealth: 98.1,
                advisorScore: 88,
                securityScore: 95,
                costOptimizationPotential: 14.2
            },
            azureServices: {
                appServices: 12,
                functionApps: 6,
                aksCluster: 1,
                keyVaults: 8,
                applicationGateways: 3,
                loadBalancers: 4,
                cognitiveServices: 3, // For document processing
                searchServices: 2
            },
            tickets: {
                open: 2,
                resolved: 28,
                avgResolutionTime: 4.8
            },
            sla: {
                target: 99.5,
                actual: 99.3,
                incidents: 2
            },
            contacts: {
                primary: "Patricia Adams - Managing Partner",
                billing: "Steve Miller - Office Manager"
            }
        },
        {
            id: 8,
            name: "CloudFirst Consulting",
            industry: "Consulting",
            contractValue: 20000,
            startDate: "2022-12-01",
            renewalDate: "2023-12-01",
            status: "at_risk",
            healthScore: 72,
            services: ["Azure Infrastructure", "DevOps", "Training"],
            azureSubscription: "sub-cloudfirst-001",
            resourceGroups: 10,
            vms: 18,
            databases: 4,
            storageGB: 3200,
            monthlySpend: 4100,
            tickets: {
                open: 7,
                resolved: 95,
                avgResolutionTime: 7.8
            },
            sla: {
                target: 99.0,
                actual: 97.8,
                incidents: 6
            },
            contacts: {
                primary: "Alex Thompson - Technical Director",
                billing: "Maria Garcia - Finance"
            }
        },
        {
            id: 9,
            name: "GreenEnergy Solutions",
            industry: "Energy",
            contractValue: 25000,
            startDate: "2023-02-20",
            renewalDate: "2024-02-20",
            status: "active",
            healthScore: 93,
            services: ["Azure Infrastructure", "IoT Solutions", "Analytics", "AI/ML"],
            azureSubscription: "sub-greenenergy-001",
            resourceGroups: 16,
            vms: 35,
            databases: 10,
            storageGB: 7200,
            monthlySpend: 6800,
            tickets: {
                open: 1,
                resolved: 72,
                avgResolutionTime: 3.2
            },
            sla: {
                target: 99.5,
                actual: 99.7,
                incidents: 1
            },
            contacts: {
                primary: "Rachel Green - CTO",
                billing: "Jonathan Lee - CFO"
            }
        },
        {
            id: 10,
            name: "StartupHub Incubator",
            industry: "Technology Incubator",
            contractValue: 8000,
            startDate: "2023-07-15",
            renewalDate: "2024-07-15",
            status: "active",
            healthScore: 86,
            services: ["Azure Infrastructure", "M365", "Startup Support"],
            azureSubscription: "sub-startuphub-001",
            resourceGroups: 4,
            vms: 6,
            databases: 1,
            storageGB: 800,
            monthlySpend: 1200,
            tickets: {
                open: 2,
                resolved: 23,
                avgResolutionTime: 4.5
            },
            sla: {
                target: 98.5,
                actual: 99.1,
                incidents: 1
            },
            contacts: {
                primary: "Kevin Park - Innovation Director",
                billing: "Sophie Chen - Operations"
            }
        }
    ],
    
    // Overall MSP metrics
    mspMetrics: {
        totalRevenue: 2855000, // Updated to reflect enterprise client scale
        monthlyRecurringRevenue: 237916, // $2.855M / 12 months
        totalClients: 10,
        activeClients: 8,
        renewalsDue: 2,
        atRiskClients: 1,
        averageHealthScore: 87.8,
        totalAzureSpend: 195000, // Reflects larger enterprise Azure spending
        totalTickets: 24,
        averageResolutionTime: 4.6,
        // Azure native metrics that Umbrellar would track across all clients
        azurePortfolioMetrics: {
            totalResourceGroups: 256,
            totalVirtualMachines: 895,
            totalDatabases: 125,
            totalStorageGB: 985000,
            averageServiceHealth: 99.2,
            averageResourceHealth: 97.8,
            averageSecurityScore: 92.3,
            totalCostOptimizationPotential: 16.8 // percentage
        },
        overallSLA: 99.2,
        teamUtilization: 78,
        profitMargin: 32
    },
    
    // Sales pipeline data
    salesPipeline: [
        {
            prospect: "DataDriven Analytics",
            industry: "Data Analytics",
            stage: "proposal",
            value: 30000,
            probability: 75,
            expectedClose: "2024-01-15",
            contact: "Dr. James Wilson - CEO"
        },
        {
            prospect: "SecureBank Regional",
            industry: "Banking",
            stage: "negotiation",
            value: 45000,
            probability: 60,
            expectedClose: "2024-02-01",
            contact: "Michelle Brown - IT Director"
        },
        {
            prospect: "HealthTech Innovations",
            industry: "Healthcare Technology",
            stage: "discovery",
            value: 18000,
            probability: 40,
            expectedClose: "2024-03-15",
            contact: "Dr. Ahmed Hassan - CTO"
        }
    ],
    
    // Service delivery metrics over time
    trends: {
        ticketVolume: [45, 52, 38, 61, 44, 39, 47, 55, 42, 38, 41, 48],
        clientSatisfaction: [4.2, 4.3, 4.1, 4.4, 4.5, 4.3, 4.6, 4.4, 4.5, 4.7, 4.6, 4.8],
        azureSpend: [35000, 36200, 37500, 38100, 38900, 39200, 39700, 40100, 40500, 39800, 39700, 40200],
        revenue: [15200, 15800, 16100, 16400, 16600, 16800, 16900, 17100, 16950, 16916, 17200, 17400]
    }
};

// Utility functions for data processing
const dataUtils = {
    getClientsByStatus: (status) => {
        return umbrellarData.clients.filter(client => client.status === status);
    },
    
    getClientsByHealthScore: (minScore) => {
        return umbrellarData.clients.filter(client => client.healthScore >= minScore);
    },
    
    getTotalContractValue: () => {
        return umbrellarData.clients.reduce((sum, client) => sum + client.contractValue, 0);
    },
    
    getAverageHealthScore: () => {
        const total = umbrellarData.clients.reduce((sum, client) => sum + client.healthScore, 0);
        return Math.round(total / umbrellarData.clients.length * 10) / 10;
    },
    
    getClientsByRenewalDate: (daysAhead = 90) => {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + daysAhead);
        
        return umbrellarData.clients.filter(client => {
            const renewalDate = new Date(client.renewalDate);
            return renewalDate <= targetDate && renewalDate >= new Date();
        });
    }
};