# Functional Requirements Specification (FRS): OCR Intelligence System

## 1. Tổng quan (Overview)
Tài liệu này chi tiết hóa các yêu cầu chức năng cho hệ thống bóc tách dữ liệu không cấu trúc, phục vụ việc chuyển đổi từ PRD sang triển khai kỹ thuật.

---

## 2. Nhóm chức năng 1: Thu nạp & Phân loại (Ingestion & Classification)

| ID | Chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR.1** | **Multi-channel Upload** | Hỗ trợ upload file từ giao diện kéo thả, duyệt file và thông qua hệ thống RESTful API. |
| **FR.2** | **File Processing** | Tự động xử lý xoay ảnh (Deskew), tăng độ tương phản (Binarization) và cắt lề (Cropping) để tối ưu OCR. |
| **FR.3** | **Auto-Classification** | Sử dụng Computer Vision để nhận diện loại tài liệu: Hợp đồng, ĐKKD, Sổ đỏ, Sao kê ngân hàng hay CMND/CCCD. |
| **FR.4** | **Routing Engine** | Dựa trên kết quả phân loại, hệ thống tự động đẩy file vào đúng Pipeline xử lý (ví dụ: File sao kê sẽ được đẩy vào module Table Parsing). |

---

## 3. Nhóm chức năng 2: Bóc tách AI (AI-Powered Extraction)

| ID | Chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR.5** | **General OCR** | Nhận diện chữ viết tay và chữ in trong ảnh với độ chính xác cao cho tiếng Việt. |
| **FR.6** | **Table Parsing** | Bóc tách cấu trúc bảng trong Sao kê ngân hàng. Trả về định dạng hàng/cột chính xác ngay cả khi bảng không có đường kẻ (borderless). |
| **FR.7** | **LLM Semantic Extraction** | Sử dụng LLM (như Gemini 1.5 Pro) để tìm các bên tham gia, điều khoản phạt, và nghĩa vụ trong Hợp đồng dựa trên ngữ nghĩa. |
| **FR.8** | **Diagram Coordinate** | Trích xuất tọa độ điểm và mô tả diện tích trên Sổ đỏ để lưu vào hệ thống bản đồ số (nếu cần). |

---

## 4. Nhóm chức năng 3: Giao diện xác thực (Verification - HITL)

| ID | Chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| FR.9 | **Triple-view Editor** | Hiển thị 3 vùng: Ảnh gốc, Văn bản Markdown sạch, và Bảng dữ liệu bóc tách động để tối ưu đối soát. |
| FR.10 | **Optical Highlighting** | Khi click vào một ô dữ liệu trong bảng, vùng từ vựng tương ứng trên ảnh gốc và văn bản Markdown phải được làm nổi bật. |
| FR.11 | **Confidence Score** | Đánh dấu màu (Vàng/Đỏ) cho các trường thông tin có độ tin cậy thấp (Confidence < 80%). |
| FR.14 | **Document Chat (RAG)** | Cho phép truy vấn nội dung tài liệu bằng ngôn ngữ tự nhiên ngay trong giao diện đối soát. |
| FR.15 | **Dynamic Metadata** | Tự động tạo và hiển thị các thuộc tính dựa trên kết quả thực tế của AI, không giới hạn bởi template cố định. |

---

## 5. Nhóm chức năng 4: Tích hợp & Quản trị (Integration & Admin)

| ID | Chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR.12** | **Export Workflow** | Cho phép xuất dữ liệu ra file Excel theo Template định sẵn hoặc trả về JSON qua API. |
| **FR.13** | **Webhook Notification** | Gửi thông báo tự động cho hệ thống Core khi một bộ tài liệu đã được chuyên viên phê duyệt hoàn tất. |

---

## 6. Ràng buộc kỹ thuật quan trọng (Technical Constraints)

Đây là các "luật chơi" kỹ thuật cần tuân thủ để hệ thống vận hành ổn định:

### 6.1. Ràng buộc về Hiệu năng (Performance Constraints)
- **Latenc:** Thời gian bóc tách môt trang tài liệu không được quá **15 giây** (bao gồm cả LLM processing).
- **Concurrency:** Hệ thống phải hỗ trợ tối thiểu **50 người dùng** bóc tách đồng thời mà không bị treo hàng đợi (queue).

### 6.2. Ràng buộc về Độ chính xác (Accuracy Constraints)
- **Threshold:** Mức độ tin cậy tối thiểu để AI tự xác nhận (Auto-approve) là **98%**. Dưới mức này bắt buộc phải qua bước Kiểm tra (Verify).
- **Quality:** Ảnh đầu vào phải có độ phân giải tối thiểu **300 DPI** để đảm bảo kết quả bóc tách tốt nhất.

### 6.3. Ràng buộc về Bảo mật (Security & Privacy)
- **PII Data:** Mọi dữ liệu nhạy cảm (số CCCD, số tài khoản) phải được **mã hóa (Encrypt)** khi lưu trong Database.
- **GDPR/Circular 07 compliance:** Nếu triển khai Cloud, dữ liệu phải được xóa khỏi Cache của Cloud Provider (Google/AWS) sau khi hoàn tất bóc tách.

### 6.4. Ràng buộc về Cơ sở hạ tầng (Infrastructure)
- **GPU Resource:** Nếu dùng mô hình On-premise (PaddleOCR), cần tối thiểu **4GB VRAM** cho mỗi Worker xử lý.
- **API Quota:** Phải có cơ chế quản lý **Retry** và **Circuit Breaker** khi gọi các API Cloud (Gemini/Document AI) để tránh lỗi vượt hạn mức (Rate limit).

### 6.5. Ràng buộc về Ngôn ngữ (Localization)
- **Vietnamese Support:** Hệ thống phải xử lý tốt các font chữ Unicode Việt Nam và đặc thù "chữ viết tay" kiểu Việt (dấu móc, dấu ngã thường bị rớt).
