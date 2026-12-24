---
id: "diff--06"
title: "Ôn tập: Nền tảng mô hình khuếch tán"
description: "Hệ thống hóa nền tảng DDPM và tự kiểm tra khả năng giải thích, so sánh các quá trình khuếch tán và lấy mẫu."
order: 6
duration: 30
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "ddpm", "on-tap"]
objectives:
  - "Giải thích được quá trình khuếch tán tiến và quá trình ngược bằng sơ đồ xác suất."
  - "Diễn giải được lịch nhiễu, phép lấy mẫu trực tiếp và mục tiêu dự đoán nhiễu của DDPM."
  - "So sánh được DDPM với DDIM và mô hình GAN về cách sinh mẫu cùng ưu, nhược điểm."
  - "Vận dụng kiến thức để chọn cách diễn giải đúng trong các tình huống huấn luyện và lấy mẫu."
prerequisites:
  - "Lấy mẫu với DDPM và DDIM"
assessment: true
---

# Ôn tập: Nền tảng mô hình khuếch tán

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý từ dữ liệu sạch đến ảnh sinh, tập trung vào quá trình tiến, quá trình ngược, huấn luyện và lấy mẫu. Nắm được mối liên hệ giữa chúng giúp bạn đọc công thức DDPM và phân biệt lựa chọn mô hình khi sinh ảnh.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Trong module, ta bắt đầu từ một ảnh thật $x_0$, thêm nhiễu theo nhiều bước để tạo ra $x_t$, rồi học cách đi ngược từ nhiễu về dữ liệu có cấu trúc. Hai chiều này có vai trò khác nhau: chiều tiến được quy định sẵn bằng lịch nhiễu; chiều ngược cần một mạng nơ-ron xấp xỉ vì ta không biết trực tiếp cách khôi phục từng ảnh.

DDPM mô tả các trạng thái bằng chuỗi Markov. Ở mỗi bước tiến, trạng thái mới chỉ phụ thuộc trạng thái ngay trước đó. Trong huấn luyện, ta có thể lấy một ảnh, chọn thời điểm $t$ và tạo phiên bản nhiễu ở thời điểm ấy để mạng học dự đoán nhiễu. Khi sinh, mô hình bắt đầu từ nhiễu Gaussian rồi lặp nhiều lần khử nhiễu. Điều này thường tạo mẫu chất lượng cao, nhưng nhiều lượt chạy mạng làm quá trình sinh tuần tự và chậm hơn cách sinh một lượt như GAN. DDIM là một lựa chọn lấy mẫu với đường đi khác, có thể dùng ít bước lấy mẫu hơn trong một số thiết lập.

Bài ôn tập giúp bạn nối các công thức và trực giác thành một quy trình, đồng thời nhận ra các nhầm lẫn thường gặp. Phần câu hỏi kiểm tra cả định nghĩa, phép tính nhỏ và cách giải thích tình huống.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích được vì sao quá trình tiến cố định còn quá trình ngược phải học.
- [ ] Viết và diễn giải được công thức lấy mẫu $x_t$ trực tiếp từ $x_0$.
- [ ] So sánh được dự đoán nhiễu với dự đoán trung bình trong tham số hóa mô hình ngược.
- [ ] Chọn và giải thích được phương pháp lấy mẫu phù hợp với yêu cầu về tốc độ và chất lượng.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên xem lại [Mô hình khuếch tán hoạt động thế nào](./01-mo-hinh-khuech-tan-hoat-dong-the-nao.md) để nhớ bức tranh sinh dữ liệu, [Quá trình khuếch tán tiến](./02-qua-trinh-khuech-tan-tien.md) để ôn lịch nhiễu và [Quá trình khuếch tán ngược](./03-qua-trinh-khuech-tan-nguoc.md) để ôn phân phối chuyển tiếp cần học. Phần huấn luyện được trình bày trong [Huấn luyện mô hình: hàm mất mát đơn giản hóa](./04-huan-luyen-mo-hinh-ham-mat-mat-don-gian-hoa.md). Bài liền trước là [Lấy mẫu với DDPM và DDIM](./05-lay-mau-voi-ddpm-va-ddim.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu sạch x0"] --> B["Khuếch tán tiến Q"]
B --> C["Lịch nhiễu beta_t"]
C --> D["Trạng thái nhiễu x_t"]
D --> E["Mạng dự đoán epsilon"]
E --> F["Phân phối ngược P_theta"]
F --> G["Lấy mẫu DDPM hoặc DDIM"]
G --> H["Dữ liệu sinh x0"]
```

Đường từ $x_0$ đến $x_t$ được xác định bởi $Q$ và lịch $\beta_t$. Với $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$, ta có thể lấy mẫu trực tiếp: $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$, trong đó $\epsilon\sim\mathcal{N}(0,I)$. Công thức này cho phép huấn luyện ở một thời điểm được chọn mà không cần chạy tuần tự từ đầu. Mạng nhận $x_t$ và $t$, dự đoán nhiễu; dự đoán ấy được dùng để xác định bước chuyển ngược. Cuối cùng, bộ lấy mẫu lặp qua các bước đã chọn để tạo dữ liệu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **diffusion model** (mô hình khuếch tán) | Mô hình sinh dữ liệu bằng cách làm nhiễu dữ liệu dần và học quá trình đảo ngược để tạo dữ liệu có cấu trúc. | Bắt đầu từ nhiễu Gaussian rồi khôi phục thành ảnh. |
| **forward process** (quá trình khuếch tán tiến) | Chuỗi Markov cố định thêm nhiễu Gaussian theo lịch, làm tín hiệu dữ liệu suy giảm. | Ảnh rõ dần trở nên khó nhận diện qua các bước. |
| **reverse process** (quá trình khuếch tán ngược) | Chuỗi chuyển tiếp có tham số học, ước lượng cách đi từ trạng thái nhiễu về trạng thái ít nhiễu hơn. | Mạng dùng $x_t$ và $t$ để đề xuất $x_{t-1}$. |
| **Markov process** (quá trình Markov) | Quá trình trong đó trạng thái kế tiếp phụ thuộc trạng thái hiện tại, không cần giữ toàn bộ lịch sử trước đó. | $Q(x_t\mid x_{t-1})$ mô tả một bước tiến. |
| **diffusion kernel** (hạt nhân khuếch tán) | Phân phối chuyển tiếp dùng để tạo trạng thái mới có thêm nhiễu. | Gaussian với trung bình $\sqrt{1-\beta_t}x_{t-1}$ và hiệp phương sai $\beta_t I$. |
| **variance schedule** (lịch phương sai) | Dãy giá trị $\beta_t$ điều khiển lượng nhiễu được thêm ở từng bước. | Bước $t$ dùng $\beta_t$ để đặt mức nhiễu. |
| **Gaussian distribution** (phân phối Gaussian) | Phân phối xác suất hình chuông; Gaussian chuẩn đa chiều có trung bình 0 và hiệp phương sai $I$. | $\epsilon\sim\mathcal{N}(0,I)$. |
| **ELBO** (cận dưới biến phân) | Cận dưới của log-likelihood, thường được tối ưu để huấn luyện mô hình biến ẩn. | DDPM tối ưu một biến thể có trọng số của cận này. |
| **KL divergence** (độ phân kỳ Kullback–Leibler) | Đại lượng đo khác biệt có hướng giữa hai phân phối xác suất. | So sánh phân phối ngược với hậu nghiệm tiến có điều kiện. |
| **Monte Carlo** (ước lượng Monte Carlo) | Xấp xỉ một kỳ vọng hoặc tích phân bằng các mẫu ngẫu nhiên. | Dùng mẫu để ước lượng thành phần mục tiêu huấn luyện. |
| **noise prediction** (dự đoán nhiễu) | Tham số hóa trong đó mạng dự đoán $\epsilon$ đã được thêm vào ảnh ở bước $t$. | Tối thiểu hóa $\|\epsilon-\epsilon_\thetaheta(x_t,t)\|^2$. |
| **DDPM** (mô hình khuếch tán xác suất khử nhiễu) | Mô hình khuếch tán dùng chuỗi ngược Gaussian được học và cách lấy mẫu ngược có tính ngẫu nhiên. | Lặp các bước từ $x_T$ về $x_0$. |
| **DDIM** (mô hình khuếch tán ẩn khử nhiễu) | Cách xây dựng đường lấy mẫu thay thế cho DDPM, hỗ trợ lấy mẫu với ít bước trong một số cấu hình. | Dùng một tập thời điểm thưa hơn khi sinh. |
| **GAN** (mạng đối sinh) | Mô hình sinh dựa trên cạnh tranh giữa bộ sinh và bộ phân biệt. | Sinh ảnh không cần chuỗi khử nhiễu dài như diffusion. |
| **positional encoding** (mã hóa vị trí) | Biểu diễn thời điểm thành đặc trưng để mạng có thể tiếp nhận thông tin $t$. | Mã hóa $t$ rồi đưa vào mạng khử nhiễu. |
| **self-attention** (chú ý tự thân) | Cơ chế cho phép các vị trí trong biểu diễn trao đổi thông tin có trọng số. | Các phần của biểu diễn có thể kết hợp ngữ cảnh liên quan. |
| **mode collapse** (sụp đổ chế độ) | Hiện tượng mô hình sinh chỉ bao phủ một phần nhỏ các kiểu dữ liệu có trong tập huấn luyện. | Nhiều đầu ra gần như cùng một kiểu dù dữ liệu đa dạng. |
| **log-likelihood** (log hợp lý) | Logarit của xác suất mà mô hình gán cho dữ liệu quan sát. | Một mục tiêu đánh giá mô hình sinh dựa trên xác suất dữ liệu. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

Câu về công thức lấy mẫu trực tiếp dễ gây nhầm dấu. Hãy tìm công thức trong đó phần dữ liệu gốc có hệ số $\sqrt{\bar{\alpha}_t}$ còn phần nhiễu có hệ số $\sqrt{1-\bar{\alpha}_t}$. Nếu đảo hai hệ số, tại thời điểm ít nhiễu ảnh lại chủ yếu là nhiễu, trái với ý nghĩa tiến trình. Nếu dùng $\beta_t$ thay cho $\bar{\alpha}_t$, đó là nhầm lịch một bước với tích lũy qua các bước.

Câu về vì sao mạng dự đoán nhiễu thường dựa vào phép biến đổi từ trung bình ngược. Công thức $x_t$ biểu diễn trạng thái nhiễu bằng dữ liệu sạch và một nhiễu Gaussian; do đó khi biết $x_t$ cùng thời điểm, dự đoán $\epsilon$ cho phép suy ra thành phần liên quan đến trung bình của bước ngược. Phương án cho rằng mạng không cần thời điểm $t$ sai vì cùng một độ nhiễu đầu vào có cách diễn giải khác nhau tùy mức nhiễu.

Câu so sánh DDPM và DDIM cần tách phương pháp mô hình khỏi cách lấy mẫu. Cả hai gắn với mô hình khử nhiễu, nhưng DDIM cung cấp đường lấy mẫu thay thế có thể thưa hơn. Đáp án cho rằng DDIM là một mô hình GAN hoặc luôn bảo đảm chất lượng cao hơn là quá tuyệt đối; lựa chọn bước và cấu hình ảnh hưởng kết quả.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Tiến và ngược:** tiến thêm nhiễu theo phân phối đã đặt; ngược học phân phối có điều kiện để loại nhiễu dần. Không thể lấy phương trình tiến rồi chỉ đổi thứ tự ký hiệu để có một bộ khử nhiễu chính xác.
- **$\beta_t$ và $\alpha_t$:** $\beta_t$ là mức nhiễu của bước; $\alpha_t=1-\beta_t$ là phần tín hiệu còn lại trong quy tắc chuyển tiếp. $\bar{\alpha}_t$ là tích các $\alpha$ đến thời điểm $t$, không phải một giá trị lịch đơn lẻ.
- **Lấy mẫu tuần tự và lấy mẫu trực tiếp trong huấn luyện:** quá trình sinh thường cần chuỗi bước ngược; trong huấn luyện, công thức đóng cho $q(x_t\mid x_0)$ cho phép tạo $x_t$ trực tiếp.
- **Dự đoán nhiễu và dự đoán ảnh sạch:** đây là các cách tham số hóa khác nhau. Trong DDPM, dự đoán nhiễu là lựa chọn giúp viết mục tiêu đơn giản, nhưng không có nghĩa ảnh sạch không liên quan.
- **ELBO và xác suất chính xác:** ELBO là cận dưới dùng trong tối ưu hóa, không đồng nghĩa mô hình luôn cho log-likelihood cạnh tranh nhất.
- **Chất lượng mẫu và tốc độ:** diffusion có thể tạo mẫu chất lượng cao nhưng việc chạy mạng qua nhiều bước làm sinh tuần tự; không nên kết luận mọi cấu hình đều nhanh hơn GAN.
- **Ổn định và đa dạng:** tránh sụp đổ chế độ là ưu điểm thường được nêu khi so sánh với GAN, nhưng không đảm bảo mỗi mô hình diffusion luôn hoàn hảo hoặc không có lỗi.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Mô tả nào nêu đúng mục tiêu chung của mô hình khuếch tán?

A. Học đảo ngược quá trình làm nhiễu dữ liệu dần để sinh dữ liệu từ nhiễu.  
B. Gán nhãn cố định cho mọi ảnh rồi tra nhãn để tạo ảnh.  
C. Nén mọi ảnh thành một vector duy nhất và sao chép vector đó.  
D. Tối ưu bộ phân biệt để loại ảnh giả khỏi tập huấn luyện.  

**Đáp án:** A. **Giải thích:** Mô hình học quá trình ngược từ nhiễu về dữ liệu. B và D mô tả tác vụ phân loại hoặc GAN; C không mô tả quy trình khuếch tán.

### Câu 2

Ở quá trình khuếch tán tiến, trạng thái $x_t$ được tạo theo cơ chế nào?

A. Nó được lấy độc lập từ ảnh sạch mà không phụ thuộc trạng thái trước.  
B. Nó được lấy theo phân phối chuyển tiếp dựa trên $x_{t-1}$ và lịch nhiễu.  
C. Nó được sinh bởi bộ phân biệt sau khi xem toàn bộ chuỗi tương lai.  
D. Nó luôn bằng ảnh sạch cộng một nhiễu cố định dùng cho mọi ảnh.  

**Đáp án:** B. **Giải thích:** Tiến trình là chuỗi Markov và mỗi bước dùng trạng thái trước cùng lịch nhiễu. A bỏ qua chuỗi; C không thuộc tiến trình; D sai vì nhiễu được lấy ngẫu nhiên.

### Câu 3

Đúng hay sai: Trong chuỗi Markov tiến, phân phối trạng thái kế tiếp chỉ cần trạng thái hiện tại làm điều kiện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tính Markov nói rằng trạng thái kế tiếp phụ thuộc trạng thái hiện tại, không cần toàn bộ các trạng thái trước đó.

### Câu 4

Với $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$, công thức lấy mẫu trực tiếp nào đúng?

A. $x_t=\sqrt{1-\bar{\alpha}_t}x_0+\sqrt{\bar{\alpha}_t}\epsilon$.  
B. $x_t=\sqrt{\beta_t}x_0+\sqrt{1-\beta_t}\epsilon$.  
C. $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$.  
D. $x_t=\bar{\alpha}_t x_0+\beta_t\epsilon$.  

**Đáp án:** C. **Giải thích:** Hệ số tín hiệu tích lũy là $\sqrt{\bar{\alpha}_t}$, còn hệ số nhiễu là $\sqrt{1-\bar{\alpha}_t}$. A đảo hai phần; B chỉ dùng lịch một bước; D thiếu căn bậc hai.

### Câu 5

Giả sử một ảnh sạch được tạo nhiễu tới một thời điểm giữa chuỗi. Cách diễn giải nào phù hợp nhất?

A. Ảnh chắc chắn đã thành nhiễu thuần túy và không còn dấu hiệu nào.  
B. Ảnh có thể còn nhận diện được nhưng đã mất một phần chi tiết do nhiễu.  
C. Ảnh đã được khôi phục chính xác bởi quá trình ngược.  
D. Ảnh không thể có nhiễu vì dữ liệu sạch đã được chọn trước.  

**Đáp án:** B. **Giải thích:** Mức nhiễu tăng dần, nên ở giữa chuỗi tín hiệu có thể còn nhưng suy giảm. A mô tả gần cuối chuỗi; C là quá trình ngược; D nhầm dữ liệu đầu vào với trạng thái nhiễu.

### Câu 6

Vì sao quá trình ngược cần mạng nơ-ron học thay vì chỉ đảo phép tính tiến một cách trực tiếp?

A. Vì quá trình tiến không có phương trình xác suất nào.  
B. Vì quá trình ngược cần ước lượng phân phối có điều kiện từ trạng thái nhiễu.  
C. Vì nhiễu Gaussian không thể được lấy mẫu trên máy tính.  
D. Vì mọi trạng thái tiến đều độc lập với dữ liệu ban đầu.  

**Đáp án:** B. **Giải thích:** Ta đặt được quy luật thêm nhiễu, còn cách khôi phục dữ liệu từ một trạng thái nhiễu cần được ước lượng. A trái với mô tả tiến trình; C sai; D không đúng với chuỗi chuyển tiếp.

### Câu 7

Mạng trong mục tiêu đơn giản hóa DDPM thường được huấn luyện dự đoán thành phần nào?

A. Thời điểm cuối $T$ cho mọi ảnh.  
B. Ma trận đơn vị $I$ trong mọi lần chuyển.  
C. Nhãn lớp do bộ phân biệt tạo ra.  
D. Nhiễu $\epsilon$ đã được dùng để tạo $x_t$.  

**Đáp án:** D. **Giải thích:** Mạng $\epsilon_\thetaheta(x_t,t)$ dự đoán nhiễu, với mục tiêu bình phương sai khác giữa nhiễu thật và nhiễu dự đoán. Các lựa chọn khác không phải mục tiêu huấn luyện DDPM.

### Câu 8

Đặc điểm nào phù hợp với lịch phương sai $\beta_t$ trong DDPM?

A. Nó quy định lượng nhiễu của từng bước và có thể được xem là siêu tham số cố định.  
B. Nó là điểm ảnh sạch mà mạng phải tái tạo ở mọi thời điểm.  
C. Nó là số lượng mạng nơ-ron riêng cần tạo cho mỗi bước thời gian.  
D. Nó là xác suất cuối cùng của toàn bộ tập dữ liệu.  

**Đáp án:** A. **Giải thích:** $\beta_t$ điều khiển nhiễu được thêm ở bước $t$; trong thiết lập DDPM được nêu, lịch có thể cố định. B, C, D lẫn lịch nhiễu với đầu ra hay đại lượng khác.

### Câu 9

Chọn các nhận định đúng về huấn luyện DDPM (chọn nhiều).

A. Có thể chọn ngẫu nhiên thời điểm $t$ và lấy mẫu $x_t$ trực tiếp khi biết $x_0$.  
B. ELBO là cận dưới biến phân dùng để xây dựng mục tiêu huấn luyện.  
C. KL divergence chỉ dùng để so sánh ảnh RGB theo từng điểm ảnh, không so sánh phân phối.  
D. Các hạng Gaussian có thể được so sánh bằng KL divergence dạng tính được.  

**Đáp án:** A, B, D. **Giải thích:** Công thức đóng cho phép lấy $x_t$ trực tiếp; ELBO là cận dưới; KL so sánh phân phối Gaussian có thể tính dạng đóng. C mô tả sai bản chất KL.

### Câu 10

Điểm khác biệt nào mô tả đúng DDIM so với cách lấy mẫu DDPM cơ bản?

A. DDIM thay mạng khử nhiễu bằng bộ phân biệt của GAN.  
B. DDIM bỏ hoàn toàn điều kiện về trạng thái nhiễu.  
C. DDIM cung cấp một đường lấy mẫu khác và có thể giảm số bước lấy mẫu.  
D. DDIM luôn tạo ảnh tốt hơn trong mọi cấu hình.  

**Đáp án:** C. **Giải thích:** DDIM là cách lấy mẫu thay thế, thường được dùng với các bước thưa hơn. A và B không đúng; D khẳng định quá mức vì chất lượng phụ thuộc cấu hình.

### Câu 11

Giả sử nhóm nghiên cứu muốn mạng dùng chung xử lý nhiều thời điểm nhiễu. Vì sao đưa thông tin thời gian vào mạng là hữu ích?

A. Để mạng nhận biết mức nhiễu hiện tại và điều chỉnh dự đoán theo $t$.  
B. Để thay lịch nhiễu bằng nhãn lớp ảnh.  
C. Để loại bỏ nhu cầu nhận trạng thái $x_t$.  
D. Để đảm bảo mỗi thời điểm cần một mạng riêng hoàn toàn độc lập.  

**Đáp án:** A. **Giải thích:** $t$ cho mạng biết vị trí trong tiến trình để dự đoán phù hợp. B và C thay nhầm đầu vào; D đi ngược mục tiêu dùng chung mạng.

### Câu 12

Đúng hay sai: Kết quả mẫu chất lượng cao đồng nghĩa diffusion luôn là mô hình tốt nhất để đánh giá chính xác $P(x)$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chất lượng mẫu và khả năng đánh giá likelihood là các tiêu chí khác nhau. DDPM có thể tạo mẫu chất lượng cao nhưng không nhất thiết cạnh tranh về log-likelihood.

### Câu 13

Nêu ngắn gọn một lợi thế và một hạn chế của mô hình khuếch tán khi so sánh với GAN.

**Đáp án:** Mô hình khuếch tán có thể sinh ảnh chất lượng cao và thường tránh hiện tượng sụp đổ chế độ. Hạn chế là quá trình sinh tuần tự qua nhiều bước nên có thể chậm và tốn tài nguyên tính toán.

### Câu 14

Giải thích vì sao tối ưu ELBO không đồng nghĩa với việc mô hình đã tối ưu mọi tiêu chí sinh ảnh.

**Đáp án:** ELBO là một cận dưới liên quan đến log-likelihood và là mục tiêu huấn luyện xác suất. Chất lượng cảm nhận của mẫu, độ đa dạng và tốc độ lấy mẫu là các tiêu chí khác, nên cần được xem xét riêng.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Mô hình khuếch tán thêm nhiễu theo tiến trình cố định và học chuỗi ngược để sinh dữ liệu.
- Tiến trình tiến là Markov; lịch $\beta_t$ điều khiển lượng nhiễu mỗi bước.
- Với $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$, có thể lấy $x_t$ trực tiếp từ $x_0$ và nhiễu Gaussian.
- DDPM thường huấn luyện mạng dự đoán nhiễu, dùng mục tiêu bình phương sai khác đơn giản hóa từ bài toán biến phân.
- ELBO, KL divergence và ước lượng Monte Carlo là các khái niệm quan trọng khi diễn giải mục tiêu huấn luyện.
- Lấy mẫu DDPM có tính tuần tự; DDIM cung cấp đường lấy mẫu thay thế có thể dùng ít bước hơn.
- Chất lượng mẫu, log-likelihood, tốc độ và độ đa dạng là các tiêu chí cần phân biệt khi đánh giá mô hình.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là thực hành sinh ảnh bằng thư viện diffusers và so sánh với GAN).

Tiếp theo, học cách xây dựng mạng khử nhiễu và đưa thời điểm vào mạng trong [Mạng khử nhiễu và mã hóa bước thời gian](../02-cai-tien-va-ung-dung/01-mang-khu-nhieu-va-ma-hoa-buoc-thoi-gian.md).
