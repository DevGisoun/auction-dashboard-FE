import React, { useState, useEffect, useCallback } from 'react';
import { MoreHorizontal, Edit, UserX } from 'lucide-react';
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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { User } from '@/types/types';
import API_BASE_URL from '@/lib/api';

const UserManagementPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [editFormData, setEditFormData] = useState({ nick: '', money: '' });

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/users`);
        const data = await response.json();
        setUsers(data);
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleEditClick = (user: User) => {
        setSelectedUser(user);
        setEditFormData({ nick: user.nick, money: String(user.money) });
        setIsEditDialogOpen(true);
    };

    const handleEditSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;
        await fetch(`${API_BASE_URL}/users/${selectedUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...editFormData,
                money: parseInt(editFormData.money),
            }),
        });
        setIsEditDialogOpen(false);
        fetchUsers();
    };

    const handleDelete = async (userId: number) => {
        if (confirm('정말로 이 사용자를 삭제하시겠습니까?')) {
            await fetch(`${API_BASE_URL}/users/${userId}`, {
                method: 'DELETE',
            });
            fetchUsers();
        }
    };

    if (loading) return <div>로딩 중...</div>;

    return (
        <Card>
            <CardHeader>
                <CardTitle>사용자 관리</CardTitle>
                <CardDescription>
                    시스템에 등록된 모든 사용자를 관리합니다.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>이메일</TableHead>
                            <TableHead>닉네임</TableHead>
                            <TableHead>보유 자산</TableHead>
                            <TableHead>가입일</TableHead>
                            <TableHead className="text-right">작업</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.nick}</TableCell>
                                <TableCell>
                                    {user.money.toLocaleString()}원
                                </TableCell>
                                <TableCell>
                                    {new Date(
                                        user.createdAt
                                    ).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                className="h-8 w-8 p-0"
                                            >
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    handleEditClick(user)
                                                }
                                            >
                                                <Edit className="mr-2 h-4 w-4" />
                                                수정
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    handleDelete(user.id)
                                                }
                                                className="text-red-600"
                                            >
                                                <UserX className="mr-2 h-4 w-4" />
                                                삭제
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>사용자 정보 수정</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEditSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="nick" className="text-right">
                                    닉네임
                                </Label>
                                <Input
                                    id="nick"
                                    value={editFormData.nick}
                                    onChange={(e) =>
                                        setEditFormData({
                                            ...editFormData,
                                            nick: e.target.value,
                                        })
                                    }
                                    className="col-span-3"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="money" className="text-right">
                                    보유 자산
                                </Label>
                                <Input
                                    id="money"
                                    type="number"
                                    value={editFormData.money}
                                    onChange={(e) =>
                                        setEditFormData({
                                            ...editFormData,
                                            money: e.target.value,
                                        })
                                    }
                                    className="col-span-3"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">저장</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </Card>
    );
};

export default UserManagementPage;
