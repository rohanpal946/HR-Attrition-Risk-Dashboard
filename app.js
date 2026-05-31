/**
 * HR Analytics Insights Dashboard - Core Application Logic
 * Simulating PwC People & Organisation Practice Consulting Dashboard
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dashboard State Management
    let activeTab = 'tab-executive';
    let filteredData = [...HR_DATA];
    let charts = {}; // Storing Chart.js references for destruction/creation
    
    // UI Elements
    const tabNavItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    const filterDept = document.getElementById('filter-department');
    const filterOT = document.getElementById('filter-overtime');
    const filterGender = document.getElementById('filter-gender');
    const filterWorkLife = document.getElementById('filter-worklife');
    const btnReset = document.getElementById('reset-filters');
    
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    
    // ROI elements
    const sliderRetention = document.getElementById('slider-retention');
    const sliderRetentionVal = document.getElementById('slider-retention-val');
    const sliderCost = document.getElementById('slider-cost');
    const sliderCostVal = document.getElementById('slider-cost-val');
    const roiSavingsValue = document.getElementById('roi-savings-value');
    
    // Search element
    const searchRiskInput = document.getElementById('search-active-employees');
    
    // 2. Theme Toggle Controller
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', nextTheme);
        themeIcon.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
        themeText.textContent = nextTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
        
        // Re-draw charts with updated styles for fonts/grids
        drawCharts();
    });
    
    // 3. Tab Navigation Controller
    tabNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            if (activeTab === targetTab) return;
            
            // Toggle active classes
            tabNavItems.forEach(i => i.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            item.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            targetPane.classList.add('active');
            
            activeTab = targetTab;
            
            // Re-render components unique to tabs
            if (targetTab === 'tab-executive' || targetTab === 'tab-deepdive') {
                drawCharts();
            } else if (targetTab === 'tab-risk') {
                renderRiskExplorer();
            } else if (targetTab === 'tab-recommendations') {
                calculateROI();
            }
        });
    });
    
    // 4. Data Filtering Engine
    function applyFilters() {
        const deptVal = filterDept.value;
        const otVal = filterOT.value;
        const genderVal = filterGender.value;
        const workLifeVal = filterWorkLife.value;
        
        filteredData = HR_DATA.filter(emp => {
            // Department Filter
            if (deptVal !== 'All' && emp.Department !== deptVal) return false;
            // Overtime Filter
            if (otVal !== 'All' && emp.OverTime !== otVal) return false;
            // Gender Filter
            if (genderVal !== 'All' && emp.Gender !== genderVal) return false;
            // Work Life Balance Filter
            if (workLifeVal !== 'All' && emp.WorkLifeBalance.toString() !== workLifeVal) return false;
            
            return true;
        });
        
        // Update the dashboard visuals and KPIs
        updateKPIs();
        
        if (activeTab === 'tab-executive' || activeTab === 'tab-deepdive') {
            drawCharts();
        } else if (activeTab === 'tab-risk') {
            renderRiskExplorer();
        } else if (activeTab === 'tab-recommendations') {
            calculateROI();
        }
    }
    
    // Bind filter listeners
    filterDept.addEventListener('change', applyFilters);
    filterOT.addEventListener('change', applyFilters);
    filterGender.addEventListener('change', applyFilters);
    filterWorkLife.addEventListener('change', applyFilters);
    
    btnReset.addEventListener('click', () => {
        filterDept.value = 'All';
        filterOT.value = 'All';
        filterGender.value = 'All';
        filterWorkLife.value = 'All';
        applyFilters();
    });
    
    // 5. Update KPI Display Ribbon
    function updateKPIs() {
        const total = filteredData.length;
        const exits = filteredData.filter(emp => emp.Attrition === 'Yes').length;
        const active = total - exits;
        const rate = total > 0 ? (exits / total) * 100 : 0;
        
        const sumMonthlyIncome = filteredData.reduce((acc, curr) => acc + curr.MonthlyIncome, 0);
        const avgMonthlyIncome = total > 0 ? sumMonthlyIncome / total : 0;
        
        // Update DOM
        document.getElementById('kpi-total-employees').textContent = total.toLocaleString();
        document.getElementById('kpi-active-employees').textContent = active.toLocaleString();
        document.getElementById('kpi-total-attrition').textContent = exits.toLocaleString();
        document.getElementById('kpi-attrition-rate').textContent = `${rate.toFixed(1)}%`;
        document.getElementById('kpi-monthly-income').textContent = `$${Math.round(avgMonthlyIncome).toLocaleString()}`;
        
        // Dynamic KPI attrition rate warning highlights
        const rateKpiCard = document.querySelector('.kpi-card.attrition-rate');
        const kpiTrendText = document.getElementById('kpi-attrition-trend');
        
        if (rate > 15) {
            rateKpiCard.style.borderColor = 'rgba(239, 68, 68, 0.4)';
            kpiTrendText.textContent = 'Critical threshold breached (>15%)';
            kpiTrendText.style.color = 'var(--accent-rose)';
        } else if (rate > 12) {
            rateKpiCard.style.borderColor = 'rgba(245, 158, 11, 0.4)';
            kpiTrendText.textContent = 'Warning zone (>12%)';
            kpiTrendText.style.color = 'var(--accent-amber)';
        } else {
            rateKpiCard.style.borderColor = 'var(--border-color)';
            kpiTrendText.textContent = 'Healthy retention rate (<12%)';
            kpiTrendText.style.color = 'var(--accent-emerald)';
        }
    }
    
    // Helper to get consistent theme colors for Chart.js
    function getChartThemeColors() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        return {
            textColor: isDark ? '#9ca3af' : '#64748b',
            gridColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            tooltipBg: isDark ? '#1f2937' : '#ffffff',
            tooltipBorder: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)',
            tooltipText: isDark ? '#f3f4f6' : '#0f172a'
        };
    }
    
    // 6. Dynamic Chart.js Visualization Generator
    function drawCharts() {
        const theme = getChartThemeColors();
        
        // Destroys existing charts if they exist to prevent memory leaks and hover bugs
        Object.keys(charts).forEach(key => {
            if (charts[key]) charts[key].destroy();
        });
        
        if (activeTab === 'tab-executive') {
            drawExecutiveCharts(theme);
        } else if (activeTab === 'tab-deepdive') {
            drawDeepDiveCharts(theme);
        }
    }
    
    function drawExecutiveCharts(theme) {
        // --- 1. DEPARTMENT ATTRITION RATE ---
        const deptCtx = document.getElementById('chart-dept-attrition').getContext('2d');
        const deptSummary = {};
        
        filteredData.forEach(emp => {
            if (!deptSummary[emp.Department]) {
                deptSummary[emp.Department] = { total: 0, exits: 0 };
            }
            deptSummary[emp.Department].total++;
            if (emp.Attrition === 'Yes') deptSummary[emp.Department].exits++;
        });
        
        const deptLabels = Object.keys(deptSummary);
        const deptRates = deptLabels.map(lbl => {
            const data = deptSummary[lbl];
            return data.total > 0 ? (data.exits / data.total) * 100 : 0;
        });
        
        charts.dept = new Chart(deptCtx, {
            type: 'bar',
            data: {
                labels: deptLabels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: deptRates,
                    backgroundColor: deptLabels.map(lbl => lbl === 'Sales' || lbl === 'Human Resources' ? 'rgba(239, 68, 68, 0.7)' : 'rgba(99, 102, 241, 0.7)'),
                    borderColor: deptLabels.map(lbl => lbl === 'Sales' || lbl === 'Human Resources' ? 'var(--accent-rose)' : 'var(--accent-indigo)'),
                    borderWidth: 1.5,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText,
                        callbacks: {
                            label: (context) => `Attrition Rate: ${context.parsed.x.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: value => `${value}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 40
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: theme.textColor }
                    }
                }
            }
        });
        
        // --- 2. ATTRITION BY TENURE ---
        const tenureCtx = document.getElementById('chart-tenure-attrition').getContext('2d');
        const tenureGroups = {
            '0-2 Yrs': { total: 0, exits: 0 },
            '3-5 Yrs': { total: 0, exits: 0 },
            '6-10 Yrs': { total: 0, exits: 0 },
            '11-20 Yrs': { total: 0, exits: 0 },
            '20+ Yrs': { total: 0, exits: 0 }
        };
        
        filteredData.forEach(emp => {
            const tenure = emp.YearsAtCompany;
            let group = '20+ Yrs';
            if (tenure <= 2) group = '0-2 Yrs';
            else if (tenure <= 5) group = '3-5 Yrs';
            else if (tenure <= 10) group = '6-10 Yrs';
            else if (tenure <= 20) group = '11-20 Yrs';
            
            tenureGroups[group].total++;
            if (emp.Attrition === 'Yes') tenureGroups[group].exits++;
        });
        
        const tenureLabels = Object.keys(tenureGroups);
        const tenureRates = tenureLabels.map(lbl => {
            const data = tenureGroups[lbl];
            return data.total > 0 ? (data.exits / data.total) * 100 : 0;
        });
        
        charts.tenure = new Chart(tenureCtx, {
            type: 'line',
            data: {
                labels: tenureLabels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: tenureRates,
                    borderColor: 'var(--accent-indigo)',
                    backgroundColor: 'var(--accent-indigo-glow)',
                    fill: true,
                    tension: 0.3,
                    borderWidth: 3,
                    pointBackgroundColor: 'var(--accent-indigo)',
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText,
                        callbacks: {
                            label: (context) => `Attrition Rate: ${context.parsed.y.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: theme.textColor }
                    },
                    y: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: value => `${value}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 40
                    }
                }
            }
        });
        
        // --- 3. ATTRITION BY SALARY SLAB ---
        const salaryCtx = document.getElementById('chart-salary-attrition').getContext('2d');
        const salarySlabs = {
            'Upto 5k': { active: 0, exits: 0 },
            '5k-10k': { active: 0, exits: 0 },
            '10k-15k': { active: 0, exits: 0 },
            '15k+': { active: 0, exits: 0 }
        };
        
        filteredData.forEach(emp => {
            const slab = emp.SalarySlab;
            if (salarySlabs[slab]) {
                if (emp.Attrition === 'Yes') salarySlabs[slab].exits++;
                else salarySlabs[slab].active++;
            }
        });
        
        const salaryLabels = Object.keys(salarySlabs);
        const activeSalaryData = salaryLabels.map(lbl => salarySlabs[lbl].active);
        const exitSalaryData = salaryLabels.map(lbl => salarySlabs[lbl].exits);
        
        charts.salary = new Chart(salaryCtx, {
            type: 'bar',
            data: {
                labels: salaryLabels,
                datasets: [
                    {
                        label: 'Active Employees',
                        data: activeSalaryData,
                        backgroundColor: 'rgba(16, 185, 129, 0.7)',
                        borderColor: 'var(--accent-emerald)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    },
                    {
                        label: 'Attrition Count',
                        data: exitSalaryData,
                        backgroundColor: 'rgba(239, 68, 68, 0.7)',
                        borderColor: 'var(--accent-rose)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { color: theme.textColor, boxWidth: 12 }
                    },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: theme.textColor }
                    },
                    y: {
                        stacked: false,
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor }
                    }
                }
            }
        });
        
        // --- 4. ATTRITION BY PERFORMANCE ---
        const perfCtx = document.getElementById('chart-performance-attrition').getContext('2d');
        const perfSummary = { 3: { total: 0, exits: 0 }, 4: { total: 0, exits: 0 } };
        
        filteredData.forEach(emp => {
            const rating = emp.PerformanceRating;
            if (perfSummary[rating]) {
                perfSummary[rating].total++;
                if (emp.Attrition === 'Yes') perfSummary[rating].exits++;
            }
        });
        
        const perfLabels = ['Rating 3 (Excellent)', 'Rating 4 (Outstanding)'];
        const perfRates = [
            perfSummary[3].total > 0 ? (perfSummary[3].exits / perfSummary[3].total) * 100 : 0,
            perfSummary[4].total > 0 ? (perfSummary[4].exits / perfSummary[4].total) * 100 : 0
        ];
        
        charts.performance = new Chart(perfCtx, {
            type: 'bar',
            data: {
                labels: perfLabels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: perfRates,
                    backgroundColor: ['rgba(99, 102, 241, 0.7)', 'rgba(239, 68, 68, 0.7)'],
                    borderColor: ['var(--accent-indigo)', 'var(--accent-rose)'],
                    borderWidth: 1.5,
                    borderRadius: 6,
                    barThickness: 45
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText,
                        callbacks: {
                            label: (context) => `Attrition Rate: ${context.parsed.y.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: theme.textColor }
                    },
                    y: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: value => `${value}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 25
                    }
                }
            }
        });
    }
    
    function drawDeepDiveCharts(theme) {
        // --- 1. OVERTIME ATTRITION IMPACT ---
        const otCtx = document.getElementById('chart-overtime-attrition').getContext('2d');
        const depts = ['Sales', 'Research & Development', 'Human Resources'];
        
        const otYesRates = depts.map(dept => {
            const list = filteredData.filter(emp => emp.Department === dept && emp.OverTime === 'Yes');
            const exits = list.filter(emp => emp.Attrition === 'Yes').length;
            return list.length > 0 ? (exits / list.length) * 100 : 0;
        });
        
        const otNoRates = depts.map(dept => {
            const list = filteredData.filter(emp => emp.Department === dept && emp.OverTime === 'No');
            const exits = list.filter(emp => emp.Attrition === 'Yes').length;
            return list.length > 0 ? (exits / list.length) * 100 : 0;
        });
        
        charts.overtime = new Chart(otCtx, {
            type: 'bar',
            data: {
                labels: depts,
                datasets: [
                    {
                        label: 'Overtime Workers',
                        data: otYesRates,
                        backgroundColor: 'rgba(239, 68, 68, 0.7)',
                        borderColor: 'var(--accent-rose)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    },
                    {
                        label: 'Standard Workers (No OT)',
                        data: otNoRates,
                        backgroundColor: 'rgba(16, 185, 129, 0.7)',
                        borderColor: 'var(--accent-emerald)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { color: theme.textColor } },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText,
                        callbacks: {
                            label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: theme.textColor } },
                    y: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: val => `${val}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 50
                    }
                }
            }
        });
        
        // --- 2. EDUCATION FIELD ATTRITION ---
        const eduCtx = document.getElementById('chart-education-attrition').getContext('2d');
        const eduSummary = {};
        
        filteredData.forEach(emp => {
            const field = emp.EducationField;
            if (!eduSummary[field]) eduSummary[field] = { total: 0, exits: 0 };
            eduSummary[field].total++;
            if (emp.Attrition === 'Yes') eduSummary[field].exits++;
        });
        
        const eduLabels = Object.keys(eduSummary);
        const eduRates = eduLabels.map(lbl => {
            const data = eduSummary[lbl];
            return data.total > 0 ? (data.exits / data.total) * 100 : 0;
        });
        
        charts.education = new Chart(eduCtx, {
            type: 'bar',
            data: {
                labels: eduLabels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: eduRates,
                    backgroundColor: 'rgba(99, 102, 241, 0.7)',
                    borderColor: 'var(--accent-indigo)',
                    borderWidth: 1.5,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText,
                        callbacks: {
                            label: (context) => `Attrition Rate: ${context.parsed.x.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: val => `${val}%` },
                        max: 30
                    },
                    y: { grid: { display: false }, ticks: { color: theme.textColor } }
                }
            }
        });
        
        // --- 3. SATISFACTION SCALING ---
        const satCtx = document.getElementById('chart-satisfaction-attrition').getContext('2d');
        const levels = [1, 2, 3, 4];
        
        const jobSatRates = levels.map(lvl => {
            const list = filteredData.filter(emp => emp.JobSatisfaction === lvl);
            const exits = list.filter(emp => emp.Attrition === 'Yes').length;
            return list.length > 0 ? (exits / list.length) * 100 : 0;
        });
        
        const envSatRates = levels.map(lvl => {
            const list = filteredData.filter(emp => emp.EnvironmentSatisfaction === lvl);
            const exits = list.filter(emp => emp.Attrition === 'Yes').length;
            return list.length > 0 ? (exits / list.length) * 100 : 0;
        });
        
        charts.satisfaction = new Chart(satCtx, {
            type: 'bar',
            data: {
                labels: ['1 - Low', '2 - Medium', '3 - High', '4 - Very High'],
                datasets: [
                    {
                        label: 'Job Satisfaction Attrition',
                        data: jobSatRates,
                        backgroundColor: 'rgba(99, 102, 241, 0.7)',
                        borderColor: 'var(--accent-indigo)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    },
                    {
                        label: 'Environment Satisfaction Attrition',
                        data: envSatRates,
                        backgroundColor: 'rgba(139, 92, 246, 0.7)',
                        borderColor: 'var(--accent-violet)',
                        borderWidth: 1.5,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { color: theme.textColor } },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText
                    }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: theme.textColor } },
                    y: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: val => `${val}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 35
                    }
                }
            }
        });
        
        // --- 4. DISTANCE FROM HOME ---
        const distCtx = document.getElementById('chart-distance-attrition').getContext('2d');
        const distGroups = {
            'Near (0-5 mi)': { total: 0, exits: 0 },
            'Commute (6-15 mi)': { total: 0, exits: 0 },
            'Far (16-30 mi)': { total: 0, exits: 0 }
        };
        
        filteredData.forEach(emp => {
            const dist = emp.DistanceFromHome;
            let bracket = 'Far (16-30 mi)';
            if (dist <= 5) bracket = 'Near (0-5 mi)';
            else if (dist <= 15) bracket = 'Commute (6-15 mi)';
            
            distGroups[bracket].total++;
            if (emp.Attrition === 'Yes') distGroups[bracket].exits++;
        });
        
        const distLabels = Object.keys(distGroups);
        const distRates = distLabels.map(lbl => {
            const data = distGroups[lbl];
            return data.total > 0 ? (data.exits / data.total) * 100 : 0;
        });
        
        charts.distance = new Chart(distCtx, {
            type: 'line',
            data: {
                labels: distLabels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: distRates,
                    borderColor: 'var(--accent-rose)',
                    backgroundColor: 'var(--accent-rose-glow)',
                    fill: true,
                    tension: 0.3,
                    borderWidth: 3,
                    pointBackgroundColor: 'var(--accent-rose)',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: theme.tooltipBg,
                        borderColor: theme.tooltipBorder,
                        borderWidth: 1,
                        titleColor: theme.tooltipText,
                        bodyColor: theme.tooltipText
                    }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: theme.textColor } },
                    y: {
                        grid: { color: theme.gridColor },
                        ticks: { color: theme.textColor, callback: val => `${val}%` },
                        title: { display: true, text: 'Attrition Rate', color: theme.textColor },
                        max: 25
                    }
                }
            }
        });
    }
    
    // 7. Proactive Employee Attrition Risk Explorer Table
    function renderRiskExplorer() {
        const tbody = document.getElementById('risk-table-body');
        tbody.innerHTML = '';
        
        const searchQuery = searchRiskInput.value.toLowerCase().trim();
        
        // Filter: ONLY currently active employees
        const activeEmployees = filteredData.filter(emp => emp.Attrition === 'No');
        
        const scoredEmployees = activeEmployees.map(emp => {
            // RISK SCORE HEURISTIC MODEL:
            // 1. Works Overtime = +1
            // 2. Tenure (YearsAtCompany) <= 2 = +1
            // 3. Compensation (MonthlyIncome) < 5000 = +1
            let score = 0;
            if (emp.OverTime === 'Yes') score++;
            if (emp.YearsAtCompany <= 2) score++;
            if (emp.MonthlyIncome < 5000) score++;
            
            let category = 'Low';
            if (score === 3) category = 'High';
            else if (score === 2) category = 'Medium';
            
            return { ...emp, riskScore: score, riskCategory: category };
        });
        
        // Sort employees: High risk first, then alphabetical/EmpID
        scoredEmployees.sort((a, b) => b.riskScore - a.riskScore || a.EmpID.localeCompare(b.EmpID));
        
        // Filter by Search Box Query
        const finalRoster = scoredEmployees.filter(emp => {
            if (!searchQuery) return true;
            return emp.EmpID.toLowerCase().includes(searchQuery) ||
                   emp.JobRole.toLowerCase().includes(searchQuery) ||
                   emp.Department.toLowerCase().includes(searchQuery);
        });
        
        if (finalRoster.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="empty-state">
                        No active employees matching active search criteria and filter selections.
                    </td>
                </tr>
            `;
            return;
        }
        
        // Build table rows
        finalRoster.forEach(emp => {
            const tr = document.createElement('tr');
            
            const riskClass = emp.riskCategory.toLowerCase();
            const otBadge = emp.OverTime === 'Yes' ? '<span class="yes-badge">Yes</span>' : '<span class="no-badge">No</span>';
            
            tr.innerHTML = `
                <td><strong>${emp.EmpID}</strong></td>
                <td>${emp.JobRole}</td>
                <td>${emp.Department}</td>
                <td><span class="risk-badge ${riskClass}">${emp.riskCategory} Risk</span></td>
                <td>$${emp.MonthlyIncome.toLocaleString()}</td>
                <td>${otBadge}</td>
                <td>${emp.YearsAtCompany} years</td>
                <td>${emp.WorkLifeBalance} / 4</td>
            `;
            
            tbody.appendChild(tr);
        });
    }
    
    // Bind search roster listener
    searchRiskInput.addEventListener('input', renderRiskExplorer);
    
    // 8. Dynamic Consulting ROI Savings Calculator
    function calculateROI() {
        const totalExits = filteredData.filter(emp => emp.Attrition === 'Yes').length;
        const targetPercent = parseInt(sliderRetention.value) / 100;
        const costPerExit = parseInt(sliderCost.value);
        
        // Potential Savings = Attrition Exits * % Reduced * Cost per exit
        const potentialSavings = Math.round(totalExits * targetPercent * costPerExit);
        
        // Update values in UI
        sliderRetentionVal.textContent = `${sliderRetention.value}%`;
        sliderCostVal.textContent = `$${costPerExit.toLocaleString()}`;
        roiSavingsValue.textContent = `$${potentialSavings.toLocaleString()}`;
    }
    
    sliderRetention.addEventListener('input', calculateROI);
    sliderCost.addEventListener('input', calculateROI);
    
    // 9. Initial Load Trigger
    updateKPIs();
    drawCharts();
});
