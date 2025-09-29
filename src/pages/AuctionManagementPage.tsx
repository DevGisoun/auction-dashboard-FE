import React, { useState, useEffect, useCallback } from 'react';
import { Trash2, TrendingUp, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

import type { Auction } from '@/types/types';
import API_BASE_URL from '@/lib/api';

const AuctionManagementPage: React.FC = () => {
    const [auctions, setAuctions] = useState<Auction[]>([]);
    const fetchAuctions = useCallback(async () => {
        const response = await fetch(`${API_BASE_URL}/auctions`);
        setAuctions(await response.json());
    }, []);

    useEffect(() => {
        fetchAuctions();
    }, [fetchAuctions]);

    const handleDelete = async (auctionId: number) => {
        if (confirm('정말로 이 입찰 내역을 삭제하시겠습니까?')) {
            await fetch(`${API_BASE_URL}/auctions/${auctionId}`, {
                method: 'DELETE',
            });
            fetchAuctions();
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>입찰 관리</CardTitle>
                <CardDescription>
                    시스템의 모든 입찰 내역을 관리합니다.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>상태</TableHead>
                            <TableHead>상품명</TableHead>
                            <TableHead>입찰자</TableHead>
                            <TableHead>입찰가</TableHead>
                            <TableHead>입찰 시간</TableHead>
                            <TableHead className="text-right">작업</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {auctions.map((auction) => (
                            <TableRow
                                key={auction.id}
                                className={
                                    auction.isWinningBid ? 'bg-yellow-100' : ''
                                }
                            >
                                <TableCell>
                                    {auction.isWinningBid ? (
                                        <Badge
                                            variant="default"
                                            className="bg-yellow-500 text-white"
                                        >
                                            <Trophy className="mr-1 h-3 w-3" />{' '}
                                            낙찰
                                        </Badge>
                                    ) : auction.isHighest ? (
                                        <Badge
                                            variant="secondary"
                                            className="bg-green-600 text-white"
                                        >
                                            <TrendingUp className="mr-1 h-3 w-3" />{' '}
                                            최고가
                                        </Badge>
                                    ) : null}
                                </TableCell>
                                <TableCell>{auction.Good?.name}</TableCell>
                                <TableCell>{auction.User?.nick}</TableCell>
                                <TableCell>
                                    {auction.bid.toLocaleString()}원
                                </TableCell>
                                <TableCell>
                                    {new Date(
                                        auction.createdAt
                                    ).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        onClick={() => handleDelete(auction.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

export default AuctionManagementPage;
