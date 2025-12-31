// Dashboard JavaScript for BPBD DIY
document.addEventListener('DOMContentLoaded', function () {
    loadDashboardData();
});

async function loadDashboardData() {
    try {
        const response = await fetch('../assets/data/dashboard.json');
        const data = await response.json();

        // Update statistics cards
        updateStatistics(data.statistics);

        // Create charts
        createDisasterTypesChart(data.disasterTypes);
        createDisasterByRegionChart(data.disasterByRegion);
        createSchoolsByLevelChart(data.schoolsByLevel);
        createKecamatanStatusChart(data.kecamatanStatus);

        // Populate recent disasters table
        populateRecentDisasters(data.recentDisasters);

    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

function updateStatistics(stats) {
    document.getElementById('totalSchools').textContent = stats.totalSchools;
    document.getElementById('totalDisasters').textContent = stats.totalDisasters;
    document.getElementById('totalKecamatan').textContent = stats.totalKecamatan;
    document.getElementById('totalFacilities').textContent = stats.totalFacilities;
}

function createDisasterTypesChart(data) {
    const ctx = document.getElementById('disasterTypesChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Jumlah Kejadian',
                data: data.data,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createDisasterByRegionChart(data) {
    const ctx = document.getElementById('disasterByRegionChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: [
                    'rgba(255, 107, 53, 0.9)',
                    'rgba(247, 147, 30, 0.9)',
                    'rgba(231, 76, 60, 0.9)',
                    'rgba(39, 174, 96, 0.9)',
                    'rgba(52, 152, 219, 0.9)'
                ],
                borderColor: [
                    'rgba(255, 107, 53, 1)',
                    'rgba(247, 147, 30, 1)',
                    'rgba(231, 76, 60, 1)',
                    'rgba(39, 174, 96, 1)',
                    'rgba(52, 152, 219, 1)'
                ],
                borderWidth: 3,
                hoverBorderWidth: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 107, 53, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    cornerRadius: 8
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

function createSchoolsByLevelChart(data) {
    const ctx = document.getElementById('schoolsByLevelChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: [
                    'rgba(255, 107, 53, 0.9)',
                    'rgba(247, 147, 30, 0.9)',
                    'rgba(231, 76, 60, 0.9)'
                ],
                borderColor: [
                    'rgba(255, 107, 53, 1)',
                    'rgba(247, 147, 30, 1)',
                    'rgba(231, 76, 60, 1)'
                ],
                borderWidth: 3,
                hoverBorderWidth: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 107, 53, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    cornerRadius: 8
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

function createKecamatanStatusChart(data) {
    const ctx = document.getElementById('kecamatanStatusChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Jumlah Kecamatan',
                data: data.data,
                backgroundColor: [
                    'rgba(255, 107, 53, 0.8)',
                    'rgba(247, 147, 30, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 107, 53, 1)',
                    'rgba(247, 147, 30, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 107, 53, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 107, 53, 0.1)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 107, 53, 0.1)'
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart',
                onComplete: function () {
                    // Add glow effect after animation
                    const chart = this;
                    const ctx = chart.ctx;
                    ctx.shadowColor = 'rgba(255, 107, 53, 0.5)';
                    ctx.shadowBlur = 10;
                    chart.render();
                }
            }
        }
    });
}

function populateRecentDisasters(disasters) {
    const tbody = document.getElementById('recentDisastersTable');
    tbody.innerHTML = '';

    disasters.forEach(disaster => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${disaster.tanggal}</td>
            <td>${disaster.jenis}</td>
            <td>${disaster.lokasi}</td>
            <td>${disaster.korban}</td>
            <td><span class="badge ${disaster.status === 'Selesai' ? 'bg-success' : 'bg-warning'}">${disaster.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}
