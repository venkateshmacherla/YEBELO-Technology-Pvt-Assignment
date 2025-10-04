import React from 'react';

export default function TokenSelector({ tokens, onSelect }: { tokens: string[], onSelect: (token: string) => void }) {
    return (
        <select title="Select a token" onChange={(e) => onSelect(e.target.value)}>
            {tokens.map(token => <option key={token} value={token}>{token}</option>)}
        </select>
    );
}
