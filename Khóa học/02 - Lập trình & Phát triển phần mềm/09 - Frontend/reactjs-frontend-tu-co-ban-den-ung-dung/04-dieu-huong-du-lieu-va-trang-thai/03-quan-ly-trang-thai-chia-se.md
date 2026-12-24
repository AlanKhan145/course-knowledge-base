---
id: "react--17"
title: "Quản lý trạng thái chia sẻ"
description: "Phân loại trạng thái và chọn cách chia sẻ dữ liệu phù hợp giữa các component React."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "state-management", "context-api", "redux-toolkit"]
objectives:
  - "Giải thích và phân biệt trạng thái cục bộ, trạng thái giao diện, trạng thái URL và dữ liệu máy chủ."
  - "So sánh cách nâng state, Context và reducer để chia sẻ hoặc cập nhật trạng thái."
  - "Vận dụng một cách tổ chức trạng thái phù hợp với phạm vi component và độ phức tạp."
  - "Nhận biết khi nào độ phức tạp của ứng dụng có thể cần thư viện như Redux Toolkit."
prerequisites:
  - "Gọi API và xử lý vòng đời dữ liệu"
assessment: true
---

# Quản lý trạng thái chia sẻ
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn phân loại dữ liệu mà giao diện cần và chọn vị trí lưu, cách chia sẻ phù hợp. Quản lý đúng phạm vi trạng thái giúp component dễ hiểu, tránh truyền dữ liệu vòng vèo và giảm cập nhật không cần thiết.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Khi ứng dụng có nhiều component, cùng một thông tin có thể cần xuất hiện ở nhiều nơi: số lượng sản phẩm trên biểu tượng giỏ hàng cũng phải khớp với nội dung giỏ. Nếu mỗi nơi tự giữ một bản riêng, chúng dễ lệch nhau. Ngược lại, đưa mọi dữ liệu lên một nơi toàn cục cũng làm ứng dụng khó lần theo. Bài này nằm sau phần gọi API và xử lý vòng đời dữ liệu, nên sẽ giúp phân biệt dữ liệu máy chủ với trạng thái do giao diện quản lý. Ta sẽ chọn cách chia sẻ từ đơn giản đến rộng hơn: nâng state, Context, reducer, rồi thư viện như Redux Toolkit khi độ phức tạp thực sự đòi hỏi.

## 2. Mục tiêu học tập
- [ ] Giải thích và phân biệt trạng thái cục bộ, trạng thái giao diện, trạng thái URL và dữ liệu máy chủ.
- [ ] So sánh cách nâng state, Context và reducer để chia sẻ hoặc cập nhật trạng thái.
- [ ] Vận dụng cách tổ chức trạng thái phù hợp với phạm vi component và độ phức tạp.
- [ ] Nhận biết khi nào có thể cân nhắc Redux Toolkit.

## 3. Kiến thức cần chuẩn bị
Bạn nên đã học [Gọi API và xử lý vòng đời dữ liệu](./02-goi-api-va-xu-ly-vong-doi-du-lieu.md). Hai ý cần nhớ: state là dữ liệu khiến React kết xuất lại khi thay đổi; props là dữ liệu component cha truyền xuống component con. Dữ liệu nhận từ API thường có vòng đời tải, thành công hoặc lỗi, khác với lựa chọn tạm thời của người dùng như bật một hộp thoại.

## 4. Thử đoán trước
1. Nếu bộ lọc danh mục cần được dùng ở hai component cùng cấp, nên đặt state ở đâu?
2. Một từ khóa tìm kiếm xuất hiện trong thanh địa chỉ có thể được lưu ở loại trạng thái nào?
3. Khi nào một object state với nhiều kiểu cập nhật sẽ dễ quản lý hơn nhiều lệnh `setState` rời rạc?

## 5. Kiến thức cốt lõi

### 5.1. Bốn nhóm trạng thái thường gặp
**State** (trạng thái) là dữ liệu thay đổi theo tương tác hoặc theo kết quả xử lý, và có thể ảnh hưởng đến giao diện. Phân loại giúp ta biết dữ liệu thuộc về ai và sống ở đâu.

- **Local state** (trạng thái cục bộ): chỉ một component hoặc một vùng nhỏ cần. Ví dụ: nội dung đang gõ trong một ô nhập chưa gửi.
- **UI state** (trạng thái giao diện): mô tả giao diện đang mở, chọn hay đang ở chế độ nào. Ví dụ: menu đang mở, tab đang chọn, mục đang được đánh dấu yêu thích. UI state thường cũng là local state; “UI” nói về ý nghĩa, còn “local” nói về phạm vi.
- **URL state** (trạng thái URL): trạng thái được biểu diễn trong đường dẫn hoặc query string, như trang hiện tại, từ khóa, bộ lọc. URL phù hợp khi người dùng cần tải lại, đánh dấu trang hoặc chia sẻ đúng khung nhìn.
- **Server state** (dữ liệu máy chủ): dữ liệu đến từ API và do máy chủ là nơi có thẩm quyền lưu, chẳng hạn danh sách sản phẩm. Giao diện có thể giữ bản dữ liệu để hiển thị, nhưng cần tính đến tải, lỗi, làm mới và dữ liệu có thể thay đổi ở nơi khác.

| Nhóm | Ví dụ | Nơi thường phù hợp | Cần cân nhắc |
|---|---|---|---|
| Cục bộ | Nội dung ô nhập chưa gửi | Component sở hữu ô nhập | Không cần chia sẻ nếu nơi khác không dùng |
| Giao diện | Modal đang mở | Component hoặc vùng giao diện liên quan | Có thể là cục bộ; đừng nhân bản cùng lựa chọn |
| URL | Từ khóa lọc danh sách | URL và đồng bộ với giao diện | Điều hướng, tải lại, chia sẻ liên kết |
| Máy chủ | Danh sách sản phẩm từ API | Lớp dữ liệu hoặc cache phù hợp | Tải, lỗi, làm mới, tính mới của dữ liệu |

### 5.2. Chia sẻ state bằng cách nâng lên
**Lifting state up** (nâng state lên) là chuyển state từ các component con lên component cha gần nhất cùng cần dữ liệu. Cha giữ một giá trị duy nhất rồi truyền xuống qua props; component con gửi yêu cầu thay đổi qua callback.

```jsx
function CatalogPage() {
  const [category, setCategory] = useState("all");
  return (
    <>
      <CategoryPicker value={category} onChange={setCategory} />
      <ProductList category={category} />
    </>
  );
}
```

Cách này minh bạch, phù hợp khi số component ít và quan hệ cha-con rõ. Nếu dữ liệu phải đi qua nhiều tầng component không dùng nó, việc truyền props trung gian có thể thành **prop drilling** (truyền props xuyên tầng). Đây là dấu hiệu để cân nhắc cấu trúc khác, không phải lý do tự động đưa mọi state vào global.

### 5.3. Context chia sẻ giá trị theo cây component
**Context** (ngữ cảnh) cho phép component con đọc một giá trị từ provider gần nhất mà không cần từng tầng truyền props. Context hữu ích cho dữ liệu được nhiều component trong một vùng cây dùng, ví dụ chủ đề giao diện hoặc người dùng hiện tại.

```jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <SettingsPanel />
    </ThemeContext.Provider>
  );
}
```

Component con dùng `useContext(ThemeContext)` để đọc giá trị. Context là cơ chế truyền giá trị, không tự định nghĩa quy tắc cập nhật, lịch sử thay đổi hay cách xử lý bất đồng bộ. Provider đổi giá trị thì các consumer liên quan có thể kết xuất lại; vì vậy nên chia context theo nhóm dữ liệu có vòng đời và phạm vi phù hợp.

### 5.4. Reducer gom quy tắc cập nhật
**Reducer** (hàm reducer) nhận state hiện tại và một action, sau đó trả về state kế tiếp. `useReducer` hữu ích khi nhiều hành động cập nhật cùng một nhóm state hoặc quy tắc chuyển trạng thái cần đọc như một nơi tập trung.

```jsx
function cartReducer(state, action) {
  switch (action.type) {
    case "item-added":
      return { ...state, count: state.count + 1 };
    case "cart-cleared":
      return { ...state, count: 0 };
    default:
      return state;
  }
}
```

Reducer không nên sửa trực tiếp state cũ. Trả về object mới giúp React nhận ra cập nhật theo cách nhất quán. Có thể đặt `useReducer` trong provider Context để nhiều component dùng chung state và gửi action. Reducer mô tả cách chuyển state; Context mô tả cách đưa giá trị tới component.

### 5.5. Thư viện quản lý state khi cần
**Redux Toolkit** là bộ công cụ được khuyến nghị để xây dựng ứng dụng Redux. Có thể cân nhắc khi nhiều vùng giao diện cần phối hợp cập nhật state dùng chung, logic thay đổi phức tạp, và nhóm phát triển cần quy ước tập trung, công cụ theo dõi hoặc khả năng mở rộng. Không nên thêm thư viện chỉ vì ứng dụng có vài state dùng chung: chi phí khái niệm và cấu hình có thể lớn hơn lợi ích.

```mermaid
flowchart TD
  A["Một component cần dữ liệu"] --> B["State cục bộ"]
  A --> C["Nhiều component gần nhau"]
  C --> D["Nâng state lên cha chung"]
  C --> E["Nhiều nơi trong một vùng cây"]
  E --> F["Context và có thể reducer"]
  F --> G["Độ phức tạp ứng dụng tăng"]
  G --> H["Cân nhắc Redux Toolkit"]
```

## 6. Giải thích chi tiết
Hãy bắt đầu bằng câu hỏi “ai cần dữ liệu này?” Nếu chỉ một component cần, giữ state ở đó. Nếu vài component cùng cấp cần một lựa chọn, nâng state đến cha chung gần nhất. Nếu nhiều component cách xa nhau trong cùng nhánh cần một giá trị ổn định, Context có thể giảm việc truyền props qua tầng trung gian. Khi các cập nhật có nhiều hành động và quy tắc, kết hợp Context với reducer để làm rõ cách state thay đổi.

URL có một vai trò khác: nó khiến một phần trạng thái trở thành địa chỉ điều hướng. Giả sử người dùng lọc danh mục “sách” và mở trang thứ hai. Nếu lựa chọn này chỉ nằm trong state cục bộ, tải lại trang có thể mất khung nhìn. Đưa bộ lọc và trang vào query string giúp điều hướng và chia sẻ liên kết. Không phải mọi chi tiết giao diện đều cần lên URL; trạng thái mở một tooltip thường không cần tồn tại sau khi tải lại.

Dữ liệu máy chủ cũng không đồng nhất với state giao diện. Danh sách sản phẩm có thể được tải từ API, trong khi lựa chọn sắp xếp là trạng thái của giao diện hoặc URL. Nếu lưu bản sao danh sách trong nhiều nơi, các bản có thể không đồng bộ. Với yêu cầu đơn giản, component có thể quản lý tải và lỗi như bài trước. Ứng dụng lớn hơn có thể dùng thư viện truy vấn dữ liệu để cache và làm mới; đó là lựa chọn cho server state, không đồng nghĩa mọi state phải đưa vào Redux.

> [!TIP] Chọn nơi sở hữu
> Tìm component gần nhất cùng cần một giá trị và đặt state ở đó trước. Chỉ mở rộng phạm vi khi có nhu cầu chia sẻ cụ thể.

> [!WARNING] Tránh lưu trùng
> Nếu có thể tính một giá trị từ state hiện có, thường hãy tính khi kết xuất thay vì lưu thêm bản sao. Hai bản độc lập dễ lệch nhau sau một cập nhật.

> [!NOTE] Tách trách nhiệm
> Context có thể cung cấp state và hàm dispatch; reducer xử lý action; dữ liệu API có vòng đời riêng. Tách vai trò giúp biết lỗi nằm ở truyền dữ liệu, quy tắc cập nhật hay tải dữ liệu.

## 7. Ví dụ minh họa
Giả sử trang danh mục có bộ chọn loại sản phẩm, danh sách sản phẩm và một thanh tóm tắt bộ lọc. Cả bộ chọn và danh sách cần biết loại đang chọn; thanh tóm tắt cũng cần hiển thị lựa chọn.

1. **Xác định loại dữ liệu.** Loại sản phẩm đang chọn là trạng thái giao diện. Nếu cần tải lại hoặc chia sẻ liên kết, biểu diễn nó bằng query string để trở thành URL state.
2. **Chọn chủ sở hữu.** Ba phần tử nằm dưới `CatalogPage`, nên component này có thể sở hữu state. Không tạo ba state riêng.
3. **Truyền qua props trước.** `CatalogPage` truyền giá trị và callback tới các component con. Khi cấu trúc còn gọn, luồng dữ liệu nhìn thấy rõ.
4. **Đổi cách chia sẻ khi phạm vi mở rộng.** Nếu các component ở nhiều nhánh sâu cùng cần bộ lọc, tạo Context dành cho bộ lọc. Nếu bộ lọc có nhiều hành động như đặt lại, chọn nhiều mục và đổi trang, reducer có thể gom các quy tắc.
5. **Giữ sản phẩm từ API tách biệt.** Danh sách nhận từ máy chủ có trạng thái tải/lỗi riêng; không biến dữ liệu này thành một bản sao không đồng bộ trong state bộ lọc. Bộ lọc có thể được dùng để yêu cầu API hoặc lọc dữ liệu đã tải, tùy cách ứng dụng được thiết kế.

Lý do chọn cách này là phạm vi chia sẻ tăng dần theo nhu cầu. Component sở hữu state duy nhất làm giao diện nhất quán; URL giữ phần cần khôi phục; Context và reducer chỉ xuất hiện khi giúp giải quyết vấn đề thực tế.

## 8. Thực hành
Tạo một trang danh sách ghi chú với ô tìm kiếm, nút mở/đóng bộ lọc, danh sách và dòng tóm tắt kết quả. Chưa cần gọi API. Hãy quyết định nơi lưu từng giá trị và cách chia sẻ chúng.

- [ ] Đánh dấu tìm kiếm là local state, UI state, URL state hoặc server state và giải thích lựa chọn.
- [ ] Cho component cha gần nhất sở hữu từ khóa tìm kiếm nếu cả danh sách và dòng tóm tắt cần dùng.
- [ ] Chọn cách chia sẻ bộ lọc mở/đóng phù hợp với phạm vi component.
- [ ] Viết reducer cho hai action `filter-opened` và `filter-closed`, trả về state mới.
- [ ] Nêu một tình huống mà Redux Toolkit có thể hữu ích và một tình huống mà nó chưa cần thiết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: từ khóa tìm kiếm là state giao diện; nếu cần khôi phục hoặc chia sẻ kết quả thì đồng bộ với query string. Component trang sở hữu từ khóa vì danh sách và dòng tóm tắt cùng dùng. Trạng thái bộ lọc mở/đóng có thể nằm cục bộ trong component bộ lọc nếu không nơi nào khác cần biết; nếu nhiều nhánh cần điều khiển nó, nâng state hoặc dùng Context. Reducer có thể khởi tạo `{ isOpen: false }`; `filter-opened` trả `{ isOpen: true }` và `filter-closed` trả `{ isOpen: false }`. Redux Toolkit có thể đáng cân nhắc khi nhiều vùng độc lập phối hợp nhiều quy tắc cập nhật state chung; với một ô tìm kiếm và một nút bật/tắt thì thường chưa cần.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Context với reducer** — Context truyền giá trị qua cây component; reducer mô tả state đổi ra sao. Có thể dùng riêng hoặc kết hợp.
- **Nhầm UI state với local state** — UI state nói dữ liệu mô tả giao diện; local state nói phạm vi sở hữu. Một state có thể vừa là UI state vừa cục bộ.
- **Nhầm server state với state toàn cục** — dữ liệu máy chủ có nguồn và vòng đời từ API; “toàn cục” chỉ phạm vi chia sẻ trong ứng dụng. Không cần đưa mọi phản hồi API vào một kho state chung.
- **Nhầm chia sẻ tiện lợi với chia sẻ cần thiết** — chỉ mở rộng phạm vi khi nhiều nơi thực sự cần cùng một giá trị; nếu không, state cục bộ giữ component đơn giản hơn.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bốn nhóm trạng thái và nêu một ví dụ cho mỗi nhóm.
2. Vì sao nâng state lên cha chung thường là lựa chọn đầu tiên khi hai component gần nhau cần cùng dữ liệu?
3. Context và reducer giải quyết hai phần việc nào khác nhau?
4. Nêu dấu hiệu cho thấy ứng dụng có thể cần Redux Toolkit, và lý do không nên dùng nó quá sớm.

## 11. Câu hỏi ôn tập

### Câu 1
Component nào nên giữ state khi chỉ chính nó cần giá trị đang nhập trong một ô tìm kiếm?

A. Component chứa ô tìm kiếm  
B. Provider ở gốc ứng dụng  
C. Mọi component hiển thị kết quả  
D. Máy chủ API  

**Đáp án:** A. **Giải thích:** Giá trị chỉ được một component sử dụng nên state cục bộ là đủ; đưa lên provider hoặc máy chủ tạo thêm phạm vi không cần thiết.

### Câu 2
Điều nào mô tả đúng URL state?

A. Dữ liệu chỉ tồn tại trong bộ nhớ component  
B. Trạng thái được thể hiện trong đường dẫn hoặc query string  
C. Bản sao của mọi phản hồi API  
D. Hàm xử lý sự kiện của component  

**Đáp án:** B. **Giải thích:** URL state có thể khôi phục qua tải lại hoặc chia sẻ liên kết; các lựa chọn còn lại không định nghĩa trạng thái URL.

### Câu 3
Khi hai component cùng cấp cần cùng một bộ lọc, cách khởi đầu phù hợp nhất là gì?

A. Tạo một state riêng trong từng component  
B. Gọi API từ cả hai component để đồng bộ  
C. Nâng state lên cha chung gần nhất  
D. Chuyển ngay toàn bộ state vào Redux Toolkit  

**Đáp án:** C. **Giải thích:** Cha chung có thể sở hữu một giá trị duy nhất và truyền xuống hai component. Hai bản riêng có thể lệch nhau.

### Câu 4
Context phù hợp nhất với tình huống nào?

A. Một giá trị được nhiều component trong một vùng cây cần đọc  
B. Tính một biến từ hai props mà không lưu state  
C. Gửi yêu cầu HTTP và phân tích phản hồi  
D. Giữ một biến chỉ dùng trong hàm thuần  

**Đáp án:** A. **Giải thích:** Context cung cấp giá trị cho consumer trong cây component mà không cần truyền props qua từng tầng. Nó không thay thế việc tính toán hay gọi API.

### Câu 5
Chọn các nhận định đúng về reducer (chọn nhiều).

A. Reducer nhận state và action rồi trả về state kế tiếp  
B. Reducer nên sửa trực tiếp object state cũ để tránh tạo object mới  
C. Reducer hữu ích khi nhiều hành động có quy tắc cập nhật liên quan  
D. Reducer tự động lưu dữ liệu vào URL  

**Đáp án:** A, C. **Giải thích:** Reducer tập trung các chuyển đổi state dựa trên action và nên trả về state mới. Nó không tự đồng bộ URL và không nên sửa trực tiếp state cũ.

### Câu 6
Đúng hay sai: Mọi dữ liệu nhận từ API đều nên chuyển vào một state toàn cục dùng chung.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Server state có vòng đời tải, lỗi và làm mới riêng. Phạm vi lưu trữ cần theo nhu cầu; không phải mọi dữ liệu API đều cần state toàn cục.

### Câu 7
Giả sử nhiều vùng giao diện độc lập cần phối hợp nhiều quy tắc cập nhật state chung. Vì sao có thể cân nhắc Redux Toolkit?

**Đáp án:** Redux Toolkit có thể hữu ích khi state dùng chung và logic cập nhật đã phức tạp, cần quy ước tập trung và công cụ hỗ trợ theo dõi. Với vài giá trị đơn giản chỉ một vùng dùng, state cục bộ hoặc Context thường đủ.

## 12. Tóm tắt kiến thức
- Phân loại dữ liệu thành trạng thái cục bộ, trạng thái giao diện, trạng thái URL và dữ liệu máy chủ để chọn nơi quản lý.
- Nâng state lên cha chung gần nhất khi các component gần nhau cần dùng cùng một giá trị.
- Dùng Context để chia sẻ giá trị trong một vùng cây; dùng reducer để tập trung quy tắc chuyển state theo action.
- Giữ dữ liệu máy chủ và state giao diện theo đúng vòng đời, tránh lưu nhiều bản sao khó đồng bộ.
- Cân nhắc Redux Toolkit khi độ phức tạp và phạm vi state chung thực sự cần các quy ước, công cụ bổ sung.

## 13. Tài liệu tham khảo
- ReactJS: Từ nền tảng đến ứng dụng frontend
- Managing State trong tài liệu React
- Redux Toolkit
- React Router và URL state

## 14. Bài học tiếp theo
Tiếp tục với [Dự án thực hành: ứng dụng danh mục](./04-du-an-thuc-hanh-ung-dung-danh-muc.md) để kết hợp điều hướng, dữ liệu API và trạng thái trong một ứng dụng hoàn chỉnh hơn.
