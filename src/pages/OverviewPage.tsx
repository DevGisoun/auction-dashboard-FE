import React, { useState, useEffect } from 'react';
import { Users, ShoppingBag, Gavel } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import type { OverviewData, ViewType } from '@/types/types';
import API_BASE_URL from '@/lib/api';

const OverviewPage: React.FC<{ setActiveView: (view: ViewType) => void }> = ({
    setActiveView,
}) => {
    const [data, setData] = useState<OverviewData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/overview`);
                if (!response.ok)
                    throw new Error('데이터를 불러오지 못했습니다.');
                const result: OverviewData = await response.json();
                setData(result);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div>로딩 중...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">개요</h1>
            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <Users className="h-8 w-8 text-gray-500" />
                        <CardTitle className="text-4xl font-bold">
                            {data?.userCount ?? 'N/A'}
                        </CardTitle>
                        <CardDescription>등록된 사용자</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button
                            onClick={() => setActiveView('users')}
                            className="w-full"
                        >
                            관리하기
                        </Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader>
                        <ShoppingBag className="h-8 w-8 text-gray-500" />
                        <CardTitle className="text-4xl font-bold">
                            {data?.goodCount ?? 'N/A'}
                        </CardTitle>
                        <CardDescription>등록된 상품</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button
                            onClick={() => setActiveView('goods')}
                            className="w-full"
                        >
                            관리하기
                        </Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader>
                        <Gavel className="h-8 w-8 text-gray-500" />
                        <CardTitle className="text-4xl font-bold">
                            {data?.auctionCount ?? 'N/A'}
                        </CardTitle>
                        <CardDescription>총 입찰 수</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button
                            onClick={() => setActiveView('auctions')}
                            className="w-full"
                        >
                            관리하기
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};

export default OverviewPage;
