# API Specification (OpenAPI/Swagger Style)

## 1. Thông tin chung (General Information)
- **Base URL:** `https://api.ocr-intelligence.io/v1`
- **Authentication:** Bearer Token (JWT)
- **Content-Type:** `application/json` | `multipart/form-data` (for uploads)

---

## 2. API Endpoints

### 2.1. Nhóm Ingestion (Thu nạp)

#### [POST] /ingest/upload
Tải tài liệu lên để khởi động Pipeline bóc tách.
- **Request Body (Multipart):**
    - `file`: File binary (PDF/JPG/PNG)
    - `metadata`: JSON (Optional - "client_ref", "branch_id")
- **Response (202 Accepted):**
    ```json
    {
      "document_id": "uuid-123-456",
      "status": "UPLOADING | PENDING",
      "estimated_processing_time": "15s"
    }
    ```

### 2.2. Nhóm Processing (Xử lý)

#### [GET] /documents/{id}/status
Kiểm tra tiến độ bóc tách của tài liệu.
- **Response (200 OK):**
    ```json
    {
      "id": "uuid-123-456",
      "status": "PROCESSING | VERIFYING | APPROVED",
      "confidence_score": 0.94,
      "doc_type": "BANK_STATEMENT"
    }
    ```

#### [GET] /documents/{id}/results
Lấy kết quả bóc tách thô (OCR) và có cấu trúc (Key-Value/Tables).
- **Response (200 OK):**
    ```json
    {
      "id": "uuid-123-456",
      "doc_type": "CONTRACT",
      "entities": {
        "lessor": "CÔNG TY BĐS ABC",
        "lessee": "NGUYỄN VĂN A",
        "contract_value": 50000000,
        "currency": "VND"
      },
      "confidence_flags": ["contract_value"] 
    }
    ```

### 2.3. Nhóm Verification (Xác thực - HITL)

#### [POST] /documents/{id}/approve
Duyệt kết quả bóc tách sau khi đã đối soát xong.
- **Request Body:**
    ```json
    {
      "verified_data": {
        "contract_value": 55000000
      },
      "comment": "Đã sửa lại giá trị hợp đồng theo đúng bản gốc"
    }
    ```
- **Response (200 OK):** `{"message": "Document approved and webhook triggered"}`

### 2.4. Nhóm Administration (Quản trị)

#### [GET] /analytics/performance
Lấy báo cáo hiệu suất của AI và đội ngũ nhân sự.
- **Parameters:** `start_date`, `end_date`, `doc_type`
- **Response (200 OK):**
    ```json
    {
      "total_docs": 1250,
      "avg_confidence": 0.92,
      "human_correction_rate": 0.15
    }
    ```

---

## 3. Webhook (Cấu hình gửi dữ liệu ra ngoài)

Khi một tài liệu được **APPROVED**, hệ thống sẽ gửi một Webhook POST tới URL của khách hàng.
- **Payload:** 
    ```json
    {
      "event": "DOCUMENT.APPROVED",
      "document_id": "uuid-123-456",
      "client_ref": "REF-001",
      "final_data": { ... },
      "signature": "hmac_sha256_hash"
    }
    ```

## 4. Danh sách mã lỗi (Error Codes)
- **400 Bad Request:** File không đúng định dạng hoặc vượt quá kích thước.
- **401 Unauthorized:** Token hết hạn hoặc không hợp lệ.
- **429 Too Many Requests:** Vượt quá hạn mức API (Rate limit).
- **500 Internal Server Error:** Lỗi engine AI hoặc sự cố hạ tầng.
