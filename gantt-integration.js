// JIRA Gantt Chart Integration
// Leverages JIRA Timeline, Roadmap, and Advanced Roadmaps APIs for comprehensive project visualization

const jiraGanttData = {
    // JIRA API endpoints that would be used for real integration
    apiEndpoints: {
        timeline: "/rest/api/3/project/{projectKey}/timeline",
        roadmap: "/rest/api/3/project/{projectKey}/roadmap", 
        issues: "/rest/api/3/search",
        advancedRoadmaps: "/rest/portfoliomanagement/1.0/plan/{planId}/timeline",
        dependencies: "/rest/api/3/issue/{issueKey}/remotelinks",
        versions: "/rest/api/3/project/{projectKey}/versions"
    },

    // Gantt chart configuration
    ganttConfig: {
        timeScale: "week", // day, week, month, quarter
        showDependencies: true,
        showMilestones: true,
        showCriticalPath: true,
        showBaseline: true,
        allowDragDrop: false, // Read-only for dashboard
        compactMode: true
    },

    // Project timeline data extracted from JIRA
    projectTimelines: [
        {
            projectId: "TECH-001",
            projectKey: "TECH",
            projectName: "Azure DevOps Migration",
            client: "TechCorp Solutions",
            projectManager: "Sarah Martinez",
            startDate: "2024-01-15",
            endDate: "2024-03-31",
            baselineEndDate: "2024-03-31", // Original planned end date
            actualEndDate: null, // Will be set when completed
            status: "In Progress",
            progress: 65,
            riskLevel: "Medium",
            budget: 85000,
            budgetSpent: 55250,
            
            // Epics and major work packages from JIRA
            epics: [
                {
                    id: "TECH-10",
                    summary: "Environment Setup & Planning",
                    startDate: "2024-01-15",
                    endDate: "2024-01-29",
                    duration: 14,
                    progress: 100,
                    status: "Done",
                    assignee: "mike.torres@umbrellar.com",
                    priority: "High",
                    storyPoints: 21,
                    dependencies: []
                },
                {
                    id: "TECH-11", 
                    summary: "Azure Repos Migration",
                    startDate: "2024-01-30",
                    endDate: "2024-02-19",
                    duration: 20,
                    progress: 90,
                    status: "In Progress", 
                    assignee: "sarah.martinez@umbrellar.com",
                    priority: "High",
                    storyPoints: 34,
                    dependencies: ["TECH-10"]
                },
                {
                    id: "TECH-12",
                    summary: "Pipeline Configuration",
                    startDate: "2024-02-12",
                    endDate: "2024-03-08",
                    duration: 25,
                    progress: 45,
                    status: "In Progress",
                    assignee: "david.kim@umbrellar.com", 
                    priority: "High",
                    storyPoints: 55,
                    dependencies: ["TECH-11"]
                },
                {
                    id: "TECH-13",
                    summary: "Testing & UAT",
                    startDate: "2024-03-01",
                    endDate: "2024-03-22",
                    duration: 21,
                    progress: 15,
                    status: "To Do",
                    assignee: "jennifer.lopez@umbrellar.com",
                    priority: "Medium",
                    storyPoints: 34,
                    dependencies: ["TECH-12"]
                },
                {
                    id: "TECH-14",
                    summary: "Go-Live & Handover",
                    startDate: "2024-03-23",
                    endDate: "2024-03-31",
                    duration: 8,
                    progress: 0,
                    status: "To Do",
                    assignee: "sarah.martinez@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 21,
                    dependencies: ["TECH-13"]
                }
            ],

            // Key milestones from JIRA
            milestones: [
                {
                    id: "TECH-MS1",
                    name: "Environment Ready",
                    date: "2024-01-29",
                    status: "Complete",
                    type: "delivery"
                },
                {
                    id: "TECH-MS2", 
                    name: "Migration Complete",
                    date: "2024-02-19",
                    status: "At Risk",
                    type: "delivery"
                },
                {
                    id: "TECH-MS3",
                    name: "UAT Sign-off",
                    date: "2024-03-22",
                    status: "Pending",
                    type: "approval"
                },
                {
                    id: "TECH-MS4",
                    name: "Go-Live",
                    date: "2024-03-31",
                    status: "Pending", 
                    type: "delivery"
                }
            ]
        },

        {
            projectId: "MED-001",
            projectKey: "MED",
            projectName: "HIPAA Compliance Infrastructure",
            client: "MedHealth Partners", 
            projectManager: "Michael Torres",
            startDate: "2023-11-01",
            endDate: "2024-02-28",
            baselineEndDate: "2024-02-28",
            actualEndDate: null,
            status: "In Progress",
            progress: 82,
            riskLevel: "Low",
            budget: 65000,
            budgetSpent: 53300,

            epics: [
                {
                    id: "MED-20",
                    summary: "Infrastructure Assessment",
                    startDate: "2023-11-01",
                    endDate: "2023-11-15",
                    duration: 14,
                    progress: 100,
                    status: "Done",
                    assignee: "michael.torres@umbrellar.com",
                    priority: "High",
                    storyPoints: 21
                },
                {
                    id: "MED-21",
                    summary: "Azure Security Implementation", 
                    startDate: "2023-11-16",
                    endDate: "2024-01-15",
                    duration: 60,
                    progress: 95,
                    status: "In Progress",
                    assignee: "jennifer.lopez@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 89,
                    dependencies: ["MED-20"]
                },
                {
                    id: "MED-22",
                    summary: "Compliance Documentation",
                    startDate: "2023-12-15",
                    endDate: "2024-02-15",
                    duration: 62,
                    progress: 85,
                    status: "In Progress", 
                    assignee: "david.kim@umbrellar.com",
                    priority: "High",
                    storyPoints: 55,
                    dependencies: ["MED-20"]
                },
                {
                    id: "MED-23",
                    summary: "Third-Party Audit Prep",
                    startDate: "2024-02-01",
                    endDate: "2024-02-28",
                    duration: 27,
                    progress: 60,
                    status: "In Progress",
                    assignee: "michael.torres@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 34,
                    dependencies: ["MED-21", "MED-22"]
                }
            ],

            milestones: [
                {
                    id: "MED-MS1",
                    name: "Security Controls Deployed",
                    date: "2024-01-15", 
                    status: "Complete",
                    type: "delivery"
                },
                {
                    id: "MED-MS2",
                    name: "Documentation Complete",
                    date: "2024-02-15",
                    status: "On Track",
                    type: "delivery"
                },
                {
                    id: "MED-MS3",
                    name: "Audit Ready",
                    date: "2024-02-28",
                    status: "On Track",
                    type: "approval"
                }
            ]
        },

        {
            projectId: "FIN-001", 
            projectKey: "FIN",
            projectName: "Disaster Recovery Implementation",
            client: "FinanceFirst Credit Union",
            projectManager: "Jennifer Lopez",
            startDate: "2023-09-15",
            endDate: "2024-01-31", 
            baselineEndDate: "2024-01-31",
            actualEndDate: "2024-02-15", // Extended due to issues
            status: "At Risk",
            progress: 75,
            riskLevel: "High",
            budget: 125000,
            budgetSpent: 93750,

            epics: [
                {
                    id: "FIN-30",
                    summary: "DR Strategy & Planning",
                    startDate: "2023-09-15", 
                    endDate: "2023-10-15",
                    duration: 30,
                    progress: 100,
                    status: "Done",
                    assignee: "jennifer.lopez@umbrellar.com",
                    priority: "High",
                    storyPoints: 21
                },
                {
                    id: "FIN-31",
                    summary: "Azure Site Recovery Setup",
                    startDate: "2023-10-16",
                    endDate: "2023-12-15",
                    duration: 60,
                    progress: 90, 
                    status: "In Progress",
                    assignee: "michael.torres@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 89,
                    dependencies: ["FIN-30"]
                },
                {
                    id: "FIN-32",
                    summary: "Legacy System Integration", 
                    startDate: "2023-11-15",
                    endDate: "2024-01-31",
                    duration: 77,
                    progress: 65,
                    status: "Blocked",
                    assignee: "external.consultant@vendor.com",
                    priority: "Critical", 
                    storyPoints: 144,
                    dependencies: ["FIN-30"],
                    blockedReason: "Third-party vendor delays"
                },
                {
                    id: "FIN-33",
                    summary: "DR Testing & Validation",
                    startDate: "2024-01-15",
                    endDate: "2024-02-15",
                    duration: 31,
                    progress: 20,
                    status: "At Risk",
                    assignee: "david.kim@umbrellar.com",
                    priority: "High",
                    storyPoints: 55,
                    dependencies: ["FIN-31", "FIN-32"]
                }
            ],

            milestones: [
                {
                    id: "FIN-MS1",
                    name: "ASR Infrastructure Ready", 
                    date: "2023-12-15",
                    status: "Complete",
                    type: "delivery"
                },
                {
                    id: "FIN-MS2",
                    name: "Legacy Integration Complete",
                    date: "2024-01-31",
                    status: "Delayed",
                    type: "delivery"
                },
                {
                    id: "FIN-MS3", 
                    name: "DR Test Successful",
                    date: "2024-02-15",
                    status: "At Risk",
                    type: "validation"
                }
            ]
        },

        {
            projectId: "RET-001",
            projectKey: "RET", 
            projectName: "PCI DSS Compliance Upgrade",
            client: "RetailMax Stores",
            projectManager: "David Kim",
            startDate: "2023-12-01",
            endDate: "2024-01-15",
            baselineEndDate: "2024-01-15",
            actualEndDate: "2024-01-20", // Minor extension
            status: "Near Complete",
            progress: 95,
            riskLevel: "Low",
            budget: 45000,
            budgetSpent: 42750,

            epics: [
                {
                    id: "RET-40",
                    summary: "PCI Assessment",
                    startDate: "2023-12-01",
                    endDate: "2023-12-08",
                    duration: 7,
                    progress: 100,
                    status: "Done", 
                    assignee: "david.kim@umbrellar.com",
                    priority: "High",
                    storyPoints: 13
                },
                {
                    id: "RET-41",
                    summary: "Payment System Upgrade",
                    startDate: "2023-12-09",
                    endDate: "2024-01-05",
                    duration: 27,
                    progress: 100,
                    status: "Done",
                    assignee: "sarah.martinez@umbrellar.com", 
                    priority: "Critical",
                    storyPoints: 55,
                    dependencies: ["RET-40"]
                },
                {
                    id: "RET-42",
                    summary: "Security Testing",
                    startDate: "2024-01-02",
                    endDate: "2024-01-12",
                    duration: 10,
                    progress: 100,
                    status: "Done",
                    assignee: "michael.torres@umbrellar.com",
                    priority: "High",
                    storyPoints: 21,
                    dependencies: ["RET-41"]
                },
                {
                    id: "RET-43", 
                    summary: "Final Documentation",
                    startDate: "2024-01-13",
                    endDate: "2024-01-20",
                    duration: 7,
                    progress: 80,
                    status: "In Progress",
                    assignee: "david.kim@umbrellar.com",
                    priority: "Medium",
                    storyPoints: 8,
                    dependencies: ["RET-42"]
                }
            ],

            milestones: [
                {
                    id: "RET-MS1",
                    name: "Systems Upgraded",
                    date: "2024-01-05",
                    status: "Complete", 
                    type: "delivery"
                },
                {
                    id: "RET-MS2",
                    name: "Security Validated",
                    date: "2024-01-12",
                    status: "Complete",
                    type: "validation"
                },
                {
                    id: "RET-MS3",
                    name: "PCI Compliance Certified",
                    date: "2024-01-20",
                    status: "On Track",
                    type: "approval"
                }
            ]
        },

        {
            projectId: "EDU-001",
            projectKey: "EDU",
            projectName: "Microsoft Teams Education Rollout", 
            client: "EduTech Academy",
            projectManager: "Sarah Martinez",
            startDate: "2024-01-08",
            endDate: "2024-03-01",
            baselineEndDate: "2024-03-01",
            actualEndDate: null,
            status: "Planning",
            progress: 25,
            riskLevel: "Medium",
            budget: 180000,
            budgetSpent: 45000,

            epics: [
                {
                    id: "EDU-50",
                    summary: "Requirements & Planning",
                    startDate: "2024-01-08",
                    endDate: "2024-01-26",
                    duration: 18,
                    progress: 85,
                    status: "In Progress",
                    assignee: "sarah.martinez@umbrellar.com",
                    priority: "High", 
                    storyPoints: 21
                },
                {
                    id: "EDU-51", 
                    summary: "Teams Tenant Setup",
                    startDate: "2024-01-22",
                    endDate: "2024-02-09",
                    duration: 18,
                    progress: 30,
                    status: "In Progress",
                    assignee: "david.kim@umbrellar.com",
                    priority: "High",
                    storyPoints: 34,
                    dependencies: ["EDU-50"]
                },
                {
                    id: "EDU-52",
                    summary: "Training Program Development",
                    startDate: "2024-01-29",
                    endDate: "2024-02-16",
                    duration: 18,
                    progress: 10,
                    status: "To Do",
                    assignee: "jennifer.lopez@umbrellar.com",
                    priority: "Medium",
                    storyPoints: 55,
                    dependencies: ["EDU-50"]
                },
                {
                    id: "EDU-53",
                    summary: "Pilot Deployment",
                    startDate: "2024-02-10", 
                    endDate: "2024-02-23",
                    duration: 13,
                    progress: 0,
                    status: "To Do",
                    assignee: "michael.torres@umbrellar.com",
                    priority: "High",
                    storyPoints: 34,
                    dependencies: ["EDU-51", "EDU-52"]
                },
                {
                    id: "EDU-54",
                    summary: "Full Rollout",
                    startDate: "2024-02-24",
                    endDate: "2024-03-01", 
                    duration: 6,
                    progress: 0,
                    status: "To Do",
                    assignee: "sarah.martinez@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 21,
                    dependencies: ["EDU-53"]
                }
            ],

            milestones: [
                {
                    id: "EDU-MS1",
                    name: "Requirements Approved",
                    date: "2024-01-26",
                    status: "On Track",
                    type: "approval"
                },
                {
                    id: "EDU-MS2",
                    name: "Pilot Success",
                    date: "2024-02-23",
                    status: "Pending",
                    type: "validation"
                },
                {
                    id: "EDU-MS3",
                    name: "Full Deployment Complete", 
                    date: "2024-03-01",
                    status: "Pending",
                    type: "delivery"
                }
            ]
        },

        {
            projectId: "MFG-001",
            projectKey: "MFG",
            projectName: "IoT Predictive Maintenance System",
            client: "Manufacturing Plus",
            projectManager: "Michael Torres", 
            startDate: "2023-12-15",
            endDate: "2024-06-30",
            baselineEndDate: "2024-06-30",
            actualEndDate: "2024-07-15", // Projected extension
            status: "In Progress",
            progress: 30,
            riskLevel: "High",
            budget: 225000,
            budgetSpent: 67500,

            epics: [
                {
                    id: "MFG-60",
                    summary: "IoT Architecture Design",
                    startDate: "2023-12-15",
                    endDate: "2024-01-12",
                    duration: 28,
                    progress: 90,
                    status: "In Progress",
                    assignee: "michael.torres@umbrellar.com", 
                    priority: "High",
                    storyPoints: 34
                },
                {
                    id: "MFG-61",
                    summary: "Hardware Procurement",
                    startDate: "2024-01-08",
                    endDate: "2024-03-15",
                    duration: 67,
                    progress: 25,
                    status: "At Risk",
                    assignee: "external.vendor@supplier.com",
                    priority: "Critical",
                    storyPoints: 21,
                    dependencies: ["MFG-60"]
                },
                {
                    id: "MFG-62", 
                    summary: "Azure IoT Hub Setup",
                    startDate: "2024-02-15",
                    endDate: "2024-04-15",
                    duration: 60,
                    progress: 15,
                    status: "In Progress",
                    assignee: "jennifer.lopez@umbrellar.com",
                    priority: "High",
                    storyPoints: 89,
                    dependencies: ["MFG-60"]
                },
                {
                    id: "MFG-63",
                    summary: "Legacy System Integration", 
                    startDate: "2024-03-16",
                    endDate: "2024-05-31",
                    duration: 76,
                    progress: 5,
                    status: "To Do",
                    assignee: "david.kim@umbrellar.com",
                    priority: "High",
                    storyPoints: 144,
                    dependencies: ["MFG-61", "MFG-62"]
                },
                {
                    id: "MFG-64",
                    summary: "ML Model Development", 
                    startDate: "2024-04-01",
                    endDate: "2024-06-15",
                    duration: 75,
                    progress: 0,
                    status: "To Do",
                    assignee: "external.consultant@aipartner.com",
                    priority: "Medium",
                    storyPoints: 89,
                    dependencies: ["MFG-62"]
                },
                {
                    id: "MFG-65",
                    summary: "Pilot Line Deployment",
                    startDate: "2024-06-01",
                    endDate: "2024-07-15",
                    duration: 44,
                    progress: 0,
                    status: "To Do", 
                    assignee: "michael.torres@umbrellar.com",
                    priority: "Critical",
                    storyPoints: 55,
                    dependencies: ["MFG-63", "MFG-64"]
                }
            ],

            milestones: [
                {
                    id: "MFG-MS1",
                    name: "Architecture Approved",
                    date: "2024-01-12",
                    status: "On Track",
                    type: "approval"
                },
                {
                    id: "MFG-MS2", 
                    name: "Hardware Delivered",
                    date: "2024-03-15",
                    status: "At Risk",
                    type: "delivery"
                },
                {
                    id: "MFG-MS3",
                    name: "Integration Complete",
                    date: "2024-05-31", 
                    status: "Pending",
                    type: "delivery"
                },
                {
                    id: "MFG-MS4",
                    name: "Pilot Successful",
                    date: "2024-07-15",
                    status: "Pending",
                    type: "validation"
                }
            ]
        }
    ],

    // Cross-project dependencies (portfolio level)
    // These dependencies are populated from JIRA using multiple sources:
    // 1. Issue Links API: /rest/api/3/issue/{issueKey}/remotelinks
    // 2. Advanced Roadmaps Dependencies: /rest/portfoliomanagement/1.0/plan/{planId}/dependencies
    // 3. Epic Link relationships between projects
    // 4. Component dependencies and shared deliverables
    portfolioDependencies: [
        {
            // JIRA Issue Link Dependency (Most Common)
            id: "DEP-001",
            jiraLinkId: "10234", // From JIRA issue link ID
            sourceProject: "Azure DevOps Migration",
            sourceProjectKey: "TECH-001",
            sourceIssue: "TECH-11", // Azure Repos Migration Epic
            sourceIssueSummary: "Azure Repos Migration",
            targetProject: "Learning Management System",
            targetProjectKey: "EDU-001", 
            targetIssue: "EDU-11", // Content Migration Epic
            targetIssueSummary: "Migrate Training Content",
            dependencyType: "Blocks", // JIRA link type: "Blocks", "is blocked by", "Relates to", etc.
            linkDirection: "Outward", // This issue blocks the target
            status: "Active",
            priority: "High",
            dateCreated: "2024-01-12T10:30:00Z",
            createdBy: "sarah.martinez@umbrellar.com",
            lastUpdated: "2024-01-15T14:22:00Z",
            updatedBy: "mike.torres@umbrellar.com",
            description: "Azure repository migration must complete before educational content can be migrated from legacy repos",
            jiraUrl: "/browse/TECH-11?focusedCommentId=12345",
            resolution: null, // Will be populated when dependency is resolved
            estimatedImpactDays: 5 // Calculated delay if dependency not met
        },
        {
            // Resource/Expertise Sharing Dependency
            id: "DEP-002",
            jiraLinkId: "10245",
            sourceProject: "Healthcare Security Enhancement",
            sourceProjectKey: "MED-001",
            sourceIssue: "MED-21", // Security Controls Implementation
            sourceIssueSummary: "Deploy Advanced Security Controls",
            targetProject: "Financial Services ASR",
            targetProjectKey: "FIN-001",
            targetIssue: "FIN-31", // Security Architecture Epic
            targetIssueSummary: "Design Secure Architecture",
            dependencyType: "Relates to", // Both projects share security expertise
            linkDirection: "Bidirectional", // Both projects depend on each other
            status: "Active",
            priority: "Medium",
            dateCreated: "2023-11-20T09:15:00Z",
            createdBy: "jennifer.lopez@umbrellar.com",
            lastUpdated: "2024-01-08T16:45:00Z",
            updatedBy: "david.kim@umbrellar.com",
            description: "Security architecture lessons learned and compliance frameworks are shared between healthcare and financial projects",
            jiraUrl: "/browse/MED-21?focusedCommentId=11890",
            resolution: null,
            estimatedImpactDays: 3,
            sharedResources: ["david.kim@umbrellar.com"], // Security architect working both projects
            sharedComponents: ["Security Framework", "Compliance Templates"]
        },
        {
            // Infrastructure/Technical Dependency
            id: "DEP-003", 
            jiraLinkId: "10256",
            sourceProject: "Retail Chain Modernization",
            sourceProjectKey: "RET-001",
            sourceIssue: "RET-12", // Cloud Infrastructure Setup
            sourceIssueSummary: "Establish Cloud Infrastructure",
            targetProject: "Manufacturing IoT Platform",
            targetProjectKey: "MFG-001",
            targetIssue: "MFG-11", // Platform Development
            targetIssueSummary: "Develop Core IoT Platform",
            dependencyType: "Blocks",
            linkDirection: "Outward",
            status: "At Risk", // Dependency is experiencing delays
            priority: "Critical",
            dateCreated: "2023-12-01T11:20:00Z",
            createdBy: "michael.torres@umbrellar.com",
            lastUpdated: "2024-01-20T13:30:00Z",
            updatedBy: "sarah.martinez@umbrellar.com",
            description: "Shared cloud infrastructure and networking components must be operational before IoT platform deployment",
            jiraUrl: "/browse/RET-12?focusedCommentId=13245",
            resolution: null,
            estimatedImpactDays: 14, // Significant delay risk
            riskFactors: ["Cloud provider delays", "Network configuration complexity"],
            sharedInfrastructure: ["Azure Kubernetes Cluster", "VPN Gateway", "Monitoring Stack"]
        },
        {
            // Deliverable/Documentation Dependency
            id: "DEP-004",
            jiraLinkId: "10267",
            sourceProject: "Azure DevOps Migration", 
            sourceProjectKey: "TECH-001",
            sourceIssue: "TECH-14", // Documentation & Training
            sourceIssueSummary: "Create Migration Documentation",
            targetProject: "Learning Management System",
            targetProjectKey: "EDU-001",
            targetIssue: "EDU-12", // Training Content Development
            targetIssueSummary: "Develop Azure Training Materials",
            dependencyType: "is cloned by", // Documentation will be adapted
            linkDirection: "Outward",
            status: "Resolved", // Dependency has been satisfied
            priority: "Low",
            dateCreated: "2024-01-05T14:10:00Z",
            createdBy: "jennifer.lopez@umbrellar.com",
            lastUpdated: "2024-02-10T09:25:00Z",
            updatedBy: "jennifer.lopez@umbrellar.com",
            description: "Azure migration best practices documentation serves as foundation for training curriculum",
            jiraUrl: "/browse/TECH-14?focusedCommentId=13456",
            resolution: "Documentation templates successfully delivered and adapted for training content",
            resolvedDate: "2024-02-10T09:25:00Z",
            estimatedImpactDays: 0,
            deliverables: ["Migration Playbook", "Best Practices Guide", "Troubleshooting Runbook"]
        },
        {
            // Advanced Roadmaps Portfolio Dependency 
            id: "DEP-005",
            portfolioLinkId: "PRT-891", // From Advanced Roadmaps
            sourceProject: "Financial Services ASR",
            sourceProjectKey: "FIN-001",
            sourceIssue: "FIN-11", // ASR Infrastructure Epic
            sourceIssueSummary: "Setup ASR Infrastructure",
            targetProject: "Healthcare Security Enhancement",
            targetProjectKey: "MED-001",
            targetIssue: "MED-31", // Testing & Validation Epic
            targetIssueSummary: "Security Testing & Validation",
            dependencyType: "influences", // Cross-portfolio knowledge sharing
            linkDirection: "Bidirectional",
            status: "Active",
            priority: "Medium",
            dateCreated: "2023-12-15T16:40:00Z",
            createdBy: "portfolio.manager@umbrellar.com", // Portfolio-level dependency
            lastUpdated: "2024-01-22T11:15:00Z",
            updatedBy: "michael.torres@umbrellar.com",
            description: "Disaster recovery testing methodologies and compliance validation procedures are shared between regulated industries",
            portfolioUrl: "/portfoliomanagement/plan/view/12345",
            resolution: null,
            estimatedImpactDays: 2,
            portfolioTheme: "Regulatory Compliance",
            complianceFrameworks: ["SOX", "HIPAA", "PCI-DSS"]
        }
    ],

    // Resource allocation across timeline
    resourceAllocation: [
        {
            resource: "sarah.martinez@umbrellar.com",
            name: "Sarah Martinez",
            allocations: [
                { projectId: "TECH-001", startDate: "2024-01-15", endDate: "2024-03-31", allocation: 60 },
                { projectId: "EDU-001", startDate: "2024-01-08", endDate: "2024-03-01", allocation: 40 }
            ]
        },
        {
            resource: "michael.torres@umbrellar.com", 
            name: "Michael Torres",
            allocations: [
                { projectId: "MED-001", startDate: "2023-11-01", endDate: "2024-02-28", allocation: 50 },
                { projectId: "FIN-001", startDate: "2023-10-16", endDate: "2024-02-15", allocation: 30 },
                { projectId: "MFG-001", startDate: "2023-12-15", endDate: "2024-07-15", allocation: 20 }
            ]
        },
        {
            resource: "jennifer.lopez@umbrellar.com",
            name: "Jennifer Lopez", 
            allocations: [
                { projectId: "FIN-001", startDate: "2023-09-15", endDate: "2024-02-15", allocation: 70 },
                { projectId: "MED-001", startDate: "2023-11-16", endDate: "2024-01-15", allocation: 30 }
            ]
        },
        {
            resource: "david.kim@umbrellar.com",
            name: "David Kim",
            allocations: [
                { projectId: "RET-001", startDate: "2023-12-01", endDate: "2024-01-20", allocation: 80 },
                { projectId: "TECH-001", startDate: "2024-02-12", endDate: "2024-03-08", allocation: 20 }
            ]
        }
    ]
};

// Gantt chart utility functions
const ganttUtils = {
    // Get all projects in timeline view format
    getAllProjectsTimeline: () => {
        return jiraGanttData.projectTimelines.map(project => ({
            id: project.projectId,
            text: project.projectName,
            start_date: project.startDate,
            end_date: project.endDate, 
            progress: project.progress / 100,
            client: project.client,
            status: project.status,
            type: "project"
        }));
    },

    // Get epics for a specific project
    getProjectEpics: (projectId) => {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return [];
        
        return project.epics.map(epic => ({
            id: epic.id,
            text: epic.summary,
            start_date: epic.startDate,
            end_date: epic.endDate,
            progress: epic.progress / 100,
            parent: projectId,
            assignee: epic.assignee,
            status: epic.status,
            priority: epic.priority,
            storyPoints: epic.storyPoints,
            type: "epic"
        }));
    },

    // Get milestones for timeline view
    getProjectMilestones: (projectId) => {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return [];

        return project.milestones.map(milestone => ({
            id: milestone.id,
            text: milestone.name,
            start_date: milestone.date,
            end_date: milestone.date,
            type: "milestone",
            parent: projectId,
            status: milestone.status,
            milestoneType: milestone.type
        }));
    },

    // Get dependencies for project
    getProjectDependencies: (projectId) => {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return [];

        const dependencies = [];
        project.epics.forEach(epic => {
            if (epic.dependencies) {
                epic.dependencies.forEach(depId => {
                    dependencies.push({
                        id: `${depId}-${epic.id}`,
                        source: depId,
                        target: epic.id,
                        type: "finish_to_start"
                    });
                });
            }
        });

        return dependencies;
    },

    // Calculate critical path for project
    calculateCriticalPath: (projectId) => {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return [];

        // Simplified critical path calculation
        // In real implementation, this would use network analysis algorithms
        const criticalTasks = project.epics
            .filter(epic => epic.priority === "Critical" || epic.status === "Blocked")
            .map(epic => epic.id);

        return criticalTasks;
    },

    // Get resource conflicts
    getResourceConflicts: () => {
        const conflicts = [];
        
        jiraGanttData.resourceAllocation.forEach(resource => {
            const totalAllocation = resource.allocations.reduce((sum, alloc) => {
                // Check for overlapping dates
                const overlaps = resource.allocations.filter(other => 
                    other !== alloc && 
                    new Date(alloc.startDate) < new Date(other.endDate) &&
                    new Date(alloc.endDate) > new Date(other.startDate)
                );
                
                if (overlaps.length > 0) {
                    const overallocation = overlaps.reduce((total, overlap) => total + overlap.allocation, alloc.allocation);
                    if (overallocation > 100) {
                        conflicts.push({
                            resource: resource.name,
                            allocation: overallocation,
                            period: `${alloc.startDate} to ${alloc.endDate}`,
                            projects: [alloc.projectId, ...overlaps.map(o => o.projectId)]
                        });
                    }
                }
                
                return sum + alloc.allocation;
            }, 0);
        });

        return conflicts;
    },

    // Export timeline data for external tools
    exportTimelineData: (format = 'json') => {
        const exportData = {
            projects: jiraGanttData.projectTimelines,
            dependencies: jiraGanttData.portfolioDependencies,
            resources: jiraGanttData.resourceAllocation,
            generated: new Date().toISOString(),
            source: "JIRA Service Management via Umbrellar Dashboard"
        };

        switch(format.toLowerCase()) {
            case 'csv':
                return ganttUtils.convertToCSV(exportData);
            case 'mpp':
                return ganttUtils.convertToMSProject(exportData);
            case 'pdf':
                return ganttUtils.generatePDFTimeline(exportData);
            default:
                return JSON.stringify(exportData, null, 2);
        }
    },

    // Convert to CSV format for Excel/Project
    convertToCSV: (data) => {
        const csvRows = [];
        csvRows.push(['Project', 'Epic', 'Start Date', 'End Date', 'Duration', 'Progress', 'Assignee', 'Status', 'Priority']);
        
        data.projects.forEach(project => {
            project.epics.forEach(epic => {
                csvRows.push([
                    project.projectName,
                    epic.summary,
                    epic.startDate, 
                    epic.endDate,
                    epic.duration,
                    `${epic.progress}%`,
                    epic.assignee,
                    epic.status,
                    epic.priority
                ]);
            });
        });

        return csvRows.map(row => row.join(',')).join('\n');
    },

    // Get portfolio overview for executive dashboard
    getPortfolioOverview: () => {
        const overview = {
            totalProjects: jiraGanttData.projectTimelines.length,
            activeProjects: jiraGanttData.projectTimelines.filter(p => p.status === "In Progress").length,
            totalValue: jiraGanttData.projectTimelines.reduce((sum, p) => sum + (p.value || 0), 0),
            averageProgress: Math.round(jiraGanttData.projectTimelines.reduce((sum, p) => sum + p.progress, 0) / jiraGanttData.projectTimelines.length),
            atRiskProjects: jiraGanttData.projectTimelines.filter(p => p.status === "At Risk").length,
            upcomingMilestones: [],
            resourceConflicts: ganttUtils.getResourceConflicts().length
        };

        // Get next 30 days milestones
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

        jiraGanttData.projectTimelines.forEach(project => {
            project.milestones.forEach(milestone => {
                const milestoneDate = new Date(milestone.date);
                if (milestoneDate >= new Date() && milestoneDate <= thirtyDaysFromNow) {
                    overview.upcomingMilestones.push({
                        project: project.projectName,
                        milestone: milestone.name,
                        date: milestone.date,
                        status: milestone.status
                    });
                }
            });
        });

        return overview;
    }
};