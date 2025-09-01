# Umbrellar MSP Dashboard Demo

A comprehensive Azure-integrated dashboard for Managed Service Providers, built to demonstrate real-world MSP operations with Grafana-inspired design.

## 🌟 Features

### Service Delivery Manager View
- **Real-time Metrics**: Active clients, health scores, SLA compliance
- **Interactive Charts**: Ticket volume trends, client health distribution
- **Client Management**: Expandable client cards with detailed Azure environment info
- **Filtering & Search**: Filter by status, search clients
- **Alert System**: Real-time notifications for critical events

### Sales Director View
- **Revenue Analytics**: MRR, ACV, pipeline value tracking
- **Sales Pipeline**: Interactive prospect management
- **Contract Renewals**: Automated renewal tracking with urgency indicators
- **Performance Charts**: Revenue trends and growth metrics

### Key Capabilities
- **Azure Integration Ready**: Designed for Azure Monitor, Log Analytics integration
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Simulated live data updates every 30 seconds
- **Modal Details**: Click any client for comprehensive details
- **Keyboard Shortcuts**: Ctrl+1 (Service View), Ctrl+2 (Sales View)

## 🏢 Demo Data

The dashboard showcases **10 diverse clients** across industries:
- TechCorp Solutions (Software Development)
- MedHealth Partners (Healthcare)
- FinanceFirst Credit Union (Financial Services)
- RetailMax Stores (Retail)
- EduTech Academy (Education)
- Manufacturing Plus (Manufacturing)
- LegalEase Partners (Legal Services)
- CloudFirst Consulting (Consulting)
- GreenEnergy Solutions (Energy)
- StartupHub Incubator (Technology Incubator)

## 📊 Metrics Tracked

### Service Delivery
- Client health scores (90-100% scale)
- SLA compliance and incident tracking
- Ticket volume and resolution times
- Azure resource utilization
- Monthly Azure spend per client

### Sales & Business
- Monthly Recurring Revenue (MRR)
- Annual Contract Value (ACV)
- Sales pipeline with probability tracking
- Client retention rates
- Contract renewal management

## 🛠 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js for interactive visualizations
- **Design**: Grafana-inspired dark theme
- **Icons**: Font Awesome 6.4.0
- **Responsive**: CSS Grid and Flexbox
- **Data**: Simulated Azure Monitor/Log Analytics data structure

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open `index.html`** in a modern web browser
3. **Explore Views**: Use the top navigation to switch between Service Delivery and Sales views
4. **Interactive Elements**: Click on client cards for detailed information
5. **Charts**: Hover over charts for detailed metrics

## 📱 Usage

### View Switching
- **Service Delivery Manager**: Operational metrics, client health, ticket management
- **Sales Director**: Revenue tracking, pipeline management, renewals

### Client Interaction
- Click any client card to see detailed Azure environment information
- Use search and filters to find specific clients
- Monitor health scores and SLA compliance

### Real-world Integration Points
This demo is designed to integrate with:
- **Azure Monitor** for infrastructure metrics
- **Azure Log Analytics** for log aggregation
- **Microsoft Graph API** for M365 data
- **Azure Cost Management** for spend tracking
- **CRM Systems** for sales pipeline data

## 🎯 MSP Use Cases

### Service Delivery Managers
- Monitor client infrastructure health
- Track SLA compliance across all clients
- Identify at-risk clients requiring attention
- Manage support ticket workflows
- Plan resource allocation

### Sales Directors
- Track revenue growth and MRR
- Manage sales pipeline and forecasting
- Monitor contract renewals and expansion opportunities
- Analyze client profitability
- Identify upsell/cross-sell opportunities

## 🔧 Customization

### Adding New Clients
Edit `data.js` to add new client objects with:
- Basic information (name, industry, contract details)
- Azure environment data (subscriptions, resources, spend)
- Service metrics (tickets, SLA, health scores)
- Contact information

### Modifying Charts
Update `charts.js` to:
- Change chart types or styling
- Add new data visualizations
- Modify time periods and data aggregation

### Styling Changes
Customize `styles.css` to:
- Adjust color schemes
- Modify layout and spacing
- Add new component styles

## 📊 Sample Metrics

- **Total Annual Revenue**: $203,000
- **Monthly Recurring Revenue**: $16,916
- **Average Client Health Score**: 87.8%
- **Overall SLA Compliance**: 99.2%
- **Active Clients**: 8/10
- **Pipeline Value**: $93,000

## 🔮 Future Enhancements

- Real Azure API integration
- Advanced filtering and reporting
- Export capabilities (PDF, Excel)
- Role-based access control
- Mobile app companion
- AI-powered insights and recommendations

## 📞 About Umbrellar

This demo represents a modern MSP dashboard that could power real managed service operations, providing both technical and business stakeholders with the insights needed to deliver exceptional service and drive business growth.

---

**Note**: This is a demonstration dashboard with simulated data. For production use, integrate with real Azure APIs and data sources.