document.addEventListener('DOMContentLoaded', () => {
    const toggleUsageButton = document.getElementById('toggle-usage');
    const usageChartContainer = document.getElementById('usage-chart');

    let isWeekly = true;

    const weeklyData = [10, 15, 20, 25, 30, 35, 40];
    const monthlyData = [300, 320, 310, 330, 340, 350, 360];

    const renderChart = (data, title) => {
        Highcharts.chart(usageChartContainer, {
            chart: {
                type: 'line',
                backgroundColor: '#1e1e1e',
            },
            title: {
                text: title,
                style: { color: '#ffffff' },
            },
            xAxis: {
                categories: isWeekly ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                labels: { style: { color: '#ffffff' } },
            },
            yAxis: {
                title: {
                    text: '用電量 (kWh)',
                    style: { color: '#ffffff' },
                },
                labels: { style: { color: '#ffffff' } },
            },
            series: [{
                name: '用電量',
                data: data,
                color: '#6200ea',
            }],
        });
    };

    toggleUsageButton.addEventListener('click', () => {
        isWeekly = !isWeekly;
        toggleUsageButton.textContent = isWeekly ? '切換至本月' : '切換至本週';
        renderChart(isWeekly ? weeklyData : monthlyData, isWeekly ? '本週用電量' : '本月用電量');
    });

    renderChart(weeklyData, '本週用電量');
});