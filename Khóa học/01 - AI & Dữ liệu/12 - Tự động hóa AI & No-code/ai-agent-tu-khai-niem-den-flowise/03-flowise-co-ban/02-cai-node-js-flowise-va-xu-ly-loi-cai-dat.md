---
id: "agent-fw--12"
title: "Cài Node.js, Flowise và xử lý lỗi cài đặt"
description: "Cài Node.js và Flowise chạy trên máy cá nhân, xác nhận dịch vụ hoạt động, cập nhật và chẩn đoán lỗi phiên bản hoặc quyền."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "node-js", "cai-dat"]
objectives:
  - "Giải thích các lựa chọn chạy Flowise và vai trò của Node.js cùng npm."
  - "Cài đặt, xác nhận phiên bản Node.js và khởi động Flowise local bằng terminal."
  - "So sánh cách chạy Flowise qua npx và lệnh global, đồng thời cập nhật hoặc gỡ cài đặt."
  - "Chẩn đoán lỗi phiên bản, quyền truy cập và xung đột cài đặt bằng các bước phù hợp."
prerequisites:
  - "Flowise, LangGraph và lộ trình xây agent"
assessment: true
---

# Cài Node.js, Flowise và xử lý lỗi cài đặt

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chuẩn bị Node.js, cài Flowise và mở giao diện chạy trên máy cá nhân. Bạn cũng sẽ biết cách nhận diện các lỗi thường gặp để khắc phục có thứ tự.

## 1. Tổng quan

Flowise có thể chạy ngay trên máy cá nhân, phù hợp khi bạn muốn bắt đầu thử nghiệm mà chưa cần thuê dịch vụ hosting. Để chạy phiên bản Flowise dựa trên Node.js, bạn cần Node.js và trình quản lý gói npm. Bài này nối tiếp phần lựa chọn công cụ và lộ trình xây agent, tập trung vào việc chuẩn bị môi trường thực hành. Sau khi cài xong, bạn có thể mở giao diện kéo thả để thiết kế chatflow và agentflow.

## 2. Mục tiêu học tập

- [ ] Giải thích các lựa chọn chạy Flowise và vai trò của Node.js cùng npm.
- [ ] Cài đặt, xác nhận phiên bản Node.js và khởi động Flowise local bằng terminal.
- [ ] So sánh cách chạy Flowise qua npx và lệnh global, đồng thời cập nhật hoặc gỡ cài đặt.
- [ ] Chẩn đoán lỗi phiên bản, quyền truy cập và xung đột cài đặt bằng các bước phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc [Flowise, LangGraph và lộ trình xây agent](./01-flowise-langgraph-va-lo-trinh-xay-agent.md) để hiểu vị trí của Flowise trong lộ trình. Bạn cần biết mở trình duyệt, tìm ứng dụng terminal và nhập lệnh. Hai khái niệm cần nhớ: Node.js là môi trường chạy JavaScript ngoài trình duyệt; npm là công cụ quản lý gói thường đi kèm Node.js.

## 4. Thử đoán trước

1. Vì sao một ứng dụng chạy local vẫn có thể cần Internet lúc cài đặt?
2. Nếu lệnh `node -v` chạy được nhưng `npm -v` báo lỗi, bạn đã xác nhận đủ môi trường chưa?
3. Khi đóng cửa sổ terminal đang chạy Flowise, điều gì có thể xảy ra?

## 5. Kiến thức cốt lõi

### 5.1. Chọn cách triển khai phù hợp

**Local** (chạy trên máy cá nhân) có thể được thiết lập theo hai cách: chạy trực tiếp bằng Node.js ở thư mục hiện tại, hoặc clone mã nguồn vào thư mục riêng để cấu hình sâu hơn cho dự án lớn. Lựa chọn thứ ba là triển khai **cloud** (đám mây), chẳng hạn trên Render, AWS hoặc Azure; cách này dành cho lúc cần dịch vụ truy cập từ xa và vận hành trên hạ tầng bên ngoài. Bài này dùng local đơn giản.

Local giúp bạn phát triển ban đầu mà không phải trả phí hosting cho môi trường thử nghiệm, giữ dữ liệu và mã trên máy để chủ động hơn, và có thể tiếp tục làm việc sau khi đã cài đủ thành phần dù mất kết nối Internet. Tuy nhiên, việc tải Node.js, Flowise và các gói phụ thuộc thường cần Internet. Local cũng không tự động đồng nghĩa với an toàn: quyền truy cập, cấu hình và dữ liệu trên máy vẫn cần được quản lý cẩn thận.

| Lựa chọn | Cách dùng | Hợp với |
|---|---|---|
| Local đơn giản | Chạy Flowise bằng Node.js | Học và thử nghiệm ban đầu |
| Local nâng cao | Clone repo, cấu hình thư mục riêng | Dự án cần chỉnh sửa hoặc quản lý mã |
| Cloud deploy | Cài lên hạ tầng đám mây | Dịch vụ cần được truy cập từ nơi khác |

### 5.2. Node.js, npm và phiên bản

Trình cài Node.js thường có dạng `.msi` trên Windows và `.pkg` trên macOS. Bạn có thể cài bằng trình cài đặt dựng sẵn hoặc package manager phù hợp hệ điều hành. **LTS** (Long-Term Support, phiên bản hỗ trợ dài hạn) thường là lựa chọn ổn định cho phần lớn dự án. **Current** là nhánh có tính năng mới hơn, nhưng một số gói có thể chưa tương thích ngay.

Node.js runtime thực thi chương trình JavaScript; npm tải, cài, cập nhật và gỡ các gói như Flowise. Trong trình cài Windows, Node.js runtime và npm là hai thành phần cần thiết. Chocolatey, Python và Windows PowerShell là các lựa chọn bổ sung, có thể bỏ chọn nếu quy trình của bạn không cần chúng. Trên macOS, chạy tệp `.pkg` và làm theo hướng dẫn tương tự.

Sau khi cài, mở Node.js Command Prompt trên Windows hoặc terminal trên macOS/Linux rồi kiểm tra:

```text
node -v
npm -v
```

Mỗi lệnh cần in ra một chuỗi phiên bản. Ví dụ v20.3.1 và 9.6.0 là các số minh họa trong tài liệu khóa học, không phải yêu cầu cố định. Nếu không thấy phiên bản, hãy xử lý Node.js trước khi cài Flowise.

### 5.3. Cài và chạy Flowise

**Cài đặt toàn cục** (global install) đặt lệnh Flowise ở phạm vi dùng chung, để có thể gọi từ nhiều thư mục trong terminal. Lệnh được nêu trong quy trình này là:

```text
npm install -g flowise
```

Tùy máy và mạng, quá trình cài có thể mất từ 2 đến 10 phút theo tài liệu khóa học. Chạy lại lệnh có thể khiến npm báo gói đã ở trạng thái up to date, nghĩa là không có thay đổi cần cài trong lần đó.

Khởi chạy bằng một trong hai cách:

```text
npx flowise start
```

Hoặc nếu đã cài global:

```text
flowise start
```

Khi server báo đang lắng nghe tại localhost:3000, mở trình duyệt tới địa chỉ đó để vào giao diện Flowise. Terminal là tiến trình giữ server hoạt động; đóng terminal thường sẽ dừng server local. Giao diện hoặc câu chữ thông báo có thể đổi theo phiên bản, nên hãy đối chiếu với bản đang cài.

### 5.4. Cập nhật và gỡ cài đặt

Lệnh cập nhật gói global là:

```text
npm update -g flowise
```

Sau đó dừng tiến trình cũ nếu cần và khởi động lại Flowise. Khi nghi ngờ gói global được cài dưới Node.js không phù hợp, có thể gỡ bằng `npm uninstall -g flowise`, chuyển Node.js, rồi cài lại. `npx` hữu ích để gọi gói mà không dựa hoàn toàn vào lệnh global, nhưng không thay thế việc kiểm tra phiên bản và trạng thái cài đặt.

### 5.5. Lần theo lỗi có hệ thống

Phiên bản Node.js không tương thích là một nguyên nhân cài đặt hoặc chạy thất bại. Tài liệu khóa học nêu các dòng 18.x, 19.x và 20.x, đồng thời cảnh báo dòng 22.x trở lên hoặc phiên bản quá cũ có thể gây lỗi. Dòng 21.x, 22.x và 23.x cũng được nêu là các trường hợp cần chuyển phiên bản. Vì hỗ trợ thay đổi theo bản Flowise, cần kiểm tra yêu cầu của phiên bản Flowise bạn đang dùng, thay vì xem một dải phiên bản cũ là quy tắc vĩnh viễn.

Nguyên nhân khác gồm thiếu quyền khi cài global hoặc cập nhật, và xung đột do nhiều bản Flowise hoặc lần cài bị dở dang. Hãy ghi nhận lỗi cụ thể, kiểm tra Node.js đang active, rồi mới gỡ hoặc cài lại. Trên Windows, NVM for Windows giúp quản lý nhiều phiên bản Node.js. Quy trình được nêu gồm tải trình cài đặt nvm-setup.exe từ phần Releases của repo coreybutler/nvm-windows, cài đặt, mở terminal mới và xem danh sách bằng `nvm list`.

Cài rồi chuyển phiên bản bằng:

```text
nvm install 18.2.5
nvm use 18.2.5
nvm list
```

Dấu * trong danh sách chỉ phiên bản đang active. Tài liệu khóa học gợi ý 20.6.0 cho Flowise, nhưng đây không phải cam kết tương thích cho mọi bản phát hành. Hãy xác định phiên bản phù hợp với Flowise bạn cài. Quy trình cài Node.js có thể đòi quyền quản trị; ưu tiên cài theo hướng dẫn của công cụ quản lý phiên bản và tránh nâng quyền tùy tiện khi chưa rõ lỗi.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Danh sách phiên bản Node.js hỗ trợ và lời khuyên dùng 20.6.0 phụ thuộc phiên bản Flowise, nên không thể coi là cam kết hiện hành cho mọi bản. Hãy kiểm tra yêu cầu tương thích của phiên bản đang cài trước khi đổi Node.js.

### 5.6. Sơ đồ từ máy trống đến giao diện

```mermaid
flowchart LR
A["Cài Node.js"] --> B["Xác nhận node và npm"]
B --> C["Cài Flowise"]
C --> D["Khởi động server"]
D --> E["Mở giao diện local"]
```

## 6. Giải thích chi tiết

Local và cloud khác nhau ở nơi tiến trình Flowise chạy. Với local, máy của bạn vừa chạy server vừa giữ terminal mở. Trình duyệt chỉ là nơi hiển thị giao diện; nếu server đã tắt thì mở lại địa chỉ local không thể làm Flowise tự chạy. Cloud thường phù hợp khi cần truy cập từ nhiều thiết bị, nhưng đòi hỏi cấu hình triển khai và quản lý dịch vụ.

Lệnh `npm install -g flowise` và `npm update -g flowise` thay đổi gói ở phạm vi global. Nếu tài khoản không có quyền ghi vào vị trí cài đặt, terminal có thể báo lỗi quyền. Trước khi chạy terminal bằng quyền Administrator hoặc dùng `sudo`, hãy đọc lỗi để xác định đúng nguyên nhân. Nâng quyền không sửa được lỗi phiên bản Node.js hay kết nối mạng.

> [!TIP] Kiểm tra tuần tự
> Chạy `node -v` và `npm -v` trước. Sau đó cài Flowise, khởi động server, và cuối cùng mở trình duyệt. Cách này giúp biết lỗi xuất hiện ở tầng nào.

Nếu lệnh Flowise không được nhận diện sau khi cài global, có thể terminal chưa nhận đường dẫn lệnh hoặc gói được cài trong môi trường Node.js khác. Mở terminal mới, kiểm tra lại phiên bản Node.js đang dùng và thử gọi bằng `npx flowise start`. Nếu có nhiều phiên bản Node, lệnh global có thể gắn với phiên bản đang active lúc cài; khi chuyển Node bằng NVM, cài lại gói dưới phiên bản hiện tại giúp tránh nhầm lẫn.

> [!WARNING] Không xóa vội
> Nếu cài đặt lỗi giữa chừng, đừng xóa thư mục hệ thống ngẫu nhiên. Ghi lại thông báo lỗi, kiểm tra phiên bản Node.js và quyền trước, rồi mới gỡ Flowise bằng npm nếu cần.

## 7. Ví dụ minh họa

Giả sử Mai cài Flowise trên Windows nhưng khi chạy `flowise start` terminal báo lỗi. Mai xử lý theo thứ tự:

1. Mở Node.js Command Prompt mới, chạy `node -v` và `npm -v`. Hai lệnh cho biết runtime và trình quản lý gói có sẵn không.
2. Nếu Node đang ở dòng phiên bản không phù hợp với bản Flowise, Mai kiểm tra yêu cầu của bản đó. Nếu dùng NVM for Windows, Mai chạy `nvm list` để xem phiên bản đã cài và dấu * để nhận biết phiên bản active.
3. Mai chuyển sang phiên bản phù hợp bằng `nvm use <phiên-bản>`. Nếu chưa có phiên bản đó, cài bằng `nvm install <phiên-bản>`, rồi mở terminal mới và kiểm tra lại `node -v`.
4. Nếu gói global được cài dưới phiên bản Node cũ, Mai chạy `npm uninstall -g flowise` rồi `npm install -g flowise` trong môi trường Node đang active. Việc cài lại gắn lệnh với môi trường hiện tại.
5. Mai chạy `npx flowise start`, giữ terminal mở và mở giao diện local trên trình duyệt. Nếu vẫn lỗi, Mai đọc thông báo để phân biệt lỗi quyền, tải gói hay phiên bản, thay vì lặp lại cài đặt một cách mù quáng.

## 8. Thực hành

Đề bài: Trên máy của bạn, lập checklist cài Flowise local. Nếu chưa muốn cài thật, hãy viết các lệnh và kết quả cần quan sát vào ghi chú cá nhân.

- [ ] Chọn phương án local đơn giản và nêu lý do.
- [ ] Mở terminal phù hợp hệ điều hành, ghi lại việc kiểm tra `node -v` và `npm -v`.
- [ ] Ghi lệnh cài Flowise global và giải thích ý nghĩa `-g`.
- [ ] Ghi một lệnh khởi động, cách biết server đã sẵn sàng và cách giữ server hoạt động.
- [ ] Nêu một nguyên nhân khiến cài đặt thất bại và bước kiểm tra đầu tiên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý: cài Node.js bằng trình cài phù hợp, xác nhận cả `node -v` và `npm -v`, sau đó chạy `npm install -g flowise`. Khởi động bằng `npx flowise start` hoặc `flowise start` nếu gói global hoạt động. Quan sát thông báo server lắng nghe tại localhost:3000, mở địa chỉ đó trên trình duyệt và giữ terminal mở. Nếu lỗi, kiểm tra phiên bản Node.js đang active trước khi xem xét quyền hoặc gỡ cài đặt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Node.js với npm** — Node.js chạy JavaScript; npm quản lý gói. Cần kiểm tra cả `node -v` và `npm -v`.
- **Nhầm cài global với khởi động server** — `npm install -g flowise` cài gói; `flowise start` hoặc `npx flowise start` mới khởi động dịch vụ.
- **Nhầm mở giao diện với giữ server chạy** — trình duyệt hiển thị giao diện, còn terminal giữ tiến trình server. Đóng terminal có thể làm server dừng.
- **Nhầm mọi lỗi cài là lỗi quyền** — lỗi tương thích hoặc xung đột cũng thường gặp. Đọc thông báo và kiểm tra phiên bản trước khi nâng quyền.

## 10. Giải thích bằng lời của bạn

1. Node.js và npm đảm nhiệm hai việc nào trong quy trình cài Flowise?
2. Ba cách triển khai Flowise khác nhau ra sao về nơi chạy và mục đích?
3. Vì sao terminal cần được giữ mở khi dùng Flowise local?
4. Bạn sẽ kiểm tra gì trước khi gỡ và cài lại Flowise?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của npm trong quy trình cài Flowise là gì?

A. Quản lý gói và thực hiện cài đặt Flowise  
B. Hiển thị giao diện Flowise trong trình duyệt  
C. Thay Node.js để chạy JavaScript  
D. Lưu các chatflow trên dịch vụ cloud  

**Đáp án:** A. **Giải thích:** npm quản lý các gói JavaScript. Trình duyệt hiển thị giao diện, Node.js chạy chương trình, còn cloud là nơi triển khai.

### Câu 2

Lệnh nào cài Flowise ở phạm vi global bằng npm?

A. `npx flowise start`  
B. `npm install -g flowise`  
C. `node -v`  
D. `npm update -g flowise`  

**Đáp án:** B. **Giải thích:** `npm install -g flowise` cài gói global. A khởi động Flowise, C kiểm tra phiên bản Node.js, D cập nhật gói đã cài.

### Câu 3

Vì sao người học chọn chạy Flowise local khi mới thử nghiệm?

A. Vì local luôn hoạt động mà không cần cài gói  
B. Vì local tự động chia sẻ dữ liệu với mọi thiết bị  
C. Vì có thể phát triển ban đầu mà không cần hosting  
D. Vì local bảo đảm mọi dữ liệu đều không thể bị truy cập  

**Đáp án:** C. **Giải thích:** Chạy local tránh chi phí hosting cho giai đoạn phát triển ban đầu. Vẫn cần cài gói, không tự chia sẻ ra ngoài và không bảo đảm an toàn tuyệt đối.

### Câu 4

Lệnh `node -v` cho biết thông tin nào?

A. Phiên bản giao diện Flowise  
B. Phiên bản npm đang dùng  
C. Địa chỉ server local  
D. Phiên bản Node.js đang hoạt động  

**Đáp án:** D. **Giải thích:** `node -v` in phiên bản Node.js. npm có lệnh riêng, còn giao diện và địa chỉ server không được kiểm tra bằng lệnh này.

### Câu 5

Chọn các phát biểu đúng về quy trình Flowise local (chọn nhiều).

A. Cài Node.js xong nên xác nhận cả Node.js và npm  
B. Đóng terminal chắc chắn không ảnh hưởng server  
C. Có thể khởi động bằng `npx flowise start`  
D. `npm update -g flowise` là lệnh gỡ cài đặt  

**Đáp án:** A, C. **Giải thích:** Cần xác nhận cả runtime và npm, và `npx flowise start` là cách khởi động. Đóng terminal thường dừng server local; lệnh D cập nhật chứ không gỡ.

### Câu 6

Đúng hay sai: Nếu cài Flowise global báo lỗi, chạy terminal bằng quyền Administrator hoặc sudo sẽ sửa được mọi nguyên nhân, kể cả Node.js không tương thích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quyền cao hơn chỉ có thể xử lý một số lỗi quyền. Nó không sửa lỗi tương thích phiên bản hay các nguyên nhân khác.

### Câu 7

NVM for Windows giúp gì khi Flowise gặp vấn đề tương thích với Node.js?

**Đáp án:** NVM for Windows cho phép cài và chuyển giữa nhiều phiên bản Node.js. Người dùng có thể kiểm tra phiên bản active bằng `nvm list`, chọn phiên bản phù hợp với yêu cầu của Flowise, rồi cài lại gói nếu cần.

## 12. Tóm tắt kiến thức

- Node.js chạy chương trình JavaScript; npm quản lý gói Flowise và các gói liên quan.
- Local phù hợp thử nghiệm trên máy cá nhân; local nâng cao dành cho cấu hình dự án, cloud dành cho triển khai trên hạ tầng ngoài.
- Xác nhận Node.js và npm trước khi cài Flowise; sau đó cài global và khởi động bằng lệnh phù hợp.
- Giữ terminal mở khi server local đang chạy và cập nhật Flowise bằng npm khi cần.
- Khi lỗi, kiểm tra phiên bản đang active, quyền cài đặt và xung đột gói theo thứ tự.

## 13. Tài liệu tham khảo

- AI Agent từ khái niệm đến Flowise
- Node.js runtime
- npm package manager
- NVM for Windows
- Local deployment và cloud deployment

## 14. Bài học tiếp theo

Học [Giao diện Flowise: chatflow, agentflow, công cụ và credentials](./03-giao-dien-flowise-chatflow-agentflow-cong-cu-va.md) để nhận diện các khu vực giao diện và biết cách chuẩn bị thông tin xác thực cho agent.
