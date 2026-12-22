---
id: accessible-ux-writing--bai-004
title: "Screen Readers – and How They Work"
description: "Hiểu cách trình đọc màn hình nhận ngữ nghĩa và thực hành sửa nhãn, cấu trúc cho một trang web."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: [accessibility, screen-reader, ux-writing, html]
objectives:
  - Giải thích luồng thông tin từ HTML đến trình đọc màn hình.
  - Phân biệt tên truy cập, vai trò và trạng thái của thành phần.
  - Sửa nhãn và kiểm tra một biểu mẫu bằng bàn phím và trình đọc màn hình.
assessment: true
---

# Screen Readers – and How They Work

**Khóa học** — Accessible UX Writing  
**Module 02** — Course I: Accessible On-Screen Text  
**Thứ tự** — Bài 004 · VIDEO_LECTURE · Thời lượng video theo metadata 4,0 phút  
**Trang khóa học** — [Accessible UX Writing](https://www.udemy.com/course/accessible-ux-writing)

> [!SUMMARY]
> Trình đọc màn hình sử dụng thông tin ngữ nghĩa do ứng dụng và nền tảng cung cấp để diễn đạt nội dung bằng giọng nói hoặc chữ nổi. Nhãn rõ nghĩa, cấu trúc hợp lý và trạng thái được cập nhật giúp người dùng hiểu và thao tác với giao diện.

## 1. Tổng quan

Bạn mở trang đặt vé và nghe trình đọc màn hình thông báo “Nút, tiếp tục”. Bạn sẽ đi đến bước chọn ghế hay xác nhận thanh toán? Một nhãn phù hợp như “Chọn ghế” giúp người dùng dự đoán kết quả của thao tác. Bài học tập trung vào trải nghiệm trên web và cách người viết nội dung phối hợp với người thiết kế, lập trình viên để kiểm tra trải nghiệm đó.

Bài tập bổ trợ được tự biên soạn theo chủ đề. Thời gian dự kiến 25 phút gồm đọc và thực hành.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục sau.

- [ ] Mô tả vai trò của trình duyệt, API trợ năng và trình đọc màn hình.
- [ ] Nhận diện tên truy cập, vai trò và trạng thái của một nút hoặc ô nhập.
- [ ] Viết nhãn cho nút chỉ có biểu tượng và trường nhập liệu.
- [ ] Dùng bàn phím cùng một trình đọc màn hình để kiểm tra một biểu mẫu nhỏ.
- [ ] Ghi lại vấn đề theo nội dung được đọc, thao tác và kết quả mong đợi.

## 3. Kiến thức cần chuẩn bị

- Biết đọc HTML cơ bản như `<button>`, `<label>`, `<input>` và tiêu đề `<h1>`.
- Có trình duyệt và bàn phím. Nếu có thể, chuẩn bị NVDA trên Windows hoặc VoiceOver trên thiết bị Apple.
- Có thể mở một tệp HTML cục bộ trong trình duyệt để làm ví dụ ở mục 7.

## 4. Thử đoán trước

1. Nếu một nút chỉ có biểu tượng kính lúp và không có tên truy cập, người nghe có biết nút làm gì không?
2. Nếu chữ “Email” nằm cạnh ô nhập nhưng không được liên kết với ô, điều gì có thể xảy ra khi người dùng nhảy thẳng đến trường đó?
3. Khi thông báo “Đã lưu” xuất hiện trên màn hình, làm thế nào để người không nhìn màn hình biết thao tác đã hoàn tất?

Hãy ghi dự đoán rồi đối chiếu với mục 5 và 7.

## 5. Kiến thức cốt lõi

### 5.1. Trình đọc màn hình nhận thông tin như thế nào?

**Trình đọc màn hình** (screen reader) là công nghệ hỗ trợ cho phép người dùng khám phá và thao tác với nội dung qua giọng nói hoặc màn hình chữ nổi tương thích. Trên web, trình duyệt diễn giải HTML, CSS và các ngữ nghĩa trợ năng, rồi cung cấp thông tin qua các giao diện lập trình trợ năng của nền tảng.

**Cây trợ năng** (accessibility tree) biểu diễn các đối tượng và thuộc tính có ý nghĩa đối với công nghệ hỗ trợ. Nó có liên hệ với cấu trúc tài liệu HTML nhưng không nhất thiết chứa mọi nút của DOM. Một phần tử trang trí có thể không xuất hiện trong cây. Nội dung được đọc còn phụ thuộc vào trình đọc, chế độ điều hướng và thiết lập của người dùng.

```mermaid
flowchart TD
    A["HTML, CSS và trạng thái giao diện"] --> B["Trình duyệt xác định ngữ nghĩa"]
    B --> C["Cây và API trợ năng"]
    C --> D["Trình đọc màn hình"]
    D --> E["Giọng nói hoặc chữ nổi"]
    D --> F["Lệnh điều hướng và thao tác"]
    F --> B
```

*Sơ đồ 1. Luồng khái quát trên web. API trợ năng là giao diện trao đổi với công nghệ hỗ trợ. Cách triển khai cụ thể thay đổi theo nền tảng.*

![Sơ đồ W3C về mối liên hệ giữa nội dung web, công cụ, trình duyệt, công nghệ hỗ trợ và người dùng](https://www.w3.org/WAI/content-images/components/relate.png)

*Hình 1. Các thành phần của khả năng tiếp cận web theo [W3C WAI](https://www.w3.org/WAI/fundamentals/components/). Trang có mô tả dài của hình.*

### 5.2. Tên, vai trò và trạng thái

Khi gặp một thành phần tương tác, trình đọc có thể thông báo **tên truy cập** (accessible name), **vai trò** (role) và trạng thái liên quan. Tên cho biết thành phần là gì, vai trò cho biết loại điều khiển và trạng thái cho biết tình trạng hiện tại. Thứ tự và câu nói thực tế có thể khác nhau giữa các trình đọc.

| Thuộc tính | Ví dụ ở nút bật thông báo | Ý nghĩa |
|---|---|---|
| Tên truy cập | Thông báo | Người dùng biết nút điều khiển gì |
| Vai trò | Nút chuyển trạng thái | Người dùng biết loại thao tác |
| Trạng thái | Đang bật | Người dùng biết lựa chọn hiện tại |

Với nút chuyển trạng thái, thuộc tính `aria-pressed` có thể biểu thị trạng thái nhấn. Nếu dùng thuộc tính này, hãy cập nhật giá trị khi trạng thái thay đổi và giữ tên nút ổn định.

### 5.3. Nhãn ảnh và nút biểu tượng

Ảnh có thông tin cần văn bản thay thế truyền đạt thông tin phù hợp với ngữ cảnh. Nếu ảnh là nội dung duy nhất của nút hoặc liên kết, tên truy cập cần nói rõ hành động hay đích đến. Với ảnh trang trí lặp lại nội dung bên cạnh, `alt=""` thường phù hợp để tránh đọc lặp.

![Biểu tượng máy in dùng cho chức năng in trang](https://www.w3.org/WAI/content-images/tutorials/images/print.png)

*Hình 2. Biểu tượng in trong [ví dụ ảnh chức năng của W3C](https://www.w3.org/WAI/tutorials/images/functional/). Nếu biểu tượng là nội dung duy nhất của nút in, tên phù hợp có thể là “In trang này”.*

| Tình huống | Cách viết gợi ý |
|---|---|
| Nút kính lúp | “Tìm kiếm” |
| Liên kết logo về trang chủ | “Trang chủ của cửa hàng” |
| Ảnh trang trí cạnh tiêu đề đã có chữ | `alt=""` nếu ảnh không thêm thông tin |
| Biểu đồ số liệu phức tạp | Tóm tắt xu hướng và cung cấp dữ liệu hoặc mô tả chi tiết ở gần |

### 5.4. Cấu trúc và điều hướng

Người dùng có thể đọc tuần tự hoặc chuyển nhanh qua tiêu đề, liên kết, trường nhập và các thành phần khác. Dùng tiêu đề HTML theo cấu trúc nội dung, liên kết có tên dễ hiểu và thứ tự thao tác bàn phím hợp lý. Trình đọc có các chế độ khác nhau khi đọc tài liệu và khi nhập liệu.

```mermaid
flowchart TD
    A["Mở trang"] --> B{"Cách điều hướng"}
    B --> C["Đọc tuần tự"]
    B --> D["Nhảy đến tiêu đề hoặc liên kết"]
    C --> E["Chọn trường nhập"]
    D --> E
    E --> F["Nhập và gửi biểu mẫu"]
    F --> G["Nhận thông báo kết quả"]
```

*Sơ đồ 2. Hai cách khám phá nội dung có thể dẫn đến cùng một tác vụ. Điều hướng cụ thể tùy trình đọc và nền tảng.*

### 5.5. Công cụ thường gặp

| Công cụ | Nền tảng thường dùng | Tài liệu |
|---|---|---|
| NVDA | Windows | [Hướng dẫn NVDA](https://api.nvaccess.org/documentation/userGuide.html) |
| VoiceOver | macOS, iPhone, iPad | [Hướng dẫn VoiceOver cho Mac](https://support.apple.com/guide/voiceover/welcome/mac) |
| TalkBack | Android | [Trợ giúp TalkBack](https://support.google.com/accessibility/android/answer/6283677) |

Các phím tắt và cách đọc khác nhau giữa công cụ. Ví dụ, NVDA có chế độ duyệt và chế độ lấy tiêu điểm để hỗ trợ đọc trang và tương tác với trường nhập.

## 6. Giải thích chi tiết

### 6.1. Ưu tiên HTML có ngữ nghĩa

Một `<button>` có ngữ nghĩa nút và hành vi bàn phím mặc định. Một `<div>` có trình xử lý nhấp chuột thường thiếu các đặc tính đó nếu lập trình viên chưa bổ sung. Tên của nút có thể lấy từ văn bản bên trong hoặc từ cơ chế đặt tên truy cập phù hợp.

```html
<!-- Nút có tên truy cập từ văn bản hiển thị -->
<button type="button">Lưu thay đổi</button>

<!-- Biểu tượng cần có tên truy cập cho nút -->
<button type="button" aria-label="Tìm kiếm">
  <svg aria-hidden="true" focusable="false" width="20" height="20"
       viewBox="0 0 20 20" fill="none" stroke="currentColor">
    <circle cx="8" cy="8" r="5"></circle>
    <path d="M12 12 L18 18"></path>
  </svg>
</button>
```

Nếu nút đã có chữ hiển thị rõ nghĩa, thường không cần thêm `aria-label`. Tên do ARIA cung cấp có thể thay thế tên từ chữ hiển thị, vì vậy hãy tránh để hai tên mâu thuẫn.

### 6.2. Liên kết nhãn với trường nhập

Dùng `for` của `<label>` trùng với `id` của `<input>` để liên kết rõ ràng. Khi người dùng chuyển đến ô nhập, nhãn có thể được thông báo cùng loại trường và giá trị hiện tại.

```html
<label for="email">Email nhận hóa đơn</label>
<input id="email" name="email" type="email" autocomplete="email">
```

Placeholder có thể cung cấp ví dụ định dạng nhưng dễ biến mất khi nhập. Hãy giữ nhãn hiển thị rõ ràng và liên kết với trường.

### 6.3. Thông báo thay đổi trạng thái

Khi kết quả xuất hiện mà tiêu điểm vẫn ở vị trí cũ, người dùng có thể không nhận ra. Với thông báo ngắn không khẩn cấp, có thể dùng vùng `role="status"` và cập nhật nội dung khi thao tác hoàn tất. Với lỗi nhập liệu, đặt lời giải thích gần trường, liên kết bằng `aria-describedby` khi phù hợp và biểu thị trường lỗi bằng `aria-invalid`.

> [!WARNING]
> Không đưa mọi thay đổi vào vùng thông báo trực tiếp. Thông báo quá nhiều có thể làm gián đoạn việc đọc. Kiểm tra thời điểm và mức độ ưu tiên với trình đọc thực tế.

## 7. Ví dụ minh họa

**Bài toán** — Trang đăng ký nhận hóa đơn có ô email và nút lưu. Người dùng cần biết trường phải nhập gì và liệu thao tác lưu có thành công hay không.

1. Lưu đoạn mã sau vào tệp HTML, rồi mở bằng trình duyệt.
2. Dùng phím Tab để chuyển đến trường và nút. Bật trình đọc màn hình để nghe tên từng thành phần.
3. Nhập email hợp lệ theo định dạng và kích hoạt nút. Quan sát thông báo trạng thái, sau đó thử lại với email sai định dạng.

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Thông tin hóa đơn</title>
</head>
<body>
  <main>
    <h1>Thông tin hóa đơn</h1>
    <form id="form-hoa-don">
      <label for="email">Email nhận hóa đơn</label>
      <input id="email" name="email" type="email"
             autocomplete="email" required>
      <button type="submit">Lưu email</button>
    </form>
    <p id="trang-thai" role="status"></p>
  </main>
  <script>
    const form = document.querySelector("#form-hoa-don");
    const statusEl = document.querySelector("#trang-thai");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusEl.textContent = "Đã ghi nhận email trong bản minh họa.";
    });
  </script>
</body>
</html>
```

**Kết quả mong đợi** — Trường có tên “Email nhận hóa đơn”, nút có tên “Lưu email” và thông báo xuất hiện sau khi gửi hợp lệ. Cơ chế xác thực mặc định của trình duyệt có thể phản hồi khác nhau theo nền tảng. Ví dụ chỉ mô phỏng việc lưu trong trang, chưa gửi hoặc lưu email vào máy chủ.

## 8. Thực hành

**Bài tự làm** — Bạn đang sửa màn hình giỏ hàng có nút biểu tượng thùng rác cho từng sản phẩm. Hãy giúp người dùng phân biệt nút xóa của từng mặt hàng.

- [ ] Viết tên truy cập riêng cho hai nút, chẳng hạn “Xóa áo sơ mi” và “Xóa túi vải”.
- [ ] Đề xuất thông báo khi xóa thành công và xác định vị trí tiêu điểm hợp lý sau khi mục biến mất.
- [ ] Kiểm tra thứ tự Tab, tên nút và phản hồi bằng trình đọc màn hình nếu có.
- [ ] Ghi lại công cụ, phiên bản, thao tác và kết quả thực tế.

<details>
<summary>Xem gợi ý sau khi tự làm</summary>

1. Dùng nút HTML thật. Có thể đặt văn bản hiển thị hoặc dùng `aria-label` cho nút chỉ có biểu tượng.
2. Thêm tên sản phẩm để tránh nhiều nút “Xóa” giống nhau khi điều hướng qua danh sách nút.
3. Khi xóa, thông báo ví dụ “Đã xóa áo sơ mi”. Nếu nút đang được tập trung biến mất, chuyển tiêu điểm tới thành phần hợp lý còn tồn tại, chẳng hạn nút của sản phẩm kế tiếp hoặc tiêu đề giỏ hàng.
4. Kiểm tra cả trường hợp xóa sản phẩm cuối cùng và trạng thái giỏ trống.

</details>

### 8.1. Ghi nhận kết quả kiểm tra

| Tác vụ | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|
| Tìm nút xóa áo | Nghe được tên sản phẩm và hành động | Tự ghi sau khi thử |
| Kích hoạt nút | Xóa đúng sản phẩm | Tự ghi sau khi thử |
| Tiếp tục điều hướng | Tiêu điểm ở vị trí hợp lý | Tự ghi sau khi thử |

Nếu theo dõi nhiều lần thử, có thể vẽ biểu đồ số tác vụ hoàn thành. Biểu đồ dưới đây dùng số liệu giả định để luyện cách đọc, không phải kết quả kiểm thử người dùng thật.

```mermaid
xychart-beta
    title "Số tác vụ hoàn thành trong ví dụ giả định"
    x-axis ["Bản đầu", "Bản sửa"]
    y-axis "Số tác vụ" 0 --> 10
    bar [5, 8]
```

*Hình 3. Trong ví dụ giả định, bản đầu hoàn thành 5 trên 10 tác vụ và bản sửa 8 trên 10. Khi đánh giá thật, hãy ghi rõ cách chọn tác vụ, người tham gia và điều kiện thử.*

## 9. Những lỗi thường gặp

- **Dùng tên nút chung chung** — “Bấm vào đây” thiếu ngữ cảnh khi người dùng xem danh sách liên kết. Viết tên nêu rõ đích đến hoặc hành động.
- **Chỉ dựa vào màu** — Viết thêm thông báo hoặc dấu hiệu có ngữ nghĩa để nhận biết lỗi và trạng thái.
- **Dùng placeholder làm nhãn duy nhất** — Thêm nhãn liên kết với trường để ngữ cảnh còn rõ khi nhập.
- **Đặt ARIA sai** — Vai trò được khai báo có thể mâu thuẫn với hành vi thực tế. Ưu tiên phần tử HTML phù hợp và kiểm tra sau khi sửa.
- **Chỉ kiểm tra bằng công cụ tự động** — Công cụ có thể phát hiện một số lỗi kỹ thuật. Kiểm tra thủ công và thử với người dùng có thể phát hiện vấn đề về ngữ cảnh, thao tác và mức độ dễ hiểu.
- **Giả định mọi trình đọc đều nói giống nhau** — Câu thông báo có thể thay đổi theo trình đọc, trình duyệt và cài đặt.

## 10. Giải thích bằng lời của bạn

1. Vì sao cây trợ năng có thể khác DOM?
2. Một nút “Tiếp tục” cần thêm ngữ cảnh ở những trường hợp nào?
3. Bạn sẽ kiểm tra thế nào để biết thông báo lưu có được nhận biết?
4. Ghi một điều bạn còn chưa chắc và cách kiểm chứng.

## 11. Câu hỏi ôn tập

Hãy trả lời trước khi đọc dòng đáp án. Câu chọn nhiều có thể có hơn một phương án đúng.

### Câu 1

Trình đọc màn hình trên web thường nhận ngữ nghĩa của thành phần qua đâu?

A. Chỉ từ màu sắc của pixel  
B. Qua thông tin trợ năng do trình duyệt và nền tảng cung cấp  
C. Chỉ qua tên tệp HTML  
D. Qua lịch sử tìm kiếm của người dùng

**Đáp án:** B. **Giải thích:** Trình duyệt và API trợ năng cung cấp ngữ nghĩa như tên và vai trò. Màu sắc, tên tệp và lịch sử tìm kiếm không cung cấp các thông tin này.

### Câu 2

Nút chỉ có biểu tượng kính lúp dùng để tìm kiếm nên có tên truy cập nào?

A. Kính lúp màu xanh  
B. Biểu tượng số 1  
C. Tìm kiếm  
D. Nhấp ở đây

**Đáp án:** C. **Giải thích:** “Tìm kiếm” nêu hành động. Các phương án còn lại mô tả hình thức hoặc quá mơ hồ.

### Câu 3

Cách nào liên kết nhãn với ô nhập HTML một cách rõ ràng?

A. Cho `for` của `<label>` trùng `id` của `<input>`  
B. Đặt hai phần tử cùng màu  
C. Chỉ thêm placeholder  
D. Đặt nhãn ở cuối trang mà không liên kết

**Đáp án:** A. **Giải thích:** Liên kết `for` và `id` xác định nhãn của trường. Màu sắc, placeholder và vị trí đơn thuần chưa tạo liên kết này.

### Câu 4

Những cách nào giúp điều hướng trang dài bằng trình đọc màn hình? Chọn nhiều.

A. Dùng tiêu đề theo cấu trúc nội dung  
B. Đặt tên liên kết có nghĩa trong ngữ cảnh  
C. Dùng chữ đậm thay cho mọi tiêu đề HTML  
D. Kiểm tra thứ tự tiêu điểm bàn phím

**Đáp án:** A, B, D. **Giải thích:** Cấu trúc, tên liên kết và thứ tự tiêu điểm hỗ trợ điều hướng. Chữ đậm tự nó không tạo vai trò tiêu đề.

### Câu 5

Đúng hay sai? Cây trợ năng luôn chứa mọi phần tử trong DOM.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Một số phần tử DOM không được đưa vào cây trợ năng, tùy ngữ nghĩa và trạng thái hiển thị.

### Câu 6

Đúng hay sai? Khi nút đã có văn bản hiển thị rõ nghĩa, luôn phải thêm `aria-label`.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Văn bản của nút thường đã cung cấp tên truy cập. ARIA không cần thiết có thể gây lệch giữa tên hiển thị và tên được đọc.

### Câu 7

Thông báo “Đã lưu” xuất hiện sau khi bấm nút và tiêu điểm không di chuyển. Cách nào có thể giúp thông báo được nhận biết?

A. Chỉ đổi màu nút  
B. Cập nhật vùng `role="status"` phù hợp  
C. Xóa nhãn của nút  
D. Tự động chuyển tiêu điểm sang đầu trang

**Đáp án:** B. **Giải thích:** Vùng trạng thái phù hợp có thể thông báo cập nhật mà không cần chuyển tiêu điểm. Các lựa chọn khác thiếu thông báo rõ ràng hoặc gây gián đoạn.

### Câu 8

Bạn kiểm tra biểu mẫu bằng cách nào để đánh giá trải nghiệm thực tế hơn?

A. Chỉ nhìn ảnh chụp giao diện  
B. Chỉ chạy một công cụ tự động  
C. Dùng bàn phím và trình đọc màn hình để thực hiện tác vụ, sau đó thử với người dùng phù hợp khi có thể  
D. Chỉ đếm số lượng nút

**Đáp án:** C. **Giải thích:** Thực hiện tác vụ giúp phát hiện vấn đề về nhãn, tiêu điểm và phản hồi. Các phương án khác cung cấp thông tin hạn chế.

### Câu 9

Đúng hay sai? Mọi ảnh trang trí đều cần một câu mô tả dài trong thuộc tính `alt`.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Ảnh thuần trang trí thường dùng `alt=""` để công nghệ hỗ trợ có thể bỏ qua.

### Câu 10

Vì sao nhiều nút cùng tên “Xóa” trong giỏ hàng có thể gây khó hiểu?

**Đáp án:** Khi điều hướng qua danh sách nút, người dùng có thể thiếu ngữ cảnh về sản phẩm tương ứng. Nên đặt tên như “Xóa áo sơ mi” và kiểm tra tên được công bố.

## 12. Luyện thêm

```quiz
title: Luyện thêm về trình đọc màn hình
questions:
  - type: fill_blank
    prompt: "Thuộc tính của label liên kết với id của input là ___."
    blanks: [["for"]]
    explanation: "Giá trị for của label trùng với id của input."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình kiểm tra một nút."
    items: ["Xác định chức năng nút", "Kiểm tra tên và vai trò", "Kích hoạt bằng bàn phím", "Ghi kết quả và đề xuất sửa"]
    difficulty: medium
  - type: matching
    prompt: "Ghép thuộc tính với ý nghĩa."
    pairs:
      - { left: "Tên truy cập", right: "Tên giúp nhận biết thành phần" }
      - { left: "Vai trò", right: "Loại thành phần như nút hoặc ô nhập" }
      - { left: "Trạng thái", right: "Tình trạng như đang nhấn hoặc bị vô hiệu hóa" }
  - type: single
    prompt: "Tên phù hợp nhất cho nút biểu tượng in là gì?"
    options:
      - { id: A, text: "Hình vuông" }
      - { id: B, text: "In trang" }
      - { id: C, text: "Nút số 2" }
    answer: B
    explanation: "Tên nút nên cho biết hành động in trang."
```

## 13. Tóm tắt kiến thức

- Trình đọc màn hình sử dụng thông tin ngữ nghĩa được nền tảng cung cấp để hỗ trợ đọc và thao tác.
- Tên truy cập, vai trò và trạng thái giúp người dùng hiểu thành phần tương tác.
- Tiêu đề, nhãn biểu mẫu và văn bản thay thế cần phù hợp với ngữ cảnh.
- HTML có ngữ nghĩa là nền tảng tốt cho khả năng tiếp cận. Hãy kiểm tra thêm bằng bàn phím và trình đọc thực tế.

## 14. Tài liệu tham khảo

1. [W3C WAI — Essential Components of Web Accessibility](https://www.w3.org/WAI/fundamentals/components/) — Quan hệ giữa nội dung, trình duyệt và công nghệ hỗ trợ.
2. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria/) — Xem mục 7 về cây trợ năng và các định nghĩa vai trò, trạng thái.
3. [W3C WAI — Images Tutorial](https://www.w3.org/WAI/tutorials/images/) — Chọn văn bản thay thế theo mục đích của ảnh.
4. [W3C WAI — Functional Images](https://www.w3.org/WAI/tutorials/images/functional/) — Ví dụ đặt tên cho ảnh dùng làm nút và liên kết.
5. [NVDA User Guide](https://api.nvaccess.org/documentation/userGuide.html) — Xem chế độ duyệt và chế độ lấy tiêu điểm.
6. [W3C WAI — Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) — Hướng dẫn kiểm tra sơ bộ khả năng tiếp cận.

## 15. Bài học tiếp theo

Hãy luyện viết văn bản thay thế cho ảnh và biểu tượng trên một màn hình thực tế. Dùng [hướng dẫn ảnh của W3C](https://www.w3.org/WAI/tutorials/images/) để phân loại từng ảnh rồi kiểm tra tên được đọc.

