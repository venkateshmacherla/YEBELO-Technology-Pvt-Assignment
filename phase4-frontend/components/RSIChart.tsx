import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from 'chart.js';
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function RSIChart({ data }: { data: { timestamp: string; rsi: number }[] }) {
    const chartData = {
        labels: data.map(d => d.timestamp),
        datasets: [
            {
                label: 'RSI',
                data: data.map(d => d.rsi),
                borderColor: 'green',
                fill: false,
            },
            {
                label: 'Overbought (70)',
                data: Array(data.length).fill(70),
                borderColor: 'red',
                borderDash: [5, 5],
            },
            {
                label: 'Oversold (30)',
                data: Array(data.length).fill(30),
                borderColor: 'orange',
                borderDash: [5, 5],
            },
        ],
    };

    return <Line data={chartData} />;
}
