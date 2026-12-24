---
id: "mathai--24"
title: "Ôn tập: Bài toán xác suất và thống kê"
description: "Hệ thống hóa cách đếm, mô hình hóa biến ngẫu nhiên, tính xác suất và đọc quan hệ giữa các biến để giải thích dữ liệu thận trọng."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "biến-ngẫu-nhiên", "tương-quan"]
objectives:
  - "Phân biệt quy tắc cộng, quy tắc nhân và tổ hợp khi đếm kết quả."
  - "Tính xác suất có điều kiện và xác suất của hợp hoặc giao sự kiện trong tình huống phù hợp."
  - "Giải thích kỳ vọng, phương sai, phân phối và tương quan bằng ngôn ngữ thực tế."
  - "Nhận diện giới hạn của kết luận nhân quả và các điều kiện của phép biến đổi tuyến tính."
prerequisites:
  - "Tương quan, nhân quả và dữ liệu thực tế"
assessment: true
---

# Ôn tập: Bài toán xác suất và thống kê

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối cách đếm và xác suất với biến ngẫu nhiên, phân phối, độ biến thiên và tương quan. Bạn sẽ luyện chọn mô hình phù hợp trước khi tính, rồi diễn giải kết quả mà không suy diễn quá mức.

## 1. Tổng quan

Module này đưa các công cụ toán học vào những tình huống có nhiều khả năng xảy ra: chọn người, phân nhóm, đo kết quả hoặc quan sát hai đặc điểm cùng thay đổi. Ta bắt đầu bằng việc xác định không gian kết quả và cách đếm, rồi mô tả kết quả bằng biến ngẫu nhiên và phân phối. Kỳ vọng tóm tắt mức trung bình dài hạn; phương sai mô tả độ phân tán quanh mức đó.

Khi dữ liệu được thu thập, lấy mẫu và sai số chuẩn giúp phân biệt biến động của mẫu với điều ta muốn hiểu về tổng thể. Tương quan mô tả mức độ hai đại lượng biến thiên cùng nhau, nhưng tự nó không chứng minh quan hệ nhân quả. Các bài trước đã giới thiệu những mảnh ghép này; bài ôn tập giúp chọn đúng công cụ và phát hiện giả định đang dùng. Phần sau module sẽ chuyển sang suy luận thống kê thực hành.

## 2. Mục tiêu học tập

- [ ] Phân biệt khi nào dùng quy tắc cộng, quy tắc nhân và tổ hợp.
- [ ] Tính xác suất bằng cách đếm, dùng biến cố bù hoặc điều kiện.
- [ ] Diễn giải phân phối, kỳ vọng, phương sai và tương quan.
- [ ] Nêu được vì sao tương quan không đủ để kết luận nhân quả và vì sao phải kiểm tra thiết kế dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên](./01-bai-toan-dem-co-rang-buoc-xac-suat-nhieu-buoc-va.md) để ôn việc phân chia trường hợp, rút nhiều lần và biểu diễn kết quả bằng biến ngẫu nhiên. [Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến](./02-ky-vong-phuong-sai-phan-phoi-thuong-gap-va-quan-he.md) nhắc lại các đại lượng mô tả và cách nghĩ về hai biến.

[Bài trước: Tương quan, nhân quả và dữ liệu thực tế](./03-tuong-quan-nhan-qua-va-du-lieu-thuc-te.md) là điểm tựa cho phần diễn giải dữ liệu. Bạn cũng cần thoải mái với phân số, phần trăm, phép nhân và cách đọc một bảng nhỏ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Không gian kết quả"] --> B["Đếm kết quả"]
B --> C["Xác suất và điều kiện"]
C --> D["Biến ngẫu nhiên"]
D --> E["Phân phối"]
E --> F["Kỳ vọng và phương sai"]
F --> G["Lấy mẫu và sai số chuẩn"]
G --> H["Tương quan"]
H --> I["Diễn giải nhân quả"]
```

Không gian kết quả cho biết điều gì có thể xảy ra; quy tắc đếm giúp xác định có bao nhiêu kết quả phù hợp. Xác suất gắn mức độ khả dĩ với biến cố, còn xác suất có điều kiện cập nhật mức đó khi đã biết thêm thông tin. Biến ngẫu nhiên và phân phối chuyển kết quả thành mô tả định lượng. Cuối cùng, thống kê mẫu và tương quan hỗ trợ đọc dữ liệu, nhưng kết luận nhân quả cần thêm lập luận về thiết kế và yếu tố gây nhiễu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **sample space** (không gian mẫu) | Tập hợp tất cả kết quả có thể có của một phép thử. | Khi rút một thẻ được đánh số từ 1 đến 9, các số đó tạo thành không gian mẫu. |
| **event** (biến cố) | Tập con của không gian mẫu gồm những kết quả ta quan tâm. | Biến cố “số rút được là chẵn” gồm các kết quả chẵn trong không gian mẫu. |
| **independent events** (biến cố độc lập) | Hai biến cố độc lập nếu việc biết biến cố này xảy ra không làm đổi xác suất biến cố kia; tương đương $P(A\cap B)=P(A)P(B)$. | Hai lượt thử độc lập theo mô hình đã cho có xác suất cùng thành công bằng tích hai xác suất thành công. |
| **conditional probability** (xác suất có điều kiện) | Xác suất của $A$ khi đã biết $B$ xảy ra: $P(A\mid B)=P(A\cap B)/P(B)$ với $P(B)>0$. | Khi biết tổng hai mặt xúc xắc là chẵn, xét các kết quả chẵn làm không gian điều kiện. |
| **random variable** (biến ngẫu nhiên) | Quy tắc gán một giá trị số cho mỗi kết quả của phép thử ngẫu nhiên. | $X$ có thể là số người cần cấp cứu trong một khoảng thời gian đã xác định. |
| **probability distribution** (phân phối xác suất) | Mô tả các giá trị biến ngẫu nhiên có thể nhận và xác suất tương ứng. | Bảng số người cần cấp cứu cùng xác suất của từng số là một phân phối. |
| **expected value** (kỳ vọng) | Trung bình có trọng số theo xác suất của biến ngẫu nhiên; không nhất thiết là kết quả sẽ xuất hiện trong một lần thử. | Kỳ vọng số lần thành công trong nhiều lần lặp mô tả mức trung bình dài hạn. |
| **variance** (phương sai) | Trung bình có trọng số của bình phương độ lệch so với kỳ vọng; đo độ phân tán. | Hai phân phối cùng kỳ vọng có thể khác phương sai nếu một phân phối trải rộng hơn. |
| **standard error** (sai số chuẩn) | Độ lệch chuẩn của phân phối lấy mẫu của một thống kê; thể hiện độ biến động do lấy mẫu. | Sai số chuẩn của trung bình mẫu mô tả trung bình mẫu dao động ra sao giữa các mẫu. |
| **correlation** (tương quan) | Thước đo mức độ và chiều hướng hai biến biến thiên tuyến tính cùng nhau; không tự xác lập nguyên nhân. | Tương quan dương nghĩa là các giá trị cao của biến này có xu hướng đi cùng giá trị cao của biến kia. |
| **causation** (quan hệ nhân quả) | Quan hệ trong đó thay đổi ở một yếu tố tạo ra thay đổi ở kết quả, theo một lập luận nhân quả có căn cứ. | Muốn nói một can thiệp gây ra thay đổi, cần loại trừ các giải thích cạnh tranh hợp lý. |
| **linear transformation** (biến đổi tuyến tính) | Ánh xạ biểu diễn bằng phép nhân ma trận với vector, chẳng hạn $y=Ax$; có thể đổi độ dài hoặc hướng vector. | Một ma trận có thể phản chiếu hoặc xoay các điểm trong mặt phẳng. |
| **eigenvector** (vector riêng) và **eigenvalue** (trị riêng) | Vector khác vector không mà khi nhân với ma trận chỉ đổi độ lớn theo hệ số trị riêng, không đổi phương theo nghĩa cùng phương hoặc ngược phương. | Nếu $Av=\lambda v$, thì $v$ là vector riêng và $\lambda$ là trị riêng. |

## 6. Ví dụ minh họa

**Ví dụ 1: Chọn đúng cách đếm.** Giả sử chọn một nhóm $3$ người từ $6$ người, không phân vai. Mỗi nhóm là một tập hợp, nên thứ tự chọn không tạo nhóm mới: số nhóm là $\binom{6}{3}=20$ (tính tay). Nếu ba vị trí được gán nhãn khác nhau, thứ tự gán vị trí có ý nghĩa và số cách là $6\cdot5\cdot4=120$. Nhầm hai tình huống sẽ làm kết quả lệch hệ số $3!$.

**Ví dụ 2: Xác suất “ít nhất một”.** Giả sử hai lần thử độc lập, mỗi lần thành công với xác suất $0.7$ và $0.6$. Xác suất không lần nào thành công là $(1-0.7)(1-0.6)=0.12$; do đó xác suất ít nhất một lần thành công là $1-0.12=0.88$ (tính tay). Cộng trực tiếp $0.7+0.6$ sai vì trường hợp cả hai thành công bị đếm hai lần. Phép nhân ở đây chỉ hợp lệ do giả định độc lập.

**Ví dụ 3: Đọc tương quan cẩn thận.** Giả sử một cửa hàng thấy ngày có nhiều khách cũng thường có doanh thu cao. Tương quan dương phù hợp với quan sát, nhưng chưa cho biết tăng lượt khách là nguyên nhân duy nhất: ngày cuối tuần hoặc chương trình khuyến mại có thể tác động đến cả hai. Vì vậy, mô tả đồng biến là hợp lý; tuyên bố nhân quả cần thêm thiết kế hoặc phân tích kiểm soát các giải thích cạnh tranh.

## 7. Những lỗi thường gặp

- **Cộng và nhân trong đếm:** cộng số cách của các trường hợp loại trừ nhau; nhân số lựa chọn của các bước liên tiếp khi mỗi tổ hợp lựa chọn tạo một kết quả.
- **Chỉnh hợp và tổ hợp:** nếu đổi thứ tự tạo kết quả khác, thứ tự quan trọng; nếu không, dùng tổ hợp.
- **Độc lập và xung khắc:** độc lập là xác suất không đổi khi biết thông tin; xung khắc nghĩa là hai biến cố không thể đồng thời xảy ra. Hai biến cố xung khắc có xác suất dương không độc lập.
- **Có điều kiện và không điều kiện:** khi biết một điều kiện, mẫu số phải là xác suất của điều kiện đó, không phải toàn bộ kết quả ban đầu.
- **Kỳ vọng và kết quả chắc chắn:** kỳ vọng là trung bình dài hạn theo mô hình, có thể không phải giá trị xảy ra ở một lượt.
- **Phương sai và sai số chuẩn:** phương sai mô tả phân tán của biến; sai số chuẩn mô tả biến động của thống kê giữa các mẫu.
- **Tương quan và nhân quả:** biến thiên cùng nhau không đủ chứng minh một biến gây ra biến kia.
- **Ma trận khả nghịch và định thức:** ma trận vuông có định thức bằng $0$ thì không khả nghịch; định thức khác $0$ cho biết có nghịch đảo. Trị riêng bằng $0$ cũng kéo theo ma trận không khả nghịch.
- **Phép biến đổi và độ dài:** ma trận có thể co, giãn, phản chiếu, xoay hoặc làm méo dữ liệu. Không thể kết luận mọi vector đều được phóng đại hay thu nhỏ chỉ từ việc phép biến đổi là tuyến tính.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhóm gồm $3$ người được chọn từ $6$ người, không có vai trò khác nhau. Cách đếm phù hợp là gì?

A. Tổ hợp, vì đổi thứ tự chọn không tạo nhóm mới  
B. Chỉnh hợp, vì mỗi lượt chọn bắt buộc có thứ tự  
C. Quy tắc cộng, vì phải cộng số người với số vị trí  
D. Nhân số người với số người, vì chọn nhiều lần có hoàn lại  

**Đáp án:** A. **Giải thích:** Nhóm không phân vai nên thứ tự không quan trọng; các lựa chọn B, C, D mô tả tình huống khác.

### Câu 2

Giả sử chia người thành nhóm theo giới tính và cần xét riêng hai trường hợp “toàn nam” hoặc “có ít nhất một nữ”. Nếu hai trường hợp bao phủ mọi khả năng và không giao nhau, nên kết hợp số cách thế nào?

A. Nhân hai số cách  
B. Cộng hai số cách  
C. Lấy hiệu hai số cách  
D. Chia hai số cách cho nhau  

**Đáp án:** B. **Giải thích:** Hai trường hợp loại trừ nhau và bao phủ không gian đang xét, nên cộng số cách; nhân dành cho các bước kết hợp.

### Câu 3

Đúng hay sai: Nếu hai biến cố độc lập thì biết một biến cố đã xảy ra không làm thay đổi xác suất của biến cố kia.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là ý nghĩa của độc lập; xung khắc lại nói rằng hai biến cố không thể cùng xảy ra.

### Câu 4

Một hộp có $5$ thẻ trắng và $3$ thẻ đen. Rút hai thẻ liên tiếp không hoàn lại. Vì sao xác suất màu thẻ thứ hai có thể phụ thuộc vào màu thẻ thứ nhất?

A. Vì tổng số thẻ thay đổi sau lượt rút đầu  
B. Vì mọi lượt rút đều độc lập theo định nghĩa  
C. Vì màu sắc không thể mô tả bằng biến cố  
D. Vì xác suất phải luôn bằng nhau ở mọi lượt  

**Đáp án:** A. **Giải thích:** Không hoàn lại làm thành phần hộp sau lượt đầu thay đổi; các lựa chọn còn lại không đúng với cơ chế rút.

### Câu 5

Một mô hình gán $X$ bằng số người cần hỗ trợ trong một ca trực. Đại lượng nào mô tả trung bình có trọng số theo xác suất của $X$?

A. Phương sai  
B. Tương quan  
C. Kỳ vọng  
D. Sai số chuẩn  

**Đáp án:** C. **Giải thích:** Kỳ vọng là trung bình có trọng số; phương sai đo phân tán, còn tương quan đo đồng biến giữa hai biến.

### Câu 6

Đúng hay sai: Hai biến ngẫu nhiên có cùng kỳ vọng thì nhất thiết có cùng phương sai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kỳ vọng chỉ tóm tắt mức trung bình. Phân phối có thể trải rộng khác nhau quanh cùng mức đó.

### Câu 7

Một nhóm phân tích chọn nhiều mẫu từ cùng một tổng thể và tính trung bình ở mỗi mẫu. Sai số chuẩn liên quan trực tiếp đến điều gì?

A. Mức độ biến động của trung bình mẫu qua các mẫu  
B. Số hạng lớn nhất trong từng mẫu  
C. Tương quan nhân quả giữa hai biến bất kỳ  
D. Độ chính xác chắc chắn của mọi quan sát cá nhân  

**Đáp án:** A. **Giải thích:** Sai số chuẩn là độ lệch chuẩn của phân phối lấy mẫu của thống kê; nó không đảm bảo độ chính xác từng cá nhân.

### Câu 8

Giả sử một ứng dụng quan sát người dùng mở ứng dụng thường xuyên cũng mua hàng nhiều hơn. Kết luận nào được dữ liệu tương quan trực tiếp hỗ trợ nhất?

A. Mở ứng dụng nhiều chắc chắn gây ra mọi giao dịch  
B. Hai biến có xu hướng biến thiên cùng nhau trong dữ liệu quan sát  
C. Không có yếu tố thứ ba ảnh hưởng đến hai biến  
D. Thay đổi giao diện sẽ làm mọi người mua nhiều hơn  

**Đáp án:** B. **Giải thích:** Tương quan hỗ trợ mô tả đồng biến. Các tuyên bố nhân quả cần loại trừ yếu tố gây nhiễu hoặc có thiết kế phù hợp.

### Câu 9

Một khảo sát cho thấy hai nhóm khác nhau về kết quả, nhưng mỗi nhóm được thu thập trong bối cảnh khác nhau. Trước khi quy chênh lệch cho đặc điểm nhóm, cần làm gì?

A. Kiểm tra khác biệt về cách chọn mẫu và các yếu tố bối cảnh  
B. Chỉ xem nhóm nào có trung bình lớn hơn  
C. Đổi tên tương quan thành quan hệ nhân quả  
D. Bỏ qua điều kiện thu thập vì mẫu đã có số liệu  

**Đáp án:** A. **Giải thích:** Cách chọn mẫu và bối cảnh có thể tạo ra khác biệt hoặc gây nhiễu; chỉ so sánh trung bình chưa đủ để kết luận nguyên nhân.

### Câu 10

Trong phép biến đổi $y=Ax$, ma trận $A$ có thể làm gì với dữ liệu vector?

A. Chỉ tăng độ dài của mọi vector  
B. Chỉ đổi nhãn mà không đổi tọa độ  
C. Co, giãn, phản chiếu, xoay hoặc làm méo dữ liệu  
D. Luôn đưa mọi vector thành một điểm  

**Đáp án:** C. **Giải thích:** Tùy ma trận, phép biến đổi có thể thực hiện các tác động khác nhau; chỉ ma trận suy biến mới có thể ép một số hướng về điểm thấp chiều.

### Câu 11

Đúng hay sai: Nếu ma trận vuông có trị riêng bằng $0$ thì ma trận đó không khả nghịch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trị riêng bằng $0$ khiến định thức bằng $0$, nên ma trận không có nghịch đảo.

### Câu 12

Giả sử hệ thống ghi nhận hai đại lượng là số lượt truy cập và số đơn hàng theo ngày. Một tương quan dương được tìm thấy. Hãy nêu một cách diễn giải đúng và một điều chưa thể kết luận.

**Đáp án:** Có thể nói hai đại lượng có xu hướng tăng cùng nhau trong dữ liệu quan sát. Chưa thể kết luận lượt truy cập tự nó gây ra đơn hàng nhiều hơn nếu chưa xem xét các yếu tố khác.

### Câu 13

Nêu điểm khác nhau giữa biến cố xung khắc và biến cố độc lập.

**Đáp án:** Xung khắc nghĩa là hai biến cố không thể cùng xảy ra. Độc lập nghĩa là việc biết một biến cố xảy ra không làm thay đổi xác suất của biến cố kia.

### Câu 14

Một biến ngẫu nhiên có phân phối xác suất đã biết. Hãy giải thích ngắn gọn vai trò khác nhau của kỳ vọng và phương sai.

**Đáp án:** Kỳ vọng mô tả mức trung bình có trọng số theo xác suất. Phương sai mô tả mức phân tán quanh kỳ vọng.

### Câu 15

Đúng hay sai: Trong phép biến đổi tuyến tính $y=Ax$, vector riêng khác vector không giữ nguyên phương theo nghĩa cùng phương hoặc ngược phương sau biến đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với vector riêng $v$, ta có $Av=\lambda v$ nên kết quả chỉ đổi theo hệ số vô hướng; hướng có thể đảo nếu hệ số âm.

## 9. Tóm tắt kiến thức

- Chọn quy tắc đếm theo việc thứ tự có phân biệt hay không và các trường hợp có loại trừ nhau hay không.
- Xác suất có điều kiện thu hẹp không gian kết quả theo thông tin đã biết.
- Biến ngẫu nhiên gán giá trị số cho kết quả; phân phối mô tả các giá trị và xác suất tương ứng.
- Kỳ vọng tóm tắt mức trung bình, phương sai tóm tắt độ phân tán; sai số chuẩn gắn với phân phối lấy mẫu.
- Tương quan mô tả đồng biến, không tự chứng minh nhân quả.
- Phép nhân ma trận với vector có thể thay đổi độ lớn hoặc hướng; trị riêng và vector riêng mô tả những hướng đặc biệt.

## 10. Bài học tiếp theo

Tiếp tục với [Kiểm định trung bình với phương sai đã biết hoặc chưa biết](../06-kiem-dinh-va-mo-hinh-hoa/01-kiem-dinh-trung-binh-voi-phuong-sai-da-biet-hoac.md) để vận dụng suy luận thống kê vào quyết định về trung bình tổng thể.
