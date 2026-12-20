# Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (LLM)

Khóa đầu tiên của chuỗi Xử lý ngôn ngữ tự nhiên, biên soạn lại bằng tiếng Việt từ bản ghi học tập cá nhân. Khóa gồm 8 module, 44 bài (kèm 8 bài ôn tập): nền tảng NLP và Transformer, BERT, GPT, T5 và thực hành Hugging Face, ba kịch bản thực tế, mô hình ngôn ngữ lớn, chuẩn bị huấn luyện, huấn luyện hiệu quả với LoRA, kỹ thuật chuyên biệt và huấn luyện quy mô lớn.

## Mục tiêu

- Giải thích bốn kỷ nguyên của NLP và kiến trúc Transformer (encoder, decoder, attention), phân biệt pre-training với fine-tuning, token với embedding
- So sánh BERT, GPT và T5; dùng Hugging Face để mã hóa văn bản, lấy embedding, dự đoán từ bị che và dựng chỉ mục tìm kiếm ngữ nghĩa
- Xây ba kịch bản thực tế: trả lời câu hỏi trích xuất bằng BERT, làm theo hướng dẫn bằng GPT, viết đánh giá sản phẩm bằng T5
- Giải thích LLM, RLHF, mẫu hội thoại; chọn mô hình phù hợp và điều khiển sinh văn bản bằng max_new_tokens, temperature, top_p
- Ước lượng bộ nhớ theo độ chính xác số, độ dài chuỗi, batch size; chọn nền tảng GPU và chạy lần huấn luyện đầu tiên bằng Axolotl
- Dùng LoRA, QLoRA, tích lũy gradient, gradient checkpointing, Flash Attention 2, DeepSpeed ZeRO và FSDP để huấn luyện mô hình lớn trên phần cứng giới hạn

## Kiến thức cần có

- Python cơ bản (biến, hàm, danh sách, đọc hiểu đoạn mã ngắn); khái niệm học máy sơ lược
- Để chạy thử mã: môi trường Python có PyTorch và thư viện Hugging Face Transformers. Các bài huấn luyện LLM (từ Module 5) cần GPU, có thể dùng nền tảng thuê GPU; đọc hiểu bài không cần GPU

## Nội dung

### Module 1: Nền tảng NLP và Transformer

Bản đồ khóa học, bốn kỷ nguyên của NLP, kiến trúc Transformer, pre-training và fine-tuning, tokenisation và embeddings.

- [Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn](./01-nen-tang-nlp-va-transformer/01-ban-do-khoa-hoc-tu-nlp-den-llm.md)
- [Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding](./01-nen-tang-nlp-va-transformer/02-bon-ky-nguyen-cua-nlp.md)
- [Kiến trúc Transformer: encoder, decoder và cơ chế attention](./01-nen-tang-nlp-va-transformer/03-kien-truc-transformer-encoder-decoder-attention.md)
- [Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer](./01-nen-tang-nlp-va-transformer/04-pre-training-va-fine-tuning.md)
- [Tokenisation và embeddings: từ văn bản đến vector](./01-nen-tang-nlp-va-transformer/05-tokenisation-va-embeddings.md)
- [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./01-nen-tang-nlp-va-transformer/06-on-tap-module-1.md)

### Module 2: BERT, GPT, T5 và thực hành Hugging Face

Ba họ mô hình Transformer tiêu biểu; tokenizer, embedding, masked language modeling và xây chỉ mục tìm kiếm ngữ nghĩa bằng Hugging Face.

- [BERT: mô hình chỉ encoder đọc văn bản hai chiều](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/01-bert-mo-hinh-chi-encoder.md)
- [GPT: mô hình chỉ decoder dự đoán từ kế tiếp](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/02-gpt-mo-hinh-chi-decoder-sinh-van-ban.md)
- [T5: khung text-to-text và bảng so sánh BERT, GPT, T5](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/03-t5-text-to-text-va-so-sanh-bert-gpt-t5.md)
- [Khối xây dựng và tokenizer của BERT trong Hugging Face](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/04-khoi-xay-dung-va-tokenizer-cua-bert.md)
- [Word embeddings: last_hidden_state, pooler_output và cosine](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/05-word-embeddings-last-hidden-state-va-pooler-output.md)
- [Masked language modeling: BERT điền từ bị che](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/06-masked-language-modeling-thuc-hanh.md)
- [Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/07-xay-dung-chi-muc-tim-kiem-ngu-nghia.md)
- [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./02-bert-gpt-t5-va-thuc-hanh-hugging-face/08-on-tap-module-2.md)

### Module 3: Ba kịch bản thực tế với Transformer

BERT trả lời câu hỏi trích xuất, GPT làm theo hướng dẫn, T5 viết đánh giá sản phẩm.

- [BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài](./03-ba-kich-ban-thuc-te/01-bert-tra-loi-cau-hoi-trich-xuat.md)
- [GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn](./03-ba-kich-ban-thuc-te/02-gpt-lam-theo-huong-dan.md)
- [T5 viết đánh giá sản phẩm: huấn luyện text-to-text](./03-ba-kich-ban-thuc-te/03-t5-viet-danh-gia-san-pham.md)
- [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./03-ba-kich-ban-thuc-te/04-on-tap-module-3.md)

### Module 4: Giới thiệu mô hình ngôn ngữ lớn

LLM là gì, RLHF, định dạng đầu vào và đầu ra, mẫu hội thoại, khung chọn LLM và điều khiển sinh văn bản.

- [Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/01-llm-la-gi-loi-ich-va-thach-thuc.md)
- [RLHF: dạy mô hình giao tiếp từ phản hồi của con người](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/02-rlhf-day-llm-giao-tiep.md)
- [Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/03-dau-vao-dau-ra-va-dinh-dang-chuoi-hoi-thoai.md)
- [Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/04-mau-hoi-thoai-chat-template-cua-cac-mo-hinh.md)
- [Khung ra quyết định để chọn LLM](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/05-khung-ra-quyet-dinh-chon-llm.md)
- [Sinh văn bản với LLM: max_new_tokens, temperature và top_p](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/06-sinh-van-ban-voi-llm.md)
- [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./04-gioi-thieu-mo-hinh-ngon-ngu-lon/07-on-tap-module-4.md)

### Module 5: Chuẩn bị huấn luyện LLM

Độ dài chuỗi, số lượng token, độ chính xác số, chọn GPU và nền tảng, lần huấn luyện đầu tiên với Axolotl.

- [Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ](./05-chuan-bi-huan-luyen-llm/01-do-dai-chuoi-sequence-length.md)
- [Số lượng token thực tế và sự khác biệt giữa các tokenizer](./05-chuan-bi-huan-luyen-llm/02-so-luong-token-va-su-khac-biet-giua-tokenizer.md)
- [Độ chính xác số: float32, float16, bf16, int8 và int4](./05-chuan-bi-huan-luyen-llm/03-do-chinh-xac-so-float32-float16-bf16-int8.md)
- [Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn](./05-chuan-bi-huan-luyen-llm/04-chon-gpu-va-nen-tang-dam-may.md)
- [Lần huấn luyện LLM đầu tiên với Axolotl](./05-chuan-bi-huan-luyen-llm/05-huan-luyen-llm-dau-tien-voi-axolotl.md)
- [Ôn tập Module 5: thuật ngữ và đề kiểm tra](./05-chuan-bi-huan-luyen-llm/06-on-tap-module-5.md)

### Module 6: Huấn luyện hiệu quả với PEFT và LoRA

Giới hạn của GPU phổ thông, PEFT và LoRA, quản lý batch size và độ dài chuỗi, tích lũy gradient, checkpointing, LoRA thực hành và hợp nhất adapter.

- [Giới hạn thực tế khi huấn luyện trên GPU phổ thông](./06-huan-luyen-hieu-qua-voi-lora/01-gioi-han-thuc-te-khi-huan-luyen-tren-gpu-pho-thong.md)
- [PEFT và LoRA: tinh chỉnh hiệu quả tham số](./06-huan-luyen-hieu-qua-voi-lora/02-peft-va-lora-tinh-chinh-hieu-qua-tham-so.md)
- [Quản lý bộ nhớ dữ liệu: batch size và sequence length](./06-huan-luyen-hieu-qua-voi-lora/03-quan-ly-bo-nho-batch-size-va-sequence-length.md)
- [Tích lũy gradient và gradient checkpointing](./06-huan-luyen-hieu-qua-voi-lora/04-tich-luy-gradient-va-gradient-checkpointing.md)
- [LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB](./06-huan-luyen-hieu-qua-voi-lora/05-lora-thuc-hanh-tren-mo-hinh-8b.md)
- [Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA](./06-huan-luyen-hieu-qua-voi-lora/06-hop-nhat-adapter-va-sua-loi-huan-luyen.md)
- [Ôn tập Module 6: thuật ngữ và đề kiểm tra](./06-huan-luyen-hieu-qua-voi-lora/07-on-tap-module-6.md)

### Module 7: Kỹ thuật huấn luyện chuyên biệt

Huấn luyện 8-bit và 4-bit với QLoRA, huấn luyện theo nhiệm vụ chỉ trên đầu ra, Flash Attention 2.

- [Huấn luyện 8-bit và 4-bit với QLoRA](./07-ky-thuat-huan-luyen-chuyen-biet/01-huan-luyen-8-bit-va-4-bit-voi-qlora.md)
- [Huấn luyện theo nhiệm vụ và Flash Attention 2](./07-ky-thuat-huan-luyen-chuyen-biet/02-huan-luyen-theo-nhiem-vu-va-flash-attention-2.md)
- [Ôn tập Module 7: thuật ngữ và đề kiểm tra](./07-ky-thuat-huan-luyen-chuyen-biet/03-on-tap-module-7.md)

### Module 8: Huấn luyện quy mô lớn

Mở rộng nhiều GPU, DeepSpeed ZeRO, FSDP, huấn luyện LLaMA 70B và tổng kết khóa.

- [Mở rộng quy mô huấn luyện và DeepSpeed ZeRO](./08-huan-luyen-quy-mo-lon/01-mo-rong-quy-mo-huan-luyen-va-deepspeed-zero.md)
- [FSDP và huấn luyện LLaMA 70B trên GPU phổ thông](./08-huan-luyen-quy-mo-lon/02-fsdp-va-huan-luyen-llama-70b.md)
- [Ôn tập Module 8 và tổng kết khóa](./08-huan-luyen-quy-mo-lon/03-on-tap-module-8-va-tong-ket-khoa.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Xử lý ngôn ngữ tự nhiên (Khóa 1) trong thư mục Xử lý ngôn ngữ tự nhiên; bản ghi là ghi chú gạch đầu dòng, không kèm mã nguồn hay đề kiểm tra.
- Mã Python và tệp cấu hình YAML trong các bài là mã minh họa do người biên soạn viết theo mô tả của bản ghi; tên tham số của Axolotl và Hugging Face đổi theo phiên bản, hãy đối chiếu tài liệu của phiên bản bạn cài.
- Các con số thí nghiệm (thời gian, bộ nhớ, số bước, số tham số huấn luyện) lấy từ bản ghi và gắn với phần cứng, mô hình, phiên bản thư viện của người học gốc; kết quả của bạn sẽ khác.
- Một số chỗ bản ghi dịch hoặc ghi nhầm tên (ví dụ DialoGPT, LLaMA 3, Phi, pooler_output, số liệu so sánh) đã được hiệu chỉnh trong bài và có khối ghi chú riêng.
- Câu hỏi ôn tập do người biên soạn tự soạn từ nội dung bài; tài liệu gốc không có đề kiểm tra.
