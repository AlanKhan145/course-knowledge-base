---
id: "webdev--19"
title: "Python: hàm, cấu trúc dữ liệu và ứng dụng backend"
description: "Giải thích cách tổ chức hàm và dữ liệu trong Python, đồng thời chọn được hướng ứng dụng phù hợp cho backend và các lĩnh vực liên quan."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "python", "cau-truc-du-lieu", "web-development"]
objectives:
  - "Giải thích vai trò của hàm và các cấu trúc dữ liệu Python cơ bản."
  - "So sánh thế mạnh của Python với Go và JavaScript theo nhu cầu dự án."
  - "Liệt kê các lĩnh vực ứng dụng và hệ sinh thái thư viện Python."
  - "Vận dụng hàm, list và dictionary để xử lý dữ liệu đầu vào đơn giản."
prerequisites:
  - "Python: cú pháp, kiểu dữ liệu và luồng điều khiển"
assessment: true
---

# Python: hàm, cấu trúc dữ liệu và ứng dụng backend

> [!SUMMARY] Tóm tắt nhanh
> Hàm và cấu trúc dữ liệu giúp chia nhỏ logic, biểu diễn dữ liệu rõ ràng và tái sử dụng xử lý trong một chương trình Python. Bài này nối nền tảng cú pháp với cách Python được dùng trong backend, dữ liệu, tự động hóa và các lĩnh vực khác.

## 1. Tổng quan

Ở bài [Python: cú pháp, kiểu dữ liệu và luồng điều khiển](./07-python-cu-phap-kieu-du-lieu-va-luong-dieu-khien.md), bạn đã làm quen với cách viết chương trình và điều khiển luồng chạy. Khi chương trình nhận nhiều loại dữ liệu hoặc có nhiều bước xử lý, ta cần gom logic vào hàm và chọn cấu trúc lưu trữ phù hợp. Python nổi bật bởi cú pháp dễ đọc cùng hệ sinh thái thư viện rộng. Hiểu được điểm mạnh và giới hạn của Python giúp bạn chọn công cụ đúng với bài toán web.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của hàm và các cấu trúc dữ liệu Python cơ bản.
- [ ] So sánh thế mạnh của Python với Go và JavaScript theo nhu cầu dự án.
- [ ] Liệt kê các lĩnh vực ứng dụng và hệ sinh thái thư viện Python.
- [ ] Vận dụng hàm, list và dictionary để xử lý dữ liệu đầu vào đơn giản.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Python: cú pháp, kiểu dữ liệu và luồng điều khiển](./07-python-cu-phap-kieu-du-lieu-va-luong-dieu-khien.md). Bạn cần nhớ biến giữ giá trị, điều kiện chọn nhánh và vòng lặp xử lý nhiều phần tử. Python phân biệt các kiểu như số, chuỗi và boolean; ở bài này ta dùng thêm list, tuple, set và dictionary để nhóm dữ liệu.

## 4. Thử đoán trước

1. Nếu phải xử lý từng dòng dữ liệu nhiều lần, vì sao nên đặt logic vào một hàm?
2. Dữ liệu hồ sơ người dùng có tên và email nên được lưu theo cách nào để truy cập từng trường dễ dàng?
3. Python có thể dùng cho backend web ngoài việc viết script nhỏ không?

## 5. Kiến thức cốt lõi

### 5.1. Hàm làm chương trình dễ tổ chức

**Function** (hàm) là một khối lệnh có tên, có thể nhận đầu vào và trả kết quả. Hàm giúp chia chương trình thành phần nhỏ, tái sử dụng code và làm rõ ý định. Thay vì viết phép chuẩn hóa tên ở nhiều nơi, ta định nghĩa một lần rồi gọi lại.

```python
def normalize_name(name):
    return name.strip().title()

names = ["  lan", "minh "]
clean_names = [normalize_name(name) for name in names]
```

Hàm `normalize_name` nhận chuỗi, bỏ khoảng trắng đầu cuối và viết hoa chữ đầu. Biến `clean_names` là list chứa kết quả xử lý cho từng phần tử. Hàm nên có nhiệm vụ đủ rõ để dễ đọc, kiểm tra và thay đổi.

### 5.2. Cấu trúc dữ liệu biểu diễn các kiểu tập hợp

**Data structure** (cấu trúc dữ liệu) là cách tổ chức nhiều giá trị để truy cập và xử lý. Python có các cấu trúc thường gặp sau:

| Cấu trúc | Đặc điểm | Ví dụ phù hợp |
|---|---|---|
| `list` | Có thứ tự, có thể thay đổi, cho phép phần tử trùng | Danh sách sản phẩm |
| `tuple` | Có thứ tự, thường dùng cho nhóm giá trị cố định | Tọa độ gồm hai thành phần |
| `set` | Tập hợp giá trị duy nhất, không dựa vào vị trí | Nhãn không trùng |
| `dict` | Ánh xạ khóa sang giá trị | Hồ sơ có tên và email |

Chọn cấu trúc dựa trên thao tác cần làm: giữ thứ tự, chống trùng hay truy xuất theo khóa. Không phải dữ liệu nào cũng nên biến thành list; một dictionary biểu diễn hồ sơ thường tự mô tả tốt hơn.

### 5.3. Dữ liệu đi qua một luồng xử lý

Trong ứng dụng backend, một yêu cầu thường đi qua các bước: tiếp nhận dữ liệu, kiểm tra, xử lý bằng hàm, rồi trả kết quả. Cấu trúc dữ liệu giúp giữ thông tin giữa các bước.

```mermaid
flowchart LR
    A["Dữ liệu yêu cầu"] --> B["Kiểm tra đầu vào"]
    B --> C["Hàm xử lý"]
    C --> D["Kết quả phản hồi"]
```

Ví dụ, một API nhận danh sách tên, kiểm tra chuỗi rỗng, chuẩn hóa tên rồi trả danh sách đã xử lý. Đây chỉ là logic minh họa; API thực tế còn cần xử lý lỗi và quy tắc giao tiếp HTTP.

### 5.4. Hệ sinh thái Python giải quyết nhiều loại việc

**Ecosystem** (hệ sinh thái) Python gồm thư viện chuẩn, framework và package do cộng đồng phát triển. Với web, Django và Flask là các framework phổ biến. Với phân tích dữ liệu, Pandas và NumPy hỗ trợ thao tác bảng và tính toán số. Với machine learning, TensorFlow và PyTorch cung cấp công cụ xây dựng mô hình. Với scripting và automation, thư viện chuẩn tiện dụng và nhiều package cộng đồng hỗ trợ xử lý công việc lặp lại.

Thư viện có sẵn giúp tránh tự viết mọi thứ từ đầu, tăng tốc phát triển và dành thời gian cho bài toán chính. Tuy vậy, cần hiểu thư viện đang làm gì và chọn thư viện phù hợp, thay vì thêm package cho mọi việc.

### 5.5. Chọn Python theo bài toán

Python dễ tiếp cận, linh hoạt, viết nhanh và có thế mạnh rõ ở data, AI, automation, scripting và prototype. Go thường hợp với dịch vụ backend gọn, hiệu năng cao, concurrency và cloud-native. JavaScript rất mạnh ở frontend và full-stack web khi cùng một ngôn ngữ được dùng ở trình duyệt lẫn máy chủ.

| Nhu cầu | Hướng phù hợp để cân nhắc |
|---|---|
| Học nhanh, phân tích dữ liệu, AI hoặc tự động hóa | Python |
| Dịch vụ gọn, cần concurrency và hiệu năng hệ thống | Go |
| Full-stack web dùng chung ngôn ngữ với frontend | JavaScript |

Đây là định hướng, không phải quy tắc tuyệt đối. Quyết định còn phụ thuộc yêu cầu hiệu năng, đội ngũ và hệ thống hiện có.

### 5.6. Python cần nhiều hơn cú pháp

Python có hỗ trợ **class** (lớp) để tổ chức code theo **object-oriented programming**, thường viết tắt OOP (lập trình hướng đối tượng). Các khái niệm cần học gồm object (đối tượng), class, inheritance (kế thừa), encapsulation (đóng gói) và method (phương thức). Khi dự án lớn dần, cách tổ chức này có thể giúp mô hình hóa các khái niệm và trách nhiệm.

Lộ trình nền tảng thường gồm Python Basics: chạy chương trình, biến, input/output, toán tử, điều kiện và vòng lặp; Functions Basics; kiểu và cấu trúc dữ liệu gồm số, chuỗi, boolean, list, tuple, set, dictionary; cấu trúc dữ liệu và thuật toán; sau đó là class và OOP. Cấu trúc dữ liệu và thuật toán giúp tư duy giải quyết vấn đề tốt hơn, viết code hiệu quả hơn và chuẩn bị cho phỏng vấn kỹ thuật.

## 6. Giải thích chi tiết

Python là ngôn ngữ bậc cao, thường được mô tả là ngôn ngữ thông dịch, nổi tiếng vì sự đơn giản, dễ đọc và đa dụng. Mô tả “thông dịch” không đồng nghĩa Python yếu. Python không phải lúc nào cũng nhanh nhất, nhưng tốc độ phát triển, thư viện phong phú và khả năng ứng dụng rộng tạo nên giá trị thực tế. Với web, Python có thể xây website, blog, REST API và hệ thống quản trị. Backend mức vừa, cần triển khai nhanh, có thể là lựa chọn hợp lý.

Python phù hợp với người mới, người muốn học backend dễ tiếp cận, người làm phân tích dữ liệu, học machine learning, viết automation/script, làm prototype nhanh hoặc muốn học một ngôn ngữ đa dụng. Trong thực tế, Python có thể đọc CSV/Excel, lọc và tính dữ liệu, trực quan hóa rồi lập báo cáo; huấn luyện mô hình, xử lý đầu vào, đánh giá mô hình và triển khai demo AI; tự động hóa thao tác lặp, xử lý file, đổi tên dữ liệu hàng loạt; hoặc tạo công cụ hỗ trợ học tập và công việc. Python còn xuất hiện trong giáo dục, kiểm thử và công cụ DevOps.

Ưu điểm của Python là dễ đọc, thân thiện với người mới, thường cần ít code hơn cho cùng một bài toán, dùng được trong nhiều lĩnh vực, có framework và thư viện nổi tiếng, cùng cộng đồng lớn cung cấp nhiều ví dụ và tài liệu. Python đặc biệt nổi bật trong AI, dữ liệu và automation. Nó không chỉ dành cho người mới: developer chuyên nghiệp, data analyst, ML engineer và backend developer đều có thể dùng Python. Nó cũng không chỉ dành cho script nhỏ: có thể xây web app, backend, pipeline dữ liệu, hệ thống AI và công cụ nội bộ lớn.

Tuy nhiên, dễ học không có nghĩa là không cần học kỹ. Cần nắm biến, kiểu dữ liệu, hàm, cấu trúc dữ liệu, module, class và OOP; đồng thời rèn tư duy lập trình, giải quyết vấn đề, tổ chức dự án và cách dùng thư viện hợp lý. Python có thể không tối ưu nhất khi cần hiệu năng hệ thống rất cao, tối ưu tài nguyên mạnh, service cấp thấp hoặc concurrency là trọng tâm; cũng có môi trường yêu cầu kiểu tĩnh chặt chẽ hơn. Khi chọn ngôn ngữ, hãy bắt đầu từ yêu cầu của hệ thống chứ không chỉ từ độ phổ biến.

> [!TIP] Mẹo
> Hãy chọn một cấu trúc dữ liệu trước khi viết vòng lặp: danh sách cần thứ tự thì cân nhắc `list`, còn dữ liệu có trường tên rõ thì cân nhắc `dict`.

> [!WARNING] Cảnh báo
> Đừng chỉ học cú pháp rồi bỏ qua tổ chức dự án, cấu trúc dữ liệu và cách xử lý lỗi. Một chương trình chạy được trong ví dụ nhỏ chưa chắc đã đủ rõ ràng khi dữ liệu và chức năng tăng lên.

> [!NOTE] Ghi chú
> Tên framework và thư viện nêu ở đây là ví dụ tiêu biểu theo lĩnh vực. Công cụ phù hợp phụ thuộc yêu cầu dự án và cách nhóm phát triển làm việc.

## 7. Ví dụ minh họa

Giả sử một dịch vụ backend nhận danh sách tên người đăng ký và cần chuẩn hóa trước khi lưu. Ta muốn bỏ khoảng trắng thừa, viết hoa chữ đầu, đồng thời bỏ tên rỗng.

1. Dùng `list` để giữ nhiều tên theo thứ tự nhận được.
2. Viết hàm nhận một tên, gọi `strip()` để bỏ khoảng trắng ở hai đầu và `title()` để chuẩn hóa cách viết.
3. Duyệt danh sách, chỉ giữ giá trị sau chuẩn hóa nếu chuỗi không rỗng.
4. Trả danh sách mới để bước lưu dữ liệu dùng tiếp.

```python
def clean_name(name):
    return name.strip().title()

def clean_names(names):
    result = []
    for name in names:
        cleaned = clean_name(name)
        if cleaned:
            result.append(cleaned)
    return result

submitted_names = ["  an", "", "BÌNH "]
ready_names = clean_names(submitted_names)
```

Hàm `clean_name` tách một thao tác nhỏ để dùng lại. Hàm `clean_names` điều phối việc duyệt, kiểm tra và gom kết quả. Trong dự án thật, cần cân nhắc quy tắc tên tiếng Việt, dữ liệu không phải chuỗi và cách báo lỗi; ví dụ này chỉ minh họa cách kết hợp hàm, list, điều kiện và vòng lặp.

## 8. Thực hành

Viết hàm `summarize_tasks(tasks)` nhận list các dictionary, mỗi dictionary có khóa `"title"` và `"done"`. Hàm trả về dictionary có hai khóa `"total"` và `"completed"`, lần lượt là tổng số việc và số việc đã hoàn tất. Tự tạo ít nhất ba mục để kiểm tra bằng tay.

- [ ] Hàm có tên và tham số rõ nghĩa.
- [ ] Dùng vòng lặp để đếm số việc hoàn tất.
- [ ] Trả về dictionary với đủ hai khóa yêu cầu.
- [ ] Thử với list rỗng và list có việc đã hoàn tất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
def summarize_tasks(tasks):
    completed = 0
    for task in tasks:
        if task["done"]:
            completed += 1
    return {"total": len(tasks), "completed": completed}
```

`len(tasks)` đếm tổng số mục, còn biến `completed` chỉ tăng khi trường `done` có giá trị đúng. Dictionary giúp người gọi đọc kết quả theo tên trường.
</details>

## 9. Những lỗi thường gặp

- **Nhầm list với dictionary** — list truy cập theo vị trí; dictionary truy cập theo khóa có tên.
- **Nhầm dễ học với không cần học kỹ** — cú pháp dễ đọc vẫn cần nền tảng kiểu dữ liệu, hàm, module và cách tổ chức code.
- **Nhầm ngôn ngữ thông dịch với yếu** — Python không luôn nhanh nhất, nhưng thư viện và tốc độ phát triển khiến nó mạnh trong nhiều ứng dụng.
- **Nhầm Python chỉ dành cho data hoặc script** — Python còn dùng cho web, backend, kiểm thử, giáo dục, công cụ nội bộ và hệ thống AI.

## 10. Giải thích bằng lời của bạn

1. Hàm giúp chương trình Python dễ đọc và tái sử dụng như thế nào?
2. Khi nào bạn chọn list, tuple, set hoặc dictionary?
3. Vì sao Python có thể hữu ích dù không phải lựa chọn tối ưu cho mọi yêu cầu hiệu năng?
4. Hãy nêu một công việc hằng ngày có thể tự động hóa bằng Python và mô tả dữ liệu cần xử lý.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của hàm trong Python là gì?

A. Tách logic thành phần có thể gọi lại và dễ hiểu hơn  
B. Tự động lưu mọi biến vào cơ sở dữ liệu của ứng dụng  
C. Thay thế hoàn toàn cấu trúc dữ liệu trong chương trình  
D. Làm mọi đoạn code chạy nhanh hơn trong mọi trường hợp  

**Đáp án:** A. **Giải thích:** Hàm gom logic thành khối có tên, có thể nhận đầu vào, trả kết quả và tái sử dụng. Hàm không tự lưu dữ liệu, thay thế cấu trúc dữ liệu hay bảo đảm tăng tốc.

### Câu 2

Một nhóm cần lưu hồ sơ với các trường tên và email, sau đó truy cập từng trường theo tên. Cấu trúc nào phù hợp nhất?

A. `set` vì luôn giữ thứ tự các trường  
B. `dict` vì ánh xạ khóa như `"name"` sang giá trị  
C. `tuple` vì có thể tra cứu bằng mọi tên khóa  
D. `list` vì phần tử được truy cập bằng tên trường  

**Đáp án:** B. **Giải thích:** Dictionary ánh xạ khóa sang giá trị nên phù hợp với hồ sơ có trường tên. Set không đảm bảo thứ tự trường, tuple không truy cập bằng tên khóa theo cách đó, còn list chủ yếu truy cập theo vị trí.

### Câu 3

Những lĩnh vực nào có thư viện hoặc ứng dụng tiêu biểu trong hệ sinh thái Python? (chọn nhiều)

A. Web với Django và Flask  
B. Machine learning với TensorFlow và PyTorch  
C. Chỉ thiết kế giao diện bằng HTML và CSS  
D. Phân tích dữ liệu với Pandas và NumPy  

**Đáp án:** A, B, D. **Giải thích:** Django và Flask phục vụ web, TensorFlow và PyTorch thường dùng cho machine learning, Pandas và NumPy hỗ trợ dữ liệu. HTML và CSS không phải lĩnh vực thư viện Python được liệt kê ở đây.

### Câu 4

Đúng hay sai: Vì Python thường được gọi là ngôn ngữ thông dịch nên nó chỉ phù hợp với script nhỏ và không thể dùng xây backend web.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Python có thể xây website, REST API, hệ thống quản trị, pipeline dữ liệu và công cụ lớn. Nó không phải lúc nào cũng nhanh nhất, nhưng tốc độ phát triển và thư viện rộng đem lại giá trị đáng kể.

### Câu 5

Giả sử một nhóm muốn dùng cùng một ngôn ngữ ở frontend và backend. Lựa chọn nào thường tiện hơn theo định hướng công nghệ?

A. Python vì chỉ có thể chạy trong trình duyệt  
B. Go vì đây là ngôn ngữ duy nhất hỗ trợ web  
C. JavaScript vì dùng được ở frontend và backend  
D. Pandas vì là framework full-stack  

**Đáp án:** C. **Giải thích:** JavaScript mạnh ở frontend và full-stack web, nên có thể thuận tiện khi muốn dùng chung ngôn ngữ ở trình duyệt và máy chủ. Pandas là thư viện dữ liệu, còn Go và Python đều có thể làm backend nhưng không phải đáp án về lựa chọn chung ngôn ngữ frontend/backend ở đây.

### Câu 6

Nêu hai lý do khiến Python hữu ích trong công việc và một giới hạn cần cân nhắc khi chọn Python cho dịch vụ backend.

**Đáp án:** Python dễ đọc, viết nhanh và có hệ sinh thái thư viện phong phú cho web, dữ liệu, AI hoặc automation. Nếu dịch vụ cần hiệu năng hệ thống rất cao hay tối ưu tài nguyên mạnh, có thể cần cân nhắc ngôn ngữ khác phù hợp hơn.

## 12. Tóm tắt kiến thức

- Hàm chia nhỏ chương trình, tái sử dụng logic và làm code rõ mục đích hơn.
- List, tuple, set và dictionary biểu diễn các nhu cầu lưu trữ khác nhau.
- Hệ sinh thái Python có công cụ cho web, dữ liệu, machine learning, scripting và automation.
- Python dễ đọc, linh hoạt, đa dụng; Go và JavaScript có thế mạnh khác theo yêu cầu.
- Học Python cần đi xa hơn cú pháp: cấu trúc dữ liệu, thuật toán, module, class và tổ chức dự án đều quan trọng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Tên khái niệm nên tự đọc thêm: Python Functions, Python Data Structures, Object-Oriented Programming, Django, Flask, Pandas, NumPy

## 14. Bài học tiếp theo

Tiếp tục với [Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng](./09-ruby-cu-phap-kieu-du-lieu-va-huong-doi-tuong.md) để so sánh thêm một ngôn ngữ backend và cách tổ chức chương trình theo hướng đối tượng.
