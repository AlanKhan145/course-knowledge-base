---
id: "rl3--20"
title: "Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay"
description: "Thiết kế tác nhân Expected Sarsa với chính sách softmax, mạng giá trị, bộ đệm kinh nghiệm và cập nhật Adam."
order: 3
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "expected-sarsa", "experience-replay"]
objectives:
  - "Giải thích mục tiêu Expected Sarsa và cách chính sách softmax tạo phân phối hành động."
  - "Mô tả vòng đời dữ liệu trong experience replay và vai trò của số lần lập kế hoạch kiểu Dyna."
  - "Vận dụng mục tiêu TD để cập nhật mạng giá trị bằng Adam."
  - "Đọc và điều chỉnh khung mã tác nhân Expected Sarsa dùng NumPy."
prerequisites:
  - "Chọn thuật toán và tham số hiệu năng chính"
assessment: true
---

# Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép chính sách softmax, mục tiêu Expected Sarsa, mạng nơ-ron, bộ đệm kinh nghiệm và cập nhật Adam thành một tác nhân có thể triển khai. Ta cũng phân biệt số lần học lại từ bộ đệm với số lần lập kế hoạch kiểu Dyna.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi đã chọn thuật toán và các tham số hiệu năng chính, bước tiếp theo là biến lựa chọn đó thành vòng lặp tác nhân rõ ràng. Bài này tập trung vào điều khiển rời rạc: mạng nơ-ron ước lượng giá trị hành động, còn chính sách softmax phân phối xác suất chọn hành động. Expected Sarsa dùng trung bình giá trị của các hành động kế tiếp theo chính sách thay vì chỉ dùng hành động đã lấy mẫu. Bộ đệm kinh nghiệm giúp tái sử dụng chuyển tiếp, nhưng nó không tự tạo ra mô hình môi trường hay biến mọi lần cập nhật thành lập kế hoạch Dyna.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu Expected Sarsa và cách chính sách softmax tạo phân phối hành động.
- [ ] Mô tả vòng đời dữ liệu trong experience replay và vai trò của số lần lập kế hoạch kiểu Dyna.
- [ ] Vận dụng mục tiêu TD để cập nhật mạng giá trị bằng Adam.
- [ ] Đọc và điều chỉnh khung mã tác nhân Expected Sarsa dùng NumPy.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Chọn thuật toán và tham số hiệu năng chính](./02-chon-thuat-toan-va-tham-so-hieu-nang-chinh.md), giúp xác định phạm vi môi trường và tiêu chí đánh giá. Cần nhớ rằng hàm giá trị hành động $q(s,a)$ dự đoán tổng phần thưởng chiết khấu khi chọn $a$ tại $s$ rồi tiếp tục theo chính sách. Mạng nơ-ron có tham số trọng số $w$ và được điều chỉnh bằng mục tiêu TD; một chuyển tiếp thường được biểu diễn $(s,a,r,s',d)$, trong đó $d$ cho biết trạng thái kết thúc.

## 4. Thử đoán trước

1. Vì sao Expected Sarsa lấy trung bình trên các hành động kế tiếp thay vì dùng riêng một hành động được lấy mẫu?
2. Nếu một mẫu chuyển tiếp được dùng lại nhiều lần, điều gì có thể cải thiện và điều gì có thể trở nên lệch?
3. Bộ đệm kinh nghiệm có đủ để gọi thuật toán là Dyna không?

## 5. Kiến thức cốt lõi

### 5.1. Chính sách softmax

**Softmax policy** (chính sách softmax) biến điểm số hành động thành xác suất. Với mạng xuất ra $q_w(s,a)$ cho từng hành động, ta có thể đặt logit $z_a=q_w(s,a)/\tau$, trong đó $\tau>0$ là nhiệt độ. Xác suất là

$$\pi(a\mid s)=\frac{\exp(z_a)}{\sum_b \exp(z_b)}.$$

Nhiệt độ thấp làm phân phối tập trung hơn vào hành động có điểm cao; nhiệt độ cao làm xác suất dàn đều hơn. Trong cài đặt, nên trừ logit lớn nhất trước khi lấy hàm mũ để giảm nguy cơ tràn số. Softmax vẫn có thể gán xác suất nhỏ cho hành động kém, nhờ vậy duy trì khám phá, nhưng không bảo đảm khám phá đủ nếu nhiệt độ bị đặt quá thấp.

### 5.2. Mục tiêu Expected Sarsa

Với phần thưởng tức thời $r$, hệ số chiết khấu $\gamma$, trạng thái kế tiếp $s'$ và chính sách hiện tại $\pi$, mục tiêu là

$$y=r+\gamma(1-d)\sum_{a'}\pi(a'\mid s')q_{w^-}(s',a').$$

Ở đây $d=1$ nếu chuyển tiếp kết thúc tập; $w^-$ chỉ bộ tham số dùng để tính đích, thường có thể là chính mạng hiện tại khi chưa dùng mạng đích. Sai số TD là $\delta=y-q_w(s,a)$. Mạng được tối ưu để giảm sai số giữa dự đoán hiện tại và đích. Nếu dùng mạng tuyến tính thì bình phương sai số có dạng đơn giản; với mạng nơ-ron, lan truyền ngược tính gradient qua đầu ra được chọn.

Tên “Expected” nhấn mạnh kỳ vọng theo chính sách tại trạng thái kế tiếp. Nó giảm nhiễu do chỉ lấy một hành động kế tiếp, nhưng vẫn chịu sai số do đích thay đổi khi mạng và chính sách thay đổi.

### 5.3. Bộ đệm kinh nghiệm

**Experience replay** (phát lại kinh nghiệm) lưu các chuyển tiếp vào bộ đệm rồi lấy lô mẫu để cập nhật. Thay vì chỉ học từ chuyển tiếp mới nhất, tác nhân có thể tái sử dụng những trải nghiệm cũ. Lấy mẫu xáo trộn thường làm giảm sự phụ thuộc tuần tự giữa các bước liên tiếp; tuy nhiên, nó không khiến dữ liệu hoàn toàn độc lập và không sửa được dữ liệu cũ nếu chính sách hoặc môi trường đổi mạnh.

Vòng đời dữ liệu có thể tóm tắt như sau:

```mermaid
flowchart LR
A["Quan sát trạng thái"] --> B["Chọn hành động"]
B --> C["Nhận phần thưởng và trạng thái kế tiếp"]
C --> D["Lưu chuyển tiếp vào bộ đệm"]
D --> E["Lấy lô chuyển tiếp"]
E --> F["Tính đích Expected Sarsa"]
F --> G["Cập nhật mạng bằng Adam"]
```

### 5.4. Adam và số lần học

**Adam** là bộ tối ưu dùng ước lượng động lượng bậc nhất và độ lớn gradient bậc hai để điều chỉnh bước cập nhật từng tham số. Mỗi bước huấn luyện lấy gradient của hàm mất mát trên một lô và cập nhật $w$. Adam thường thuận tiện khi các thành phần gradient khác nhau về thang đo, nhưng không bảo đảm hội tụ trong mọi bài toán. Tốc độ học, khởi tạo, chuẩn hóa đầu vào và độ biến thiên của mục tiêu vẫn cần được quản lý.

Một lần tương tác với môi trường có thể đi kèm một hoặc nhiều lượt cập nhật gradient trên dữ liệu đã lưu. Số lượt đó là lựa chọn về tần suất học, không phải mặc nhiên là **planning steps** (bước lập kế hoạch).

### 5.5. Replay và Dyna

**Dyna** là cách kết hợp trải nghiệm thật với mô hình chuyển tiếp đã học hoặc được cung cấp để tạo thêm trải nghiệm giả lập, rồi cập nhật từ chúng. Số lần lập kế hoạch kiểu Dyna thường chỉ số lượt lấy một cặp trạng thái hành động từ mô hình, mô phỏng kết quả, và dùng chuyển tiếp giả để cập nhật. Bộ đệm replay chỉ phát lại chuyển tiếp thật đã thấy; vì vậy, replay nhiều lượt không tự nó tạo ra Dyna.

| Thành phần | Dữ liệu dùng | Chức năng |
|---|---|---|
| Tương tác thật | Chuyển tiếp vừa quan sát | Thu thập kinh nghiệm mới |
| Replay | Chuyển tiếp thật trong bộ đệm | Tái sử dụng dữ liệu để học |
| Dyna planning | Chuyển tiếp do mô hình sinh ra | Tập luyện thêm từ mô hình môi trường |

## 6. Giải thích chi tiết

Tác nhân cần giữ nhất quán giữa cách chọn hành động và cách tính đích. Nếu chính sách là softmax trên các giá trị mạng, kỳ vọng ở $s'$ phải dùng chính phân phối đó. Tính xác suất ổn định số học bằng cách trừ logit lớn nhất: phép biến đổi này không đổi xác suất vì tử và mẫu cùng được nhân với một hằng số.

Khi chuyển tiếp kết thúc, phần tương lai không còn đóng góp. Hệ số $(1-d)$ trong đích làm đúng điều đó. Với trạng thái không kết thúc, có thể tính xác suất hành động kế tiếp rồi nhân với giá trị tương ứng và cộng lại. Khi số hành động hữu hạn và vừa phải, phép tổng này rẻ và trực tiếp.

Replay thay đổi phân phối dữ liệu huấn luyện: mạng có thể nhìn lại các trạng thái ít gặp trong vài bước gần đây. Nếu chính sách thay đổi đáng kể, các chuyển tiếp cũ vẫn là mẫu hợp lệ của động lực môi trường trong bài toán điều khiển rời rạc, nhưng phân phối hành động trong dữ liệu có thể khác chính sách hiện tại. Đích Expected Sarsa được tính lại theo chính sách hiện tại nên về mặt mục tiêu có thể khác hành động đã thực hiện trong mẫu. Dù vậy, cập nhật từ dữ liệu lệch phân phối quá xa có thể kém hiệu quả; cần theo dõi hành vi và hiệu năng trên nhiều lần chạy ở bài sau.

> [!TIP] Tách hai bộ đếm
> Ghi riêng số lượt cập nhật gradient từ replay và số lượt mô phỏng từ mô hình. Cách đặt tên này giúp bạn biết tác nhân đang tốn công học lại dữ liệu thật hay đang lập kế hoạch bằng mô hình.

Cần phân biệt chỉ số kết thúc tập do môi trường báo với giới hạn cắt cụt do bộ điều khiển thời gian. Nếu môi trường kết thúc thật, giá trị bootstrap bằng không. Nếu chỉ dừng vì giới hạn thu thập nhưng trạng thái vẫn tiếp tục được, cách xử lý phụ thuộc định nghĩa tác vụ; không nên tự động coi mọi điểm dừng là trạng thái kết thúc.

> [!WARNING] Đích di động
> Nếu cùng một mạng vừa tạo đích vừa được cập nhật, thay đổi tham số có thể làm đích dịch chuyển. Điều này là đặc trưng của học TD với xấp xỉ hàm. Có thể dùng mạng đích hoặc mục tiêu ổn định hơn trong thiết kế mở rộng, nhưng phải ghi rõ cơ chế thay vì ngầm cho rằng Adam giải quyết được vấn đề.

## 7. Ví dụ minh họa

Giả sử một tác nhân điều khiển thiết bị có ba hành động rời rạc. Tại trạng thái kế tiếp, mạng cho điểm $[2,1,0]$ và nhiệt độ là $1$. Softmax cho xác suất tỷ lệ với $[e^2,e^1,e^0]$. Chia từng số cho tổng sẽ cho phân phối xấp xỉ $[0.665,0.245,0.090]$ (tính tay, làm tròn). Nếu giá trị hành động tại trạng thái kế tiếp bằng chính các điểm trên, kỳ vọng là $0.665(2)+0.245(1)+0.090(0)\approx1.575$ (tính tay).

Giả sử chuyển tiếp vừa thu được có phần thưởng $1$, hệ số chiết khấu $0.9$, và chưa kết thúc. Đích Expected Sarsa là $1+0.9(1.575)\approx2.418$ (tính tay). Nếu dự đoán hiện tại cho cặp trạng thái hành động là $1.8$, sai số TD là khoảng $0.618$ (tính tay). Mạng dùng gradient của sai số để điều chỉnh trọng số; Adam biến gradient đó thành bước cập nhật theo lịch sử gradient.

Tác nhân lưu chuyển tiếp vào replay, rồi có thể lấy một lô gồm chuyển tiếp này và các mẫu cũ. Nó tính lại mục tiêu cho từng mẫu, trung bình hàm mất mát, rồi cập nhật mạng. Nếu chỉ lặp bước lấy lô và cập nhật, đó là replay. Muốn có Dyna, tác nhân còn phải có mô hình để sinh kết quả giả lập cho các cặp trạng thái hành động.

## 8. Thực hành

Bài tự làm: thiết kế một cập nhật cho mạng $q_w(s,a)$ khi có một lô chuyển tiếp. Nêu rõ cách xử lý trạng thái kết thúc, phân phối softmax và nguồn dữ liệu của mỗi loại bước học.

- [ ] Viết công thức softmax ổn định cho vector điểm hành động.
- [ ] Viết đích Expected Sarsa cho mẫu kết thúc và mẫu chưa kết thúc.
- [ ] Mô tả dữ liệu được thêm vào bộ đệm và cách lấy lô.
- [ ] Chỉ ra điều kiện cần có để gọi một lượt là Dyna planning.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với điểm $q_a$, đặt $z_a=q_a/\tau-\max_b(q_b/\tau)$ rồi chuẩn hóa $\exp(z_a)$. Với mẫu kết thúc, $y=r$; với mẫu chưa kết thúc, $y=r+\gamma\sum_{a'}\pi(a'\mid s')q_{w^-}(s',a')$. Lưu $(s,a,r,s',d)$ rồi lấy mẫu một lô để tính mất mát và cập nhật bằng Adam. Chỉ gọi là Dyna planning khi mô hình sinh chuyển tiếp giả lập được dùng để cập nhật.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Expected Sarsa với Q-learning** — Expected Sarsa lấy trung bình theo chính sách kế tiếp; Q-learning thường dùng giá trị lớn nhất, không phụ thuộc xác suất hành động kế tiếp.
- **Nhầm replay với Dyna** — replay tái sử dụng chuyển tiếp thật; Dyna cần mô hình sinh chuyển tiếp giả.
- **Nhầm xác suất softmax với giá trị Q** — Q là điểm số; softmax chuẩn hóa điểm thành phân phối xác suất.
- **Nhầm mọi điểm dừng với kết thúc thật** — chỉ tắt bootstrap khi tác vụ thực sự kết thúc theo định nghĩa môi trường.

## 10. Giải thích bằng lời của bạn

1. Vì sao Expected Sarsa tính tổng theo xác suất của mọi hành động kế tiếp?
2. Experience replay thay đổi cách các mẫu được đưa vào mạng như thế nào?
3. Adam nhận đầu vào gì từ bước lan truyền ngược và điều chỉnh trọng số ra sao?
4. Điều gì cần bổ sung để replay trở thành một phần của hệ thống Dyna?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Expected Sarsa, phần bootstrap ở trạng thái kế tiếp được tính thế nào?

A. Lấy giá trị lớn nhất trong tất cả hành động, bất kể chính sách.  
B. Lấy tổng giá trị hành động có trọng số là xác suất theo chính sách.  
C. Dùng phần thưởng trung bình của toàn bộ tập huấn luyện.  
D. Dùng giá trị của hành động trước đó tại trạng thái hiện tại.  

**Đáp án:** B. **Giải thích:** Expected Sarsa lấy kỳ vọng theo chính sách kế tiếp; A là dạng mục tiêu kiểu Q-learning.

### Câu 2

Softmax policy làm gì với các điểm hành động?

A. Ép mọi điểm thành số nguyên không âm.  
B. Chọn hành động có điểm thấp nhất với xác suất một.  
C. Chuẩn hóa điểm thành phân phối xác suất trên các hành động.  
D. Xóa các hành động không được chọn khỏi mạng.  

**Đáp án:** C. **Giải thích:** Softmax tạo xác suất tổng bằng một; nó không thay kiến trúc mạng hay xóa hành động.

### Câu 3

Khi mẫu chuyển tiếp biểu thị kết thúc thật, đích một bước nên là gì?

A. Phần thưởng tức thời, không cộng giá trị bootstrap.  
B. Phần thưởng cộng giá trị lớn nhất ở trạng thái kết thúc.  
C. Giá trị hiện tại nhân với nhiệt độ softmax.  
D. Trung bình các phần thưởng trong replay.  

**Đáp án:** A. **Giải thích:** Không còn tương lai sau kết thúc thật nên bootstrap bằng không.

### Câu 4

Phát biểu nào đúng về experience replay và Dyna? (chọn nhiều)

A. Replay có thể tái sử dụng các chuyển tiếp thật đã lưu.  
B. Replay tự xây dựng mô hình chuyển tiếp chính xác cho mọi hành động.  
C. Dyna có thể dùng mô hình để sinh chuyển tiếp giả lập rồi cập nhật.  
D. Một lượt cập nhật từ mẫu replay luôn được tính là một bước Dyna.  

**Đáp án:** A, C. **Giải thích:** Replay lưu và lấy lại dữ liệu thật; Dyna cần bước mô phỏng từ mô hình.

### Câu 5

Đúng hay sai: Adam loại bỏ hoàn toàn nhu cầu chọn tốc độ học và kiểm tra độ ổn định huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Adam điều chỉnh bước theo thống kê gradient nhưng vẫn có siêu tham số và không bảo đảm ổn định cho mọi thiết lập.

### Câu 6

Giả sử mạng cho điểm hành động $[1,0]$ và nhiệt độ bằng $1$. Vì sao chính sách softmax vẫn có thể chọn hành động thứ hai?

A. Vì softmax luôn gán xác suất bằng nhau cho mọi hành động.  
B. Vì điểm thấp hơn được đổi thành xác suất âm rồi lấy trị tuyệt đối.  
C. Vì softmax bỏ qua điểm số khi có hai hành động.  
D. Vì xác suất hành động thứ hai dương dù nhỏ hơn xác suất hành động thứ nhất.  

**Đáp án:** D. **Giải thích:** Hàm mũ của điểm hữu hạn dương nên hành động thứ hai có xác suất dương, dù xác suất thấp hơn.

### Câu 7

Nêu khác biệt giữa một lượt replay và một lượt lập kế hoạch kiểu Dyna.

**Đáp án:** Một lượt replay cập nhật từ chuyển tiếp thật đã lưu trong bộ đệm. Một lượt Dyna dùng mô hình môi trường để tạo chuyển tiếp giả lập rồi dùng dữ liệu đó để cập nhật.

## 12. Tóm tắt kiến thức

- Softmax biến điểm hành động thành xác suất và nhiệt độ điều khiển mức tập trung của phân phối.
- Expected Sarsa bootstrap bằng kỳ vọng giá trị hành động kế tiếp theo chính sách hiện tại.
- Replay lưu chuyển tiếp thật để lấy mẫu lại, giảm phụ thuộc chuỗi nhưng không tạo mô hình môi trường.
- Adam cập nhật trọng số dựa trên thống kê gradient; nó không thay thế việc chọn siêu tham số.
- Số lần lập kế hoạch kiểu Dyna đếm lượt mô phỏng từ mô hình, tách biệt với số lượt cập nhật từ replay.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Expected Sarsa
- Experience Replay
- Adam: A Method for Stochastic Optimization
- Dyna: Integrated Planning, Acting, and Learning

## 14. Bài học tiếp theo

Tiếp tục với [Khảo sát tham số và đánh giá tin cậy](./04-khao-sat-tham-so-va-danh-gia-tin-cay.md) để kiểm tra ảnh hưởng của các lựa chọn tác nhân qua nhiều cấu hình và lần chạy.
