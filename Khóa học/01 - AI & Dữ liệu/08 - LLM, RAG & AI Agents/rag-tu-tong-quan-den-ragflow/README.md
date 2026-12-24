# RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow

Kiến trúc RAG, chia văn bản, embeddings, cơ sở dữ liệu vector, chuỗi hỏi đáp, cấu hình mô hình, nạp tài liệu, prompt và triển khai với RAGFlow. Khóa gồm 4 module, 17 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Giải thích kiến trúc RAG và vai trò của retriever, generator, embeddings
- Dựng pipeline hỏi đáp bằng LangChain với FAISS hoặc Chroma
- Cấu hình mô hình OpenAI, OpenRouter, Ollama, nạp tài liệu và viết prompt template
- Triển khai RAGFlow bằng Docker, quản lý chunk và đánh giá chất lượng truy xuất

## Kiến thức cần có

- Python cơ bản, biết dùng dòng lệnh và khái niệm API

## Nội dung

### Module 1: Tổng quan RAG

Khái niệm, chia văn bản, vector store, embeddings và ví dụ hỏi đáp.

- [RAG là gì và mô hình ngôn ngữ trong hệ thống RAG](./01-tong-quan-rag/01-rag-la-gi-va-mo-hinh-ngon-ngu-trong-he-thong-rag.md)
- [Chia văn bản, embeddings và vector store](./01-tong-quan-rag/02-chia-van-ban-embeddings-va-vector-store.md)
- [Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA](./01-tong-quan-rag/03-vi-du-he-thong-hoi-dap-va-chuoi-retrievalqa.md)
- [Ôn tập: Tổng quan RAG](./01-tong-quan-rag/04-on-tap-tong-quan-rag.md)

### Module 2: Pipeline RAG với FAISS

Kiến trúc pipeline, embeddings, FAISS và chuỗi hỏi đáp.

- [Kiến trúc pipeline: retriever và generator](./02-pipeline-faiss/01-kien-truc-pipeline-retriever-va-generator.md)
- [FAISS, chuỗi hỏi đáp và ứng dụng của RAG](./02-pipeline-faiss/02-faiss-chuoi-hoi-dap-va-ung-dung-cua-rag.md)
- [Ôn tập: Pipeline RAG với FAISS](./02-pipeline-faiss/03-on-tap-pipeline-rag-voi-faiss.md)

### Module 3: Môi trường, mô hình, dữ liệu và prompt

Chuẩn bị dự án, khởi tạo mô hình, nạp tài liệu và prompt template.

- [Cài đặt môi trường dự án RAG](./03-moi-truong-mo-hinh-du-lieu/01-cai-dat-moi-truong-du-an-rag.md)
- [Khởi tạo mô hình: OpenAI, OpenRouter và Ollama](./03-moi-truong-mo-hinh-du-lieu/02-khoi-tao-mo-hinh-openai-openrouter-va-ollama.md)
- [Nạp tài liệu từ website bằng LangChain](./03-moi-truong-mo-hinh-du-lieu/03-nap-tai-lieu-tu-website-bang-langchain.md)
- [Prompt template cho hệ thống RAG](./03-moi-truong-mo-hinh-du-lieu/04-prompt-template-cho-he-thong-rag.md)
- [Ôn tập: Môi trường, mô hình, dữ liệu và prompt](./03-moi-truong-mo-hinh-du-lieu/05-on-tap-moi-truong-mo-hinh-du-lieu-va-prompt.md)

### Module 4: RAGFlow và đánh giá

Cài đặt, dataset, chunking, chatbot, API, so sánh và đánh giá.

- [RAGFlow: tổng quan và cài đặt bằng Docker](./04-ragflow/01-ragflow-tong-quan-va-cai-dat-bang-docker.md)
- [Dataset, chia chunk, kiểm thử truy xuất và chatbot](./04-ragflow/02-dataset-chia-chunk-kiem-thu-truy-xuat-va-chatbot.md)
- [Empty response, API, so sánh và ứng dụng](./04-ragflow/03-empty-response-api-so-sanh-va-ung-dung.md)
- [Đánh giá hệ thống RAG](./04-ragflow/04-danh-gia-he-thong-rag.md)
- [Ôn tập: RAGFlow và đánh giá](./04-ragflow/05-on-tap-ragflow-va-danh-gia.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên tài liệu tổng quan RAG và hướng dẫn RAGFlow của học viên.
- Bài đánh giá hệ thống RAG được viết thêm vì tài liệu gốc chưa có.
- API của LangChain và RAGFlow thay đổi theo phiên bản; hãy đối chiếu tài liệu của phiên bản bạn cài.
