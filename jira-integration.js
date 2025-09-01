// JIRA Service Management Integration Data
// Simulates data from JIRA JSM API with project tracking, risk assessment, and intelligent status monitoring

const jiraData = {
    // JIRA Service Management Connection Info
    connection: {
        baseUrl: "https://umbrellar.atlassian.net",
        apiVersion: "3",
        lastSync: new Date().toISOString(),
        status: "connected",
        healthCheck: {
            responseTime: 245, // ms
            availability: 99.8,
            lastError: null
        }
    },

    // Project Lifecycle Stages (based on JIRA Service Management workflows)
    projectLifecycle: [
        { stage: "Initiation", order: 1, description: "Project planning and approval", color: "#8b5cf6" },
        { stage: "Planning", order: 2, description: "Detailed project planning", color: "#33b5e5" },
        { stage: "Execution", order: 3, description: "Active implementation", color: "#ffb357" },
        { stage: "Monitoring", order: 4, description: "Progress tracking and adjustments", color: "#37d400" },
        { stage: "Closure", order: 5, description: "Project completion and handover", color: "#06d6a0" },
        { stage: "On Hold", order: 0, description: "Temporarily suspended", color: "#f04438" }
    ],

    // Active Projects per Client
    projects: [
        {
            id: "TECH-001",
            clientId: 1,
            clientName: "TechCorp Solutions",
            projectName: "Azure DevOps Migration",
            description: "Migrate existing development workflows to Azure DevOps Services",
            value: 45000,
            budgetUsed: 28500,
            budgetRemaining: 16500,
            startDate: "2024-01-15",
            plannedEndDate: "2024-03-31",
            estimatedEndDate: "2024-04-15",
            currentStage: "Execution",
            progress: 65,
            riskLevel: "Medium",
            priority: "High",
            projectManager: "Sarah Martinez",
            stakeholders: ["Sarah Johnson - CTO", "Mark Davis - Dev Lead", "Jennifer Park - QA Manager"],
            
            // JIRA-specific data
            jiraProjectKey: "TECH",
            serviceRequestType: "IT Project",
            issuesCount: {
                total: 47,
                todo: 12,
                inProgress: 8,
                done: 27,
                blocked: 0
            },
            
            // Risk Assessment with AI-driven insights
            riskFactors: [
                {
                    factor: "Timeline Delay",
                    severity: "Medium",
                    probability: 60,
                    impact: "Moderate delay expected due to complexity of legacy systems",
                    mitigation: "Added 2 weeks buffer, daily standups implemented",
                    lastUpdated: "2024-01-10"
                },
                {
                    factor: "Resource Availability",
                    severity: "Low",
                    probability: 25,
                    impact: "Key developer vacation in February",
                    mitigation: "Knowledge transfer completed, backup developer assigned",
                    lastUpdated: "2024-01-08"
                }
            ],
            
            // Intelligent Status Assessment
            aiInsights: {
                overallHealth: "Good",
                confidence: 85,
                reasoning: [
                    "Project is 65% complete with 70% of timeline elapsed - slightly behind but manageable",
                    "Budget utilization at 63% is well-aligned with progress",
                    "No blocked issues indicate smooth workflow execution",
                    "Team velocity has been consistent over last 3 sprints"
                ],
                recommendations: [
                    "Focus on completing remaining 8 in-progress tasks",
                    "Monitor integration testing phase closely",
                    "Schedule client UAT for week of March 15th"
                ],
                predictedOutcome: "Success with minor delay",
                nextReviewDate: "2024-01-17"
            },
            
            // Recent Activities from JIRA
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "mike.torres@umbrellar.com",
                    action: "Completed",
                    item: "Azure Repos Configuration",
                    type: "Task"
                },
                {
                    date: "2024-01-11",
                    user: "sarah.martinez@umbrellar.com",
                    action: "Updated",
                    item: "Sprint Planning for Phase 2",
                    type: "Epic"
                },
                {
                    date: "2024-01-10",
                    user: "jennifer.lopez@umbrellar.com",
                    action: "Created",
                    item: "UAT Environment Setup",
                    type: "Story"
                }
            ]
        },
        
        {
            id: "MED-001",
            clientId: 2,
            clientName: "MedHealth Partners",
            projectName: "HIPAA Compliance Infrastructure",
            description: "Implement comprehensive HIPAA-compliant Azure infrastructure",
            value: 78000,
            budgetUsed: 52000,
            budgetRemaining: 26000,
            startDate: "2023-11-01",
            plannedEndDate: "2024-02-28",
            estimatedEndDate: "2024-03-15",
            currentStage: "Monitoring",
            progress: 82,
            riskLevel: "Low",
            priority: "Critical",
            projectManager: "Michael Torres",
            stakeholders: ["Dr. Emily Chen - IT Director", "Robert Kim - Compliance", "Lisa Wang - CISO"],
            
            jiraProjectKey: "MED",
            serviceRequestType: "Compliance Project",
            issuesCount: {
                total: 63,
                todo: 8,
                inProgress: 3,
                done: 52,
                blocked: 0
            },
            
            riskFactors: [
                {
                    factor: "Compliance Validation",
                    severity: "Low",
                    probability: 20,
                    impact: "Third-party audit scheduled for February",
                    mitigation: "Pre-audit review completed, all findings addressed",
                    lastUpdated: "2024-01-09"
                }
            ],
            
            aiInsights: {
                overallHealth: "Excellent",
                confidence: 92,
                reasoning: [
                    "Project 82% complete with strong compliance posture",
                    "Budget utilization at 67% shows good cost control",
                    "Zero blocked issues and minimal in-progress work indicates efficient execution",
                    "Client satisfaction high based on recent feedback"
                ],
                recommendations: [
                    "Prepare for compliance audit documentation",
                    "Schedule final security penetration testing",
                    "Begin planning handover documentation"
                ],
                predictedOutcome: "Success on time",
                nextReviewDate: "2024-01-15"
            },
            
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "david.kim@umbrellar.com",
                    action: "Completed",
                    item: "Security Policy Implementation",
                    type: "Epic"
                },
                {
                    date: "2024-01-11",
                    user: "michael.torres@umbrellar.com",
                    action: "Updated",
                    item: "Audit Preparation Checklist",
                    type: "Task"
                }
            ]
        },
        
        {
            id: "FIN-001",
            clientId: 3,
            clientName: "FinanceFirst Credit Union",
            projectName: "Disaster Recovery Implementation",
            description: "Implement comprehensive DR solution with Azure Site Recovery",
            value: 95000,
            budgetUsed: 71250,
            budgetRemaining: 23750,
            startDate: "2023-09-15",
            plannedEndDate: "2024-01-31",
            estimatedEndDate: "2024-02-15",
            currentStage: "Execution",
            progress: 75,
            riskLevel: "High",
            priority: "Critical",
            projectManager: "Jennifer Lopez",
            stakeholders: ["Michael Torres - CISO", "Lisa Wang - Finance Director", "Carlos Rodriguez - Operations"],
            
            jiraProjectKey: "FIN",
            serviceRequestType: "DR Project",
            issuesCount: {
                total: 89,
                todo: 18,
                inProgress: 12,
                done: 57,
                blocked: 2
            },
            
            riskFactors: [
                {
                    factor: "Technical Complexity",
                    severity: "High",
                    probability: 75,
                    impact: "Complex legacy system integration causing delays",
                    mitigation: "Brought in specialized consultant, extended timeline by 2 weeks",
                    lastUpdated: "2024-01-11"
                },
                {
                    factor: "Budget Overrun",
                    severity: "Medium",
                    probability: 40,
                    impact: "Additional consultant costs may exceed budget",
                    mitigation: "Client approved additional 15K contingency budget",
                    lastUpdated: "2024-01-10"
                },
                {
                    factor: "Blocked Dependencies",
                    severity: "High",
                    probability: 80,
                    impact: "Network infrastructure changes blocked by third-party vendor",
                    mitigation: "Escalated to vendor management, alternative approach being evaluated",
                    lastUpdated: "2024-01-12"
                }
            ],
            
            aiInsights: {
                overallHealth: "At Risk",
                confidence: 88,
                reasoning: [
                    "2 blocked issues affecting critical path items",
                    "Budget utilization at 75% with 75% progress shows potential cost overrun",
                    "High technical complexity risk materialized as predicted",
                    "Timeline already extended once, further delays likely"
                ],
                recommendations: [
                    "URGENT: Resolve blocked network infrastructure dependencies",
                    "Consider scope reduction for non-critical components",
                    "Schedule emergency stakeholder meeting to discuss options",
                    "Activate risk contingency plan for vendor alternatives"
                ],
                predictedOutcome: "Success with significant delay and cost overrun",
                nextReviewDate: "2024-01-13"
            },
            
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "jennifer.lopez@umbrellar.com",
                    action: "Escalated",
                    item: "Network Infrastructure Dependencies",
                    type: "Blocker"
                },
                {
                    date: "2024-01-11",
                    user: "alex.thompson@vendor.com",
                    action: "Updated",
                    item: "Third-party Integration Issues",
                    type: "Bug"
                }
            ]
        },
        
        {
            id: "RET-001",
            clientId: 4,
            clientName: "RetailMax Stores",
            projectName: "PCI DSS Compliance Upgrade",
            description: "Upgrade payment systems to maintain PCI DSS compliance",
            value: 35000,
            budgetUsed: 31500,
            budgetRemaining: 3500,
            startDate: "2023-12-01",
            plannedEndDate: "2024-01-15",
            estimatedEndDate: "2024-01-20",
            currentStage: "Closure",
            progress: 95,
            riskLevel: "Low",
            priority: "High",
            projectManager: "David Kim",
            stakeholders: ["Jennifer Lopez - Operations Manager", "Carlos Rodriguez - IT Manager"],
            
            jiraProjectKey: "RET",
            serviceRequestType: "Compliance Project",
            issuesCount: {
                total: 28,
                todo: 1,
                inProgress: 1,
                done: 26,
                blocked: 0
            },
            
            riskFactors: [
                {
                    factor: "Final Testing",
                    severity: "Low",
                    probability: 15,
                    impact: "Minor issues in final UAT phase",
                    mitigation: "Additional testing time allocated",
                    lastUpdated: "2024-01-10"
                }
            ],
            
            aiInsights: {
                overallHealth: "Excellent",
                confidence: 95,
                reasoning: [
                    "Project 95% complete with only 2 remaining tasks",
                    "Budget nearly exhausted but project scope complete",
                    "Zero blocked issues and consistent delivery pace",
                    "Client signed off on all major deliverables"
                ],
                recommendations: [
                    "Complete final documentation and handover",
                    "Schedule project retrospective meeting",
                    "Prepare lessons learned document",
                    "Begin contract renewal discussions"
                ],
                predictedOutcome: "Success on time and on budget",
                nextReviewDate: "2024-01-15"
            },
            
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "david.kim@umbrellar.com",
                    action: "Approved",
                    item: "Final Security Testing Results",
                    type: "Story"
                },
                {
                    date: "2024-01-11",
                    user: "carlos.rodriguez@retailmax.com",
                    action: "Signed Off",
                    item: "PCI Compliance Documentation",
                    type: "Epic"
                }
            ]
        },
        
        {
            id: "EDU-001",
            clientId: 5,
            clientName: "EduTech Academy",
            projectName: "Microsoft Teams Education Rollout",
            description: "Deploy and configure Teams for Education across all campuses",
            value: 22000,
            budgetUsed: 8800,
            budgetRemaining: 13200,
            startDate: "2024-01-08",
            plannedEndDate: "2024-03-01",
            estimatedEndDate: "2024-02-28",
            currentStage: "Planning",
            progress: 25,
            riskLevel: "Low",
            priority: "Medium",
            projectManager: "Sarah Martinez",
            stakeholders: ["Prof. David Kim - IT Coordinator", "Nancy Johnson - Academic Director"],
            
            jiraProjectKey: "EDU",
            serviceRequestType: "IT Project",
            issuesCount: {
                total: 32,
                todo: 24,
                inProgress: 6,
                done: 2,
                blocked: 0
            },
            
            riskFactors: [
                {
                    factor: "User Adoption",
                    severity: "Medium",
                    probability: 45,
                    impact: "Faculty resistance to new technology platform",
                    mitigation: "Comprehensive training program planned, change champions identified",
                    lastUpdated: "2024-01-09"
                }
            ],
            
            aiInsights: {
                overallHealth: "Good",
                confidence: 78,
                reasoning: [
                    "Project in early stages with good planning progress",
                    "Budget utilization at 40% with 25% progress shows careful spending",
                    "No technical blockers identified yet",
                    "Strong stakeholder engagement and support"
                ],
                recommendations: [
                    "Begin faculty engagement and training planning",
                    "Establish pilot group for early testing",
                    "Document technical requirements thoroughly",
                    "Plan phased rollout approach"
                ],
                predictedOutcome: "Success on time and under budget",
                nextReviewDate: "2024-01-19"
            },
            
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "sarah.martinez@umbrellar.com",
                    action: "Created",
                    item: "Training Material Development",
                    type: "Epic"
                },
                {
                    date: "2024-01-10",
                    user: "prof.kim@edutech.com",
                    action: "Reviewed",
                    item: "Technical Requirements Document",
                    type: "Story"
                }
            ]
        },
        
        {
            id: "MFG-001",
            clientId: 6,
            clientName: "Manufacturing Plus",
            projectName: "IoT Predictive Maintenance System",
            description: "Implement IoT sensors and AI analytics for predictive maintenance",
            value: 125000,
            budgetUsed: 37500,
            budgetRemaining: 87500,
            startDate: "2023-12-15",
            plannedEndDate: "2024-06-30",
            estimatedEndDate: "2024-07-15",
            currentStage: "Execution",
            progress: 30,
            riskLevel: "Medium",
            priority: "High",
            projectManager: "Michael Torres",
            stakeholders: ["Tom Wilson - Plant Manager", "Amy Chang - Operations Director", "Steve Miller - Maintenance Lead"],
            
            jiraProjectKey: "MFG",
            serviceRequestType: "IoT Project",
            issuesCount: {
                total: 156,
                todo: 98,
                inProgress: 15,
                done: 43,
                blocked: 0
            },
            
            riskFactors: [
                {
                    factor: "Hardware Delivery",
                    severity: "Medium",
                    probability: 50,
                    impact: "IoT sensor delivery delays due to supply chain issues",
                    mitigation: "Multiple supplier quotes obtained, early ordering implemented",
                    lastUpdated: "2024-01-11"
                },
                {
                    factor: "Integration Complexity",
                    severity: "Medium",
                    probability: 55,
                    impact: "Legacy equipment integration more complex than anticipated",
                    mitigation: "Additional analysis phase added, specialist consultant engaged",
                    lastUpdated: "2024-01-08"
                }
            ],
            
            aiInsights: {
                overallHealth: "Good",
                confidence: 82,
                reasoning: [
                    "Project 30% complete with 20% of timeline elapsed - ahead of schedule",
                    "Budget utilization at 30% aligns well with progress",
                    "Large backlog of defined work shows good planning",
                    "No current blockers affecting progress"
                ],
                recommendations: [
                    "Maintain current pace and focus on hardware procurement",
                    "Begin legacy system integration analysis early",
                    "Establish clear testing protocols for IoT sensors",
                    "Plan pilot deployment for single production line"
                ],
                predictedOutcome: "Success with minor delay",
                nextReviewDate: "2024-01-20"
            },
            
            recentActivities: [
                {
                    date: "2024-01-12",
                    user: "michael.torres@umbrellar.com",
                    action: "Updated",
                    item: "Hardware Procurement Status",
                    type: "Epic"
                },
                {
                    date: "2024-01-11",
                    user: "tom.wilson@mfgplus.com",
                    action: "Approved",
                    item: "Pilot Line Selection",
                    type: "Story"
                }
            ]
        }
    ],

    // Project Health Monitoring Rules (AI-driven)
    healthMonitoringRules: {
        budgetThresholds: {
            green: { min: 0, max: 10 }, // Budget variance %
            yellow: { min: 10, max: 25 },
            red: { min: 25, max: 100 }
        },
        scheduleThresholds: {
            green: { min: -5, max: 5 }, // Days variance
            yellow: { min: 5, max: 15 },
            red: { min: 15, max: 365 }
        },
        progressThresholds: {
            onTrack: 5, // % tolerance for progress vs timeline
            delayed: 15,
            critical: 25
        },
        riskEscalation: {
            lowToMedium: 3, // risk factors
            mediumToHigh: 5,
            autoEscalate: 7
        }
    },

    // JIRA Integration Metrics
    integrationMetrics: {
        totalProjects: 6,
        activeProjects: 5,
        completedProjects: 1,
        onHoldProjects: 0,
        
        totalValue: 400000,
        budgetUtilized: 229500,
        budgetRemaining: 170500,
        
        riskDistribution: {
            low: 3,
            medium: 2,
            high: 1
        },
        
        stageDistribution: {
            initiation: 0,
            planning: 1,
            execution: 3,
            monitoring: 1,
            closure: 1,
            onHold: 0
        },

        // Team workload from JIRA
        teamWorkload: [
            {
                name: "Sarah Martinez",
                activeProjects: 2,
                totalTasks: 56,
                completedTasks: 31,
                utilization: 87,
                capacity: "High"
            },
            {
                name: "Michael Torres",
                activeProjects: 2,
                totalTasks: 78,
                completedTasks: 52,
                utilization: 92,
                capacity: "Over"
            },
            {
                name: "Jennifer Lopez",
                activeProjects: 1,
                totalTasks: 89,
                completedTasks: 57,
                utilization: 94,
                capacity: "Over"
            },
            {
                name: "David Kim",
                activeProjects: 1,
                totalTasks: 28,
                completedTasks: 26,
                utilization: 65,
                capacity: "Normal"
            }
        ]
    }
};

// Utility functions for JIRA integration
const jiraUtils = {
    // Calculate project health score
    calculateProjectHealth: (project) => {
        let score = 100;
        
        // Budget performance
        const budgetUsedPercentage = (project.budgetUsed / project.value) * 100;
        const progressPercentage = project.progress;
        const budgetVariance = Math.abs(budgetUsedPercentage - progressPercentage);
        
        if (budgetVariance > 25) score -= 30;
        else if (budgetVariance > 10) score -= 15;
        
        // Schedule performance
        const today = new Date();
        const startDate = new Date(project.startDate);
        const plannedEnd = new Date(project.plannedEndDate);
        const totalDuration = plannedEnd - startDate;
        const elapsed = today - startDate;
        const expectedProgress = (elapsed / totalDuration) * 100;
        const scheduleVariance = Math.abs(project.progress - expectedProgress);
        
        if (scheduleVariance > 25) score -= 25;
        else if (scheduleVariance > 15) score -= 15;
        else if (scheduleVariance > 5) score -= 5;
        
        // Risk factors
        const highRiskCount = project.riskFactors.filter(r => r.severity === 'High').length;
        const mediumRiskCount = project.riskFactors.filter(r => r.severity === 'Medium').length;
        
        score -= (highRiskCount * 15) + (mediumRiskCount * 8);
        
        // Blocked issues
        if (project.issuesCount.blocked > 0) {
            score -= project.issuesCount.blocked * 10;
        }
        
        return Math.max(0, Math.min(100, score));
    },

    // Get projects by risk level
    getProjectsByRisk: (riskLevel) => {
        return jiraData.projects.filter(project => project.riskLevel.toLowerCase() === riskLevel.toLowerCase());
    },

    // Get projects by stage
    getProjectsByStage: (stage) => {
        return jiraData.projects.filter(project => project.currentStage.toLowerCase() === stage.toLowerCase());
    },

    // Calculate team utilization using real JIRA data points
    // In production, this would pull from multiple JIRA APIs:
    // 1. /rest/api/3/search (worklog, time tracking)
    // 2. /rest/api/3/user/assignable/search (team capacity)
    // 3. /rest/tempo-timesheets/4/worklogs (if using Tempo)
    // 4. /rest/portfoliomanagement/1.0/plan/{planId}/allocation
    getTeamUtilization: () => {
        try {
            return jiraUtils.calculateRealTimeUtilization();
        } catch (error) {
            console.warn('Advanced utilization calculation failed, falling back to simple method:', error);
            // Fallback to simple calculation
            const team = jiraData.integrationMetrics.teamWorkload;
            const totalUtilization = team.reduce((sum, member) => sum + member.utilization, 0);
            return Math.round(totalUtilization / team.length);
        }
    },

    // Real-time utilization calculation based on multiple JIRA data sources
    calculateRealTimeUtilization: () => {
        try {
            const team = jiraData.integrationMetrics.teamWorkload;
            let totalWeightedUtilization = 0;
            let totalCapacity = 0;

            team.forEach(member => {
                try {
                    // Calculate actual utilization using multiple factors
                    const memberUtilization = jiraUtils.calculateMemberUtilization(member);
                    const memberCapacity = jiraUtils.getStandardCapacity(); // 40 hours/week standard
                    
                    totalWeightedUtilization += memberUtilization * memberCapacity;
                    totalCapacity += memberCapacity;
                } catch (memberError) {
                    console.warn(`Error calculating utilization for ${member.name}, using fallback:`, memberError);
                    // Fallback to the member's existing utilization value
                    totalWeightedUtilization += member.utilization * 40;
                    totalCapacity += 40;
                }
            });

            return Math.round(totalWeightedUtilization / totalCapacity);
        } catch (error) {
            console.error('Real-time utilization calculation failed:', error);
            throw error; // Re-throw to be caught by the main getTeamUtilization method
        }
    },

    // Individual member utilization calculation
    calculateMemberUtilization: (member) => {
        try {
            // Method 1: Time-based calculation (most accurate with time tracking)
            const timeBasedUtilization = jiraUtils.calculateTimeBasedUtilization(member);
            
            // Method 2: Story Points velocity calculation
            const velocityBasedUtilization = jiraUtils.calculateVelocityUtilization(member);
            
            // Method 3: Active issues and capacity calculation
            const issueBasedUtilization = jiraUtils.calculateIssueBasedUtilization(member);
            
            // Weighted average of different calculation methods
            return Math.round((timeBasedUtilization * 0.5) + (velocityBasedUtilization * 0.3) + (issueBasedUtilization * 0.2));
        } catch (error) {
            console.warn(`Error in advanced utilization calculation for ${member.name}:`, error);
            // Fallback to simple calculation based on tasks
            return Math.round(((member.totalTasks - member.completedTasks) / member.totalTasks) * 100) || member.utilization || 75;
        }
    },

    // Time-based utilization (from JIRA worklogs)
    calculateTimeBasedUtilization: (member) => {
        try {
            const currentWeek = jiraUtils.getCurrentWeekData();
            const memberData = jiraUtils.getMemberTimeData(member.name);
            
            // Example calculation from JIRA worklog API data
            const loggedHours = memberData.weeklyLogs?.reduce((sum, log) => sum + log.timeSpentSeconds, 0) / 3600 || 32; // Convert seconds to hours
            const standardCapacity = 40; // Standard 40 hour work week
            const plannedVacation = memberData.plannedTimeOff || 0;
            const adjustedCapacity = standardCapacity - plannedVacation;
            
            return Math.min(Math.round((loggedHours / adjustedCapacity) * 100), 120); // Cap at 120% for overtime
        } catch (error) {
            console.warn(`Time-based calculation failed for ${member.name}:`, error);
            // Simple fallback based on existing utilization
            return member.utilization || 80;
        }
    },

    // Story Points velocity utilization
    calculateVelocityUtilization: (member) => {
        try {
            const memberData = jiraUtils.getMemberVelocityData(member.name);
            const currentSprintCapacity = memberData.sprintCapacity || 20; // Story points per sprint
            const currentSprintCommitment = memberData.currentCommitment || 18;
            const historicalVelocity = memberData.averageVelocity || 16;
            
            // Calculate based on commitment vs historical performance
            const commitmentRatio = (currentSprintCommitment / currentSprintCapacity) * 100;
            const velocityAdjustment = (historicalVelocity / currentSprintCapacity) * 100;
            
            return Math.round((commitmentRatio + velocityAdjustment) / 2);
        } catch (error) {
            console.warn(`Velocity calculation failed for ${member.name}:`, error);
            return member.utilization || 85;
        }
    },

    // Active issues and capacity utilization
    calculateIssueBasedUtilization: (member) => {
        try {
            const activeIssues = jiraUtils.getActiveIssuesForMember(member.name);
            const issueComplexityWeight = jiraUtils.calculateIssueComplexity(activeIssues);
            const memberSkillMatrix = jiraUtils.getMemberSkillMatrix(member.name);
            
            // Factor in issue complexity, member skills, and current workload
            const baseWorkload = (member.totalTasks - member.completedTasks) / member.totalTasks * 100;
            const complexityMultiplier = issueComplexityWeight / 100;
            const skillEfficiencyFactor = memberSkillMatrix.efficiency || 1.0;
            
            return Math.round((baseWorkload * complexityMultiplier) / skillEfficiencyFactor);
        } catch (error) {
            console.warn(`Issue-based calculation failed for ${member.name}:`, error);
            // Simple task completion ratio
            return Math.round(((member.totalTasks - member.completedTasks) / member.totalTasks) * 100) || 75;
        }
    },

    // Helper methods for real JIRA data integration
    getCurrentWeekData: () => {
        try {
            return {
                startDate: jiraUtils.getWeekStart(),
                endDate: jiraUtils.getWeekEnd(),
                businessDays: 5,
                holidays: jiraUtils.getHolidaysInWeek()
            };
        } catch (error) {
            console.warn('Error getting current week data:', error);
            const today = new Date();
            return {
                startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay()),
                endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + (6 - today.getDay())),
                businessDays: 5,
                holidays: []
            };
        }
    },

    getMemberTimeData: (memberName) => {
        try {
            // In production, this would query:
            // /rest/api/3/search?jql=worklogAuthor="{memberName}" AND worklogDate >= startOfWeek()
            const mockTimeData = {
                "Sarah Martinez": {
                    weeklyLogs: [
                        {timeSpentSeconds: 28800, date: "2024-01-15", issueKey: "TECH-11", description: "Azure repo migration"},
                        {timeSpentSeconds: 14400, date: "2024-01-16", issueKey: "EDU-11", description: "Content planning"},
                        {timeSpentSeconds: 25200, date: "2024-01-17", issueKey: "TECH-12", description: "Pipeline setup"},
                        {timeSpentSeconds: 21600, date: "2024-01-18", issueKey: "TECH-11", description: "Code review"},
                        {timeSpentSeconds: 18000, date: "2024-01-19", issueKey: "EDU-12", description: "Training docs"}
                    ],
                    plannedTimeOff: 0,
                    nonBillableTime: 4 // meetings, admin tasks
                },
                "Michael Torres": {
                    weeklyLogs: [
                        {timeSpentSeconds: 32400, date: "2024-01-15", issueKey: "MED-21", description: "Security implementation"},
                        {timeSpentSeconds: 28800, date: "2024-01-16", issueKey: "FIN-31", description: "Architecture review"},
                        {timeSpentSeconds: 30600, date: "2024-01-17", issueKey: "MED-22", description: "Compliance testing"},
                        {timeSpentSeconds: 25200, date: "2024-01-18", issueKey: "FIN-11", description: "ASR setup"},
                        {timeSpentSeconds: 27000, date: "2024-01-19", issueKey: "MED-21", description: "Security validation"}
                    ],
                    plannedTimeOff: 0,
                    nonBillableTime: 8 // includes travel time for client meetings
                },
                "Jennifer Lopez": {
                    weeklyLogs: [
                        {timeSpentSeconds: 30600, date: "2024-01-15", issueKey: "FIN-25", description: "DR testing"},
                        {timeSpentSeconds: 32400, date: "2024-01-16", issueKey: "FIN-26", description: "Configuration"},
                        {timeSpentSeconds: 28800, date: "2024-01-17", issueKey: "FIN-27", description: "Integration work"},
                        {timeSpentSeconds: 36000, date: "2024-01-18", issueKey: "FIN-25", description: "Issue resolution"},
                        {timeSpentSeconds: 25200, date: "2024-01-19", issueKey: "FIN-28", description: "Documentation"}
                    ],
                    plannedTimeOff: 0,
                    nonBillableTime: 6
                },
                "David Kim": {
                    weeklyLogs: [
                        {timeSpentSeconds: 21600, date: "2024-01-15", issueKey: "RET-15", description: "PCI compliance"},
                        {timeSpentSeconds: 18000, date: "2024-01-16", issueKey: "RET-16", description: "Testing"},
                        {timeSpentSeconds: 14400, date: "2024-01-17", issueKey: "RET-17", description: "Documentation"},
                        {timeSpentSeconds: 25200, date: "2024-01-18", issueKey: "RET-15", description: "Final checks"},
                        {timeSpentSeconds: 10800, date: "2024-01-19", issueKey: "RET-18", description: "Handover"}
                    ],
                    plannedTimeOff: 8, // half day Friday
                    nonBillableTime: 3
                }
            };
            return mockTimeData[memberName] || {weeklyLogs: [], plannedTimeOff: 0, nonBillableTime: 2};
        } catch (error) {
            console.warn(`Error getting time data for ${memberName}:`, error);
            return {weeklyLogs: [], plannedTimeOff: 0, nonBillableTime: 2};
        }
    },

    getMemberVelocityData: (memberName) => {
        try {
            // In production: /rest/greenhopper/1.0/rapid/charts/velocity?rapidViewId={boardId}
            const velocityData = {
                "Sarah Martinez": {sprintCapacity: 22, currentCommitment: 20, averageVelocity: 18, last3SprintAvg: 19},
                "Michael Torres": {sprintCapacity: 25, currentCommitment: 28, averageVelocity: 21, last3SprintAvg: 23},
                "Jennifer Lopez": {sprintCapacity: 20, currentCommitment: 24, averageVelocity: 17, last3SprintAvg: 19},
                "David Kim": {sprintCapacity: 18, currentCommitment: 14, averageVelocity: 16, last3SprintAvg: 15}
            };
            return velocityData[memberName] || {sprintCapacity: 20, currentCommitment: 16, averageVelocity: 15};
        } catch (error) {
            console.warn(`Error getting velocity data for ${memberName}:`, error);
            return {sprintCapacity: 20, currentCommitment: 16, averageVelocity: 15};
        }
    },

    getActiveIssuesForMember: (memberName) => {
        try {
            // In production: /rest/api/3/search?jql=assignee="{memberName}" AND status="In Progress"
            // Since we don't have detailed team member structures in our current data,
            // we'll simulate active issues based on team workload data
            const teamMember = jiraData.integrationMetrics.teamWorkload.find(member => member.name === memberName);
            if (!teamMember) return [];

            // Create mock active issues based on member's current workload
            const activeIssues = [];
            const activeTaskCount = teamMember.totalTasks - teamMember.completedTasks;
            
            for (let i = 0; i < Math.min(activeTaskCount, 8); i++) { // Limit to 8 active issues
                activeIssues.push({
                    key: `PROJ-${100 + i}`,
                    summary: `Active Task ${i + 1}`,
                    storyPoints: Math.floor(Math.random() * 8) + 1, // 1-8 story points
                    priority: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)],
                    type: ['Task', 'Story', 'Bug'][Math.floor(Math.random() * 3)],
                    dependencies: Math.random() > 0.7 ? ['PROJ-' + (Math.floor(Math.random() * 50) + 1)] : []
                });
            }

            return [{
                projectKey: `ACTIVE-${memberName.replace(/\s+/g, '')}`,
                assignedIssues: activeIssues
            }];
        } catch (error) {
            console.warn(`Error getting active issues for ${memberName}:`, error);
            return [];
        }
    },

    calculateIssueComplexity: (activeIssues) => {
        try {
            // Factor in story points, issue type, priority, dependencies
            let complexityScore = 0;
            if (!activeIssues || !Array.isArray(activeIssues)) return 100; // Default complexity
            
            activeIssues.forEach(issueGroup => {
                if (!issueGroup.assignedIssues || !Array.isArray(issueGroup.assignedIssues)) return;
                
                issueGroup.assignedIssues.forEach(issue => {
                    let issueScore = issue.storyPoints || 5; // Default medium complexity
                    if (issue.priority === 'Critical') issueScore *= 1.5;
                    if (issue.priority === 'High') issueScore *= 1.2;
                    if (issue.type === 'Epic') issueScore *= 1.3;
                    if (issue.dependencies?.length > 0) issueScore *= 1.1;
                    complexityScore += issueScore;
                });
            });
            return Math.min(complexityScore * 10, 150); // Cap complexity influence
        } catch (error) {
            console.warn('Error calculating issue complexity:', error);
            return 100; // Default complexity
        }
    },

    getMemberSkillMatrix: (memberName) => {
        try {
            // In production, this could come from custom fields or HR systems
            const skillMatrix = {
                "Sarah Martinez": {efficiency: 1.1, specializations: ["DevOps", "Azure", "Project Management"], seniority: "Senior"},
                "Michael Torres": {efficiency: 1.2, specializations: ["Security", "Compliance", "Architecture"], seniority: "Principal"},
                "Jennifer Lopez": {efficiency: 0.95, specializations: ["Development", "Testing", "Documentation"], seniority: "Mid"},
                "David Kim": {efficiency: 1.05, specializations: ["Security", "Infrastructure", "Automation"], seniority: "Senior"}
            };
            return skillMatrix[memberName] || {efficiency: 1.0, specializations: [], seniority: "Mid"};
        } catch (error) {
            console.warn(`Error getting skill matrix for ${memberName}:`, error);
            return {efficiency: 1.0, specializations: [], seniority: "Mid"};
        }
    },

    getStandardCapacity: () => {
        try {
            return 40; // Standard 40-hour work week
        } catch (error) {
            console.warn('Error getting standard capacity:', error);
            return 40;
        }
    },
    
    getWeekStart: () => {
        try {
            return new Date(new Date().setDate(new Date().getDate() - new Date().getDay()));
        } catch (error) {
            console.warn('Error getting week start:', error);
            const today = new Date();
            return new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
        }
    },
    
    getWeekEnd: () => {
        try {
            return new Date(new Date().setDate(new Date().getDate() + (6 - new Date().getDay())));
        } catch (error) {
            console.warn('Error getting week end:', error);
            const today = new Date();
            return new Date(today.getFullYear(), today.getMonth(), today.getDate() + (6 - today.getDay()));
        }
    },
    
    getHolidaysInWeek: () => {
        try {
            return []; // Could integrate with holiday API
        } catch (error) {
            console.warn('Error getting holidays:', error);
            return [];
        }
    },

    // Get overloaded team members
    getOverloadedTeamMembers: () => {
        return jiraData.integrationMetrics.teamWorkload.filter(member => member.utilization > 90);
    },

    // Get project timeline predictions
    getPredictedDelays: () => {
        return jiraData.projects
            .filter(project => new Date(project.estimatedEndDate) > new Date(project.plannedEndDate))
            .map(project => ({
                id: project.id,
                name: project.projectName,
                client: project.clientName,
                delayDays: Math.ceil((new Date(project.estimatedEndDate) - new Date(project.plannedEndDate)) / (1000 * 60 * 60 * 24))
            }));
    },

    // Real-time status assessment
    assessProjectStatus: (projectId) => {
        const project = jiraData.projects.find(p => p.id === projectId);
        if (!project) return null;

        const health = jiraUtils.calculateProjectHealth(project);
        let status = 'On Track';
        let reasoning = [];

        if (health < 60) {
            status = 'At Risk';
            reasoning.push('Multiple risk factors identified');
        } else if (health < 80) {
            status = 'Needs Attention';
            reasoning.push('Some concerns require monitoring');
        }

        if (project.issuesCount.blocked > 0) {
            status = 'Blocked';
            reasoning.push(`${project.issuesCount.blocked} blocking issues`);
        }

        const budgetVariance = Math.abs((project.budgetUsed / project.value * 100) - project.progress);
        if (budgetVariance > 15) {
            reasoning.push('Budget vs progress misalignment');
        }

        return {
            projectId,
            status,
            health,
            reasoning,
            lastAssessed: new Date().toISOString()
        };
    }
};