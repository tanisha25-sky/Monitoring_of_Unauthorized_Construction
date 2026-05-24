import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart, CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, Tooltip, Legend,
} from 'chart.js';
Chart.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend);

export function ZoneBar({ data }) {
  return <Bar data={{
    labels: data.map(d => d._id || 'N/A'),
    datasets: [{ label: 'Cases', data: data.map(d => d.count), backgroundColor: '#1e6fe0' }],
  }} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
}

export function TrendLine() {
  const labels = ['Sep','Oct','Nov','Dec','Jan','Feb'];
  return <Line data={{
    labels,
    datasets: [
      { label: 'Detected', data: [28,35,42,38,50,47], borderColor: '#dc2626', tension: .3 },
      { label: 'Resolved', data: [20,25,30,33,38,42], borderColor: '#16a34a', tension: .3 },
    ],
  }} />;
}

export function RiskDoughnut({ counts = { low: 0, medium: 0, high: 0 } }) {
  return <Doughnut data={{
    labels: ['Low','Medium','High'],
    datasets: [{ data: [counts.low, counts.medium, counts.high],
      backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'] }],
  }} />;
}
