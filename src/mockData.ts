import { StudentResult, School, Province } from './types';

export const PROVINCES: Province[] = [
  { id: 'hn', name: 'Hà Nội' },
  { id: 'hcm', name: 'TP. Hồ Chí Minh' },
  { id: 'dn', name: 'Đà Nẵng' },
  { id: 'hp', name: 'Hải Phòng' },
  { id: 'ct', name: 'Cần Thơ' },
];

export const MOCK_SCHOOLS: School[] = [
  { 
    id: '1', 
    name: 'THPT Chu Văn An', 
    cutoff2026: 42.5, 
    history: [
      { year: 2025, score: 43.25 },
      { year: 2024, score: 42.5 },
      { year: 2023, score: 43.0 }
    ],
    competitionRatio2026: '1/3.2',
    quota2026: 675,
    tier: 'high' 
  },
  { 
    id: '2', 
    name: 'THPT Yên Hòa', 
    cutoff2026: 40.0, 
    history: [
      { year: 2025, score: 39.5 },
      { year: 2024, score: 40.25 },
      { year: 2023, score: 39.0 }
    ],
    competitionRatio2026: '1/2.8',
    quota2026: 720,
    tier: 'high' 
  },
  { 
    id: '3', 
    name: 'THPT Phan Đình Phùng', 
    cutoff2026: 39.5, 
    history: [
      { year: 2025, score: 39.0 },
      { year: 2024, score: 38.5 },
      { year: 2023, score: 39.25 }
    ],
    competitionRatio2026: '1/2.5',
    quota2026: 675,
    tier: 'high' 
  },
  { 
    id: '4', 
    name: 'THPT Việt Đức', 
    cutoff2026: 38.5, 
    history: [
      { year: 2025, score: 38.25 },
      { year: 2024, score: 37.5 },
      { year: 2023, score: 38.0 }
    ],
    competitionRatio2026: '1/2.1',
    quota2026: 720,
    tier: 'medium' 
  },
  { 
    id: '5', 
    name: 'THPT Kim Liên', 
    cutoff2026: 38.0, 
    history: [
      { year: 2025, score: 38.5 },
      { year: 2024, score: 37.25 },
      { year: 2023, score: 37.75 }
    ],
    competitionRatio2026: '1/1.9',
    quota2026: 675,
    tier: 'medium' 
  },
  { 
    id: '6', 
    name: 'THPT Cầu Giấy', 
    cutoff2026: 37.5, 
    history: [
      { year: 2025, score: 37.0 },
      { year: 2024, score: 36.5 },
      { year: 2023, score: 37.25 }
    ],
    competitionRatio2026: '1/2.4',
    quota2026: 720,
    tier: 'medium' 
  },
  { 
    id: '7', 
    name: 'THPT Nhân Chính', 
    cutoff2026: 36.0, 
    history: [
      { year: 2025, score: 35.5 },
      { year: 2024, score: 35.0 },
      { year: 2023, score: 36.25 }
    ],
    competitionRatio2026: '1/1.8',
    quota2026: 675,
    tier: 'medium' 
  },
  { 
    id: '8', 
    name: 'THPT Trần Hưng Đạo', 
    cutoff2026: 32.0, 
    history: [
      { year: 2025, score: 31.5 },
      { year: 2024, score: 32.0 },
      { year: 2023, score: 31.0 }
    ],
    competitionRatio2026: '1/1.5',
    quota2026: 720,
    tier: 'low' 
  },
  { 
    id: '9', 
    name: 'THPT Đống Đa', 
    cutoff2026: 30.5, 
    history: [
      { year: 2025, score: 31.0 },
      { year: 2024, score: 30.5 },
      { year: 2023, score: 31.5 }
    ],
    competitionRatio2026: '1/1.4',
    quota2026: 675,
    tier: 'low' 
  },
  { 
    id: '10', 
    name: 'THPT Quang Trung', 
    cutoff2026: 28.0, 
    history: [
      { year: 2025, score: 27.5 },
      { year: 2024, score: 28.5 },
      { year: 2023, score: 27.0 }
    ],
    competitionRatio2026: '1/1.2',
    quota2026: 720,
    tier: 'low' 
  },
];

export const MOCK_STUDENT_RESULTS: Record<string, StudentResult> = {
  '123456': {
    sbd: '123456',
    name: 'Nguyễn Văn A',
    area: 'Hà Nội',
    scores: [
      { subject: 'Toán', value: 9.0 },
      { subject: 'Ngữ văn', value: 8.5 },
      { subject: 'Ngoại ngữ', value: 9.5 },
    ],
    total: 36.5, // (Toán + Văn) * 2 + Anh is a common formula, but let's keep it simple or follow a specific one
  },
  '654321': {
    sbd: '654321',
    name: 'Trần Thị B',
    area: 'Hà Nội',
    scores: [
      { subject: 'Toán', value: 7.5 },
      { subject: 'Ngữ văn', value: 7.0 },
      { subject: 'Ngoại ngữ', value: 8.0 },
    ],
    total: 30.0,
  },
  '111222': {
    sbd: '111222',
    name: 'Lê Hoàng C',
    area: 'Hà Nội',
    scores: [
      { subject: 'Toán', value: 9.5 },
      { subject: 'Ngữ văn', value: 9.0 },
      { subject: 'Ngoại ngữ', value: 10.0 },
    ],
    total: 41.5,
  },
};
