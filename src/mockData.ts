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
    name: 'THPT Chu Văn An (Đại trà)', 
    provinceId: 'hn',
    cutoff2026: 42.5, 
    history: [
      { year: 2025, score: 43.25 },
      { year: 2024, score: 42.5 },
      { year: 2023, score: 43.0 }
    ],
    competitionRatio2026: '1/3.2',
    quota2026: 675,
    tier: 'high',
    description: `## THPT Chu Văn An (Trường Bưởi)

![Khuôn viên trường THPT Chu Văn An](https://picsum.photos/seed/chuvanan/800/450)

### Giới thiệu chung
Trường Trung học phổ thông Chu Văn An (Hà Nội), còn được gọi là Trường Bưởi, là một trong những trường trung học phổ thông công lập lâu đời nhất và có truyền thống nhất của Việt Nam. Trường được coi là một trong những trường trung học phổ thông trọng điểm quốc gia, biểu tượng của nền giáo dục Thủ đô.

### Lịch sử hình thành
- **Thành lập:** Được thành lập vào năm 1908 với tên gọi ban đầu là Lycée du Protectorat (Trường Trung học Bảo hộ).
- **Phát triển:** Qua hơn 100 năm phát triển, trường đã đào tạo ra nhiều thế hệ nhân tài, các nhà lãnh đạo và trí thức lỗi lạc cho đất nước. Trường giữ vai trò quan trọng trong việc bảo tồn và phát huy các giá trị văn hóa, giáo dục qua nhiều thời kỳ lịch sử.

### Thành tích nổi bật
- **Danh hiệu:** Được Nhà nước trao tặng Huân chương Độc lập hạng Nhất, danh hiệu Anh hùng Lao động thời kỳ đổi mới.
- **Học thuật:** Luôn dẫn đầu về số lượng giải thưởng trong các kỳ thi Học sinh giỏi Quốc gia và Quốc tế.
- **Đầu ra:** Tỷ lệ học sinh đỗ vào các trường đại học danh tiếng trong nước và nhận học bổng du học nước ngoài luôn ở mức cao nhất cả nước.

### Các chương trình đào tạo
Trường cung cấp các hệ đào tạo đa dạng đáp ứng nhu cầu phát triển năng khiếu của học sinh:
- **Hệ Đại trà:** Theo chương trình chuẩn của Bộ Giáo dục và Đào tạo.
- **Hệ Chuyên:** Đào tạo chuyên sâu các môn: Toán, Vật lý, Hóa học, Tin học, Ngữ văn, Tiếng Anh, Tiếng Pháp...
- **Hệ Song bằng:** Chương trình đào tạo song bằng Tú tài Việt Nam và Tú tài Anh quốc (A-Level).

### Tuyển sinh hàng năm
- **Quy mô:** Tuyển sinh khoảng 600 - 700 học sinh mỗi năm cho tất cả các hệ.
- **Thách thức:** Đây là ngôi trường có mức độ cạnh tranh cao nhất Hà Nội, đòi hỏi thí sinh phải có học lực xuất sắc và kỹ năng làm bài vững vàng.
- **Điểm chuẩn:** Điểm chuẩn hệ đại trà thường dao động từ 42.0 đến 43.5 điểm tùy theo độ khó của đề thi hàng năm.`
  },
  { 
    id: '1-van', 
    name: 'THPT Chu Văn An (Chuyên Văn)', 
    provinceId: 'hn',
    cutoff2026: 38.5, 
    history: [
      { year: 2025, score: 39.0 },
      { year: 2024, score: 38.5 },
      { year: 2023, score: 39.25 }
    ],
    competitionRatio2026: '1/5.4',
    quota2026: 35,
    tier: 'high' 
  },
  { 
    id: '1-anh', 
    name: 'THPT Chu Văn An (Chuyên Anh)', 
    provinceId: 'hn',
    cutoff2026: 41.0, 
    history: [
      { year: 2025, score: 40.5 },
      { year: 2024, score: 41.25 },
      { year: 2023, score: 40.75 }
    ],
    competitionRatio2026: '1/8.2',
    quota2026: 35,
    tier: 'high' 
  },
  { 
    id: '1-toan', 
    name: 'THPT Chu Văn An (Chuyên Toán)', 
    provinceId: 'hn',
    cutoff2026: 39.5, 
    history: [
      { year: 2025, score: 40.0 },
      { year: 2024, score: 39.0 },
      { year: 2023, score: 39.5 }
    ],
    competitionRatio2026: '1/6.1',
    quota2026: 35,
    tier: 'high' 
  },
  { 
    id: '2', 
    name: 'THPT Yên Hòa', 
    provinceId: 'hn',
    cutoff2026: 40.0, 
    history: [
      { year: 2025, score: 39.5 },
      { year: 2024, score: 40.25 },
      { year: 2023, score: 39.0 }
    ],
    competitionRatio2026: '1/2.8',
    quota2026: 720,
    tier: 'high',
    description: "## THPT Yên Hòa\nTrường THPT Yên Hòa là một trong những trường THPT top đầu của quận Cầu Giấy. Trường có phong trào học tập sôi nổi và đạt nhiều giải cao trong các kỳ thi học sinh giỏi thành phố."
  },
  { 
    id: '3', 
    name: 'THPT Phan Đình Phùng', 
    provinceId: 'hn',
    cutoff2026: 39.5, 
    history: [
      { year: 2025, score: 39.0 },
      { year: 2024, score: 38.5 },
      { year: 2023, score: 39.25 }
    ],
    competitionRatio2026: '1/2.5',
    quota2026: 675,
    tier: 'high',
    description: `## THPT Phan Đình Phùng (Hà Nội)

![Cổng trường THPT Phan Đình Phùng](https://picsum.photos/seed/phandinhphung/800/450)

### Giới thiệu chung
Trường THPT Phan Đình Phùng là một trong những ngôi trường có bề dày lịch sử và truyền thống hiếu học tại Hà Nội. Trường nổi tiếng với môi trường giáo dục thân thiện, năng động và luôn nằm trong top các trường có điểm chuẩn cao nhất thành phố.

### Lịch sử hình thành
Trường có tiền thân là trường Nam học và Nữ học được xây dựng từ thời Pháp thuộc. Trải qua nhiều thăng trầm của lịch sử, trường đã khẳng định được vị thế vững chắc trong hệ thống giáo dục Thủ đô.

### Thành tích nổi bật
- Thường xuyên đạt danh hiệu Tập thể Lao động Xuất sắc.
- Tỷ lệ học sinh đạt giải trong các kỳ thi học sinh giỏi thành phố luôn ở mức cao.
- Có nhiều cựu học sinh thành đạt trong các lĩnh vực nghệ thuật, khoa học và kinh doanh.

### Các chương trình đào tạo
- **Hệ Đại trà:** Tập trung vào các khối A, A1, D...
- **Ngoại ngữ:** Đào tạo chuyên sâu tiếng Anh và tiếng Pháp.
- **Hoạt động ngoại khóa:** Nổi tiếng với các câu lạc bộ nghệ thuật và thể thao sôi nổi.

### Tuyển sinh hàng năm
- **Cạnh tranh:** Luôn là điểm đến ưu tiên của học sinh các quận Ba Đình, Tây Hồ.
- **Điểm chuẩn:** Ổn định ở mức cao (từ 38.5 - 40.0 điểm).`
  },
  { 
    id: '4', 
    name: 'THPT Việt Đức', 
    provinceId: 'hn',
    cutoff2026: 38.5, 
    history: [
      { year: 2025, score: 38.25 },
      { year: 2024, score: 37.5 },
      { year: 2023, score: 38.0 }
    ],
    competitionRatio2026: '1/2.1',
    quota2026: 720,
    tier: 'medium',
    description: "## THPT Việt Đức\nTrường Việt Đức là biểu tượng của tình hữu nghị Việt - Đức. Trường có môi trường học tập năng động, đặc biệt mạnh về các hoạt động ngoại khóa và dạy tiếng Đức."
  },
  { 
    id: '5', 
    name: 'THPT Lê Quý Đôn', 
    provinceId: 'hcm',
    cutoff2026: 38.0, 
    history: [
      { year: 2025, score: 38.5 },
      { year: 2024, score: 37.25 },
      { year: 2023, score: 37.75 }
    ],
    competitionRatio2026: '1/1.9',
    quota2026: 675,
    tier: 'medium',
    description: `## THPT Lê Quý Đôn (TP. Hồ Chí Minh)

![Kiến trúc cổ kính của THPT Lê Quý Đôn](https://picsum.photos/seed/lequydon/800/450)

### Giới thiệu chung
Đây là ngôi trường trung học lâu đời nhất tại TP. Hồ Chí Minh với kiến trúc di sản độc đáo và chất lượng giáo dục hàng đầu.

### Thành tích
- Huân chương Lao động hạng Nhất.
- Trường tiên tiến, hội nhập quốc tế.

### Tuyển sinh
Điểm chuẩn thường nằm trong top các trường có sự ổn định cao tại khu vực Quận 3.`
  },
  { 
    id: '6', 
    name: 'THPT Nguyễn Thượng Hiền', 
    provinceId: 'hcm',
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
    name: 'THPT Bùi Thị Xuân', 
    provinceId: 'hcm',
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
    provinceId: 'hn',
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
    provinceId: 'hn',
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
    name: 'THPT Gia Định', 
    provinceId: 'hcm',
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
