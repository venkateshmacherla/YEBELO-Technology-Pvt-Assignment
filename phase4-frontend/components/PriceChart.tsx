import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from 'chart.js';
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function PriceChart({ data }: { data: { timestamp: string; price: number }[] }) {
    const chartData = {
        labels: data.map(d => d.timestamp),
        datasets: [
            {
                label: 'Price',
                data: data.map(d => d.price),
                borderColor: 'blue',
                fill: false,
            },
        ],
    };

    return <Line data={chartData} />;
}
