import React from 'react';
import { LayoutDashboard, Users, ShoppingBag, Gavel } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ViewType } from '@/types/types';

const NavLinks: React.FC<{
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
}> = ({ activeView, setActiveView }) => {
    const handleNavClick = (view: ViewType) => {
        setActiveView(view);
    };

    return (
        <nav className="grid gap-2 text-lg font-medium">
            <a
                href="#"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
                <Gavel className="h-6 w-6" />
                <span>Auction Admin</span>
            </a>
            <Button
                variant={activeView === 'overview' ? 'secondary' : 'ghost'}
                onClick={() => handleNavClick('overview')}
                className="justify-start gap-2"
            >
                <LayoutDashboard className="h-5 w-5" />
                개요
            </Button>
            <Button
                variant={activeView === 'users' ? 'secondary' : 'ghost'}
                onClick={() => handleNavClick('users')}
                className="justify-start gap-2"
            >
                <Users className="h-5 w-5" />
                사용자 관리
            </Button>
            <Button
                variant={activeView === 'goods' ? 'secondary' : 'ghost'}
                onClick={() => handleNavClick('goods')}
                className="justify-start gap-2"
            >
                <ShoppingBag className="h-5 w-5" />
                상품 관리
            </Button>
            <Button
                variant={activeView === 'auctions' ? 'secondary' : 'ghost'}
                onClick={() => handleNavClick('auctions')}
                className="justify-start gap-2"
            >
                <Gavel className="h-5 w-5" />
                입찰 관리
            </Button>
        </nav>
    );
};

export default NavLinks;
