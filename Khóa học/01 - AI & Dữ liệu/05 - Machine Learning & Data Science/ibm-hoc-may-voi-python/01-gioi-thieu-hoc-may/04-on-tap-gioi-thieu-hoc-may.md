---
id: "ibm-ml--04"
title: "Ôn tập: Giới thiệu học máy"
description: "Hệ thống hóa kiến thức nền tảng về học máy, vòng đời mô hình, vai trò nghề nghiệp và công cụ để tự đánh giá mức độ hiểu."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "vong-doi-mo-hinh", "on-tap"]
objectives:
  - "Giải thích và phân biệt các kiểu học máy cùng kỹ thuật thường gặp."
  - "Liệt kê các giai đoạn vòng đời mô hình và nêu mục đích của từng giai đoạn."
  - "So sánh vai trò của nhà khoa học dữ liệu, kỹ sư học máy và kỹ sư AI."
  - "Chọn công cụ Python phù hợp cho tác vụ dữ liệu hoặc mô hình."
prerequisites:
  - "Công cụ cho học máy và hệ sinh thái scikit-learn"
assessment: true
---

# Ôn tập: Giới thiệu học máy

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập nối các ý về kiểu học, vòng đời mô hình, công việc trong lĩnh vực và hệ sinh thái công cụ thành một bản đồ chung. Nắm được các mối liên hệ này giúp bạn chọn đúng cách tiếp cận và hiểu mô hình cần đi qua những bước nào trước khi dùng thực tế.

## 1. Tổng quan

Module này giới thiệu học máy như một nhánh của trí tuệ nhân tạo: máy tính dùng dữ liệu để nhận ra mẫu và hỗ trợ dự đoán hoặc quyết định. Bạn đã gặp các kiểu học có giám sát, không giám sát, bán giám sát và tăng cường; các kỹ thuật như phân loại, hồi quy và phân cụm; cũng như ứng dụng trong y tế, ngân hàng, viễn thông và hệ thống gợi ý.

Một mô hình chỉ là một phần của công việc. Để giải quyết vấn đề thật, nhóm cần xác định mục tiêu, thu thập và chuẩn bị dữ liệu, phát triển và đánh giá mô hình, rồi triển khai và theo dõi. Công việc ấy thường có tính lặp lại.

Bài ôn tập này giúp bạn kiểm tra xem mình có phân biệt được các khái niệm dễ lẫn, hiểu vai trò của từng công cụ và áp dụng kiến thức vào tình huống hay không. Hãy thử tự trả lời trước khi xem đáp án ở cuối.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa học có giám sát, không giám sát, bán giám sát và tăng cường.
- [ ] Phân biệt phân loại, hồi quy và phân cụm qua loại đầu ra.
- [ ] Sắp xếp các giai đoạn vòng đời mô hình và giải thích vì sao quy trình có thể lặp.
- [ ] Chọn công cụ trong hệ sinh thái Python phù hợp với một tác vụ dữ liệu hoặc mô hình.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Học máy là gì và vòng đời của một mô hình](./01-hoc-may-la-gi-va-vong-doi-cua-mot-mo-hinh.md) để nhớ cách biến một nhu cầu thành quy trình mô hình. [Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI](./02-cong-viec-cua-ky-su-hoc-may-nha-khoa-hoc-du-lieu-va.md) giúp phân biệt trọng tâm của các vai trò. Bạn cũng nên xem lại [Công cụ cho học máy và hệ sinh thái scikit-learn](./03-cong-cu-cho-hoc-may-va-he-sinh-thai-scikit-learn.md), bài trước, để nhớ chức năng của các thư viện.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu vấn đề"] --> B["Dữ liệu"]
B --> C["Chuẩn bị dữ liệu"]
C --> D["Chọn cách học"]
D --> E["Phát triển và đánh giá"]
E --> F["Triển khai"]
F --> G["Giám sát và phản hồi"]
G --> C
D --> H["Công cụ Python"]
H --> E
```

Mục tiêu vấn đề quyết định dữ liệu nào có ích và đầu ra nào cần dự đoán. Dữ liệu được chuẩn bị trước khi chọn cách học và phát triển mô hình. Công cụ như Pandas, NumPy và scikit-learn hỗ trợ những phần khác nhau của quy trình. Sau triển khai, giám sát và phản hồi có thể dẫn đến việc chuẩn bị lại dữ liệu hoặc xem xét lại mục tiêu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Artificial intelligence (AI)** (trí tuệ nhân tạo) | Lĩnh vực rộng tạo ra hệ thống thực hiện các nhiệm vụ thường cần khả năng nhận thức, suy luận hoặc ngôn ngữ. | Trợ lý ảo trả lời câu hỏi. |
| **Machine learning (ML)** (học máy) | Nhánh AI dùng phương pháp tính toán để học thông tin và mẫu từ dữ liệu, thay vì dựa hoàn toàn vào quy tắc viết sẵn. | Học từ giao dịch để ước lượng nguy cơ khách hàng rời dịch vụ. |
| **Deep learning** (học sâu) | Cách tiếp cận dùng mạng nơ-ron nhiều lớp; thường có thể tự học biểu diễn đặc trưng từ dữ liệu phức tạp như ảnh hoặc văn bản. | Nhận diện vật thể trong ảnh. |
| **Supervised learning** (học có giám sát) | Học từ ví dụ có nhãn để dự đoán nhãn hoặc giá trị cho dữ liệu mới. | Dùng hồ sơ đã gắn nhãn lành tính/ác tính để dự đoán mẫu tế bào mới. |
| **Unsupervised learning** (học không giám sát) | Tìm cấu trúc hoặc mẫu trong dữ liệu không có nhãn mục tiêu. | Gom nhóm khách hàng theo hành vi tương tự. |
| **Semi-supervised learning** (học bán giám sát) | Kết hợp một lượng nhỏ dữ liệu có nhãn với nhiều dữ liệu chưa có nhãn trong quá trình học. | Một số ảnh được gán loại, phần còn lại chưa được gán. |
| **Reinforcement learning** (học tăng cường) | Tác nhân tương tác với môi trường và điều chỉnh hành động dựa trên phản hồi. | Tác nhân học cách chọn nước đi trong trò chơi. |
| **Classification** (phân loại) | Dự đoán một lớp trong các lớp đã định nghĩa. | Dự đoán khách hàng có rời dịch vụ hay không. |
| **Regression** (hồi quy) | Dự đoán một giá trị số liên tục. | Ước lượng giá nhà. |
| **Clustering** (phân cụm) | Nhóm các đối tượng tương đồng mà không cần nhãn lớp có sẵn. | Tạo nhóm khách hàng theo kiểu giao dịch. |
| **Anomaly detection** (phát hiện bất thường) | Tìm các quan sát khác biệt đáng kể so với mẫu thông thường. | Đánh dấu giao dịch có dấu hiệu bất thường. |
| **Sequence mining** (khai phá chuỗi) | Tìm mẫu theo thứ tự sự kiện để hiểu hoặc dự đoán sự kiện tiếp theo. | Phân tích chuỗi trang người dùng đã xem. |
| **Dimension reduction** (giảm chiều dữ liệu) | Biểu diễn dữ liệu bằng ít đặc trưng hơn trong khi cố giữ thông tin hữu ích. | Nén nhiều đặc trưng thành biểu diễn gọn để phân tích. |
| **Recommendation system** (hệ thống gợi ý) | Đề xuất mặt hàng hoặc nội dung phù hợp với sở thích, hành vi hay đặc điểm. | Gợi ý sách dựa trên lịch sử đọc. |
| **Problem definition** (xác định vấn đề) | Nêu tình huống, mục tiêu và đầu ra mong muốn trước khi chọn dữ liệu hay mô hình. | Xác định cần dự đoán khách nào có khả năng rời dịch vụ. |
| **Data collection** (thu thập dữ liệu) | Tìm và tập hợp dữ liệu phù hợp từ các nguồn, chú ý độ đầy đủ, tin cậy và tính đại diện. | Gom lịch sử mua hàng và thông tin sản phẩm. |
| **Data preparation** (chuẩn bị dữ liệu) | Làm sạch, chuyển đổi, mã hóa hoặc chuẩn hóa dữ liệu để mô hình có thể sử dụng. | Xử lý giá trị thiếu và thống nhất định dạng ngày. |
| **Model development and evaluation** (phát triển và đánh giá mô hình) | Chọn, huấn luyện, tinh chỉnh và đo hiệu suất mô hình trên dữ liệu phù hợp. | Huấn luyện bộ phân loại rồi đánh giá trên tập kiểm tra. |
| **Model deployment** (triển khai mô hình) | Đưa mô hình vào hệ thống thực tế để tạo dự đoán hoặc hỗ trợ một quy trình. | Kết nối mô hình với ứng dụng. |
| **ETL** (trích xuất, chuyển đổi, nạp dữ liệu) | Quy trình lấy dữ liệu từ nguồn, biến đổi dữ liệu rồi đưa vào kho đích. | Trích xuất giao dịch, chuẩn hóa cột và nạp vào kho dữ liệu. |
| **Content-based filtering** (lọc dựa trên nội dung) | Gợi ý dựa trên độ tương đồng giữa đặc điểm của sản phẩm hoặc nội dung. | Gợi ý sản phẩm có thành phần gần với sản phẩm người dùng thích. |
| **Collaborative filtering** (lọc cộng tác) | Gợi ý dựa trên hành vi hoặc đánh giá tương đồng giữa người dùng hay mặt hàng. | Dựa vào đánh giá của người có sở thích gần nhau. |
| **Prompt engineering** (kỹ thuật nhắc lệnh) | Soạn hướng dẫn đầu vào để mô hình nền tảng thực hiện nhiệm vụ theo yêu cầu. | Yêu cầu mô hình tóm tắt phản hồi khách hàng theo chủ đề. |
| **DataFrame** (bảng dữ liệu) | Cấu trúc dữ liệu dạng bảng có hàng và cột, thường dùng để khám phá và xử lý dữ liệu. | Bảng giao dịch với cột ngày, sản phẩm và số lượng. |
| **Feature engineering** (tạo đặc trưng) | Tạo hoặc biến đổi biến đầu vào để biểu diễn thông tin hữu ích cho mô hình. | Tính khoảng thời gian giữa các lần mua. |
| **Hyperparameter tuning** (tinh chỉnh siêu tham số) | Tìm cấu hình huấn luyện phù hợp cho các tham số được đặt trước quá trình học. | So sánh cấu hình mô hình trên dữ liệu xác thực. |
| **Cross-validation** (kiểm định chéo) | Đánh giá mô hình qua nhiều lần chia dữ liệu huấn luyện và xác thực theo các phần khác nhau. | Luân phiên phần dữ liệu dùng để xác thực. |
| **Machine learning ecosystem** (hệ sinh thái học máy) | Tập hợp thư viện, công cụ, nền tảng và quy trình hỗ trợ phát triển, triển khai, quản lý mô hình. | NumPy, Pandas, scikit-learn cùng quy trình dữ liệu. |
| **NumPy** | Thư viện Python hỗ trợ tính toán số hiệu quả trên mảng nhiều chiều. | Lưu các đặc trưng dạng ma trận để tính toán. |
| **Pandas** | Thư viện Python hỗ trợ xử lý, phân tích, làm sạch và chuẩn bị dữ liệu dạng bảng. | Lọc các hàng giao dịch chưa đủ thông tin. |
| **SciPy** | Thư viện tính toán khoa học dựa trên NumPy, có công cụ tối ưu hóa và phép tính khoa học. | Dùng công cụ tối ưu trong một bài toán khoa học. |
| **Matplotlib** | Thư viện Python để tạo biểu đồ có thể tùy biến. | Vẽ biểu đồ phân bố dữ liệu. |
| **Scikit-learn** | Thư viện Python cho nhiều thuật toán ML cổ điển và các bước như tiền xử lý, huấn luyện, dự đoán, đánh giá. | Dùng mô hình phân loại cùng quy trình tách dữ liệu. |
| **Foundation model** (mô hình nền tảng) | Mô hình được huấn luyện rộng để có thể thích ứng với nhiều nhiệm vụ, thường là nền tảng cho ứng dụng AI tạo sinh. | Mô hình ngôn ngữ được hướng dẫn để tóm tắt. |
| **Exploratory data analysis (EDA)** (phân tích dữ liệu khám phá) | Khảo sát dữ liệu bằng thống kê và trực quan hóa để hiểu phân bố, quan hệ và vấn đề chất lượng. | Xem biểu đồ và tương quan giữa các đặc trưng. |

## 6. Ví dụ minh họa

**Phân biệt học có giám sát và phân cụm:** Muốn dự đoán mẫu tế bào mới là lành tính hay ác tính từ các mẫu đã được chuyên gia gắn nhãn, ta chọn học có giám sát. Đầu ra là một lớp, nên kỹ thuật phù hợp là phân loại. Phân cụm không phải đáp án vì nó nhóm mẫu tương đồng mà không học từ nhãn mục tiêu đã cho; học tăng cường cũng không phù hợp vì tình huống không có tác nhân tương tác với môi trường.

**Sắp xếp vòng đời:** Bắt đầu bằng xác định vấn đề, rồi thu thập dữ liệu, chuẩn bị dữ liệu, phát triển và đánh giá, cuối cùng triển khai. “Thu thập dữ liệu” không đứng đầu vì chưa biết cần dữ liệu nào nếu mục tiêu còn mơ hồ. “Giám sát” quan trọng sau triển khai, nhưng không thay thế bước xác định vấn đề và chuẩn bị dữ liệu. Quy trình có thể quay lại bước trước khi phát hiện dữ liệu kém hoặc mô hình hoạt động chưa phù hợp.

**Phân biệt lọc nội dung và lọc cộng tác:** Nếu gợi ý sản phẩm vì thành phần của nó gần với sản phẩm người dùng đã thích, đây là lọc dựa trên nội dung. Lọc cộng tác dùng tương đồng trong hành vi hoặc đánh giá của người dùng hay mặt hàng. Cả hai cách có thể được kết hợp, nhưng căn cứ chính trong tình huống này là đặc điểm sản phẩm.

## 7. Những lỗi thường gặp

- **AI, ML và học sâu:** AI là lĩnh vực rộng; ML là một nhánh của AI; học sâu là một nhóm phương pháp trong ML. Không nên dùng ba tên này như từ đồng nghĩa.
- **Phân loại, hồi quy và phân cụm:** Phân loại dự đoán lớp, hồi quy dự đoán số liên tục, còn phân cụm tìm nhóm khi không có nhãn lớp.
- **Học không giám sát và học tăng cường:** Học không giám sát tìm cấu trúc trong dữ liệu; học tăng cường dựa vào tương tác và phản hồi của tác nhân.
- **Thu thập và chuẩn bị dữ liệu:** Thu thập là tập hợp dữ liệu; chuẩn bị là làm dữ liệu phù hợp để phân tích hoặc huấn luyện.
- **Pandas và NumPy:** Pandas tiện thao tác bảng có nhãn hàng/cột; NumPy tập trung vào mảng và tính toán số nhiều chiều.
- **Scikit-learn và Matplotlib:** Scikit-learn hỗ trợ xây dựng, đánh giá mô hình cổ điển; Matplotlib chủ yếu tạo biểu đồ.
- **Lọc dựa trên nội dung và lọc cộng tác:** Một bên so đặc điểm mặt hàng; bên kia khai thác hành vi hoặc đánh giá tương đồng.
- **Phát triển mô hình và triển khai:** Mô hình đạt kết quả khi đánh giá chưa đồng nghĩa đã được tích hợp vào ứng dụng thật.

## 8. Câu hỏi ôn tập

### Câu 1

Học có giám sát là gì?

A. Tác nhân học hành động bằng phản hồi từ môi trường.  
B. Mô hình tìm nhóm trong dữ liệu không có nhãn mục tiêu.  
C. Mô hình học từ dữ liệu có nhãn để dự đoán đầu ra cho dữ liệu mới.  
D. Quy trình chỉ tạo biểu đồ để con người xem dữ liệu.  

**Đáp án:** C. **Giải thích:** Học có giám sát dùng ví dụ có nhãn. A mô tả học tăng cường, B gần với học không giám sát, còn D chỉ là hoạt động trực quan hóa.

### Câu 2

Kỹ thuật nào là ví dụ của học không giám sát?

A. Phân cụm các khách hàng theo hành vi tương tự.  
B. Hồi quy dự đoán một giá trị số từ dữ liệu có nhãn.  
C. Phân loại thư thành các lớp đã định nghĩa.  
D. Tác nhân thử hành động và nhận phản hồi từ môi trường.  

**Đáp án:** A. **Giải thích:** Phân cụm tìm nhóm không cần nhãn lớp. B và C thường là học có giám sát; D mô tả học tăng cường.

### Câu 3

Bước đầu tiên trong vòng đời mô hình học máy là gì?

A. Đưa mô hình vào ứng dụng thực tế.  
B. Tinh chỉnh siêu tham số.  
C. Thu thập mọi dữ liệu có thể tìm được.  
D. Xác định vấn đề và đầu ra mong muốn.  

**Đáp án:** D. **Giải thích:** Cần làm rõ nhu cầu và mục tiêu trước khi quyết định dữ liệu hay mô hình. Các lựa chọn A, B là bước sau; C có thể thu thập dữ liệu không liên quan nếu chưa rõ bài toán.

### Câu 4

Một hệ thống gợi ý sản phẩm dựa vào độ tương đồng giữa thành phần và loại da của sản phẩm đang xem. Kỹ thuật nào phù hợp nhất?

A. Lọc cộng tác dựa trên đánh giá người dùng.  
B. Lọc dựa trên nội dung, so sánh đặc điểm sản phẩm.  
C. Hồi quy dự đoán một giá trị liên tục.  
D. Phân cụm dữ liệu mà không xem đặc điểm sản phẩm.  

**Đáp án:** B. **Giải thích:** Tình huống nêu rõ so sánh đặc điểm mặt hàng, đúng với lọc dựa trên nội dung. A dựa vào hành vi hoặc đánh giá tương đồng; C dự đoán số; D bỏ qua căn cứ đặc điểm đang dùng.

### Câu 5

Bước nào giúp kỹ sư AI hướng dẫn mô hình nền tảng thực hiện một nhiệm vụ bằng văn bản đầu vào?

A. Kiểm định chéo.  
B. Phân cụm.  
C. Kỹ thuật nhắc lệnh.  
D. Tách tập huấn luyện và kiểm tra.  

**Đáp án:** C. **Giải thích:** Kỹ thuật nhắc lệnh thiết kế hướng dẫn cho mô hình nền tảng. Các lựa chọn khác thuộc phân tích dữ liệu hoặc quy trình đánh giá mô hình.

### Câu 6

Thư viện Python nào thường dùng để xử lý và phân tích dữ liệu dạng bảng?

A. Pandas.  
B. Matplotlib.  
C. Keras.  
D. OpenCV.  

**Đáp án:** A. **Giải thích:** Pandas cung cấp cấu trúc DataFrame và thao tác dữ liệu bảng. Matplotlib tập trung vào biểu đồ; Keras hỗ trợ mạng nơ-ron; OpenCV phục vụ thị giác máy tính.

### Câu 7

Thư viện nào hỗ trợ tính toán số hiệu quả trên mảng nhiều chiều?

A. SciPy.  
B. NumPy.  
C. Scikit-learn.  
D. Pandas.  

**Đáp án:** B. **Giải thích:** NumPy là nền tảng mảng và tính toán số nhiều chiều. SciPy bổ sung công cụ tính toán khoa học dựa trên NumPy; scikit-learn tập trung vào ML cổ điển; Pandas thuận tiện cho dữ liệu dạng bảng.

### Câu 8

Thư viện nào phù hợp nhất để xây dựng mô hình học máy cổ điển như hồi quy, phân loại hoặc phân cụm?

A. Matplotlib.  
B. Pandas.  
C. NumPy.  
D. Scikit-learn.  

**Đáp án:** D. **Giải thích:** Scikit-learn cung cấp các thuật toán ML cổ điển cùng quy trình tiền xử lý và đánh giá. Các thư viện còn lại hữu ích cho biểu đồ, dữ liệu bảng hoặc tính toán số nhưng không phải lựa chọn chính cho các thuật toán này.

### Câu 9

Đúng hay sai: Trong học máy, vòng đời mô hình luôn đi theo một chiều và sau triển khai không cần quay lại bước chuẩn bị dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vòng đời có tính lặp. Lỗi, dữ liệu mới hoặc hiệu suất chưa phù hợp có thể khiến nhóm quay lại thu thập, chuẩn bị dữ liệu hoặc xác định lại vấn đề.

### Câu 10

Đúng hay sai: Hồi quy thường dự đoán giá trị số liên tục, còn phân loại dự đoán một lớp trong số các lớp đã định nghĩa.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là khác biệt cơ bản về dạng đầu ra. Ví dụ, giá nhà là số liên tục; lành tính hay ác tính là nhãn lớp.

### Câu 11

Giả sử một nhóm có một số ít ảnh đã gắn nhãn và nhiều ảnh chưa gắn nhãn. Nhóm muốn tận dụng cả hai loại dữ liệu trong quá trình học. Kiểu học nào phù hợp?

A. Học tăng cường.  
B. Học không giám sát thuần túy.  
C. Học bán giám sát.  
D. Hồi quy đơn biến.  

**Đáp án:** C. **Giải thích:** Học bán giám sát kết hợp một phần dữ liệu có nhãn với dữ liệu chưa có nhãn. Học tăng cường cần tương tác và phản hồi; học không giám sát thuần túy không dựa trên tập nhãn; hồi quy là kỹ thuật dự đoán số, không mô tả cách phối hợp hai loại dữ liệu.

### Câu 12

Một nhóm xây dựng quy trình: lấy dữ liệu giao dịch từ nhiều nguồn, làm sạch và chuẩn hóa cột, rồi nạp dữ liệu vào kho tập trung. Tên gọi phù hợp cho quy trình này là gì?

A. ETL: trích xuất, chuyển đổi và nạp dữ liệu.  
B. Cross-validation: luân phiên phần dữ liệu đánh giá.  
C. Prompt engineering: soạn hướng dẫn cho mô hình nền tảng.  
D. Clustering: nhóm các quan sát tương đồng.  

**Đáp án:** A. **Giải thích:** Mô tả tương ứng với Extract, Transform, Load. Các lựa chọn còn lại lần lượt là kỹ thuật đánh giá, hướng dẫn mô hình sinh và phương pháp gom nhóm.

### Câu 13

Nhà khoa học dữ liệu và kỹ sư AI có thể khác nhau thế nào về trọng tâm công việc?

A. Nhà khoa học dữ liệu chỉ trực quan hóa; kỹ sư AI chỉ thu thập dữ liệu.  
B. Nhà khoa học dữ liệu thường phân tích dữ liệu và xây mô hình theo trường hợp cụ thể; kỹ sư AI thường tích hợp mô hình nền tảng vào hệ thống AI.  
C. Hai vai trò luôn có cùng quy trình và cùng loại dữ liệu.  
D. Kỹ sư AI không cần xác định trường hợp sử dụng trước khi xây hệ thống.  

**Đáp án:** B. **Giải thích:** Nhà khoa học dữ liệu thường tập trung vào phân tích, suy luận và mô hình theo bài toán; kỹ sư AI thường xây hệ thống dựa trên mô hình nền tảng và tích hợp ứng dụng. A và C khái quát sai; D bỏ qua việc xác định nhu cầu.

### Câu 14

Nêu thứ tự các giai đoạn chính trong vòng đời mô hình học máy, từ lúc bắt đầu đến khi sử dụng thực tế.

**Đáp án:** Xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, phát triển và đánh giá mô hình, rồi triển khai. Sau triển khai cần giám sát và có thể lặp lại các giai đoạn trước.

## 9. Tóm tắt kiến thức

- AI là lĩnh vực rộng; học máy là nhánh dùng dữ liệu để học mẫu; học sâu dùng mạng nơ-ron nhiều lớp.
- Học có giám sát dùng nhãn; học không giám sát tìm cấu trúc; học bán giám sát phối hợp dữ liệu có và chưa có nhãn; học tăng cường học từ tương tác và phản hồi.
- Phân loại dự đoán lớp, hồi quy dự đoán số liên tục, phân cụm gom nhóm đối tượng tương đồng.
- Vòng đời gồm xác định vấn đề, thu thập, chuẩn bị, phát triển và đánh giá, triển khai; quy trình thường lặp lại.
- Lọc dựa trên nội dung so đặc điểm sản phẩm; lọc cộng tác khai thác hành vi hoặc đánh giá tương đồng.
- Pandas xử lý dữ liệu bảng, NumPy tính toán mảng, SciPy hỗ trợ tính toán khoa học, Matplotlib trực quan hóa, scikit-learn xây dựng ML cổ điển.
- Con người vẫn cần xác định mục tiêu, đánh giá kết quả, theo dõi hệ thống và xử lý tác động của quyết định mô hình.

## 10. Bài học tiếp theo

Tiếp tục với [Hồi quy tuyến tính đơn biến](../02-hoi-quy/01-hoi-quy-tuyen-tinh-don-bien.md) để bắt đầu tìm hiểu một kỹ thuật học có giám sát dùng dự đoán giá trị số.
