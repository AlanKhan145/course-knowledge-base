---
id: "pyai--24"
title: "Ôn tập: Toán học và phân tích dữ liệu cho AI"
description: "Hệ thống hóa kiến thức toán học, thống kê và quy trình dữ liệu để giải thích, đánh giá và chuẩn bị dữ liệu cho các bài toán AI."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "toan-hoc", "phan-tich-du-lieu"]
objectives:
  - "Giải thích vai trò của vector, ma trận, đạo hàm, gradient và PCA trong bài toán AI."
  - "Phân biệt các khái niệm thống kê, xác suất và cách biểu diễn dữ liệu bằng NumPy, Pandas."
  - "Liệt kê các bước làm sạch, khám phá và trực quan hóa dữ liệu phù hợp."
  - "Vận dụng kiến thức để chọn cách xử lý dữ liệu và đánh giá một tình huống học máy cơ bản."
prerequisites:
  - "Làm sạch và trực quan hóa dữ liệu"
assessment: true
---

# Ôn tập: Toán học và phân tích dữ liệu cho AI

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối đại số tuyến tính, giải tích, thống kê và xử lý dữ liệu thành một quy trình có thể dùng khi xây dựng AI. Nắm được mối liên hệ giúp bạn chọn phép biến đổi hợp lý và tránh đưa dữ liệu sai lệch vào mô hình.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ cách biểu diễn dữ liệu bằng vector và ma trận, rồi mở rộng sang hệ phương trình, trị riêng, hiệp phương sai và PCA. Phần giải tích giải thích hàm, đạo hàm, gradient và cách gradient descent cập nhật tham số để giảm hàm mất mát. Phần xác suất và thống kê cung cấp công cụ mô tả dữ liệu, suy luận và biểu diễn đầu ra xác suất. Cuối module, NumPy và Pandas hỗ trợ thao tác dữ liệu; làm sạch và trực quan hóa giúp phát hiện vấn đề trước khi phân tích hoặc huấn luyện.

Bài ôn tập gom các ý thành bản đồ, bảng thuật ngữ và câu hỏi. Khi gặp bài toán mới, hãy tự hỏi: dữ liệu có dạng gì, cần phép toán nào, có điểm bất thường nào, và kết quả có thể diễn giải ra sao? Đây cũng là bước chuẩn bị cho NumPy trong tính toán AI và các dự án dữ liệu tiếp theo.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích cách vector, ma trận và phép chiếu biểu diễn dữ liệu.
- [ ] Mô tả vai trò của gradient descent và các khái niệm xác suất, thống kê trong AI.
- [ ] Chọn thao tác làm sạch và biểu đồ phù hợp với tình huống dữ liệu.
- [ ] Tự kiểm tra kiến thức qua câu hỏi trắc nghiệm, đúng sai và tự luận ngắn.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA](./01-vector-ma-tran-he-phuong-trinh-tri-rieng-hiep.md), [Hàm, đạo hàm, gradient và thuật toán gradient descent](./02-ham-dao-ham-gradient-va-thuat-toan-gradient-descent.md), [Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov](./03-thong-ke-mo-ta-iqr-bayes-phan-phoi-softmax-va-chuoi.md), và [NumPy và Pandas cho xử lý dữ liệu](./04-numpy-va-pandas-cho-xu-ly-du-lieu.md). Bài gần nhất là [Làm sạch và trực quan hóa dữ liệu](./05-lam-sach-va-truc-quan-hoa-du-lieu.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu"] --> B["Vector và ma trận"]
B --> C["Thống kê và hiệp phương sai"]
C --> D["PCA"]
B --> E["Hàm mất mát"]
E --> F["Đạo hàm và gradient"]
F --> G["Gradient descent"]
A --> H["NumPy và Pandas"]
H --> I["Làm sạch và trực quan hóa"]
I --> E
```

Dữ liệu có thể được xem như các hàng quan sát và cột đặc trưng, sau đó biểu diễn bằng ma trận. Thống kê mô tả giúp xem dữ liệu tập trung và phân tán ra sao; hiệp phương sai thể hiện hai đặc trưng biến thiên cùng nhau như thế nào. PCA dùng cấu trúc biến thiên để biểu diễn dữ liệu bằng ít chiều hơn, nhưng không thay thế việc hiểu ý nghĩa đặc trưng. Trong huấn luyện, hàm mất mát đo sai số và gradient chỉ hướng tăng nhanh; gradient descent đi theo hướng ngược lại để tìm tham số tốt hơn. NumPy, Pandas và biểu đồ hỗ trợ chuẩn bị, kiểm tra dữ liệu trước những bước này.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **vector** (vectơ) | Dãy giá trị có thứ tự, thường dùng biểu diễn một quan sát hoặc một hướng. | Một căn nhà có thể được mô tả bằng vector đặc trưng. |
| **matrix** (ma trận) | Bảng số gồm hàng và cột, dùng gom nhiều vector hoặc biểu diễn phép biến đổi. | Mỗi hàng là một căn nhà, mỗi cột là một đặc trưng. |
| **scalar product / inner product** (tích vô hướng / tích trong) | Phép toán nhận hai vector cùng kích thước và trả về một scalar (số vô hướng). | Nhân từng cặp thành phần tương ứng rồi cộng. |
| **cross product** (tích có hướng) | Trong không gian ba chiều, tạo vector vuông góc với hai vector đầu vào; hướng theo quy tắc bàn tay phải. | Dùng để xác định một hướng pháp tuyến. |
| **transpose** (chuyển vị) | Đổi hàng thành cột và cột thành hàng. | Ma trận có hàng là quan sát có thể chuyển vị để mỗi cột thành quan sát. |
| **inverse matrix** (ma trận nghịch đảo) | Ma trận nghịch đảo của ma trận vuông khả nghịch, khi nhân với ma trận ban đầu cho ma trận đơn vị. | Dùng trong một số cách giải hệ tuyến tính. |
| **linear system** (hệ phương trình tuyến tính) | Tập phương trình tuyến tính có chung các ẩn cần tìm. | Các ràng buộc tuyến tính về lượng sản xuất. |
| **eigenvalue and eigenvector** (trị riêng và vector riêng) | Vector riêng giữ nguyên phương khi ma trận tác động, còn trị riêng cho biết mức co giãn theo phương đó. | Phân tích các hướng biến thiên chính. |
| **covariance matrix** (ma trận hiệp phương sai) | Ma trận tổng hợp phương sai từng đặc trưng và hiệp phương sai giữa từng cặp đặc trưng. | Hai cột cùng tăng thường có hiệp phương sai dương. |
| **PCA** (phân tích thành phần chính) | Phương pháp biến đổi dữ liệu sang các trục mới, ưu tiên giữ lại biến thiên lớn trong ít chiều hơn. | Giảm số chiều để xem cấu trúc dữ liệu. |
| **derivative** (đạo hàm) | Mô tả tốc độ thay đổi tức thời của hàm theo biến. | Đạo hàm của hàm mất mát theo tham số cho biết độ nhạy. |
| **gradient** (gradient) | Vector các đạo hàm riêng, chỉ hướng tăng nhanh nhất của hàm nhiều biến. | Hướng ngược gradient thường dùng để giảm mất mát. |
| **gradient descent** (hạ gradient) | Thuật toán cập nhật tham số theo hướng ngược gradient, với bước đi do learning rate điều khiển. | Lặp cập nhật để giảm hàm mất mát. |
| **descriptive statistics** (thống kê mô tả) | Các cách tóm tắt đặc điểm dữ liệu như trung tâm, độ phân tán và hình dạng. | Trung bình và trung vị tóm tắt vị trí dữ liệu. |
| **IQR** (khoảng tứ phân vị) | Hiệu giữa tứ phân vị thứ ba và thứ nhất; mô tả độ rộng của nửa giữa dữ liệu đã sắp xếp. | Có thể hỗ trợ phát hiện giá trị ngoại lệ. |
| **Bayes’ theorem** (định lý Bayes) | Quy tắc cập nhật xác suất của giả thuyết khi có bằng chứng mới. | Cập nhật khả năng khách hàng rời bỏ khi biết dấu hiệu sử dụng. |
| **distribution** (phân phối) | Mô tả các giá trị có thể xảy ra và xác suất hoặc tần suất tương ứng. | Phân phối dữ liệu cho biết các giá trị tập trung ở đâu. |
| **softmax** (hàm softmax) | Biến các điểm số thành các giá trị không âm có tổng bằng một, thường dùng để biểu diễn xác suất nhiều lớp. | Chuyển điểm số lớp thành phân phối xác suất. |
| **Markov chain** (chuỗi Markov) | Mô hình chuyển trạng thái trong đó trạng thái tiếp theo phụ thuộc trạng thái hiện tại theo quy tắc đã định. | Theo dõi khách chuyển giữa các trạng thái tương tác. |
| **NumPy** (thư viện NumPy) | Thư viện Python hỗ trợ mảng nhiều chiều và tính toán số hiệu quả. | Tính toán trên mảng đặc trưng. |
| **Pandas** (thư viện Pandas) | Thư viện Python cung cấp cấu trúc bảng và công cụ thao tác dữ liệu. | Lọc hàng trong DataFrame. |
| **data cleaning** (làm sạch dữ liệu) | Phát hiện và xử lý dữ liệu thiếu, sai kiểu, trùng lặp hoặc không hợp lệ theo mục tiêu phân tích. | Chuẩn hóa cách viết một danh mục. |
| **data visualization** (trực quan hóa dữ liệu) | Biểu diễn dữ liệu bằng biểu đồ để quan sát phân phối, xu hướng hoặc quan hệ. | Histogram cho thấy hình dạng phân phối. |
| **loss function** (hàm mất mát) | Hàm định lượng mức sai lệch giữa dự đoán và mục tiêu. | So sánh giá nhà dự đoán với giá quan sát. |
| **learning rate** (tốc độ học) | Hệ số điều chỉnh độ lớn mỗi bước cập nhật tham số. | Bước quá lớn có thể vượt qua vùng tối ưu. |
| **sigmoid** (hàm sigmoid) | Hàm phi tuyến có đầu ra trong khoảng từ 0 đến 1; vùng bão hòa có gradient nhỏ. | Có thể dùng ở đầu ra phân loại nhị phân. |
| **tanh** (hàm tang hyperbol) | Hàm phi tuyến có đầu ra trong khoảng -1 đến 1 và đối xứng quanh 0. | Có thể dùng ở lớp ẩn, nhưng vẫn có thể gặp gradient biến mất. |
| **ReLU** (đơn vị tuyến tính chỉnh lưu) | Hàm lấy giá trị lớn hơn giữa đầu vào và 0; đơn giản và có thể gặp hiện tượng neuron chết. | Đầu vào âm cho đầu ra 0. |
| **vanishing gradient** (gradient biến mất) | Hiện tượng gradient rất nhỏ khiến cập nhật ở một số phần mạng trở nên yếu. | Vùng bão hòa của sigmoid có thể làm gradient nhỏ. |
| **dead neuron** (neuron chết) | Neuron ReLU có thể luôn cho đầu ra 0 và không còn được cập nhật hữu ích trên dữ liệu đang xét. | Đầu vào luôn âm khiến neuron không kích hoạt. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về hướng cập nhật:** Nếu hàm mất mát có gradient dương theo một tham số, muốn giảm mất mát thì cập nhật theo hướng âm của gradient. Công thức cập nhật là $w_{mới}=w_{cũ}-\eta\nabla L(w)$, trong đó $\eta$ là learning rate. Chọn phương án nói “đi theo gradient” là sai vì đó là hướng tăng cục bộ; learning rate thay đổi độ dài bước, không đổi dấu hướng cơ bản.

**Mẫu câu về ma trận hiệp phương sai:** Phần tử trên đường chéo biểu diễn phương sai của từng đặc trưng; phần tử ngoài đường chéo biểu diễn hiệp phương sai giữa hai đặc trưng. Do đó, ma trận này không trực tiếp cho biết quan hệ nhân quả, và hiệp phương sai bằng không không chứng minh hai biến độc lập trong mọi trường hợp.

**Mẫu câu về làm sạch:** Giả sử cột ngày tháng có chuỗi sai định dạng và một số giá trị thiếu. Trước hết kiểm tra kiểu dữ liệu, số lượng thiếu và quy tắc ý nghĩa của cột; sau đó chuyển kiểu hoặc xử lý thiếu theo mục tiêu. Xóa mọi hàng thiếu ngay lập tức không luôn đúng vì có thể làm mất quan sát hữu ích hoặc gây thiên lệch.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- Vector là một dãy có thứ tự; ma trận là cấu trúc hai chiều. Không gọi mọi bảng dữ liệu là một vector.
- Tích vô hướng trả về một số; tích có hướng trong không gian ba chiều trả về một vector. Hai phép toán không thể thay thế nhau.
- Đạo hàm thường nói về một biến; gradient gom đạo hàm riêng của hàm nhiều biến. Gradient chỉ hướng tăng nhanh nhất, nên muốn giảm hàm thường đi ngược hướng đó.
- Phương sai mô tả độ phân tán của một biến; hiệp phương sai mô tả hai biến thay đổi cùng nhau. Hiệp phương sai phụ thuộc thang đo, không phải bằng chứng nhân quả.
- Trung vị ít bị giá trị cực đoan kéo lệch hơn trung bình, nhưng không phải lúc nào cũng là tóm tắt phù hợp nhất. IQR mô tả nửa giữa của dữ liệu, không đo toàn bộ khoảng giá trị.
- PCA đổi hệ trục để giữ biến thiên, nhưng không tự làm dữ liệu sạch và không đảm bảo các thành phần dễ diễn giải theo ngữ nghĩa gốc.
- Xác suất đầu ra của softmax là phân phối trên các lớp; không đồng nghĩa mô hình chắc chắn đúng.
- Tương quan nhìn thấy trên biểu đồ không chứng minh nguyên nhân. Luôn kiểm tra chất lượng dữ liệu, trục và cách tổng hợp trước khi kết luận.

> [!WARNING] Kiểm tra dữ liệu
> Điền giá trị thiếu, xóa ngoại lệ hoặc đổi đơn vị đều có thể ảnh hưởng kết quả. Ghi lại quy tắc xử lý và chỉ chọn cách phù hợp với ý nghĩa của dữ liệu.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Phép toán nào nhận hai vector cùng kích thước và trả về một số vô hướng?

A. Tích vô hướng  
B. Tích có hướng  
C. Chuyển vị  
D. PCA  

**Đáp án:** A. **Giải thích:** Tích vô hướng trả về scalar. Tích có hướng trong không gian ba chiều trả về vector; chuyển vị đổi hàng và cột; PCA là phép biến đổi dữ liệu.

### Câu 2

Một ma trận có thể được chuyển vị bằng cách nào?

A. Đổi dấu mọi phần tử trên đường chéo  
B. Đổi hàng thành cột và cột thành hàng  
C. Sắp xếp các giá trị theo thứ tự tăng dần  
D. Chỉ giữ lại các phần tử khác không  

**Đáp án:** B. **Giải thích:** Chuyển vị đổi vai trò hàng và cột. Các thao tác còn lại không phải định nghĩa chuyển vị.

### Câu 3

Trong một hệ tuyến tính $Ax=b$, nếu $A$ có ma trận nghịch đảo thì biểu thức nào cho nghiệm?

A. $x=A+b$  
B. $x=Ab$  
C. $x=A^{-1}b$  
D. $x=b^{-1}A$  

**Đáp án:** C. **Giải thích:** Nhân hai vế với $A^{-1}$ cho $x=A^{-1}b$. Cộng hoặc nhân trực tiếp không cô lập đúng nghiệm; $b^{-1}$ thường không được định nghĩa như ma trận nghịch đảo phù hợp.

### Câu 4

Điều nào mô tả đúng vector riêng của một ma trận?

A. Mọi thành phần của vector đều bằng nhau sau khi nhân ma trận  
B. Vector riêng luôn có độ dài bằng một  
C. Ma trận biến vector riêng thành vector không  
D. Hướng của vector được giữ nguyên sau phép biến đổi, còn độ dài có thể đổi theo trị riêng  

**Đáp án:** D. **Giải thích:** Ma trận tác động lên vector riêng chỉ co giãn theo trị riêng. Vector riêng không nhất thiết chuẩn hóa và không nhất thiết bị đưa về vector không.

### Câu 5

Một nhóm dùng PCA để giảm số chiều của bộ đặc trưng. Phát biểu nào đúng?

A. PCA tìm các trục mới ưu tiên giữ biến thiên lớn trong dữ liệu  
B. PCA tự sửa mọi giá trị thiếu trước khi phân tích  
C. PCA chứng minh đặc trưng có quan hệ nhân quả  
D. PCA bảo đảm mỗi thành phần tương ứng một cột gốc dễ hiểu  

**Đáp án:** A. **Giải thích:** PCA tìm hướng biến thiên chính trong cách biểu diễn mới. Nó không tự xử lý dữ liệu thiếu, không suy ra nhân quả và thành phần mới có thể trộn nhiều cột ban đầu.

### Câu 6

Trong gradient descent, tham số được cập nhật theo hướng nào?

A. Cùng hướng gradient với bước không phụ thuộc learning rate  
B. Ngược hướng gradient, với độ lớn bước chịu ảnh hưởng của learning rate  
C. Theo hướng của giá trị mất mát lớn nhất ở mọi thời điểm  
D. Luôn đặt tham số bằng không sau mỗi vòng  

**Đáp án:** B. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất tại vị trí hiện tại. Lấy bước ngược hướng gradient giúp giảm hàm cục bộ; learning rate quyết định độ dài bước.

### Câu 7

Hàm sigmoid có đặc điểm nào?

A. Đầu ra luôn nằm trong khoảng -1 đến 1 và có tâm tại 0  
B. Đầu ra chỉ gồm hai giá trị rời rạc 0 và 1  
C. Đầu ra nằm trong khoảng 0 đến 1 và vùng bão hòa có thể làm gradient nhỏ  
D. Đầu ra bằng đầu vào với mọi giá trị  

**Đáp án:** C. **Giải thích:** Sigmoid ánh xạ về khoảng 0 đến 1. Ở hai vùng bão hòa, độ dốc nhỏ; lựa chọn A mô tả gần với tanh.

### Câu 8

Phát biểu nào về ReLU là đúng?

A. Luôn cho đầu ra âm khi đầu vào dương  
B. Có đầu ra bị giới hạn từ 0 đến 1  
C. Không có khả năng gặp neuron chết  
D. Trả về giá trị lớn hơn giữa đầu vào và 0  

**Đáp án:** D. **Giải thích:** ReLU được định nghĩa là $\max(0,x)$. Nó không bị chặn trên và neuron có thể chết nếu luôn ở vùng đầu vào âm.

### Câu 9

Một nhà phân tích muốn xem độ rộng của nửa giữa dữ liệu đã sắp xếp. Đại lượng nào phù hợp?

A. IQR  
B. Trung bình  
C. Tích vô hướng  
D. Trị riêng  

**Đáp án:** A. **Giải thích:** IQR bằng tứ phân vị thứ ba trừ tứ phân vị thứ nhất. Các lựa chọn còn lại không đo trực tiếp độ rộng nửa giữa.

### Câu 10

Giả sử đội phân tích muốn biến điểm số của nhiều lớp thành các giá trị không âm có tổng bằng một. Họ nên dùng khái niệm nào?

A. Chuyển vị  
B. Softmax  
C. Hiệp phương sai  
D. Đạo hàm  

**Đáp án:** B. **Giải thích:** Softmax thường chuyển điểm số thành một phân phối xác suất trên các lớp. Các phép toán khác không có chức năng này.

### Câu 11

Một bảng có giá trị thiếu và kiểu ngày tháng chưa thống nhất. Hành động nào hợp lý nhất trước khi kết luận từ biểu đồ?

A. Xóa tất cả cột có ngày tháng  
B. Thay mọi giá trị thiếu bằng số không mà không kiểm tra ý nghĩa  
C. Kiểm tra kiểu, mức độ thiếu và quy tắc dữ liệu rồi chọn cách xử lý  
D. Vẽ biểu đồ và bỏ qua mọi giá trị không đọc được  

**Đáp án:** C. **Giải thích:** Cần hiểu vấn đề và ý nghĩa cột trước khi sửa. Ba cách còn lại có thể làm mất thông tin hoặc tạo giá trị sai.

### Câu 12

Giả sử một cửa hàng có khách chuyển giữa các trạng thái “đang hoạt động” và “không hoạt động”. Mô hình nào phù hợp để mô tả chuyển trạng thái theo thời gian, với trạng thái sau phụ thuộc trạng thái hiện tại?

A. Ma trận nghịch đảo  
B. Histogram  
C. Tích có hướng  
D. Chuỗi Markov  

**Đáp án:** D. **Giải thích:** Chuỗi Markov mô tả chuyển trạng thái với quy tắc phụ thuộc trạng thái hiện tại. Các lựa chọn khác không mô hình hóa chuyển trạng thái.

### Câu 13

Đúng hay sai: Phần tử ngoài đường chéo của ma trận hiệp phương sai biểu diễn hiệp phương sai giữa hai đặc trưng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phần tử ngoài đường chéo ứng với một cặp đặc trưng; đường chéo chứa phương sai từng đặc trưng.

### Câu 14

Đúng hay sai: Nếu hai biến có hiệp phương sai dương thì điều đó đủ để kết luận biến này gây ra biến kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hiệp phương sai mô tả chiều biến thiên cùng nhau, không xác lập quan hệ nhân quả.

### Câu 15

Nêu ngắn gọn sự khác nhau giữa NumPy và Pandas trong xử lý dữ liệu.

**Đáp án:** NumPy tập trung vào mảng nhiều chiều và tính toán số. Pandas cung cấp cấu trúc bảng như DataFrame cùng các thao tác theo hàng, cột và nhãn.

### Câu 16

Vì sao nên trực quan hóa dữ liệu sau khi kiểm tra và làm sạch?

**Đáp án:** Biểu đồ giúp quan sát phân phối, xu hướng và quan hệ, đồng thời có thể làm lộ điểm bất thường hoặc lỗi dữ liệu mà bảng số khó thấy. Cần đọc trục và ngữ cảnh trước khi kết luận.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Vector và ma trận là cách biểu diễn dữ liệu; các phép toán tuyến tính hỗ trợ biến đổi và giải hệ.
- Trị riêng, vector riêng, hiệp phương sai và PCA giúp mô tả cấu trúc biến thiên.
- Đạo hàm đo mức thay đổi; gradient gom đạo hàm riêng; gradient descent cập nhật tham số ngược hướng gradient.
- Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov trả lời các câu hỏi khác nhau về dữ liệu và xác suất.
- NumPy phù hợp cho tính toán mảng; Pandas thuận tiện cho dữ liệu dạng bảng.
- Làm sạch và trực quan hóa hỗ trợ phát hiện vấn đề, nhưng không thay thế hiểu biết về ngữ cảnh dữ liệu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Thực hiện một dự án khoa học dữ liệu hoặc học máy nhập môn bằng Python).

Tiếp theo, học [NumPy trong tính toán AI](../05-thuc-hanh-ai/01-numpy-trong-tinh-toan-ai.md) để áp dụng các phép toán mảng vào bài toán AI.
