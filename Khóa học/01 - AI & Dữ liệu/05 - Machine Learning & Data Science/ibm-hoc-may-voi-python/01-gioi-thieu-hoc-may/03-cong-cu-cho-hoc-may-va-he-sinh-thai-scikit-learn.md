---
id: "ibm-ml--03"
title: "Công cụ cho học máy và hệ sinh thái scikit-learn"
description: "Nhận diện vai trò của các công cụ dữ liệu và vận dụng quy trình scikit-learn cơ bản để chuẩn bị, huấn luyện, đánh giá và lưu mô hình."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "python", "xu-ly-du-lieu"]
objectives:
  - "Giải thích vai trò của dữ liệu, công cụ và hệ sinh thái học máy."
  - "So sánh vai trò của các thư viện Python phổ biến trong học máy."
  - "Liệt kê và vận dụng các bước cơ bản của quy trình scikit-learn."
  - "Phân biệt tiền xử lý, huấn luyện, dự đoán, đánh giá và lưu mô hình."
prerequisites:
  - "Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI"
assessment: true
---

# Công cụ cho học máy và hệ sinh thái scikit-learn

> [!SUMMARY] Tóm tắt nhanh
> Bài học này giúp bạn chọn đúng nhóm công cụ cho từng việc và hiểu quy trình xây dựng mô hình bằng scikit-learn. Nắm được vai trò của từng bước giúp tránh xử lý dữ liệu tùy tiện và đánh giá mô hình sai cách.

## 1. Tổng quan

Một mô hình học máy không hoạt động tách rời: nó cần dữ liệu, môi trường lập trình và các công cụ để xử lý, huấn luyện, kiểm tra và đưa vào sử dụng. Hệ sinh thái học máy là tập hợp các thư viện, nền tảng và quy trình phối hợp cho những công việc đó. Python có các thư viện chuyên biệt như NumPy, Pandas, SciPy, Matplotlib và scikit-learn. Bài này tập trung vào cách chúng bổ trợ nhau và cách tổ chức một quy trình scikit-learn cơ bản; thuật toán cụ thể sẽ được học ở các module sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của dữ liệu, công cụ và hệ sinh thái học máy.
- [ ] So sánh vai trò của các thư viện Python phổ biến trong học máy.
- [ ] Liệt kê và vận dụng các bước cơ bản của quy trình scikit-learn.
- [ ] Phân biệt tiền xử lý, huấn luyện, dự đoán, đánh giá và lưu mô hình.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI](./02-cong-viec-cua-ky-su-hoc-may-nha-khoa-hoc-du-lieu-va.md).

Cần nhớ hai ý: dữ liệu đầu vào thường được biểu diễn bằng các đặc trưng; với học có giám sát, mỗi hàng dữ liệu có thể đi kèm nhãn mục tiêu. **Feature** (đặc trưng) là thông tin dùng làm đầu vào, còn **target** (mục tiêu) là giá trị mô hình cần dự đoán.

## 4. Thử đoán trước

1. Nếu cần xem số lần bỏ qua bài hát theo người dùng, thư viện nào trong Python thường phù hợp để thao tác bảng dữ liệu?
2. Vì sao không nên đánh giá mô hình chỉ trên dữ liệu mà nó vừa được huấn luyện?
3. Scikit-learn có thay thế mọi công cụ lưu trữ và xử lý dữ liệu lớn không?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu là điểm bắt đầu

**Data** (dữ liệu) là tập hợp sự kiện, con số hoặc thông tin thô. Dữ liệu giúp rút ra hiểu biết, hỗ trợ quyết định và thúc đẩy công nghệ. Với học máy, dữ liệu cung cấp thông tin để thuật toán tìm **pattern** (mẫu) và tạo dự đoán. Nếu dữ liệu thiếu, sai hoặc không đại diện cho tình huống cần giải quyết, mô hình khó đưa ra kết quả hữu ích.

Giả sử ứng dụng nghe nhạc ghi lại bài hát, thời điểm nghe và việc người dùng nghe hết hay bỏ qua. Những bản ghi này có thể giúp tìm hiểu thói quen nghe, nhưng trước khi dùng cần kiểm tra dữ liệu thiếu, cách ghi không nhất quán và giá trị bất thường.

### 5.2. Công cụ và hệ sinh thái

**Machine learning tools** (công cụ học máy) hỗ trợ các khâu trong **pipeline** (chuỗi xử lý): tiền xử lý, xây dựng, đánh giá, tối ưu và triển khai mô hình. Chúng cũng đơn giản hóa việc xử lý dữ liệu lớn, phân tích thống kê và dự đoán. Một công cụ thường chỉ đảm nhiệm một phần; chẳng hạn Pandas thuận tiện cho dữ liệu dạng bảng, còn scikit-learn cung cấp thuật toán học có giám sát và không giám sát.

**ML ecosystem** (hệ sinh thái học máy) là tập hợp công cụ, thư viện, nền tảng và quy trình hỗ trợ phát triển, triển khai và quản lý mô hình. Các hoạt động có thể trải từ xử lý dữ liệu, huấn luyện, đánh giá đến triển khai và giám sát.

### 5.3. Ngôn ngữ lập trình và nhóm công cụ

Các ngôn ngữ thường gặp gồm Python, R, Julia, Scala, Java và JavaScript. Python có nhiều thư viện và thuận tiện phát triển; R mạnh về thống kê và khám phá dữ liệu; Julia hướng đến tính toán hiệu năng cao và song song; Scala thường xuất hiện trong xử lý dữ liệu lớn và pipeline; Java phù hợp với ứng dụng mở rộng trong môi trường sản xuất; JavaScript có thể chạy mô hình trên web. Việc chọn ngôn ngữ phụ thuộc bài toán và hệ thống xung quanh.

| Nhóm việc | Công cụ tiêu biểu | Vai trò chính |
|---|---|---|
| Lưu trữ và truy xuất | PostgreSQL, Hadoop, Spark, Apache Kafka | Cơ sở dữ liệu SQL; xử lý dữ liệu lớn theo lô hoặc trong bộ nhớ; luồng dữ liệu phân tán |
| Khám phá và chuẩn bị | Pandas, NumPy, SciPy | Bảng dữ liệu, tính toán số, đại số tuyến tính và tính toán khoa học |
| Trực quan hóa | Matplotlib, Seaborn, ggplot2, Tableau | Biểu đồ tùy chỉnh, đồ thị thống kê, đồ thị theo lớp hoặc dashboard tương tác |
| Học máy cổ điển | scikit-learn | Hồi quy, phân loại, phân cụm và giảm chiều |
| Học sâu | TensorFlow, Keras, PyTorch, Theano | Tính toán quy mô lớn và mạng nơ-ron; Theano là công cụ tối ưu, đánh giá biểu thức toán học |
| Thị giác máy tính | OpenCV, scikit-image, TorchVision | Xử lý ảnh, phát hiện vật, phân đoạn và dữ liệu/mô hình ảnh học sâu |
| NLP và AI sinh | NLTK, TextBlob, Stanza, Hugging Face Transformers | Xử lý văn bản, ngôn ngữ; mô hình Transformer và ứng dụng tạo nội dung |

Trong NLP, NLTK hỗ trợ tách từ và xử lý gốc từ; TextBlob có các chức năng như gán nhãn từ loại, phân tích cảm xúc và dịch; Stanza cung cấp mô hình NLP của Stanford NLP. Hugging Face Transformers cung cấp mô hình Transformer cho NLP; ChatGPT có thể tạo văn bản và chatbot, DALL·E tạo ảnh từ văn bản, còn PyTorch được dùng để xây dựng mô hình sinh như GAN và Transformer. Các công cụ này thuộc những lớp khác nhau: thư viện lập trình, framework hoặc ứng dụng.

### 5.4. Các thư viện Python nền tảng

**NumPy** cung cấp mảng nhiều chiều và phép tính số hiệu quả, gồm thao tác đại số tuyến tính. **Pandas** dựa trên NumPy, dùng **DataFrame** (bảng dữ liệu có nhãn hàng và cột) để khám phá, làm sạch, trực quan hóa và chuẩn bị dữ liệu. **SciPy** bổ sung các công cụ tính toán khoa học như tối ưu hóa, tích phân và một số phương pháp thống kê, hồi quy. **Matplotlib** tạo biểu đồ tùy biến; Seaborn xây dựng đồ thị thống kê trên Matplotlib. **scikit-learn** dựa trên NumPy và SciPy, tích hợp tốt với chúng để xây dựng mô hình học máy cổ điển.

### 5.5. Scikit-learn trong pipeline

**Scikit-learn** là thư viện Python miễn phí, cung cấp thuật toán phân loại, hồi quy, phân cụm và giảm chiều dữ liệu. Thư viện có tài liệu và cộng đồng đóng góp rộng, được cập nhật liên tục. API nhất quán giúp người học dễ thử nhiều mô hình: chuẩn bị dữ liệu, chia tập, huấn luyện, tinh chỉnh siêu tham số, dự đoán, đánh giá và lưu mô hình.

```mermaid
flowchart LR
A["Chuẩn bị X và y"] --> B["Tiền xử lý"]
B --> C["Tách train và test"]
C --> D["fit trên train"]
D --> E["predict trên test"]
E --> F["Đánh giá"]
F --> G["Lưu để tái sử dụng"]
```

Ở đây $X$ là ma trận đặc trưng, $y$ là nhãn hoặc giá trị mục tiêu. Thực tế chúng thường được biểu diễn bằng mảng NumPy hoặc cấu trúc tương thích. `fit` học từ dữ liệu huấn luyện; `predict` tạo dự đoán cho dữ liệu mới. Với phân loại, ma trận nhầm lẫn có thể so sánh nhãn thật với nhãn dự đoán.

## 6. Giải thích chi tiết

Pipeline giúp các bước có thứ tự và có thể lặp lại. Trước tiên xác định dữ liệu đầu vào và nhãn; sau đó xử lý dữ liệu, chia tập huấn luyện và kiểm tra, chọn mô hình, huấn luyện, dự đoán, đánh giá và lưu. Ví dụ, `StandardScaler` chuẩn hóa đặc trưng bằng cách trừ trung bình và chia cho độ lệch chuẩn được tính từ dữ liệu huấn luyện. `train_test_split` chia dữ liệu thành các phần; tỉ lệ 33% dành cho test chỉ là ví dụ trong tài liệu khóa học, không phải quy tắc chung. Tỉ lệ phù hợp tùy quy mô và cấu trúc dữ liệu.

> [!WARNING] Tránh rò rỉ
> Không được để thông tin từ tập test tác động vào bước học hoặc tiền xử lý. Nếu scaler được fit trên toàn bộ dữ liệu trước khi chia, thống kê của test đã lọt vào quá trình huấn luyện. Hãy chia tập trước, rồi chỉ fit bước tiền xử lý trên train; khi dự đoán, áp dụng cùng phép biến đổi lên test.

Một luồng tối giản bằng scikit-learn có thể minh họa cách gọi API. Đoạn dưới giả định `X` và `y` đã được tạo từ dữ liệu có nhãn, với các cột đầu vào phù hợp cho SVM. `SVC` là bộ phân loại SVM. Mã minh họa thao tác, không khẳng định hiệu quả trên dữ liệu cụ thể.

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.metrics import confusion_matrix

data = load_iris()
X, y = data.data, data.target
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=0, stratify=y
)
model = make_pipeline(StandardScaler(), SVC())
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
cm = confusion_matrix(y_test, y_pred)
```

Trong ví dụ, pipeline gắn scaler với SVC để scaler chỉ học tham số từ `X_train` khi gọi `fit`, rồi áp dụng phép biến đổi đó cho `X_test`. `random_state` giúp lần chia có thể lặp lại trong cùng điều kiện; `stratify=y` cố giữ tỉ lệ lớp khi chia phân loại. Nếu dữ liệu không phù hợp với các giả định này, cần điều chỉnh. Ma trận nhầm lẫn là một cách đánh giá, không phải thước đo duy nhất.

> [!TIP] Chọn đúng công cụ
> Hãy bắt đầu từ dạng dữ liệu và nhiệm vụ. DataFrame phù hợp để kiểm tra bảng; NumPy cho phép tính mảng; Matplotlib hoặc Seaborn giúp nhìn phân bố; scikit-learn dùng để thử mô hình cổ điển. Dữ liệu phân tán, ảnh hoặc văn bản có thể cần công cụ chuyên biệt khác.

Bước lưu mô hình giúp tái sử dụng mà không huấn luyện lại trong mỗi lần dự đoán. Ghi chú quy trình nêu pickle làm ví dụ, nhưng tệp lưu trữ cần được quản lý an toàn và tương thích với môi trường thư viện; không nạp tệp không đáng tin cậy. Khi triển khai, cần bảo đảm dữ liệu mới được tiền xử lý giống dữ liệu huấn luyện.

## 7. Ví dụ minh họa

Giả sử nhóm phát triển ứng dụng nghe nhạc muốn phân loại liệu người dùng có khả năng bỏ qua bài hát hay không, dựa trên thời lượng nghe và số lần nghe nghệ sĩ đó. Ta có thể đi từng bước:

1. **Thu thập và kiểm tra:** mỗi hàng ghi một lượt nghe, hai cột đầu vào là thời lượng và số lần nghe, còn nhãn là “bỏ qua” hoặc “nghe tiếp”. Kiểm tra ô trống, đơn vị thời lượng và giá trị bất thường.
2. **Chuẩn bị:** đưa hai đặc trưng vào $X$, nhãn vào $y$. Nếu thời lượng tính bằng giây nhưng số lần nghe chỉ là số nhỏ, chuẩn hóa giúp SVM nhạy với khoảng cách cân bằng hơn.
3. **Chia dữ liệu:** giữ một phần chưa dùng để huấn luyện làm test. Con số 33% trong ví dụ quy trình là lựa chọn minh họa; không tự động phù hợp cho mọi bộ dữ liệu.
4. **Huấn luyện và dự đoán:** gọi `fit` trên train để mô hình học ranh giới phân lớp, rồi `predict` trên test.
5. **Đánh giá:** so sánh dự đoán với nhãn thật bằng ma trận nhầm lẫn. Xem loại nhầm lẫn nào gây vấn đề cho sản phẩm; chẳng hạn dự đoán nghe tiếp trong khi người dùng bỏ qua có thể làm đề xuất kém phù hợp.
6. **Lưu và sử dụng:** lưu toàn bộ pipeline đã fit, gồm scaler và mô hình, để dữ liệu mới đi qua đúng cùng phép chuẩn hóa trước khi dự đoán.

Lý do tách riêng test là để ước lượng khả năng xử lý dữ liệu chưa thấy. Nếu chỉ đo trên train, kết quả có thể trông tốt vì mô hình đã học các ví dụ đó.

## 8. Thực hành

Một nhóm có bảng lượt nghe với cột thời lượng, số lần nghe nghệ sĩ và nhãn “bỏ qua”. Hãy phác thảo pipeline dùng scikit-learn, chưa cần tính kết quả.

- [ ] Chỉ ra biến nào thuộc $X$ và biến nào thuộc $y$.
- [ ] Nêu hai kiểm tra chất lượng dữ liệu trước khi huấn luyện.
- [ ] Chọn cách chia train/test và giải thích mục đích của test.
- [ ] Mô tả vai trò của scaler, `fit`, `predict` và ma trận nhầm lẫn.
- [ ] Nêu cách đảm bảo dữ liệu mới được xử lý giống dữ liệu huấn luyện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>$X$ gồm thời lượng và số lần nghe nghệ sĩ; $y$ là nhãn bỏ qua. Kiểm tra giá trị thiếu, đơn vị và giá trị bất thường. Chia train/test để giữ phần dữ liệu chưa tham gia học nhằm đánh giá khả năng dự đoán. Fit scaler và mô hình trên train; predict trên test; dùng ma trận nhầm lẫn để đối chiếu nhãn thật với dự đoán. Lưu scaler cùng mô hình trong một pipeline rồi dùng pipeline đó cho dữ liệu mới.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm Pandas với scikit-learn** — Pandas chủ yếu thao tác và chuẩn bị bảng; scikit-learn cung cấp thuật toán và quy trình mô hình.
- **Nhầm NumPy với công cụ trực quan hóa** — NumPy xử lý mảng và phép tính; Matplotlib hoặc Seaborn tạo biểu đồ.
- **Nhầm fit với predict** — `fit` học từ dữ liệu, còn `predict` tạo đầu ra cho dữ liệu được đưa vào.
- **Nhầm lưu mô hình với lưu toàn bộ hệ thống** — tệp mô hình không tự đảm bảo dữ liệu mới được làm sạch, biến đổi đúng hoặc hệ thống được giám sát.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao dữ liệu là trung tâm của học máy bằng một ví dụ đời thường.
2. Hãy mô tả khác nhau giữa NumPy, Pandas và scikit-learn.
3. Hãy viết lại các bước từ chuẩn bị dữ liệu đến đánh giá bằng ngôn ngữ của bạn.
4. Hãy giải thích vì sao scaler cần được fit trên tập train.

## 11. Câu hỏi ôn tập

### Câu 1

Câu nào mô tả phù hợp nhất về học máy?

A. Máy tính học mẫu từ dữ liệu và dùng mẫu đó để đưa ra dự đoán hoặc quyết định.  
B. Máy tính tự ra quyết định chính xác mà không cần dữ liệu hay quy tắc.  
C. Mọi mô hình đều phải được giám sát bằng nhãn của con người.  
D. Học máy chỉ là cách lưu dữ liệu trong cơ sở dữ liệu.  

**Đáp án:** A. **Giải thích:** Học máy khai thác dữ liệu để học mẫu; B bỏ qua nhu cầu dữ liệu, C nhầm mọi học máy với học có giám sát, D mô tả lưu trữ chứ không phải học.

### Câu 2

Việc nào thường gắn với kỹ sư học máy hơn nhà khoa học dữ liệu?

A. Trình bày biểu đồ để kể câu chuyện từ dữ liệu.  
B. Xây dựng pipeline dữ liệu và mô hình để triển khai trong môi trường sản xuất.  
C. Đặt giả thuyết và khảo sát quan hệ nhân quả giữa các biến.  
D. Tổng hợp xu hướng mới trong phân tích dữ liệu.  

**Đáp án:** B. **Giải thích:** Kỹ sư học máy thường chú trọng hệ thống và pipeline triển khai; các lựa chọn khác thường gắn với phân tích, nghiên cứu hoặc truyền đạt hiểu biết dữ liệu.

### Câu 3

Nhóm giai đoạn nào mô tả đầy đủ hơn vòng đời mô hình học máy?

A. Thu thập dữ liệu, sau đó chỉ huấn luyện và dừng.  
B. Huấn luyện, kiểm thử và triển khai, không cần xác định bài toán.  
C. Xác định vấn đề, thu thập và tiền xử lý dữ liệu, phát triển, đánh giá rồi triển khai mô hình.  
D. Trực quan hóa, lưu tệp và chọn ngôn ngữ lập trình.  

**Đáp án:** C. **Giải thích:** C bao gồm việc xác định vấn đề, chuẩn bị dữ liệu, phát triển, đánh giá và triển khai; các lựa chọn còn lại bỏ qua những giai đoạn cốt yếu.

### Câu 4

Thư viện nào là lựa chọn trung tâm để xây dựng mô hình học máy cổ điển trong Python?

A. Pandas  
B. SciPy  
C. NumPy  
D. scikit-learn  

**Đáp án:** D. **Giải thích:** scikit-learn cung cấp các thuật toán và API mô hình; Pandas thiên về bảng dữ liệu, NumPy về mảng số, SciPy về tính toán khoa học.

### Câu 5

Thư viện nào thường dùng để làm sạch, phân tích và chuẩn bị dữ liệu dạng bảng bằng DataFrame?

A. SciPy  
B. Pandas  
C. scikit-learn  
D. NumPy  

**Đáp án:** B. **Giải thích:** Pandas cung cấp DataFrame và thao tác dữ liệu bảng; các thư viện khác có vai trò chính về khoa học tính toán, mô hình học máy hoặc mảng số.

### Câu 6

Với quy trình scikit-learn, phát biểu nào đúng? (chọn nhiều)

A. `fit` dùng để học tham số từ dữ liệu huấn luyện.  
B. `predict` chia dữ liệu thành train và test.  
C. Ma trận nhầm lẫn có thể đối chiếu nhãn thật với nhãn dự đoán trong phân loại.  
D. `predict` tạo dự đoán cho dữ liệu đầu vào.  

**Đáp án:** A, C, D. **Giải thích:** `fit` huấn luyện, ma trận nhầm lẫn hỗ trợ xem kết quả phân loại và `predict` dự đoán; việc chia tập do công cụ như `train_test_split` thực hiện.

### Câu 7

Đúng hay sai: Nếu chuẩn hóa dữ liệu trước khi chia train/test bằng cách fit scaler trên toàn bộ dữ liệu, thông tin từ tập test có thể ảnh hưởng đến quy trình huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Scaler đã sử dụng thống kê của test khi fit trên toàn bộ dữ liệu, tạo rò rỉ thông tin; hãy fit trên train rồi biến đổi test.

### Câu 8

Vì sao cần giữ tập test riêng khi xây dựng mô hình phân loại?

**Đáp án:** Tập test giúp đánh giá mô hình trên những ví dụ chưa được dùng để huấn luyện. Nhờ đó, ta có cơ sở tốt hơn để ước lượng khả năng mô hình xử lý dữ liệu mới.

## 12. Tóm tắt kiến thức

- Dữ liệu là thông tin đầu vào giúp thuật toán tìm mẫu và tạo dự đoán; chất lượng dữ liệu ảnh hưởng đến kết quả.
- Hệ sinh thái học máy gồm công cụ và quy trình hỗ trợ xử lý, phát triển, đánh giá, triển khai và quản lý mô hình.
- NumPy, Pandas, SciPy và Matplotlib đảm nhiệm các vai trò tính toán, bảng dữ liệu, khoa học tính toán và trực quan hóa; scikit-learn tập trung vào học máy cổ điển.
- Pipeline scikit-learn cơ bản đi từ chuẩn bị dữ liệu, tiền xử lý và chia tập đến `fit`, `predict`, đánh giá và lưu.
- Tiền xử lý cần được học từ train và áp dụng nhất quán cho dữ liệu test hoặc dữ liệu mới.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- Tài liệu scikit-learn: Estimator API, preprocessing và model selection.
- NumPy, Pandas, SciPy và Matplotlib: hướng dẫn nhập môn.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Giới thiệu học máy](./04-on-tap-gioi-thieu-hoc-may.md) để củng cố các khái niệm và vai trò công cụ trước khi chuyển sang hồi quy.
