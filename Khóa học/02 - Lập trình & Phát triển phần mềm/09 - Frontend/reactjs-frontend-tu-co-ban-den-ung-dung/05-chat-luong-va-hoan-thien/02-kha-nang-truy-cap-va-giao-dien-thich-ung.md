---
id: "react--21"
title: "Khả năng truy cập và giao diện thích ứng"
description: "Vận dụng HTML ngữ nghĩa, thao tác bàn phím và bố cục đáp ứng để xây dựng giao diện React dễ dùng trên nhiều thiết bị."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "accessibility", "responsive-design"]
objectives:
  - "Giải thích vai trò của HTML ngữ nghĩa và khả năng truy cập trong giao diện React."
  - "Vận dụng label, thao tác bàn phím, focus rõ ràng và thông báo lỗi phù hợp cho biểu mẫu."
  - "Kiểm tra tương phản và điều chỉnh bố cục để giao diện thích ứng với nhiều kích thước màn hình."
  - "Phân biệt bố cục đáp ứng với việc chỉ thu nhỏ giao diện trên màn hình nhỏ."
prerequisites:
  - "Kiểm thử React"
assessment: true
---

# Khả năng truy cập và giao diện thích ứng
> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn thiết kế giao diện React có thể sử dụng bằng nhiều cách, kể cả bàn phím và công nghệ hỗ trợ, đồng thời vẫn dễ đọc trên màn hình nhỏ.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một giao diện có thể trông đẹp nhưng vẫn gây khó khăn nếu người dùng không biết ô nhập nào cần điền, không thể mở nút bằng bàn phím hoặc chữ quá khó đọc trên nền. Khả năng truy cập xem xét liệu nhiều người với năng lực và cách tương tác khác nhau có thể hiểu và sử dụng giao diện hay không. Giao diện đáp ứng điều chỉnh cách trình bày theo không gian màn hình thay vì buộc người dùng phóng to, cuộn ngang hoặc tìm điều khiển bị khuất. Sau bài kiểm thử React, đây là bước rà soát chất lượng ở chính giao diện và trải nghiệm sử dụng.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của HTML ngữ nghĩa và khả năng truy cập trong giao diện React.
- [ ] Vận dụng label, thao tác bàn phím, focus rõ ràng và thông báo lỗi phù hợp cho biểu mẫu.
- [ ] Kiểm tra tương phản và điều chỉnh bố cục để giao diện thích ứng với nhiều kích thước màn hình.
- [ ] Phân biệt bố cục đáp ứng với việc chỉ thu nhỏ giao diện trên màn hình nhỏ.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết JSX, component, props, state và cách tạo biểu mẫu trong React. [Kiểm thử React](./01-kiem-thu-react.md) là bài trước; cách kiểm tra hành vi bằng test có thể bổ sung cho việc tự thử giao diện bằng bàn phím và kích thước màn hình. Hai khái niệm cần nhớ: HTML cung cấp ý nghĩa cho cấu trúc trang; CSS quyết định cách trình bày, còn React kết xuất các phần tử dựa trên dữ liệu và trạng thái.

## 4. Thử đoán trước
1. Vì sao một `div` có `onClick` không luôn thay thế tốt cho phần tử `button`?
2. Khi người dùng nhấn Tab, làm thế nào họ biết điều khiển nào đang được chọn?
3. Nếu một biểu mẫu có hai cột trên màn hình rộng, điều gì nên xảy ra khi vùng hiển thị hẹp?

## 5. Kiến thức cốt lõi

### 5.1. Khả năng truy cập bắt đầu từ cấu trúc có ý nghĩa
**Accessibility** (khả năng truy cập) là việc làm cho nội dung và chức năng có thể được nhận biết, hiểu và sử dụng bởi nhiều người, kể cả người dùng công nghệ hỗ trợ hoặc phương thức nhập liệu khác nhau. Trong React, JSX cuối cùng tạo ra HTML, vì vậy hãy chọn phần tử HTML mô tả đúng vai trò: `button` cho hành động, `a` cho điều hướng, `main` cho nội dung chính, `nav` cho vùng điều hướng và `label` cho nhãn trường nhập.

**Semantic HTML** (HTML ngữ nghĩa) giúp trình duyệt và công nghệ hỗ trợ hiểu cấu trúc, vai trò và quan hệ giữa các phần tử. Ví dụ, `button` đã có hành vi bàn phím và vai trò nút tích hợp. Một `div` chỉ là vùng chứa; thêm `onClick` không tự tạo ra đầy đủ hành vi bàn phím hay ngữ nghĩa của nút.

### 5.2. Nhãn và điều khiển bàn phím
Mỗi trường nhập cần một nhãn nhìn thấy được và liên kết với trường. Trong React, dùng `htmlFor` trên `label` và `id` khớp trên input:

```jsx
function EmailField() {
  return (
    <div>
      <label htmlFor="email">Địa chỉ email</label>
      <input id="email" name="email" type="email" />
    </div>
  );
}
```

Nhấn hoặc chạm nhãn sẽ đưa con trỏ vào trường tương ứng; công nghệ hỗ trợ cũng có thể đọc tên trường. Placeholder chỉ là gợi ý bên trong ô và biến mất khi nhập, nên không thay thế nhãn.

Người dùng bàn phím thường di chuyển giữa các điều khiển bằng Tab, quay lại bằng Shift+Tab, rồi kích hoạt nút bằng Enter hoặc Space tùy phần tử. Không xóa viền focus nếu chưa cung cấp dấu hiệu thay thế rõ ràng. Focus nên theo thứ tự tự nhiên của nội dung, tránh đặt `tabIndex` dương để ép thứ tự riêng.

### 5.3. Focus và lỗi có thể nhận biết
**Focus** (tiêu điểm bàn phím) là điều khiển hiện đang nhận thao tác bàn phím. Kiểu `:focus-visible` có thể tạo dấu hiệu rõ khi người dùng điều hướng bằng bàn phím:

```css
:focus-visible {
  outline: 3px solid #1457c5;
  outline-offset: 2px;
}
```

Thông báo lỗi nên nói rõ trường nào có vấn đề và cách khắc phục, chẳng hạn “Email chưa đúng định dạng”. Đánh dấu trường bằng `aria-invalid="true"` khi lỗi hiện diện và liên kết mô tả lỗi bằng `aria-describedby`. Tránh chỉ dùng màu đỏ để báo lỗi; thêm văn bản hoặc dấu hiệu khác để thông tin không phụ thuộc riêng vào màu.

### 5.4. Tương phản và khả năng đọc
**Color contrast** (độ tương phản màu) là mức khác biệt sáng tối giữa chữ và nền. Tương phản thấp làm chữ khó đọc, nhất là với người có thị lực kém hoặc khi xem ngoài trời. Kiểm tra cả chữ thường, chữ lớn, biểu tượng mang ý nghĩa và trạng thái tương tác. Không suy luận rằng màu sắc đẹp mắt đồng nghĩa dễ đọc; hãy dùng công cụ kiểm tra tương phản và xem thử ở điều kiện hiển thị thực tế.

### 5.5. Bố cục đáp ứng
**Responsive design** (thiết kế đáp ứng) là cách tổ chức giao diện để nội dung vẫn đọc và thao tác được trên nhiều kích thước màn hình. Có thể dùng lưới linh hoạt, kích thước tương đối và media query để đổi số cột khi không gian thay đổi. Mục tiêu là nội dung quan trọng không bị cắt, điều khiển không chồng lấn và người dùng không phải cuộn ngang để đọc nội dung thông thường.

| Cách làm | Kết quả thường gặp | Khi nên dùng |
|---|---|---|
| Đặt chiều rộng cố định cho toàn trang | Nội dung có thể tràn khỏi màn hình hẹp | Chỉ cho thành phần có giới hạn rõ, sau khi kiểm tra |
| Dùng lưới linh hoạt và breakpoint | Cột có thể xếp lại theo không gian | Trang có nhiều vùng nội dung |
| Chỉ thu nhỏ chữ và mọi thành phần | Chữ hoặc nút trở nên khó đọc, khó bấm | Không nên coi là giải pháp đáp ứng đầy đủ |

Sơ đồ kiểm tra giao diện:

```mermaid
flowchart TD
  A["Chọn phần tử HTML có ý nghĩa"] --> B["Gắn nhãn và mô tả trạng thái"]
  B --> C["Thử thao tác bằng bàn phím"]
  C --> D["Kiểm tra focus và thông báo lỗi"]
  D --> E["Kiểm tra tương phản"]
  E --> F["Thử bố cục ở màn hình hẹp"]
```

## 6. Giải thích chi tiết
Khả năng truy cập có ích cho nhiều tình huống hằng ngày. Người dùng có thể đang dùng bàn phím vì thiết bị trỏ hỏng, đang cầm điện thoại bằng một tay, hoặc phóng to nội dung để đọc. Khi giao diện dựa vào phần tử HTML đúng vai trò, trình duyệt cung cấp nhiều hành vi cơ bản một cách nhất quán. Khi giao diện dùng phần tử không phù hợp, lập trình viên phải tự xây lại vai trò và hành vi, dễ bỏ sót thao tác hoặc trạng thái.

Một biểu mẫu tốt cần quan hệ dễ hiểu giữa nhãn, trường, trạng thái và lỗi. Hãy để nhãn luôn nhìn thấy. Khi xác thực thất bại, đặt lỗi cạnh trường và liên kết chúng. Ví dụ:

```jsx
function UsernameField({ error }) {
  return (
    <div>
      <label htmlFor="username">Tên người dùng</label>
      <input
        id="username"
        name="username"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "username-error" : undefined}
      />
      {error && <p id="username-error">{error}</p>}
    </div>
  );
}
```

React nhận giá trị boolean cho thuộc tính `aria-invalid`; điều kiện hiển thị lỗi dựa trên state hoặc props của component. Không nên hiển thị lỗi trước khi người dùng có cơ hội nhập, trừ khi ngữ cảnh cần thiết. Với lỗi sau khi gửi biểu mẫu, cân nhắc đưa focus đến vùng thông báo tổng hợp hoặc trường đầu tiên có lỗi để người dùng biết cần xử lý ở đâu. Chọn cách phù hợp với luồng sử dụng, tránh tự ý di chuyển focus liên tục khi người dùng đang nhập.

> [!TIP] Thử bằng bàn phím
> Rời chuột ra khỏi trang và dùng Tab, Shift+Tab, Enter, Space cùng các phím mũi tên khi phù hợp. Quan sát thứ tự, dấu focus, khả năng mở điều khiển và cách quay lại.

Tương phản cần được kiểm tra cùng với kích thước chữ và trạng thái. Một placeholder xám nhạt có thể gần như biến mất trên nền sáng; một nút chỉ đổi màu khi hover có thể không báo trạng thái cho người dùng bàn phím. Cung cấp dấu hiệu focus độc lập với hover. Khi màu là một phần của thông tin, bổ sung chữ, biểu tượng có nhãn hoặc hình thức khác.

> [!WARNING] Không ẩn focus
> Quy tắc `outline: none` làm người dùng bàn phím mất dấu vị trí hiện tại. Chỉ loại bỏ viền mặc định nếu thay bằng dấu focus dễ thấy trên nền của giao diện.

Bố cục đáp ứng không chỉ là thay đổi số pixel. Trên màn hình rộng, bảng điều khiển có thể nằm cạnh nội dung; trên màn hình hẹp, xếp chúng thành một cột thường dễ đọc hơn. Dùng breakpoint khi bố cục hiện tại bắt đầu chật, không chỉ vì một loại thiết bị cụ thể. Kiểm tra cả nội dung dài, nhãn dài và phóng to: các trường hợp này có thể làm lộ tràn hoặc chồng lấn mà kích thước mặc định không cho thấy.

Giới hạn cần nhớ: kiểm tra tự động có thể phát hiện một số vấn đề về cấu trúc hoặc thuộc tính, nhưng không chứng minh giao diện dễ dùng. Hãy kết hợp kiểm tra mã, thử bàn phím, quan sát độ tương phản và xem bố cục ở nhiều chiều rộng. Đây là thực hành bổ sung cho kiểm thử component, không thay thế việc kiểm thử hành vi React.

## 7. Ví dụ minh họa
Giả sử bạn xây trang đăng ký có trường email, trường mật khẩu, nút tạo tài khoản và thông báo lỗi. Hãy xử lý lần lượt:

1. Dùng `main` cho vùng nội dung chính và một tiêu đề trang rõ ràng để cấu trúc có thể được nhận biết.
2. Gắn mỗi `label` với `input` bằng `htmlFor` và `id`. Người dùng có thể biết tên trường kể cả khi placeholder không còn.
3. Dùng phần tử `button` cho hành động gửi. Tab tới nút, rồi kích hoạt bằng bàn phím theo hành vi có sẵn của nút.
4. Khi email sai, hiển thị lời giải thích cạnh trường, đặt `aria-invalid` và liên kết lỗi qua `aria-describedby`. Thêm nội dung chữ để lỗi không chỉ được biểu thị bằng màu.
5. Giữ viền `:focus-visible` rõ ràng. Kiểm tra chữ, nền, viền và trạng thái focus để đảm bảo dấu hiệu không chìm vào nền.
6. Với màn hình rộng, có thể đặt các trường thành hai cột nếu vẫn đủ chỗ; khi hẹp, chuyển thành một cột. Thử nhập liệu, đọc lỗi và bấm nút ở cả hai cách trình bày.

Lý do của trình tự này là mỗi bước giải quyết một lớp vấn đề: ý nghĩa cấu trúc, mối liên hệ nhãn, thao tác, phản hồi trạng thái, khả năng nhìn thấy và không gian hiển thị. Nếu chỉ đổi CSS mà không sửa cấu trúc hoặc thao tác, giao diện vẫn có thể không dùng được bằng bàn phím.

## 8. Thực hành
Tạo hoặc chỉnh một biểu mẫu React gồm tên, email và nút gửi. Khi email không hợp lệ, hiển thị lỗi gắn với trường. Tạo kiểu cho trang để các trường xếp linh hoạt ở vùng rộng và thành một cột ở vùng hẹp.

- [ ] Mỗi trường có `label` liên kết đúng với `id`.
- [ ] Nút gửi dùng phần tử `button`.
- [ ] Tab và Shift+Tab đi qua các điều khiển theo thứ tự hợp lý.
- [ ] Focus luôn có dấu hiệu nhìn thấy.
- [ ] Lỗi nêu cách khắc phục, không chỉ đổi màu.
- [ ] Độ tương phản chữ và nền được kiểm tra.
- [ ] Ở vùng màn hình hẹp, nội dung không chồng lấn và không cần cuộn ngang để đọc biểu mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
function SignupForm({ emailError }) {
  return (
    <main className="signup">
      <h1>Tạo tài khoản</h1>
      <form>
        <div className="fields">
          <div>
            <label htmlFor="name">Tên</label>
            <input id="name" name="name" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "email-error" : undefined}
            />
            {emailError && <p id="email-error">{emailError}</p>}
          </div>
        </div>
        <button type="submit">Tạo tài khoản</button>
      </form>
    </main>
  );
}
```

```css
.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

input,
button {
  font: inherit;
}

:focus-visible {
  outline: 3px solid #1457c5;
  outline-offset: 2px;
}

@media (max-width: 40rem) {
  .fields {
    grid-template-columns: 1fr;
  }
}
```

Lời giải dùng HTML ngữ nghĩa, nhãn liên kết, lỗi có mô tả và lưới đổi từ hai cột sang một cột. Hãy tự kiểm tra màu chữ/nền của toàn bộ giao diện vì CSS tối thiểu ở đây chưa định nghĩa bảng màu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm placeholder với label** — placeholder biến mất khi nhập; label giữ tên trường luôn hiện diện và được liên kết bằng `htmlFor`/`id`.
- **Nhầm phần tử có thể nhấp với nút dùng được** — `div` có sự kiện nhấp không tự có hành vi bàn phím; dùng `button` cho hành động.
- **Nhầm hover với focus** — hover báo con trỏ đang ở trên phần tử; focus báo điều khiển nhận thao tác bàn phím. Cần dấu focus riêng, rõ.
- **Nhầm thu nhỏ với đáp ứng** — giảm kích thước toàn bộ có thể làm chữ và nút khó dùng; bố cục đáp ứng sắp xếp lại nội dung theo không gian.

## 10. Giải thích bằng lời của bạn
1. HTML ngữ nghĩa giúp người dùng và trình duyệt hiểu giao diện như thế nào?
2. Hãy mô tả cách bạn sẽ kiểm tra một biểu mẫu chỉ bằng bàn phím.
3. Một thông báo lỗi dễ tiếp cận cần cung cấp điều gì ngoài màu sắc?
4. Nêu một thay đổi bố cục có thể giúp trang dễ dùng hơn trên màn hình hẹp.

## 11. Câu hỏi ôn tập

### Câu 1
Phần tử nào phù hợp nhất để tạo hành động gửi biểu mẫu?

A. `button`  
B. `div` có màu nền  
C. `span` có chữ đậm  
D. `section` có `onClick`  

**Đáp án:** A. **Giải thích:** `button` có ngữ nghĩa và hành vi bàn phím phù hợp cho hành động; các phần tử còn lại không tự có vai trò nút.

### Câu 2
Cách nào liên kết nhãn với trường nhập trong JSX?

A. Đặt gợi ý trong placeholder, không cần nhãn  
B. Cho `label` thuộc tính `htmlFor` khớp `id` của input  
C. Đặt văn bản cạnh input trong một `div` bất kỳ  
D. Đặt `name` của input giống nội dung nhãn  

**Đáp án:** B. **Giải thích:** `htmlFor` liên kết nhãn với `id`; placeholder, vị trí kề nhau hoặc `name` không tự tạo mối quan hệ nhãn tương đương.

### Câu 3
Cách nào giúp người dùng bàn phím nhận biết điều khiển đang được chọn?

A. Chỉ đổi màu khi rê chuột qua  
B. Ẩn outline để giao diện tối giản  
C. Dùng dấu focus rõ ràng, chẳng hạn `:focus-visible`  
D. Tăng khoảng cách giữa các nút  

**Đáp án:** C. **Giải thích:** Dấu focus cho biết vị trí hiện tại khi điều hướng bàn phím; hover và khoảng cách không thay thế thông tin đó, còn ẩn outline gây mất dấu hiệu.

### Câu 4
(chọn nhiều) Những cách nào hỗ trợ thông báo lỗi dễ nhận biết?

A. Nêu lỗi bằng văn bản cạnh trường  
B. Chỉ đổi đường viền sang màu đỏ  
C. Dùng `aria-invalid` khi trường có lỗi  
D. Liên kết trường với mô tả lỗi bằng `aria-describedby`  

**Đáp án:** A, C, D. **Giải thích:** Văn bản, trạng thái `aria-invalid` và mối liên hệ với mô tả lỗi cung cấp thông tin hữu ích; chỉ đổi màu không đủ cho mọi người dùng.

### Câu 5
Đúng hay sai: Bố cục đáp ứng chỉ cần giảm kích thước chữ và nút khi màn hình hẹp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bố cục đáp ứng có thể cần xếp lại vùng nội dung, cột và khoảng cách để tránh tràn hoặc chồng lấn; chỉ thu nhỏ có thể làm khó đọc và thao tác.

### Câu 6
Điều gì mô tả đúng nhất về tương phản màu?

A. Sự khác biệt giữa sáng tối của chữ và nền  
B. Khoảng cách ngang giữa hai nút  
C. Tốc độ màu nền chuyển khi hover  
D. Số màu được dùng trong trang  

**Đáp án:** A. **Giải thích:** Tương phản là khác biệt sáng tối giữa tiền cảnh và nền, ảnh hưởng khả năng đọc; khoảng cách, hiệu ứng chuyển và số lượng màu không định nghĩa tương phản.

### Câu 7
Giả sử một trang có hai cột biểu mẫu, nhưng ở màn hình hẹp nhãn và trường bị chật. Nên làm gì?

**Đáp án:** Chuyển các trường sang một cột bằng bố cục linh hoạt hoặc media query, rồi kiểm tra lại để nhãn, trường và nút không chồng lấn và vẫn thao tác được.

## 12. Tóm tắt kiến thức
- Dùng phần tử HTML ngữ nghĩa đúng vai trò để cung cấp cấu trúc và hành vi quen thuộc.
- Mỗi trường nhập cần label liên kết; lỗi cần nội dung rõ và có thể liên kết với trường.
- Người dùng bàn phím cần thứ tự điều hướng hợp lý và dấu focus luôn nhìn thấy.
- Kiểm tra tương phản; không truyền đạt trạng thái chỉ bằng màu sắc.
- Bố cục đáp ứng sắp xếp nội dung theo không gian và giữ nội dung đọc, thao tác được.

## 13. Tài liệu tham khảo
- ReactJS: Từ nền tảng đến ứng dụng frontend
- HTML ngữ nghĩa
- WCAG và nguyên tắc tương phản
- CSS Media Queries
- ARIA Authoring Practices

## 14. Bài học tiếp theo
[Tối ưu hiệu năng và xử lý lỗi](./03-toi-uu-hieu-nang-va-xu-ly-loi.md) giúp bạn xử lý tốc độ và các tình huống lỗi sau khi giao diện đã dễ truy cập và thích ứng.
