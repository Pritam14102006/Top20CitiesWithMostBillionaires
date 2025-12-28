// Data from Visual Capitalist
const citiesData = [
    { rank: 1, city: "New York", country: "United States", billionaires: 109, flag: "🇺🇸" },
    { rank: 2, city: "Hong Kong", country: "China (Hong Kong SAR)", billionaires: 74, flag: "🇭🇰" },
    { rank: 3, city: "Moscow", country: "Russia", billionaires: 73, flag: "🇷🇺" },
    { rank: 4, city: "Mumbai", country: "India", billionaires: 69, flag: "🇮🇳" },
    { rank: 5, city: "Beijing", country: "China", billionaires: 63, flag: "🇨🇳" },
    { rank: 6, city: "London", country: "United Kingdom", billionaires: 62, flag: "🇬🇧" },
    { rank: 7, city: "Shanghai", country: "China", billionaires: 54, flag: "🇨🇳" },
    { rank: 8, city: "Singapore", country: "Singapore", billionaires: 52, flag: "🇸🇬" },
    { rank: 9, city: "San Francisco", country: "United States", billionaires: 50, flag: "🇺🇸" },
    { rank: 10, city: "Delhi", country: "India", billionaires: 43, flag: "🇮🇳" },
    { rank: 11, city: "Shenzhen", country: "China", billionaires: 37, flag: "🇨🇳" },
    { rank: 12, city: "Los Angeles", country: "United States", billionaires: 35, flag: "🇺🇸" },
    { rank: 13, city: "Taipei", country: "Taiwan", billionaires: 34, flag: "🇹🇼" },
    { rank: 14, city: "Hangzhou", country: "China", billionaires: 31, flag: "🇨🇳" },
    { rank: 14, city: "Seoul", country: "South Korea", billionaires: 31, flag: "🇰🇷" },
    { rank: 16, city: "Paris", country: "France", billionaires: 28, flag: "🇫🇷" },
    { rank: 17, city: "Tokyo", country: "Japan", billionaires: 27, flag: "🇯🇵" },
    { rank: 18, city: "Bangkok", country: "Thailand", billionaires: 26, flag: "🇹🇭" },
    { rank: 18, city: "Milan", country: "Italy", billionaires: 26, flag: "🇮🇹" },
    { rank: 20, city: "Dallas", country: "United States", billionaires: 24, flag: "🇺🇸" }
];

// Calculate total billionaires
const totalBillionaires = citiesData.reduce((sum, city) => sum + city.billionaires, 0);

// Update total billionaires display
document.getElementById('totalBillionaires').textContent = totalBillionaires.toLocaleString();

// Update last updated time
document.getElementById('lastUpdated').textContent = new Date().toLocaleString();

// Chart.js configuration
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#64748b';
Chart.defaults.borderColor = '#e2e8f0';

// Bar Chart
const barCtx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(barCtx, {
    type: 'bar',
    data: {
        labels: citiesData.map(city => city.city),
        datasets: [{
            label: 'Number of Billionaires',
            data: citiesData.map(city => city.billionaires),
            backgroundColor: citiesData.map((city, index) => {
                if (index < 3) return 'rgba(99, 102, 241, 0.8)';
                if (index < 10) return 'rgba(139, 92, 246, 0.7)';
                return 'rgba(236, 72, 153, 0.6)';
            }),
            borderColor: citiesData.map((city, index) => {
                if (index < 3) return 'rgb(99, 102, 241)';
                if (index < 10) return 'rgb(139, 92, 246)';
                return 'rgb(236, 72, 153)';
            }),
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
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
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                padding: 12,
                titleFont: {
                    size: 14,
                    weight: '600'
                },
                bodyFont: {
                    size: 13
                },
                callbacks: {
                    label: function(context) {
                        const city = citiesData[context.dataIndex];
                        return `${city.country} - ${context.parsed.y} billionaires`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(226, 232, 240, 0.5)'
                },
                ticks: {
                    font: {
                        size: 12
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 11
                    },
                    maxRotation: 45,
                    minRotation: 45
                }
            }
        }
    }
});

// Pie Chart - By Country
const countryData = {};
citiesData.forEach(city => {
    const country = city.country.split('(')[0].trim();
    if (!countryData[country]) {
        countryData[country] = 0;
    }
    countryData[country] += city.billionaires;
});

const countries = Object.keys(countryData).sort((a, b) => countryData[b] - countryData[a]);
const countryCounts = countries.map(country => countryData[country]);

const colors = [
    'rgba(99, 102, 241, 0.8)',
    'rgba(139, 92, 246, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(59, 130, 246, 0.8)',
    'rgba(245, 158, 11, 0.8)',
    'rgba(239, 68, 68, 0.8)',
    'rgba(168, 85, 247, 0.8)',
    'rgba(34, 197, 94, 0.8)',
    'rgba(249, 115, 22, 0.8)'
];

const pieCtx = document.getElementById('pieChart').getContext('2d');
const pieChart = new Chart(pieCtx, {
    type: 'doughnut',
    data: {
        labels: countries,
        datasets: [{
            data: countryCounts,
            backgroundColor: colors,
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 10
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    padding: 15,
                    font: {
                        size: 12
                    },
                    usePointStyle: true
                }
            },
            tooltip: {
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                padding: 12,
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: ${value} billionaires (${percentage}%)`;
                    }
                }
            }
        }
    }
});

// Line Chart - Top 5 Cities Trend (Simulated)
const top5Cities = citiesData.slice(0, 5);
const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
const generateTrendData = (baseValue) => {
    return years.map(() => {
        const variation = Math.floor(Math.random() * 10) - 5;
        return Math.max(20, baseValue + variation);
    });
};

const lineCtx = document.getElementById('lineChart').getContext('2d');
const lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
        labels: years,
        datasets: top5Cities.map((city, index) => ({
            label: city.city,
            data: generateTrendData(city.billionaires),
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length].replace('0.8', '0.1'),
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: colors[index % colors.length],
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2
        }))
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    padding: 15,
                    font: {
                        size: 12
                    },
                    usePointStyle: true
                }
            },
            tooltip: {
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                padding: 12,
                mode: 'index',
                intersect: false
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    color: 'rgba(226, 232, 240, 0.5)'
                },
                ticks: {
                    font: {
                        size: 12
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 12
                    }
                }
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    }
});

// Populate Table
const tableBody = document.getElementById('tableBody');
citiesData.forEach(city => {
    const row = document.createElement('tr');
    
    // Rank badge
    let rankClass = 'other';
    if (city.rank <= 3) rankClass = 'top-3';
    else if (city.rank <= 10) rankClass = 'top-10';
    
    // Simulate trend
    const trendValue = Math.random();
    let trend = '';
    let trendClass = '';
    if (trendValue > 0.6) {
        trend = '↗ +' + Math.floor(Math.random() * 5);
        trendClass = 'trend-up';
    } else if (trendValue < 0.3) {
        trend = '↘ -' + Math.floor(Math.random() * 3);
        trendClass = 'trend-down';
    } else {
        trend = '→ Stable';
        trendClass = 'trend-stable';
    }
    
    row.innerHTML = `
        <td><span class="rank-badge ${rankClass}">${city.rank}</span></td>
        <td>
            <div class="city-name">${city.flag} ${city.city}</div>
        </td>
        <td><span class="country-name">${city.country}</span></td>
        <td><span class="billionaire-count">${city.billionaires}</span></td>
        <td><span class="${trendClass}">${trend}</span></td>
    `;
    
    tableBody.appendChild(row);
});

// Add smooth animations on load
window.addEventListener('load', () => {
    document.querySelectorAll('.stat-card, .chart-card, .table-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Simulate live data updates (every 30 seconds)
setInterval(() => {
    // Update timestamp
    document.getElementById('lastUpdated').textContent = new Date().toLocaleString();
    
    // Add subtle animation to live indicator
    const indicator = document.querySelector('.live-indicator');
    indicator.style.transform = 'scale(1.1)';
    setTimeout(() => {
        indicator.style.transform = 'scale(1)';
    }, 200);
}, 30000);

