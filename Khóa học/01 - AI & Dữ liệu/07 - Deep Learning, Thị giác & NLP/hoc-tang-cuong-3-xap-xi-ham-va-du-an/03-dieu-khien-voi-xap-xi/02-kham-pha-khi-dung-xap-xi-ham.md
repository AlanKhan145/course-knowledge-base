---
id: "rl3--10"
title: "Khám phá khi dùng xấp xỉ hàm"
description: "Giải thích cách cân bằng khám phá và khai thác khi ước lượng giá trị hành động bằng hàm, đồng thời nhận diện giới hạn của giá trị khởi tạo lạc quan và epsilon-greedy."
order: 2
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "exploration", "epsilon-greedy"]
objectives:
  - "Giải thích vai trò của khám phá và khai thác trong điều khiển."
  - "So sánh giá trị khởi tạo lạc quan với epsilon-greedy khi dùng xấp xỉ hàm."
  - "Phân tích cách chia sẻ đặc trưng làm thay đổi giá trị của trạng thái chưa ghé thăm."
  - "Vận dụng ước lượng hành động để chọn một cơ chế khám phá phù hợp."
prerequisites:
  - "Điều khiển với xấp xỉ hàm và episodic Sarsa"
assessment: true
---

# Khám phá khi dùng xấp xỉ hàm

> [!SUMMARY] Tóm tắt nhanh
> Khi ước lượng giá trị hành động bằng hàm, tác nhân phải vừa thu thập thông tin vừa tận dụng điều đã học. Bài này phân tích hai cách thường dùng và vì sao giá trị khởi tạo lạc quan có thể mất tác dụng khi các trạng thái chia sẻ tham số.

## 1. Tổng quan

Trong điều khiển, tác nhân chỉ biết hành động nào tốt sau khi tương tác với môi trường. Nếu luôn chọn hành động đang được ước lượng cao nhất, tác nhân có thể bỏ lỡ lựa chọn tốt hơn; nếu chọn ngẫu nhiên quá thường xuyên, nó lãng phí cơ hội dùng kiến thức hiện có. Xấp xỉ hàm giúp tổng quát hóa giữa các trạng thái, nhưng cũng khiến cập nhật ở một nơi ảnh hưởng đến nơi khác. Bài này tiếp nối [Điều khiển với xấp xỉ hàm và episodic Sarsa](./01-dieu-khien-voi-xap-xi-ham-va-episodic-sarsa.md), tập trung vào khám phá và khai thác.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của khám phá và khai thác trong điều khiển.
- [ ] So sánh giá trị khởi tạo lạc quan với epsilon-greedy khi dùng xấp xỉ hàm.
- [ ] Phân tích cách chia sẻ đặc trưng làm thay đổi giá trị của trạng thái chưa ghé thăm.
- [ ] Vận dụng ước lượng hành động để chọn một cơ chế khám phá phù hợp.

## 3. Kiến thức cần chuẩn bị

Nên nhớ cách episodic Sarsa cập nhật ước lượng $\hat q(s,a)$ sau khi quan sát phần thưởng và hành động kế tiếp. Với xấp xỉ tuyến tính, giá trị có thể được viết $\hat q(s,a;w)=w^\top x(s,a)$, trong đó $x(s,a)$ là vector đặc trưng và $w$ là trọng số. Một cập nhật có thể làm thay đổi dự đoán ở nhiều cặp trạng thái-hành động cùng chia sẻ đặc trưng.

## 4. Thử đoán trước

1. Nếu một hành động chưa từng được thử nhưng có ước lượng ban đầu cao, điều gì có thể khiến tác nhân thử nó?
2. Một lần cập nhật ở trạng thái này có thể tác động thế nào tới trạng thái chưa ghé thăm?
3. Epsilon-greedy chọn hành động ngẫu nhiên có dựa vào việc hành động đó hứa hẹn tốt hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Khám phá và khai thác

**Exploration** (khám phá) là thử hành động để thu thập thêm thông tin về môi trường. **Exploitation** (khai thác) là dùng hành động hiện được biết là tốt nhất để tối ưu phần thưởng. Hai mục tiêu cạnh tranh nhau ở từng bước: thử lựa chọn chưa rõ có thể làm giảm phần thưởng ngắn hạn, nhưng cung cấp dữ liệu giúp quyết định tốt hơn về sau.

### 5.2. Giá trị khởi tạo lạc quan

**Optimistic initial values** (giá trị khởi tạo lạc quan) đặt ước lượng ban đầu của trạng thái hoặc hành động cao hơn giá trị thực tế mà ta kỳ vọng. Tác nhân vì thế xem các lựa chọn chưa thử là có tiềm năng. Sau khi nhận phần thưởng và cập nhật, ước lượng dần trở nên thực tế; ảnh hưởng của khởi tạo ban đầu giảm.

Trong dạng bảng, mỗi cặp $(s,a)$ có thể được đặt giá trị riêng, chẳng hạn cao hơn phần thưởng lớn nhất có thể nhận. Khi cặp đó được thử, giá trị của chính nó được cập nhật. Tính độc lập này làm cách triển khai tương đối dễ hiểu.

### 5.3. Khi khởi tạo lạc quan gặp xấp xỉ hàm

Với xấp xỉ hàm, ta không gán độc lập một con số cho từng cặp. Ta khởi tạo tham số $w$ sao cho đầu ra ban đầu có xu hướng lạc quan. Với đặc trưng nhị phân, có thể đặt mỗi trọng số ở mức bằng phần thưởng lớn nhất có thể, nhưng kết quả đầu ra còn phụ thuộc vào số đặc trưng đang hoạt động và kiến trúc mô hình.

| Khía cạnh | Dạng bảng | Xấp xỉ hàm |
|---|---|---|
| Giá trị ban đầu | Đặt riêng cho từng cặp | Tạo thông qua tham số dùng chung |
| Ảnh hưởng cập nhật | Thường tập trung vào cặp được cập nhật | Có thể lan sang trạng thái khác qua đặc trưng |
| Điểm cần kiểm tra | Giá trị đặt có đủ lạc quan không | Đầu ra thực tế có lạc quan và còn lạc quan ở vùng chưa thăm không |

### 5.4. Epsilon-greedy

**Epsilon-greedy** (tham lam epsilon) chỉ cần các ước lượng giá trị hành động. Với xác suất $1-\epsilon$, tác nhân chọn một hành động có giá trị ước lượng cao nhất; với xác suất $\epsilon$, nó chọn ngẫu nhiên trong tập hành động. Cách này dùng được cả khi hàm xấp xỉ phi tuyến, vì không đòi hỏi mô hình phải cung cấp một độ bất định riêng cho mỗi dự đoán.

### 5.5. Hai cơ chế theo dòng dữ liệu

```mermaid
flowchart TD
A["Ước lượng giá trị hành động"] --> B["Chọn hành động"]
B --> C["Quan sát phần thưởng và trạng thái mới"]
C --> D["Cập nhật hàm xấp xỉ"]
D --> A
B --> E["Epsilon-greedy: đôi lúc chọn ngẫu nhiên"]
B --> F["Khởi tạo lạc quan: ưu tiên giá trị chưa bị hạ"]
```

## 6. Giải thích chi tiết

### Chia sẻ đặc trưng có thể xóa sự lạc quan

Xét hàm tuyến tính $\hat q(s,a;w)=w^\top x(s,a)$. Nếu trạng thái chưa gặp có đặc trưng chung với trạng thái vừa cập nhật, thay đổi trọng số sẽ làm đổi dự đoán ở cả hai nơi. Đây là ích lợi của tổng quát hóa khi dữ liệu liên quan; đồng thời nó làm suy yếu giả định rằng mỗi trạng thái chưa thử vẫn giữ nguyên giá trị khởi tạo.

Giả sử đặc trưng duy nhất luôn bằng $1$. Khi đó $\hat q(s,a;w)=w$ cho mọi trạng thái và hành động đang dùng cùng hàm. Một lần cập nhật làm giảm $w$ sẽ hạ ước lượng trên toàn bộ trạng thái, kể cả những trạng thái tác nhân chưa ghé thăm. Do đó, chúng không còn được giữ ở mức lạc quan để kích thích khám phá. Vấn đề này xuất phát từ biểu diễn dùng chung, không phải từ việc tác nhân đã trực tiếp quan sát mọi trạng thái.

> [!WARNING] Lan truyền cập nhật
> Giá trị cao ban đầu không bảo đảm các vùng chưa thăm tiếp tục cao. Hãy kiểm tra cách đặc trưng, chuẩn hóa đầu ra và hàm kích hoạt biến trọng số thành giá trị dự đoán.

### Epsilon-greedy đơn giản nhưng không có định hướng

Epsilon-greedy khám phá bằng ngẫu nhiên. Nó có thể thử hành động tốt hơn gần trạng thái hiện tại, nhưng cũng có thể thử một hành động kém. Cơ chế này không đánh giá hành động nào còn nhiều điều chưa biết, nên không phải là khám phá có định hướng.

Các phương pháp dựa trên tính lạc quan tìm cách ưu tiên những lựa chọn có ước lượng cao vì chưa được kiểm chứng. Khi giá trị lạc quan được duy trì đúng, cách này có thể hướng hành vi đến vùng chưa khám phá có tiềm năng. Tuy nhiên, trong xấp xỉ hàm, việc thiết kế đầu ra lạc quan ổn định khó hơn dạng bảng do tham số và đặc trưng tương tác phức tạp; mạng dùng tanh còn giới hạn hoặc biến đổi đầu ra theo cấu trúc phi tuyến.

> [!TIP] Chẩn đoán nhanh
> Theo dõi giá trị dự đoán ở một trạng thái chưa dùng trong cập nhật. Nếu nó thay đổi sau dữ liệu ở trạng thái khác, các đặc trưng đang chia sẻ ảnh hưởng. Điều đó có thể hữu ích cho học, nhưng cần tính đến khi dựa vào khởi tạo lạc quan.

## 7. Ví dụ minh họa

Giả sử một robot giao hàng có hai hành động tại mỗi vị trí: đi trái hoặc đi phải. Mô hình ban đầu dự đoán cả hai hành động có giá trị cao như nhau. Robot dùng epsilon-greedy.

1. Nó so sánh hai giá trị ước lượng. Nếu khác nhau, ở phần lớn lượt nó chọn hành động có giá trị cao hơn; trong phần còn lại, nó chọn ngẫu nhiên.
2. Robot thực hiện hành động và nhận phần thưởng cùng vị trí tiếp theo. Dữ liệu này được dùng trong cập nhật kiểu Sarsa.
3. Nếu đặc trưng của vị trí mới giống một phần với vị trí khác, cập nhật trọng số có thể thay đổi ước lượng ở cả hai vị trí.
4. Vì thế, ngay cả khi ban đầu các giá trị được đặt cao để khuyến khích thử, lần cập nhật có thể làm giảm dự đoán tại vị trí robot chưa tới.

Lý do dùng epsilon-greedy ở đây là nó chỉ cần so sánh giá trị hành động và vẫn tạo cơ hội thử lựa chọn khác. Giới hạn là lần thử ngẫu nhiên không được hướng bởi mức độ thiếu hiểu biết của mô hình.

## 8. Thực hành

Một tác nhân có hàm tuyến tính với một đặc trưng luôn bằng $1$. Trọng số ban đầu được đặt cao để tạo giá trị lạc quan. Sau khi tác nhân thử một hành động và cập nhật trọng số xuống, hãy trả lời: điều gì xảy ra với dự đoán ở trạng thái chưa ghé thăm, và vì sao? Sau đó nêu một điểm mạnh cùng một giới hạn của epsilon-greedy trong tình huống này.

- [ ] Viết biểu thức giá trị dự đoán khi đặc trưng bằng $1$.
- [ ] Mô tả tác động của cập nhật trọng số lên trạng thái chưa thăm.
- [ ] Phân biệt cơ chế ngẫu nhiên của epsilon-greedy với khám phá có định hướng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vì $x(s,a)=1$, dự đoán là $\hat q(s,a;w)=w$. Khi cập nhật làm giảm $w$, giá trị dự đoán ở mọi cặp dùng đặc trưng này cũng giảm, kể cả trạng thái chưa ghé thăm; do đó tính lạc quan không còn được bảo toàn. Epsilon-greedy dễ áp dụng vì chỉ cần giá trị hành động, nhưng phần khám phá chọn ngẫu nhiên nên không ưu tiên có hệ thống những hành động hứa hẹn hoặc còn ít thông tin.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khám phá với khai thác** — khám phá thu thập thông tin bằng thử lựa chọn; khai thác dùng lựa chọn đang được đánh giá tốt nhất.
- **Nhầm giá trị khởi tạo cao với bảo đảm khám phá** — tổng quát hóa qua trọng số có thể hạ dự đoán ở cả trạng thái chưa thăm.
- **Nhầm ngẫu nhiên với có định hướng** — epsilon-greedy có thể thử lựa chọn khác, nhưng không chọn chúng vì mô hình đánh giá chúng còn nhiều tiềm năng.
- **Nhầm mọi đầu ra cao với khởi tạo đúng mức** — đặc trưng, số đặc trưng hoạt động và hàm kích hoạt quyết định đầu ra thực tế.

## 10. Giải thích bằng lời của bạn

1. Vì sao một tác nhân cần cân bằng khám phá và khai thác?
2. Hãy mô tả giá trị khởi tạo lạc quan bằng một ví dụ hành động chưa được thử.
3. Vì sao cập nhật ở một trạng thái có thể làm mất tính lạc quan ở trạng thái khác?
4. Epsilon-greedy giúp khám phá ra sao, và thiếu định hướng ở điểm nào?

## 11. Câu hỏi ôn tập

### Câu 1

Khám phá trong điều khiển có mục đích chính nào?

A. Thu thập thêm thông tin bằng cách thử hành động  
B. Chỉ chọn hành động có giá trị ước lượng cao nhất  
C. Loại bỏ hoàn toàn sai số trong dự đoán  
D. Giữ nguyên trọng số sau mọi tương tác  

**Đáp án:** A. **Giải thích:** Khám phá tạo dữ liệu về môi trường; B mô tả khai thác, còn C và D không phải mục tiêu của khám phá.

### Câu 2

Giá trị khởi tạo lạc quan thường làm gì với ước lượng ban đầu?

A. Đặt tất cả giá trị bằng phần thưởng trung bình đã quan sát  
B. Đặt giá trị cao hơn mức thực tế được kỳ vọng  
C. Đặt giá trị thấp để buộc tác nhân chọn ngẫu nhiên  
D. Xóa các hành động chưa từng được chọn khỏi tập hành động  

**Đáp án:** B. **Giải thích:** Giá trị ban đầu cao tạo kỳ vọng rằng lựa chọn chưa thử có thể tốt; các phương án khác không mô tả tính lạc quan.

### Câu 3

Trong xấp xỉ tuyến tính, đặc trưng duy nhất luôn bằng $1$ và một lần cập nhật làm giảm trọng số $w$. Điều gì xảy ra với ước lượng ở trạng thái chưa ghé thăm dùng cùng đặc trưng?

A. Chắc chắn tăng vì trạng thái còn mới  
B. Không đổi vì chưa có dữ liệu tại đó  
C. Giảm cùng với trọng số dùng chung  
D. Tự chuyển thành giá trị chính xác của môi trường  

**Đáp án:** C. **Giải thích:** Với $\hat q=w\cdot1$, mọi đầu ra dùng trọng số này giảm khi $w$ giảm; trạng thái chưa thăm không được bảo vệ khỏi cập nhật chia sẻ.

### Câu 4

Epsilon-greedy trong xấp xỉ hàm cần điều kiện nào để chọn hành động?

A. Cần biết chính xác phân phối chuyển trạng thái của môi trường  
B. Cần một tham số bất định riêng cho từng trạng thái  
C. Cần một bảng giá trị độc lập cho mọi trạng thái  
D. Cần các ước lượng giá trị hành động để chọn tham lam hoặc ngẫu nhiên  

**Đáp án:** D. **Giải thích:** Cơ chế này so sánh các giá trị hành động và đôi lúc chọn ngẫu nhiên; nó không đòi hỏi ba điều kiện còn lại.

### Câu 5

Phát biểu sau đúng hay sai: epsilon-greedy luôn chọn hành động ngẫu nhiên có ước lượng cao nhất trong số các hành động chưa thử.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi khám phá, epsilon-greedy chọn ngẫu nhiên trong tập hành động, không xếp hạng hành động chưa thử theo mức tiềm năng.

### Câu 6

Chọn nhiều phát biểu đúng về giá trị khởi tạo lạc quan và epsilon-greedy trong xấp xỉ hàm (chọn nhiều).

A. Khởi tạo lạc quan có thể mất tác dụng khi cập nhật trọng số chung làm giảm đầu ra ở vùng chưa thăm  
B. Epsilon-greedy là phương pháp có định hướng vì luôn ước lượng độ thiếu thông tin  
C. Epsilon-greedy có thể dùng với hàm phi tuyến nếu có ước lượng giá trị hành động  
D. Khởi tạo lạc quan trong xấp xỉ hàm luôn tương đương gán độc lập giá trị từng cặp như dạng bảng  

**Đáp án:** A, C. **Giải thích:** Trọng số chung có thể lan truyền thay đổi sang vùng chưa thăm, và epsilon-greedy chỉ cần ước lượng hành động nên dùng được với xấp xỉ phi tuyến. B và D khẳng định sai về định hướng và tính độc lập.

### Câu 7

Tự luận ngắn: Vì sao việc khởi tạo giá trị cao dễ thực hiện hơn trong dạng bảng so với xấp xỉ hàm?

**Đáp án:** Trong dạng bảng, có thể đặt giá trị riêng cho từng cặp trạng thái-hành động và cập nhật chúng độc lập. Với xấp xỉ hàm, giá trị là đầu ra của tham số dùng chung, nên cập nhật và đặc trưng có thể ảnh hưởng đồng thời đến nhiều trạng thái.

## 12. Tóm tắt kiến thức

- Khám phá thu thập thông tin; khai thác tận dụng lựa chọn đang được ước lượng tốt.
- Giá trị khởi tạo lạc quan khuyến khích thử lựa chọn vì ban đầu chúng có dự đoán cao.
- Dạng bảng dễ đặt giá trị độc lập; xấp xỉ hàm khiến đầu ra phụ thuộc vào đặc trưng và tham số dùng chung.
- Đặc trưng dùng chung có thể làm giảm giá trị dự đoán ở trạng thái chưa thăm sau một cập nhật.
- Epsilon-greedy dễ áp dụng với xấp xỉ tuyến tính hoặc phi tuyến, nhưng khám phá ngẫu nhiên không có định hướng.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
2. Reinforcement Learning: An Introduction; exploration và exploitation; epsilon-greedy; function approximation.

## 14. Bài học tiếp theo

[Phần thưởng trung bình cho bài toán liên tục](./03-phan-thuong-trung-binh-cho-bai-toan-lien-tuc.md) giúp mở rộng góc nhìn điều khiển sang môi trường tương tác liên tục, nơi mục tiêu phần thưởng cần được diễn đạt phù hợp.
