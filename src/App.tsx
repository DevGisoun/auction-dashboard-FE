import React, { useState } from 'react';
import { LayoutDashboard, Users, ShoppingBag, Gavel, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import type { ViewType } from '@/types/types';

// Page Components
import OverviewPage from '@/pages/OverviewPage';
import UserManagementPage from '@/pages/UserManagementPage';
import GoodManagementPage from '@/pages/GoodManagementPage';
import AuctionManagementPage from '@/pages/AuctionManagementPage';
import NavLinks from '@/components/nav/NavLinks';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<ViewType>('overview');

    const renderContent = () => {
        switch (activeView) {
            case 'users':
                return <UserManagementPage />;
            case 'goods':
                return <GoodManagementPage />;
            case 'auctions':
                return <AuctionManagementPage />;
            case 'overview':
            default:
                return <OverviewPage setActiveView={setActiveView} />;
        }
    };

    return (
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
            {/* Desktop Sidebar */}
            <aside className="hidden border-r bg-muted/40 md:block">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <a
                            href="/"
                            className="flex items-center gap-2 font-semibold"
                        >
                            <Gavel className="h-6 w-6" />
                            <span className="">Auction Admin</span>
                        </a>
                    </div>
                    <div className="flex-1">
                        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                            <Button
                                variant={
                                    activeView === 'overview'
                                        ? 'secondary'
                                        : 'ghost'
                                }
                                onClick={() => setActiveView('overview')}
                                className="justify-start gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                            >
                                <LayoutDashboard className="h-4 w-4" /> 개요
                            </Button>
                            <Button
                                variant={
                                    activeView === 'users'
                                        ? 'secondary'
                                        : 'ghost'
                                }
                                onClick={() => setActiveView('users')}
                                className="justify-start gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                            >
                                <Users className="h-4 w-4" /> 사용자 관리
                            </Button>
                            <Button
                                variant={
                                    activeView === 'goods'
                                        ? 'secondary'
                                        : 'ghost'
                                }
                                onClick={() => setActiveView('goods')}
                                className="justify-start gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                            >
                                <ShoppingBag className="h-4 w-4" /> 상품 관리
                            </Button>
                            <Button
                                variant={
                                    activeView === 'auctions'
                                        ? 'secondary'
                                        : 'ghost'
                                }
                                onClick={() => setActiveView('auctions')}
                                className="justify-start gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                            >
                                <Gavel className="h-4 w-4" /> 입찰 관리
                            </Button>
                        </nav>
                    </div>
                </div>
            </aside>

            {/* Mobile Header & Main Content */}
            <div className="flex flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="shrink-0"
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">
                                    Toggle navigation menu
                                </span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="flex flex-col">
                            <NavLinks
                                activeView={activeView}
                                setActiveView={setActiveView}
                            />
                        </SheetContent>
                    </Sheet>
                    <div className="w-full text-center font-bold">
                        Auction Admin
                    </div>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-gray-100/40">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default App;
