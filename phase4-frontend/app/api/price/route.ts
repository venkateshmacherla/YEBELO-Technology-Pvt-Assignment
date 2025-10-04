import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const url = new URL(request.url);
    const token = url.searchParams.get('token');

    if (!token) {
        return NextResponse.json({ error: 'Token is required' }, { status: 400 });
    }

    const mockData = Array.from({ length: 20 }, (_, i) => ({
        timestamp: `2025-10-04T11:${i.toString().padStart(2, '0')}:00`,
        price: Math.random() * 100 + 1,
    }));

    return NextResponse.json(mockData);
}
