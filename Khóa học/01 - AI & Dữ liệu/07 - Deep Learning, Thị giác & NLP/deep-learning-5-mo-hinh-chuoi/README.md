# Deep Learning 5: Mô hình chuỗi

RNN, GRU, LSTM, word embeddings, seq2seq, beam search, attention, nhận dạng tiếng nói và Transformer. Khóa gồm 4 module, 19 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Xây và phân biệt các kiểu RNN, GRU, LSTM
- Giải thích word2vec, GloVe và khử thiên lệch embedding
- Dùng seq2seq, beam search, BLEU và attention
- Giải thích self-attention, multi-head attention và kiến trúc Transformer

## Kiến thức cần có

- Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông

## Nội dung

### Module 1: Mạng nơ-ron hồi quy

Mô hình chuỗi, NER, kiến trúc RNN, mô hình ngôn ngữ, GRU và LSTM.

- [Mô hình chuỗi và nhận diện thực thể](./01-rnn/01-mo-hinh-chuoi-va-nhan-dien-thuc-the.md)
- [RNN và các kiểu kiến trúc vào ra](./01-rnn/02-rnn-va-cac-kieu-kien-truc-vao-ra.md)
- [Mô hình ngôn ngữ và sinh chuỗi](./01-rnn/03-mo-hinh-ngon-ngu-va-sinh-chuoi.md)
- [Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu](./01-rnn/04-tieu-bien-gradient-gru-lstm-rnn-hai-chieu-va-sau.md)
- [Ôn tập: Mạng nơ-ron hồi quy](./01-rnn/05-on-tap-mang-no-ron-hoi-quy.md)

### Module 2: NLP và word embeddings

Biểu diễn từ, word2vec, GloVe và ứng dụng.

- [Word embeddings](./02-word-embeddings/01-word-embeddings.md)
- [Word2vec, negative sampling và GloVe](./02-word-embeddings/02-word2vec-negative-sampling-va-glove.md)
- [Ứng dụng embeddings: cảm xúc và khử thiên lệch](./02-word-embeddings/03-ung-dung-embeddings-cam-xuc-va-khu-thien-lech.md)
- [Ôn tập: NLP và word embeddings](./02-word-embeddings/04-on-tap-nlp-va-word-embeddings.md)

### Module 3: Seq2seq, attention và tiếng nói

Dịch máy, beam search, BLEU, attention và nhận dạng tiếng nói.

- [Mô hình sequence to sequence](./03-seq2seq-va-attention/01-mo-hinh-sequence-to-sequence.md)
- [Beam search và phân tích lỗi](./03-seq2seq-va-attention/02-beam-search-va-phan-tich-loi.md)
- [BLEU và cơ chế attention](./03-seq2seq-va-attention/03-bleu-va-co-che-attention.md)
- [Nhận dạng tiếng nói và phát hiện từ khóa](./03-seq2seq-va-attention/04-nhan-dang-tieng-noi-va-phat-hien-tu-khoa.md)
- [Ôn tập: Seq2seq, attention và tiếng nói](./03-seq2seq-va-attention/05-on-tap-seq2seq-attention-va-tieng-noi.md)

### Module 4: Transformer

Self-attention, multi-head, kiến trúc Transformer và thực hành.

- [Transformer và self-attention](./04-transformer/01-transformer-va-self-attention.md)
- [Multi-head attention và kiến trúc Transformer](./04-transformer/02-multi-head-attention-va-kien-truc-transformer.md)
- [Thực hành Hugging Face: nhận diện thực thể và hỏi đáp](./04-transformer/03-thuc-hanh-hugging-face-nhan-dien-thuc-the-va-hoi-dap.md)
- [Tổng kết chuỗi Deep Learning và lộ trình tiếp theo](./04-transformer/04-tong-ket-chuoi-deep-learning-va-lo-trinh-tiep-theo.md)
- [Ôn tập: Transformer](./04-transformer/05-on-tap-transformer.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuỗi Deep Learning Specialization; hình và công thức dạng ảnh trong bản ghi được viết lại.
- Hai bài cuối (Hugging Face và tổng kết) được viết thêm theo phần thực hành của khóa.
- Mã Python là mã minh họa; bài tập lập trình gốc của khóa không được sao chép.
