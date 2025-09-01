// Chart.js Configuration and Setup for Umbrellar Dashboard
// This file handles all chart creation and updates using Chart.js

class ChartManager {
    constructor() {
        this.charts = {};
        this.defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            layout: {
                padding: {
                    top: 20,
                    right: 20,
                    bottom: 20,
                    left: 20
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#a0a6ad',
                        font: {
                            family: 'Inter'
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#a0a6ad'
                    },
                    grid: {
                        color: '#2d3748'
                    }
                },
                y: {
                    ticks: {
                        color: '#a0a6ad'
                    },
                    grid: {
                        color: '#2d3748'
                    }
                }
            }
        };
    }

    // Initialize all charts
    initializeCharts() {
        this.createTicketTrendChart();
        this.createHealthDistributionChart();
        this.createRevenueTrendChart();
        this.createRevenueBreakdownChart();
        this.createPipelineFunnelChart();
        this.createProjectLifecycleChart();
        this.createRiskValueChart();
    }

    // Ticket Volume Trend Chart
    createTicketTrendChart() {
        const ctx = document.getElementById('ticketTrendChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.ticketTrend) {
            this.charts.ticketTrend.destroy();
        }

        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(51, 181, 229, 0.3)');
        gradient.addColorStop(1, 'rgba(51, 181, 229, 0.05)');

        this.charts.ticketTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [
                    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
                ],
                datasets: [{
                    label: 'Tickets Resolved',
                    data: umbrellarData.trends.ticketVolume,
                    borderColor: '#33b5e5',
                    backgroundColor: gradient,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#33b5e5',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                ...this.defaultOptions,
                plugins: {
                    ...this.defaultOptions.plugins,
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: true,
                        callbacks: {
                            title: function(context) {
                                return `${context[0].label} 2024`;
                            },
                            label: function(context) {
                                return `Tickets Resolved: ${context.parsed.y}`;
                            }
                        }
                    }
                },
                scales: {
                    ...this.defaultOptions.scales,
                    y: {
                        ...this.defaultOptions.scales.y,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Tickets',
                            color: '#a0a6ad'
                        }
                    }
                }
            }
        });
    }

    // Health Distribution Doughnut Chart
    createHealthDistributionChart() {
        const ctx = document.getElementById('healthDistributionChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.healthDistribution) {
            this.charts.healthDistribution.destroy();
        }

        const healthRanges = this.calculateHealthDistribution();

        this.charts.healthDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Excellent (90-100%)', 'Good (80-89%)', 'Fair (70-79%)', 'Poor (<70%)'],
                datasets: [{
                    data: [
                        healthRanges.excellent,
                        healthRanges.good,
                        healthRanges.fair,
                        healthRanges.poor
                    ],
                    backgroundColor: [
                        '#37d400',
                        '#33b5e5',
                        '#ffb357',
                        '#f04438'
                    ],
                    borderWidth: 2,
                    borderColor: '#1f2328',
                    hoverBorderWidth: 3,
                    hoverBorderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#a0a6ad',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed * 100) / total).toFixed(1);
                                return `${context.label}: ${context.parsed} clients (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    // Revenue Trend Chart
    createRevenueTrendChart() {
        const ctx = document.getElementById('revenueTrendChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.revenueTrend) {
            this.charts.revenueTrend.destroy();
        }

        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(55, 212, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(55, 212, 0, 0.05)');

        this.charts.revenueTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [
                    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
                ],
                datasets: [
                    {
                        label: 'Monthly Revenue',
                        data: umbrellarData.trends.revenue,
                        borderColor: '#37d400',
                        backgroundColor: gradient,
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#37d400',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Azure Spend',
                        data: umbrellarData.trends.azureSpend,
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139, 92, 246, 0.1)',
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#8b5cf6',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }
                ]
            },
            options: {
                ...this.defaultOptions,
                plugins: {
                    ...this.defaultOptions.plugins,
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: true,
                        callbacks: {
                            title: function(context) {
                                return `${context[0].label} 2024`;
                            },
                            label: function(context) {
                                const value = new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD'
                                }).format(context.parsed.y);
                                return `${context.dataset.label}: ${value}`;
                            }
                        }
                    }
                },
                scales: {
                    ...this.defaultOptions.scales,
                    y: {
                        ...this.defaultOptions.scales.y,
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Amount (USD)',
                            color: '#a0a6ad'
                        },
                        ticks: {
                            ...this.defaultOptions.scales.y.ticks,
                            callback: function(value) {
                                return new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD',
                                    minimumFractionDigits: 0
                                }).format(value);
                            }
                        }
                    }
                }
            }
        });
    }

    // Calculate health score distribution
    calculateHealthDistribution() {
        const distribution = {
            excellent: 0, // 90-100%
            good: 0,      // 80-89%
            fair: 0,      // 70-79%
            poor: 0       // <70%
        };

        umbrellarData.clients.forEach(client => {
            if (client.healthScore >= 90) {
                distribution.excellent++;
            } else if (client.healthScore >= 80) {
                distribution.good++;
            } else if (client.healthScore >= 70) {
                distribution.fair++;
            } else {
                distribution.poor++;
            }
        });

        return distribution;
    }

    // Update ticket trend chart based on period selection
    updateTicketTrendChart(period) {
        if (!this.charts.ticketTrend) return;

        let data, labels;
        const currentDate = new Date();

        switch(period) {
            case '3m':
                data = umbrellarData.trends.ticketVolume.slice(-3);
                labels = ['3 months ago', '2 months ago', 'Last month'];
                break;
            case '6m':
                data = umbrellarData.trends.ticketVolume.slice(-6);
                labels = this.getLastNMonths(6);
                break;
            default: // 12m
                data = umbrellarData.trends.ticketVolume;
                labels = [
                    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
                ];
        }

        this.charts.ticketTrend.data.labels = labels;
        this.charts.ticketTrend.data.datasets[0].data = data;
        this.charts.ticketTrend.update('active');
    }

    // Helper function to get last N months
    getLastNMonths(n) {
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const currentMonth = new Date().getMonth();
        const result = [];

        for (let i = n - 1; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            result.push(months[monthIndex]);
        }

        return result;
    }

    // Revenue Breakdown Chart (Bar/Doughnut)
    createRevenueBreakdownChart() {
        const ctx = document.getElementById('revenueBreakdownChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.revenueBreakdown) {
            this.charts.revenueBreakdown.destroy();
        }

        // Default to service breakdown
        const serviceData = salesData.revenueBreakdown.revenueByService;

        this.charts.revenueBreakdown = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: serviceData.map(item => item.service),
                datasets: [{
                    data: serviceData.map(item => item.revenue),
                    backgroundColor: [
                        '#33b5e5',
                        '#37d400',
                        '#ffb357',
                        '#f04438',
                        '#8b5cf6',
                        '#06d6a0',
                        '#fb5607'
                    ],
                    borderWidth: 2,
                    borderColor: '#1f2328',
                    hoverBorderWidth: 3,
                    hoverBorderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: '#a0a6ad',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            padding: 12,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(context) {
                                const value = new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD'
                                }).format(context.parsed);
                                const percentage = serviceData[context.dataIndex].percentage;
                                return `${context.label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '50%'
            }
        });
    }

    // Pipeline Funnel Chart
    createPipelineFunnelChart() {
        const ctx = document.getElementById('pipelineFunnelChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.pipelineFunnel) {
            this.charts.pipelineFunnel.destroy();
        }

        const pipelineStages = salesData.salesPipeline.pipelineStages;

        this.charts.pipelineFunnel = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: pipelineStages.map(stage => stage.stage),
                datasets: [{
                    label: 'Deal Count',
                    data: pipelineStages.map(stage => stage.count),
                    backgroundColor: 'rgba(51, 181, 229, 0.7)',
                    borderColor: '#33b5e5',
                    borderWidth: 1,
                    yAxisID: 'y'
                }, {
                    label: 'Pipeline Value',
                    data: pipelineStages.map(stage => stage.value / 1000), // Convert to thousands
                    backgroundColor: 'rgba(55, 212, 0, 0.7)',
                    borderColor: '#37d400',
                    borderWidth: 1,
                    type: 'line',
                    yAxisID: 'y1',
                    tension: 0.4
                }]
            },
            options: {
                ...this.defaultOptions,
                plugins: {
                    ...this.defaultOptions.plugins,
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(context) {
                                if (context.datasetIndex === 0) {
                                    return `${context.dataset.label}: ${context.parsed.y} deals`;
                                } else {
                                    const value = new Intl.NumberFormat('en-US', {
                                        style: 'currency',
                                        currency: 'USD'
                                    }).format(context.parsed.y * 1000);
                                    return `${context.dataset.label}: ${value}`;
                                }
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ...this.defaultOptions.scales.x
                    },
                    y: {
                        ...this.defaultOptions.scales.y,
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Number of Deals',
                            color: '#a0a6ad'
                        }
                    },
                    y1: {
                        ...this.defaultOptions.scales.y,
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Pipeline Value (K)',
                            color: '#a0a6ad'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }

    // Update revenue breakdown chart based on selection
    updateRevenueBreakdownChart(breakdownType) {
        if (!this.charts.revenueBreakdown) return;

        let data, labels;
        
        switch(breakdownType) {
            case 'client':
                data = salesData.revenueBreakdown.mrrByClient;
                labels = data.map(item => item.clientName);
                this.charts.revenueBreakdown.data.labels = labels;
                this.charts.revenueBreakdown.data.datasets[0].data = data.map(item => item.mrr);
                break;
            case 'quarter':
                data = salesData.revenueBreakdown.quarterlyPerformance;
                labels = data.map(item => item.quarter);
                this.charts.revenueBreakdown.data.labels = labels;
                this.charts.revenueBreakdown.data.datasets[0].data = data.map(item => item.revenue);
                break;
            default: // 'service'
                data = salesData.revenueBreakdown.revenueByService;
                labels = data.map(item => item.service);
                this.charts.revenueBreakdown.data.labels = labels;
                this.charts.revenueBreakdown.data.datasets[0].data = data.map(item => item.revenue);
        }
        
        this.charts.revenueBreakdown.update('active');
    }

    // Project Lifecycle Distribution Chart
    createProjectLifecycleChart() {
        const ctx = document.getElementById('projectLifecycleChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.projectLifecycle) {
            this.charts.projectLifecycle.destroy();
        }

        const stageDistribution = jiraData.integrationMetrics.stageDistribution;
        const stages = jiraData.projectLifecycle.filter(stage => stage.stage !== 'On Hold');
        
        this.charts.projectLifecycle = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: stages.map(stage => stage.stage),
                datasets: [{
                    data: stages.map(stage => stageDistribution[stage.stage.toLowerCase()] || 0),
                    backgroundColor: stages.map(stage => stage.color),
                    borderWidth: 2,
                    borderColor: '#1f2328',
                    hoverBorderWidth: 3,
                    hoverBorderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: '#a0a6ad',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            padding: 12,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed * 100) / total).toFixed(1);
                                return `${context.label}: ${context.parsed} projects (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    // Risk vs Value Matrix (Bubble Chart)
    createRiskValueChart() {
        const ctx = document.getElementById('riskValueChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.charts.riskValue) {
            this.charts.riskValue.destroy();
        }

        // Prepare data for bubble chart
        const bubbleData = jiraData.projects.map(project => {
            const riskValue = project.riskLevel === 'High' ? 3 : project.riskLevel === 'Medium' ? 2 : 1;
            const progressHealth = jiraUtils.calculateProjectHealth(project);
            
            return {
                x: project.value / 1000, // Value in thousands
                y: riskValue,
                r: Math.max(8, progressHealth / 5), // Bubble size based on health
                projectName: project.projectName,
                client: project.clientName,
                health: progressHealth,
                riskLevel: project.riskLevel
            };
        });

        this.charts.riskValue = new Chart(ctx, {
            type: 'bubble',
            data: {
                datasets: [{
                    label: 'Projects',
                    data: bubbleData,
                    backgroundColor: bubbleData.map(item => {
                        if (item.riskLevel === 'High') return 'rgba(240, 68, 56, 0.6)';
                        if (item.riskLevel === 'Medium') return 'rgba(255, 179, 87, 0.6)';
                        return 'rgba(55, 212, 0, 0.6)';
                    }),
                    borderColor: bubbleData.map(item => {
                        if (item.riskLevel === 'High') return '#f04438';
                        if (item.riskLevel === 'Medium') return '#ffb357';
                        return '#37d400';
                    }),
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1f2328',
                        titleColor: '#ffffff',
                        bodyColor: '#a0a6ad',
                        borderColor: '#2d3748',
                        borderWidth: 1,
                        cornerRadius: 6,
                        callbacks: {
                            title: function(context) {
                                const point = context[0].raw;
                                return point.projectName;
                            },
                            label: function(context) {
                                const point = context.raw;
                                return [
                                    `Client: ${point.client}`,
                                    `Value: $${point.x}K`,
                                    `Risk: ${point.riskLevel}`,
                                    `Health Score: ${point.health}%`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ...this.defaultOptions.scales.x,
                        title: {
                            display: true,
                            text: 'Project Value (K USD)',
                            color: '#a0a6ad'
                        },
                        ticks: {
                            ...this.defaultOptions.scales.x.ticks,
                            callback: function(value) {
                                return '$' + value + 'K';
                            }
                        }
                    },
                    y: {
                        ...this.defaultOptions.scales.y,
                        title: {
                            display: true,
                            text: 'Risk Level',
                            color: '#a0a6ad'
                        },
                        min: 0,
                        max: 4,
                        ticks: {
                            ...this.defaultOptions.scales.y.ticks,
                            stepSize: 1,
                            callback: function(value) {
                                const riskLabels = ['', 'Low', 'Medium', 'High'];
                                return riskLabels[value] || '';
                            }
                        }
                    }
                }
            }
        });
    }

    // Create mini charts for client cards (sparklines)
    createClientSparkline(canvasId, data, color = '#33b5e5') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array.from({length: data.length}, (_, i) => i),
                datasets: [{
                    data: data,
                    borderColor: color,
                    backgroundColor: `${color}20`,
                    borderWidth: 1,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false
                    }
                },
                elements: {
                    point: {
                        radius: 0
                    }
                },
                interaction: {
                    intersect: false
                }
            }
        });
    }

    // Destroy all charts (useful for cleanup)
    destroyAllCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        });
        this.charts = {};
    }

    // Refresh all charts with new data
    refreshCharts() {
        this.destroyAllCharts();
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
    }
}

// Initialize chart manager
const chartManager = new ChartManager();