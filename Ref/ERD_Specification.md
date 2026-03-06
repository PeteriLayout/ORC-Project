# Entity Relationship Diagram (ERD) Specification

## 1. Tổng quan dữ liệu (Data Overview)
Hệ thống quản lý dữ liệu bóc tách từ tài liệu thông qua mô hình dữ liệu quan hệ, đảm bảo tính toàn vẹn và khả năng truy vết (audit trail).

## 2. Mermaid Diagram
```mermaid
flowchart TD
    USERS[USERS] -- uploads/verifies --> DOCUMENTS[DOCUMENTS]
    DOCUMENTS -- has --> EXTRACTION_RESULTS[EXTRACTION_RESULTS]
    DOCUMENTS -- generates --> AUDIT_LOGS[AUDIT_LOGS]
    EXTRACTION_RESULTS -- contains --> TABLE_ROWS[TABLE_ROWS]

    subgraph User Info
        USERS
    end

    subgraph Document Data
        DOCUMENTS
        EXTRACTION_RESULTS
        TABLE_ROWS
    end

    subgraph Audit
        AUDIT_LOGS
    end
```

## 3. Mô tả các thực thể chính
- **DOCUMENTS:** Lưu trữ thông tin định danh của tệp tin và trạng thái xử lý hiện tại trong Pipeline.
- **EXTRACTION_RESULTS:** Chứa kết quả bóc tách thô và kết quả được cấu trúc hóa dưới dạng JSONB để tối ưu cho việc truy vấn linh hoạt.
- **TABLE_ROWS:** Thực thể dành riêng cho "Sao kê ngân hàng", giúp quản lý hàng nghìn dòng giao dịch mà không làm giảm hiệu năng của bảng kết quả chính.
- **AUDIT_LOGS:** Đóng vai trò cực kỳ quan trọng trong việc đối soát (Verification), ghi lại chính xác ai đã sửa nội dung gì từ kết quả AI.
