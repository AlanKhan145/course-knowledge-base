---
id: "ibm-keras--12"
title: "Mạng nông và mạng sâu"
description: "Sau bài này, bạn có thể phân biệt mạng nơ-ron nông và sâu, giải thích cách đặc trưng được học theo tầng, và nêu ba điều kiện thúc đẩy học sâu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "neural-networks", "deep-networks"]
objectives:
  - "Giải thích khác nhau giữa mạng nơ-ron nông và mạng nơ-ron sâu."
  - "Mô tả cách mạng sâu học đặc trưng theo tầng từ dữ liệu."
  - "Liệt kê và giải thích vai trò của dữ liệu, năng lực tính toán và thuật toán trong sự phát triển của học sâu."
  - "Vận dụng các khái niệm để chọn độ sâu hợp lý cho một bài toán đơn giản."
prerequisites:
  - "Ôn tập: Mô hình hóa với Keras"
assessment: true
---

# Mạng nông và mạng sâu

> [!SUMMARY] Tóm tắt nhanh
> Mạng sâu xếp nhiều tầng biến đổi để xây dựng đặc trưng từ đơn giản đến phức tạp, còn mạng nông có ít tầng ẩn hơn. Học sâu phát triển mạnh nhờ dữ liệu, năng lực tính toán và thuật toán cùng tiến bộ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Mạng nơ-ron có thể gồm một tầng ẩn hoặc nhiều tầng ẩn; số tầng ảnh hưởng đến cách mô hình biểu diễn dữ liệu. Mạng nông thường phù hợp để học những quan hệ tương đối đơn giản, còn mạng sâu có thể ghép nhiều phép biến đổi để nắm bắt cấu trúc phức tạp. Tuy nhiên, sâu hơn không tự động có nghĩa là tốt hơn: mô hình cần dữ liệu phù hợp, tài nguyên tính toán và cách huấn luyện hiệu quả. Bài này nối tiếp việc xây dựng mô hình với Keras, đồng thời chuẩn bị nền tảng khái niệm cho CNN, RNN, Transformer và các kiến trúc khác.

## 2. Mục tiêu học tập

- [ ] Giải thích khác nhau giữa mạng nơ-ron nông và mạng nơ-ron sâu.
- [ ] Mô tả cách mạng sâu học đặc trưng theo tầng từ dữ liệu.
- [ ] Liệt kê và giải thích vai trò của dữ liệu, năng lực tính toán và thuật toán trong sự phát triển của học sâu.
- [ ] Vận dụng các khái niệm để chọn độ sâu hợp lý cho một bài toán đơn giản.

## 3. Kiến thức cần chuẩn bị

Trong [Ôn tập: Mô hình hóa với Keras](../03-keras/04-on-tap-mo-hinh-hoa-voi-keras.md), bạn đã gặp đầu vào, tầng, đầu ra, hàm mất mát và quá trình huấn luyện. Hãy nhớ rằng một tầng biến đổi đầu vào bằng trọng số, độ lệch và hàm kích hoạt; quá trình học điều chỉnh trọng số để giảm sai số dự đoán. **Tầng ẩn** (hidden layer) là tầng nằm giữa đầu vào và đầu ra, nơi mô hình tạo ra các biểu diễn trung gian.

## 4. Thử đoán trước

1. Nếu thêm nhiều tầng ẩn vào mô hình, điều gì có thể cải thiện và điều gì có thể trở nên khó hơn?
2. Vì sao mô hình nhận diện vật thể có thể cần biểu diễn từ đường nét đến bộ phận rồi đến toàn vật?
3. Ngoài thuật toán, điều gì giúp việc huấn luyện mô hình nhiều tầng trở nên khả thi?

## 5. Kiến thức cốt lõi

### 5.1. Mạng nông và mạng sâu

**Mạng nơ-ron nông** (shallow neural network) là mạng có ít tầng ẩn, thường là một tầng ẩn. **Mạng nơ-ron sâu** (deep neural network) có nhiều tầng ẩn nối tiếp nhau. Từ “sâu” nói về số tầng biến đổi giữa đầu vào và đầu ra, không phải kích thước dữ liệu hay số lượng nơ-ron trong một tầng.

Một mạng không có tầng ẩn vẫn có thể ánh xạ đầu vào tới đầu ra, nhưng khả năng biểu diễn quan hệ phi tuyến bị hạn chế nếu chỉ dùng phép biến đổi tuyến tính. Thêm tầng ẩn với hàm kích hoạt phi tuyến cho phép mô hình kết hợp các phép biến đổi. Số tầng và số nơ-ron là hai lựa chọn thiết kế khác nhau: mạng có nhiều nơ-ron trong một tầng vẫn có thể là mạng nông.

| Khía cạnh | Mạng nông | Mạng sâu |
|---|---|---|
| Cấu trúc | Ít tầng ẩn | Nhiều tầng ẩn nối tiếp |
| Biểu diễn | Có thể học quan hệ đơn giản hoặc vừa phải | Có thể tổ chức biểu diễn theo nhiều mức |
| Nhu cầu huấn luyện | Thường ít tham số hơn nếu các tầng còn lại tương tự | Có thể cần nhiều dữ liệu, tính toán và điều chỉnh hơn |
| Lưu ý | Có thể thiếu năng lực với cấu trúc phức tạp | Không mặc nhiên chính xác hơn; dễ quá khớp hoặc khó tối ưu |

### 5.2. Đặc trưng được học theo tầng

**Đặc trưng** (feature) là tín hiệu hoặc thuộc tính hữu ích cho dự đoán, chẳng hạn cạnh trong ảnh, nhịp lặp trong chuỗi hoặc sự kết hợp của một số thuộc tính. Trong học sâu, người thiết kế thường không phải viết thủ công toàn bộ danh sách đặc trưng. Mô hình điều chỉnh trọng số để tìm các biểu diễn trung gian có ích cho mục tiêu huấn luyện.

Có thể hình dung luồng xử lý như sau:

```mermaid
flowchart LR
A["Đầu vào thô"] --> B["Tầng đầu: mẫu đơn giản"]
B --> C["Tầng giữa: tổ hợp mẫu"]
C --> D["Tầng sâu: khái niệm phức tạp"]
D --> E["Dự đoán"]
```

Ví dụ với ảnh, các tầng đầu có thể phản hồi với thay đổi sáng tối hoặc cạnh. Những tầng tiếp theo có thể kết hợp cạnh thành góc, đường cong hay kết cấu. Tầng sâu hơn có thể kết hợp các mẫu đó thành bộ phận, rồi hỗ trợ phân biệt vật thể. Đây là cách diễn giải trực giác; biểu diễn thực tế phụ thuộc dữ liệu, kiến trúc và mục tiêu, không có bảo đảm mỗi tầng khớp với một khái niệm dễ gọi tên.

Cách học theo tầng có ích vì một khái niệm phức tạp thường được tạo từ các cấu trúc nhỏ hơn. Thay vì phải học trực tiếp phép ánh xạ từ từng điểm ảnh đến nhãn, mô hình có thể dần tạo biểu diễn trung gian. Mỗi tầng nhận đầu ra tầng trước, nên tầng sau có thể khai thác những mẫu đã được tổ hợp.

### 5.3. Ba yếu tố thúc đẩy học sâu

Học sâu phát triển mạnh khi ba yếu tố hỗ trợ lẫn nhau:

1. **Dữ liệu** (data): nhiều ví dụ và ví dụ đủ đa dạng giúp mô hình học các mẫu có thể khái quát sang trường hợp mới. Dữ liệu cần phù hợp mục tiêu và được gán nhãn hoặc tổ chức đúng cách khi bài toán yêu cầu. Dữ liệu nhiều nhưng sai lệch, nhiễu hoặc không đại diện vẫn có thể làm mô hình học kém.
2. **Năng lực tính toán** (computational power): huấn luyện mạng nhiều tầng thường đòi hỏi lặp lại phép tính trên nhiều tham số và ví dụ. Bộ xử lý, bộ nhớ và phần cứng chuyên dụng có thể giúp thực hiện các phép toán này ở quy mô thực tế. Tính toán mạnh không thể thay thế dữ liệu tốt hay thiết kế hợp lý.
3. **Thuật toán** (algorithms): cách khởi tạo, lan truyền ngược, tối ưu hóa, kích hoạt và điều chuẩn giúp mạng học hiệu quả hơn hoặc ổn định hơn. Những cải tiến về thuật toán cho phép huấn luyện các mô hình sâu có nhiều tham số mà trước đó khó tối ưu.

Ba yếu tố không hoạt động riêng lẻ. Dữ liệu lớn nhưng không đủ tính toán có thể khó khai thác; phần cứng tốt nhưng dữ liệu không phù hợp vẫn dẫn đến dự đoán kém; thuật toán tốt cũng phải được áp dụng trong một quy trình huấn luyện đúng.

## 6. Giải thích chi tiết

Khi một tầng tạo ra biểu diễn mới, tầng kế tiếp không nhất thiết phải nhìn lại dữ liệu ban đầu theo cùng cách. Nó nhận một tổ hợp tín hiệu đã qua xử lý. Chẳng hạn, nếu một tầng phản hồi với những đoạn cạnh, tầng sau có thể học rằng một số đoạn cạnh cùng hướng tạo thành đường viền của bộ phận. Qua nhiều tầng, mô hình có cơ hội biểu diễn các quan hệ trừu tượng hơn.

Mạng nông vẫn có vai trò. Nếu bài toán có ít đặc trưng, dữ liệu hạn chế hoặc quan hệ đầu vào đầu ra khá đơn giản, mô hình gọn có thể dễ huấn luyện và dễ kiểm tra hơn. Mạng sâu có thể hữu ích khi cấu trúc dữ liệu nhiều mức, nhưng mỗi tầng thêm vào cũng làm tăng độ phức tạp của mô hình và quy trình tối ưu. Một mô hình quá lớn so với dữ liệu có thể ghi nhớ ví dụ huấn luyện thay vì khái quát.

> [!TIP] Mẹo
> Khi đọc sơ đồ mạng, hãy đếm tầng ẩn thay vì đếm nơ-ron. Sau đó hỏi mỗi tầng đang biến đổi biểu diễn nào thành biểu diễn nào.

Tính sâu còn khiến việc truyền tín hiệu huấn luyện qua nhiều tầng trở nên quan trọng. Trọng số được cập nhật dựa trên sai số ở đầu ra và tín hiệu gradient truyền ngược qua mạng. Nếu việc tối ưu không ổn định, thêm tầng có thể khiến học chậm hoặc khó hội tụ. Các kỹ thuật và thuật toán hiện đại giúp xử lý những thách thức này, nhưng không loại bỏ nhu cầu theo dõi quá trình học.

> [!WARNING] Cảnh báo
> “Sâu hơn” không đồng nghĩa với “tốt hơn”. Hãy so sánh hiệu năng trên dữ liệu chưa dùng để huấn luyện và xem xét độ phức tạp, thay vì chỉ tăng tầng.

Đối với dữ liệu, số lượng ví dụ quan trọng nhưng chất lượng và độ bao phủ cũng quan trọng. Nếu hệ thống phân loại ảnh chỉ thấy ảnh chụp trong điều kiện sáng rõ, nó có thể kém khi ảnh tối hoặc góc chụp khác. Đối với tính toán, tăng năng lực phần cứng có thể rút ngắn hoặc mở rộng quy mô huấn luyện, nhưng không xác nhận rằng mô hình hiểu đúng bài toán. Đối với thuật toán, cập nhật trọng số hiệu quả hơn giúp tận dụng dữ liệu và tài nguyên, song vẫn cần hàm mất mát, nhãn và cách đánh giá phù hợp.

> [!NOTE] Ghi nhớ
> Học sâu là kết quả của sự kết hợp giữa biểu diễn nhiều tầng và điều kiện huấn luyện phù hợp. Không yếu tố đơn lẻ nào bảo đảm mô hình tốt.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn phân loại ảnh thành “xe đạp” và “không phải xe đạp”. Họ cân nhắc mạng nông hay mạng sâu.

1. **Xem cấu trúc bài toán.** Xe đạp có thể xuất hiện ở nhiều góc và nền khác nhau. Nhãn không phụ thuộc một điểm ảnh đơn lẻ mà vào tổ hợp hình dạng như bánh xe, khung và cách các bộ phận sắp xếp.
2. **Xem vai trò của các tầng.** Một tầng đầu có thể học phản hồi với cạnh và đường cong. Tầng sau có thể tổ hợp chúng thành hình tròn hoặc đoạn khung. Các tầng sâu hơn có thể kết hợp những bộ phận thành biểu diễn phù hợp để dự đoán nhãn.
3. **Cân nhắc dữ liệu.** Cần ví dụ đa dạng về góc chụp, kích thước và nền để giảm nguy cơ mô hình chỉ học dấu hiệu tình cờ, như nền đường thay vì xe đạp.
4. **Cân nhắc tính toán và thuật toán.** Mạng nhiều tầng có thể đòi hỏi nhiều phép tính hơn. Quy trình tối ưu và lựa chọn cấu hình phải giúp trọng số học từ sai số, đồng thời cần theo dõi dấu hiệu quá khớp.
5. **Chọn cách thử.** Có thể bắt đầu bằng mô hình đơn giản làm mốc, rồi thử kiến trúc sâu hơn nếu mô hình ban đầu không nắm được các mẫu cần thiết. Quyết định dựa trên kết quả đánh giá và giới hạn dữ liệu, không dựa riêng vào độ sâu.

Lập luận này không khẳng định mạng sâu luôn thắng. Nó chỉ cho thấy vì sao biểu diễn theo tầng có thể phù hợp khi đặc trưng cần nhận diện được tạo từ nhiều mẫu nhỏ.

## 8. Thực hành

**Đề bài:** Một bộ phân loại nhận diện chữ viết tay cần xử lý nét chữ khác nhau giữa người viết. Hãy ghi ngắn gọn (1) một lý do mạng sâu có thể hữu ích, (2) một rủi ro khi dùng mạng sâu, và (3) cách cả ba yếu tố dữ liệu, tính toán, thuật toán góp phần vào việc huấn luyện.

- [ ] Nêu một đặc trưng đơn giản mà tầng đầu có thể biểu diễn.
- [ ] Nêu một tổ hợp phức tạp hơn mà tầng sau có thể biểu diễn.
- [ ] Phân biệt vai trò của dữ liệu, tính toán và thuật toán.
- [ ] Giải thích vì sao cần đánh giá trên ví dụ chưa dùng để huấn luyện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một tầng đầu có thể phản hồi với nét ngang, nét dọc hoặc đường cong; tầng sau có thể kết hợp chúng thành phần của chữ. Mạng sâu có thể học nhiều mức biến thể, nhưng nếu dữ liệu quá ít hoặc không đa dạng, nó có thể quá khớp. Dữ liệu cung cấp ví dụ về nét chữ, tính toán thực hiện phép học trên các ví dụ và tầng, còn thuật toán giúp điều chỉnh trọng số từ sai số. Đánh giá trên ví dụ chưa dùng để huấn luyện cho biết mô hình có khái quát hay chỉ ghi nhớ dữ liệu học.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ sâu với độ rộng** — độ sâu là số tầng ẩn; độ rộng thường nói đến số nơ-ron trong một tầng.
- **Nhầm học đặc trưng với gán nhãn thủ công** — mạng có thể tự học biểu diễn hữu ích từ mục tiêu huấn luyện, nhưng con người vẫn phải chuẩn bị dữ liệu và mục tiêu phù hợp.
- **Nhầm nhiều tầng với chính xác hơn** — tầng bổ sung tăng khả năng biểu diễn nhưng cũng tăng nhu cầu dữ liệu, tính toán và tối ưu.
- **Nhầm tính toán với trí thông minh của mô hình** — phần cứng giúp thực hiện phép tính; nó không tự sửa dữ liệu sai hay bài toán đặt chưa đúng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết 4 câu vào ghi chú cá nhân:

1. Mạng nông và mạng sâu khác nhau ở điểm cấu trúc nào?
2. Vì sao biểu diễn theo tầng có thể giúp nhận diện mẫu phức tạp?
3. Ba yếu tố dữ liệu, tính toán và thuật toán hỗ trợ nhau ra sao?
4. Một tình huống nào khiến bạn bắt đầu bằng mạng nông thay vì mạng sâu?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào phân biệt trực tiếp mạng nơ-ron sâu với mạng nơ-ron nông?

A. Mạng sâu có nhiều tầng ẩn nối tiếp hơn.  
B. Mạng sâu luôn dùng nhiều loại dữ liệu hơn.  
C. Mạng sâu chỉ xử lý ảnh thay vì văn bản.  
D. Mạng sâu không cần hàm kích hoạt.  

**Đáp án:** A. **Giải thích:** Độ sâu nói về số tầng ẩn. Lượng dữ liệu không định nghĩa độ sâu, kiến trúc sâu không giới hạn ở ảnh, và hàm kích hoạt vẫn có thể được dùng.

### Câu 2

Trong một mạng sâu xử lý ảnh, cách mô tả nào hợp lý nhất về biểu diễn theo tầng?

A. Mỗi tầng luôn được lập trình để nhận đúng một vật thể.  
B. Tầng sau có thể kết hợp mẫu đơn giản từ các tầng trước.  
C. Tầng đầu tạo ra nhãn cuối rồi các tầng sau bỏ qua nó.  
D. Mọi tầng đều phải học cùng một biểu diễn đầu vào.  

**Đáp án:** B. **Giải thích:** Tầng sau nhận đầu ra tầng trước và có thể tổ hợp tín hiệu đơn giản thành biểu diễn phức tạp hơn. Các tầng không nhất thiết được lập trình thủ công cho một vật thể hay tạo cùng một biểu diễn.

### Câu 3

Yếu tố nào giúp thực hiện nhiều phép tính cần thiết khi huấn luyện mạng lớn?

A. Chỉ riêng nhãn chính xác.  
B. Việc bỏ toàn bộ tầng ẩn.  
C. Năng lực tính toán phù hợp.  
D. Tăng số loại dự đoán đầu ra.  

**Đáp án:** C. **Giải thích:** Năng lực tính toán giúp xử lý phép toán trên tham số và dữ liệu. Nhãn và thiết kế đầu ra có vai trò khác; bỏ tầng ẩn không phải cách cung cấp tính toán.

### Câu 4

Chọn các nhận định đúng về ba yếu tố thúc đẩy học sâu (chọn nhiều).

A. Dữ liệu đa dạng có thể giúp mô hình gặp nhiều trường hợp liên quan.  
B. Phần cứng mạnh tự bảo đảm mô hình khái quát tốt.  
C. Thuật toán hỗ trợ việc tối ưu trọng số và huấn luyện mạng.  
D. Chỉ cần dữ liệu nhiều, không cần quy trình học phù hợp.  

**Đáp án:** A, C. **Giải thích:** Dữ liệu phù hợp cung cấp ví dụ, thuật toán giúp học từ sai số. Phần cứng không bảo đảm khái quát, và dữ liệu nhiều không thay thế quy trình huấn luyện đúng.

### Câu 5

Đúng hay sai: Một mạng có nhiều nơ-ron trong một tầng nhưng chỉ một tầng ẩn vẫn được gọi là mạng sâu vì nó có nhiều nơ-ron.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ sâu dựa trên số tầng ẩn, còn số nơ-ron trong tầng liên quan đến độ rộng.

### Câu 6

Giả sử một mô hình nhiều tầng học tốt trên dữ liệu huấn luyện nhưng kém trên ví dụ mới. Nhận định nào phù hợp nhất?

A. Kết quả này chứng minh cần thêm tầng.  
B. Tính toán mạnh chắc chắn sẽ khắc phục.  
C. Mạng sâu không thể xử lý bài toán đó.  
D. Mô hình có thể quá khớp hoặc dữ liệu chưa đại diện.  

**Đáp án:** D. **Giải thích:** Chênh lệch giữa dữ liệu huấn luyện và ví dụ mới có thể báo hiệu quá khớp hoặc dữ liệu huấn luyện chưa bao phủ tình huống thực tế. Thêm tầng hay phần cứng không tự giải quyết vấn đề.

### Câu 7

Vì sao biểu diễn theo tầng có thể hữu ích khi nhận diện một đối tượng phức tạp?

**Đáp án:** Mỗi tầng có thể biến đổi và kết hợp các mẫu đã học từ tầng trước, từ tín hiệu đơn giản đến cấu trúc trừu tượng hơn. Nhờ vậy mô hình có thể biểu diễn các tổ hợp cần thiết cho dự đoán.

## 12. Tóm tắt kiến thức

- Mạng sâu có nhiều tầng ẩn nối tiếp; mạng nông có ít tầng ẩn hơn.
- Các tầng có thể học biểu diễn theo mức, từ mẫu đơn giản đến tổ hợp phức tạp.
- Dữ liệu phù hợp giúp mô hình gặp ví dụ cần thiết để khái quát.
- Năng lực tính toán hỗ trợ phép học quy mô lớn; thuật toán giúp tối ưu mô hình.
- Độ sâu lớn hơn không tự động làm mô hình tốt hơn và cần được đánh giá trên dữ liệu mới.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Deep Learning
- Neural Networks and Deep Learning

## 14. Bài học tiếp theo

Tiếp tục với [Mạng tích chập (CNN) với Keras](./02-mang-tich-chap-cnn-voi-keras.md) để xem cách một kiến trúc nhiều tầng khai thác cấu trúc không gian của ảnh.
