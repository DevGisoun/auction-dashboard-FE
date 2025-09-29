import React from 'react';

// Props 타입 정의
interface StatusDisplayProps {
    loading: boolean;
    error: string | null;
    type: string;
}

const StatusDisplay: React.FC<StatusDisplayProps> = ({
    loading,
    error,
    type,
}) => {
    if (loading)
        return (
            <div className="text-center p-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-4">{type} 목록을 불러오는 중...</p>
            </div>
        );

    if (error)
        return (
            <div className="text-center p-8 text-red-600">에러: {error}</div>
        );

    return null;
};

export default StatusDisplay;
