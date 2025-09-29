/**
 * API 관련 설정을 관리합니다.
 * .env 파일에서 VITE_API_BASE_URL 변수를 읽어옵니다.
 * 만약 변수가 없다면, 기본값으로 'http://localhost:3001/api'를 사용합니다.
 */
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export default API_BASE_URL;
