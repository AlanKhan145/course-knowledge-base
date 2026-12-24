# AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)

Agentic AI, vòng lặp agent, bộ nhớ, function calling, RAG, API, rồi dựng các agent thực tế trên Flowise và Agentflow V2 với MCP. Khóa gồm 4 module, 20 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Giải thích Agentic AI, vòng lặp agent và vai trò bộ nhớ
- Trình bày function calling, RAG và cách agent gọi API
- Cài Flowise và dựng agent nhiều vai trò có công cụ
- Dùng Agentflow V2 và MCP cho quy trình có phân nhánh

## Kiến thức cần có

- dùng máy tính thành thạo, biết sơ về Python và khái niệm API

## Nội dung

### Module 1: Agentic AI và bộ nhớ

Khái niệm, mô hình tương tác đảo ngược, vòng lặp agent và quản lý bộ nhớ.

- [Agentic AI và mô hình tương tác đảo ngược](./01-agentic-ai/01-agentic-ai-va-mo-hinh-tuong-tac-dao-nguoc.md)
- [Vòng lặp agent](./01-agentic-ai/02-vong-lap-agent.md)
- [Lập trình prompt và quản lý bộ nhớ cho agent](./01-agentic-ai/03-lap-trinh-prompt-va-quan-ly-bo-nho-cho-agent.md)
- [Ôn tập: Agentic AI và bộ nhớ](./01-agentic-ai/04-on-tap-agentic-ai-va-bo-nho.md)

### Module 2: LLM, công cụ và tri thức

Tác nhân, LLM, function calling, RAG và API.

- [Tác nhân AI và mô hình điều phối với công nhân](./02-nen-tang-llm-va-cong-cu/01-tac-nhan-ai-va-mo-hinh-dieu-phoi-voi-cong-nhan.md)
- [LLM, token và giới hạn ngữ cảnh](./02-nen-tang-llm-va-cong-cu/02-llm-token-va-gioi-han-ngu-canh.md)
- [Function calling: để mô hình dùng công cụ](./02-nen-tang-llm-va-cong-cu/03-function-calling-de-mo-hinh-dung-cong-cu.md)
- [Embedding, cơ sở dữ liệu vector và RAG cho agent](./02-nen-tang-llm-va-cong-cu/04-embedding-co-so-du-lieu-vector-va-rag-cho-agent.md)
- [API và cách nối API vào agent](./02-nen-tang-llm-va-cong-cu/05-api-va-cach-noi-api-vao-agent.md)
- [Ôn tập: LLM, công cụ và tri thức](./02-nen-tang-llm-va-cong-cu/06-on-tap-llm-cong-cu-va-tri-thuc.md)

### Module 3: Flowise: giới thiệu, cài đặt, giao diện

Flowise và LangGraph, cài đặt cục bộ, xử lý lỗi và giao diện.

- [Flowise, LangGraph và lộ trình xây agent](./03-flowise-co-ban/01-flowise-langgraph-va-lo-trinh-xay-agent.md)
- [Cài Node.js, Flowise và xử lý lỗi cài đặt](./03-flowise-co-ban/02-cai-node-js-flowise-va-xu-ly-loi-cai-dat.md)
- [Giao diện Flowise: chatflow, agentflow, công cụ và credentials](./03-flowise-co-ban/03-giao-dien-flowise-chatflow-agentflow-cong-cu-va.md)
- [Ôn tập: Flowise: giới thiệu, cài đặt, giao diện](./03-flowise-co-ban/04-on-tap-flowise-gioi-thieu-cai-dat-giao-dien.md)

### Module 4: Xây agent thực tế trên Flowise

Agent sáng tạo nội dung, mạng xã hội, tìm khách hàng, tính toán, Agentflow V2 và MCP.

- [Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề](./04-xay-agent/01-agent-dau-tien-giam-doc-nguoi-viet-va-bo-sinh-tieu.md)
- [Agent chiến lược mạng xã hội và prompt engineering](./04-xay-agent/02-agent-chien-luoc-mang-xa-hoi-va-prompt-engineering.md)
- [Agent tìm khách hàng tiềm năng và gửi email](./04-xay-agent/03-agent-tim-khach-hang-tiem-nang-va-gui-email.md)
- [Agent tính toán với Python interpreter và lưu tệp](./04-xay-agent/04-agent-tinh-toan-voi-python-interpreter-va-luu-tep.md)
- [Agentflow V2, MCP và xử lý theo cảm xúc khách hàng](./04-xay-agent/05-agentflow-v2-mcp-va-xu-ly-theo-cam-xuc-khach-hang.md)
- [Ôn tập: Xây agent thực tế trên Flowise](./04-xay-agent/06-on-tap-xay-agent-thuc-te-tren-flowise.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên hai khóa AI Agent; giao diện Flowise thay đổi theo phiên bản.
- Mã Python và các bước cấu hình là minh họa; khóa API phải giữ bí mật.
