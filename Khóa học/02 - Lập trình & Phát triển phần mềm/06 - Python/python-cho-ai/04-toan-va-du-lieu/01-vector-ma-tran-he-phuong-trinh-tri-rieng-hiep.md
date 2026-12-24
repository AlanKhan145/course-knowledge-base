---
id: "pyai--19"
title: "Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA"
description: "Giải thích cách biểu diễn dữ liệu bằng vector và ma trận, giải hệ tuyến tính, đọc trị riêng và dùng PCA để giảm chiều dữ liệu."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "đại-số-tuyến-tính", "pca"]
objectives:
  - "Giải thích vector, ma trận và phép nhân ma trận trong biểu diễn dữ liệu."
  - "Vận dụng hệ phương trình tuyến tính để mô tả một bài toán dự đoán giá."
  - "Diễn giải trị riêng, vector riêng và ma trận hiệp phương sai ở mức trực giác."
  - "Mô tả các bước chuẩn hóa dữ liệu và dùng PCA để giảm số chiều."
prerequisites:
  - "Ôn tập: Lập trình có cấu trúc và dự án ứng dụng"
assessment: true
---

# Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA

> [!SUMMARY] Tóm tắt nhanh
> Bài học nối đại số tuyến tính với cách biểu diễn dữ liệu và mô hình AI. Bạn sẽ thấy dữ liệu dạng bảng có thể trở thành ma trận, còn PCA có thể nén nhiều đặc trưng thành ít chiều hơn.

## 1. Tổng quan

Một mô hình AI thường nhận dữ liệu dưới dạng các con số, nhưng các con số riêng lẻ chưa cho biết chúng liên hệ với nhau ra sao. Đại số tuyến tính cung cấp cách xếp số thành vector và ma trận, rồi biến đổi chúng có quy tắc. Hệ phương trình tuyến tính giúp mô tả quan hệ giữa các đại lượng, còn trị riêng và vector riêng giúp nhận ra những hướng biến thiên quan trọng. Trong module toán học và phân tích dữ liệu, bài này chuẩn bị nền tảng để học đạo hàm, gradient descent, rồi thực hành NumPy và Pandas.

## 2. Mục tiêu học tập

- [ ] Giải thích vector, ma trận và phép nhân ma trận trong biểu diễn dữ liệu.
- [ ] Vận dụng hệ phương trình tuyến tính để mô tả một bài toán dự đoán giá.
- [ ] Diễn giải trị riêng, vector riêng và ma trận hiệp phương sai ở mức trực giác.
- [ ] Mô tả các bước chuẩn hóa dữ liệu và dùng PCA để giảm số chiều.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Lập trình có cấu trúc và dự án ứng dụng](../03-lap-trinh-co-cau-truc/06-on-tap-lap-trinh-co-cau-truc-va-du-an-ung-dung.md). Hai ý cần nhớ là biến lưu giá trị và hàm nhận dữ liệu để thực hiện phép tính. Bài này dùng Python cơ bản; các phép toán được giải thích trước khi viết mã.

## 4. Thử đoán trước

1. Nếu một bản ghi có ba đặc trưng, cần bao nhiêu phần tử để biểu diễn nó thành vector?
2. Khi hai đặc trưng cùng tăng hoặc một đặc trưng tăng còn đặc trưng kia giảm, hiệp phương sai có thể cho biết điều gì?
3. PCA tạo thêm thông tin mới hay sắp xếp lại thông tin đã có?

## 5. Kiến thức cốt lõi

### 5.1. Vector biểu diễn một bản ghi

**Vector** (vector) là một dãy có thứ tự gồm các giá trị. Trong dữ liệu AI, một vector thường biểu diễn một đối tượng hoặc một hàng dữ liệu. Ví dụ minh họa: một căn nhà có diện tích, số phòng và tuổi căn nhà; ta có thể biểu diễn bằng $x = [80, 3, 10]$. Thứ tự rất quan trọng: vị trí đầu là diện tích, vị trí hai là số phòng, vị trí ba là tuổi.

Vector cũng có thể biểu diễn một điểm trong không gian. Với hai giá trị, điểm nằm trên mặt phẳng; với ba giá trị, điểm nằm trong không gian ba chiều. Khi số đặc trưng lớn, ta vẫn có thể dùng vector dù khó hình dung trực quan.

### 5.2. Ma trận và phép nhân

**Ma trận** (matrix) là bảng số gồm hàng và cột. Nếu mỗi hàng là một căn nhà và mỗi cột là một đặc trưng, toàn bộ tập dữ liệu có thể viết thành ma trận $X$. Ma trận $X$ có $m$ hàng và $n$ cột thì kích thước là $m \times n$.

**Phép nhân ma trận** (matrix multiplication) kết hợp các giá trị theo hàng và cột. Nếu $X$ có kích thước $m \times n$, ma trận trọng số $w$ phải có kích thước $n \times 1$ để tích $Xw$ có kích thước $m \times 1$. Mỗi kết quả tương ứng một dự đoán cho một hàng dữ liệu.

| Khái niệm | Hình dung | Vai trò thường gặp |
|---|---|---|
| Vector | Một hàng hoặc cột số | Mô tả một đối tượng hoặc trọng số |
| Ma trận | Bảng nhiều hàng, nhiều cột | Gom nhiều đối tượng và đặc trưng |
| Hệ phương trình | Nhiều quan hệ cùng lúc | Tìm các giá trị chưa biết thỏa mọi quan hệ |

### 5.3. Hệ phương trình tuyến tính

**Hệ phương trình tuyến tính** (system of linear equations) là tập hợp phương trình có các ẩn bậc nhất. Có thể viết gọn dưới dạng $Ax=b$, trong đó $A$ chứa hệ số, $x$ là vector ẩn và $b$ là kết quả đã biết.

Giả sử hai gói sản phẩm có giá lần lượt là $x$ và $y$. Một khách mua một sản phẩm mỗi loại trả tổng cộng 9 đơn vị tiền; một giao dịch khác gồm hai sản phẩm loại thứ nhất và một loại thứ hai có tổng 13. Ta có $x+y=9$ và $2x+y=13$. Lấy phương trình thứ hai trừ phương trình đầu, được $x=4$, rồi $y=5$. Hệ phương trình là cách tìm một bộ giá thỏa đồng thời các quan sát.

Trong dữ liệu thực, nhiều hệ không có nghiệm chính xác duy nhất vì dữ liệu nhiễu hoặc có nhiều quan sát hơn ẩn. Khi đó, các phương pháp số thường tìm nghiệm gần đúng phù hợp nhất. Bài này tập trung vào cách đọc cấu trúc, không đi sâu thuật toán giải gần đúng.

### 5.4. Trị riêng và vector riêng

**Vector riêng** (eigenvector) của ma trận là hướng mà phép biến đổi ma trận không làm đổi hướng; vector chỉ bị kéo dài, thu nhỏ hoặc đảo chiều. **Trị riêng** (eigenvalue) là hệ số co giãn tương ứng. Quan hệ được viết $Av=\lambda v$, trong đó $A$ là ma trận, $v$ là vector riêng khác vector không và $\lambda$ là trị riêng.

Trực giác: một phép biến đổi có thể kéo một hình theo nhiều hướng, nhưng một số hướng đặc biệt vẫn giữ nguyên phương. Trong phân tích dữ liệu, hướng đó có thể chỉ ra trục mà dữ liệu biến thiên mạnh hoặc yếu. Trị riêng lớn hơn thường gắn với lượng biến thiên lớn hơn trong bối cảnh PCA.

### 5.5. Ma trận hiệp phương sai

**Hiệp phương sai** (covariance) mô tả xu hướng hai đại lượng thay đổi cùng nhau. Hiệp phương sai dương thường cho thấy hai đại lượng có xu hướng cùng tăng hoặc cùng giảm; hiệp phương sai âm thường cho thấy một đại lượng tăng khi đại lượng kia giảm. Giá trị gần không cho thấy quan hệ tuyến tính đồng biến rõ rệt, nhưng không chứng minh rằng hai biến hoàn toàn không liên hệ.

**Ma trận hiệp phương sai** (covariance matrix) gom hiệp phương sai của từng cặp đặc trưng. Các phần tử trên đường chéo là phương sai của từng đặc trưng; ngoài đường chéo là hiệp phương sai giữa hai đặc trưng. Ma trận này là đầu vào quan trọng để hiểu những hướng biến thiên của dữ liệu.

### 5.6. PCA giảm chiều

**Phân tích thành phần chính** (Principal Component Analysis, PCA) là phương pháp biến đổi dữ liệu sang các trục mới, gọi là thành phần chính. Thành phần đầu tiên hướng theo biến thiên lớn nhất; thành phần tiếp theo vuông góc với thành phần trước và nắm phần biến thiên lớn tiếp theo.

Quy trình khái quát: kiểm tra dữ liệu số, xử lý giá trị thiếu, đưa đặc trưng về thang đo phù hợp, tính cấu trúc hiệp phương sai, tìm các hướng riêng, rồi giữ lại một số thành phần đầu. PCA thường giảm số cột và hỗ trợ trực quan hóa hoặc giảm chi phí lưu trữ. Nó không tự chọn các đặc trưng có ý nghĩa nghiệp vụ, cũng không đảm bảo giữ lại thông tin hữu ích nhất cho một nhãn dự đoán.

```mermaid
flowchart LR
A["Dữ liệu nhiều đặc trưng"] --> B["Chuẩn hóa thang đo"]
B --> C["Ma trận hiệp phương sai"]
C --> D["Trị riêng và vector riêng"]
D --> E["Chọn thành phần chính"]
E --> F["Dữ liệu ít chiều hơn"]
```

## 6. Giải thích chi tiết

Kích thước là kiểm tra đầu tiên khi làm đại số tuyến tính. Cộng hai vector chỉ hợp lệ khi chúng cùng số phần tử. Tích ma trận chỉ hợp lệ nếu số cột của ma trận bên trái bằng số hàng của ma trận bên phải. Việc ghi rõ kích thước giúp phát hiện lỗi trước khi viết chương trình.

Trong hồi quy tuyến tính, ta có thể xem mỗi hàng dữ liệu là một vector đặc trưng và các hệ số là vector trọng số. Dự đoán cho một hàng là tổng có trọng số của các đặc trưng. Với nhiều hàng, phép nhân ma trận tính nhiều dự đoán cùng một quy tắc. Bài toán dự đoán giá trong phần thực hành dựa trên ý tưởng này.

> [!TIP] Kiểm tra kích thước
> Trước khi nhân ma trận, hãy ghi kích thước hai toán hạng. Ví dụ $4 \times 3$ nhân $3 \times 1$ tạo kết quả $4 \times 1$; kích thước ở giữa phải khớp.

PCA nhạy với đơn vị đo. Nếu diện tích tính bằng hàng chục hoặc hàng trăm, còn số phòng chỉ là vài đơn vị, phương sai của diện tích có thể lấn át chỉ vì thang đo. Chuẩn hóa giúp các đặc trưng có thang đo so sánh được. Cần tính các tham số chuẩn hóa trên tập huấn luyện rồi áp dụng chúng cho dữ liệu khác để tránh rò rỉ thông tin.

> [!WARNING] Mất khả năng diễn giải
> Sau PCA, mỗi thành phần thường là tổ hợp của nhiều đặc trưng ban đầu. Dữ liệu gọn hơn nhưng khó diễn giải trực tiếp thành “diện tích” hay “số phòng”. Hãy cân nhắc mục tiêu sử dụng trước khi giảm chiều.

PCA là phép biến đổi tuyến tính và chủ yếu nắm cấu trúc biến thiên tuyến tính. Nếu dữ liệu có cấu trúc cong hoặc cụm phức tạp, hai thành phần chính có thể không thể hiện tốt cấu trúc đó. Ngoài ra, biến thiên lớn không đồng nghĩa với sức dự đoán lớn: một cột nhiễu có thể biến thiên mạnh nhưng không hữu ích cho mục tiêu.

## 7. Ví dụ minh họa

Giả sử ta muốn dự đoán giá căn nhà theo diện tích và số phòng. Để dễ tính tay, xét mô hình đơn giản $giá = a \times diện\ tích + b \times số\ phòng$. Có hai quan sát giả định: căn thứ nhất có diện tích 1 đơn vị và 1 phòng, giá 5 đơn vị; căn thứ hai có diện tích 2 đơn vị và 1 phòng, giá 8 đơn vị. Các đơn vị này chỉ phục vụ minh họa.

1. Gọi $a$ là hệ số diện tích, $b$ là hệ số số phòng. Hai quan sát tạo hệ $a+b=5$ và $2a+b=8$.
2. Trừ phương trình đầu khỏi phương trình sau, được $a=3$. Thế vào phương trình đầu, được $b=2$.
3. Viết ma trận đặc trưng $X = [[1,1],[2,1]]$, vector trọng số $w=[3,2]$ và giá quan sát $y=[5,8]$. Khi nhân $Xw$, kết quả khớp $y$.
4. Với căn có diện tích 3 đơn vị và 1 phòng, mô hình cho $3\times3+1\times2=11$ đơn vị giá. Đây là phép tính theo mô hình minh họa, không phải mức giá thực tế.

Trong bài toán thật, quan sát có thể không khớp hoàn hảo với một đường tuyến tính. Khi đó cần nhiều dữ liệu, đánh giá sai số và phương pháp ước lượng phù hợp. Không nên kết luận quan hệ nhân quả chỉ từ việc diện tích và giá cùng tăng.

## 8. Thực hành

Tự làm bài dự đoán giá đơn giản bằng giấy hoặc Python. Dùng hai đặc trưng giả định là diện tích và số phòng, cùng mô hình $giá = a \times diện\ tích + b \times số\ phòng$. Dữ liệu tính tay: căn A có diện tích 1, 1 phòng, giá 5; căn B có diện tích 2, 1 phòng, giá 8. Tìm $a,b$, biểu diễn dữ liệu dưới dạng ma trận, rồi dự đoán giá căn có diện tích 3 và 1 phòng.

- [ ] Viết hai phương trình từ hai căn đã quan sát.
- [ ] Tìm hệ số $a$ và $b$ bằng phép trừ hoặc thế.
- [ ] Viết ma trận đặc trưng kích thước $2 \times 2$ và vector trọng số.
- [ ] Tính dự đoán cho căn thứ ba và nêu một giới hạn của mô hình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Từ dữ liệu có $a+b=5$ và $2a+b=8$. Trừ phương trình đầu khỏi phương trình sau được $a=3$; thế vào phương trình đầu được $b=2$. Ma trận đặc trưng là $X=[[1,1],[2,1]]$ và vector trọng số là $w=[3,2]$. Căn thứ ba có dự đoán $3\times3+1\times2=11$ đơn vị giá. Mô hình chỉ dựa trên hai quan sát minh họa và hai đặc trưng; không thể xem đây là công cụ định giá thực tế.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vector với ma trận** — vector là một dãy có thứ tự; ma trận là bảng hai chiều, dù một vector đôi khi được xem như ma trận một cột.
- **Nhầm hiệp phương sai với tương quan** — hiệp phương sai phụ thuộc thang đo; tương quan được chuẩn hóa và nằm trong khoảng từ -1 đến 1.
- **Nhầm trị riêng với vector riêng** — vector riêng là hướng, trị riêng là hệ số co giãn của hướng đó.
- **Nhầm PCA với chọn cột** — PCA tạo trục mới là tổ hợp đặc trưng cũ, còn chọn cột giữ nguyên đặc trưng đã có.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao một hàng dữ liệu có thể biểu diễn thành vector.
2. Hãy mô tả bằng lời điều kiện kích thước để phép nhân hai ma trận hợp lệ.
3. Hãy nêu ý nghĩa của hiệp phương sai dương và âm bằng một ví dụ tự nghĩ.
4. Hãy giải thích lợi ích và một giới hạn của PCA trong bài toán AI.

## 11. Câu hỏi ôn tập

### Câu 1

Một bản ghi có bốn đặc trưng số. Cách biểu diễn trực tiếp phù hợp là gì?

A. Vector có bốn phần tử  
B. Ma trận có bốn hàng bắt buộc  
C. Một hệ phương trình có bốn nghiệm  
D. Một trị riêng duy nhất  

**Đáp án:** A. **Giải thích:** Mỗi đặc trưng chiếm một vị trí trong vector; ma trận có thể gom nhiều bản ghi nhưng không bắt buộc chỉ vì có bốn đặc trưng.

### Câu 2

Ma trận $A$ có kích thước $5 \times 2$. Ma trận nào có thể nhân bên phải với $A$?

A. Ma trận $1 \times 5$  
B. Ma trận $2 \times 3$  
C. Ma trận $3 \times 2$  
D. Ma trận $5 \times 1$  

**Đáp án:** B. **Giải thích:** Hai cột của $A$ khớp với hai hàng của ma trận bên phải, tạo kết quả $5 \times 3$.

### Câu 3

Điều gì mô tả đúng vector riêng $v$ và trị riêng $\lambda$ của ma trận $A$?

A. $Av=v+\lambda$  
B. $A+v=\lambda$  
C. $Av=\lambda v$  
D. $A\lambda=v$  

**Đáp án:** C. **Giải thích:** Ma trận biến đổi vector riêng thành một bội số của chính vector ấy.

### Câu 4

Hiệp phương sai dương giữa hai đặc trưng thường gợi ý điều gì?

A. Hai đặc trưng luôn bằng nhau trong mọi hàng dữ liệu.  
B. Hai đặc trưng không thể dùng trong cùng một mô hình.  
C. Một đặc trưng chắc chắn gây ra sự thay đổi của đặc trưng kia.  
D. Hai đặc trưng có xu hướng cùng tăng hoặc cùng giảm.  

**Đáp án:** D. **Giải thích:** Dương biểu thị xu hướng đồng biến tuyến tính; nó không khẳng định hai giá trị bằng nhau hay quan hệ nhân quả.

### Câu 5

Chọn tất cả phát biểu đúng về PCA (chọn nhiều).

A. PCA có thể giảm số chiều bằng cách giữ một số thành phần chính.  
B. PCA luôn giữ nguyên tên và ý nghĩa trực tiếp của từng cột ban đầu.  
C. Chuẩn hóa có thể quan trọng khi đặc trưng dùng thang đo khác nhau.  
D. Thành phần có biến thiên lớn nhất luôn là đặc trưng có sức dự đoán tốt nhất.  

**Đáp án:** A, C. **Giải thích:** PCA có thể giữ ít thành phần và chuẩn hóa giúp cân bằng thang đo; thành phần là tổ hợp đặc trưng và biến thiên lớn không đảm bảo dự đoán tốt.

### Câu 6

Đúng hay sai: Nếu hiệp phương sai giữa hai biến gần bằng không thì chắc chắn hai biến hoàn toàn không liên hệ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hiệp phương sai gần không chỉ cho biết thiếu quan hệ tuyến tính đồng biến rõ rệt; quan hệ phi tuyến vẫn có thể tồn tại.

### Câu 7

Nêu hai lý do cần thận trọng khi diễn giải kết quả PCA.

**Đáp án:** PCA tạo các thành phần là tổ hợp của đặc trưng ban đầu nên khó diễn giải trực tiếp. Thành phần giữ nhiều biến thiên cũng không nhất thiết giữ thông tin hữu ích nhất cho mục tiêu dự đoán.

## 12. Tóm tắt kiến thức

- Vector biểu diễn một đối tượng bằng dãy có thứ tự; ma trận gom nhiều đối tượng và đặc trưng.
- Hệ tuyến tính $Ax=b$ mô tả nhiều quan hệ tuyến tính đồng thời và giúp tìm các ẩn.
- Vector riêng giữ hướng qua phép biến đổi ma trận; trị riêng cho biết hệ số co giãn.
- Ma trận hiệp phương sai tóm tắt phương sai từng biến và xu hướng thay đổi giữa từng cặp biến.
- PCA tạo các trục mới theo thứ tự biến thiên, có thể giảm chiều nhưng làm giảm khả năng diễn giải.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo.
- Đại số tuyến tính.
- Ma trận hiệp phương sai.
- Phân tích thành phần chính.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm, đạo hàm, gradient và thuật toán gradient descent](./02-ham-dao-ham-gradient-va-thuat-toan-gradient-descent.md) để hiểu cách mô hình điều chỉnh tham số nhằm giảm sai số dự đoán.
