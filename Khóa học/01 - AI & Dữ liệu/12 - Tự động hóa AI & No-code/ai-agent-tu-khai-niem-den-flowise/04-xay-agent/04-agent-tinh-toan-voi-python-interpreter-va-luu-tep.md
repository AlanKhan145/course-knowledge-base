---
id: "agent-fw--18"
title: "Agent tính toán với Python interpreter và lưu tệp"
description: "Bạn sẽ thiết kế agent Flowise phối hợp Calculator, Python Interpreter và Write File để tính phân bổ, tạo biểu đồ và lưu kết quả."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "python-interpreter", "file-tools"]
objectives:
  - "Giải thích vai trò của Calculator, Python Interpreter và Write File trong luồng agent."
  - "Mô tả thứ tự phối hợp Supervisor và ba worker để xử lý dữ liệu đầu tư."
  - "Vận dụng công thức tính tỷ lệ phân bổ và kiểm tra tổng tỷ lệ."
  - "Liệt kê điều kiện cần kiểm tra khi tạo biểu đồ và lưu tệp cục bộ."
prerequisites:
  - "Agent tìm khách hàng tiềm năng và gửi email"
assessment: true
---

# Agent tính toán với Python interpreter và lưu tệp
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chia việc cho các worker: tính tỷ lệ, tạo biểu đồ bằng Python và lưu kết quả. Luồng có kiểm tra dữ liệu và quyền ghi giúp agent tạo đầu ra có thể kiểm chứng, thay vì chỉ trả lời bằng lời.

## 1. Tổng quan
Một agent có thể cần vừa tính toán chính xác, vừa trình bày kết quả trực quan, vừa lưu lại để dùng sau. Giao toàn bộ việc cho một lời nhắc dài khiến khó kiểm tra từng bước. Bài này xây dựng luồng gồm Supervisor và ba worker chuyên trách Calculator, Python Interpreter, Write File. Đây là bài thực hành tiếp nối việc dùng công cụ trong Flowise, trước khi chuyển sang Agentflow V2, MCP và xử lý cảm xúc khách hàng.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của Calculator, Python Interpreter và Write File trong luồng agent.
- [ ] Mô tả thứ tự phối hợp Supervisor và ba worker để xử lý dữ liệu đầu tư.
- [ ] Vận dụng công thức tính tỷ lệ phân bổ và kiểm tra tổng tỷ lệ.
- [ ] Liệt kê điều kiện cần kiểm tra khi tạo biểu đồ và lưu tệp cục bộ.

## 3. Kiến thức cần chuẩn bị
Học viên nên xem lại [Agent tìm khách hàng tiềm năng và gửi email](./03-agent-tim-khach-hang-tiem-nang-va-gui-email.md). Cần nhớ rằng mô hình ngôn ngữ có thể chọn gọi công cụ, còn công cụ thực hiện một tác vụ cụ thể; kết quả công cụ cần được đưa trở lại luồng để worker kế tiếp dùng. Trong Flowise, credentials là nơi cấu hình thông tin xác thực, chẳng hạn khóa API; không đưa khóa thật vào prompt.

## 4. Thử đoán trước
1. Nếu tổng các khoản đầu tư không bằng tổng danh mục được người dùng nêu, bước nào cần phát hiện sai khác?
2. Python Interpreter có luôn hiển thị biểu đồ ngay trong giao diện chat không?
3. Muốn lưu tệp, chỉ định đường dẫn là đủ hay còn cần điều kiện nào khác?

## 5. Kiến thức cốt lõi

### 5.1. Chia việc theo vai trò
**Supervisor** (bộ điều phối) giao việc và chuyển đầu ra theo thứ tự. **Worker** (tác nhân thực hiện) phụ trách một nhiệm vụ hẹp. Trong ví dụ, CalcWorker tính tỷ lệ, PyExecutor tạo script và biểu đồ, FileSaver ghi script cùng bản tóm tắt. Chia việc giúp người thiết kế nhìn thấy nơi cần kiểm tra khi đầu ra sai.

### 5.2. Ba công cụ có nhiệm vụ khác nhau
**Function calling** (gọi hàm/công cụ) là cơ chế để mô hình đề nghị một thao tác có cấu trúc; công cụ mới là thành phần thực thi. Calculator phù hợp phép tính số học, Python Interpreter chạy mã Python, còn Write File ghi nội dung vào đường dẫn được cấu hình. Chúng không thay thế lẫn nhau: calculator không tạo tệp, và Write File không xác minh phép tính.

| Thành phần | Đầu vào điển hình | Đầu ra cần kiểm tra |
|---|---|---|
| Calculator | Tổng danh mục và giá trị từng khoản | Tỷ lệ từng khoản, tổng tỷ lệ |
| Python Interpreter | Nhãn và giá trị/tỷ lệ đã xác nhận | Script, kết quả chạy hoặc biểu đồ nếu khả thi |
| Write File | Nội dung script và tóm tắt | Xác nhận lưu, đường dẫn tệp |

### 5.3. Tính tỷ lệ trước khi vẽ
Tỷ lệ của khoản $i$ là $p_i = \frac{v_i}{T} \times 100\%$, trong đó $v_i$ là giá trị khoản đó và $T$ là tổng danh mục. Tổng các khoản nên khớp $T$, và tổng tỷ lệ nên xấp xỉ 100% (có thể có sai khác làm tròn). Nếu dữ liệu thiếu hoặc tổng không khớp, cần hỏi lại hoặc báo rõ giả định thay vì tự âm thầm sửa.

### 5.4. Đường đi của dữ liệu
**Data life cycle** (vòng đời dữ liệu) ở luồng này gồm nhận dữ liệu, tính, tạo biểu diễn, lưu và thông báo vị trí. Luồng một chiều giúp mỗi worker nhận đúng kết quả trước đó:

```mermaid
flowchart LR
A["Người dùng nhập danh mục"] --> B["Supervisor giao CalcWorker"]
B --> C["Calculator tính tỷ lệ"]
C --> D["PyExecutor tạo biểu đồ"]
D --> E["FileSaver ghi tệp"]
E --> F["Trả đường dẫn và tóm tắt"]
```

### 5.5. Chuẩn bị trong Flowise
Theo các bước được mô tả, tạo Agent Flow mới tên DataViz Agent; thêm Supervisor và ba Worker CalcWorker, PyExecutor, FileSaver; nối Supervisor với từng worker. Thêm Calculator vào CalcWorker, Python Interpreter vào PyExecutor, Write File vào FileSaver. Có thể thêm ToolCalling Chat Model, chọn credentials và điều chỉnh Temperature, ví dụ 0.4 theo mục đích. Tên nút hoặc vị trí giao diện có thể thay đổi theo phiên bản Flowise, nên đối chiếu phiên bản đang dùng.

## 6. Giải thích chi tiết
Prompt của CalcWorker cần nêu rõ nhận chuỗi đầu vào, dùng Calculator và trả kết quả có cấu trúc, chẳng hạn danh sách tên khoản, giá trị, phần trăm. JSON có thể thuận tiện cho worker kế tiếp, nhưng phải giữ dữ liệu rõ ràng và không tự tạo khoản còn thiếu. Nếu phần trăm được làm tròn, nên lưu cả giá trị gốc để biểu đồ không bị sai do làm tròn sớm.

PyExecutor nhận kết quả đã tính, viết mã Python tạo pie chart (biểu đồ tròn), rồi trả lại code và hình ảnh nếu môi trường hỗ trợ. Interpreter có thể chạy mã nhưng cách hiển thị biểu đồ phụ thuộc phiên bản, môi trường và cấu hình. Nếu không hiện trực tiếp, có thể sao chép script sang Replit hoặc VS Code để chạy; cần kiểm tra thư viện cần thiết và dữ liệu đầu vào.

FileSaver nên nhận script và phần tóm tắt, gọi Write File với hai đường dẫn được yêu cầu. Ví dụ trong tài liệu khóa học dùng `C:\flowise\outputs\portfolio_viz.py` và `C:\flowise\outputs\portfolio_summary.txt`. Thư mục phải tồn tại và tiến trình Flowise phải có quyền ghi. Đường dẫn hiển thị cho người dùng chỉ nên được trả sau khi công cụ xác nhận thao tác.

> [!TIP] Kiểm tra trước
> Trước khi vẽ, đối chiếu tổng các khoản với tổng danh mục. Sau khi lưu, xác nhận đủ cả hai tệp và mở thử nội dung.

> [!WARNING] Giới hạn quyền
> Chỉ cho Write File ghi vào thư mục đầu ra dự kiến. Không để mô hình tự chọn đường dẫn tùy ý từ nội dung người dùng; xác thực đường dẫn và hạn chế quyền ghi giúp giảm nguy cơ ghi đè hoặc tạo tệp ngoài ý muốn.

Có thể dùng mô hình khác, nhẹ hơn hoặc chạy cục bộ, cho từng worker và chỉnh temperature. Lựa chọn phụ thuộc khả năng gọi công cụ, chất lượng đầu ra và hạ tầng. Temperature 0.4 chỉ là ví dụ cấu hình, không phải giá trị bắt buộc hay bảo đảm kết quả.

> [!NOTE] Định dạng đầu ra
> Python Interpreter đôi khi không trả hình biểu đồ trực tiếp. Khi đó script vẫn là đầu ra hữu ích, nhưng cần chạy trong môi trường phù hợp để tạo hình. Có thể mở rộng sang biểu đồ cột, biểu đồ đường và lưu nhiều định dạng, sau khi xác định rõ nhu cầu và công cụ hỗ trợ.

## 7. Ví dụ minh họa
Giả sử danh mục có tổng 10,000 USD: ETFs 5,000 USD; Bitcoin 2,000 USD; Bonds 2,000 USD; Tesla 1,000 USD.

1. CalcWorker chuyển từng cặp tên và giá trị cho Calculator. Tính tay: ETFs là $5{,}000/10{,}000=50\%$; Bitcoin là 20%; Bonds là 20%; Tesla là 10%. Tổng giá trị bằng 10,000 USD và tổng tỷ lệ là 100%.
2. CalcWorker trả danh sách có cấu trúc để PyExecutor không phải đoán dữ liệu. PyExecutor tạo script với bốn nhãn và bốn giá trị, rồi yêu cầu Python Interpreter chạy để vẽ biểu đồ tròn.
3. FileSaver gửi nội dung script tới `C:\flowise\outputs\portfolio_viz.py` và bản tóm tắt tới `C:\flowise\outputs\portfolio_summary.txt`. Nếu thư mục chưa tồn tại hoặc không có quyền ghi, phải báo lỗi thay vì nói đã lưu.
4. Supervisor trả kết quả tỷ lệ và đường dẫn sau xác nhận. Nếu biểu đồ không hiển thị trong Flowise, người dùng có thể chạy script trong Replit hoặc VS Code.

## 8. Thực hành
Tạo luồng tương tự cho danh mục 8,000 USD gồm Quỹ A 4,000 USD, Quỹ B 2,000 USD và Tiền mặt 2,000 USD. Tự cấu hình prompt cho ba worker và đường dẫn đầu ra trong thư mục bạn có quyền ghi.

- [ ] Viết prompt CalcWorker yêu cầu tính tỷ lệ và giữ nguyên giá trị gốc.
- [ ] Nêu định dạng đầu ra mà PyExecutor nhận.
- [ ] Nêu hai tệp FileSaver cần lưu và kiểm tra thư mục đích.
- [ ] Xác định cách phản hồi nếu Interpreter không hiển thị chart hoặc Write File thất bại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tỷ lệ tính tay là Quỹ A 50%, Quỹ B 25%, Tiền mặt 25%. CalcWorker trả các nhãn, giá trị và phần trăm; PyExecutor dùng nhãn cùng giá trị để vẽ biểu đồ; FileSaver ghi script và tóm tắt vào thư mục có quyền ghi. Chỉ báo lưu thành công khi Write File xác nhận; nếu biểu đồ không hiển thị, cung cấp script để chạy ở môi trường Python phù hợp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Calculator với Python Interpreter** — Calculator thực hiện phép tính đơn giản; Interpreter chạy mã để xử lý và vẽ biểu đồ.
- **Nhầm tạo script với tạo ảnh biểu đồ** — script có thể được sinh ra dù giao diện không hiển thị ảnh; cần kiểm tra môi trường chạy.
- **Nhầm yêu cầu lưu với lưu thành công** — đường dẫn trong prompt không chứng minh tệp đã được ghi; cần phản hồi xác nhận từ Write File.
- **Nhầm có đường dẫn với có quyền ghi** — thư mục cần tồn tại và tiến trình Flowise cần được cấp quyền phù hợp.

## 10. Giải thích bằng lời của bạn
1. Vì sao Supervisor chuyển kết quả qua ba worker theo thứ tự?
2. Calculator và Python Interpreter khác nhau thế nào trong ví dụ danh mục?
3. Bạn sẽ xác nhận dữ liệu đầu vào trước khi tạo biểu đồ ra sao?
4. Điều kiện nào cần có để FileSaver lưu được tệp an toàn?

## 11. Câu hỏi ôn tập

### Câu 1
Công cụ nào phù hợp nhất để tính phần trăm của từng khoản trong danh mục?

A. Write File, vì có thể ghi phép tính vào ổ đĩa  
B. Calculator, vì thực hiện phép tính số học  
C. Supervisor, vì trực tiếp tạo biểu đồ  
D. Credentials, vì lưu cấu hình mô hình  

**Đáp án:** B. **Giải thích:** Calculator thực hiện phép tính; Write File ghi nội dung, Supervisor điều phối, còn credentials lưu thông tin cấu hình xác thực.

### Câu 2
Worker nào nhận kết quả phần trăm và tạo mã Python để vẽ biểu đồ tròn?

A. FileSaver  
B. CalcWorker  
C. PyExecutor  
D. Supervisor  

**Đáp án:** C. **Giải thích:** PyExecutor được giao nhận kết quả tính toán và dùng Python Interpreter tạo biểu đồ.

### Câu 3
Điều kiện nào cần được kiểm tra trước khi lưu tệp bằng Write File?

A. Thư mục đích tồn tại và tiến trình có quyền ghi  
B. Temperature luôn bằng 0  
C. Biểu đồ đã được gửi qua email  
D. Tên worker chứa ký tự số  

**Đáp án:** A. **Giải thích:** Thư mục cần tồn tại và có quyền ghi; các điều kiện còn lại không quyết định khả năng ghi tệp.

### Câu 4
(chọn nhiều) Hành động nào giúp kiểm tra luồng lưu kết quả đáng tin cậy hơn?

A. Xác nhận tổng giá trị đầu vào khớp với tổng danh mục  
B. Xem đường dẫn được nhắc trong prompt là bằng chứng tệp đã tồn tại  
C. Kiểm tra phản hồi xác nhận từ Write File  
D. Hạn chế Write File vào thư mục đầu ra dự kiến  

**Đáp án:** A, C, D. **Giải thích:** Đối chiếu tổng, kiểm tra xác nhận công cụ và giới hạn thư mục đều hữu ích. Chỉ nhắc đường dẫn không chứng minh tệp đã được ghi.

### Câu 5
Đúng hay sai: Python Interpreter luôn hiển thị biểu đồ trực tiếp trong giao diện Flowise.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả năng hiển thị phụ thuộc môi trường và phiên bản; đôi khi cần chạy script ở môi trường Python khác.

### Câu 6
Một prompt FileSaver yêu cầu ghi tệp vào thư mục chưa tồn tại. Kết quả hợp lý nhất là gì?

A. Báo đã lưu vì prompt có đường dẫn  
B. Tự đổi sang một thư mục bất kỳ  
C. Báo lỗi hoặc yêu cầu xử lý thư mục và quyền ghi  
D. Gửi script cho Calculator  

**Đáp án:** C. **Giải thích:** Cần kiểm tra thư mục và quyền ghi, không khẳng định thành công nếu công cụ báo lỗi hoặc tự ý đổi đích.

### Câu 7
Vì sao nên giữ giá trị gốc bên cạnh tỷ lệ đã làm tròn khi tạo biểu đồ?

**Đáp án:** Giá trị gốc giúp biểu đồ và các phép tính sau không bị sai lệch do làm tròn sớm. Tỷ lệ làm tròn chỉ nên dùng để trình bày khi phù hợp.

## 12. Tóm tắt kiến thức
- Supervisor điều phối CalcWorker, PyExecutor và FileSaver theo thứ tự xử lý.
- Calculator tính tỷ lệ; Python Interpreter chạy mã; Write File lưu nội dung vào đường dẫn đích.
- Kiểm tra tổng đầu vào và giữ dữ liệu có cấu trúc trước khi vẽ biểu đồ.
- Biểu đồ có thể không hiển thị trực tiếp; script có thể chạy ở môi trường khác.
- Lưu tệp cần thư mục tồn tại, quyền ghi phù hợp và xác nhận từ công cụ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)
- Function calling
- Python Interpreter
- Data life cycle

## 14. Bài học tiếp theo
Học tiếp [Agentflow V2, MCP và xử lý theo cảm xúc khách hàng](./05-agentflow-v2-mcp-va-xu-ly-theo-cam-xuc-khach-hang.md) để mở rộng cách xây quy trình agent và xử lý yêu cầu hỗ trợ theo ngữ cảnh.
