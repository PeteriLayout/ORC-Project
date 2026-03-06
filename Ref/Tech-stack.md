# Technology Stack & System Architecture

Tài liệu này tổng hợp các công nghệ được sử dụng trong dự án **OCR Intelligence System**, bao gồm cả phần Frontend Dashboard và Backend AI Engine.

---

## 🚀 1. Frontend Dashboard
Được xây dựng theo phong cách hiện đại, tối ưu cho việc đối soát dữ liệu (Human-in-the-loop).

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Design System:** Vercel/Linear Aesthetic (Monochrome, High Contrast)
- **Iconography:** [Lucide React](https://lucide.dev/)
- **State Management:** React Hooks (useState, useEffect)
- **API Client:** Fetch API (Native) với xử lý Async/Await

---

## 🧠 2. Backend & AI Engine
Hệ thống xử lý thông minh kết hợp giữa OCR truyền thống và mô hình ngôn ngữ lớn (LLM).

- **OCR Core:** 
  - [Google Document AI](https://cloud.google.com/document-ai) (Ưu tiên cho Sổ đỏ, ĐKKD)
  - [AWS Textract](https://aws.amazon.com/textract/) (Xử lý bảng biểu phức tạp)
- **Intelligence Layer:** 
  - [Google Gemini 1.5 Pro](https://ai.google.dev/) (Phân tích ngữ cảnh và bóc tách thực thể không cấu trúc)
- **Server-side:** Node.js / Python (FastAPI - Đề xuất cho AI processing)
- **Database:** PostgreSQL (Lưu trữ Metadata) & S3 (Lưu trữ file tài liệu)

---

## 🔌 3. Integration & Security
Đảm bảo tính bảo mật và khả năng kết nối hệ thống Core của khách hàng.

- **Authentication:** JWT (JSON Web Token) / OAuth2
- **Data Exchange:** RESTful API (JSON)
- **Async Processing:** Webhooks (Thông báo trạng thái hoàn thành bóc tách)
- **Environment:** Docker & Kubernetes (K8s) cho khả năng scale-up

---

## 🛠️ 4. Development Tools
- **Package Manager:** npm
- **Version Control:** Git (GitHub/GitLab)
- **Testing:** Jest (Logic) & Playwright (UI/E2E)
- **CI/CD:** GitHub Actions (Tự động hóa deploy)

---

> [!NOTE]
> Hệ thống được thiết kế theo kiến trúc **Microservices** để tách biệt phần xử lý AI nặng nề khỏi giao diện người dùng, đảm bảo trải nghiệm mượt mà.
