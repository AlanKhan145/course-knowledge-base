---
id: "rl3--12"
title: "Ôn tập: Điều khiển với xấp xỉ"
description: "Hệ thống hóa Sarsa bán gradient, khám phá và phần thưởng trung bình để phân tích và chọn cập nhật phù hợp cho bài toán điều khiển liên tục."
order: 4
duration: 28
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "sarsa", "average-reward"]
objectives:
  - "Giải thích cách biểu diễn và cập nhật giá trị hành động bằng xấp xỉ hàm."
  - "So sánh Sarsa, Expected Sarsa và Q-learning khi dùng xấp xỉ hàm."
  - "Phân tích vai trò của khám phá, khởi tạo lạc quan và tile coding trong Mountain Car."
  - "Vận dụng mục tiêu phần thưởng trung bình và nhận diện các bước của thuật toán bán gradient."
prerequisites:
  - "Phần thưởng trung bình cho bài toán liên tục"
assessment: true
---

# Ôn tập: Điều khiển với xấp xỉ

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối biểu diễn giá trị hành động, cập nhật Sarsa bán gradient, khám phá và mục tiêu phần thưởng trung bình. Nắm được các mối nối đó giúp bạn chọn đúng mục tiêu cập nhật và hiểu vì sao hành vi tốt đôi khi cần lùi lại trước khi tiến lên.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module điều khiển với xấp xỉ chuyển từ việc lưu riêng một giá trị cho từng cặp trạng thái–hành động sang việc học một hàm có tham số. Trạng thái có thể liên tục và rất nhiều, nên tác nhân cần đặc trưng để chia sẻ thông tin giữa các trạng thái tương tự.

Trọng tâm là **episodic semi-gradient control** (điều khiển bán gradient theo tập): dự đoán giá trị hành động rồi cải thiện chính sách bằng cách chọn hành động theo các ước lượng đó. Cập nhật bán gradient dùng sai số giữa mục tiêu và giá trị hiện tại, nhưng chỉ lấy gradient qua đầu ra xấp xỉ; mục tiêu có thể phụ thuộc vào chính tham số đang học.

Bài ôn tập này giúp bạn phân biệt mục tiêu Monte Carlo, Sarsa một bước và Sarsa nhiều bước; hiểu cách mã hóa trạng thái–hành động; và nhận ra giới hạn của khám phá ngẫu nhiên. Phần cuối module chuyển từ tổng phần thưởng chiết khấu sang **average reward** (phần thưởng trung bình), thích hợp với nhiệm vụ liên tục.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích cách biểu diễn và cập nhật giá trị hành động bằng xấp xỉ hàm.
- [ ] So sánh Sarsa, Expected Sarsa và Q-learning khi dùng xấp xỉ hàm.
- [ ] Phân tích vai trò của khám phá, khởi tạo lạc quan và tile coding trong Mountain Car.
- [ ] Vận dụng mục tiêu phần thưởng trung bình và nhận diện các bước của thuật toán bán gradient.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Điều khiển với xấp xỉ hàm và episodic Sarsa](./01-dieu-khien-voi-xap-xi-ham-va-episodic-sarsa.md) giới thiệu cập nhật Sarsa theo tập.
- [Khám phá khi dùng xấp xỉ hàm](./02-kham-pha-khi-dung-xap-xi-ham.md) giúp phân biệt khám phá và khai thác.
- [Phần thưởng trung bình cho bài toán liên tục](./03-phan-thuong-trung-binh-cho-bai-toan-lien-tuc.md) là bài trước và cung cấp bối cảnh cho mục tiêu dài hạn không chiết khấu.

Bạn nên nhớ phần thưởng, trạng thái, hành động, chính sách, giá trị hành động và quy tắc cập nhật TD. Với ký hiệu trong bài, $w$ là vector trọng số giá trị; $x(s)$ hoặc $x(s,a)$ là vector đặc trưng; $\alpha$ là kích thước bước; $\gamma$ là hệ số chiết khấu khi bài toán dùng chiết khấu.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Trạng thái và hành động"] --> B["Đặc trưng x và trọng số w"]
B --> C["Giá trị hành động xấp xỉ"]
C --> D["Mục tiêu Sarsa"]
D --> E["Cập nhật bán gradient"]
E --> F["Chính sách cải thiện"]
F --> G["Khám phá và khai thác"]
C --> H["Sarsa nhiều bước"]
C --> I["Phần thưởng trung bình"]
```

Trạng thái và hành động được ánh xạ thành đặc trưng, rồi hàm có tham số cho điểm một cặp trạng thái–hành động. Mục tiêu cập nhật có thể là phần thưởng cộng giá trị hành động tiếp theo, hoặc tổng nhiều phần thưởng cộng một giá trị bootstrap. Chính sách chọn hành động dựa trên các giá trị này, đồng thời cần khám phá để thu thập trải nghiệm. Với nhiệm vụ liên tục, mục tiêu có thể trừ phần thưởng trung bình mỗi bước thay vì dựa vào chiết khấu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Action-value function** (hàm giá trị hành động) | Ước lượng phần thưởng tương lai khi ở trạng thái $s$, chọn hành động $a$, rồi theo chính sách. Có thể xấp xỉ bằng $\hat q(s,a,w)$. | Hai hành động ở cùng vị trí xe có thể có giá trị khác nhau. |
| **Function approximation** (xấp xỉ hàm) | Dùng hàm có tham số và đặc trưng để khái quát giá trị giữa nhiều trạng thái–hành động. | $\hat q(s,a,w)=w^\top x(s,a)$. |
| **Semi-gradient** (bán gradient) | Cập nhật trọng số theo gradient của đầu ra xấp xỉ, coi mục tiêu bootstrap là cố định trong bước cập nhật đó. | Sai số TD nhân với $\nabla_w\hat q(s,a,w)$. |
| **Episodic Sarsa** (Sarsa theo tập) | Phương pháp điều khiển cập nhật sau chuyển tiếp bằng phần thưởng và giá trị của hành động tiếp theo được chọn; ở trạng thái kết thúc chỉ còn phần thưởng. | $R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w)$. |
| **n-step return** (giá trị trả về n bước) | Tổng phần thưởng trong $n$ bước, cộng giá trị bootstrap ở thời điểm $t+n$ nếu tập chưa kết thúc. | Dùng nhiều phần thưởng quan sát được trước khi bootstrap. |
| **Feature stacking** (xếp chồng đặc trưng) | Tạo một khối đặc trưng riêng cho mỗi hành động; chỉ khối ứng với hành động hiện tại được kích hoạt. | Bốn đặc trưng trạng thái, ba hành động tạo vector 12 chiều. |
| **Tile coding** (mã hóa lưới) | Chồng các lưới có độ lệch khác nhau để mã hóa trạng thái liên tục thành các đặc trưng kích hoạt rời rạc. | Mountain Car dùng các lớp lưới phủ không gian vị trí và vận tốc. |
| **Exploration** (khám phá) | Thử hành động để thu thập thông tin về môi trường. | Chọn hành động chưa có giá trị chắc chắn. |
| **Exploitation** (khai thác) | Chọn hành động đang được ước lượng là tốt nhất để nhận lợi ích theo hiểu biết hiện tại. | Chọn hành động có $\hat q$ lớn nhất. |
| **Optimistic initial values** (giá trị khởi tạo lạc quan) | Khởi tạo ước lượng cao hơn thực tế để khuyến khích tác nhân thử các hành động. Với xấp xỉ hàm, khởi tạo trọng số không đảm bảo mọi trạng thái chưa thăm đều lạc quan. | Nếu một đặc trưng dùng chung cho nhiều trạng thái bị cập nhật giảm, giá trị ở trạng thái chưa thăm cũng có thể giảm. |
| **Epsilon-greedy** (chính sách epsilon-tham lam) | Thường chọn hành động có giá trị ước lượng cao nhất, nhưng đôi khi chọn ngẫu nhiên để khám phá. | Từ $\hat q(s,\cdot,w)$ chọn hành động tham lam hoặc hành động ngẫu nhiên. |
| **Average reward** (phần thưởng trung bình) | Giới hạn dài hạn của phần thưởng kỳ vọng trên mỗi bước tương tác, ký hiệu $r(\pi)$. | Một chính sách tuần hoàn nhận tổng phần thưởng cố định trong mỗi chu kỳ có phần thưởng trung bình bằng tổng đó chia số bước chu kỳ. |
| **Differential return** (giá trị trả về sai phân) | Tổng các phần thưởng đã điều chỉnh bằng cách trừ $r(\pi)$ ở từng bước; dùng để đánh giá hành động trong bài toán phần thưởng trung bình. | Thành phần một bước là $R_{t+1}-r(\pi)$. |
| **Expected Sarsa** (Sarsa kỳ vọng) | Dùng kỳ vọng giá trị hành động tiếp theo theo chính sách mục tiêu làm phần bootstrap. | Cộng $\pi(a'\mid s')\hat q(s',a',w)$ qua các hành động. |
| **Q-learning** | Trường hợp mục tiêu tham lam của Expected Sarsa, dùng giá trị hành động lớn nhất ở trạng thái kế tiếp. | Bootstrap bằng $\max_{a'}\hat q(s',a',w)$. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Ví dụ minh họa: Câu 4.** Mountain Car nhận phần thưởng $-1$ mỗi bước cho đến khi tới đích. Giá trị hành động ở trạng thái kế tiếp là $-4$ và $-2$ cho hai hành động; chính sách mục tiêu chọn mỗi hành động với xác suất $0.5$. Với $\gamma=1$, mục tiêu Expected Sarsa là $-1+0.5(-4)+0.5(-2)=-4$. Lấy giá trị lớn nhất $-2$ sẽ cho mục tiêu Q-learning, không phải Expected Sarsa; dùng giá trị của một hành động được lấy mẫu là mục tiêu Sarsa.

**Ví dụ minh họa: Câu 7.** Nếu phần thưởng là $-1$ mỗi bước và không chiết khấu, mỗi bước còn lại làm giá trị tổng giảm một đơn vị. Vì vậy giá trị hành động lớn hơn (ít âm hơn) thường tương ứng với dự đoán cần ít bước hơn để kết thúc. Không nên diễn giải giá trị gần 0 là tệ hơn giá trị âm lớn, cũng không được đảo dấu phần thưởng trong mục tiêu cập nhật.

**Ví dụ minh họa: Câu 10.** Ở một bước chưa kết thúc, nếu dùng $n$ bước thì trước hết cộng các phần thưởng $R_{t+1}$ đến $R_{t+n}$. Khi $t+n<T$, cộng thêm $\hat q(S_{t+n},A_{t+n},w_{t+n-1})$; nếu đã chạm cuối tập trước đó, không bootstrap qua trạng thái kết thúc. Phương án bỏ phần thưởng trung gian hoặc bootstrap ở terminal sai vì làm thay đổi mục tiêu.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Giá trị trạng thái $v(s)$ và giá trị hành động $q(s,a)$:** chính sách cần so sánh các hành động tại một trạng thái, nên điều khiển thường trực tiếp ước lượng giá trị hành động.
- **Sarsa và Q-learning:** Sarsa dùng hành động tiếp theo đã chọn theo chính sách; Q-learning dùng hành động có giá trị lớn nhất. Expected Sarsa lấy trung bình có trọng số xác suất theo chính sách mục tiêu.
- **Monte Carlo và bootstrap:** Monte Carlo chờ đến kết thúc tập để có return hoàn chỉnh; Sarsa một bước bootstrap từ giá trị tiếp theo; Sarsa n bước kết hợp nhiều phần thưởng thực với bootstrap.
- **Khởi tạo lạc quan dạng bảng và xấp xỉ hàm:** trong bảng, từng cặp có thể khởi tạo riêng. Với đặc trưng dùng chung, cập nhật một nơi có thể làm đổi dự đoán ở nơi khác.
- **Khám phá và khai thác:** khám phá giảm bất định; khai thác tận dụng ước lượng hiện có. Epsilon-greedy dễ áp dụng nhưng không định hướng đến vùng hứa hẹn.
- **Phần thưởng chiết khấu và phần thưởng trung bình:** chiết khấu giảm trọng số phần thưởng xa; phần thưởng trung bình tối ưu tốc độ nhận thưởng dài hạn theo mỗi bước, phù hợp bài toán tiếp tục.
- **Phần thưởng ngoài và nội tại:** phần thưởng ngoài đến từ định nghĩa nhiệm vụ; phần thưởng nội tại là tín hiệu thiết kế trong tác nhân để hỗ trợ học. Trộn mục tiêu mong muốn với tín hiệu tối ưu hóa có thể gây nhập nhằng sở thích–tham số.

Trong Mountain Car, xe không đủ lực leo thẳng lên dốc. Nó cần đi lùi lên dốc đối diện để tích lũy quán tính, sau đó tăng tốc về phía đích. Nhiệm vụ có ba hành động: tăng tốc tiến, tăng tốc lùi và thả trôi. Một mô tả dùng phần thưởng $+1$ mỗi bước cho đến khi vượt vị trí mục tiêu; phiên bản Mountain Car điều khiển phổ biến trong phần episodic Sarsa dùng $-1$ mỗi bước và không chiết khấu. Đây là hai cách định nghĩa mục tiêu khác nhau, không trộn vào cùng một bài toán.

Tile coding biểu diễn hai biến liên tục là vị trí và vận tốc bằng các đặc trưng nhị phân. Các lớp lưới lệch nhau giúp hai trạng thái gần nhau có một phần đặc trưng chung nhưng không đồng nhất. Với xếp chồng đặc trưng theo hành động, nếu có bốn đặc trưng trạng thái và ba hành động, vector ghép có 12 thành phần; chỉ khối bốn đặc trưng thuộc hành động đang xét hoạt động. Mạng nơ-ron nhiều đầu ra có thể dùng chung đặc trưng ẩn của trạng thái, rồi có trọng số đầu ra riêng cho từng hành động.

Ở bài toán liên tục, chiết khấu gần 1 có thể cần thiết để coi trọng phần thưởng xa, nhưng đặt $\gamma=1$ trong nhiệm vụ tiếp tục có thể khiến tổng phần thưởng không hội tụ. Mục tiêu phần thưởng trung bình dùng $r(\pi)$, với giá trị sai phân một bước dựa trên $R_{t+1}-r(\pi)$. Thiết kế phần thưởng cũng cần phân biệt mục tiêu ngoài với động lực nội tại: reward shaping thêm tín hiệu trung gian; inverse reinforcement learning suy ra phần thưởng từ hành vi chuyên gia; preference elicitation hỏi lựa chọn của con người; mechanism design dùng nguyên tắc kinh tế để xây dựng cơ chế. Khung tối ưu phần thưởng có vòng ngoài tìm tham số phần thưởng, vòng trong học hành vi; PGRD dùng policy gradient để điều chỉnh tham số phần thưởng nội tại. Meta-gradient cho phép điều chỉnh tín hiệu nội tại trong quá trình học. Những ý này giải quyết thiết kế mục tiêu ở mức rộng hơn, không phải công thức thay thế Sarsa.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Trong điều khiển với xấp xỉ hàm, dữ liệu huấn luyện cho giá trị hành động có dạng nào?

A. $(S_t,A_t)\to U_t$, trong đó $U_t$ xấp xỉ $q_\pi(S_t,A_t)$  
B. $S_t\to U_t$, trong đó hành động không ảnh hưởng mục tiêu  
C. $A_t\to S_t$, trong đó trạng thái được dự đoán từ hành động  
D. $R_t\to S_t$, trong đó phần thưởng là đầu vào duy nhất  

**Đáp án:** A. **Giải thích:** Giá trị hành động phụ thuộc cả trạng thái và hành động. $U_t$ có thể là return Monte Carlo hoặc mục tiêu Sarsa nhiều bước; các phương án còn lại bỏ mất biến cần thiết hoặc đảo quan hệ.

### Câu 2

Với xấp xỉ tuyến tính $\hat q(s,a,w)=w^\top x(s,a)$, cập nhật bán gradient một bước Sarsa chưa kết thúc dùng đại lượng nào làm sai số?

A. $R_{t+1}-\hat q(S_t,A_t,w_t)$, bất kể trạng thái kế tiếp  
B. $R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w_t)-\hat q(S_t,A_t,w_t)$  
C. $\max_a\hat q(S_t,a,w_t)-R_{t+1}$ cho mọi chính sách  
D. $\hat q(S_{t+1},A_{t+1},w_t)-\hat q(S_t,A_t,w_t)$, bỏ phần thưởng  

**Đáp án:** B. **Giải thích:** Mục tiêu Sarsa một bước là phần thưởng cộng giá trị hành động kế tiếp có chiết khấu. A chỉ đúng ở bước kết thúc khi không còn bootstrap; C là sai khác mục tiêu tham lam; D bỏ phần thưởng.

### Câu 3

Trong xếp chồng đặc trưng với bốn đặc trưng trạng thái và ba hành động, vector đặc trưng hành động có bao nhiêu thành phần, và khối nào được kích hoạt?

A. Bốn thành phần; cả ba hành động dùng chung một khối  
B. Bảy thành phần; một khối trạng thái và một khối hành động  
C. Mười hai thành phần; chỉ khối của hành động hiện tại  
D. Mười hai thành phần; cả ba khối đều được kích hoạt  

**Đáp án:** C. **Giải thích:** Có $4\times3=12$ thành phần. Mỗi hành động có khối riêng và chỉ khối tương ứng được kích hoạt; D nhầm kích thước đúng với trạng thái kích hoạt.

### Câu 4

Mountain Car nhận $-1$ mỗi bước. Ở trạng thái kế tiếp, hai hành động có giá trị $-4$ và $-2$, chính sách mục tiêu chọn đều với xác suất bằng nhau, và $\gamma=1$. Mục tiêu Expected Sarsa là bao nhiêu?

A. $-3$, là giá trị trung bình của hai hành động nhưng bỏ phần thưởng bước hiện tại  
B. $-2$, là giá trị hành động lớn nhất cộng với phần thưởng hiện tại  
C. $-5$, là giá trị nhỏ nhất cộng với phần thưởng hiện tại  
D. $-4$, là phần thưởng hiện tại cộng kỳ vọng giá trị kế tiếp  

**Đáp án:** D. **Giải thích:** Kỳ vọng kế tiếp là $0.5(-4)+0.5(-2)=-3$; cộng phần thưởng $-1$ được $-4$. B là mục tiêu Q-learning; A bỏ phần thưởng; C dùng cực tiểu.

### Câu 5

Đúng hay sai: Q-learning với xấp xỉ hàm dùng giá trị hành động lớn nhất ở trạng thái kế tiếp thay cho kỳ vọng theo một chính sách mục tiêu bất kỳ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Q-learning dùng mục tiêu tham lam với $\max_{a'}\hat q(S_{t+1},a',w)$. Expected Sarsa mới lấy kỳ vọng theo phân phối hành động của chính sách mục tiêu.

### Câu 6

Giả sử một tác nhân Mountain Car dùng epsilon-greedy. Vì sao chính sách này vẫn có thể khám phá kém hiệu quả?

A. Nó chỉ hoạt động khi giá trị hành động được lưu bằng bảng rời rạc  
B. Hành động ngẫu nhiên không được hướng đến vùng có triển vọng cao  
C. Nó luôn chọn hành động tham lam và không bao giờ chọn ngẫu nhiên  
D. Nó cần biết chính xác mô hình chuyển trạng thái trước khi thử  

**Đáp án:** B. **Giải thích:** Epsilon-greedy dễ dùng cả với xấp xỉ phi tuyến, nhưng khám phá ngẫu nhiên không có định hướng. A, C và D mô tả sai điều kiện hoặc hành vi của chính sách.

### Câu 7

Trong phiên bản Mountain Car có phần thưởng $-1$ mỗi bước, không chiết khấu, cách diễn giải nào phù hợp với giá trị hành động lớn hơn?

A. Tác nhân dự đoán sẽ cần nhiều bước hơn vì giá trị âm hơn  
B. Tác nhân dự đoán sẽ nhận phần thưởng dương ở mỗi bước  
C. Tác nhân thường dự đoán ít bước hơn để kết thúc vì tổng phạt ít âm hơn  
D. Tác nhân chắc chắn đã đến đích vì giá trị lớn hơn 0  

**Đáp án:** C. **Giải thích:** Mỗi bước thêm một khoản $-1$, nên kết thúc sớm hơn thường cho tổng return ít âm hơn. Giá trị lớn hơn không đảm bảo đã đến đích và không hàm ý phần thưởng đổi dấu.

### Câu 8

Đúng hay sai: Khởi tạo mọi giá trị bằng 0 trong Mountain Car có phần thưởng $-1$ mỗi bước là lạc quan so với giá trị thật của các chính sách tiếp tục.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giá trị thật dưới chính sách tiếp tục là âm do tích lũy các khoản phạt, còn 0 cao hơn các giá trị đó. Đây là lý do khởi tạo 0 có thể khuyến khích khám phá trong ví dụ này.

### Câu 9

Vì sao khởi tạo lạc quan bằng xấp xỉ hàm không đảm bảo mọi trạng thái chưa ghé thăm vẫn giữ giá trị cao?

A. Trọng số dùng chung có thể bị cập nhật từ trạng thái khác và đổi dự đoán tại trạng thái chưa thăm  
B. Xấp xỉ hàm chỉ cho phép giá trị âm ở trạng thái đã thăm  
C. Mọi đặc trưng của trạng thái chưa thăm luôn bằng 0 theo định nghĩa  
D. Chính sách epsilon-greedy ghi đè toàn bộ trọng số sau mỗi hành động  

**Đáp án:** A. **Giải thích:** Chia sẻ đặc trưng hoặc trọng số tạo tổng quát hóa giữa trạng thái, nên cập nhật ở nơi này có thể tác động nơi khác. Các lựa chọn còn lại không phải tính chất chung của xấp xỉ hàm.

### Câu 10

Trong Sarsa nhiều bước, nếu $t+n<T$, mục tiêu cập nhật tại thời điểm $t$ có cấu trúc nào?

A. Chỉ dùng $\hat q(S_t,A_t,w)$, không cộng phần thưởng  
B. Cộng các phần thưởng từ $R_{t+1}$ đến $R_{t+n}$ rồi bootstrap bằng giá trị hành động ở $t+n$  
C. Dùng cực tiểu của mọi giá trị hành động trong toàn tập  
D. Chờ đến cuối tập trong mọi trường hợp, dù $n$ đã giới hạn mục tiêu  

**Đáp án:** B. **Giải thích:** Khi chưa đến cuối tập, n-step return gồm các phần thưởng trong cửa sổ và giá trị bootstrap tại thời điểm $t+n$. D mô tả chờ return đầy đủ kiểu Monte Carlo; A và C không phải mục tiêu Sarsa n bước.

### Câu 11

Đúng hay sai: Trong một nhiệm vụ tiếp tục, phần thưởng trung bình tối ưu hóa phần thưởng kỳ vọng trên mỗi bước dài hạn mà không cần tăng hệ số chiết khấu sát 1.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $r(\pi)$ biểu thị tốc độ nhận phần thưởng dài hạn. Cách nhìn này tránh phải đẩy $\gamma$ lên gần 1 để nhấn mạnh tương lai xa; tổng không chiết khấu trực tiếp có thể không hữu hạn.

### Câu 12

Giả sử một tác nhân đang học chính sách trong môi trường liên tục. Tín hiệu ngoài chỉ xuất hiện khi đến đích, còn tín hiệu nội tại được thiết kế để khuyến khích hành vi trung gian hữu ích. Cách phân loại nào đúng?

A. Cả hai đều là phần thưởng ngoài vì đều ảnh hưởng đến hành vi  
B. Tín hiệu đến đích là nội tại, tín hiệu trung gian là ngoài  
C. Tín hiệu đến đích là ngoài, tín hiệu trung gian là nội tại  
D. Cả hai đều là giá trị hành động, không phải phần thưởng  

**Đáp án:** C. **Giải thích:** Phần thưởng ngoài do mục tiêu nhiệm vụ quy định, thường có thể thưa hoặc trễ. Tín hiệu nội tại được đưa vào thiết kế tác nhân để hỗ trợ học; chúng là phần thưởng, không phải giá trị hành động.

### Câu 13

Nêu khác biệt giữa Sarsa, Expected Sarsa và Q-learning ở giá trị bootstrap của bước kế tiếp.

**Đáp án:** Sarsa dùng giá trị của hành động kế tiếp đã chọn; Expected Sarsa lấy kỳ vọng theo chính sách mục tiêu; Q-learning dùng giá trị hành động lớn nhất.

### Câu 14

Nêu hai vòng của khung tối ưu phần thưởng và vai trò của PGRD.

**Đáp án:** Vòng ngoài tối ưu tham số hoặc dạng hàm thưởng, vòng trong tối ưu hành vi tác nhân theo phần thưởng đó. PGRD dùng policy gradient để tìm tham số phù hợp cho phần thưởng nội tại.

### Câu 15

Đúng hay sai: Trong Mountain Car, xe có thể leo thẳng lên dốc bằng động cơ ngay từ đáy mà không cần tích lũy quán tính.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trọng lực mạnh hơn động cơ. Xe cần lùi lên dốc đối diện để lấy đà rồi mới leo về phía mục tiêu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Giá trị hành động xấp xỉ nhận cả trạng thái và hành động làm đầu vào; trọng số được cập nhật theo sai số mục tiêu.
- Bán gradient cập nhật qua đầu ra xấp xỉ và coi phần bootstrap của mục tiêu là cố định trong bước đó.
- Sarsa dùng hành động tiếp theo đã chọn, Expected Sarsa dùng kỳ vọng theo chính sách, Q-learning dùng cực đại.
- Sarsa n bước kết hợp chuỗi phần thưởng thực với bootstrap nếu chưa kết thúc tập.
- Xếp chồng đặc trưng tách khối theo hành động; tile coding dùng các lưới lệch nhau cho trạng thái liên tục.
- Epsilon-greedy dễ áp dụng nhưng khám phá ngẫu nhiên; khởi tạo lạc quan trong xấp xỉ hàm có thể mất tính lạc quan do chia sẻ trọng số.
- Phần thưởng trung bình đánh giá tốc độ thưởng dài hạn; phần thưởng ngoài, nội tại và thiết kế phần thưởng cần được phân biệt rõ.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học tăng cường sâu (DQN, PPO) và ứng dụng thực tế).

Tiếp theo, học cách biểu diễn chính sách trực tiếp bằng tham số và đặt mục tiêu tối ưu cho chính sách trong [Tham số hóa chính sách và mục tiêu học](../04-policy-gradient/01-tham-so-hoa-chinh-sach-va-muc-tieu-hoc.md).
