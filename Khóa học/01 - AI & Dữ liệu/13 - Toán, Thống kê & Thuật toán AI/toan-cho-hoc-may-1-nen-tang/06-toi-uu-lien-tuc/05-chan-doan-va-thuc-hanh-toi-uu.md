---
id: "toan-hoc-may--34"
title: "Chẩn đoán và thực hành tối ưu"
description: "Bạn sẽ chẩn đoán quá trình tối ưu qua hàm mục tiêu, điểm khởi tạo, tốc độ học, đường cong hội tụ và ràng buộc."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["toi-uu", "gradient-descent", "ham-loi", "chan-doan"]
objectives:
  - "Giải thích ảnh hưởng của điểm khởi tạo và tốc độ học lên quá trình giảm gradient."
  - "So sánh cực tiểu cục bộ với cực tiểu toàn cục qua hàm một và hai biến."
  - "Đọc đường cong hội tụ và nhận biết dấu hiệu cập nhật bất ổn hoặc chậm."
  - "Vận dụng nhân tử Lagrange để kiểm tra nghiệm tối ưu có ràng buộc và nhận biết giới hạn của giảm gradient."
prerequisites:
  - "Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính"
assessment: true
---

# Chẩn đoán và thực hành tối ưu
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn phân biệt hội tụ thật sự với việc thuật toán chỉ dừng ở một điểm thuận tiện, đồng thời đọc các dấu hiệu từ hàm mục tiêu và đường cong huấn luyện.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong các bài trước, ta đã xây dựng quy tắc giảm gradient, xét kích thước bước, ràng buộc và tính lồi. Khi thực hành, chỉ chạy thuật toán rồi nhìn tham số cuối là chưa đủ: cần biết điểm đó tốt đến đâu và vì sao quá trình đi tới đó. Bài này kết nối các công cụ ấy thành một quy trình chẩn đoán. Ta dùng các hàm nhỏ có thể khảo sát bằng tay để thấy rõ ảnh hưởng của khởi tạo, tốc độ học, hình dạng bề mặt và ràng buộc.

## 2. Mục tiêu học tập

- [ ] Giải thích ảnh hưởng của điểm khởi tạo và tốc độ học lên quá trình giảm gradient.
- [ ] So sánh cực tiểu cục bộ với cực tiểu toàn cục qua hàm một và hai biến.
- [ ] Đọc đường cong hội tụ và nhận biết dấu hiệu cập nhật bất ổn hoặc chậm.
- [ ] Vận dụng nhân tử Lagrange để kiểm tra nghiệm tối ưu có ràng buộc và nhận biết giới hạn của giảm gradient.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính](./04-tap-loi-ham-loi-doi-ngau-va-quy-hoach-tuyen-tinh.md). Cần nhớ rằng gradient chỉ hướng tăng nhanh nhất tại điểm hiện tại; bước giảm gradient đi theo chiều ngược lại. Với bài toán lồi, mọi cực tiểu cục bộ cũng là cực tiểu toàn cục, nhưng điều đó không đúng nói chung với hàm không lồi.

## 4. Thử đoán trước

1. Nếu hai lần chạy cùng một thuật toán bắt đầu ở hai phía khác nhau của một hàm có nhiều “lòng chảo”, chúng có nhất thiết tới cùng một nghiệm không?
2. Một đường cong mất mát dao động lên xuống mạnh thường gợi ý điều gì về tốc độ học?
3. Nghiệm tốt nhất không ràng buộc có thể bị loại khỏi miền khả thi không?

## 5. Kiến thức cốt lõi

### 5.1. Cực tiểu cục bộ và toàn cục

Điểm $x^*$ là **cực tiểu cục bộ** (local minimum) nếu trong một vùng quanh nó, không có điểm nào cho giá trị hàm nhỏ hơn. Nó là **cực tiểu toàn cục** (global minimum) nếu không có điểm nào trong toàn miền cho giá trị nhỏ hơn. Mọi cực tiểu toàn cục đều là cực tiểu cục bộ (nếu miền có lân cận phù hợp), nhưng chiều ngược lại không đúng.

Giả sử $f(x)=(x^2-1)^2$. Hai điểm $x=-1$ và $x=1$ đều cho giá trị thấp nhất bằng $0$, còn $x=0$ là một cực đại. Nếu sửa hàm thành $f(x)=(x^2-1)^2+0.2x$, hai đáy không còn ngang nhau: một đáy có giá trị thấp hơn và là toàn cục, đáy kia vẫn có thể là cực tiểu cục bộ. Khởi tạo quyết định thuật toán đi vào vùng hút nào.

### 5.2. Bề mặt hai biến và điểm khởi tạo

Với $f(x,y)$, ta không chỉ có các đáy mà còn có sống núi, yên ngựa và vùng phẳng. Ví dụ minh họa: $f(x,y)=x^2+4y^2$ có một đáy tại $(0,0)$; các đường đồng mức là elip. Hàm $g(x,y)=x^2-y^2$ lại có điểm dừng $(0,0)$ nhưng tăng theo hướng $x$ và giảm theo hướng $y$, nên đó là điểm yên ngựa, không phải cực tiểu.

Điểm khởi tạo $z_0$ xác định đường đi của thuật toán. Trên hàm không lồi, các khởi tạo khác nhau có thể dẫn tới các cực tiểu cục bộ khác nhau. Trong không gian nhiều chiều, có thể còn những vùng gradient rất nhỏ mà thuật toán tiến triển chậm, dù chưa đạt nghiệm tốt.

### 5.3. Tốc độ học và dấu hiệu hội tụ

**Tốc độ học** (learning rate), thường ký hiệu $gamma$, điều khiển độ dài mỗi bước: $x_{k+1}=x_k-gamma
abla f(x_k)$. Bước quá nhỏ khiến tiến triển chậm; quá lớn có thể vượt qua đáy, dao động hoặc làm giá trị hàm tăng liên tiếp. Với bài toán cong khác nhau theo từng hướng, một tốc độ học phù hợp cho hướng này có thể quá lớn hoặc quá nhỏ ở hướng khác.

**Đường cong hội tụ** (convergence curve) thường vẽ giá trị hàm mất mát theo số vòng lặp. Đường giảm đều cho thấy tiến triển; đường gần phẳng có thể là đã hội tụ hoặc mắc ở vùng gradient nhỏ; đường dao động lớn hoặc tăng vọt báo hiệu cần kiểm tra tốc độ học, dữ liệu hoặc phép tính gradient. Chỉ nhìn đường mất mát không chứng minh đã tìm được cực tiểu toàn cục.

| Quan sát | Diễn giải có thể có | Việc nên kiểm tra |
|---|---|---|
| Giảm đều nhưng rất chậm | Bước nhỏ, hoặc bài toán điều kiện kém | Tốc độ học, độ cong theo các hướng |
| Dao động quanh mức thấp | Bước lớn hoặc gradient nhiễu | Giảm tốc độ học, xem cỡ lô |
| Tăng mạnh hoặc thành giá trị không hữu hạn | Bước quá lớn, lỗi số hoặc gradient sai | Kiểm tra gradient và thang đo |
| Phẳng ở mức chưa mong muốn | Kẹt vùng yên ngựa, cực tiểu cục bộ hoặc vùng phẳng | Thử điểm khởi tạo khác, xem gradient |

### 5.4. Ràng buộc và điều kiện Lagrange

Với ràng buộc đẳng thức $h(x,y)=0$, tại nghiệm tối ưu trơn nằm trên biên, gradient của mục tiêu thường song song với gradient ràng buộc. Ta tìm ứng viên bằng $
abla f=lambda
abla h$, cùng với $h=0$. Đây là điều kiện cần, không tự động bảo đảm cực tiểu; phải so sánh giá trị mục tiêu ở các ứng viên và xét điều kiện miền.

Với bất đẳng thức, nghiệm có thể nằm bên trong miền (ràng buộc không hoạt động) hoặc trên biên (ràng buộc hoạt động). Nhân tử Lagrange tương ứng với ràng buộc bất đẳng thức phải không âm theo quy ước $g(x)leq 0$; ở nghiệm, nhân tử của ràng buộc không hoạt động bằng không. Các điều kiện này giúp kiểm tra nghiệm, nhưng cần thận trọng khi hàm không lồi hoặc điểm không trơn.

### 5.5. Tính lồi và giới hạn của giảm gradient

Hàm lồi có đồ thị nằm dưới mọi dây nối hai điểm trên đồ thị. Với hàm khả vi, có thể kiểm tra bằng bất đẳng thức tiếp tuyến $f(y)ge f(x)+
abla f(x)^\top(y-x)$. Nếu khả vi hai lần, Hessian nửa xác định dương trên miền là điều kiện tương đương. Ví dụ minh họa: $x^2+4y^2$ lồi; còn $x^2-y^2$ không lồi vì có hướng cong âm.

Giảm gradient là phương pháp cục bộ: nó sử dụng thông tin tại vị trí hiện tại. Với hàm không lồi, nó có thể dừng ở cực tiểu cục bộ; gần yên ngựa, gradient có thể yếu theo nhiều hướng và mạnh theo hướng khác. Với hàm lồi, tính lồi loại bỏ cực tiểu cục bộ kém hơn toàn cục, nhưng vẫn không đảm bảo tốc độ nhanh nếu điều kiện kém hay tốc độ học không phù hợp.

## 6. Giải thích chi tiết

Một chẩn đoán có ích kết hợp ba thứ: hình dạng mục tiêu, quy tắc cập nhật và lịch sử giá trị hàm. Hình dạng cho biết có thể tồn tại nhiều nghiệm; khởi tạo cho biết thuật toán bắt đầu ở đâu; đường cong cho biết các bước thực tế đang làm gì. Vì vậy, kết quả một lần chạy không đủ để kết luận rằng bài toán đã được giải tốt.

Giả sử ta tối ưu hàm có hai lòng chảo, một lòng chảo nông gần điểm bắt đầu và một lòng chảo sâu hơn ở xa. Gradient tại mỗi bước chỉ chỉ hướng giảm gần nhất. Nó không có thông tin toàn cục để “biết” lòng chảo xa sâu hơn. Chạy lại với vài khởi tạo là một cách chẩn đoán; nếu các kết quả khác nhau, đó là bằng chứng bài toán nhạy với khởi tạo, không phải bằng chứng tự thân rằng một lần chạy bị lỗi.

> [!TIP] Đọc đường cong
> Đừng chỉ nhìn điểm cuối. Quan sát cả xu hướng, dao động và mức độ giảm giữa các vòng; nếu có thể, ghi thêm độ lớn gradient và mức vi phạm ràng buộc.

Tốc độ học cố định cũng có giới hạn. Nếu giảm nó quá mạnh, thuật toán có thể trông ổn định nhưng tiến rất chậm. Nếu tăng để đi nhanh, nó có thể nhảy qua đáy. Trong thực hành, nên phân biệt “giá trị hàm thấp” với “tham số đã ổn định”, và xác định tiêu chí dừng trước khi diễn giải kết quả.

> [!WARNING] Điểm dừng chưa đủ
> Gradient bằng không chỉ xác định điểm dừng. Điểm đó có thể là cực tiểu, cực đại hoặc yên ngựa; cần xét độ cong, lân cận và ràng buộc.

Với ràng buộc, nghiệm không ràng buộc có thể không khả thi. Ví dụ miền khả thi là đường tròn, còn đáy tự do ở ngoài đường tròn; nghiệm có ràng buộc khi đó có thể nằm trên biên. Điều kiện Lagrange tìm các ứng viên trên biên bằng cách cân bằng hướng giảm mục tiêu với hướng bị ràng buộc chặn lại. Sau đó vẫn phải kiểm tra ứng viên có thỏa ràng buộc và có giá trị tốt nhất hay không.

## 7. Ví dụ minh họa

Giả sử ta muốn giảm $f(x)=(x^2-1)^2+0.2x$. Đạo hàm là $f'(x)=4x(x^2-1)+0.2$. Xét các điểm khởi tạo ở vùng gần hai đáy, chẳng hạn $x_0=-1$ và $x_0=1$. Tại $x=-1$, đạo hàm bằng $0.2$, nên bước giảm đầu tiên đi sang trái; tại $x=1$, đạo hàm cũng bằng $0.2$, bước đầu cũng đi sang trái. Tuy nhiên, sau các bước tiếp theo, mỗi quỹ đạo có thể ở trong vùng hút khác nhau.

1. Tính đạo hàm để xác định hướng giảm tại mỗi điểm: cập nhật $x_{k+1}=x_k-gamma f'(x_k)$.
2. Chạy từng khởi tạo với cùng một $gamma$ vừa phải và lưu $f(x_k)$.
3. Vẽ đường cong giá trị hàm theo vòng lặp. Nếu dao động mạnh, thử giảm $gamma$; nếu giảm đều nhưng rất chậm, thử tăng vừa phải.
4. So sánh nghiệm cuối và giá trị hàm. Nghiệm có giá trị nhỏ hơn là tốt hơn trong hai kết quả, nhưng muốn khẳng định toàn cục cần phân tích hàm hoặc kiểm tra đầy đủ các ứng viên.

Lý do ví dụ này hữu ích là nó tách hai câu hỏi: thuật toán có giảm được hàm không, và nó có tìm đúng đáy tốt nhất không. Đường cong trả lời phần nào câu đầu; phân tích cấu trúc hàm và so sánh nghiệm trả lời phần hai.

## 8. Thực hành

Xét $q(x,y)=x^2+4y^2$ và $r(x,y)=x^2-y^2$. Đồng thời, xét bài toán tối thiểu hóa $x^2+y^2$ với ràng buộc $x+y=1$.

- [ ] Xác định hàm nào lồi và nêu căn cứ bằng độ cong.
- [ ] Chỉ ra điểm dừng của $r$ tại gốc là loại điểm gì.
- [ ] Với ràng buộc, lập phương trình Lagrange và tìm nghiệm ứng viên.
- [ ] Nêu hai dấu hiệu trên đường cong mất mát cho thấy tốc độ học có thể không phù hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$q$ lồi vì Hessian là ma trận chéo có phần tử dương $2,8$. $r$ có Hessian chéo $2,-2$, nên không lồi; gốc là điểm yên ngựa vì tăng theo hướng $x$ và giảm theo hướng $y$. Với $f=x^2+y^2$ và $h=x+y-1=0$, điều kiện Lagrange cho $(2x,2y)=\lambda(1,1)$, suy ra $x=y$; kết hợp ràng buộc được $x=y=1/2$. Dao động mạnh hoặc giá trị hàm tăng vọt có thể báo bước quá lớn; giảm rất chậm có thể báo bước quá nhỏ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm dừng với cực tiểu** — đạo hàm hoặc gradient bằng không chưa đủ; cần xét độ cong và lân cận.
- **Nhầm cực tiểu cục bộ với toàn cục** — so sánh trong một vùng khác với so sánh trên toàn miền.
- **Nhầm đường cong phẳng với hội tụ tốt** — thuật toán có thể đang ở vùng yên ngựa hoặc vùng phẳng kém mong muốn.
- **Nhầm nghiệm không ràng buộc với nghiệm khả thi** — luôn thế nghiệm vào mọi điều kiện đã cho.

## 10. Giải thích bằng lời của bạn

1. Vì sao cùng một hàm không lồi có thể cho kết quả khác nhau khi đổi điểm khởi tạo?
2. Tốc độ học quá nhỏ và quá lớn thường để lại dấu hiệu nào trên đường cong hội tụ?
3. Vì sao gradient bằng không chưa chứng minh một điểm là cực tiểu?
4. Điều kiện Lagrange giúp tìm ứng viên có ràng buộc như thế nào, và vì sao vẫn cần kiểm tra thêm?

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào phân biệt chính xác cực tiểu toàn cục với cực tiểu cục bộ?

A. Cực tiểu toàn cục có gradient bằng không, còn cực tiểu cục bộ thì không.  
B. Cực tiểu toàn cục có giá trị không lớn hơn mọi điểm trong miền; cực tiểu cục bộ chỉ cần tối ưu trong một vùng lân cận.  
C. Cực tiểu cục bộ luôn có giá trị nhỏ hơn mọi điểm ở xa.  
D. Hai khái niệm luôn trùng nhau với mọi hàm khả vi.  

**Đáp án:** B. **Giải thích:** Toàn cục so sánh trên toàn miền, còn cục bộ chỉ so sánh quanh điểm đó; gradient bằng không không phân loại được điểm.

### Câu 2

Với giảm gradient $x_{k+1}=x_k-\gamma\nabla f(x_k)$, dấu hiệu nào thường gợi ý tốc độ học quá lớn?

A. Giá trị hàm giảm đều và bước cập nhật nhỏ dần.  
B. Giá trị hàm giữ nguyên vì đã tới nghiệm chính xác.  
C. Giá trị hàm dao động mạnh hoặc tăng vọt sau cập nhật.  
D. Mọi khởi tạo đều cho cùng một đường đi.  

**Đáp án:** C. **Giải thích:** Bước lớn có thể vượt qua đáy và làm cập nhật mất ổn định; các lựa chọn khác không phải dấu hiệu đặc trưng đó.

### Câu 3

Xét $s(x,y)=x^2-y^2$. Điểm $(0,0)$ là gì?

A. Điểm yên ngựa vì hàm cong lên theo $x$ và cong xuống theo $y$.  
B. Cực tiểu toàn cục vì giá trị tại đó bằng không.  
C. Cực đại toàn cục vì gradient tại đó bằng không.  
D. Cực tiểu cục bộ vì Hessian có vết bằng không.  

**Đáp án:** A. **Giải thích:** Theo hướng trục $x$, giá trị tăng từ gốc; theo hướng trục $y$, giá trị giảm, nên gốc là yên ngựa.

### Câu 4

Một người tối ưu nhận thấy hai khởi tạo khác nhau cho hai nghiệm cuối có giá trị hàm khác nhau. Kết luận nào phù hợp nhất?

A. Ít nhất một lần chạy chắc chắn tính sai gradient.  
B. Hai nghiệm cuối bắt buộc đều là cực tiểu toàn cục.  
C. Giá trị hàm khác nhau chứng minh tốc độ học giống nhau là không hợp lệ.  
D. Bài toán có thể không lồi và thuật toán có thể bị hút vào các cực tiểu cục bộ khác nhau.  

**Đáp án:** D. **Giải thích:** Với hàm không lồi, điểm bắt đầu có thể quyết định vùng hút; vẫn nên kiểm tra gradient và tiêu chí dừng nhưng không thể kết luận lỗi chỉ từ hai kết quả.

### Câu 5

Trong bài toán tối thiểu hóa $f(x)$ với ràng buộc bất đẳng thức $g(x)\leq 0$, các nhân tử Lagrange gắn với ràng buộc thường phải thỏa điều kiện nào? (chọn nhiều)

A. Không âm.  
B. Bằng một ở mọi nghiệm.  
C. Bằng không nếu ràng buộc không hoạt động tại nghiệm.  
D. Luôn âm khi nghiệm nằm trên biên.  

**Đáp án:** A, C. **Giải thích:** Theo quy ước $g\leq0$, nhân tử bất đẳng thức không âm; điều kiện bổ sung yêu cầu nhân tử bằng không khi ràng buộc không hoạt động.

### Câu 6

Đúng hay sai: Với hàm lồi, mọi cực tiểu cục bộ đều là cực tiểu toàn cục, nhưng điều đó không tự động bảo đảm giảm gradient hội tụ nhanh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tính lồi bảo đảm tính chất toàn cục của cực tiểu; tốc độ còn phụ thuộc độ cong, điều kiện bài toán và cách chọn bước.

### Câu 7

Vì sao cần xem cả đường cong hội tụ và tính khả thi của nghiệm khi chẩn đoán một bài toán tối ưu có ràng buộc?

**Đáp án:** Đường cong cho biết giá trị mục tiêu tiến triển ra sao nhưng không chứng minh nghiệm là tốt nhất. Ta còn phải kiểm tra nghiệm cuối có thỏa các ràng buộc hay không và so sánh với các ứng viên phù hợp.

## 12. Tóm tắt kiến thức

- Cực tiểu cục bộ chỉ tốt trong lân cận; cực tiểu toàn cục tốt nhất trên toàn miền.
- Khởi tạo quan trọng với hàm không lồi vì gradient là thông tin cục bộ.
- Tốc độ học quá nhỏ làm chậm; quá lớn có thể gây dao động hoặc phân kỳ.
- Đường cong hội tụ cần được đọc cùng gradient, cấu trúc hàm và điều kiện ràng buộc.
- Nhân tử Lagrange tìm ứng viên trên biên; điểm dừng và nghiệm ứng viên đều cần được kiểm tra.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Convex Optimization

## 14. Bài học tiếp theo

Học tiếp [Ôn tập: Tối ưu liên tục](./06-on-tap-toi-uu-lien-tuc.md) để hệ thống hóa các khái niệm và kiểm tra khả năng vận dụng.
