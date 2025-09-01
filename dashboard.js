// Umbrellar MSP Dashboard - Main JavaScript Controller
// Handles all dashboard functionality, view switching, and interactivity

class UmbrellarDashboard {
    constructor() {
        this.currentView = 'service-delivery';
        this.selectedClient = null;
        this.filters = {
            status: 'all',
            search: ''
        };
        this.init();
    }

    init() {
        this.updateLastUpdated();
        this.setupEventListeners();
        this.populateMetrics();
        this.renderClientGrid();
        this.renderSalesView();
        this.renderDetailedPipeline();
        this.renderProjectsView();
        this.renderGanttChart();
        this.initializeCharts();
        this.showSystemAlerts();
        
        // Set up periodic updates
        setInterval(() => {
            this.updateLastUpdated();
            this.simulateRealTimeUpdates();
        }, 30000); // Update every 30 seconds
    }

    setupEventListeners() {
        // View switching
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchView(e.target.dataset.view);
            });
        });

        // Client search and filtering
        const searchInput = document.getElementById('clientSearch');
        const statusFilter = document.getElementById('statusFilter');
        const ticketPeriod = document.getElementById('ticketPeriod');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filters.search = e.target.value.toLowerCase();
                this.renderClientGrid();
            });
        }

        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filters.status = e.target.value;
                this.renderClientGrid();
            });
        }

        if (ticketPeriod) {
            ticketPeriod.addEventListener('change', (e) => {
                chartManager.updateTicketTrendChart(e.target.value);
            });
        }

        // Revenue breakdown chart control
        const revenueBreakdown = document.getElementById('revenueBreakdown');
        if (revenueBreakdown) {
            revenueBreakdown.addEventListener('change', (e) => {
                chartManager.updateRevenueBreakdownChart(e.target.value);
            });
        }

        // Project filters
        const stageFilter = document.getElementById('stageFilter');
        const riskFilter = document.getElementById('riskFilter');

        if (stageFilter) {
            stageFilter.addEventListener('change', (e) => {
                this.renderProjectsView();
            });
        }

        if (riskFilter) {
            riskFilter.addEventListener('change', (e) => {
                this.renderProjectsView();
            });
        }

        // Modal controls
        const modal = document.getElementById('clientModal');
        const closeModal = document.getElementById('closeModal');

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeClientModal();
            });
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeClientModal();
                }
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeClientModal();
            }
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.switchView('service-delivery');
                        break;
                    case '2':
                        e.preventDefault();
                        this.switchView('sales');
                        break;
                }
            }
        });
    }

    switchView(viewName) {
        // Update active button
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${viewName}"]`).classList.add('active');

        // Switch views
        document.querySelectorAll('.dashboard-view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(`${viewName}-view`).classList.add('active');

        this.currentView = viewName;

        // Initialize charts for the current view
        setTimeout(() => {
            chartManager.initializeCharts();
        }, 100);
    }

    populateMetrics() {
        // Service Delivery Metrics
        const activeClientsEl = document.getElementById('activeClients');
        const avgHealthScoreEl = document.getElementById('avgHealthScore');
        const openTicketsEl = document.getElementById('openTickets');
        const slaComplianceEl = document.getElementById('slaCompliance');

        if (activeClientsEl) {
            activeClientsEl.textContent = dataUtils.getClientsByStatus('active').length;
        }
        if (avgHealthScoreEl) {
            avgHealthScoreEl.textContent = `${dataUtils.getAverageHealthScore()}%`;
        }
        if (openTicketsEl) {
            const totalOpenTickets = umbrellarData.clients.reduce((sum, client) => sum + client.tickets.open, 0);
            openTicketsEl.textContent = totalOpenTickets;
        }
        if (slaComplianceEl) {
            slaComplianceEl.textContent = `${umbrellarData.mspMetrics.overallSLA}%`;
        }

        // Azure Portfolio Metrics
        const azureServiceHealthEl = document.getElementById('azureServiceHealth');
        const azureSecurityScoreEl = document.getElementById('azureSecurityScore');
        const azureCostOptimizationEl = document.getElementById('azureCostOptimization');
        const azureResourceHealthEl = document.getElementById('azureResourceHealth');

        if (azureServiceHealthEl && umbrellarData.mspMetrics.azurePortfolioMetrics) {
            azureServiceHealthEl.textContent = `${umbrellarData.mspMetrics.azurePortfolioMetrics.averageServiceHealth}%`;
        }
        if (azureSecurityScoreEl && umbrellarData.mspMetrics.azurePortfolioMetrics) {
            azureSecurityScoreEl.textContent = `${umbrellarData.mspMetrics.azurePortfolioMetrics.averageSecurityScore}%`;
        }
        if (azureCostOptimizationEl && umbrellarData.mspMetrics.azurePortfolioMetrics) {
            azureCostOptimizationEl.textContent = `${umbrellarData.mspMetrics.azurePortfolioMetrics.totalCostOptimizationPotential}%`;
        }
        if (azureResourceHealthEl && umbrellarData.mspMetrics.azurePortfolioMetrics) {
            azureResourceHealthEl.textContent = `${umbrellarData.mspMetrics.azurePortfolioMetrics.averageResourceHealth}%`;
        }

        // Sales Metrics
        const mrrEl = document.getElementById('mrr');
        const acvEl = document.getElementById('acv');
        const pipelineValueEl = document.getElementById('pipelineValue');
        const retentionRateEl = document.getElementById('retentionRate');

        if (mrrEl) {
            mrrEl.textContent = `$${umbrellarData.mspMetrics.monthlyRecurringRevenue.toLocaleString()}`;
        }
        if (acvEl) {
            acvEl.textContent = `$${umbrellarData.mspMetrics.totalRevenue.toLocaleString()}`;
        }
        if (pipelineValueEl) {
            const totalPipeline = umbrellarData.salesPipeline.reduce((sum, item) => sum + item.value, 0);
            pipelineValueEl.textContent = `$${totalPipeline.toLocaleString()}`;
        }
        if (retentionRateEl) {
            retentionRateEl.textContent = '94%';
        }
    }

    renderClientGrid() {
        const clientGrid = document.getElementById('clientGrid');
        if (!clientGrid) return;

        let filteredClients = umbrellarData.clients;

        // Apply status filter
        if (this.filters.status !== 'all') {
            filteredClients = filteredClients.filter(client => client.status === this.filters.status);
        }

        // Apply search filter
        if (this.filters.search) {
            filteredClients = filteredClients.filter(client => 
                client.name.toLowerCase().includes(this.filters.search) ||
                client.industry.toLowerCase().includes(this.filters.search)
            );
        }

        clientGrid.innerHTML = filteredClients.map(client => this.createClientCard(client)).join('');

        // Add click event listeners to client cards
        clientGrid.querySelectorAll('.client-card').forEach(card => {
            card.addEventListener('click', () => {
                const clientId = parseInt(card.dataset.clientId);
                this.showClientDetails(clientId);
            });
        });
    }

    createClientCard(client) {
        const statusClass = `status-${client.status}`;
        const healthClass = this.getHealthClass(client.healthScore);
        
        return `
            <div class="client-card" data-client-id="${client.id}">
                <div class="client-card-header">
                    <div class="client-info">
                        <h3>${client.name}</h3>
                        <div class="industry">${client.industry}</div>
                    </div>
                    <div class="client-status ${statusClass}">
                        ${this.formatStatus(client.status)}
                    </div>
                </div>
                
                <div class="client-metrics">
                    <div class="client-metric">
                        <div class="value">$${client.contractValue.toLocaleString()}</div>
                        <div class="label">Annual Value</div>
                    </div>
                    <div class="client-metric">
                        <div class="value">${client.tickets.open}</div>
                        <div class="label">Open Tickets</div>
                    </div>
                </div>
                
                <div class="health-score">
                    <div class="label">Health Score</div>
                    <div class="health-bar">
                        <div class="health-fill ${healthClass}" style="width: ${client.healthScore}%"></div>
                        <div class="health-percentage">${client.healthScore}%</div>
                    </div>
                </div>
                
                <div class="client-services">
                    ${client.services.map(service => 
                        `<span class="service-tag">${service}</span>`
                    ).join('')}
                </div>
            </div>
        `;
    }

    getHealthClass(score) {
        if (score >= 90) return 'health-excellent';
        if (score >= 80) return 'health-good';
        if (score >= 70) return 'health-warning';
        return 'health-poor';
    }

    formatStatus(status) {
        return status.replace('_', ' ').toUpperCase();
    }

    showClientDetails(clientId) {
        const client = umbrellarData.clients.find(c => c.id === clientId);
        if (!client) return;

        this.selectedClient = client;
        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = client.name;
        modalBody.innerHTML = this.createClientDetailView(client);

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    createClientDetailView(client) {
        const renewalDate = new Date(client.renewalDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const startDate = new Date(client.startDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        return `
            <div class="client-detail-grid">
                <div class="detail-section">
                    <h3>Contract Information</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Annual Contract Value:</label>
                            <span>$${client.contractValue.toLocaleString()}</span>
                        </div>
                        <div class="detail-item">
                            <label>Start Date:</label>
                            <span>${startDate}</span>
                        </div>
                        <div class="detail-item">
                            <label>Renewal Date:</label>
                            <span>${renewalDate}</span>
                        </div>
                        <div class="detail-item">
                            <label>Status:</label>
                            <span class="status-badge status-${client.status}">${this.formatStatus(client.status)}</span>
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h3>Azure Environment</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Subscription ID:</label>
                            <span>${client.azureSubscription}</span>
                        </div>
                        <div class="detail-item">
                            <label>Resource Groups:</label>
                            <span>${client.resourceGroups}</span>
                        </div>
                        <div class="detail-item">
                            <label>Virtual Machines:</label>
                            <span>${client.vms}</span>
                        </div>
                        <div class="detail-item">
                            <label>Databases:</label>
                            <span>${client.databases}</span>
                        </div>
                        <div class="detail-item">
                            <label>Storage:</label>
                            <span>${client.storageGB.toLocaleString()} GB</span>
                        </div>
                        <div class="detail-item">
                            <label>Monthly Spend:</label>
                            <span>$${client.monthlySpend.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                ${client.azureHealth ? `
                <div class="detail-section">
                    <h3>Azure Health Metrics</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Service Health:</label>
                            <span class="metric-good">${client.azureHealth.serviceHealth}%</span>
                        </div>
                        <div class="detail-item">
                            <label>Resource Health:</label>
                            <span class="metric-good">${client.azureHealth.resourceHealth}%</span>
                        </div>
                        <div class="detail-item">
                            <label>Advisor Score:</label>
                            <span class="${client.azureHealth.advisorScore >= 85 ? 'metric-good' : 'metric-warning'}">${client.azureHealth.advisorScore}%</span>
                        </div>
                        <div class="detail-item">
                            <label>Security Score:</label>
                            <span class="${client.azureHealth.securityScore >= 90 ? 'metric-good' : 'metric-warning'}">${client.azureHealth.securityScore}%</span>
                        </div>
                        <div class="detail-item">
                            <label>Cost Optimization:</label>
                            <span class="${client.azureHealth.costOptimizationPotential <= 15 ? 'metric-good' : 'metric-warning'}">${client.azureHealth.costOptimizationPotential}% potential savings</span>
                        </div>
                    </div>
                </div>
                ` : ''}

                <div class="detail-section">
                    <h3>Service Level Performance</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Health Score:</label>
                            <span class="health-score-badge ${this.getHealthClass(client.healthScore)}">${client.healthScore}%</span>
                        </div>
                        <div class="detail-item">
                            <label>SLA Target:</label>
                            <span>${client.sla.target}%</span>
                        </div>
                        <div class="detail-item">
                            <label>SLA Actual:</label>
                            <span>${client.sla.actual}%</span>
                        </div>
                        <div class="detail-item">
                            <label>Incidents (Last 30 days):</label>
                            <span>${client.sla.incidents}</span>
                        </div>
                        <div class="detail-item">
                            <label>Avg Resolution Time:</label>
                            <span>${client.tickets.avgResolutionTime} hours</span>
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h3>Support Metrics</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Open Tickets:</label>
                            <span class="${client.tickets.open > 3 ? 'metric-warning' : 'metric-good'}">${client.tickets.open}</span>
                        </div>
                        <div class="detail-item">
                            <label>Resolved Tickets:</label>
                            <span>${client.tickets.resolved}</span>
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h3>Key Contacts</h3>
                    <div class="detail-items">
                        <div class="detail-item">
                            <label>Primary Contact:</label>
                            <span>${client.contacts.primary}</span>
                        </div>
                        <div class="detail-item">
                            <label>Billing Contact:</label>
                            <span>${client.contacts.billing}</span>
                        </div>
                    </div>
                </div>

                <div class="detail-section full-width">
                    <h3>Services</h3>
                    <div class="services-list">
                        ${client.services.map(service => 
                            `<span class="service-tag large">${service}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>

            <style>
                .client-detail-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                }
                .detail-section {
                    background: var(--primary-bg);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 1.5rem;
                }
                .detail-section.full-width {
                    grid-column: 1 / -1;
                }
                .detail-section h3 {
                    color: var(--text-primary);
                    font-size: 1.1rem;
                    margin-bottom: 1rem;
                    padding-bottom: 0.5rem;
                    border-bottom: 1px solid var(--border-color);
                }
                .detail-items {
                    display: flex;
                    flex-direction: column;
                    gap: 0.8rem;
                }
                .detail-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .detail-item label {
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                }
                .detail-item span {
                    color: var(--text-primary);
                    font-weight: 500;
                }
                .status-badge {
                    padding: 0.2rem 0.6rem;
                    border-radius: 12px;
                    font-size: 0.7rem;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                .health-score-badge {
                    padding: 0.2rem 0.6rem;
                    border-radius: 12px;
                    font-size: 0.8rem;
                    font-weight: 600;
                }
                .metric-warning { color: var(--warning); }
                .metric-good { color: var(--success); }
                .services-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
                .service-tag.large {
                    padding: 0.5rem 1rem;
                    font-size: 0.9rem;
                }
            </style>
        `;
    }

    closeClientModal() {
        const modal = document.getElementById('clientModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.selectedClient = null;
    }

    renderSalesView() {
        this.renderPipeline();
        this.renderRenewalGrid();
    }

    renderDetailedPipeline() {
        const pipelineGrid = document.getElementById('pipelineDetailedGrid');
        if (!pipelineGrid) return;

        pipelineGrid.innerHTML = salesData.salesPipeline.detailedProspects.map(prospect => `
            <div class="pipeline-detailed-card" data-prospect-id="${prospect.id}">
                <div class="pipeline-card-header">
                    <div>
                        <div class="pipeline-card-title">${prospect.prospect}</div>
                        <div class="pipeline-card-industry">${prospect.industry}</div>
                    </div>
                    <div class="pipeline-stage-badge">${prospect.stage}</div>
                </div>
                
                <div class="pipeline-value-large">$${prospect.value.toLocaleString()}</div>
                
                <div class="pipeline-details-grid">
                    <div class="pipeline-detail-item">
                        <div class="pipeline-detail-label">Probability</div>
                        <div class="pipeline-detail-value">${prospect.probability}%</div>
                    </div>
                    <div class="pipeline-detail-item">
                        <div class="pipeline-detail-label">Days in Stage</div>
                        <div class="pipeline-detail-value">${prospect.daysInStage}</div>
                    </div>
                    <div class="pipeline-detail-item">
                        <div class="pipeline-detail-label">Sales Rep</div>
                        <div class="pipeline-detail-value">${prospect.salesRep}</div>
                    </div>
                    <div class="pipeline-detail-item">
                        <div class="pipeline-detail-label">Expected Close</div>
                        <div class="pipeline-detail-value">${new Date(prospect.expectedClose).toLocaleDateString()}</div>
                    </div>
                </div>
                
                <div class="pipeline-progress-bar">
                    <div class="pipeline-progress-fill" style="width: ${prospect.probability}%"></div>
                </div>
                
                <div class="pipeline-next-action">
                    <div class="pipeline-next-action-title">Next Action</div>
                    <div class="pipeline-next-action-text">${prospect.nextAction}</div>
                </div>
            </div>
        `).join('');

        // Add click event listeners for detailed view
        pipelineGrid.querySelectorAll('.pipeline-detailed-card').forEach(card => {
            card.addEventListener('click', () => {
                const prospectId = parseInt(card.dataset.prospectId);
                this.showProspectDetails(prospectId);
            });
        });
    }

    showProspectDetails(prospectId) {
        const prospect = salesData.salesPipeline.detailedProspects.find(p => p.id === prospectId);
        if (!prospect) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${prospect.prospect} - Sales Opportunity`;
        modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Opportunity Overview</h3>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Deal Value:</span><span style="color: var(--text-primary); font-weight: 500;">$${prospect.value.toLocaleString()}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Probability:</span><span style="color: var(--text-primary); font-weight: 500;">${prospect.probability}%</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Days in Pipeline:</span><span style="color: var(--text-primary); font-weight: 500;">${prospect.totalDaysInPipeline}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Expected Close:</span><span style="color: var(--text-primary); font-weight: 500;">${new Date(prospect.expectedClose).toLocaleDateString()}</span></div>
                    </div>
                </div>
                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Contact & Sales Info</h3>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Contact:</span><span style="color: var(--text-primary); font-weight: 500;">${prospect.contact}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Sales Rep:</span><span style="color: var(--text-primary); font-weight: 500;">${prospect.salesRep}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Source:</span><span style="color: var(--text-primary); font-weight: 500;">${prospect.source}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Budget Range:</span><span style="color: var(--text-primary); font-weight: 500;">$${prospect.budget_range}</span></div>
                    </div>
                </div>
                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Services Needed</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${prospect.services.map(service => `<span style="background: rgba(51, 181, 229, 0.1); color: var(--accent-blue); padding: 0.3rem 0.8rem; border-radius: 12px; font-size: 0.8rem; border: 1px solid rgba(51, 181, 229, 0.2);">${service}</span>`).join('')}
                    </div>
                </div>
                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Pain Points</h3>
                    <ul style="color: var(--text-secondary); margin-left: 1rem;">
                        ${prospect.pain_points.map(point => `<li style="margin-bottom: 0.5rem;">${point}</li>`).join('')}
                    </ul>
                </div>
                <div style="grid-column: 1 / -1; background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Next Action</h3>
                    <div style="background: rgba(51, 181, 229, 0.1); border: 1px solid rgba(51, 181, 229, 0.2); border-radius: 6px; padding: 1rem;">
                        <strong style="color: var(--text-primary);">${prospect.nextAction}</strong>
                        <div style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">Due: ${new Date(prospect.nextActionDate).toLocaleDateString()}</div>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    renderProjectsView() {
        console.log('Rendering projects view...');
        try {
            this.updateProjectMetrics();
        } catch (error) {
            console.error('Error updating project metrics:', error);
        }
        
        try {
            this.renderProjectsGrid();
        } catch (error) {
            console.error('Error rendering projects grid:', error);
        }
        
        try {
            this.renderTeamWorkload();
        } catch (error) {
            console.error('Error rendering team workload:', error);
        }
        
        // Add delay to ensure DOM is ready
        setTimeout(() => {
            console.log('Rendering Gantt chart...');
            this.renderGanttChart();
        }, 100);
        
        setTimeout(() => {
            console.log('Rendering portfolio overview...');
            this.renderPortfolioOverview();
        }, 200);
    }

    updateProjectMetrics() {
        try {
            // Check if jiraData is available
            if (typeof jiraData === 'undefined') {
                console.error('jiraData not available for metrics update');
                return;
            }

            console.log('Updating project metrics...');

            // Update JIRA sync status
            const jiraLastSync = document.getElementById('jiraLastSync');
            if (jiraLastSync && jiraData.connection) {
                jiraLastSync.textContent = new Date(jiraData.connection.lastSync).toLocaleTimeString();
            }

            // Update project metrics
            const activeProjects = document.getElementById('activeProjects');
            const budgetUtilization = document.getElementById('budgetUtilization');
            const teamUtilization = document.getElementById('teamUtilization');

            if (activeProjects && jiraData.integrationMetrics) {
                activeProjects.textContent = jiraData.integrationMetrics.activeProjects || 0;
            }

            if (budgetUtilization && jiraData.integrationMetrics) {
                const utilization = jiraData.integrationMetrics.totalValue > 0 
                    ? Math.round((jiraData.integrationMetrics.budgetUtilized / jiraData.integrationMetrics.totalValue) * 100)
                    : 0;
                budgetUtilization.textContent = `${utilization}%`;
            }

            if (teamUtilization) {
                try {
                    const teamUtil = jiraUtils.getTeamUtilization();
                    teamUtilization.textContent = `${teamUtil}%`;
                } catch (utilError) {
                    console.error('Error calculating team utilization:', utilError);
                    teamUtilization.textContent = '85%'; // Fallback value
                }
            }

            console.log('Project metrics updated successfully');
        } catch (error) {
            console.error('Error updating project metrics:', error);
        }
    }

    renderProjectsGrid() {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) {
            console.error('Projects grid element not found');
            return;
        }

        try {
            // Check if jiraData is available
            if (typeof jiraData === 'undefined' || !jiraData.projects) {
                console.error('jiraData or jiraData.projects not available');
                projectsGrid.innerHTML = '<div class="error-message">Project data not available. Please check if jira-integration.js is loaded.</div>';
                return;
            }

            console.log('Rendering projects grid with', jiraData.projects.length, 'projects');

            // Apply filters
            const stageFilter = document.getElementById('stageFilter')?.value || 'all';
            const riskFilter = document.getElementById('riskFilter')?.value || 'all';

            let filteredProjects = jiraData.projects;

            if (stageFilter !== 'all') {
                filteredProjects = filteredProjects.filter(project => 
                    project.currentStage.toLowerCase() === stageFilter.toLowerCase()
                );
            }

            if (riskFilter !== 'all') {
                filteredProjects = filteredProjects.filter(project => 
                    project.riskLevel.toLowerCase() === riskFilter.toLowerCase()
                );
            }

            console.log('Filtered to', filteredProjects.length, 'projects');

            if (filteredProjects.length === 0) {
                projectsGrid.innerHTML = '<div class="no-data-message">No projects match the current filters.</div>';
                return;
            }

            projectsGrid.innerHTML = filteredProjects.map(project => {
                try {
                    return this.createProjectCard(project);
                } catch (cardError) {
                    console.error('Error creating project card:', cardError, project);
                    return `<div class="error-card">Error rendering project: ${project.projectName || project.id}</div>`;
                }
            }).join('');

            // Add click event listeners
            projectsGrid.querySelectorAll('.project-card').forEach(card => {
                card.addEventListener('click', () => {
                    const projectId = card.dataset.projectId;
                    this.showJiraProjectDetails(projectId);
                });
            });
        } catch (error) {
            console.error('Error in renderProjectsGrid:', error);
            projectsGrid.innerHTML = `<div class="error-message">Error rendering projects: ${error.message}</div>`;
        }
    }

    createProjectCard(project) {
        const health = jiraUtils.calculateProjectHealth(project);
        const progressClass = health >= 80 ? 'progress-excellent' : health >= 60 ? 'progress-good' : health >= 40 ? 'progress-warning' : 'progress-poor';
        const riskClass = `risk-${project.riskLevel.toLowerCase()}`;
        const stageClass = `stage-${project.currentStage.toLowerCase().replace(' ', '')}`;

        const budgetUsedPercentage = (project.budgetUsed / project.value) * 100;
        const aiInsight = project.aiInsights.reasoning[0] || "Project monitoring in progress";

        return `
            <div class="project-card" data-project-id="${project.id}">
                <div class="project-risk-indicator ${riskClass}"></div>
                
                <div class="project-card-header">
                    <div>
                        <div class="project-title">${project.projectName}</div>
                        <div class="project-client">${project.clientName}</div>
                    </div>
                    <div class="project-stage-badge ${stageClass}">${project.currentStage}</div>
                </div>

                <div class="project-value">$${project.value.toLocaleString()}</div>

                <div class="project-progress">
                    <div class="project-progress-label">
                        <span>Progress</span>
                        <span>${project.progress}%</span>
                    </div>
                    <div class="project-progress-bar">
                        <div class="project-progress-fill ${progressClass}" style="width: ${project.progress}%"></div>
                    </div>
                </div>

                <div class="project-details-grid">
                    <div class="project-detail-item">
                        <div class="project-detail-label">Budget Used</div>
                        <div class="project-detail-value">$${project.budgetUsed.toLocaleString()} (${Math.round(budgetUsedPercentage)}%)</div>
                    </div>
                    <div class="project-detail-item">
                        <div class="project-detail-label">End Date</div>
                        <div class="project-detail-value">${new Date(project.plannedEndDate).toLocaleDateString()}</div>
                    </div>
                    <div class="project-detail-item">
                        <div class="project-detail-label">PM</div>
                        <div class="project-detail-value">${project.projectManager}</div>
                    </div>
                    <div class="project-detail-item">
                        <div class="project-detail-label">Health Score</div>
                        <div class="project-detail-value">${health}%</div>
                    </div>
                </div>

                <div class="project-ai-insight">
                    <div class="ai-insight-header">
                        <i class="fas fa-robot"></i>
                        AI Insight
                    </div>
                    <div class="ai-insight-text">${aiInsight}</div>
                </div>
            </div>
        `;
    }

    renderTeamWorkload() {
        const teamWorkloadGrid = document.getElementById('teamWorkloadGrid');
        if (!teamWorkloadGrid) {
            console.error('Team workload grid element not found');
            return;
        }

        try {
            // Check if jiraData is available
            if (typeof jiraData === 'undefined' || !jiraData.integrationMetrics || !jiraData.integrationMetrics.teamWorkload) {
                console.error('jiraData.integrationMetrics.teamWorkload not available');
                teamWorkloadGrid.innerHTML = '<div class="error-message">Team workload data not available.</div>';
                return;
            }

            console.log('Rendering team workload with', jiraData.integrationMetrics.teamWorkload.length, 'team members');

            teamWorkloadGrid.innerHTML = jiraData.integrationMetrics.teamWorkload.map(member => {
                try {
                    return `
                        <div class="team-member-card">
                            <div class="team-member-header">
                                <div class="team-member-name">${member.name}</div>
                                <div class="capacity-indicator capacity-${member.capacity.toLowerCase()}">${member.capacity}</div>
                            </div>

                            <div class="utilization-chart">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem; font-size: 0.9rem;">
                                    <span>Utilization</span>
                                    <span>${member.utilization}%</span>
                                </div>
                                <div class="utilization-bar">
                                    <div class="utilization-fill ${member.utilization > 90 ? 'utilization-over' : member.utilization > 80 ? 'utilization-high' : 'utilization-normal'}" 
                                         style="width: ${Math.min(member.utilization, 100)}%"></div>
                                </div>
                            </div>

                            <div class="team-workload-details">
                                <span>${member.activeProjects} Projects</span>
                                <span>${member.completedTasks}/${member.totalTasks} Tasks</span>
                            </div>
                        </div>
                    `;
                } catch (memberError) {
                    console.error('Error creating team member card:', memberError, member);
                    return `<div class="error-card">Error rendering team member: ${member.name || 'Unknown'}</div>`;
                }
            }).join('');
        } catch (error) {
            console.error('Error in renderTeamWorkload:', error);
            teamWorkloadGrid.innerHTML = `<div class="error-message">Error rendering team workload: ${error.message}</div>`;
        }
    }

    showProjectDetails(projectId) {
        const project = jiraData.projects.find(p => p.id === projectId);
        if (!project) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${project.projectName} - Project Details`;
        modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Project Overview</h3>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Value:</span><span style="color: var(--text-primary); font-weight: 500;">$${project.value.toLocaleString()}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Progress:</span><span style="color: var(--text-primary); font-weight: 500;">${project.progress}%</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Stage:</span><span style="color: var(--text-primary); font-weight: 500;">${project.currentStage}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Risk Level:</span><span style="color: var(--text-primary); font-weight: 500;">${project.riskLevel}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Health Score:</span><span style="color: var(--text-primary); font-weight: 500;">${jiraUtils.calculateProjectHealth(project)}%</span></div>
                    </div>
                </div>

                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">JIRA Integration</h3>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Project Key:</span><span style="color: var(--text-primary); font-weight: 500;">${project.jiraProjectKey}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Total Issues:</span><span style="color: var(--text-primary); font-weight: 500;">${project.issuesCount.total}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">In Progress:</span><span style="color: var(--text-primary); font-weight: 500;">${project.issuesCount.inProgress}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Completed:</span><span style="color: var(--text-primary); font-weight: 500;">${project.issuesCount.done}</span></div>
                        <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Blocked:</span><span style="color: ${project.issuesCount.blocked > 0 ? 'var(--error)' : 'var(--text-primary)'}; font-weight: 500;">${project.issuesCount.blocked}</span></div>
                    </div>
                </div>

                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">AI Assessment</h3>
                    <div style="margin-bottom: 1rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <i class="fas fa-robot" style="color: var(--accent-blue);"></i>
                            <strong style="color: var(--text-primary);">Overall Health: ${project.aiInsights.overallHealth}</strong>
                        </div>
                        <div style="font-size: 0.9rem; color: var(--text-secondary);">Confidence: ${project.aiInsights.confidence}%</div>
                    </div>
                    <div style="font-size: 0.9rem; line-height: 1.4; color: var(--text-primary);">
                        ${project.aiInsights.reasoning.slice(0, 2).map(reason => `<div style="margin-bottom: 0.5rem;">• ${reason}</div>`).join('')}
                    </div>
                </div>

                <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Risk Factors</h3>
                    ${project.riskFactors.map(risk => `
                        <div style="background: rgba(240, 68, 56, 0.1); border: 1px solid rgba(240, 68, 56, 0.2); border-radius: 6px; padding: 0.8rem; margin-bottom: 0.8rem;">
                            <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.3rem;">${risk.factor} (${risk.severity})</div>
                            <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${risk.impact}</div>
                            <div style="font-size: 0.8rem; color: var(--accent-blue);"><strong>Mitigation:</strong> ${risk.mitigation}</div>
                        </div>
                    `).join('')}
                </div>

                <div style="grid-column: 1 / -1; background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Recent JIRA Activity</h3>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        ${project.recentActivities.map(activity => `
                            <div style="display: flex; justify-content: space-between; align-items: center; background: var(--card-bg); padding: 0.8rem; border-radius: 6px;">
                                <div>
                                    <div style="font-weight: 500; color: var(--text-primary);">${activity.action}: ${activity.item}</div>
                                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${activity.user} • ${activity.type}</div>
                                </div>
                                <div style="font-size: 0.8rem; color: var(--text-secondary);">${new Date(activity.date).toLocaleDateString()}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    renderPipeline() {
        const pipelineContainer = document.getElementById('pipelineContainer');
        if (!pipelineContainer) return;

        pipelineContainer.innerHTML = umbrellarData.salesPipeline.map(item => `
            <div class="pipeline-item">
                <div class="pipeline-header">
                    <span class="pipeline-company">${item.prospect}</span>
                    <span class="pipeline-value">$${item.value.toLocaleString()}</span>
                </div>
                <div class="pipeline-details">
                    <div><strong>Industry:</strong> ${item.industry}</div>
                    <div><strong>Stage:</strong> <span class="pipeline-stage">${item.stage}</span></div>
                    <div><strong>Probability:</strong> ${item.probability}%</div>
                    <div><strong>Expected Close:</strong> ${new Date(item.expectedClose).toLocaleDateString()}</div>
                </div>
                <div style="margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-secondary);">
                    Contact: ${item.contact}
                </div>
            </div>
        `).join('');
    }

    renderRenewalGrid() {
        const renewalGrid = document.getElementById('renewalGrid');
        if (!renewalGrid) return;

        const renewalClients = dataUtils.getClientsByRenewalDate(90);
        
        renewalGrid.innerHTML = renewalClients.map(client => {
            const renewalDate = new Date(client.renewalDate);
            const daysUntilRenewal = Math.ceil((renewalDate - new Date()) / (1000 * 60 * 60 * 24));
            const urgencyClass = daysUntilRenewal <= 30 ? 'renewal-urgent' : 'renewal-warning';
            
            return `
                <div class="renewal-card ${urgencyClass}">
                    <h4>${client.name}</h4>
                    <div class="renewal-details">
                        <div><strong>Contract Value:</strong> $${client.contractValue.toLocaleString()}</div>
                        <div><strong>Renewal Date:</strong> ${renewalDate.toLocaleDateString()}</div>
                        <div><strong>Days Remaining:</strong> ${daysUntilRenewal}</div>
                        <div><strong>Health Score:</strong> ${client.healthScore}%</div>
                        <div><strong>Risk Level:</strong> ${client.status === 'at_risk' ? 'High' : 'Low'}</div>
                    </div>
                    <div style="margin-top: 1rem;">
                        <strong>Primary Contact:</strong> ${client.contacts.primary}
                    </div>
                </div>
            `;
        }).join('');
    }

    initializeCharts() {
        setTimeout(() => {
            chartManager.initializeCharts();
        }, 100);
    }

    updateLastUpdated() {
        const lastUpdatedEl = document.getElementById('lastUpdated');
        if (lastUpdatedEl) {
            lastUpdatedEl.textContent = new Date().toLocaleTimeString();
        }
    }

    simulateRealTimeUpdates() {
        // Simulate minor changes in metrics
        const openTicketsEl = document.getElementById('openTickets');
        if (openTicketsEl && Math.random() < 0.3) {
            const currentValue = parseInt(openTicketsEl.textContent);
            const change = Math.random() < 0.5 ? -1 : 1;
            const newValue = Math.max(0, currentValue + change);
            openTicketsEl.textContent = newValue;
            
            // Show alert for significant changes
            if (Math.abs(change) > 0) {
                this.showAlert(
                    change > 0 ? 'warning' : 'info',
                    `Ticket count updated: ${newValue} open tickets`,
                    3000
                );
            }
        }
    }

    showAlert(type, message, duration = 5000) {
        const alertContainer = document.getElementById('alertContainer');
        if (!alertContainer) return;

        const alertId = Date.now();
        const alertEl = document.createElement('div');
        alertEl.className = `alert alert-${type}`;
        alertEl.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.2rem;">&times;</button>
            </div>
        `;

        alertContainer.appendChild(alertEl);

        setTimeout(() => {
            if (alertEl && alertEl.parentNode) {
                alertEl.remove();
            }
        }, duration);
    }

    showSystemAlerts() {
        // Show some initial system alerts
        setTimeout(() => {
            this.showAlert('info', 'Dashboard loaded successfully. All systems operational.', 4000);
        }, 1000);

        setTimeout(() => {
            const atRiskClients = dataUtils.getClientsByStatus('at_risk').length;
            if (atRiskClients > 0) {
                this.showAlert('warning', `${atRiskClients} client${atRiskClients === 1 ? '' : 's'} marked as at-risk. Review recommended.`, 6000);
            }
        }, 3000);

        setTimeout(() => {
            const renewalsDue = dataUtils.getClientsByRenewalDate(30).length;
            if (renewalsDue > 0) {
                this.showAlert('warning', `${renewalsDue} contract${renewalsDue === 1 ? '' : 's'} due for renewal within 30 days.`, 7000);
            }
        }, 5000);
    }

    renderGanttChart() {
        const ganttContainer = document.getElementById('ganttContainer');
        if (!ganttContainer) {
            console.log('Gantt container not found');
            return;
        }

        // Check if jiraGanttData is available
        if (typeof jiraGanttData === 'undefined') {
            console.error('jiraGanttData not available');
            ganttContainer.innerHTML = '<div class="error-message">Gantt chart data not available. Please check if gantt-integration.js is loaded.</div>';
            return;
        }
        
        if (!jiraGanttData.projectTimelines || jiraGanttData.projectTimelines.length === 0) {
            console.error('jiraGanttData.projectTimelines is empty');
            ganttContainer.innerHTML = '<div class="error-message">No project timeline data found.</div>';
            return;
        }
        
        console.log('jiraGanttData:', jiraGanttData);
        console.log('Available projects:', jiraGanttData.projectTimelines.length);

        const timeScale = document.getElementById('ganttTimeScale')?.value || 'month';
        const projectFilter = document.getElementById('ganttProjectFilter')?.value || 'all';
        
        let filteredProjects = jiraGanttData.projectTimelines;
        if (projectFilter === 'active') {
            filteredProjects = jiraGanttData.projectTimelines.filter(p => p.status === 'In Progress');
        } else if (projectFilter === 'at-risk') {
            filteredProjects = jiraGanttData.projectTimelines.filter(p => p.riskLevel === 'High');
        }

        console.log('Rendering Gantt with', filteredProjects.length, 'projects');
        const ganttHtml = this.generateGanttHtml(filteredProjects, timeScale);
        ganttContainer.innerHTML = ganttHtml;
        
        this.attachGanttEventHandlers();
    }

    generateGanttHtml(projects, timeScale) {
        // Find the date range from the actual project data
        let earliestStart = new Date('2099-12-31');
        let latestEnd = new Date('1900-01-01');
        
        projects.forEach(project => {
            const projectStart = new Date(project.startDate);
            const projectEnd = new Date(project.endDate);
            
            if (projectStart < earliestStart) earliestStart = projectStart;
            if (projectEnd > latestEnd) latestEnd = projectEnd;
        });
        
        // Add some padding to the timeline
        const timelineStart = new Date(earliestStart.getFullYear(), earliestStart.getMonth() - 1, 1);
        const timelineEnd = new Date(latestEnd.getFullYear(), latestEnd.getMonth() + 2, 0);
        
        console.log('Timeline range:', timelineStart, 'to', timelineEnd);
        
        const timelineHeader = this.generateTimelineHeader(timelineStart, timelineEnd, timeScale);
        const projectRows = projects.map(project => this.generateProjectRow(project, timelineStart, timelineEnd)).join('');
        
        console.log('Generated timeline header:', timelineHeader.substring(0, 100));
        console.log('Generated', projects.length, 'project rows');
        
        return `
            <div class="gantt-chart">
                <div class="gantt-header">
                    <div class="gantt-project-column">Project</div>
                    <div class="gantt-timeline" style="display: flex; flex: 1;">
                        ${timelineHeader}
                    </div>
                </div>
                <div class="gantt-body">
                    ${projectRows}
                </div>
            </div>
        `;
    }

    generateTimelineHeader(start, end, scale) {
        const headers = [];
        const current = new Date(start);
        let iterations = 0;
        const maxIterations = 50; // Safety limit
        
        console.log('Generating timeline header from', start, 'to', end, 'scale:', scale);
        
        while (current <= end && iterations < maxIterations) {
            if (scale === 'week') {
                headers.push(`<div class="timeline-unit">${current.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>`);
                current.setDate(current.getDate() + 7);
            } else if (scale === 'month') {
                headers.push(`<div class="timeline-unit">${current.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}</div>`);
                current.setMonth(current.getMonth() + 1);
            } else { // quarter
                headers.push(`<div class="timeline-unit">Q${Math.floor(current.getMonth() / 3) + 1} ${current.getFullYear()}</div>`);
                current.setMonth(current.getMonth() + 3);
            }
            iterations++;
        }
        
        console.log('Generated', headers.length, 'timeline headers');
        return headers.join('');
    }

    generateProjectRow(project, timelineStart, timelineEnd) {
        const projectStart = new Date(project.startDate);
        const projectEnd = new Date(project.endDate);
        const totalDuration = timelineEnd - timelineStart;
        const projectDuration = projectEnd - projectStart;
        
        console.log(`Project: ${project.projectName}`);
        console.log(`  Start: ${projectStart}, End: ${projectEnd}`);
        console.log(`  Timeline: ${timelineStart} to ${timelineEnd}`);
        console.log(`  Total duration: ${totalDuration}ms, Project duration: ${projectDuration}ms`);
        
        const leftOffset = Math.max(0, ((projectStart - timelineStart) / totalDuration) * 100);
        const width = Math.max(1, Math.min(100, (projectDuration / totalDuration) * 100));
        
        console.log(`  Calculated: left=${leftOffset}%, width=${width}%`);
        
        const statusClass = project.status.toLowerCase().replace(/\s+/g, '-');
        const riskClass = project.riskLevel.toLowerCase();
        
        let epicsBars = '';
        if (project.epics && project.epics.length > 0) {
            epicsBars = project.epics.map((epic, index) => {
                const epicStart = new Date(epic.startDate);
                const epicEnd = new Date(epic.endDate);
                const epicLeftOffset = Math.max(0, ((epicStart - timelineStart) / totalDuration) * 100);
                const epicWidth = Math.max(1, Math.min(100, ((epicEnd - epicStart) / totalDuration) * 100));
                
                // Stack epics vertically with proper spacing
                const topOffset = 35 + (index * 22); // 35px from top, 22px between epics
                
                return `
                    <div class="gantt-epic-bar" 
                         style="left: ${epicLeftOffset}%; width: ${epicWidth}%; top: ${topOffset}px;"
                         data-epic-id="${epic.id}"
                         data-project-id="${project.projectId}"
                         title="${epic.summary}: ${epic.status} (${epic.progress}% complete)">
                        <div class="gantt-epic-progress" style="width: ${epic.progress}%"></div>
                        <span class="epic-label">${epic.summary}</span>
                    </div>
                `;
            }).join('');
        }

        let milestoneDots = '';
        if (project.milestones && project.milestones.length > 0) {
            milestoneDots = project.milestones.map(milestone => {
                const milestoneDate = new Date(milestone.date);
                const milestoneOffset = Math.max(0, ((milestoneDate - timelineStart) / totalDuration) * 100);
                const statusClass = milestone.status.toLowerCase();
                
                console.log(`  Milestone: ${milestone.name} at ${milestoneDate}, offset: ${milestoneOffset}%`);
                
                return `
                    <div class="gantt-milestone ${statusClass}" 
                         style="left: ${milestoneOffset}%;"
                         data-milestone-id="${milestone.id}"
                         data-project-id="${project.projectId}"
                         title="${milestone.name}: ${milestone.status} (${milestoneDate.toLocaleDateString()})">
                        <i class="fas fa-diamond"></i>
                    </div>
                `;
            }).join('');
        }
        
        // Calculate row height based on number of epics
        const epicCount = project.epics ? project.epics.length : 0;
        const rowHeight = Math.max(80, 60 + (epicCount * 22)); // Minimum 80px, add 22px per epic
        
        return `
            <div class="gantt-row" data-project-id="${project.projectId}" style="min-height: ${rowHeight}px;">
                <div class="gantt-project-info">
                    <div class="project-name">${project.projectName}</div>
                    <div class="project-details">
                        <span class="project-status status-${statusClass}">${project.status}</span>
                        <span class="project-risk risk-${riskClass}">${project.riskLevel} Risk</span>
                        <span class="project-progress">${project.progress}% Complete</span>
                    </div>
                    <div class="project-meta">
                        <small>${project.client} • PM: ${project.projectManager}</small>
                    </div>
                </div>
                <div class="gantt-timeline-row" style="min-height: ${rowHeight - 20}px;">
                    <div class="gantt-project-bar ${statusClass} ${riskClass}" 
                         style="left: ${leftOffset}%; width: ${width}%; top: 8px;"
                         data-project-id="${project.projectId}"
                         data-element-type="project"
                         title="${project.projectName}: ${project.status} (${project.progress}% complete)">
                        <div class="gantt-progress" style="width: ${project.progress}%"></div>
                        <span class="project-label">${project.projectName}</span>
                    </div>
                    ${epicsBars}
                    ${milestoneDots}
                </div>
            </div>
        `;
    }

    attachGanttEventHandlers() {
        // Timeline scale change
        const timeScaleSelect = document.getElementById('ganttTimeScale');
        if (timeScaleSelect) {
            timeScaleSelect.addEventListener('change', () => {
                this.renderGanttChart();
            });
        }

        // Project filter change
        const projectFilterSelect = document.getElementById('ganttProjectFilter');
        if (projectFilterSelect) {
            projectFilterSelect.addEventListener('change', () => {
                this.renderGanttChart();
            });
        }

        // Export functionality
        const exportBtn = document.getElementById('exportGantt');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportGanttData();
            });
        }

        // Tooltip interactions for project bars and milestones
        document.querySelectorAll('.gantt-project-bar, .gantt-epic-bar, .gantt-milestone').forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showGanttTooltip(e);
            });
            element.addEventListener('mouseleave', () => {
                this.hideGanttTooltip();
            });
        });

        // Click handlers for different Gantt elements
        document.querySelectorAll('.gantt-project-bar').forEach(bar => {
            bar.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = bar.dataset.projectId;
                this.showGanttProjectDetails(projectId);
            });
        });

        document.querySelectorAll('.gantt-epic-bar').forEach(bar => {
            bar.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = bar.dataset.projectId;
                const epicId = bar.dataset.epicId;
                this.showGanttEpicDetails(projectId, epicId);
            });
        });

        document.querySelectorAll('.gantt-milestone').forEach(milestone => {
            milestone.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = milestone.dataset.projectId;
                const milestoneId = milestone.dataset.milestoneId;
                this.showGanttMilestoneDetails(projectId, milestoneId);
            });
        });
    }

    showGanttTooltip(e) {
        const tooltip = document.createElement('div');
        tooltip.className = 'gantt-tooltip';
        tooltip.innerHTML = e.target.title;
        tooltip.style.position = 'absolute';
        tooltip.style.left = e.pageX + 10 + 'px';
        tooltip.style.top = e.pageY + 10 + 'px';
        document.body.appendChild(tooltip);
    }

    hideGanttTooltip() {
        const tooltip = document.querySelector('.gantt-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }

    showProjectDetails(projectId) {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Project Details: ${project.projectName}`;
        modalBody.innerHTML = `
            <div class="project-detail-grid">
                <div class="project-detail-section">
                    <h4>Project Overview</h4>
                    <p><strong>Status:</strong> ${project.status}</p>
                    <p><strong>Progress:</strong> ${project.progress}% Complete</p>
                    <p><strong>Risk Level:</strong> ${project.riskLevel}</p>
                    <p><strong>Start Date:</strong> ${new Date(project.startDate).toLocaleDateString()}</p>
                    <p><strong>End Date:</strong> ${new Date(project.endDate).toLocaleDateString()}</p>
                    <p><strong>Budget:</strong> $${project.budget.toLocaleString()}</p>
                    <p><strong>Spent:</strong> $${project.budgetSpent.toLocaleString()}</p>
                </div>
                
                <div class="project-detail-section">
                    <h4>Epics (${project.epics.length})</h4>
                    ${project.epics.map(epic => `
                        <div class="epic-summary">
                            <strong>${epic.name}</strong> - ${epic.status} (${epic.progress}% complete)
                            <br><small>Issues: ${epic.issueCount} | Due: ${new Date(epic.endDate).toLocaleDateString()}</small>
                        </div>
                    `).join('')}
                </div>
                
                <div class="project-detail-section">
                    <h4>Milestones (${project.milestones.length})</h4>
                    ${project.milestones.map(milestone => `
                        <div class="milestone-summary ${milestone.status.toLowerCase()}">
                            <strong>${milestone.name}</strong> - ${milestone.status}
                            <br><small>Due: ${new Date(milestone.dueDate).toLocaleDateString()}</small>
                        </div>
                    `).join('')}
                </div>
                
                <div class="project-detail-section">
                    <h4>Team Assignment</h4>
                    ${jiraGanttData.resourceAllocation
                        .filter(resource => resource.projects.some(p => p.projectId === projectId))
                        .map(resource => `
                            <div class="resource-summary">
                                <strong>${resource.name}</strong> - ${resource.role}
                                <br><small>Allocation: ${resource.projects.find(p => p.projectId === projectId)?.allocation || 0}%</small>
                            </div>
                        `).join('')}
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    showJiraProjectDetails(projectId) {
        const project = jiraData.projects.find(p => p.id === projectId);
        if (!project) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Project Details: ${project.projectName}`;
        modalBody.innerHTML = `
            <div class="project-detail-grid">
                <div class="project-detail-section">
                    <h4>Project Overview</h4>
                    <p><strong>Client:</strong> ${project.clientName}</p>
                    <p><strong>Status:</strong> ${project.currentStage}</p>
                    <p><strong>Progress:</strong> ${project.progress}% Complete</p>
                    <p><strong>Risk Level:</strong> ${project.riskLevel}</p>
                    <p><strong>Health Score:</strong> ${jiraUtils.calculateProjectHealth(project)}%</p>
                    <p><strong>Start Date:</strong> ${new Date(project.startDate).toLocaleDateString()}</p>
                    <p><strong>Planned End:</strong> ${new Date(project.plannedEndDate).toLocaleDateString()}</p>
                    <p><strong>Budget:</strong> $${project.value.toLocaleString()}</p>
                    <p><strong>Spent:</strong> $${project.budgetUsed.toLocaleString()}</p>
                    <p><strong>Project Manager:</strong> ${project.projectManager}</p>
                </div>
                
                <div class="project-detail-section">
                    <h4>Team & Resources</h4>
                    <div class="team-list">
                        ${project.teamMembers.map(member => `
                            <div class="team-member-item">
                                <strong>${member.name}</strong> - ${member.role}
                                <br><small>Utilization: ${member.utilization}%</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="project-detail-section">
                    <h4>AI-Driven Insights</h4>
                    <div class="ai-insights">
                        <p><strong>Overall Status:</strong> ${project.aiInsights.overallStatus}</p>
                        <div class="insights-list">
                            ${project.aiInsights.reasoning.map(insight => `
                                <div class="insight-item">• ${insight}</div>
                            `).join('')}
                        </div>
                        ${project.aiInsights.recommendations.length > 0 ? `
                            <div class="recommendations">
                                <strong>Recommendations:</strong>
                                ${project.aiInsights.recommendations.map(rec => `
                                    <div class="recommendation-item">• ${rec}</div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <div class="project-detail-section">
                    <h4>Key Metrics</h4>
                    <div class="metrics-grid">
                        <div class="metric-item">
                            <span class="metric-label">Velocity:</span>
                            <span class="metric-value">${project.velocity.current} pts/sprint</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Burndown:</span>
                            <span class="metric-value">${project.burndown}% complete</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Issues:</span>
                            <span class="metric-value">${project.issueStats.total} total</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Blockers:</span>
                            <span class="metric-value">${project.issueStats.blocked} active</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    showGanttProjectDetails(projectId) {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        if (!project) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Project Timeline: ${project.projectName}`;
        modalBody.innerHTML = `
            <div class="jsm-detail-container">
                <div class="jsm-section">
                    <h4><i class="fab fa-jira"></i> JIRA Project Details</h4>
                    <div class="jsm-info-grid">
                        <div class="jsm-info-item">
                            <strong>Project Key:</strong> ${project.projectKey}
                            <br><strong>Project ID:</strong> ${project.projectId}
                            <br><strong>Client:</strong> ${project.client}
                            <br><strong>Project Manager:</strong> ${project.projectManager}
                        </div>
                        <div class="jsm-info-item">
                            <strong>Status:</strong> <span class="status-badge ${project.status.toLowerCase().replace(/\s+/g, '-')}">${project.status}</span>
                            <br><strong>Progress:</strong> ${project.progress}% Complete
                            <br><strong>Risk Level:</strong> <span class="risk-badge risk-${project.riskLevel.toLowerCase()}">${project.riskLevel}</span>
                        </div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-calendar-alt"></i> Timeline Information</h4>
                    <div class="timeline-info">
                        <div><strong>Start Date:</strong> ${new Date(project.startDate).toLocaleDateString()}</div>
                        <div><strong>End Date:</strong> ${new Date(project.endDate).toLocaleDateString()}</div>
                        <div><strong>Baseline End:</strong> ${new Date(project.baselineEndDate).toLocaleDateString()}</div>
                        ${project.actualEndDate ? `<div><strong>Actual End:</strong> ${new Date(project.actualEndDate).toLocaleDateString()}</div>` : ''}
                        <div><strong>Budget:</strong> $${project.budget.toLocaleString()}</div>
                        <div><strong>Spent:</strong> $${project.budgetSpent.toLocaleString()} (${Math.round((project.budgetSpent/project.budget)*100)}%)</div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-tasks"></i> Epics Overview (${project.epics.length})</h4>
                    <div class="epics-list">
                        ${project.epics.map(epic => `
                            <div class="epic-item" onclick="window.umbrellarDashboard.showGanttEpicDetails('${project.projectId}', '${epic.id}')">
                                <div class="epic-header">
                                    <strong>${epic.summary}</strong>
                                    <span class="epic-status ${epic.status.toLowerCase().replace(/\s+/g, '-')}">${epic.status}</span>
                                </div>
                                <div class="epic-details">
                                    <span>Progress: ${epic.progress}%</span>
                                    <span>Priority: ${epic.priority}</span>
                                    <span>Story Points: ${epic.storyPoints}</span>
                                    <span>Duration: ${epic.duration} days</span>
                                </div>
                                <div class="epic-dates">
                                    ${new Date(epic.startDate).toLocaleDateString()} - ${new Date(epic.endDate).toLocaleDateString()}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-flag"></i> Milestones (${project.milestones.length})</h4>
                    <div class="milestones-list">
                        ${project.milestones.map(milestone => `
                            <div class="milestone-item ${milestone.status.toLowerCase()}" onclick="window.umbrellarDashboard.showGanttMilestoneDetails('${project.projectId}', '${milestone.id}')">
                                <div class="milestone-name">${milestone.name}</div>
                                <div class="milestone-date">${new Date(milestone.date).toLocaleDateString()}</div>
                                <div class="milestone-status">${milestone.status}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    showGanttEpicDetails(projectId, epicId) {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        const epic = project?.epics.find(e => e.id === epicId);
        if (!project || !epic) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Epic Details: ${epic.summary}`;
        modalBody.innerHTML = `
            <div class="jsm-detail-container">
                <div class="jsm-section">
                    <h4><i class="fab fa-jira"></i> JIRA Epic Information</h4>
                    <div class="jsm-info-grid">
                        <div class="jsm-info-item">
                            <strong>Epic ID:</strong> ${epic.id}
                            <br><strong>Project:</strong> ${project.projectName} (${project.projectKey})
                            <br><strong>Summary:</strong> ${epic.summary}
                            <br><strong>Assignee:</strong> ${epic.assignee}
                        </div>
                        <div class="jsm-info-item">
                            <strong>Status:</strong> <span class="status-badge ${epic.status.toLowerCase().replace(/\s+/g, '-')}">${epic.status}</span>
                            <br><strong>Priority:</strong> ${epic.priority}
                            <br><strong>Progress:</strong> ${epic.progress}% Complete
                            <br><strong>Story Points:</strong> ${epic.storyPoints}
                        </div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-calendar-alt"></i> Epic Timeline</h4>
                    <div class="timeline-info">
                        <div><strong>Start Date:</strong> ${new Date(epic.startDate).toLocaleDateString()}</div>
                        <div><strong>End Date:</strong> ${new Date(epic.endDate).toLocaleDateString()}</div>
                        <div><strong>Duration:</strong> ${epic.duration} days</div>
                        <div><strong>Dependencies:</strong> ${epic.dependencies.length > 0 ? epic.dependencies.join(', ') : 'None'}</div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-chart-line"></i> Progress & Status</h4>
                    <div class="progress-container">
                        <div class="progress-bar-container">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${epic.progress}%"></div>
                            </div>
                            <span class="progress-text">${epic.progress}% Complete</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    showGanttMilestoneDetails(projectId, milestoneId) {
        const project = jiraGanttData.projectTimelines.find(p => p.projectId === projectId);
        const milestone = project?.milestones.find(m => m.id === milestoneId);
        if (!project || !milestone) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        const milestoneDate = new Date(milestone.date);
        const today = new Date();
        const daysFromNow = Math.ceil((milestoneDate - today) / (1000 * 60 * 60 * 24));
        
        modalTitle.textContent = `Milestone: ${milestone.name}`;
        modalBody.innerHTML = `
            <div class="jsm-detail-container">
                <div class="jsm-section">
                    <h4><i class="fas fa-flag"></i> Milestone Information</h4>
                    <div class="jsm-info-grid">
                        <div class="jsm-info-item">
                            <strong>Milestone ID:</strong> ${milestone.id}
                            <br><strong>Project:</strong> ${project.projectName} (${project.projectKey})
                            <br><strong>Name:</strong> ${milestone.name}
                            <br><strong>Status:</strong> <span class="status-badge ${milestone.status.toLowerCase()}">${milestone.status}</span>
                        </div>
                        <div class="jsm-info-item">
                            <strong>Date:</strong> ${milestoneDate.toLocaleDateString()}
                            <br><strong>Time Until:</strong> ${daysFromNow > 0 ? `${daysFromNow} days` : daysFromNow === 0 ? 'Today' : `${Math.abs(daysFromNow)} days ago`}
                            <br><strong>Day of Week:</strong> ${milestoneDate.toLocaleDateString('en-US', { weekday: 'long' })}
                        </div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-info-circle"></i> Milestone Context</h4>
                    <div class="milestone-context">
                        <p>This milestone is part of the <strong>${project.projectName}</strong> project timeline.</p>
                        <p><strong>Project Status:</strong> ${project.status}</p>
                        <p><strong>Project Progress:</strong> ${project.progress}% Complete</p>
                        <p><strong>Risk Level:</strong> <span class="risk-badge risk-${project.riskLevel.toLowerCase()}">${project.riskLevel}</span></p>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-tasks"></i> Related Epics</h4>
                    <div class="related-epics">
                        ${project.epics.filter(epic => {
                            const epicStart = new Date(epic.startDate);
                            const epicEnd = new Date(epic.endDate);
                            return milestoneDate >= epicStart && milestoneDate <= epicEnd;
                        }).map(epic => `
                            <div class="related-epic-item">
                                <strong>${epic.summary}</strong> - ${epic.status} (${epic.progress}%)
                            </div>
                        `).join('') || '<div>No epics directly related to this milestone date.</div>'}
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    exportGanttData() {
        const exportData = {
            exportDate: new Date().toISOString(),
            projects: jiraGanttData.projectTimelines,
            portfolioDependencies: jiraGanttData.portfolioDependencies,
            resourceAllocation: jiraGanttData.resourceAllocation
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `umbrellar-project-timeline-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        this.showAlert('success', 'Project timeline data exported successfully', 3000);
    }

    renderPortfolioOverview() {
        console.log('Starting renderPortfolioOverview...');
        const portfolioContainer = document.getElementById('portfolioOverview');
        if (!portfolioContainer) {
            console.error('Portfolio container not found');
            return;
        }

        // Check if jiraGanttData is available
        if (typeof jiraGanttData === 'undefined') {
            console.error('jiraGanttData not available for portfolio overview');
            portfolioContainer.innerHTML = '<div class="error-message">Portfolio data not available.</div>';
            return;
        }

        console.log('jiraGanttData for portfolio:', jiraGanttData);

        const totalProjects = jiraGanttData.projectTimelines.length;
        const activeProjects = jiraGanttData.projectTimelines.filter(p => p.status === 'In Progress').length;
        const totalBudget = jiraGanttData.projectTimelines.reduce((sum, p) => sum + (p.budget || 0), 0);
        const totalSpent = jiraGanttData.projectTimelines.reduce((sum, p) => sum + (p.budgetSpent || 0), 0);
        const avgProgress = totalProjects > 0 ? jiraGanttData.projectTimelines.reduce((sum, p) => sum + p.progress, 0) / totalProjects : 0;

        console.log('Portfolio metrics:', { totalProjects, activeProjects, totalBudget, totalSpent, avgProgress });

        portfolioContainer.innerHTML = `
            <div class="portfolio-metrics">
                <div class="portfolio-metric">
                    <h4>Total Portfolio Value</h4>
                    <div class="metric-value">$${totalBudget.toLocaleString()}</div>
                </div>
                <div class="portfolio-metric">
                    <h4>Budget Utilization</h4>
                    <div class="metric-value">${Math.round((totalSpent / totalBudget) * 100)}%</div>
                </div>
                <div class="portfolio-metric">
                    <h4>Average Progress</h4>
                    <div class="metric-value">${Math.round(avgProgress)}%</div>
                </div>
                <div class="portfolio-metric">
                    <h4>Active Projects</h4>
                    <div class="metric-value">${activeProjects}/${totalProjects}</div>
                </div>
            </div>
            
            <div class="portfolio-dependencies">
                <h4>Cross-Project Dependencies (${jiraGanttData.portfolioDependencies.length})</h4>
                ${jiraGanttData.portfolioDependencies.map(dep => `
                    <div class="dependency-item ${dep.status.toLowerCase().replace(/\s+/g, '-')}" onclick="window.umbrellarDashboard.showDependencyDetails('${dep.id}')">
                        <div class="dependency-header">
                            <strong>${dep.sourceProject}</strong> 
                            <span class="dependency-arrow">→</span> 
                            <strong>${dep.targetProject}</strong>
                            <span class="dependency-status status-${dep.status.toLowerCase().replace(/\s+/g, '-')}">${dep.status}</span>
                        </div>
                        <div class="dependency-details">
                            <span class="dependency-type">${dep.dependencyType}</span>
                            <span class="dependency-priority priority-${dep.priority.toLowerCase()}">${dep.priority}</span>
                            ${dep.estimatedImpactDays > 0 ? `<span class="dependency-impact">${dep.estimatedImpactDays}d impact</span>` : ''}
                        </div>
                        <div class="dependency-description">${dep.description}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showDependencyDetails(dependencyId) {
        const dependency = jiraGanttData.portfolioDependencies.find(d => d.id === dependencyId);
        if (!dependency) return;

        const modal = document.getElementById('clientModal');
        const modalTitle = document.getElementById('modalClientName');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Dependency: ${dependency.sourceProject} → ${dependency.targetProject}`;
        modalBody.innerHTML = `
            <div class="jsm-detail-container">
                <div class="jsm-section">
                    <h4><i class="fas fa-link"></i> JIRA Dependency Information</h4>
                    <div class="jsm-info-grid">
                        <div class="jsm-info-item">
                            <strong>Dependency ID:</strong> ${dependency.id}
                            <br><strong>JIRA Link ID:</strong> ${dependency.jiraLinkId || dependency.portfolioLinkId || 'N/A'}
                            <br><strong>Link Type:</strong> ${dependency.dependencyType}
                            <br><strong>Direction:</strong> ${dependency.linkDirection}
                        </div>
                        <div class="jsm-info-item">
                            <strong>Status:</strong> <span class="status-badge ${dependency.status.toLowerCase().replace(/\s+/g, '-')}">${dependency.status}</span>
                            <br><strong>Priority:</strong> <span class="priority-badge priority-${dependency.priority.toLowerCase()}">${dependency.priority}</span>
                            <br><strong>Impact:</strong> ${dependency.estimatedImpactDays} day(s)
                        </div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-project-diagram"></i> Source & Target</h4>
                    <div class="dependency-flow">
                        <div class="dependency-source">
                            <h5>Source (${dependency.sourceProjectKey})</h5>
                            <p><strong>Project:</strong> ${dependency.sourceProject}</p>
                            <p><strong>Issue:</strong> <a href="${dependency.jiraUrl || '#'}" target="_blank">${dependency.sourceIssue}</a></p>
                            <p><strong>Summary:</strong> ${dependency.sourceIssueSummary}</p>
                        </div>
                        <div class="dependency-arrow-large">
                            <i class="fas fa-arrow-right"></i>
                            <span>${dependency.dependencyType}</span>
                        </div>
                        <div class="dependency-target">
                            <h5>Target (${dependency.targetProjectKey})</h5>
                            <p><strong>Project:</strong> ${dependency.targetProject}</p>
                            <p><strong>Issue:</strong> ${dependency.targetIssue}</p>
                            <p><strong>Summary:</strong> ${dependency.targetIssueSummary}</p>
                        </div>
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-info-circle"></i> Dependency Details</h4>
                    <div class="dependency-description-full">
                        <p>${dependency.description}</p>
                        ${dependency.resolution ? `
                            <div class="dependency-resolution">
                                <strong>Resolution:</strong> ${dependency.resolution}
                                <br><small>Resolved: ${new Date(dependency.resolvedDate).toLocaleDateString()}</small>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <div class="jsm-section">
                    <h4><i class="fas fa-clock"></i> Timeline & History</h4>
                    <div class="dependency-timeline">
                        <div class="timeline-item">
                            <strong>Created:</strong> ${new Date(dependency.dateCreated).toLocaleDateString()} by ${dependency.createdBy}
                        </div>
                        <div class="timeline-item">
                            <strong>Last Updated:</strong> ${new Date(dependency.lastUpdated).toLocaleDateString()} by ${dependency.updatedBy}
                        </div>
                        ${dependency.resolvedDate ? `
                            <div class="timeline-item resolved">
                                <strong>Resolved:</strong> ${new Date(dependency.resolvedDate).toLocaleDateString()}
                            </div>
                        ` : ''}
                    </div>
                </div>

                ${dependency.sharedResources || dependency.sharedComponents || dependency.riskFactors || dependency.deliverables || dependency.complianceFrameworks ? `
                    <div class="jsm-section">
                        <h4><i class="fas fa-share-alt"></i> Additional Context</h4>
                        <div class="dependency-context">
                            ${dependency.sharedResources ? `
                                <div class="context-item">
                                    <strong>Shared Resources:</strong> ${dependency.sharedResources.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.sharedComponents ? `
                                <div class="context-item">
                                    <strong>Shared Components:</strong> ${dependency.sharedComponents.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.sharedInfrastructure ? `
                                <div class="context-item">
                                    <strong>Shared Infrastructure:</strong> ${dependency.sharedInfrastructure.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.riskFactors ? `
                                <div class="context-item">
                                    <strong>Risk Factors:</strong> ${dependency.riskFactors.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.deliverables ? `
                                <div class="context-item">
                                    <strong>Deliverables:</strong> ${dependency.deliverables.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.complianceFrameworks ? `
                                <div class="context-item">
                                    <strong>Compliance Frameworks:</strong> ${dependency.complianceFrameworks.join(', ')}
                                </div>
                            ` : ''}
                            ${dependency.portfolioTheme ? `
                                <div class="context-item">
                                    <strong>Portfolio Theme:</strong> ${dependency.portfolioTheme}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        modal.style.display = 'block';
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.umbrellarDashboard = new UmbrellarDashboard();
});