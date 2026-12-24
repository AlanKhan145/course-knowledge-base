---
id: "rl3--05"
title: "Ôn tập: Dự đoán với xấp xỉ hàm"
description: "Hệ thống hóa cách biểu diễn và cập nhật hàm giá trị, đồng thời tự kiểm tra lựa chọn đặc trưng và mức tổng quát hóa."
order: 5
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "value-prediction", "linear-methods"]
objectives:
  - "Giải thích vì sao bảng giá trị không phù hợp với không gian trạng thái lớn hoặc liên tục."
  - "So sánh tổng quát hóa và phân biệt trong các phương pháp biểu diễn trạng thái."
  - "Vận dụng công thức cập nhật hàm giá trị và nhận diện vai trò của đặc trưng."
  - "Phân tích lựa chọn giữa gộp trạng thái, coarse coding và tile coding."
prerequisites:
  - "Phương pháp tuyến tính: coarse coding và tile coding"
assessment: true
---

# Ôn tập: Dự đoán với xấp xỉ hàm

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý chính về dự đoán giá trị: từ bảng tra cứu đến hàm có tham số, từ mục tiêu Monte Carlo và TD đến cách đặc trưng quyết định khả năng học. Đây là nền tảng để học mạng nơ-ron và điều khiển với xấp xỉ.

## 1. Tổng quan

Trong học tăng cường, tác tử cần dự đoán mức độ tốt của trạng thái hoặc cặp trạng thái-hành động. Bảng có thể lưu một giá trị riêng cho mỗi trạng thái, hoặc cho mỗi cặp trạng thái-hành động. Cách này dễ hiểu, nhưng đòi hỏi đủ bộ nhớ, dữ liệu và thời gian để ước lượng từng mục. Với trạng thái liên tục hoặc cảm giác phức tạp như hình ảnh, số mục khả thi quá lớn; nhiều trạng thái mới cũng chưa từng được gặp.

**Function approximation** (xấp xỉ hàm) thay bảng bằng một hàm có tham số. Với hàm giá trị trạng thái, ta viết $\\hat v(s,w)$, trong đó $s$ là trạng thái và $w$ là vector trọng số. Một thay đổi trọng số có thể ảnh hưởng đến nhiều trạng thái, nhờ đó kinh nghiệm ở trạng thái này giúp dự đoán trạng thái tương tự. Đổi lại, mô hình có thể làm mờ khác biệt giữa những trạng thái thực sự cần giá trị khác nhau.

Module này đã đi từ cách xem dự đoán như học có giám sát, qua mục tiêu sai số on-policy và TD, đến các phương pháp tuyến tính như gộp trạng thái, coarse coding và tile coding. Bài ôn giúp bạn liên kết mục tiêu, thuật toán cập nhật và cách biểu diễn thành một quy trình: chọn giá trị cần dự đoán, chọn dữ liệu mục tiêu, chọn đặc trưng, rồi theo dõi sai số và hành vi cập nhật.

## 2. Mục tiêu học tập

- [ ] Giải thích ưu điểm và giới hạn của bảng giá trị so với hàm có tham số.
- [ ] Phân biệt mục tiêu Monte Carlo với mục tiêu TD và nêu được ý nghĩa của cập nhật bán gradient.
- [ ] Vận dụng công thức cập nhật gradient cho dự đoán giá trị trạng thái hoặc giá trị hành động.
- [ ] So sánh cách tổng quát hóa và phân biệt của gộp trạng thái, coarse coding và tile coding.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ước lượng hàm giá trị bằng học có giám sát](./01-uoc-luong-ham-gia-tri-bang-hoc-co-giam-sat.md) để nhớ cách biến trạng thái và mục tiêu thành các ví dụ huấn luyện. [Mục tiêu dự đoán on-policy: sai số giá trị](./02-muc-tieu-du-doan-on-policy-sai-so-gia-tri.md) giúp làm rõ phân phối trạng thái nào được ưu tiên khi đo sai số. [Mục tiêu của TD và TD tuyến tính](./03-muc-tieu-cua-td-va-td-tuyen-tinh.md) nối mục tiêu bootstrap với cập nhật trọng số. Bài gần nhất, [Phương pháp tuyến tính: coarse coding và tile coding](./04-phuong-phap-tuyen-tinh-coarse-coding-va-tile-coding.md), là tiền đề trực tiếp cho phần chọn đặc trưng.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Bảng giá trị"] --> B["Hàm có tham số"]
B --> C["Mục tiêu dự đoán"]
C --> D["Monte Carlo"]
C --> E["TD bootstrap"]
B --> F["Đặc trưng tuyến tính"]
F --> G["Gộp trạng thái"]
F --> H["Coarse coding"]
F --> I["Tile coding"]
```

Bảng giá trị lưu riêng từng mục; hàm có tham số nén thông tin vào trọng số. Mục tiêu dự đoán có thể là hồi báo đầy đủ của Monte Carlo hoặc mục tiêu một bước của TD. Đặc trưng tuyến tính quyết định trạng thái nào chia sẻ ảnh hưởng khi trọng số được cập nhật. Gộp trạng thái, coarse coding và tile coding là những cách tổ chức sự chia sẻ đó với mức chồng lấn khác nhau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Value function** (hàm giá trị) | Ước lượng phần thưởng tích lũy kỳ vọng khi bắt đầu từ trạng thái hoặc cặp trạng thái-hành động, theo chính sách đang xét. | $v_\\pi(s)$ là giá trị trạng thái $s$ dưới chính sách $\\pi$. |
| **Function approximation** (xấp xỉ hàm) | Dùng hàm có tham số, thường là vector trọng số $w$, để gần đúng giá trị thay vì lưu mọi giá trị trong bảng. | $\\hat v(s,w)=w^Tx(s)$. |
| **Generalization** (tổng quát hóa) | Dùng kinh nghiệm ở một tình huống để cải thiện dự đoán cho tình huống khác có đặc trưng liên quan. | Cập nhật tại một vị trí robot cũng ảnh hưởng vị trí lân cận. |
| **Discrimination** (khả năng phân biệt) | Biểu diễn được giá trị khác nhau cho trạng thái khác nhau khi cần. | Lon gần nhưng bị tường chắn có thể có giá trị khác lon có đường đi thông. |
| **Supervised learning** (học có giám sát) | Học ánh xạ từ đầu vào đến mục tiêu cho trước; trong dự đoán giá trị, trạng thái là đầu vào và hồi báo có thể là mục tiêu. | Monte Carlo cung cấp hồi báo sau khi episode kết thúc. |
| **Bootstrapping** (dự báo từ ước lượng) | Tạo mục tiêu cập nhật bằng cách kết hợp phần thưởng mới với ước lượng giá trị hiện tại. | TD dùng $R_{t+1}+\\gamma\\hat v(S_{t+1},w)$. |
| **Gradient descent** (hạ gradient) | Điều chỉnh tham số ngược hướng gradient của hàm mất mát để giảm mất mát. | $w_{t+1}=w_t-\\alpha\\nabla J(w_t)$. |
| **Semi-gradient TD** (TD bán gradient) | Cập nhật theo sai số TD và gradient của dự đoán hiện tại, nhưng coi phần mục tiêu bootstrap là cố định khi lấy gradient. | $\\delta_t=R_{t+1}+\\gamma\\hat v(S_{t+1},w)-\\hat v(S_t,w)$. |
| **Linear function approximation** (xấp xỉ hàm tuyến tính) | Kết hợp đặc trưng trạng thái với trọng số bằng tích vô hướng. | $\\hat v(s,w)=w^Tx(s)$. |
| **Feature vector** (vector đặc trưng) | Vector $x(s)$ gồm các phép đo hoặc chỉ báo mô tả trạng thái. | $x(s)=(1,s_1,s_2,s_1s_2)$ có đặc trưng tương tác. |
| **State aggregation** (gộp trạng thái) | Gom các trạng thái vào nhóm chung và dùng chung biểu diễn hoặc tham số. | Các vị trí cùng một ô dùng một đặc trưng. |
| **Coarse coding** (mã hóa thô) | Dùng các trường thụ cảm có thể chồng lấn; trạng thái kích hoạt một hay nhiều đặc trưng. | Hai vùng tròn giao nhau làm trạng thái gần nhau chia sẻ trọng số. |
| **Receptive field** (trường thụ cảm) | Tập trạng thái làm kích hoạt một đặc trưng. | Một vùng hình elip kích hoạt đặc trưng tương ứng. |
| **Tile coding** (mã hóa ô) | Chia không gian trạng thái thành lưới; nhiều lớp lưới dịch nhẹ có thể chồng lên nhau. | Một trạng thái kích hoạt một ô trong mỗi lớp phủ. |
| **MSVE** (sai số giá trị bình phương trung bình) | Sai số bình phương giữa giá trị thật và ước lượng, lấy trung bình theo phân phối trọng số $\\mu(s)$. | $\\sum_s\\mu(s)(v_\\pi(s)-\\hat v(s,w))^2$. |
| **Action-value function** (hàm giá trị hành động) | Giá trị kỳ vọng của việc chọn hành động tại trạng thái rồi tiếp tục theo chính sách. | $\\hat q(s,a,w)$ dự đoán chất lượng cặp $(s,a)$. |
| **Eligibility trace** (dấu vết đủ điều kiện) | Vector lưu ảnh hưởng tích lũy của các đặc trưng gần đây trong cập nhật TD($\\lambda$). | $e_t=\\gamma\\lambda e_{t-1}+\\nabla\\hat v(S_t,w)$. |

Khi dùng xấp xỉ tuyến tính, $x_i(s)$ là hàm cơ sở đo một khía cạnh của trạng thái. Với hai biến số $s_1,s_2$, chỉ dùng $(s_1,s_2)$ không biểu diễn trực tiếp tương tác; thêm $s_1s_2$ cho phép mô hình hóa một phần tương tác đó. Thêm nhiều đặc trưng tăng độ linh hoạt nhưng cũng tăng số tham số và yêu cầu dữ liệu.

Sai số on-policy thường cân theo phân phối $\\mu(s)$: trạng thái được chính sách ghé thăm thường xuyên hoặc được quan tâm hơn có thể nhận trọng số lớn hơn. Vì cải thiện một vùng có thể làm giảm độ chính xác vùng khác, mục tiêu không nhất thiết là khớp mọi trạng thái tuyệt đối. Với hàm phi tuyến như mạng nơ-ron, tối ưu hóa có thể dừng ở cực tiểu cục bộ hoặc phân kỳ; xấp xỉ tuyến tính dễ phân tích hơn nhưng chất lượng phụ thuộc mạnh vào đặc trưng.

## 6. Ví dụ minh họa

**Câu 4** kiểm tra cách phân biệt mục tiêu Monte Carlo và TD. Monte Carlo cần hồi báo mẫu sau episode, còn TD có thể cập nhật ngay sau một chuyển tiếp bằng phần thưởng và ước lượng trạng thái kế tiếp. Vì vậy phương án nói TD luôn chờ toàn bộ episode là sai; phương án nói TD không dùng ước lượng hiện tại cũng sai. Điều này không có nghĩa TD luôn chính xác hơn: mục tiêu bootstrap phụ thuộc vào ước lượng nên có thể thiên lệch.

**Câu 7** yêu cầu chọn biểu diễn cho robot cảm nhận vị trí liên tục. Bảng cần một mục cho mỗi trạng thái khả dĩ và không chuyển kinh nghiệm sang trạng thái lân cận. Một lớp tile coding chia trạng thái thành ô nhưng có thể tạo ranh giới thô; nhiều lớp lưới dịch nhẹ cho phép trạng thái lân cận chia sẻ một số đặc trưng, đồng thời các tổ hợp ô vẫn giúp phân biệt. Phương án cho rằng mọi trạng thái có giá trị riêng hoàn toàn độc lập là nhầm với bảng.

**Câu 9** dùng cập nhật tuyến tính để kiểm tra dấu. Với $\\hat v(s,w)=w^Tx(s)$, gradient theo $w$ là $x(s)$. Nếu mục tiêu $U$ lớn hơn dự đoán, phần dư dương nên cập nhật cộng theo hướng đặc trưng. Công thức hạ gradient của bình phương sai số cũng rút gọn thành dấu cộng này vì đạo hàm của sai số bình phương có thêm dấu âm.

## 7. Những lỗi thường gặp

- **Bảng và hàm xấp xỉ:** bảng giữ giá trị độc lập; hàm có tham số chia sẻ trọng số. Chia sẻ giúp tổng quát hóa nhưng có thể gây nhiễu giữa trạng thái.
- **Tổng quát hóa và phân biệt:** tổng quát hóa lan truyền điều đã học; phân biệt giữ được khác biệt. Vùng kích hoạt lớn thường tăng chia sẻ và giảm khả năng phân biệt cục bộ.
- **Monte Carlo và TD:** Monte Carlo dùng hồi báo mẫu đầy đủ; TD dùng mục tiêu bootstrap và cập nhật sớm hơn. Đừng gọi TD là gradient descent chính xác trên MSVE.
- **Gradient và hướng cập nhật:** gradient chỉ hướng tăng hàm; hạ gradient đi ngược lại. Cập nhật dự đoán thường có dấu cộng vì sai số là mục tiêu trừ dự đoán.
- **Gộp trạng thái và coarse coding:** nhóm gộp thường không chồng lấn; coarse coding cho phép nhiều trường thụ cảm cùng hoạt động.
- **Đặc trưng tuyến tính và hàm đơn giản:** tuyến tính theo trọng số không có nghĩa chỉ biểu diễn quan hệ đơn giản giữa đầu vào. Đặc trưng như tích $s_1s_2$ có thể mã hóa tương tác.
- **Mục tiêu cố định và bootstrap:** nhãn hồi báo Monte Carlo không phụ thuộc ước lượng hiện tại; mục tiêu TD thay đổi khi ước lượng thay đổi.
- **Hội tụ và tối ưu toàn cục:** thuật toán có thể ổn định trong một số điều kiện mà không đảm bảo tối ưu toàn cục cho mọi cấu hình xấp xỉ.

## 8. Câu hỏi ôn tập

### Câu 1

Vì sao bảng giá trị thường không phù hợp khi trạng thái là ảnh camera có rất nhiều cấu hình khả dĩ?

A. Mỗi ảnh có thể cần một mục riêng, khó lưu trữ và khó học đủ dữ liệu cho từng mục.  
B. Bảng chỉ làm việc được khi phần thưởng luôn bằng không.  
C. Bảng tự động gộp ảnh gần nhau nên không thể phân biệt trạng thái.  
D. Bảng bắt buộc phải dùng gradient của mạng nơ-ron.  

**Đáp án:** A. **Giải thích:** Bảng cần mục riêng cho trạng thái hoặc cặp trạng thái-hành động; không gian ảnh quá lớn. B, C và D gán cho bảng những đặc tính không bắt buộc.

### Câu 2

Đặc điểm nào mô tả đúng hàm giá trị xấp xỉ tuyến tính?

A. Mỗi trạng thái luôn có một tham số riêng và không chia sẻ cập nhật.  
B. Giá trị dự đoán là tích vô hướng giữa vector trọng số và vector đặc trưng trạng thái.  
C. Hàm chỉ nhận phần thưởng làm đầu vào, không nhận trạng thái.  
D. Trọng số được thay bằng một danh sách các hành động hợp lệ.  

**Đáp án:** B. **Giải thích:** Dạng tuyến tính là $\\hat v(s,w)=w^Tx(s)$. A mô tả dạng bảng, còn C và D không phải định nghĩa của xấp xỉ tuyến tính.

### Câu 3

Trong sai số MSVE, vai trò của $\\mu(s)$ là gì?

A. Xác định hệ số giảm giá phần thưởng tương lai.  
B. Đếm số hành động có thể chọn tại trạng thái $s$.  
C. Thể hiện mức độ quan tâm hoặc trọng số dành cho sai số tại trạng thái $s$.  
D. Thay thế giá trị thật $v_\\pi(s)$ bằng phần thưởng tức thời.  

**Đáp án:** C. **Giải thích:** $\\mu(s)$ xác định mức ảnh hưởng của sai số ở từng trạng thái. Hệ số giảm giá là $\\gamma$; các lựa chọn còn lại không phải vai trò của phân phối trọng số.

### Câu 4

Phát biểu nào đúng về mục tiêu của Monte Carlo và TD trong dự đoán giá trị?

A. Monte Carlo dùng ước lượng trạng thái kế tiếp; TD phải đợi toàn bộ hồi báo.  
B. Cả hai đều chỉ cập nhật sau khi biết mọi trạng thái có thể xảy ra.  
C. TD dùng phần thưởng tức thời làm mục tiêu duy nhất và bỏ qua ước lượng kế tiếp.  
D. Monte Carlo có thể dùng hồi báo mẫu đầy đủ; TD dùng phần thưởng cộng với giá trị ước lượng kế tiếp.  

**Đáp án:** D. **Giải thích:** TD bootstrap từ ước lượng kế tiếp nên có thể cập nhật sớm; Monte Carlo dựa vào hồi báo đầy đủ. A đảo ngược hai cách, còn B và C mô tả sai.

### Câu 5

Đúng hay sai: Trong cập nhật semi-gradient TD, mục tiêu bootstrap được xem như không phụ thuộc vào trọng số khi lấy gradient của dự đoán hiện tại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Semi-gradient lấy gradient theo $\\hat v(S_t,w)$ nhưng không truyền gradient qua mục tiêu bootstrap $R_{t+1}+\\gamma\\hat v(S_{t+1},w)$.

### Câu 6

Giả sử robot gặp hai trạng thái: lon cách cùng khoảng, nhưng một đường bị tường chắn còn đường kia thông thoáng. Vì sao biểu diễn chỉ dựa vào khoảng cách có thể thất bại?

A. Nó luôn khiến hồi báo Monte Carlo bằng nhau.  
B. Nó không thể lưu trạng thái kế tiếp.  
C. Hai tình huống có thể nhận biểu diễn giống nhau dù cần dự đoán giá trị khác nhau.  
D. Nó buộc chính sách phải chọn hành động ngẫu nhiên.  

**Đáp án:** C. **Giải thích:** Đặc trưng phải giữ các yếu tố quan trọng cho giá trị. Nếu bỏ thông tin tường chắn, mô hình khó phân biệt hai trạng thái; các lựa chọn khác không theo từ tình huống.

### Câu 7

Giả sử cảm biến robot có hai tọa độ liên tục. Cách biểu diễn nào phù hợp để vừa chia sẻ thông tin cục bộ vừa phân biệt trạng thái tốt hơn so với một ô duy nhất?

A. Lưu mọi cặp tọa độ khả dĩ trong một bảng riêng.  
B. Dùng nhiều lớp lưới tile coding dịch nhẹ để tạo các tổ hợp ô chồng lấn.  
C. Dùng một đặc trưng luôn bằng không ở mọi trạng thái.  
D. Gán cùng một giá trị cho toàn bộ không gian trạng thái.  

**Đáp án:** B. **Giải thích:** Các lớp lưới cho phép trạng thái gần nhau chia sẻ một phần đặc trưng mà vẫn có tổ hợp kích hoạt khác nhau. A không khả thi với tọa độ liên tục; C không cung cấp thông tin; D mất khả năng phân biệt.

### Câu 8

Đúng hay sai: Khi tăng kích thước trường thụ cảm trong coarse coding, cập nhật tại một trạng thái thường ảnh hưởng đến nhiều trạng thái hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trường thụ cảm lớn làm phạm vi chia sẻ trọng số rộng hơn, tăng tổng quát hóa nhưng thường giảm phân biệt chi tiết.

### Câu 9

Với $\\hat v(s,w)=w^Tx(s)$ và mục tiêu mẫu $U$, công thức cập nhật SGD nào đúng?

A. $w_{t+1}=w_t-\\alpha(U-\\hat v(S_t,w_t))x(S_t)$  
B. $w_{t+1}=w_t+\\alpha(U-\\hat v(S_t,w_t))x(S_t)$  
C. $w_{t+1}=U+w_t+x(S_t)$  
D. $w_{t+1}=w_t+\\alpha x(S_t)$  

**Đáp án:** B. **Giải thích:** Gradient của dự đoán tuyến tính theo trọng số là $x(S_t)$; phần dư mục tiêu trừ dự đoán nhân với gradient cho dấu cộng. A đi ngược hướng cập nhật, C bỏ hệ số và phần dư, D không dùng sai số.

### Câu 10

Trong TD($\\lambda$), dấu vết đủ điều kiện $e_t$ có vai trò nào?

A. Lưu tổng phần thưởng của toàn bộ các episode đã chạy.  
B. Thay thế chính sách bằng một phân phối cố định.  
C. Đếm số trạng thái chưa từng được quan sát.  
D. Kết hợp gradient đặc trưng hiện tại với dấu vết trước đó theo $\\gamma\\lambda$.  

**Đáp án:** D. **Giải thích:** Dấu vết thường cập nhật $e_t=\\gamma\\lambda e_{t-1}+\\nabla\\hat v(S_t,w)$, giúp phân bổ cập nhật cho các trạng thái gần đây. Các phương án khác không mô tả dấu vết.

### Câu 11

Đúng hay sai: Học có giám sát cổ điển thường giả định các cặp đầu vào-mục tiêu được cho trước, trong khi tác tử học tăng cường trực tuyến tiếp tục tạo dữ liệu khi tương tác.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là khác biệt quan trọng về vòng đời dữ liệu. Trong TD, mục tiêu còn phụ thuộc ước lượng hiện tại nên có thể thay đổi trong quá trình học.

### Câu 12

Giả sử một nhóm muốn dùng đặc trưng đa thức cho trạng thái hai chiều. Họ thêm $s_1s_2$ vào vector đặc trưng. Ý nghĩa chính của đặc trưng này là gì?

A. Cho phép mô hình biểu diễn một phần tương tác giữa hai biến trạng thái.  
B. Đảm bảo thuật toán hội tụ toàn cục với mọi tốc độ học.  
C. Biến hàm giá trị thành một bảng rời rạc.  
D. Loại bỏ nhu cầu chọn vector trọng số.  

**Đáp án:** A. **Giải thích:** Tích $s_1s_2$ là đặc trưng tương tác. Nó không bảo đảm hội tụ, cũng không loại bỏ trọng số hay biến mô hình thành bảng.

### Câu 13

Nêu một đánh đổi cốt lõi khi thiết kế đặc trưng cho xấp xỉ giá trị.

**Đáp án:** Đặc trưng chia sẻ rộng giúp tổng quát hóa và tận dụng dữ liệu nhanh hơn, nhưng có thể làm khó việc phân biệt các trạng thái cần giá trị khác nhau. Đặc trưng cục bộ hơn tăng khả năng phân biệt nhưng cần nhiều dữ liệu hoặc tham số hơn.

### Câu 14

Giải thích ngắn vì sao cập nhật gradient cho hàm giá trị thường dùng bước nhỏ thay vì cố xóa hết sai số của một trạng thái ngay lập tức.

**Đáp án:** Các trạng thái chia sẻ trọng số, nên sửa mạnh một dự đoán có thể làm xấu dự đoán khác. Bước nhỏ giúp tìm sự cân bằng giữa các sai số và giảm nguy cơ cập nhật quá mức.

### Câu 15

Đúng hay sai: Nếu hàm xấp xỉ phi tuyến có khả năng biểu diễn phong phú, việc tối ưu luôn đảm bảo tìm được nghiệm toàn cục và không thể phân kỳ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tối ưu phi tuyến có thể dừng ở cực tiểu cục bộ hoặc phân kỳ tùy thuật toán, dữ liệu và cấu hình. Khả năng biểu diễn phong phú không tự đảm bảo hội tụ.

## 9. Tóm tắt kiến thức

- Bảng dễ hiểu nhưng tốn bộ nhớ và không tổng quát hóa sang trạng thái chưa gặp.
- Hàm xấp xỉ dùng trọng số chung để biểu diễn giá trị; thay đổi trọng số có thể ảnh hưởng nhiều trạng thái.
- Monte Carlo học từ hồi báo mẫu đầy đủ; TD bootstrap từ ước lượng kế tiếp và thường cập nhật sớm hơn.
- Gradient của hàm tuyến tính $w^Tx(s)$ theo $w$ là vector đặc trưng $x(s)$.
- MSVE đo sai số bình phương có trọng số theo mức quan tâm dành cho mỗi trạng thái.
- Tổng quát hóa và phân biệt cần được cân bằng; kích thước và chồng lấn đặc trưng ảnh hưởng trực tiếp đến cân bằng đó.
- Gộp trạng thái, coarse coding và tile coding cung cấp các cách khác nhau để tổ chức đặc trưng; lựa chọn phải phù hợp cấu trúc trạng thái.

## 10. Bài học tiếp theo

Tiếp tục với [Mạng nơ-ron để xấp xỉ hàm giá trị](../02-mang-no-ron/01-mang-no-ron-de-xap-xi-ham-gia-tri.md) để tìm hiểu cách một mô hình phi tuyến học đặc trưng và dự đoán giá trị trong không gian trạng thái lớn.
