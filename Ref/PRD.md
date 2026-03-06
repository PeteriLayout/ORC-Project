# Product Requirements Document (PRD): Unstructured Document Intelligence System (OCR AI)

## 1. Tổng quan dự án (Project Overview)
Hệ thống xử lý tài liệu thông minh (Unstructured Document Intelligence) là giải pháp sử dụng công nghệ OCR tiên tiến và Trí tuệ nhân tạo đa phương thức (Multimodal AI) để tự động hóa việc bóc tách dữ liệu từ các loại giấy tờ không có cấu trúc hoặc bán cấu trúc như Hợp đồng, Đăng ký kinh doanh, Sổ đỏ, và Sao kê ngân hàng.

---

## 2. Kiến trúc Trải nghiệm (Experience Architecture - Triple-View)

Dự án áp dụng mô hình trải nghiệm 3 vùng linh hoạt để tối ưu hóa việc xử lý tài liệu không cấu trúc:
1. **Thanh Menu Tối Giản (Trái):** Hệ thống icon hỗ trợ điều hướng nhanh (Upload, Lịch sử, Cài đặt) với tooltip khi hover.
2. **Vùng 1 (Legal Original):** Hiển thị bản gốc (PDF/Ảnh) để đối soát pháp lý và chữ ký/con dấu.
3. **Vùng 2 (Intelligent Preview):** 
    - Hiển thị văn bản đã được số hóa dưới định dạng Markdown/text/json sạch.
    - Tích hợp **Document Chatbot** (RAG) bên dưới để người dùng đặt câu hỏi trực tiếp trên nội dung tài liệu.
4. **Vùng 3 (Dynamic Extraction):** Bảng thuộc tính tự động mở rộng theo dữ liệu thực tế mà AI tìm thấy, không phụ thuộc vào template cứng.

## 2. Mục tiêu & Phân tích BACCM (Objectives & BACCM Analysis)

### 2.1. Mục tiêu (Objectives)
- **Tự động hóa:** Giảm 80% thời gian nhập liệu thủ công.
- **Chính xác:** Đạt độ chính xác bóc tách thông tin >90% đối với tài liệu chuẩn và >70% đối với tài liệu phức tạp/viết tay.
- **Số hóa:** Chuyển đổi dữ liệu từ hình ảnh/PDF sang định dạng có cấu trúc (JSON,Word, Excel) để tích hợp vào các hệ thống Core.

### 2.2. Phân tích mô hình BACCM
- **Change (Sự thay đổi):** Chuyển đổi từ nhập liệu thủ công (As-is) sang quy trình số hóa tự động hóa (To-be).
- **Need (Nhu cầu cốt lõi):** 
    - Tối ưu hóa vận hành và khả năng mở rộng (Scalability).
    - Đảm bảo tính toàn vẹn dữ liệu (Data Integrity).
    - Nâng cao trải nghiệm khách hàng thông qua việc xử lý hồ sơ nhanh chóng.
- **Solution (Giải pháp):** Nền tảng Document Intelligence kết hợp Cloud AI (Google/AWS/Azure) và LLM (Gemini/ OpenAI/ Claude).
- **Value (Giá trị):** Tiết kiệm thời gian, chi phí vận hành, giảm rủi ro sai sót con người và tạo tiền đề cho phân tích dữ liệu lớn.
- **Stakeholders:** Nhân viên nghiệp vụ, Chuyên viên thẩm định, IT Admin, Ban giám đốc, người dùng cá nhân.
- **Context (Bối cảnh):** Áp dụng công nghệ AI tiên tiến trong bối cảnh yêu cầu truy xuất dịch liệu nhanh chóng, chính xác.

---


---

## 3. Phân tích Chức năng & Độ ưu tiên (Feature Prioritization - BACCM Matrix)

Dựa trên phân tích 6 khía cạnh của mô hình BACCM, các chức năng được đánh giá độ ưu tiên như sau:

| Nhóm | Chức năng (Feature) | Need | Value | Solution | Priority | Giải thích |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **P1** | **Upload & Classification** | 3 | 3 | 3 | **Must-have** | Nền tảng để khởi đầu quy trình tự động. |
| **P1** | **Bank Statement Table Parsing** | 3 | 3 | 2 | **Must-have** | Giải quyết khối lượng nhập liệu lớn nhất. |
| **P1** | **Verification Dashboard (HITL)** | 3 | 3 | 2 | **Must-have** | Đảm bảo lòng tin và tính chính xác 100%. |
| **P2** | **Contract Entity Extraction** | 2 | 3 | 2 | **Should-have** | Giảm rủi ro pháp lý cho đội Thẩm định. |
| **P2** | **Export API & Webhook** | 2 | 2 | 3 | **Should-have** | Đồng bộ dữ liệu vào hệ thống Core. |
| **P3** | **Natural Language Query (LLM)** | 1 | 2 | 2 | **Nice-to-have** | Tính năng nâng cao cho chuyên gia. |
| **P3** | **Sổ Đỏ Diagram Extraction** | 1 | 2 | 1 | **Nice-to-have** | Độ phức tạp cao, tần suất sử dụng thấp. |

*Thang điểm: 1 (Thấp) -> 3 (Cao)*

---

## 4. Đối tượng người dùng (Target Users)

- **Nhân viên nghiệp vụ (Operations):** Những người trực tiếp xử lý hồ sơ khách hàng.
- **Chuyên viên pháp chế/Thẩm định:** Cần đối soát nhanh các điều khoản hợp đồng.
- **Quản trị hệ thống (Admin):** Theo dõi hiệu suất và cấu hình quy tắc bóc tách.
- **Người dùng cá nhân:** Cần xử lý hồ sơ nhanh chóng, chính xác.

---

## 4. User Stories

| ID | Vai trò | Mong muốn | Lý do/Mục đích |
| :--- | :--- | :--- | :--- |
| **US.1** | Chuyên viên tín dụng | Tôi muốn upload file sao kê ngân hàng dạng PDF hoặc ảnh chụp. | Để hệ thống tự động bóc tách bảng giao dịch thành file Excel và tính toán tổng thu nhập. |
| **US.2** | Nhân viên pháp chế | Tôi muốn hệ thống tự động tìm và trích xuất các điều khoản "Phạt vi phạm" trong hợp đồng. | Để tiết kiệm thời gian đọc hàng chục trang tài liệu và tránh bỏ sót rủi ro. |
| **US.3** | Nhân viên hành chính | Tôi muốn upload ảnh đăng ký kinh doanh và nhận lời gợi ý điền form thông tin công ty. | Để giảm thiểu sai sót gõ phím và tăng tốc độ đăng ký khách hàng mới. |
| **US.4** | Thẩm định viên | Tôi muốn bóc tách thông tin chủ sở hữu và tọa độ đất từ Sổ Đỏ (bao gồm cả sơ đồ). | Để kiểm tra tính chính xác của tài sản đảm bảo một cách nhanh chóng. |
| **US.5** | Người quản lý | Tôi muốn một giao diện để kiểm tra và chỉnh sửa lại dữ liệu AI đã bóc tách (Human-in-the-loop). | Để đảm bảo dữ liệu đầu vào hệ thống Core là chính xác tuyệt đối. |

---

## 5. Yêu cầu chức năng (Functional Requirements)

### 5.1. Thu nạp tài liệu (Input)
- Hỗ trợ định dạng: PDF (multi-page), JPEG, PNG, TIFF.
- Cho phép upload hàng loạt (Bulk upload) hoặc qua API.

### 5.2. Công cụ xử lý thông minh (AI Processing)
- **Phân loại tự động:** Tự nhận diện loại tài liệu đang xử lý (Đây là Sổ đỏ hay Hợp đồng?).
- **Trích xuất thực thể (Named Entity Recognition):** Bóc tách tên, địa chỉ, mã số thuế, số tiền...
- **Xử lý bảng (Table Extraction):** Chuyển đổi bảng sao kê ngân hàng phức tạp sang định dạng hàng/cột chính xác.
- **Đọc hiểu theo ngữ cảnh:** Sử dụng LLM (Gemini/GPT) để trả lời các câu hỏi về nội dung tài liệu (vụ việc tranh chấp, thời hạn hợp đồng).

### 5.3. Giao diện xác thực (Verification UI - HITL)
- Hiển thị song song: Một bên là ảnh gốc, một bên là kết quả AI bóc tách.
- Highlight vùng dữ liệu trên ảnh khi người dùng click vào ô dữ liệu.
- Cơ chế đánh dấu (flag) các trường thông tin có độ tin cậy thấp (Low confidence scores).

### 5.4. Xuất bản dữ liệu (Output)
- Export dữ liệu ra các định dạng: JSON, CSV, Excel.
- Tích hợp Webhook để đẩy dữ liệu về hệ thống đích sau khi đã được con người phê duyệt.

---

## 6. Yêu cầu phi chức năng (Non-functional Requirements)
- **Tốc độ (Performance):** Thời gian xử lý trung bình mỗi trang tài liệu < 15 giây.
- **Bảo mật (Security):** 
    - Mã hóa dữ liệu truyền tải (HTTPS) và dữ liệu lưu trữ (AES-256).
    - Che mờ (Masking) các thông tin nhạy cảm (PII) nếu cần thiết.
- **Khả năng mở rộng (Scalability):** Hệ thống có khả năng xử lý đồng thời ít nhất 100 tài liệu tại một thời điểm.
- **Hỗ trợ ngôn ngữ:** Tiếng Việt (bao gồm cả dấu và font chữ đặc thù) và Tiếng Anh.

---

## 7. Kiến trúc sơ bộ (High-level Architecture)
- **Fontend:** React.js / Next.js (Dashboard & Checking UI).
- **Backend:** Python (FastAPI/Django) để xử lý logic và tích hợp AI.
- **AI Engine:** 
    - Google Document AI / Textract (cho Sao kê/ĐKKD).
    - Google Gemini 1.5 Pro API (cho Hợp đồng và Sổ Đỏ).
    - PaddleOCR (cho các thành phần cần xử lý nội bộ).
- **Database:** PostgreSQL (lưu kết quả metadata), MinIO/S3 (lưu trữ file).

---

## 8. Lộ trình triển khai (Roadmap)
1. **Giai đoạn 1 (4 tuần):** Build MVP xử lý Đăng ký kinh doanh và Sao kê ngân hàng (Cloud API).
2. **Giai đoạn 2 (6 tuần):** Triển khai module xử lý Hợp đồng phức tạp bằng LLM và giao diện HITL.
3. **Giai đoạn 3 (4 tuần):** Xử lý Sổ đỏ và tích hợp API với hệ thống của khách hàng.
4. **Giai đoạn 4:** Tối ưu hóa độ chính xác và bảo mật On-premise.
