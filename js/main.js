// BTStockTrade - Main JavaScript

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateTickerData();
    setInterval(updateTickerData, 10000); // Update every 10 seconds
});

// Navigation Active State
function initializeNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Mock Stock Data Generator
function generateMockStockData() {
    const stocks = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50 },
        { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.30 },
        { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.80 },
        { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.20 },
        { symbol: 'TSLA', name: 'Tesla Inc.', price: 235.60 },
        { symbol: 'META', name: 'Meta Platforms', price: 485.30 },
        { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 725.40 },
        { symbol: 'NFLX', name: 'Netflix Inc.', price: 618.90 }
    ];
    
    return stocks.map(stock => ({
        ...stock,
        change: (Math.random() * 10 - 5).toFixed(2),
        changePercent: (Math.random() * 5 - 2.5).toFixed(2)
    }));
}

// Update Ticker Data
function updateTickerData() {
    const tickerWrap = document.querySelector('.ticker-wrap');
    if (!tickerWrap) return;
    
    const stocks = generateMockStockData();
    let tickerHTML = '';
    
    // Duplicate for seamless loop
    for (let i = 0; i < 2; i++) {
        stocks.forEach(stock => {
            const isPositive = parseFloat(stock.change) >= 0;
            const colorClass = isPositive ? 'price-up' : 'price-down';
            const arrow = isPositive ? '▲' : '▼';
            
            tickerHTML += `
                <div class="ticker-item">
                    <strong>${stock.symbol}</strong>
                    <span class="ms-2">$${stock.price}</span>
                    <span class="ms-2 ${colorClass}">${arrow} ${Math.abs(stock.change)} (${stock.changePercent}%)</span>
                </div>
            `;
        });
    }
    
    tickerWrap.innerHTML = tickerHTML;
}

// Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format Date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Show Success Alert
function showSuccessAlert(message) {
    Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: message,
        background: '#42445B',
        color: '#FFFFFF',
        confirmButtonColor: '#5CB07D'
    });
}

// Show Error Alert
function showErrorAlert(message) {
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: message,
        background: '#42445B',
        color: '#FFFFFF',
        confirmButtonColor: '#C45A53'
    });
}

// Show Confirmation Dialog
function showConfirmDialog(title, text, callback) {
    Swal.fire({
        title: title,
        text: text,
        icon: 'warning',
        showCancelButton: true,
        background: '#42445B',
        color: '#FFFFFF',
        confirmButtonColor: '#5CB07D',
        cancelButtonColor: '#C45A53',
        confirmButtonText: 'Yes, proceed!'
    }).then((result) => {
        if (result.isConfirmed && callback) {
            callback();
        }
    });
}

// Generate Random Chart Data
function generateChartData(days = 30) {
    const data = [];
    const labels = [];
    let basePrice = 100;
    
    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - (days - i));
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        
        basePrice += (Math.random() - 0.5) * 10;
        data.push(basePrice.toFixed(2));
    }
    
    return { labels, data };
}

// Create Line Chart
function createLineChart(canvasId, label, color) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    const chartData = generateChartData();
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.labels,
            datasets: [{
                label: label,
                data: chartData.data,
                borderColor: color,
                backgroundColor: color + '33',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#FFFFFF'
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        color: '#B0B0B0',
                        callback: function(value) {
                            return '$' + value;
                        }
                    },
                    grid: {
                        color: '#2A2C38'
                    }
                },
                x: {
                    ticks: {
                        color: '#B0B0B0'
                    },
                    grid: {
                        color: '#2A2C38'
                    }
                }
            }
        }
    });
}

// Create Pie Chart
function createPieChart(canvasId, labels, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#5CB07D',
                    '#C45A53',
                    '#564230',
                    '#717178',
                    '#42445B'
                ],
                borderColor: '#15171F',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#FFFFFF',
                        padding: 15
                    }
                }
            }
        }
    });
}

// Create Bar Chart
function createBarChart(canvasId, labels, data, label) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                backgroundColor: '#5CB07D',
                borderColor: '#5CB07D',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#FFFFFF'
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        color: '#B0B0B0',
                        callback: function(value) {
                            return '$' + value;
                        }
                    },
                    grid: {
                        color: '#2A2C38'
                    }
                },
                x: {
                    ticks: {
                        color: '#B0B0B0'
                    },
                    grid: {
                        color: '#2A2C38'
                    }
                }
            }
        }
    });
}

// Validate Form
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    return form.checkValidity();
}

// Local Storage Helpers
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.error('Error saving to storage:', e);
        return false;
    }
}

function getFromStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.error('Error getting from storage:', e);
        return null;
    }
}

function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (e) {
        console.error('Error removing from storage:', e);
        return false;
    }
}

// Export functions for use in other files
window.BTStock = {
    generateMockStockData,
    formatCurrency,
    formatDate,
    showSuccessAlert,
    showErrorAlert,
    showConfirmDialog,
    createLineChart,
    createPieChart,
    createBarChart,
    validateForm,
    saveToStorage,
    getFromStorage,
    removeFromStorage
};
