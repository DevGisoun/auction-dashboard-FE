import React, { useState, useEffect, useCallback } from 'react';
import { PackageX } from 'lucide-react';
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
import type { Good } from '@/types/types';
import API_BASE_URL from '@/lib/api';
const AUCTION_SERVICE_URL =
    (import.meta as any).env?.VITE_AUCTION_SERVICE_URL ||
    'http://localhost:8093';

const GoodManagementPage: React.FC = () => {
    const [goods, setGoods] = useState<Good[]>([]);
    const fetchGoods = useCallback(async () => {
        const response = await fetch(`${API_BASE_URL}/goods`);
        setGoods(await response.json());
    }, []);

    useEffect(() => {
        fetchGoods();
    }, [fetchGoods]);

    const handleDelete = async (goodId: number) => {
        if (confirm('정말로 이 상품을 삭제하시겠습니까?')) {
            await fetch(`${API_BASE_URL}/goods/${goodId}`, {
                method: 'DELETE',
            });
            fetchGoods();
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>상품 관리</CardTitle>
                <CardDescription>
                    시스템에 등록된 모든 상품을 관리합니다.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>이미지</TableHead>
                            <TableHead>상품명</TableHead>
                            <TableHead>소유자</TableHead>
                            <TableHead>시작 가격</TableHead>
                            <TableHead>등록일</TableHead>
                            <TableHead className="text-right">작업</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {goods.map((good) => (
                            <TableRow key={good.id}>
                                <TableCell>{good.id}</TableCell>
                                <TableCell>
                                    <img
                                        src={`${AUCTION_SERVICE_URL}/img/${good.img}`}
                                        alt={good.name}
                                        className="h-16 w-16 object-cover rounded-md"
                                    />
                                </TableCell>
                                <TableCell>{good.name}</TableCell>
                                <TableCell>{good.Owner?.nick}</TableCell>
                                <TableCell>
                                    {good.price.toLocaleString()}원
                                </TableCell>
                                <TableCell>
                                    {new Date(
                                        good.createdAt
                                    ).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        onClick={() => handleDelete(good.id)}
                                    >
                                        <PackageX className="h-4 w-4" />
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

export default GoodManagementPage;
