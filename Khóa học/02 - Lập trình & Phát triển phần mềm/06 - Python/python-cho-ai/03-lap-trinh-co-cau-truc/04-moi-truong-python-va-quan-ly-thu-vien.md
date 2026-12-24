---
id: "pyai--16"
title: "Môi trường Python và quản lý thư viện"
description: "Tạo môi trường Python riêng, quản lý phiên bản thư viện và tổ chức dự án để có thể chạy lại trên máy khác."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["python", "tri-tue-nhan-tao", "moi-truong-ao", "quan-ly-thu-vien"]
objectives:
  - "Giải thích vai trò của môi trường ảo và thư viện trong dự án Python."
  - "Tạo, kích hoạt và thoát một môi trường ảo bằng venv."
  - "Cài đặt, kiểm tra và ghi lại phiên bản thư viện bằng pip."
  - "Tổ chức thư mục dự án và chọn cách chạy notebook hoặc script phù hợp."
prerequisites:
  - "Bài trước: Bài toán churn: khái niệm rời bỏ khách hàng và mục tiêu phân tích"
assessment: true
---

# Môi trường Python và quản lý thư viện
> [!SUMMARY] Tóm tắt nhanh
> Môi trường ảo và danh sách phiên bản giúp mỗi dự án dùng đúng bộ thư viện cần thiết, tránh xung đột và hỗ trợ chạy lại công việc.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chương trình Python có thể cần thư viện ngoài để đọc bảng dữ liệu, tính toán hoặc vẽ biểu đồ. Nếu nhiều dự án cùng dùng một bản Python và chung thư viện cài đặt, nâng cấp cho dự án này có thể làm hỏng dự án khác. Môi trường ảo tạo vùng cài đặt riêng, còn cấu hình phiên bản giúp người khác dựng lại bộ công cụ tương tự. Bài này nối phần tổ chức module và package với các dự án dữ liệu sắp thực hiện.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của môi trường ảo và thư viện trong dự án Python.
- [ ] Tạo, kích hoạt và thoát một môi trường ảo bằng `venv`.
- [ ] Cài đặt, kiểm tra và ghi lại phiên bản thư viện bằng `pip`.
- [ ] Tổ chức thư mục dự án và chọn cách chạy notebook hoặc script phù hợp.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Bài toán churn: khái niệm rời bỏ khách hàng và mục tiêu phân tích](./03-bai-toan-churn-khai-niem-roi-bo-khach-hang-va-muc.md). Bạn nên nhớ rằng module là tệp Python có thể import, còn package nhóm các module liên quan. Lệnh Python thường được chạy trong terminal; đường dẫn tương đối được tính từ thư mục làm việc hiện tại.

## 4. Thử đoán trước

1. Vì sao hai dự án Python trên cùng máy có thể cần các phiên bản thư viện khác nhau?
2. Nếu gõ lệnh cài thư viện khi chưa kích hoạt môi trường ảo, thư viện có thể được cài ở đâu?
3. Khi nào notebook tiện hơn một tệp script?

## 5. Kiến thức cốt lõi

### 5.1. Python, thư viện và môi trường

**Thư viện** (library) là tập hợp mã có thể tái sử dụng, thường cung cấp module và hàm cho một nhóm việc. Python đi kèm thư viện chuẩn; các gói như `numpy` hay `pandas` thường cần cài thêm. **Môi trường Python** (Python environment) gồm trình thông dịch Python và các gói có thể được chương trình đó sử dụng.

**Môi trường ảo** (virtual environment) là môi trường riêng trong một dự án. Công cụ `venv` tạo một thư mục chứa cấu hình và vùng cài gói độc lập tương đối với các dự án khác. Môi trường ảo không tự tạo một bản Python hoàn toàn tách biệt về hệ điều hành; nó giúp tách gói dự án.

### 5.2. Tạo và dùng môi trường ảo

Từ thư mục gốc dự án, tạo môi trường có tên `.venv`:

```bash
python -m venv .venv
```

Trên Windows PowerShell, kích hoạt bằng:

```powershell
.\.venv\Scripts\Activate.ps1
```

Trên macOS hoặc Linux, dùng:

```bash
source .venv/bin/activate
```

Sau khi kích hoạt, lệnh `python` và `pip` thường trỏ tới môi trường này. Có thể kiểm tra bằng `python --version` và `python -m pip --version`. Dùng `python -m pip` giúp gọi pip gắn với chính trình thông dịch đang chạy. Khi xong, nhập `deactivate` để thoát.

### 5.3. Cài đặt và ghi nhận phiên bản

**pip** là công cụ phổ biến để cài gói Python. Ví dụ `python -m pip install pandas` cài gói vào môi trường đang được chọn. Phiên bản có thể kiểm tra bằng `python -m pip show pandas` hoặc xem danh sách bằng `python -m pip list`.

**Tệp yêu cầu** (requirements file) thường ghi các gói cần thiết. Có thể tạo ảnh chụp các gói đang cài bằng `python -m pip freeze > requirements.txt`; máy khác có thể cài lại bằng `python -m pip install -r requirements.txt`. Dấu `==` trong kết quả ghim phiên bản cụ thể. Cách này hữu ích để tái lập, nhưng tính tái lập còn phụ thuộc hệ điều hành, phiên bản Python, gói hệ thống và nguồn gói. Một tệp freeze cũng có thể chứa cả gói phụ thuộc cài tự động.

### 5.4. Tổ chức dự án, module, notebook và script

Một bố cục đơn giản giúp phân biệt mã, dữ liệu và cấu hình:

```text
du-an/
├── .venv/
├── data/
├── notebooks/
├── src/
├── requirements.txt
└── README.md
```

Thư mục `.venv` là môi trường cục bộ, thường không đưa vào kho mã; `data/` chứa dữ liệu, `notebooks/` chứa sổ tay khám phá, `src/` chứa mã Python dùng lại. `README.md` có thể mô tả cách dựng môi trường và chạy dự án. Khi mã trong `src` được tổ chức thành module hoặc package, `import` cho phép sử dụng mã đó từ nơi khác. Cách import cụ thể phụ thuộc cách chạy và cấu hình đường dẫn dự án.

**Notebook** (sổ tay tương tác) phù hợp khi muốn chạy từng ô, xem bảng hoặc biểu đồ ngay trong lúc khám phá. **Script** (tệp lệnh) thường phù hợp cho quy trình có thứ tự rõ, chạy lại từ đầu và tự động hóa. Notebook dễ giữ trạng thái trong bộ nhớ giữa các ô; chạy ô sai thứ tự có thể tạo kết quả khó tái lập. Script thường bắt đầu từ trạng thái mới mỗi lần chạy.

```mermaid
flowchart TD
 A["Thư mục dự án"] --> B["Tạo môi trường ảo"]
 B --> C["Cài thư viện cần thiết"]
 C --> D["Ghi phiên bản vào cấu hình"]
 D --> E["Chạy notebook hoặc script"]
```

| Thành phần | Vai trò | Lưu vào kho mã? |
|---|---|---|
| `.venv/` | Gói cài đặt riêng trên máy | Thường không |
| `requirements.txt` | Danh sách gói và phiên bản | Có |
| `notebooks/` | Khám phá và giải thích bằng ô lệnh | Có, khi cần chia sẻ |
| `src/` | Mã nguồn có thể dùng lại | Có |

## 6. Giải thích chi tiết

### Vì sao cần môi trường riêng?

Giả sử dự án phân tích churn cần một phiên bản thư viện đã được nhóm thống nhất, trong khi dự án thử nghiệm khác cần phiên bản mới hơn. Cài mọi thứ vào một nơi chung khiến cập nhật một gói có thể đổi hành vi của dự án kia. Mỗi dự án có `.venv` riêng giúp giới hạn thay đổi và làm rõ môi trường cần kích hoạt trước khi chạy.

Môi trường ảo không bảo đảm mọi máy cho kết quả giống hệt. Python khác phiên bản, hệ điều hành, thư viện phụ thuộc hệ thống hoặc dữ liệu đầu vào vẫn có thể tạo khác biệt. Vì vậy cần ghi rõ cách dựng môi trường, lưu tệp yêu cầu và tránh sửa trực tiếp môi trường sau khi đã ghi phiên bản mà không cập nhật cấu hình.

> [!TIP] Cài đúng Python
> Kích hoạt `.venv`, rồi dùng `python -m pip install ...`. Nếu có nhiều trình thông dịch trên máy, kiểm tra `python --version` và đường dẫn `python` trước khi cài gói.

> [!WARNING] Không chia sẻ môi trường
> Không cần đưa toàn bộ thư mục `.venv` lên kho mã. Thư mục này có đường dẫn và tệp thực thi phụ thuộc máy; hãy chia sẻ tệp cấu hình cùng hướng dẫn để tạo lại.

> [!NOTE] Khóa phiên bản
> `requirements.txt` được tạo bằng `pip freeze` ghi lại chính xác các gói trong môi trường tại thời điểm đó. Với dự án cần kiểm soát phụ thuộc chặt hơn, có thể dùng công cụ quản lý dự án hỗ trợ tệp khóa; hãy chọn một quy trình và ghi rõ phiên bản Python dự kiến.

### Chọn notebook hay script

Notebook hỗ trợ đặt lời giải thích cạnh kết quả và thử từng bước. Nó hữu ích khi xem phân phối dữ liệu, kiểm tra giá trị thiếu hoặc vẽ biểu đồ. Script hợp với tác vụ cần chạy tuần tự, như nạp tệp, làm sạch và lưu kết quả. Một dự án có thể dùng cả hai: notebook để tìm hiểu, sau đó chuyển logic ổn định thành hàm trong `src` và gọi từ script.

Notebook nên được chạy từ trên xuống trước khi chia sẻ để trạng thái trong bộ nhớ khớp với thứ tự trình bày. Script nên có điểm bắt đầu rõ ràng và dùng đường dẫn dữ liệu có chủ đích. Trong cả hai cách, tránh phụ thuộc vào biến hoặc thư viện chỉ tồn tại vì đã chạy một lệnh cài đặt thủ công mà chưa ghi lại.

## 7. Ví dụ minh họa

Giả sử Mai bắt đầu dự án dự đoán churn và muốn dùng `pandas` để đọc dữ liệu. Mai làm theo các bước sau:

1. Tạo thư mục `churn-project`, mở terminal tại thư mục đó và tạo `.venv` bằng `python -m venv .venv`. Việc đặt môi trường trong dự án làm cho lựa chọn môi trường dễ nhận biết.
2. Kích hoạt môi trường theo hệ điều hành. Mai kiểm tra phiên bản Python bằng `python --version`; nếu lệnh không hoạt động, Mai kiểm tra cách cài Python và đường dẫn trước khi tiếp tục.
3. Cài gói bằng `python -m pip install pandas`. Dùng `python -m pip` để pip gắn với trình thông dịch hiện hành.
4. Ghi lại các gói đã cài bằng `python -m pip freeze > requirements.txt`. Tệp này đi cùng mã nguồn để người khác cài lại bằng `python -m pip install -r requirements.txt` trong môi trường mới.
5. Tạo `notebooks/` cho phần khám phá dữ liệu và `src/` cho hàm xử lý dùng lại. Mai không đưa `.venv/` vào kho mã, nhưng ghi cách tạo môi trường trong `README.md`.

Nếu Mai chỉ chạy một ô trong notebook sau khi đã thay đổi ô trước đó, kết quả có thể phụ thuộc trạng thái còn trong bộ nhớ. Chạy notebook từ đầu hoặc chuyển bước xử lý ổn định thành script giúp quy trình dễ kiểm tra hơn.

## 8. Thực hành

Tạo một dự án trống tên `sales-lab` và chuẩn bị môi trường để cài `numpy` cùng `pandas`. Chọn notebook làm nơi khám phá, đồng thời chuẩn bị một script nhỏ có thể chạy độc lập.

- [ ] Tạo và kích hoạt `.venv`.
- [ ] Xác nhận phiên bản Python và pip thuộc môi trường vừa tạo.
- [ ] Cài `numpy` và `pandas` bằng `python -m pip`.
- [ ] Ghi các phiên bản vào `requirements.txt`.
- [ ] Tạo `data/`, `notebooks/`, `src/` và `README.md`.
- [ ] Ghi vào README cách tạo môi trường, cài gói và thoát môi trường.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trình tự tổng quát là tạo thư mục dự án, chạy `python -m venv .venv`, kích hoạt theo hệ điều hành, rồi chạy `python -m pip install numpy pandas`. Sau đó dùng `python -m pip freeze > requirements.txt`. Tạo các thư mục `data/`, `notebooks/`, `src/`; README ghi lệnh tương ứng với hệ điều hành. Tệp `.venv/` không cần chia sẻ vì mỗi người có thể dựng lại môi trường từ hướng dẫn và danh sách gói.

</details>

## 9. Những lỗi thường gặp

- **Nhầm môi trường ảo với bản Python hoàn toàn độc lập** — `venv` chủ yếu tách gói cài đặt; nó vẫn dựa vào Python nền và hệ điều hành.
- **Nhầm cài gói với ghi phiên bản** — lệnh `pip install` cài gói, còn `pip freeze` ghi trạng thái gói thành văn bản.
- **Nhầm `requirements.txt` với thư viện** — đây là tệp cấu hình để cài đặt, không phải module có thể import.
- **Nhầm notebook với script** — notebook chạy theo ô và giữ trạng thái, script thường chạy tuần tự từ đầu.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích môi trường ảo giúp hai dự án tránh ảnh hưởng lẫn nhau như thế nào.
2. Hãy mô tả các bước tạo môi trường, kích hoạt và cài một thư viện.
3. Hãy giải thích `requirements.txt` hỗ trợ tái lập ra sao và còn giới hạn gì.
4. Hãy nêu một tình huống phù hợp với notebook và một tình huống phù hợp với script.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của môi trường ảo trong một dự án Python là gì?

A. Tách vùng cài gói của dự án khỏi các dự án khác.  
B. Biến chương trình Python thành ứng dụng web có giao diện.  
C. Tự động làm sạch mọi dữ liệu đầu vào.  
D. Sao lưu toàn bộ tệp dự án lên máy chủ.  

**Đáp án:** A. **Giải thích:** `venv` tạo vùng gói riêng cho dự án; nó không tự tạo giao diện, làm sạch dữ liệu hay sao lưu mã.

### Câu 2

Lệnh nào cài `pandas` vào trình thông dịch Python đang được gọi?

A. `python pandas install`  
B. `python -m pip install pandas`  
C. `import pip pandas`  
D. `python -m venv pandas`  

**Đáp án:** B. **Giải thích:** `python -m pip` gọi pip qua trình thông dịch đó. Lệnh A sai cú pháp, C không phải cú pháp import hợp lệ, D tạo môi trường tên pandas.

### Câu 3

Điều nào mô tả đúng tệp được tạo bởi `python -m pip freeze > requirements.txt`?

A. Nó lưu dữ liệu đầu vào đã làm sạch thành bảng.  
B. Nó chứa các hàm Python để gọi bằng `import`.  
C. Nó ghi danh sách gói và phiên bản hiện được cài trong môi trường.  
D. Nó đóng gói thư mục `.venv` để chuyển nguyên sang máy khác.  

**Đáp án:** C. **Giải thích:** `pip freeze` xuất danh sách gói đã cài cùng phiên bản; nó không lưu dữ liệu, định nghĩa hàm hay đóng gói môi trường.

### Câu 4

Lựa chọn nào phù hợp nhất khi muốn chạy lại tuần tự một quy trình ổn định từ đầu?

A. Chỉ lưu kết quả cuối trong một ô notebook.  
B. Dùng script Python với các bước được sắp theo thứ tự.  
C. Chạy các ô notebook theo thứ tự ngẫu nhiên.  
D. Cài thư viện toàn cục mỗi lần chạy chương trình.  

**Đáp án:** B. **Giải thích:** Script chạy các bước theo trình tự rõ ràng; trạng thái notebook có thể phụ thuộc thứ tự chạy ô, còn cài gói toàn cục không giúp quy trình tái lập.

### Câu 5

Những việc nào giúp người khác dựng lại môi trường dự án? (chọn nhiều)

A. Chia sẻ hướng dẫn tạo `.venv` và cài gói.  
B. Chỉ gửi ảnh chụp màn hình danh sách thư viện.  
C. Lưu tệp yêu cầu có phiên bản gói.  
D. Đưa riêng thư mục `.venv` lên kho mã và bỏ hướng dẫn.  

**Đáp án:** A, C. **Giải thích:** Hướng dẫn cùng danh sách gói hỗ trợ tạo môi trường mới. Ảnh chụp khó dùng tự động, còn `.venv` phụ thuộc máy và không thay thế hướng dẫn.

### Câu 6

Đúng hay sai: Kích hoạt `.venv` thường khiến lệnh `python` và `pip` sử dụng môi trường của dự án.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kích hoạt điều chỉnh môi trường shell để các lệnh thường dùng trỏ tới trình thông dịch và pip trong `.venv`.

### Câu 7

Vì sao không nên xem `requirements.txt` là bảo đảm tuyệt đối rằng mọi máy sẽ chạy giống hệt?

**Đáp án:** Tệp này ghi lại gói và phiên bản, nhưng khác biệt về Python, hệ điều hành, phụ thuộc hệ thống hoặc dữ liệu vẫn có thể ảnh hưởng kết quả. Vì vậy cần ghi thêm điều kiện và hướng dẫn phù hợp.

## 12. Tóm tắt kiến thức

- Môi trường ảo giúp tách các gói của từng dự án.
- Dùng `python -m pip` để cài gói gắn với trình thông dịch đang chọn.
- `pip freeze` ghi trạng thái phiên bản; `pip install -r` cài từ danh sách đó.
- Lưu mã, cấu hình và hướng dẫn; thường không chia sẻ thư mục `.venv`.
- Notebook thuận tiện cho khám phá tương tác; script phù hợp quy trình tuần tự có thể chạy lại.

## 13. Tài liệu tham khảo

- Khóa học Lập trình Python cho trí tuệ nhân tạo
- Python `venv` và `pip`
- Python Packaging User Guide
- Jupyter Notebook

## 14. Bài học tiếp theo

Đọc tiếp [Dự án dữ liệu tự sinh 1: bán hàng và khách hàng](./05-du-an-du-lieu-tu-sinh-1-ban-hang-va-khach-hang.md) để áp dụng cách chuẩn bị môi trường vào một dự án dữ liệu cụ thể.
