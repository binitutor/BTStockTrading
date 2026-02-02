# BTStockTrading - Stock Trading Platform Frontend

A modern, responsive stock trading website built with HTML, CSS, JavaScript, Bootstrap 5.3, Chart.js, SweetAlert2, and DataTables.

## 🎨 Design Features

- **Dark Theme**: Professional dark color scheme
  - Primary Background: `#15171F`
  - Secondary Background (Cards): `#42445B`
  - Graph Primary: `#564230`
  - Graph Secondary: `#717178`
  - Success Button: `#5CB07D`
  - Danger Button: `#C45A53`

- **Responsive Design**: Fully mobile-friendly using Bootstrap 5.3
- **Modern UI**: Clean, professional interface with smooth animations
- **Interactive Charts**: Real-time data visualization using Chart.js
- **Beautiful Notifications**: SweetAlert2 for user-friendly alerts

## 📁 Project Structure

```
BTStock/
├── index.html              # Homepage
├── dashboard.html          # Account Dashboard
├── trading.html           # Trading/Order Execution
├── market.html            # Market Research & Data
├── portfolio.html         # Portfolio Overview
├── banking.html           # Banking & Fund Transfer
├── education.html         # Educational Resources
├── news.html              # Market News & Updates
├── privacy.html           # Privacy Policy
├── terms.html             # Terms of Service
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # Main JavaScript file
└── images/                # Image assets folder
```

## 🚀 Features

### 1. Homepage (index.html)
- Hero section with call-to-action
- Feature cards highlighting platform benefits
- Market overview with top gainers/losers
- Live stock ticker
- Responsive navigation

### 2. Account Dashboard (dashboard.html)
- Portfolio value and statistics
- Performance charts (Chart.js)
- Asset allocation pie chart
- Recent positions table
- Recent transactions list
- Quick actions panel
- Market news feed

### 3. Trading/Order Execution (trading.html)
- Stock search functionality
- Real-time price charts
- Buy/Sell order forms
- Multiple order types (Market, Limit, Stop, Stop-Limit)
- Company information display
- Open orders management
- Order confirmation dialogs (SweetAlert2)

### 4. Market Research (market.html)
- Market indices overview (S&P 500, Dow Jones, NASDAQ, Russell 2000)
- Sector performance charts
- Stock screener with filters
- Interactive data table (DataTables)
- Top gainers and losers
- Quick trade functionality

### 5. Portfolio Overview (portfolio.html)
- Comprehensive holdings table with DataTables
- Portfolio performance chart
- Asset allocation visualization
- Sector breakdown
- Performance metrics
- Export to CSV functionality
- Individual stock actions

### 6. Banking & Fund Transfer (banking.html)
- Deposit and withdrawal forms
- Multiple transfer methods (ACH, Wire, Debit Card)
- Linked bank accounts management
- Transaction history
- Security features display
- FAQ section with accordion

### 7. Educational Resources (education.html)
- Learning paths (Beginner, Intermediate, Advanced)
- Popular courses
- Trading glossary
- Video tutorials
- Articles and guides
- Comprehensive educational content

### 8. Market News (news.html)
- Breaking news section
- News filtering by category and source
- Trending topics
- Market summary sidebar
- Economic calendar
- Newsletter signup

### 9. Compliance Pages
- **Privacy Policy** (privacy.html): Comprehensive privacy information
- **Terms of Service** (terms.html): Legal terms and conditions

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with CSS variables
- **JavaScript (ES6+)**: Interactive functionality
- **Bootstrap 5.3**: Responsive framework
- **Chart.js 4.4.0**: Data visualization
- **SweetAlert2**: Beautiful alerts and modals
- **DataTables 1.13.7**: Advanced table functionality
- **jQuery 3.7.0**: Required for DataTables
- **Google Fonts (Inter)**: Modern typography

## 📊 Key Functionalities

### Chart.js Integration
- Line charts for portfolio performance
- Pie charts for asset allocation
- Bar charts for sector performance
- Customized dark theme colors
- Responsive and interactive

### SweetAlert2 Features
- Order confirmations
- Success/error notifications
- Custom styled modals
- Input validation
- Dark theme integration

### DataTables Features
- Sortable columns
- Search functionality
- Pagination
- Responsive design
- Custom dark theme styling

## 🎯 Interactive Features

1. **Live Stock Ticker**: Animated ticker showing real-time stock prices
2. **Dynamic Charts**: Interactive charts with hover effects
3. **Form Validations**: Client-side validation for all forms
4. **Smooth Animations**: CSS transitions and hover effects
5. **Responsive Tables**: Mobile-optimized data tables
6. **Modal Dialogs**: User-friendly confirmation dialogs
7. **Navigation States**: Active page highlighting

## 🔐 Security Features Displayed

- 256-bit SSL encryption
- Two-factor authentication (2FA)
- SIPC protection up to $500,000
- Bank-level security measures
- Secure ACH and wire transfers

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for all device sizes
- Touch-friendly interface
- Optimized navigation for mobile
- Responsive charts and tables

## 🎨 Custom Components

### Stat Cards
Display key metrics with color-coded indicators for positive/negative values

### Feature Cards
Showcase platform features with icons and hover effects

### News Items
Styled news articles with metadata and read more functionality

### Price Indicators
Color-coded price changes (green for up, red for down)

### Custom Badges
Styled badges for status indicators and categories

## 💻 JavaScript Utilities

The `main.js` file includes reusable functions:
- `generateMockStockData()`: Generate sample stock data
- `formatCurrency()`: Format numbers as currency
- `formatDate()`: Format dates consistently
- `showSuccessAlert()`: Display success messages
- `showErrorAlert()`: Display error messages
- `showConfirmDialog()`: Show confirmation dialogs
- `createLineChart()`: Create line charts
- `createPieChart()`: Create pie charts
- `createBarChart()`: Create bar charts
- Storage helpers for localStorage operations

## 🚀 Getting Started

1. Open `index.html` in a modern web browser
2. Navigate through different pages using the navigation menu
3. All features work with mock data for demonstration
4. Charts and tables are fully interactive
5. Forms include validation and confirmation dialogs

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- All data is currently mock/sample data for demonstration purposes
- API integration would be needed for real-time data
- Backend implementation required for actual trading functionality
- Authentication system needs to be implemented
- Database integration required for persistent storage

## 🎓 Learning Resources Included

- Stock market basics
- Technical analysis guides
- Risk management essentials
- Portfolio management strategies
- Trading glossary
- Video tutorials (placeholders)

## 📄 Legal Pages

- Comprehensive Privacy Policy
- Detailed Terms of Service
- Risk disclosures
- Regulatory compliance information

## 🎨 Customization

The design uses CSS variables for easy customization:
```css
:root {
    --bg-primary: #15171F;
    --bg-secondary: #42445B;
    --graph-primary: #564230;
    --graph-secondary: #717178;
    --btn-success: #5CB07D;
    --btn-danger: #C45A53;
}
```

## 📞 Contact Information

- Email: support@btstocktrade.com
- Phone: 1-800-BTSTOCK
- Address: 123 Financial District, New York, NY 10005

## ⚖️ Disclaimer

This is a demonstration project. All data shown is fictional. Always consult with a licensed financial advisor before making investment decisions.

---

**Built with ❤️ for BTStockTrading**