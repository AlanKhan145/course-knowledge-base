# Lộ trình AI Engineer chi tiết: từ nền tảng đến LLM, mô hình sinh, học tăng cường và kiến trúc hệ thống

Một lộ trình duy nhất dựng trên các khóa đã có trong kho `Khóa học/`. Mỗi khóa là liên kết bấm được tới thư mục có mục lục, module và bài học `.md`; học và làm câu hỏi ôn tập trên CourseFlow. File này trả lời bốn câu hỏi: **học khóa nào trước**, **khóa nào bắt buộc tuần tự, khóa nào chạy song song**, **kiến trúc học máy nằm ở đâu**, và **kho còn thiếu khóa nào**.

> **Cách dùng:** đọc mục 1–3 để nắm khung, rồi theo mục 4 từng giai đoạn. Cột *Loại*: **Lõi** là bắt buộc; **Nên** học nếu có thời gian; *Lướt* chỉ học phần liên quan, tính khoảng 40% thời lượng; *Tùy chọn* bỏ qua được. Cột *Thứ tự* cho biết khóa đó phải đi sau khóa nào (**tuần tự**) hoặc chạy cùng khóa nào (**song song**).

## 1. Giả định và mục tiêu

- **Quỹ thời gian:** khoảng 15 giờ mỗi tuần, tương đương khoảng 10 giờ video mỗi tuần (phần còn lại để làm bài tập và dự án). Ít hơn thì kéo dài thời gian tương ứng, không cắt khóa Lõi.
- **Trình độ xuất phát:** biết dùng máy tính, chưa vững Python và toán. Nếu đã biết Python, bỏ 0.1–0.2; nếu đã làm ML, bắt đầu từ GĐ2.
- **Mục tiêu sau khoảng 38–48 tuần:** tự dựng và triển khai một ứng dụng LLM có RAG, agent và bộ đánh giá; tự huấn luyện một mô hình học sâu bằng PyTorch; hiểu Transformer, mô hình sinh và học tăng cường đủ để đọc tài liệu và tự học tiếp; vẽ được kiến trúc hệ thống học máy từ dữ liệu đến giám sát.
- **Giờ trong bảng:** với khóa Udemy là giờ video gốc; với khóa tự biên soạn từ bản ghi số (như khóa NLP và khóa hệ thống AI) là giờ đọc ước tính của CourseFlow.

## 2. Bản đồ tổng: 5 làn chạy song song, 6 giai đoạn nối tiếp

Các giai đoạn đi **tuần tự** từ trái sang phải. Trong mỗi giai đoạn, các khóa thuộc làn khác nhau chạy **song song**: ví dụ ở GĐ1 bạn học ML (làn A) cùng toán (làn B) và FastAPI (làn C).

```mermaid
flowchart LR
    P0["GĐ0 Python · pandas · SQL · xác suất"] --> P1["GĐ1 Học máy cổ điển"]
    P1 --> P2["GĐ2 Học sâu · PyTorch"]
    P2 --> P3["GĐ3 NLP · Transformer"]
    P3 --> P4["GĐ4 LLM · RAG · agent · đánh giá"]
    P4 --> P5["GĐ5 MLOps · kiến trúc hệ thống"]
    P5 --> P6["Dự án tốt nghiệp"]
    P2 -.->|"song song"| G["E1 Mô hình sinh"]
    P2 -.->|"song song"| R["E2 Học tăng cường"]
    P2 -.->|"song song"| V["E3 Thị giác"]
    G -.-> P4
    R -.->|"RLHF"| P4
    P2 -.->|"song song từ GĐ2"| S["Làn C-D: FastAPI · Docker"]
    S -.-> P5
```

| Làn | Chạy xuyên các giai đoạn | Vì sao song song được |
|---|---|---|
| **A · Xương sống AI** | Python → ML → mạng nơ-ron → PyTorch → NLP/Transformer → LLM → agent | Đây là chuỗi **tuần tự**: mỗi khóa dùng kiến thức khóa trước. |
| **B · Toán và thống kê** | Xác suất → toán cho ML → đại số tuyến tính → toán của LLM | Học "vừa đủ": mỗi tuần một module cùng lúc với làn A, dừng khi hiểu đủ cho khóa kế tiếp. |
| **C · Dữ liệu và phần mềm** | pandas → SQL → FastAPI → Docker | Không phụ thuộc lý thuyết ML; làm xen kẽ để đỡ nặng đầu. |
| **D · MLOps và hệ thống** | CI/CD → MLflow → MLOps → kiến trúc hệ thống → đánh giá LLM | Bắt đầu khi đã có mô hình để triển khai (sau 2.5). |
| **E · Nhánh chuyên sâu** | Mô hình sinh · học tăng cường · thị giác | Chọn sau PyTorch; mỗi tuần một buổi, không chặn trục chính. |

## 3. Quy tắc thứ tự: tuần tự hay song song

**Bắt buộc tuần tự** (khóa sau dùng trực tiếp kiến thức khóa trước; đảo thứ tự sẽ mất thời gian học lại):

| Chuỗi | Vì sao không đảo |
|---|---|
| Python (0.1) → pandas (0.3) → ML (1.1) | ML cần xử lý bảng và viết hàm. |
| ML (1.1) → mạng nơ-ron tự viết (2.1) → PyTorch (2.2) | Phải hiểu gradient và lan truyền ngược trước khi để PyTorch tự động hóa. |
| PyTorch (2.2) → Transformer/NLP (3.2) → LLM (4.1) | LLM là Transformer cỡ lớn; RAG và agent xây trên mô hình đã hiểu. |
| LLM (4.1) → agent (4.3) → đánh giá và kiểm thử (4.4, 4.7) | Chỉ đo được chất lượng khi đã có ứng dụng để đo. |
| FastAPI (2.4) + PyTorch (2.2) → đóng gói mô hình (2.5) → MLOps (5.2) | MLOps quản lý thứ bạn đã đưa lên được. |
| RL cơ bản (R1) → Deep RL (R2) → biến thể DQN/actor-critic (R3–R4) | Mỗi bước thêm một lớp thuật toán lên bước trước. |
| VAE/GAN (G1) → khuếch tán (G2) → Stable Diffusion/Flux (G4) | Khuếch tán dùng lại ý tưởng không gian tiềm ẩn và mô hình sinh. |

**Chạy song song được** (không phụ thuộc nhau, nên xen kẽ để đổi không khí và giữ nhịp):

| Cặp song song | Cách chia tuần |
|---|---|
| pandas (0.3) ∥ xác suất (0.4) ∥ SQL (0.5) | 2 buổi pandas, 1 buổi xác suất, 1 buổi SQL mỗi tuần. |
| ML (1.1–1.2) ∥ toán (1.4–1.5) | 3 buổi ML, 1 buổi toán. |
| PyTorch (2.2) ∥ FastAPI (2.4) | Xen kẽ khi PyTorch trở nên nặng. |
| Hugging Face (3.3) ∥ khóa NLP tự biên soạn (3.4) ∥ toán của LLM (3.5) | Đọc lý thuyết ở 3.4, thực hành ở 3.3. |
| Vector database (4.2) ∥ phần sau của khóa LLM (4.1) | Khớp với phần RAG của 4.1. |
| Đánh giá (4.4) ∥ agent (4.3) | Viết bộ đánh giá ngay khi dựng agent. |
| Mọi nhánh E ∥ trục chính | Một buổi mỗi tuần, ưu tiên nhánh liên quan dự án. |

## 4. Chi tiết từng giai đoạn

### Giai đoạn 0 — Nền tảng: Python, dữ liệu, SQL, xác suất

**Mục tiêu:** Viết được chương trình Python có hàm, lớp, đọc/ghi tệp; xử lý bảng bằng pandas; truy vấn SQL; hiểu phân phối và kỳ vọng.

**Khối lượng lõi:** 44 giờ video, khoảng tuần 1–5.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 0.1 | A | [Python for Beginners: Become a Confident Python Programmer](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-for-beginners-become-a-confident-python-programmer/>) ⚡ | 6 | **Lõi** | Cú pháp, hàm, cấu trúc dữ liệu, xử lý lỗi. Bỏ qua nếu đã viết Python hằng ngày. | Bắt đầu tại đây |
| 0.2 | A | [Python OOP: Object Oriented Programming From Beginner to Pro](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-oop-object-oriented-programming-from-beginner-to/>) | 6.5 | **Nên** | Lớp và kế thừa: cần để đọc mã PyTorch (`nn.Module`) và LangChain. | Tuần tự: sau 0.1 |
| 0.3 | C | [Python Data Science with Pandas: Master 12 Advanced Projects](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-data-science-with-pandas-master-12-advanced/>) ⚡ | 17.5 | **Lõi** | pandas để làm sạch, nối và tổng hợp bảng; mọi bài ML đều bắt đầu từ đây. | Tuần tự: sau 0.1 · Song song với 0.4 |
| 0.4 | B | [Probability for Statistics and Data Science](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/probability-for-statistics-and-data-science/>) ⚡ | 3.5 | **Lõi** | Xác suất, phân phối, kỳ vọng: nền của loss, softmax, Bayes. | Song song (làn B) với 0.3 |
| 0.5 | C | [Zero to Hero in SQL: SQL for Data Analytics](<./01 - AI & Dữ liệu/06 - Phân tích dữ liệu & BI/zero-to-hero-in-sql-sql-for-data-analytics/>) | 10.5 | **Nên** | SQL: join, nhóm, hàm cửa sổ; cần cho RAG, text-to-SQL và pipeline dữ liệu. | Song song (làn C) với 0.3 |
| 0.6 | A | [100+ Exercises - Advanced Python Programming](<./02 - Lập trình & Phát triển phần mềm/06 - Python/100-exercises-advanced-python-programming/>) | 1 | *Tùy chọn* | 100 bài tập để chắc tay trước khi sang ML. | Sau 0.2, làm khi rảnh |

**Kiểm tra ra trường:** Tự viết một script đọc CSV, làm sạch bằng pandas, tính thống kê mô tả và truy vấn tương đương bằng SQL.

### Giai đoạn 1 — Học máy cổ điển

**Mục tiêu:** Nắm vòng đời một bài ML: chia dữ liệu, đặc trưng, huấn luyện, đánh giá (chống overfit), chọn metric.

**Khối lượng lõi:** 62.6 giờ video, khoảng tuần 6–11.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 1.1 | A | [Machine Learning & Data Science A-Z: Hands-on Python](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/machine-learning-data-science-a-z-hands-on-python/>) ⚡ | 14.5 | **Lõi** | Hồi quy, phân loại, phân cụm bằng scikit-learn; đánh giá mô hình. | Tuần tự: sau 0.3 và 0.4 |
| 1.2 | A | [Machine Learning Classification Bootcamp in Python](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/machine-learning-classification-bootcamp-in-python/>) | 11.5 | **Nên** | Đào sâu phân loại: SVM, cây, boosting; precision/recall, ROC. | Tuần tự: sau 1.1 |
| 1.3 | C | [Feature Engineering for Machine Learning](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/feature-engineering-for-machine-learning/>) | 13.5 | *Lướt* | Thiếu dữ liệu, mã hóa, scale, rò rỉ nhãn. Chỉ xem phần mã hóa và rò rỉ. | Song song với 1.2 |
| 1.4 | B | [Mathematics-Basics to Advanced for Data Science And GenAI](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/mathematics-basics-to-advanced-for-data-science-and-genai/>) | 23 | **Nên** | Toán vừa đủ: đại số, giải tích, xác suất — mỗi tuần một module. | Song song (làn B) suốt GĐ1–2 |
| 1.5 | B | [Math 0-1: Linear Algebra for Data Science & Machine Learning](<./10 - Tài chính & Đầu tư/02 - Toán & Thống kê định lượng/08-Math 0-1  Linear Algebra for Data Science & Machine Learning/>) | 8.2 | **Nên** | Đại số tuyến tính: vector, ma trận, SVD. Xong trước khi vào 2.2. | Song song với 1.4 |
| 1.6 | C | [scikit-learn tips and tricks](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/scikit-learn-tips-and-tricks/>) | 4.5 | *Tùy chọn* | Mẹo pipeline và cross-validation của scikit-learn. | Bất kỳ lúc nào sau 1.1 |
| 1.7 | A | [Complete A.I. & Machine Learning, Data Science Bootcamp](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/complete-a-i-machine-learning-data-science-bootcamp/>) | 44 | *Tùy chọn* | Phương án thay thế 1.1 + 1.2 bằng một khóa dài (44 giờ), nếu bạn thích học liền một mạch. | Thay thế 1.1 + 1.2 |

**Kiểm tra ra trường:** Làm một bài phân loại hoàn chỉnh (ví dụ dự đoán rời bỏ khách hàng) với pipeline, cross-validation và báo cáo metric.

### Giai đoạn 2 — Học sâu và kiến trúc mạng nơ-ron

**Mục tiêu:** Tự viết vòng huấn luyện PyTorch; hiểu MLP, CNN, RNN và vì sao Transformer thay chúng.

**Khối lượng lõi:** 82.9 giờ video, khoảng tuần 12–19.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 2.1 | A | [Neural Networks In Python From Scratch. Build step by step!](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/neural-networks-in-python-from-scratch-build-step-by-step/>) ⚡ | 3 | **Lõi** | Tự dựng mạng nơ-ron bằng NumPy: lan truyền xuôi, ngược, gradient. | Tuần tự: sau 1.1 (nên xong 1.5 trước) |
| 2.2 | A | [PyTorch for Deep Learning Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/pytorch-for-deep-learning-bootcamp/>) | 52 | **Lõi** | PyTorch từ tensor đến CNN, transfer learning, theo dõi thí nghiệm, đóng gói mô hình. | Tuần tự: sau 2.1 |
| 2.2b | A | [PyTorch for Deep Learning with Python Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/pytorch-for-deep-learning-with-python-bootcamp/>) ⚡ | 17 | *Tùy chọn* | Bản rút gọn 17 giờ của 2.2 — dùng cho đường tắt. | Thay 2.2 khi cần đi nhanh |
| 2.3 | E | [Deep Learning: Recurrent Neural Networks in Python](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-learning-recurrent-neural-networks-in-python/>) | 13.5 | *Lướt* | RNN, LSTM, GRU: hiểu bài toán chuỗi và giới hạn mà Transformer giải quyết. | Sau 2.2 |
| 2.4 | C | [The Complete FastAPI Course With OAuth & JWT Authentication](<./02 - Lập trình & Phát triển phần mềm/06 - Python/the-complete-fastapi-course-with-oauth-jwt-authentication/>) ⚡ | 4.5 | **Lõi** | API bằng FastAPI: định tuyến, xác thực, cơ sở dữ liệu. | Song song (làn C) với 2.1–2.2 |
| 2.5 | C | [Deploy ML Model in Production with FastAPI and Docker](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deploy-ml-model-in-production-with-fastapi-and-docker/>) ⚡ | 18 | **Lõi** | Đóng gói mô hình thành API, chạy trong Docker. | Tuần tự: sau 2.2 và 2.4 |
| 2.6 | A | [Deep Learning A-Z [2026]: DL, AI in Python & AWS + LLM Prize](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-learning-a-z-2026-dl-ai-in-python-aws-llm-prize/>) | 23 | *Tùy chọn* | Góc nhìn thứ hai về ANN, CNN, RNN, autoencoder nếu 2.2 còn khó. | Song song với 2.2 |
| 2.7 | A | [Complete Tensorflow 2 and Keras Deep Learning Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/complete-tensorflow-2-and-keras-deep-learning-bootcamp/>) | 19 | *Tùy chọn* | Chỉ học nếu công việc dùng TensorFlow/Keras. | Sau 2.2 |

**Kiểm tra ra trường:** Huấn luyện một CNN trên dữ liệu ảnh của riêng bạn, theo dõi loss/accuracy, rồi phục vụ qua API trong Docker.

### Giai đoạn 3 — NLP và kiến trúc Transformer

**Mục tiêu:** Giải thích attention, encoder/decoder, tokenizer, embedding; dùng Hugging Face để tinh chỉnh mô hình.

**Khối lượng lõi:** 62.1 giờ video, khoảng tuần 20–26.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 3.1 | A | [From NLP to LLMs – A Hands-On Guide for Beginners](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/from-nlp-to-llms-a-hands-on-guide-for-beginners/>) ⚡ | 2 | **Nên** | Cầu nối ngắn từ NLP cổ điển sang LLM. | Tuần tự: sau 2.2 |
| 3.2 | A | [Data Science: Transformers for Natural Language Processing](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/data-science-transformers-for-natural-language-processing/>) ⚡ | 19 | **Lõi** | Transformer, BERT, phân loại văn bản, hỏi đáp, tóm tắt. | Tuần tự: sau 3.1 |
| 3.3 | A | [Learn Hugging Face Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/learn-hugging-face-bootcamp/>) ⚡ | 9.5 | **Lõi** | Pipeline, datasets, Trainer, Hub của Hugging Face. | Song song với 3.2 (nửa sau) |
| 3.4 | A | [Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (LLM)](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>) | 20.1 | **Lõi** | Khóa tự biên soạn: Transformer, BERT/GPT/T5, RLHF, LoRA/QLoRA, DeepSpeed/FSDP; có câu hỏi ôn tập chấm trên web. | Tuần tự: sau 3.2; song song với 3.3 |
| 3.5 | B | [Math Behind LLMs, Transformers and Modern Computer Vision](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/math-behind-llms-transformers-and-modern-computer-vision/>) | 11.5 | **Nên** | Toán của attention, embedding, CNN/ViT. | Song song (làn B) với 3.2–3.4 |
| 3.6 | A | [A deep understanding of AI large language model mechanisms](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/a-deep-understanding-of-ai-large-language-model-mechanisms/>) | 91 | *Tùy chọn* | Đào sâu cơ chế bên trong LLM (40 module, 91 giờ). Chỉ mở các module về attention, mã hóa vị trí, lấy mẫu khi cần. | Sau 3.4 |
| 3.7 | A | [Natural Language Processing (NLP) Mastery in Python](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/natural-language-processing-nlp-mastery-in-python/>) | 38.5 | *Tùy chọn* | NLP truyền thống (TF-IDF, NER, spaCy) nếu làm việc với văn bản tiếng Việt/ít tài nguyên. | Bất kỳ lúc nào sau 3.2 |

**Kiểm tra ra trường:** Tinh chỉnh một mô hình encoder cho bài phân loại và một mô hình decoder nhỏ bằng LoRA; giải thích được từng bước tính attention trên ví dụ nhỏ.

### Giai đoạn 4 — Kỹ thuật LLM: RAG, agent, MCP, đánh giá

**Mục tiêu:** Dựng ứng dụng LLM có truy xuất, công cụ và đo chất lượng.

**Khối lượng lõi:** 96.5 giờ video, khoảng tuần 27–35.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 4.1 | A | [AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-core-track-llm-engineering-rag-qlora-agents/>) ⚡ | 33.5 | **Lõi** | Prompt, tokenizer, RAG, QLoRA, agent đầu tiên — trục chính của lộ trình. | Tuần tự: sau 3.3 |
| 4.2 | A | [Vector Databases Fundamentals to Production [2026 Edition]](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/vector-databases-fundamentals-to-production-2026-edition/>) ⚡ | 8.5 | **Lõi** | Chỉ mục vector, HNSW, tìm kiếm lai, vận hành. | Song song với 4.1 (nửa sau) |
| 4.3 | A | [AI Engineer Agentic Track: The Complete Agent & MCP Course](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-agentic-track-the-complete-agent-mcp-course/>) ⚡ | 21 | **Lõi** | Agent, gọi công cụ, MCP, đa agent. | Tuần tự: sau 4.1 |
| 4.4 | D | [Evaluation for LLM Applications](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/evaluation-for-llm-applications/>) ⚡ | 1 | **Lõi** | Bộ dữ liệu đánh giá, metric, LLM làm giám khảo. | Tuần tự: sau 4.1 · Song song với 4.3 |
| 4.5 | A | [LangChain & LangGraph AI Engineer: Agents, Agentic RAG & MCP](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/langchain-langgraph-ai-engineer-agents-agentic-rag-mcp/>) | 20.5 | **Nên** | LangChain/LangGraph thực chiến. | Tuần tự: sau 4.1 |
| 4.6 | A | [Local LLMs via Ollama & LM Studio - The Practical Guide](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/local-llms-via-ollama-lm-studio-the-practical-guide/>) | 4 | **Nên** | Chạy LLM cục bộ, đo bộ nhớ và độ trễ. | Song song với 4.1 |
| 4.7 | D | [Testing AI Systems with DeepEval: AI Agents, Chatbots & RAG](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/testing-ai-systems-with-deepeval-ai-agents-chatbots-rag/>) | 8 | **Nên** | Kiểm thử tự động cho RAG và agent. | Sau 4.4 |
| 4.8 | A | [Ultimate RAG Bootcamp Using Langchain,LangGraph & Langsmith](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ultimate-rag-bootcamp-using-langchain-langgraph-langsmith/>) | 45 | *Tùy chọn* | RAG nâng cao (45 giờ): chỉ xem truy xuất lai, rerank, đánh giá khi dự án cần. | Sau 4.2 và 4.5 |
| 4.9 | A | [Complete MCP Bootcamp: Build Next-Gen AI Agents with MCP](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/complete-mcp-bootcamp-build-next-gen-ai-agents-with-mcp/>) | 14.5 | *Tùy chọn* | Đào sâu MCP nếu dự án cần máy chủ công cụ riêng. | Sau 4.3 |
| 4.10 | A | [AI Engineer Bootcamp 2026: LLMs, RAG, AI Agents & Vector DBs](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-bootcamp-2026-llms-rag-ai-agents-vector-dbs/>) | 28 | *Tùy chọn* | Khóa tương đương 4.1 + 4.3 của tác giả khác; học thay vì đọc cả hai. | Thay 4.1 |
| 4.11 | A | [Generative AI Engineer: LangChain, AI Agents & 12 Projects](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/generative-ai-engineer-langchain-ai-agents-12-projects/>) | 11.5 | *Tùy chọn* | 12 dự án nhỏ để lấp danh mục. | Sau 4.5 |

**Kiểm tra ra trường:** Dựng một ứng dụng RAG + agent có bộ đánh giá tự động (ít nhất 30 câu hỏi), đo được độ chính xác trước và sau khi cải tiến.

### Giai đoạn 5 — MLOps, hệ thống và kiến trúc học máy

**Mục tiêu:** Đưa mô hình vào sản xuất: theo dõi thí nghiệm, CI/CD, giám sát; thiết kế hệ thống ở quy mô lớn.

**Khối lượng lõi:** 64.1 giờ video, khoảng tuần 36–42.

| # | Làn | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|---|
| 5.1 | D | [Docker and Kubernetes: The Complete Guide](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/docker-and-kubernetes-the-complete-guide/>) | 21.5 | **Nên** | Docker bắt buộc; Kubernetes xem phần cơ bản trước, phần còn lại khi cần. | Tuần tự: sau 2.5 |
| 5.2 | D | [MLOps Zero to Hero](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/mlops-zero-to-hero/>) | 12.5 | **Lõi** | Vòng đời MLOps: dữ liệu, huấn luyện, đăng ký mô hình, triển khai. | Tuần tự: sau 2.5 |
| 5.3 | D | [MLflow in Action - Master the art of MLOps using MLflow tool](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/mlflow-in-action-master-the-art-of-mlops-using-mlflow-tool/>) | 9.5 | **Nên** | Theo dõi thí nghiệm và registry bằng MLflow. | Sau 5.2 |
| 5.4 | D | [GitHub Actions - The Complete Guide](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/github-actions-the-complete-guide/>) | 10.5 | **Nên** | CI/CD cho mã và mô hình. | Song song với 5.2 |
| 5.5 | D | [Software Architecture & Design of Modern Large Scale Systems](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/software-architecture-design-of-modern-large-scale-systems/>) | 8 | **Nên** | Kiến trúc hệ thống lớn: tách dịch vụ, hàng đợi, bộ nhớ đệm, mở rộng. | Song song với 5.2–5.3 |
| 5.6 | D | [Kỹ thuật xây dựng hệ thống AI hiện đại](<./01 - AI & Dữ liệu/01 - AI Engineering & LLM/khoa-hoc-ai-systems-jeff-dean/>) | 2.1 | **Nên** | Kiến trúc hệ thống AI hiện đại: huấn luyện phân tán, MoE, TPU, suy luận. | Sau 3.4 (đã biết Transformer) |
| 5.7 | D | [Complete MLOps Bootcamp With 10+ End To End ML Projects](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/complete-mlops-bootcamp-with-10-end-to-end-ml-projects/>) | 51 | *Tùy chọn* | 10 dự án MLOps (51 giờ); chọn 2–3 dự án gần công việc nhất. | Sau 5.3 |
| 5.8 | D | [Microservices Architecture - The Complete Guide](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/microservices-architecture-the-complete-guide/>) | 5 | *Tùy chọn* | Mẫu microservices cho hệ thống có nhiều mô hình. | Sau 5.5 |
| 5.9 | C | [Fundamentals of Backend Engineering](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/fundamentals-of-backend-engineering/>) | 20 | *Tùy chọn* | Nền backend: giao thức, bộ nhớ đệm, proxy. | Song song với 5.5 |
| 5.10 | D | [Ultimate DevOps to MLOps Bootcamp - Build ML CI/CD Pipelines](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/ultimate-devops-to-mlops-bootcamp-build-ml-ci-cd-pipelines/>) | 11.5 | *Tùy chọn* | Nếu đi từ DevOps sang MLOps. | Thay 5.2 + 5.4 |
| 5.11 | D | [The Complete Hands-On Introduction to Apache Airflow 3](<./01 - AI & Dữ liệu/10 - Data Engineering/the-complete-hands-on-introduction-to-apache-airflow-3/>) | 4.5 | *Tùy chọn* | Điều phối pipeline dữ liệu và huấn luyện định kỳ. | Sau 5.2 |

**Kiểm tra ra trường:** Đưa dự án GĐ4 vào Docker, có CI chạy kiểm thử, theo dõi thí nghiệm bằng MLflow, và vẽ sơ đồ kiến trúc hệ thống một trang.

> ⚡ đánh dấu khóa thuộc **đường tắt** (mục 7).

### Nhánh chuyên sâu (làn E): chọn theo mục tiêu, chạy song song từ GĐ2

#### Nhánh E1 — Mô hình sinh (GAN, VAE, khuếch tán)

Đi sau GĐ2 (cần PyTorch). Có thể học song song với GĐ3–4, mỗi tuần dành một buổi. Khối lượng lõi: 40.5 giờ video.

| # | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|
| G1 | [Deep Learning: GANs and Variational Autoencoders](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/deep-learning-gans-and-variational-autoencoders/>) | 8 | **Lõi** | VAE và GAN: không gian tiềm ẩn, huấn luyện đối kháng, các lỗi thường gặp. | Tuần tự: sau 2.2 |
| G2 | [Introduction to Diffusion Models](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/introduction-to-diffusion-models/>) | 10 | **Lõi** | Khuếch tán tự viết bằng PyTorch: thêm/khử nhiễu, U-Net, lịch nhiễu. | Tuần tự: sau G1 |
| G3 | [Mastering Generative AI with PyTorch: Hands-on Experience](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/mastering-generative-ai-with-pytorch-hands-on-experience/>) | 13.5 | **Nên** | Dự án sinh ảnh/văn bản bằng PyTorch để áp dụng G1–G2. | Sau G2 |
| G4 | [Diffusion Mastery: Flux, Stable Diffusion, Midjourney & more](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/diffusion-mastery-flux-stable-diffusion-midjourney-more/>) | 22.5 | *Lướt* | Stable Diffusion, Flux, LoRA cho ảnh; xem phần quy trình và tinh chỉnh. | Sau G2 |
| G5 | [GenAI with ComfyUI](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/genai-with-comfyui/>) | 10.5 | *Tùy chọn* | Quy trình dạng nút trong ComfyUI. | Song song với G4 |
| G6 | [Generative AI: All-in-one Fast Track - All levels](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/generative-ai-all-in-one-fast-track-all-levels/>) | 3 | *Tùy chọn* | Khảo sát nhanh các công cụ sinh ảnh/giọng/video. | Bất kỳ lúc nào |

#### Nhánh E2 — Học tăng cường (RL) và căn chỉnh bằng phản hồi

Cần GĐ1 (xác suất) và GĐ2 (PyTorch). Chuỗi này tuần tự; mục R5 nối sang RLHF của LLM. Khối lượng lõi: 54.4 giờ video.

| # | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|
| R1 | [Reinforcement Learning beginner to master - AI in Python](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/reinforcement-learning-beginner-to-master-ai-in-python/>) | 11 | **Lõi** | MDP, Q-learning, SARSA, bandit — nền tảng RL. | Tuần tự: sau 2.1 |
| R2 | [Deep Reinforcement Learning made-easy](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-reinforcement-learning-made-easy/>) | 19 | **Lõi** | Deep RL: DQN, policy gradient, PPO (có 9 bài về PPO). | Tuần tự: sau R1 và 2.2 |
| R3 | [Advanced Reinforcement Learning in Python: cutting-edge DQNs](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/advanced-reinforcement-learning-in-python-cutting-edge/>) | 8.5 | **Nên** | Các biến thể DQN: Double, Dueling, Rainbow. | Tuần tự: sau R2 |
| R4 | [Advanced AI: Deep Reinforcement Learning in PyTorch (v2)](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/advanced-ai-deep-reinforcement-learning-in-pytorch-v2/>) | 15.5 | **Nên** | Actor-critic, A3C, SAC trong PyTorch. | Tuần tự: sau R3 |
| R5 | [Bài RLHF — Xử lý ngôn ngữ tự nhiên — Khóa 1](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/04-gioi-thieu-mo-hinh-ngon-ngu-lon/02-rlhf-day-llm-giao-tiep.md>) | 0.4 | **Nên** | Bài RLHF của khóa NLP: reward model, xếp hạng, phân biệt SFT với RLHF. | Sau R2 (đã biết PPO) |

#### Nhánh E3 — Thị giác máy tính

Đi sau 2.2. Chọn theo bài toán: phát hiện vật thể, phân đoạn hoặc nhận diện khuôn mặt. Khối lượng lõi: 30.2 giờ video.

| # | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|
| V1 | [Computer Vision Masterclass](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/computer-vision-masterclass/>) | 25.5 | *Lướt* | CNN, phát hiện, phân đoạn, theo dõi. | Sau 2.2 |
| V2 | [YOLO26 & The Legacy : 6 in 1 YOLO Masterclass 2026](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/yolo26-the-legacy-6-in-1-yolo-masterclass-2026/>) | 16.5 | **Nên** | YOLO: huấn luyện và triển khai phát hiện vật thể. | Sau V1 |
| V3 | [Deep Learning for Image Segmentation with Python & Pytorch](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-learning-for-image-segmentation-with-python-pytorch/>) | 3.5 | **Nên** | Phân đoạn ảnh bằng PyTorch (U-Net). | Song song với V2 |
| V4 | [Speech Recognition with Python](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/speech-recognition-with-python/>) | 3.5 | *Tùy chọn* | Nhận dạng giọng nói bằng Python (nhánh âm thanh). | Bất kỳ lúc nào sau 2.2 |

#### Nhánh E4 — Chuỗi thời gian, gợi ý, bất thường (khi dự án cần)

Không thuộc trục AI Engineer chính; học khi gặp bài toán tương ứng. Toàn bộ là tùy chọn, không tính vào tiến độ.

| # | Khóa | Giờ | Loại | Học để làm gì | Thứ tự |
|---|---|---|---|---|---|
| T1 | [Time Series Analysis, Forecasting, and Machine Learning](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/time-series-analysis-forecasting-and-machine-learning/>) | 23.5 | *Tùy chọn* | Dự báo chuỗi thời gian từ ARIMA đến học sâu. | Sau 1.2 |
| T2 | [Building Recommender Systems with Machine Learning and AI](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/building-recommender-systems-with-machine-learning-and-ai/>) | 12 | *Tùy chọn* | Hệ gợi ý: lọc cộng tác, học sâu. | Sau 2.2 |
| T3 | [Anomaly Detection: Machine Learning, Deep Learning, AutoML](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/anomaly-detection-machine-learning-deep-learning-automl/>) | 3.5 | *Tùy chọn* | Phát hiện bất thường. | Sau 1.2 |

## 5. Bản đồ kiến trúc học máy

Bạn hỏi về "kiến trúc học máy": ở đây có hai tầng khác nhau. **Kiến trúc mô hình** là hình dạng mạng (CNN, Transformer, khuếch tán...). **Kiến trúc hệ thống** là cách ghép dữ liệu, huấn luyện, phục vụ và giám sát thành sản phẩm chạy được.

### 5.1 Kiến trúc mô hình: học ở khóa nào

| Kiến trúc | Ý tưởng chính | Học ở | Mức cần đạt |
|---|---|---|---|
| MLP (mạng đầy đủ kết nối) | Lớp tuyến tính + phi tuyến, huấn luyện bằng lan truyền ngược | [2.1 Mạng nơ-ron tự viết](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/neural-networks-in-python-from-scratch-build-step-by-step/>), [2.2 PyTorch](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/pytorch-for-deep-learning-bootcamp/>) | Tự viết được |
| CNN | Tích chập, chia sẻ trọng số, pooling | [2.2 PyTorch (module thị giác)](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/pytorch-for-deep-learning-bootcamp/>), [V1 Thị giác máy tính](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/computer-vision-masterclass/>) | Tự huấn luyện, dùng transfer learning |
| RNN / LSTM / GRU | Trạng thái ẩn theo chuỗi; vấn đề mất gradient | [2.3 RNN](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-learning-recurrent-neural-networks-in-python/>) | Hiểu giới hạn, không cần tự viết |
| Autoencoder / VAE | Nén về không gian tiềm ẩn, hồi phục | [G1 GAN và VAE](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/deep-learning-gans-and-variational-autoencoders/>) | Tự viết được |
| GAN | Hai mạng đối kháng: sinh và phân biệt | [G1 GAN và VAE](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/deep-learning-gans-and-variational-autoencoders/>) | Tự viết được, biết vì sao khó huấn luyện |
| Transformer (encoder, decoder, encoder–decoder) | Self-attention, mã hóa vị trí; BERT/GPT/T5 | [3.4 NLP Khóa 1](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>), [3.2 Transformers cho NLP](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/data-science-transformers-for-natural-language-processing/>) | Giải thích được từng bước attention |
| Vision Transformer, mô hình ngôn ngữ–thị giác | Cắt ảnh thành mảnh, dùng attention | [3.5 Toán của LLM và thị giác hiện đại](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/math-behind-llms-transformers-and-modern-computer-vision/>) | Hiểu ở mức khái niệm |
| Khuếch tán (U-Net, DiT) | Học khử nhiễu từng bước | [G2 Khuếch tán](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/introduction-to-diffusion-models/>), [G4 Diffusion Mastery](<./01 - AI & Dữ liệu/09 - Mô hình sinh & Ảnh AI/diffusion-mastery-flux-stable-diffusion-midjourney-more/>) | Tự viết bản nhỏ, dùng được Stable Diffusion/Flux |
| Mixture-of-Experts, chia sẻ trọng số, TPU | Kích hoạt thưa để tăng quy mô | [5.6 Hệ thống AI hiện đại](<./01 - AI & Dữ liệu/01 - AI Engineering & LLM/khoa-hoc-ai-systems-jeff-dean/>) | Hiểu ở mức khái niệm |
| Adapter / LoRA / QLoRA | Tinh chỉnh một phần nhỏ tham số, lượng tử hóa | [3.4 NLP Khóa 1](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>), [4.1 AI Engineer Core](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-core-track-llm-engineering-rag-qlora-agents/>) | Tự tinh chỉnh một mô hình 7–8B |
| Mạng chính sách / giá trị (DQN, actor-critic, PPO) | Học từ phần thưởng qua tương tác | [R2 Deep RL](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deep-reinforcement-learning-made-easy/>) | Tự viết DQN và PPO bản nhỏ |
| Kiến trúc truy xuất (RAG), agent | Bộ truy xuất + mô hình sinh; vòng lặp suy luận–công cụ | [4.1 AI Engineer Core](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-core-track-llm-engineering-rag-qlora-agents/>), [4.3 Agentic Track](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-agentic-track-the-complete-agent-mcp-course/>) | Tự dựng và đánh giá được |

### 5.2 Kiến trúc hệ thống học máy: học ở khóa nào

| Lớp của hệ thống | Câu hỏi thiết kế | Học ở |
|---|---|---|
| Dữ liệu và pipeline | Nguồn vào, làm sạch, lịch chạy, lưu trữ | [0.3 pandas](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-data-science-with-pandas-master-12-advanced/>), [5.11 Airflow](<./01 - AI & Dữ liệu/10 - Data Engineering/the-complete-hands-on-introduction-to-apache-airflow-3/>) |
| Huấn luyện và thí nghiệm | Tái lập, so sánh, đăng ký mô hình | [5.3 MLflow](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/mlflow-in-action-master-the-art-of-mlops-using-mlflow-tool/>), [5.2 MLOps Zero to Hero](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/mlops-zero-to-hero/>) |
| Phục vụ mô hình | API, đóng gói, mở rộng, độ trễ | [2.5 Triển khai bằng FastAPI và Docker](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deploy-ml-model-in-production-with-fastapi-and-docker/>), [5.1 Docker và Kubernetes](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/docker-and-kubernetes-the-complete-guide/>) |
| CI/CD và vận hành | Kiểm thử, phát hành, giám sát | [5.4 GitHub Actions](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/github-actions-the-complete-guide/>), [5.7 MLOps Bootcamp](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/complete-mlops-bootcamp-with-10-end-to-end-ml-projects/>) |
| Hệ thống lớn và nhiều dịch vụ | Tách dịch vụ, hàng đợi, bộ nhớ đệm, mở rộng ngang | [5.5 Thiết kế kiến trúc phần mềm hệ thống lớn](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/software-architecture-design-of-modern-large-scale-systems/>), [5.8 Microservices](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/microservices-architecture-the-complete-guide/>) |
| Hệ thống AI quy mô lớn | Huấn luyện phân tán, suy luận hiệu quả, MoE | [5.6 Hệ thống AI hiện đại](<./01 - AI & Dữ liệu/01 - AI Engineering & LLM/khoa-hoc-ai-systems-jeff-dean/>), [3.4 NLP Khóa 1 (module 8: DeepSpeed, FSDP)](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>) |
| Ứng dụng LLM | Truy xuất, bộ nhớ, công cụ, đánh giá liên tục | [4.2 Vector database](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/vector-databases-fundamentals-to-production-2026-edition/>), [4.4 Đánh giá LLM](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/evaluation-for-llm-applications/>), [4.7 DeepEval](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/testing-ai-systems-with-deepeval-ai-agents-chatbots-rag/>) |

## 6. Tổng khối lượng và tiến độ

| Giai đoạn | Giờ lõi (Lõi + Nên + 40% Lướt) | Tuần ước tính | Tuần bắt đầu–kết thúc |
|---|---|---|---|
| Giai đoạn 0 | 44 | 5 | 1–5 |
| Giai đoạn 1 | 62.6 | 6 | 6–11 |
| Giai đoạn 2 | 82.9 | 8 | 12–19 |
| Giai đoạn 3 | 62.1 | 7 | 20–26 |
| Giai đoạn 4 | 96.5 | 9 | 27–35 |
| Giai đoạn 5 | 64.1 | 7 | 36–42 |
| **Trục chính (GĐ0–5)** | **412.2** | **42** | **1–42** |
| Nhánh E1 | 40.5 | song song | thêm 5 tuần nếu học tuần tự |
| Nhánh E2 | 54.4 | song song | thêm 6 tuần nếu học tuần tự |
| Nhánh E3 | 30.2 | song song | thêm 4 tuần nếu học tuần tự |

*Ghi chú:* nhánh E chạy song song nên không cộng vào tiến độ trục chính; nếu muốn học xong hết, cộng thêm giờ nhánh và kéo dài tương ứng.

## 7. Ba cách đi

### 7.1 Đường tắt LLM Engineer (khoảng 178 giờ video, 18 tuần)

Dành cho người cần làm việc với LLM sớm, đã biết lập trình. Chỉ các khóa đánh dấu ⚡ ở mục 4, theo thứ tự:

| Bước | Khóa | Giờ |
|---|---|---|
| 0.1 | [Python for Beginners: Become a Confident Python Programmer](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-for-beginners-become-a-confident-python-programmer/>) | 6 |
| 0.3 | [Python Data Science with Pandas: Master 12 Advanced Projects](<./02 - Lập trình & Phát triển phần mềm/06 - Python/python-data-science-with-pandas-master-12-advanced/>) | 17.5 |
| 0.4 | [Probability for Statistics and Data Science](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/probability-for-statistics-and-data-science/>) | 3.5 |
| 1.1 | [Machine Learning & Data Science A-Z: Hands-on Python](<./01 - AI & Dữ liệu/05 - Machine Learning & Data Science/machine-learning-data-science-a-z-hands-on-python/>) | 14.5 |
| 2.1 | [Neural Networks In Python From Scratch. Build step by step!](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/neural-networks-in-python-from-scratch-build-step-by-step/>) | 3 |
| 2.2b | [PyTorch for Deep Learning with Python Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/pytorch-for-deep-learning-with-python-bootcamp/>) | 17 |
| 2.4 | [The Complete FastAPI Course With OAuth & JWT Authentication](<./02 - Lập trình & Phát triển phần mềm/06 - Python/the-complete-fastapi-course-with-oauth-jwt-authentication/>) | 4.5 |
| 2.5 | [Deploy ML Model in Production with FastAPI and Docker](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/deploy-ml-model-in-production-with-fastapi-and-docker/>) | 18 |
| 3.1 | [From NLP to LLMs – A Hands-On Guide for Beginners](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/from-nlp-to-llms-a-hands-on-guide-for-beginners/>) | 2 |
| 3.2 | [Data Science: Transformers for Natural Language Processing](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/data-science-transformers-for-natural-language-processing/>) | 19 |
| 3.3 | [Learn Hugging Face Bootcamp](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/learn-hugging-face-bootcamp/>) | 9.5 |
| 4.1 | [AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-core-track-llm-engineering-rag-qlora-agents/>) | 33.5 |
| 4.2 | [Vector Databases Fundamentals to Production [2026 Edition]](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/vector-databases-fundamentals-to-production-2026-edition/>) | 8.5 |
| 4.3 | [AI Engineer Agentic Track: The Complete Agent & MCP Course](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/ai-engineer-agentic-track-the-complete-agent-mcp-course/>) | 21 |
| 4.4 | [Evaluation for LLM Applications](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/evaluation-for-llm-applications/>) | 1 |

Đường tắt bỏ qua: toán chuyên sâu, Hugging Face nâng cao ngoài bản rút gọn, MLOps và mọi nhánh E. Hãy quay lại học khi dự án chạm tới.

### 7.2 Lộ trình AI Engineer đầy đủ (khoảng 412 giờ video, 42 tuần)

Toàn bộ GĐ0–5 theo mục 4 (Lõi + Nên + 40% Lướt), cộng các dự án ra trường mỗi giai đoạn.

### 7.3 Đầy đủ + chuyên sâu về mô hình sinh và học tăng cường (thêm khoảng 95 giờ)

Thêm nhánh E1 và E2 vào trục chính. Phù hợp hướng nghiên cứu ứng dụng, công cụ sinh nội dung hoặc robot/game AI. Nếu chỉ muốn một nhánh: sinh ảnh/video chọn E1; trò chơi và điều khiển chọn E2; thị giác công nghiệp chọn E3.

## 8. Dự án ra trường theo giai đoạn

Mỗi dự án nhỏ, làm trong 1–2 tuần, đẩy lên một kho mã riêng với README: mục tiêu, dữ liệu, cách chạy, kết quả đo được, hạn chế.

| Giai đoạn | Dự án | Dấu hiệu hoàn thành |
|---|---|---|
| Giai đoạn 0 | Tự viết một script đọc CSV, làm sạch bằng pandas, tính thống kê mô tả và truy vấn tương đương bằng SQL. | Chạy lại được từ README, có số đo. |
| Giai đoạn 1 | Làm một bài phân loại hoàn chỉnh (ví dụ dự đoán rời bỏ khách hàng) với pipeline, cross-validation và báo cáo metric. | Chạy lại được từ README, có số đo. |
| Giai đoạn 2 | Huấn luyện một CNN trên dữ liệu ảnh của riêng bạn, theo dõi loss/accuracy, rồi phục vụ qua API trong Docker. | Chạy lại được từ README, có số đo. |
| Giai đoạn 3 | Tinh chỉnh một mô hình encoder cho bài phân loại và một mô hình decoder nhỏ bằng LoRA; giải thích được từng bước tính attention trên ví dụ nhỏ. | Chạy lại được từ README, có số đo. |
| Giai đoạn 4 | Dựng một ứng dụng RAG + agent có bộ đánh giá tự động (ít nhất 30 câu hỏi), đo được độ chính xác trước và sau khi cải tiến. | Chạy lại được từ README, có số đo. |
| Giai đoạn 5 | Đưa dự án GĐ4 vào Docker, có CI chạy kiểm thử, theo dõi thí nghiệm bằng MLflow, và vẽ sơ đồ kiến trúc hệ thống một trang. | Chạy lại được từ README, có số đo. |
| E1 | Sinh ảnh có điều kiện bằng một mô hình khuếch tán nhỏ tự huấn luyện hoặc tinh chỉnh LoRA. | Có lưới ảnh mẫu và nhật ký huấn luyện. |
| E2 | Agent học chơi một môi trường (CartPole hoặc tương đương) bằng DQN rồi PPO. | Đường cong phần thưởng, so sánh hai thuật toán. |
| Tốt nghiệp | Sản phẩm tích hợp: ứng dụng RAG + agent, đánh giá tự động, triển khai bằng Docker, CI chạy, có sơ đồ kiến trúc. | Một người lạ chạy được bằng một lệnh. |

## 9. Khoảng trống của kho: nên bổ sung khóa nào

Danh sách dưới đây dựa trên tìm toàn văn trong nội dung 1.235 khóa của kho (không chỉ tên khóa) cho từng chủ đề. "Có nhắc" nghĩa là chỉ vài bài/đoạn đề cập, chưa đủ để học thành kỹ năng. Cột *Cách bổ sung* gợi ý hướng làm; tôi chưa xác nhận tên khóa Udemy cụ thể nào, nên từ khóa tìm kiếm chỉ để bạn tra.

| Ưu tiên | Chủ đề còn thiếu | Kho đang có gì | Từ khóa để tìm khóa phù hợp | Cách bổ sung |
|---|---|---|---|---|
| **Cao** | Huấn luyện sau (post-training): RLHF, DPO, GRPO, mô hình phần thưởng | Chỉ [bài RLHF của khóa NLP](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>) dạy khái niệm RLHF; DPO/GRPO gần như chỉ được nhắc tên | "LLM post-training", "RLHF DPO GRPO", "TRL Hugging Face" | Mua khóa Udemy phù hợp rồi dựng lại; hoặc viết từ bản ghi số tương tự khóa NLP. |
| **Cao** | Suy luận và phục vụ LLM: vLLM, llama.cpp, lượng tử hóa GPTQ/AWQ, ONNX, TensorRT, KV cache, batching | vLLM/TensorRT chỉ xuất hiện vài đoạn trong các khóa roadmap; [khóa Ollama/LM Studio](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/local-llms-via-ollama-lm-studio-the-practical-guide/>) dạy chạy cục bộ nhưng không dạy phục vụ nhiều người dùng | "LLM inference optimization", "vLLM", "quantization GPTQ AWQ" | Cần khóa riêng. |
| **Cao** | Thiết kế hệ thống học máy (ML system design): feature store, online/offline, lệch giữa huấn luyện và phục vụ, giám sát trôi dữ liệu | Có kiến trúc phần mềm tổng quát ([5.5](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/software-architecture-design-of-modern-large-scale-systems/>)), [5.6](<./01 - AI & Dữ liệu/01 - AI Engineering & LLM/khoa-hoc-ai-systems-jeff-dean/>), [5.2](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/mlops-zero-to-hero/>); feature store chỉ vài đoạn | "machine learning system design", "feature store", "model monitoring drift" | Cần khóa riêng; đây là phần bạn hỏi về "kiến trúc học máy". |
| **Trung bình** | An toàn và bảo mật LLM: guardrail, prompt injection, red-teaming, quyền riêng tư | Tìm "red team" chỉ ra 4 đoạn; guardrail rải rác trong vài khóa agent; [DeepEval](<./01 - AI & Dữ liệu/11 - MLOps & Triển khai AI/testing-ai-systems-with-deepeval-ai-agents-chatbots-rag/>) kiểm thử chức năng, chưa đủ phần bảo mật | "LLM security", "prompt injection", "AI red teaming", "guardrails" | Cần khóa riêng. |
| **Trung bình** | GPU, CUDA và huấn luyện phân tán thực hành (DDP, tensor/pipeline parallel) | [Khóa NLP 1](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/xu-ly-ngon-ngu-tu-nhien-1-transformer-va-llm/>) (chương 8–11: DeepSpeed, FSDP) và [khóa hệ thống AI](<./01 - AI & Dữ liệu/01 - AI Engineering & LLM/khoa-hoc-ai-systems-jeff-dean/>) dạy khái niệm; không có khóa CUDA/Triton | "CUDA programming", "PyTorch distributed training", "Triton kernels" | Nên có nếu muốn làm hạ tầng huấn luyện; bỏ qua nếu chỉ làm ứng dụng. |
| **Trung bình** | Mô hình đa phương thức: CLIP, mô hình ngôn ngữ–thị giác (LLaVA...), giọng nói–LLM | Chỉ khái niệm trong [khóa toán của LLM và thị giác](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/math-behind-llms-transformers-and-modern-computer-vision/>); có [khóa nhận dạng giọng nói](<./01 - AI & Dữ liệu/07 - Deep Learning, Thị giác & NLP/speech-recognition-with-python/>) về nhận dạng giọng nói truyền thống | "multimodal LLM", "CLIP", "vision language model" | Nên có để đủ mảng sinh và hiểu đa phương thức. |
| **Trung bình** | Tự cài Transformer/GPT từ đầu và đọc bài báo | [Khóa cơ chế LLM](<./01 - AI & Dữ liệu/08 - LLM, RAG & AI Agents/a-deep-understanding-of-ai-large-language-model-mechanisms/>) (91 giờ, 40 module) bao phần cơ chế; không có khóa dạng "viết GPT nhỏ từng dòng" hay hướng dẫn đọc bài báo | "build GPT from scratch", "nanoGPT", "paper reading" | Khóa 3.6 gần đủ; chỉ bổ sung nếu muốn thực hành viết từng dòng. |
| **Thấp** | Giải thích mô hình (SHAP, LIME) và suy luận nhân quả | Chỉ nhắc trong các khóa roadmap; có [khóa Bayes và A/B test](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/bayesian-machine-learning-in-python-a-b-testing/>) cho A/B test | "explainable AI SHAP", "causal inference" | Học khi làm dữ liệu bảng/ra quyết định. |
| **Thấp** | Mạng nơ-ron đồ thị (GNN) và đồ thị tri thức cho RAG (GraphRAG) | Có khóa cơ sở dữ liệu đồ thị Neo4j; không có GNN | "graph neural networks", "GraphRAG" | Học khi dự án có dữ liệu quan hệ. |
| **Thấp** | Git/GitHub và dòng lệnh cơ bản | Chỉ có CI/CD ([GitHub Actions](<./02 - Lập trình & Phát triển phần mềm/11 - Backend & API/github-actions-the-complete-guide/>)); không có khóa Git nhập môn | "Git and GitHub for beginners", "Linux command line" | Khóa ngắn; học song song GĐ0. |
| **Thấp** | Thi đấu Kaggle, AI trên thiết bị (TinyML, edge) | Không có | "Kaggle", "TinyML", "on-device ML" | Chỉ khi có nhu cầu. |

**Đã đủ, không cần thêm:** đại số tuyến tính ([khóa toán 0–1](<./10 - Tài chính & Đầu tư/02 - Toán & Thống kê định lượng/08-Math 0-1  Linear Algebra for Data Science & Machine Learning/>)), tối ưu số ([tối ưu số](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/numerical-optimization-and-operations-research-in-python/>)), xác suất và thống kê ([xác suất thống kê 2026](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/probability-and-statistics-complete-course-2026/>), [xác suất nhập môn](<./01 - AI & Dữ liệu/13 - Toán, Thống kê & Thuật toán AI/probability-for-statistics-and-data-science/>)), RL (4 khóa), GAN/VAE/khuếch tán (3 khóa + các khóa công cụ), RAG/agent/MCP (hơn 10 khóa), MLOps (6 khóa), kỹ thuật dữ liệu (22 khóa).

## 10. Lưu ý

- **Bản chất các khóa:** khóa Udemy trong kho là ghi chú học tập dựng từ đề cương công khai, không phải phụ đề video. Khi cần đúng từng dòng lệnh, hãy mở video gốc hoặc tài liệu chính thức. Khóa NLP Khóa 1 và khóa hệ thống AI là khóa tự biên soạn từ bản ghi số, có câu hỏi ôn tập chấm trực tiếp trên CourseFlow.
- **Phiên bản thư viện đổi nhanh:** PyTorch, Hugging Face, LangChain, Axolotl thay API theo tháng; ưu tiên khóa cập nhật 2025–2026 (ghi trong mục lục từng khóa) và đối chiếu tài liệu chính thức.
- **Ước tính giờ chỉ là mốc:** thời gian thực tế tùy nền tảng; đừng vội sang giai đoạn sau khi chưa qua bài kiểm tra ra trường.
- **Dùng ba file lộ trình chung:** các lộ trình `ai-engineer-roadmap`, `machine-learning-roadmap` và `ai-data-scientist-roadmap` trong kho là danh sách kiểm (kiểu roadmap.sh), dùng để tự soát chủ đề đã biết/chưa biết, không học tuần tự.

