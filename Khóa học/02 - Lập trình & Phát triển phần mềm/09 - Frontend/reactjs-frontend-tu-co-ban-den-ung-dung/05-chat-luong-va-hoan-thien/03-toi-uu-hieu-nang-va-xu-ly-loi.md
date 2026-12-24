---
id: "react--22"
title: "Tối ưu hiệu năng và xử lý lỗi"
description: "Bạn sẽ biết cách đo hiệu năng, hạn chế render thừa, chia nhỏ mã và tạo ranh giới lỗi giúp ứng dụng React phản hồi tốt hơn."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "performance", "error-handling"]
objectives:
  - "Giải thích cách đo hiệu năng và nhận biết render thừa trong ứng dụng React."
  - "So sánh và vận dụng memoization có chủ đích để giảm công việc lặp lại."
  - "Mô tả cách chia nhỏ mã và tải lười theo route."
  - "Tạo Error Boundary phù hợp và thông báo lỗi hữu ích cho người dùng."
prerequisites:
  - "Khả năng truy cập và giao diện thích ứng"
assessment: true
---

# Tối ưu hiệu năng và xử lý lỗi

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn tìm đúng điểm chậm trước khi tối ưu, đồng thời làm cho lỗi ở giao diện được cô lập và giải thích rõ ràng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một giao diện có thể chạy đúng nhưng vẫn khiến người dùng phải chờ lâu, hoặc biến một lỗi nhỏ thành màn hình trắng. Tối ưu hiệu năng bắt đầu bằng việc quan sát và đo, sau đó mới chọn cách giảm công việc hoặc trì hoãn tải mã. Xử lý lỗi tốt cũng là một phần của chất lượng: người dùng cần biết điều gì xảy ra và có thể làm gì tiếp theo. Bài này nối tiếp “Khả năng truy cập và giao diện thích ứng”, trước khi ứng dụng được build và triển khai.

## 2. Mục tiêu học tập

- [ ] Giải thích cách đo hiệu năng và nhận biết render thừa trong ứng dụng React.
- [ ] So sánh và vận dụng memoization có chủ đích để giảm công việc lặp lại.
- [ ] Mô tả cách chia nhỏ mã và tải lười theo route.
- [ ] Tạo Error Boundary phù hợp và thông báo lỗi hữu ích cho người dùng.

## 3. Kiến thức cần chuẩn bị

Đọc [Khả năng truy cập và giao diện thích ứng](./02-kha-nang-truy-cap-va-giao-dien-thich-ung.md) trước để nhớ cách xây giao diện có thể sử dụng được với nhiều người và thiết bị. Bạn cũng cần quen với component, props, state, sự kiện và React Router. Hai khái niệm cần nhớ: khi state đổi, React có thể gọi lại component để tính giao diện; và việc gọi lại component không đồng nghĩa mọi DOM đều bị tạo lại.

## 4. Thử đoán trước

1. Nếu một danh sách dài có vẻ chậm, bạn sẽ đo điều gì trước khi thêm memoization?
2. Vì sao không nên bọc tất cả component bằng `memo`?
3. Khi một route hiếm khi được mở, cách nào có thể tránh tải mã của route đó ngay từ đầu?

## 5. Kiến thức cốt lõi

### 5.1. Đo trước khi tối ưu

**Performance profiling** (đo và phân tích hiệu năng) là quá trình quan sát nơi ứng dụng dùng thời gian hoặc tài nguyên. Hãy bắt đầu bằng cách tái hiện thao tác chậm, ví dụ gõ vào ô tìm kiếm khi danh sách lớn đang hiển thị. Ghi nhận thao tác nào chậm, component nào render và liệu vấn đề xảy ra khi tải trang, khi tương tác hay cả hai.

Công cụ React Developer Tools có Profiler để ghi lại các lần render và xem component nào tham gia. Tab Performance của trình duyệt giúp xem hoạt động rộng hơn như JavaScript, bố cục và vẽ. Đo trong tình huống gần với sử dụng thực tế; kết quả có thể khác giữa chế độ phát triển và production, giữa thiết bị và dữ liệu.

Không phải lần render nào cũng là vấn đề. React cần tính lại giao diện khi dữ liệu thay đổi. Mục tiêu là tìm công việc đắt đỏ hoặc lặp lại mà người dùng cảm nhận được, rồi kiểm tra lại sau khi sửa.

### 5.2. Nhận biết render thừa

**Render thừa** (unnecessary render) là lần component chạy lại mà kết quả giao diện không cần thay đổi đáng kể hoặc công việc đó không cần thiết cho tương tác hiện tại. Ví dụ, component cha cập nhật trạng thái mở menu có thể khiến các component con cũng chạy lại, dù props của chúng không đổi.

React thường so sánh kết quả và chỉ cập nhật phần DOM cần thiết. Vì vậy, component chạy lại không tự động có nghĩa trang bị vẽ lại toàn bộ. Hãy dùng Profiler và kiểm tra luồng props/state trước khi kết luận. Một render có thể cần thiết nhưng vẫn nhanh; ngược lại, một lần render đơn lẻ có thể tốn kém nếu tính toán nhiều.

### 5.3. Memoization có chủ đích

**Memoization** (ghi nhớ kết quả để tái sử dụng) tránh tính lại một giá trị hoặc render component khi đầu vào phù hợp không đổi. React cung cấp `memo` cho component, `useMemo` cho giá trị tính toán, và `useCallback` cho hàm được truyền xuống component.

```jsx
import { memo, useMemo, useState } from "react";

const ProductList = memo(function ProductList({ products, query }) {
  const visibleProducts = useMemo(
    () => products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    ),
    [products, query]
  );

  return (
    <ul>
      {visibleProducts.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
});

export default function Catalog({ products }) {
  const [query, setQuery] = useState("");

  return (
    <>
      <label>
        Tìm sản phẩm
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <ProductList products={products} query={query} />
    </>
  );
}
```

Ở đây việc lọc phụ thuộc vào danh sách và từ khóa. `useMemo` chỉ có ích nếu phép tính đáng kể hoặc nếu giữ tham chiếu ổn định giúp component memo hóa tránh render. Nếu danh sách nhỏ và lọc nhanh, phần ghi nhớ có thể tạo thêm độ phức tạp mà không đem lại lợi ích rõ rệt.

Các so sánh memo hóa thường dựa trên tham chiếu. Nếu cha tạo object hoặc mảng mới mỗi lần render, `memo` có thể vẫn thấy prop thay đổi. `useCallback` hữu ích khi cần giữ tham chiếu hàm ổn định cho component memo hóa hoặc dependency của hook; nó không làm hàm tự chạy nhanh hơn.

### 5.4. Chia nhỏ mã và tải lười route

**Code splitting** (chia nhỏ mã) tách bundle thành các phần có thể tải riêng. **Lazy loading** (tải lười) hoãn việc tải một phần cho đến khi cần. Với route ít người truy cập, tải lười có thể làm giảm lượng JavaScript cần tải ban đầu.

```jsx
import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";

const ReportsPage = lazy(() => import("./ReportsPage"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<p role="status">Đang tải trang báo cáo…</p>}>
      <Routes>
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
    </Suspense>
  );
}
```

React Router quyết định trang nào khớp đường dẫn; `lazy` trì hoãn import component; `Suspense` hiển thị nội dung tạm thời trong lúc chờ. Một ranh giới Suspense có thể bao quanh nhiều route, hoặc được đặt gần vùng tải để chỉ vùng đó hiển thị trạng thái chờ.

### 5.5. Error Boundary và thông báo hữu ích

**Error Boundary** (ranh giới bắt lỗi giao diện) là component React bắt lỗi phát sinh trong quá trình render, khởi tạo và vòng đời của các component con, rồi thay vùng lỗi bằng giao diện dự phòng. Trong API React phổ biến hiện nay, Error Boundary được triển khai bằng class component với `getDerivedStateFromError` và tùy chọn `componentDidCatch`. Không phải mọi lỗi đều được boundary bắt: lỗi trong event handler, callback bất đồng bộ như Promise, hoặc lỗi phía máy chủ cần xử lý tại chỗ hay bằng cơ chế khác.

Boundary nên bao quanh một vùng có thể thay thế độc lập, chẳng hạn bảng báo cáo, để lỗi của bảng không nhất thiết làm mất toàn bộ ứng dụng. Giao diện dự phòng cần nói rõ khu vực gặp vấn đề và đưa ra bước tiếp theo phù hợp, như thử tải lại. Chi tiết kỹ thuật có thể được ghi nhận phục vụ chẩn đoán, nhưng không nên phơi bày stack trace hoặc dữ liệu nhạy cảm cho người dùng.

### 5.6. Luồng tối ưu và phục hồi

```mermaid
flowchart TD
  A["Tái hiện thao tác chậm"] --> B["Đo bằng Profiler"]
  B --> C["Tìm component hoặc phép tính tốn kém"]
  C --> D["Chọn thay đổi nhỏ phù hợp"]
  D --> E["Đo lại trong cùng tình huống"]
  E --> F["Giữ thay đổi nếu có ích"]
  C --> G["Lỗi trong render"]
  G --> H["Error Boundary hiển thị dự phòng"]
```

## 6. Giải thích chi tiết

Tối ưu có ích khi gắn với một vấn đề quan sát được. Nếu thao tác chậm do ảnh quá lớn hoặc yêu cầu mạng lâu, memoization component không giải quyết gốc rễ. Nếu danh sách dài gây nhiều DOM, cần xem xét giới hạn dữ liệu hiển thị hoặc kỹ thuật danh sách ảo hóa; đây là hướng tiếp theo sau khi xác định nguyên nhân. Chọn một thay đổi tại một thời điểm giúp dễ nhận biết tác động.

> [!TIP] Mẹo đo
> Dùng cùng thao tác và bộ dữ liệu trước, sau khi sửa. So sánh số lần render, công việc được thực hiện và cảm nhận tương tác thay vì dựa vào phỏng đoán.

Memoization có chi phí: dependency cần được khai báo đúng, tham chiếu cần được giữ ổn định và mã trở nên khó đọc hơn. Nó cũng không thay đổi tính đúng đắn của logic. Hãy ưu tiên cấu trúc state hợp lý, tránh truyền state không liên quan xuống sâu, rồi mới thêm memoization ở nơi Profiler cho thấy lợi ích.

> [!WARNING] Trạng thái chờ
> Khi tải route lười, phải có fallback dễ hiểu. Nếu không, người dùng có thể nhìn thấy vùng trống và tưởng ứng dụng đã hỏng.

Tải lười có đánh đổi. Mã được hoãn tải có thể tạo thêm một lần chờ khi người dùng mở route lần đầu; do đó, fallback phải rõ ràng và kích thước các phần mã cần cân nhắc. Không cần chia mọi component thành chunk riêng. Thường nên bắt đầu với trang lớn hoặc phần ít dùng.

Error Boundary không thay thế xử lý lỗi API. Ví dụ, khi `fetch` thất bại sau một sự kiện, hãy bắt lỗi ở luồng bất đồng bộ, cập nhật state lỗi và hiển thị thông báo ngay trong component phù hợp. Boundary hữu ích như lưới an toàn cho lỗi giao diện trong vùng con. Có thể lồng nhiều boundary để lỗi tại một khu vực chỉ làm hỏng khu vực đó.

> [!NOTE] Thông báo lỗi
> Nêu điều người dùng cần biết, tránh thuật ngữ nội bộ và đưa ra hành động cụ thể nếu có. Không hứa rằng thao tác sẽ thành công khi chưa biết nguyên nhân lỗi.

Thông báo tốt thường có ba phần: khu vực hoặc thao tác gặp vấn đề, tình trạng hiện tại, và bước tiếp theo. “Không tải được báo cáo. Hãy thử lại.” hữu ích hơn “TypeError: Cannot read properties…”. Nếu thử lại có thể lặp thao tác ghi dữ liệu, cần thiết kế an toàn thay vì chỉ thêm nút thử lại.

## 7. Ví dụ minh họa

Giả sử trang danh mục có ô tìm kiếm, hàng nghìn sản phẩm và một trang báo cáo chỉ thỉnh thoảng được mở. Khi gõ tìm kiếm, người dùng cảm thấy giao diện khựng; đôi lúc một thành phần biểu đồ lỗi khiến cả trang trắng.

1. **Tái hiện và đo:** mở Profiler, ghi lại thao tác nhập từ khóa. Quan sát component nào render nhiều và xem phép lọc danh sách có chiếm phần công việc đáng kể không. Không thêm `memo` trước khi biết nơi tốn thời gian.
2. **Giảm công việc lặp:** nếu phép lọc hoặc xử lý dữ liệu thật sự đáng kể, dùng `useMemo` với dependency là danh sách và từ khóa. Nếu một danh sách con nhận props ổn định nhưng vẫn render theo state không liên quan của cha, thử `memo`. Đo lại bằng cùng thao tác.
3. **Tách trang báo cáo:** dùng `lazy` để import trang khi route báo cáo được mở, bọc bằng `Suspense` có thông báo “Đang tải báo cáo…”. Người dùng không cần tải mã của trang này lúc mở danh mục.
4. **Cô lập lỗi biểu đồ:** đặt Error Boundary quanh khu vực báo cáo hoặc biểu đồ. Khi có lỗi render, vùng đó đưa ra thông báo và nút tải lại khu vực nếu việc tải lại an toàn. Lỗi API trong quá trình tải dữ liệu vẫn được xử lý riêng tại luồng bất đồng bộ.
5. **Kiểm tra lại:** xác nhận tìm kiếm vẫn đúng, route hiển thị trạng thái chờ, boundary không che mất toàn bộ ứng dụng và thông báo hướng dẫn được người dùng.

Mỗi thay đổi phục vụ một nguyên nhân riêng: memoization giảm phép tính/render phù hợp, chia nhỏ mã trì hoãn phần chưa cần, còn boundary cô lập lỗi render. Chúng không thay thế lẫn nhau.

## 8. Thực hành

Tạo hoặc chọn một trang danh sách có ô tìm kiếm và một route ít dùng. Bổ sung trạng thái tải, thử nghiệm đo và xử lý lỗi theo checklist:

- [ ] Ghi rõ thao tác nào khiến trang có vẻ chậm.
- [ ] Dùng Profiler để tìm component chạy lại hoặc phép tính đáng chú ý.
- [ ] Chỉ thêm `memo`, `useMemo` hoặc `useCallback` khi có lý do cụ thể.
- [ ] Chia nhỏ route ít dùng bằng `lazy` và `Suspense`, với fallback rõ ràng.
- [ ] Tạo Error Boundary cho một vùng giao diện có thể thay thế độc lập.
- [ ] Hiển thị thông báo dễ hiểu và bước tiếp theo; xử lý lỗi API tại luồng bất đồng bộ.
- [ ] Đo lại cùng thao tác và kiểm tra giao diện bình thường lẫn trạng thái lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý bắt đầu bằng việc tái hiện thao tác tìm kiếm và ghi nhận component, phép tính có liên quan bằng Profiler. Nếu lọc danh sách là công việc tốn kém, memo hóa kết quả dựa trên danh sách và từ khóa; nếu props của component danh sách ổn định, cân nhắc `memo`. Dùng `lazy` cho route ít dùng, `Suspense` với nội dung chờ rõ ràng, rồi bao vùng trang bằng Error Boundary. Lỗi từ yêu cầu mạng được bắt trong logic tải dữ liệu và hiển thị cạnh nội dung. Cuối cùng, đo lại, kiểm tra dependency và thử trạng thái lỗi để bảo đảm thay đổi không làm sai hành vi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm render lại với vẽ lại toàn bộ DOM** — component có thể chạy lại nhưng React chỉ cập nhật DOM khi cần.
- **Nhầm memoization với tăng tốc miễn phí** — ghi nhớ cũng có chi phí; dùng khi đo đạc hoặc cấu trúc component cho thấy lợi ích hợp lý.
- **Nhầm Error Boundary với bộ bắt mọi lỗi** — boundary chủ yếu bắt lỗi trong render và vòng đời của cây con, không bắt lỗi event handler hay Promise.
- **Nhầm fallback tải với thông báo lỗi** — fallback của Suspense báo đang chờ; lỗi tải hoặc lỗi render cần trạng thái xử lý riêng phù hợp.

## 10. Giải thích bằng lời của bạn

1. Vì sao nên đo trước khi tối ưu một component?
2. Khi nào `useMemo` hoặc `memo` có thể giúp ích, và khi nào chúng chỉ làm mã phức tạp?
3. Hãy mô tả đường đi của một route được tải lười từ lúc người dùng điều hướng đến khi nội dung xuất hiện.
4. Error Boundary xử lý loại lỗi nào, và thông báo lỗi cho người dùng nên có đặc điểm gì?

## 11. Câu hỏi ôn tập

### Câu 1

Cách nào phù hợp nhất để bắt đầu điều tra thao tác tìm kiếm có vẻ chậm trong ứng dụng React?

A. Bọc mọi component trong cây giao diện bằng `memo`  
B. Dùng Profiler để quan sát render trong lúc tái hiện thao tác  
C. Xóa toàn bộ state rồi tạo lại component tìm kiếm  
D. Chuyển mọi hàm xử lý thành `useCallback`  

**Đáp án:** B. **Giải thích:** Profiler giúp xác định component và lần render liên quan. Các lựa chọn còn lại áp dụng thay đổi rộng khi chưa biết nguyên nhân và có thể không cải thiện vấn đề.

### Câu 2

Điều nào mô tả đúng nhất tác dụng của `useMemo`?

A. Tự động chia component thành các chunk để trình duyệt tải sau  
B. Bắt mọi lỗi phát sinh từ Promise trong ứng dụng  
C. Ghi nhớ kết quả tính toán giữa các lần render khi dependency phù hợp không đổi  
D. Bảo đảm component chỉ render đúng một lần trong suốt vòng đời  

**Đáp án:** C. **Giải thích:** `useMemo` ghi nhớ giá trị tính toán dựa trên dependency. Nó không chia mã, không bắt lỗi và không bảo đảm component chỉ render một lần.

### Câu 3

Đâu là cách hợp lý để trì hoãn tải một route React?

A. Kết hợp `lazy` với `Suspense` và cung cấp nội dung chờ  
B. Ẩn route bằng CSS cho đến khi người dùng nhấn nút  
C. Dùng Error Boundary để tải component ở nền  
D. Đưa mọi route vào một component duy nhất rồi bỏ fallback  

**Đáp án:** A. **Giải thích:** `lazy` trì hoãn import component và `Suspense` cung cấp giao diện trong lúc chờ. CSS không trì hoãn tải mã; Error Boundary xử lý lỗi render chứ không thay cho cơ chế tải lười.

### Câu 4

Error Boundary bắt lỗi nào dưới đây? (chọn nhiều)

A. Lỗi phát sinh khi render một component con  
B. Lỗi trong callback Promise bất đồng bộ mà không được xử lý  
C. Lỗi trong vòng đời của component con  
D. Lỗi trực tiếp trong event handler như `onClick`  

**Đáp án:** A, C. **Giải thích:** Error Boundary bắt lỗi render và vòng đời của cây con. Lỗi Promise và event handler cần xử lý trong luồng bất đồng bộ hoặc handler tương ứng.

### Câu 5

Đúng hay sai: component render lại đồng nghĩa React luôn tạo lại toàn bộ DOM của trang.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** React có thể tính lại giao diện nhưng chỉ cập nhật những phần DOM cần thay đổi; render lại không đồng nghĩa thay toàn bộ DOM.

### Câu 6

Giả sử route báo cáo ít dùng và mất một lúc mới tải khi được mở. Thành phần nào cung cấp nội dung tạm thời trong lúc component tải lười được tải?

A. `memo`  
B. `useCallback`  
C. `Error Boundary`  
D. `Suspense`  

**Đáp án:** D. **Giải thích:** `Suspense` hiển thị fallback trong thời gian chờ nội dung tải lười. Các lựa chọn khác phục vụ ghi nhớ hoặc xử lý lỗi, không cung cấp trạng thái chờ tải.

### Câu 7

Vì sao thông báo “Không tải được báo cáo. Hãy thử lại.” thường hữu ích hơn một stack trace hiển thị trực tiếp?

**Đáp án:** Thông báo mô tả tình trạng bằng ngôn ngữ dễ hiểu và đưa ra hành động tiếp theo. Stack trace là chi tiết kỹ thuật khó dùng với người đọc và có thể để lộ thông tin nội bộ.

## 12. Tóm tắt kiến thức

- Đo hiệu năng trong thao tác có thể tái hiện trước khi chọn cách tối ưu.
- Render lại không đồng nghĩa toàn bộ DOM được tạo lại; Profiler giúp tìm nơi cần chú ý.
- Dùng `memo`, `useMemo` và `useCallback` có chủ đích, dựa trên công việc và dependency phù hợp.
- `lazy` cùng `Suspense` hỗ trợ chia nhỏ mã và tải lười route với trạng thái chờ rõ ràng.
- Error Boundary cô lập lỗi render trong cây con; lỗi event handler và tác vụ bất đồng bộ cần được xử lý riêng.
- Thông báo lỗi cần dễ hiểu, an toàn và chỉ dẫn bước tiếp theo phù hợp.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React documentation: Profiler
- React documentation: memo, useMemo, useCallback
- React documentation: lazy, Suspense, Error Boundaries

## 14. Bài học tiếp theo

Tiếp tục với [Build và triển khai ứng dụng](./04-build-va-trien-khai-ung-dung.md) để đưa ứng dụng đã hoàn thiện từ môi trường phát triển đến bản build có thể triển khai.
