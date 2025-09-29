/**
 * =================================================================
 * API 응답 데이터 타입 정의
 * =================================================================
 * - 이 파일은 백엔드 API로부터 받는 데이터의 구조를 TypeScript 인터페이스와 타입으로 정의합니다.
 * - 프로젝트 전체에서 데이터 타입을 일관되게 관리하고, 코드 자동완성 및 타입 안정성을 높입니다.
 */

// --- 공통 & 개요 페이지 타입 ---

/**
 * 대시보드에서 현재 활성화된 뷰(페이지)를 나타내는 타입
 */
export type ViewType = 'overview' | 'users' | 'goods' | 'auctions';

/**
 * 개요 페이지의 통계 데이터 구조
 */
export interface OverviewData {
    userCount: number;
    goodCount: number;
    auctionCount: number;
}

// --- 모델별 데이터 타입 ---

/**
 * 사용자(User) 데이터 구조
 */
export interface User {
    id: number;
    email: string;
    nick: string;
    money: number;
    createdAt: string; // ISO 8601 형식의 날짜 문자열
    updatedAt: string;
}

/**
 * 상품(Good) 데이터 구조
 * - 상품 소유자(Owner) 정보를 포함할 수 있습니다.
 */
export interface Good {
    id: number;
    name: string;
    img: string | null;
    price: number;
    createdAt: string;
    SoldId?: number | null;
    Owner?: {
        // User 모델의 일부 정보 (선택적)
        nick: string;
    };
}

/**
 * 입찰(Auction) 데이터 구조
 * - 입찰자(User)와 입찰 상품(Good) 정보를 포함할 수 있습니다.
 */
export interface Auction {
    id: number;
    bid: number;
    msg: string | null;
    createdAt: string;
    User?: {
        // User 모델의 일부 정보 (선택적)
        nick: string;
    };
    Good?: {
        // Good 모델의 일부 정보 (선택적)
        name: string;
    };
    isHighest: boolean;
    isWinningBid: boolean;
}
