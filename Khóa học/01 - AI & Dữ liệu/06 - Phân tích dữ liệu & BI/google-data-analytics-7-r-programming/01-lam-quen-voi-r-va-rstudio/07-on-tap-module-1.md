---
id: "gda-rprog--07"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ và vận dụng kiến thức về R, RStudio cùng công cụ phân tích dữ liệu qua câu hỏi ôn tập."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "rstudio"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về lập trình, R và RStudio."
  - "So sánh vai trò của R với bảng tính, SQL và công cụ trực quan hóa."
  - "Nhận diện chức năng của các khu vực làm việc chính trong RStudio."
  - "Vận dụng kiến thức Module 1 để trả lời câu hỏi tình huống."
prerequisites:
  - "Cộng đồng R và các nguồn trợ giúp"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập này kết nối các khái niệm về lập trình, R, biểu đồ và giao diện RStudio thành một bản đồ dễ nhớ. Bạn sẽ dùng câu hỏi để tự kiểm tra trước khi chuyển sang viết hàm và mã R.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 1 giới thiệu lập trình như cách viết chỉ dẫn để máy tính thực hiện công việc. Ta đã tìm hiểu vì sao R phù hợp với phân tích dữ liệu, cách tạo biểu đồ đầu tiên với bộ dữ liệu Palmer Penguins, và cách phân biệt R với bảng tính, SQL cùng công cụ như Tableau.

Module cũng làm quen với RStudio: nơi viết lệnh, chạy lệnh, xem dữ liệu đang tải, đồ thị, tệp và tài liệu trợ giúp. Bài này giúp bạn nối các phần đó lại. Hãy thử trả lời câu hỏi trước khi đọc đáp án; nếu sai, tập trung vào lý do chọn nhầm thay vì chỉ học thuộc chữ cái.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích những thuật ngữ nền tảng liên quan đến lập trình và R.
- [ ] So sánh công cụ theo mức độ linh hoạt, mục đích và khả năng tái tạo phân tích.
- [ ] Xác định đúng khu vực RStudio để viết mã, chạy lệnh và quản lý dữ liệu.
- [ ] Chọn cách trực quan hóa phù hợp với câu hỏi về dữ liệu.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nếu cần ôn lại bối cảnh, xem [Lập trình, ngôn ngữ R và cuộc so sánh R với Python](./01-lap-trinh-ngon-ngu-r-va-so-sanh-r-voi-python.md), [Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R](./02-bo-du-lieu-palmer-penguins-va-bieu-do-phan-tan-dau-tien.md), [So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R](./04-so-sanh-bang-tinh-sql-va-r-nguon-goc-cua-r.md) và [RStudio: bốn khung làm việc và khi nào nên dùng](./05-rstudio-bon-khung-lam-viec-va-khi-nao-nen-dung.md). Bài liền trước là [Cộng đồng R và các nguồn trợ giúp](./06-cong-dong-r-va-cac-nguon-tro-giup.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Câu hỏi phân tích"] --> B["Lập trình và cú pháp"]
 B --> C["R: xử lý dữ liệu"]
 C --> D["RStudio: viết và chạy mã"]
 D --> E["Palmer Penguins"]
 E --> F["Biểu đồ phân tán"]
 D --> G["Tệp, dữ liệu và đồ thị"]
 C --> H["Tái tạo và chia sẻ"]
```

Một câu hỏi phân tích xác định ta cần khám phá điều gì; lập trình chuyển ý định thành chỉ dẫn máy tính có thể thực hiện. R hỗ trợ tổ chức, làm sạch, chuyển đổi, phân tích và trực quan hóa dữ liệu. RStudio cung cấp các khu vực làm việc để soạn mã, chạy lệnh và xem kết quả. Với Palmer Penguins, biểu đồ phân tán giúp kiểm tra quan hệ giữa chiều dài cánh và khối lượng cơ thể. Lưu mã giúp lặp lại các bước và kiểm tra cách tạo ra kết quả.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Lập trình** (programming) | Viết các chỉ dẫn để máy tính thực hiện hành động. | Viết lệnh để tạo biểu đồ từ dữ liệu. |
| **Cú pháp** (syntax) | Quy tắc sắp xếp từ và ký hiệu để máy tính hiểu mã. | Dấu ngoặc và dấu phẩy đặt đúng vị trí trong lệnh R. |
| **Mã nguồn mở** (open source) | Phần mềm có mã nguồn được công khai theo giấy phép cho phép sử dụng, sửa đổi và chia sẻ. | R có thể được cộng đồng mở rộng và đóng góp. |
| **IDE** (môi trường phát triển tích hợp) | Phần mềm kết hợp các công cụ để viết, chạy và quản lý mã trong một môi trường. | RStudio là IDE thường dùng khi làm việc với R. |
| **RStudio** | Môi trường làm việc hỗ trợ viết và chạy mã R, xem dữ liệu, đồ thị, tệp và trợ giúp. | Soạn script rồi gửi lệnh xuống Console. |
| **Console** (bảng điều khiển) | Khu vực nhập và thực thi lệnh R trực tiếp; kết quả hoặc thông báo thường xuất hiện tại đây. | Chạy `2 + 2` để xem kết quả. |
| **Source Editor** (trình soạn thảo mã) | Khu vực viết, chỉnh sửa và lưu mã thành tập lệnh. | Viết nhiều lệnh trong một R Script. |
| **Environment** (môi trường) | Khu vực liệt kê các đối tượng như dữ liệu và biến đang có trong phiên làm việc. | Kiểm tra bộ dữ liệu đã tải. |
| **R Script** (tập lệnh R) | Tệp văn bản chứa một chuỗi lệnh R có thể lưu và chạy lại. | Lưu các bước làm sạch và vẽ biểu đồ. |
| **Palmer Penguins** | Bộ dữ liệu về ba loài chim cánh cụt ở quần đảo Palmer, gồm 344 dòng và 8 cột theo nội dung đã học. | So sánh chiều dài cánh với khối lượng cơ thể. |
| **Bộ lọc** (filter) | Cách giữ lại các dòng thỏa mãn điều kiện. | Chỉ xem các quan sát của một loài. |
| **Facet** (chia ô biểu đồ) | Cách tách biểu đồ thành các ô nhỏ theo nhóm để so sánh. | Tạo biểu đồ riêng theo loài chim cánh cụt. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Tình huống chọn công cụ:** Một nhà phân tích cần ghi lại tuần tự bước làm sạch, chuyển đổi, tính toán và vẽ biểu đồ để có thể chạy lại trên dữ liệu mới. Hãy xác định công cụ thích hợp. Trước hết, Tableau tập trung vào trực quan hóa; bảng tính tiện cho thao tác trực tiếp nhưng không phải lựa chọn linh hoạt nhất cho một quy trình mã có thể tái tạo. SQL chủ yếu giao tiếp và thao tác dữ liệu trong cơ sở dữ liệu. R cho phép viết các bước phân tích trong script, vì vậy là lựa chọn phù hợp nhất.

**Tách nhiệm vụ phân tích khỏi nhiệm vụ mã:** Nếu câu hỏi yêu cầu chọn việc ngôn ngữ lập trình có thể hỗ trợ, hãy phân biệt việc đặt câu hỏi với thao tác trên dữ liệu. Xác định câu hỏi đúng thuộc bước tư duy phân tích; mã không tự quyết định câu hỏi có ý nghĩa hay không. Mã có thể trực tiếp làm sạch, chuyển đổi và trực quan hóa dữ liệu, nên ba việc này là lựa chọn phù hợp.

**Chọn khu vực RStudio:** Nếu cần viết nhiều lệnh và lưu lại để chạy lần sau, hãy chọn Source Editor, không phải Console. Console hợp với lệnh ngắn cần chạy ngay; Environment giúp xem đối tượng đang tải; Files giúp quản lý tệp. Khi viết trong Source Editor, bạn có thể gửi một dòng hoặc một đoạn mã xuống Console để thực thi.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **R và RStudio:** R là ngôn ngữ và bộ công cụ thực thi mã; RStudio là môi trường giao diện giúp làm việc với R thuận tiện hơn. RStudio không thay thế R.
- **Console và Source Editor:** Console chạy lệnh trực tiếp; Source Editor dùng để soạn, tổ chức và lưu mã dài thành script.
- **Environment và Files:** Environment liệt kê đối tượng đang có trong phiên R; Files hiển thị và quản lý tệp trong thư mục.
- **Mã nguồn mở và công ty có tên “Open-Source”:** “Mã nguồn mở” mô tả quyền truy cập, sửa đổi và chia sẻ mã theo giấy phép, không phải tên công ty.
- **Trực quan hóa và đặt câu hỏi:** R giúp tạo hình ảnh từ dữ liệu, nhưng lựa chọn câu hỏi phân tích vẫn cần phán đoán của con người.
- **Biểu đồ phân tán và biểu đồ theo nhóm:** Biểu đồ phân tán thể hiện quan hệ giữa hai biến số; facet chia kết quả thành ô theo nhóm để dễ so sánh.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Công cụ nào thường cho nhà phân tích quyền kiểm soát cao nhất đối với các bước trong một phân tích dữ liệu?

A. Ngôn ngữ lập trình  
B. SQL  
C. Bảng tính  
D. Tableau  

**Đáp án:** A. **Giải thích:** Ngôn ngữ lập trình cho phép mô tả chuỗi bước phân tích linh hoạt và chi tiết. SQL mạnh trong truy vấn cơ sở dữ liệu; bảng tính và Tableau có các chức năng trực quan, nhưng thường ít linh hoạt hơn khi cần kiểm soát toàn bộ quy trình bằng mã.

### Câu 2

Ngôn ngữ lập trình có thể hỗ trợ những khía cạnh nào của phân tích dữ liệu? (chọn nhiều)

A. Trực quan hóa dữ liệu  
B. Đặt câu hỏi đúng về dữ liệu  
C. Làm sạch dữ liệu  
D. Chuyển đổi dữ liệu  

**Đáp án:** A, C, D. **Giải thích:** Mã có thể làm sạch, chuyển đổi và vẽ dữ liệu. Đặt câu hỏi phù hợp là nhiệm vụ tư duy phân tích; công cụ không tự xác định được câu hỏi có ích.

### Câu 3

Đặc điểm nào khiến R được xem là ngôn ngữ lập trình mã nguồn mở?

A. Mã được thiết kế chỉ để tập trung vào dữ liệu.  
B. Mã nguồn mở rộng khả năng xử lý lượng dữ liệu lớn.  
C. Mã được phát hành bởi một công ty tên là “Open-Source”.  
D. Mã nguồn có thể được sử dụng, sửa đổi và chia sẻ theo giấy phép phù hợp.  

**Đáp án:** D. **Giải thích:** Mã nguồn mở nói đến quyền truy cập và quyền sử dụng, sửa đổi, chia sẻ theo giấy phép. Các lựa chọn A và B không định nghĩa tính mở; C hiểu nhầm thuật ngữ thành tên công ty.

### Câu 4

Một nhà phân tích cần công cụ mã nguồn mở để lưu lại và tái tạo các bước làm sạch, chuyển đổi, tính toán và trực quan hóa. Lựa chọn phù hợp nhất là gì?

A. Bảng tính  
B. R  
C. SQL  
D. Tableau  

**Đáp án:** B. **Giải thích:** R có thể thực hiện các bước phân tích trong mã và lưu lại để chạy lại. SQL chủ yếu thao tác dữ liệu trong cơ sở dữ liệu; Tableau tập trung vào trực quan hóa; bảng tính có thể lưu công thức nhưng không đáp ứng linh hoạt bằng quy trình mã hóa đầy đủ.

### Câu 5

Một nhà phân tích muốn nhanh chóng tạo hình dung dữ liệu rồi chia sẻ với đồng đội. Họ có thể dùng _____ để phân tích.

A. Ngôn ngữ truy vấn có cấu trúc (SQL)  
B. Bảng điều khiển  
C. Ngôn ngữ lập trình R  
D. Cơ sở dữ liệu  

**Đáp án:** C. **Giải thích:** R có các chức năng và gói hỗ trợ tạo biểu đồ từ dữ liệu. Bảng điều khiển có thể trình bày hình dung nhưng không phải lựa chọn cần điền theo câu hỏi; SQL và cơ sở dữ liệu chủ yếu liên quan đến truy vấn và lưu trữ.

### Câu 6

Những nhận định nào sau đây về RStudio là đúng? (chọn nhiều)

A. Bố cục các cửa sổ trong RStudio luôn cố định.  
B. RStudio không thể tạo hình dung dữ liệu.  
C. RStudio được xây dựng đặc biệt để làm việc với R.  
D. RStudio hỗ trợ quản lý tệp.  

**Đáp án:** C, D. **Giải thích:** RStudio được thiết kế để hỗ trợ làm việc với R và có khu vực Files để quản lý tệp. Bố cục có thể điều chỉnh; đồ thị có thể được tạo bằng R và hiển thị trong RStudio, nên A và B sai.

### Câu 7

Một nhà phân tích muốn viết một tập lệnh R dài thay vì chạy từng lệnh riêng lẻ. Họ nên viết mã ở đâu trong RStudio?

A. Tab Files  
B. Tab Environment  
C. Console  
D. Source Editor  

**Đáp án:** D. **Giải thích:** Source Editor dành cho việc soạn và lưu script. Console thực thi lệnh trực tiếp, Environment liệt kê đối tượng, còn Files quản lý tệp.

### Câu 8

Trong RStudio, khu vực nào liệt kê các đối tượng dữ liệu hiện đang được tải để bạn xem và quản lý?

A. Cửa sổ Plots  
B. Cửa sổ Source Editor  
C. Cửa sổ Environment  
D. Cửa sổ Console  

**Đáp án:** C. **Giải thích:** Environment hiển thị các đối tượng đang tồn tại trong phiên làm việc. Plots xem đồ thị; Source Editor viết mã; Console nhập và chạy lệnh.

### Câu 9

Trong bộ dữ liệu Palmer Penguins, biểu đồ nào phù hợp để quan sát mối quan hệ giữa chiều dài cánh và khối lượng cơ thể?

A. Biểu đồ phân tán  
B. Bảng tệp  
C. Biểu đồ chỉ liệt kê tên cột  
D. Cửa sổ Environment  

**Đáp án:** A. **Giải thích:** Biểu đồ phân tán thể hiện đồng thời hai biến số trên hai trục, nhờ đó có thể quan sát mối liên hệ. Các lựa chọn còn lại không phải loại biểu đồ để biểu diễn mối quan hệ hai biến.

### Câu 10

Đúng hay sai: RStudio và ngôn ngữ R là cùng một thứ, nên cài RStudio là đủ để chạy mã R.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** R là ngôn ngữ và môi trường thực thi; RStudio là IDE hỗ trợ thao tác với R. Cần cài R cơ bản trước khi dùng RStudio để chạy mã R.

### Câu 11

Giải thích ngắn gọn sự khác nhau giữa Console và Source Editor trong một tình huống làm phân tích.

**Đáp án:** Console phù hợp để chạy lệnh nhanh và xem kết quả ngay. Source Editor dùng để viết, chỉnh sửa và lưu nhiều lệnh thành R Script để có thể chạy lại.

### Câu 12

Một bộ dữ liệu được chia theo loài chim cánh cụt. Bạn muốn tạo các biểu đồ nhỏ riêng cho từng loài để dễ so sánh. Khái niệm nào trong module phù hợp?

A. Environment  
B. Facet  
C. Cú pháp  
D. Console  

**Đáp án:** B. **Giải thích:** Facet chia biểu đồ thành các ô theo nhóm, chẳng hạn mỗi loài một ô. Environment lưu danh sách đối tượng; cú pháp là quy tắc viết mã; Console là nơi chạy lệnh.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Lập trình biến một nhiệm vụ thành các chỉ dẫn có thể chạy và tái sử dụng.
- R hỗ trợ làm sạch, chuyển đổi, phân tích và trực quan hóa dữ liệu; tính mã nguồn mở cho phép cộng đồng sử dụng và đóng góp theo giấy phép.
- R và RStudio có vai trò khác nhau: một bên là ngôn ngữ/môi trường chạy mã, một bên là IDE.
- Console chạy lệnh trực tiếp; Source Editor lưu mã trong R Script; Environment cho biết các đối tượng hiện có.
- Biểu đồ phân tán giúp xem quan hệ giữa hai biến số; facet giúp so sánh các nhóm riêng biệt.
- Bảng tính, SQL, R và công cụ trực quan hóa có thế mạnh khác nhau; hãy chọn công cụ theo nhiệm vụ.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói khóa tiếp theo là Khóa 8 "Complete a Case Study").

Tiếp theo, học cách tạo và sử dụng hàm, truyền đối số, đồng thời viết bình luận để mã dễ đọc trong [Hàm, đối số và bình luận trong R](../02-khai-niem-lap-trinh-co-ban-trong-r/01-ham-doi-so-va-binh-luan-trong-r.md).
