'use client';

import { useEffect, useState } from 'react';
import PriceChart from '../components/PriceChart';
import RSIChart from '../components/RSIChart';
import TokenSelector from '../components/TokenSelector';

export default function DashboardPage() {
  const [selectedToken, setSelectedToken] = useState('TOKEN1');
  const [priceData, setPriceData] = useState([]);
  const [rsiData, setRsiData] = useState([]);

  useEffect(() => {
    fetch(`/api/price?token=${selectedToken}`)
      .then(res => res.json())
      .then(setPriceData)
      .catch(err => console.error('Price API Error:', err));

    fetch(`/api/rsi?token=${selectedToken}`)
      .then(res => res.json())
      .then(setRsiData)
      .catch(err => console.error('RSI API Error:', err));
  }, [selectedToken]);

  return (
    <main className="p-8 space-y-8">
      <h1 className="text-2xl font-bold">Pump.fun Analytics Dashboard</h1>
      <TokenSelector
        tokens={['TOKEN1', 'TOKEN2', 'TOKEN3']}
        onSelect={setSelectedToken}
      />
      <PriceChart data={priceData} />
      <RSIChart data={rsiData} />
    </main>
  );
}
