---
id: "nlp-1--29"
title: "Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn"
description: "So sánh GPU và nền tảng thuê máy tính để chọn nơi thực hành hoặc huấn luyện LLM theo nhu cầu, kỹ năng và ngân sách."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "gpu", "huan-luyen-llm"]
objectives:
  - "Giải thích các tiêu chí phần cứng và nền tảng ảnh hưởng đến việc huấn luyện LLM."
  - "So sánh Colab, RunPod, Vast.ai, Lambda Labs, Google Cloud Platform và AWS."
  - "Vận dụng phép tính theo giờ để ước lượng chi phí thuê GPU."
  - "Chọn nền tảng phù hợp với hồ sơ học tập và lập danh sách việc cần kiểm tra trước khi thuê."
prerequisites:
  - "Độ chính xác số: float32, float16, bf16, int8 và int4"
assessment: true
---

# Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn

> [!SUMMARY] Tóm tắt nhanh
> Chọn GPU không chỉ là chọn máy mạnh; bạn cần cân đối bộ nhớ, thời gian sử dụng, khả năng tự cài đặt, độ ổn định và chi phí. Bài này giúp bạn chọn nền tảng vừa sức để học hoặc triển khai thử nghiệm.

## 1. Tổng quan

Huấn luyện LLM cần tài nguyên tính toán, nhưng người học không nhất thiết phải sở hữu GPU riêng. Có thể bắt đầu từ môi trường notebook miễn phí, thuê GPU theo giờ hoặc dùng dịch vụ đám mây quy mô lớn. Mỗi lựa chọn khác nhau về mức độ dễ bắt đầu, quyền kiểm soát môi trường, độ ổn định và cách quản lý chi phí. Bài này nối kiến thức về độ chính xác số với bước thực hành huấn luyện tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích các tiêu chí phần cứng và nền tảng ảnh hưởng đến việc huấn luyện LLM.
- [ ] So sánh Colab, RunPod, Vast.ai, Lambda Labs, Google Cloud Platform và AWS.
- [ ] Vận dụng phép tính theo giờ để ước lượng chi phí thuê GPU.
- [ ] Chọn nền tảng phù hợp với hồ sơ học tập và lập danh sách việc cần kiểm tra trước khi thuê.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Độ chính xác số: float32, float16, bf16, int8 và int4](./03-do-chinh-xac-so-float32-float16-bf16-int8.md). Hãy nhớ rằng kiểu số và cách lượng tử hóa ảnh hưởng đến lượng bộ nhớ cần cho mô hình. Ngoài ra, năng lực GPU không chỉ nằm ở tên chip: bộ nhớ GPU, thời gian chạy và môi trường phần mềm đều có thể quyết định một cấu hình có dùng được hay không.

## 4. Thử đoán trước

1. Vì sao môi trường miễn phí có thể đủ cho buổi học đầu nhưng không phù hợp cho mọi lượt huấn luyện?
2. Khi thuê máy theo giờ, điều gì xảy ra nếu bạn đóng cửa sổ trình duyệt nhưng máy vẫn chạy?
3. Người mới nên cân nhắc gì trước khi chọn một máy GPU giá thấp do cá nhân khác cung cấp?

## 5. Kiến thức cốt lõi

### 5.1. Chọn theo công việc, không chỉ theo tên GPU

Trước tiên hãy xác định công việc: suy luận thử, chạy notebook, tinh chỉnh mô hình hay huấn luyện kéo dài. Sau đó kiểm tra bộ nhớ cần thiết, thời lượng phiên, khả năng lưu checkpoint, nhu cầu cài thư viện và mức độ sẵn sàng xử lý lỗi môi trường. Một GPU mạnh nhưng thiếu bộ nhớ cho cấu hình bạn cần hoặc bị ngắt giữa chừng chưa chắc là lựa chọn hữu ích.

**Checkpoint** là bản lưu trạng thái mô hình và huấn luyện tại một thời điểm. Lưu checkpoint ra nơi bạn kiểm soát giúp tiếp tục công việc nếu phiên thuê kết thúc hoặc máy gặp sự cố.

### 5.2. Sáu nền tảng thường gặp

**Google Colab** cung cấp notebook Jupyter tích hợp với Google Drive và có lựa chọn GPU, TPU miễn phí lẫn trả phí. Gói miễn phí hợp với người mới, học sinh và bài thực hành nhỏ, nhưng phiên có thể bị giới hạn thời gian chờ và quyền truy cập GPU. Gói Pro được ghi khoảng 11 USD/tháng, cho phép học lâu hơn và tiếp cận phần cứng mạnh hơn theo tài liệu khóa học. Mức giá và gói có thể thay đổi; hãy kiểm tra trang chính thức trước khi quyết định.

**RunPod** cho thuê GPU theo giờ, có nhiều loại GPU hiện đại như RTX 4090, không ràng buộc dài hạn và có Docker mẫu. Đây là lựa chọn để thử công việc lớn hơn khi bạn muốn chủ động thời gian thuê.

**Vast.ai** kết nối người thuê với chủ sở hữu GPU. Giá được mô tả là rẻ hơn đáng kể, nhưng người dùng cần biết cài môi trường. Hiệu suất phụ thuộc vào chủ GPU, kết nối mạng và phần mềm. Cần cân nhắc dữ liệu nhạy cảm khi máy được cung cấp bởi bên thứ ba.

**Lambda Labs** tập trung vào GPU cao cấp cho học sâu. Ưu điểm được ghi nhận là cấu hình mạnh, ổn định và môi trường học máy cài sẵn; điểm cần cân nhắc là giá cao, nên hợp với người dùng chuyên nghiệp hoặc dự án dài hạn.

**Google Cloud Platform (GCP)** có GPU và hạ tầng toàn cầu, linh hoạt để mở rộng dự án lớn. Chi phí có thể tăng nhanh và cấu trúc giá khó hiểu với người mới.

**Amazon Web Services (AWS)** là nền tảng đám mây phổ biến, có nhiều loại GPU cho các khối lượng công việc khác nhau. Chi phí cao, đặc biệt với GPU mới, và việc thiết lập không thân thiện với người chưa có kinh nghiệm.

| Nền tảng | Kiểu dịch vụ | Ưu điểm | Điểm cần lưu ý | Hợp với ai (theo tài liệu khóa học) |
|---|---|---|---|---|
| Google Colab | Notebook Jupyter; GPU/TPU miễn phí và trả phí | Gắn với Google Drive, dễ bắt đầu | Phiên và quyền truy cập GPU bị giới hạn; giá thay đổi | Người mới, học sinh, bài học đầu và thực hành nhỏ |
| RunPod | Thuê GPU theo giờ | Nhiều GPU như RTX 4090, không ràng buộc dài hạn, có Docker mẫu | Phải theo dõi giờ thuê và tự chuẩn bị công việc | Người học muốn huấn luyện mô hình lớn hơn |
| Vast.ai | Kết nối người thuê với chủ GPU | Giá rẻ hơn đáng kể theo mô tả trong tài liệu khóa học | Cần kỹ thuật; hiệu suất tùy chủ máy, mạng và phần mềm | Người có khả năng tự cài môi trường |
| Lambda Labs | GPU cao cấp cho học sâu | Cấu hình mạnh, ổn định, môi trường cài sẵn | Giá cao | Người dùng chuyên nghiệp, dự án dài hạn |
| Google Cloud Platform | Đám mây quy mô lớn | Mở rộng linh hoạt, hạ tầng toàn cầu | Chi phí tăng nhanh, cấu trúc giá khó hiểu | Dự án lớn cần mở rộng |
| AWS | Đám mây quy mô lớn | Nhiều loại GPU, phục vụ nhiều khối lượng công việc | Đắt, nhất là GPU mới; khó cho người mới | Người đã có kinh nghiệm với đám mây |

Không có giá cụ thể cho RunPod, Vast.ai, Lambda Labs, GCP hay AWS trong tài liệu khóa học; bảng vì thế so sánh tính chất, không xếp hạng chi phí chính xác. Giá, gói và mức sẵn có thay đổi thường xuyên. Con số khoảng 11 USD/tháng của Colab Pro là mức được ghi trong tài liệu khóa học, cần kiểm tra lại trước khi mua.

### 5.3. Cây chọn nhanh

```mermaid
flowchart TD
A["Bạn đã có GPU đủ dùng?"] --> B["Có: dùng GPU hiện có"]
A --> C["Chưa: cần bắt đầu dễ?"]
C --> D["Có: Google Colab"]
C --> E["Không: cần thuê GPU"]
E --> F["Muốn theo giờ và thiết lập thuận tiện: RunPod"]
E --> G["Ưu tiên giá thấp, có kỹ năng cài đặt: Vast.ai"]
E --> H["Cần ổn định hoặc mở rộng dự án: Lambda Labs, GCP hoặc AWS"]
```

### 5.4. Lựa chọn theo giai đoạn

Người mới thường nên bắt đầu bằng Google Colab miễn phí hoặc Pro: đủ dùng cho mô hình nhỏ và ít yêu cầu thiết lập phức tạp. Khi muốn nâng cao, RunPod có thể phù hợp nếu cần thuê linh hoạt; Lambda Labs nếu ưu tiên cấu hình ổn định; Vast.ai nếu sẵn sàng tự xử lý môi trường để đổi lấy mức giá được mô tả là thấp hơn. Nếu bạn đã có GPU và không cần thêm sức mạnh tính toán, có thể bỏ qua việc tìm nền tảng thuê.

## 6. Giải thích chi tiết

### Chi phí theo giờ dễ bị bỏ quên

Với dịch vụ thuê theo giờ, chi phí phụ thuộc cả đơn giá lẫn thời gian máy thực sự hoạt động. Phép tính minh họa dưới đây dùng mức giá giả định, không đại diện cho giá của nền tảng nào:

- Giả sử GPU có giá đặt ra là 0,5 USD mỗi giờ và chạy 6 giờ: 0,5 × 6 = 3 USD.
- Chạy 6 giờ mỗi ngày trong 10 ngày: 6 × 10 = 60 giờ; 0,5 × 60 = 30 USD.
- Nếu quên tắt máy thêm 12 giờ: 0,5 × 12 = 6 USD phát sinh thêm.

Đây là ví dụ tính toán với đơn giá do người viết đặt ra, không phải giá thật của dịch vụ. Hãy tính cả thời gian chuẩn bị, chạy, lưu dữ liệu và kiểm tra, rồi đặt nhắc nhở tắt máy khi đã xong.

> [!WARNING] Cảnh báo chi phí
> Đóng notebook hoặc trình duyệt không đảm bảo máy thuê đã dừng. Kiểm tra trạng thái phiên thuê và tắt tài nguyên đang chạy để tránh tiếp tục phát sinh phí.

### Môi trường và quyền riêng tư

GPU chỉ là một phần của quy trình. Bạn còn cần thư viện, driver, dữ liệu và nơi lưu kết quả. Docker mẫu hoặc môi trường cài sẵn có thể giảm công sức thiết lập, nhưng người dùng vẫn cần xác nhận cấu hình đáp ứng yêu cầu của mình. Với dịch vụ kết nối tới máy do người khác sở hữu, đừng đưa dữ liệu nhạy cảm lên nếu chưa hiểu cách bảo vệ và lưu trữ dữ liệu trên máy đó.

> [!TIP] Mẹo chọn
> Trước khi thuê, ghi ra yêu cầu bộ nhớ GPU, thời lượng dự kiến và cách sao lưu. Nếu chưa biết cấu hình phù hợp, bắt đầu bằng thử nghiệm nhỏ và theo dõi khả năng chạy trước khi chuyển dữ liệu hoặc công việc lớn.

### Học được mà không có GPU mạnh

Thiếu GPU mạnh không ngăn cản việc học khái niệm, đọc cấu hình, hiểu quy trình và xây dựng trực giác. Có thể làm theo phần giải thích và dùng bài thực hành nhỏ trong môi trường sẵn có. Nếu nội dung diễn ra quá nhanh hoặc chưa rõ, học lại một lượt để nắm quan hệ giữa yêu cầu mô hình, phần cứng và chi phí.

## 7. Ví dụ minh họa

Giả sử ba người học cần chọn nơi chạy thử nghiệm:

1. **Sinh viên chưa có GPU:** bắt đầu bằng Google Colab miễn phí. Lý do là mục tiêu là làm quen với notebook và bài thực hành nhỏ, chưa cần thuê cấu hình riêng. Nếu giới hạn phiên cản trở việc học, cân nhắc lựa chọn trả phí sau khi kiểm tra mức hiện hành.
2. **Kỹ sư thử mô hình 8B trong một cuối tuần:** cân nhắc RunPod để thuê theo giờ và kết thúc khi không còn cần máy. Trước khi bắt đầu, kiểm tra VRAM theo cấu hình mô hình và cách lưu checkpoint ra ngoài máy thuê. Vast.ai cũng có thể phù hợp nếu người này tự cài đặt tốt và chấp nhận hiệu suất phụ thuộc chủ GPU, mạng và phần mềm.
3. **Startup cần huấn luyện dài hạn:** so sánh Lambda Labs với GCP hoặc AWS theo nhu cầu ổn định, khả năng mở rộng và năng lực vận hành. Lambda được mô tả là ổn định nhưng giá cao; GCP linh hoạt nhưng giá phức tạp; AWS có nhiều loại GPU nhưng có thể khó cho người mới. Không thể kết luận chi phí cụ thể nếu chưa có cấu hình và đơn giá hiện hành.

Trong cả ba trường hợp, lựa chọn bắt đầu từ nhu cầu và năng lực quản lý, không phải từ danh tiếng của nền tảng. Phép tính giờ ở mục trước giúp ước lượng chi phí khi đã biết đơn giá thực tế.

## 8. Thực hành

Với ba hồ sơ ở ví dụ minh họa, hãy tự đề xuất nền tảng và ghi lý do. Sau đó lập checklist trước khi bấm thuê GPU:

- [ ] Chọn Google Colab cho sinh viên chưa có GPU; nêu khi nào cần cân nhắc phương án khác.
- [ ] Chọn một nền tảng cho kỹ sư thử mô hình 8B một cuối tuần, kèm lý do về thời lượng và thiết lập.
- [ ] Chọn hướng phù hợp cho startup huấn luyện dài hạn và nêu ít nhất một điểm cần cân nhắc.
- [ ] Kiểm tra VRAM cần cho mô hình và cấu hình dự định.
- [ ] Xác nhận dữ liệu có nhạy cảm không và hiểu nơi dữ liệu sẽ được xử lý.
- [ ] Lưu checkpoint ra nơi bạn kiểm soát, không chỉ trên máy thuê.
- [ ] Ước lượng số giờ chạy và đặt nhắc nhở tắt máy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Sinh viên: Colab miễn phí là điểm bắt đầu hợp lý cho thực hành nhỏ, vì không cần thiết lập phức tạp. Nếu giới hạn phiên ảnh hưởng việc học, có thể kiểm tra gói Pro hiện hành.
- Kỹ sư: RunPod là lựa chọn hợp lý để thuê GPU theo giờ cho thử nghiệm cuối tuần; Vast.ai là phương án nếu có kỹ năng thiết lập và chấp nhận tính biến động.
- Startup: Lambda Labs đáng cân nhắc khi ưu tiên ổn định; GCP hoặc AWS khi cần hạ tầng đám mây quy mô lớn và có người quản lý cấu hình, chi phí. Cần so sánh báo giá thực tế trước khi quyết định.
- Trước khi thuê: xác nhận VRAM, lưu checkpoint ngoài máy thuê, bảo vệ dữ liệu, dự trù giờ chạy và đặt nhắc tắt máy.

</details>

## 9. Những lỗi thường gặp

- **Nhầm GPU mạnh với GPU phù hợp** — đối chiếu bộ nhớ, công việc và thời lượng, không chỉ nhìn tên phần cứng.
- **Nhầm đóng trình duyệt với tắt máy thuê** — kiểm tra và dừng phiên hoặc tài nguyên trên nền tảng.
- **Nhầm giá thấp với tổng chi phí thấp** — tính số giờ, thời gian cài đặt và rủi ro phiên không ổn định.
- **Nhầm môi trường cài sẵn với không cần kiểm tra** — vẫn xác nhận thư viện, dữ liệu, checkpoint và khả năng chạy.

## 10. Giải thích bằng lời của bạn

1. Vì sao Google Colab thường là điểm khởi đầu phù hợp cho người mới?
2. Nêu khác biệt chính giữa RunPod và Vast.ai về cách thuê và yêu cầu kỹ thuật.
3. Vì sao phải tính thời gian máy chạy ngoài thời gian bạn đang nhìn vào màn hình?
4. Hãy giải thích cách chọn nền tảng khi bạn cần ổn định, bảo vệ dữ liệu và kiểm soát ngân sách.

## 11. Câu hỏi ôn tập

### Câu 1

Một người mới cần môi trường dễ bắt đầu để thực hành nhỏ. Lựa chọn nào phù hợp nhất?

A. Google Colab, vì có notebook và lựa chọn GPU/TPU miễn phí hoặc trả phí  
B. AWS, vì luôn tự thiết lập đơn giản cho người chưa dùng đám mây  
C. Vast.ai, vì không cần kiến thức cài môi trường  
D. Lambda Labs, vì đây là lựa chọn miễn phí dành cho học sinh  

**Đáp án:** A. **Giải thích:** Colab phù hợp người mới và bài nhỏ; Vast.ai cần kỹ thuật, Lambda được mô tả là giá cao, còn AWS không thân thiện với người chưa có kinh nghiệm.

### Câu 2

Đặc điểm nào mô tả RunPod phù hợp nhất?

A. Chỉ cung cấp notebook miễn phí có phiên giới hạn  
B. Cho thuê GPU theo giờ, có nhiều loại như RTX 4090 và không ràng buộc dài hạn  
C. Kết nối người thuê với chủ GPU và phụ thuộc hoàn toàn vào mạng của chủ máy  
D. Là đám mây phổ biến nhất nhưng chỉ phục vụ một loại GPU  

**Đáp án:** B. **Giải thích:** RunPod được mô tả là thuê GPU linh hoạt theo giờ, có nhiều lựa chọn và Docker mẫu. A gần với giới hạn của Colab; C mô tả Vast.ai; D không đúng về AWS.

### Câu 3

Đặc điểm nào cần cân nhắc nhất khi dùng Vast.ai?

A. Không có GPU do nền tảng chỉ chạy CPU  
B. Luôn có hiệu suất giống nhau bất kể máy chủ  
C. Giá được mô tả là thấp hơn, nhưng việc cài đặt và hiệu suất đòi hỏi chú ý  
D. Chỉ phù hợp với notebook gắn Google Drive  

**Đáp án:** C. **Giải thích:** Vast.ai kết nối người thuê với chủ GPU; cần kỹ năng cài môi trường và hiệu suất tùy chủ máy, mạng, phần mềm. A, B, D đều không mô tả nền tảng này.

### Câu 4

Đúng hay sai: Đóng trình duyệt sau khi khởi chạy máy thuê theo giờ đảm bảo máy đã dừng và không thể phát sinh thêm chi phí.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Máy có thể tiếp tục chạy dù trình duyệt đã đóng; cần kiểm tra trạng thái và tắt tài nguyên.

### Câu 5

Giả sử mức thuê giả định là 0,5 USD mỗi giờ. Chạy 6 giờ mỗi ngày trong 10 ngày sẽ tốn bao nhiêu theo phép tính này?

A. 3 USD  
B. 6 USD  
C. 12 USD  
D. 30 USD  

**Đáp án:** D. **Giải thích:** Tổng thời gian là 6 × 10 = 60 giờ; 60 × 0,5 = 30 USD. Đây là đơn giá giả định để minh họa, không phải giá thật của nền tảng.

### Câu 6

Bạn đang chọn giữa Lambda Labs, GCP và AWS cho dự án dài hạn. (Chọn nhiều) Đâu là các nhận định phù hợp?

A. Lambda Labs được mô tả có cấu hình mạnh và ổn định, nhưng giá cao  
B. GCP mở rộng linh hoạt, nhưng chi phí có thể tăng nhanh và giá khó hiểu với người mới  
C. AWS chỉ có một loại GPU và không thể phục vụ nhiều khối lượng công việc  
D. AWS có nhiều loại GPU, nhưng có thể đắt, nhất là GPU mới, và khó với người mới  

**Đáp án:** A, B, D. **Giải thích:** A, B, D khớp các đặc điểm đã nêu. C sai vì AWS có nhiều loại GPU cho các khối lượng công việc khác nhau.

### Câu 7

Nêu ba việc cần làm trước khi thuê GPU để thử mô hình trong một cuối tuần.

**Đáp án:** Kiểm tra VRAM cần cho mô hình, lưu checkpoint ra nơi mình kiểm soát và đặt nhắc nhở tắt máy. Cũng cần dự trù giờ chạy và cân nhắc dữ liệu nhạy cảm.

## 12. Tóm tắt kiến thức

- Chọn nền tảng theo mục tiêu, bộ nhớ cần thiết, thời lượng, kỹ năng thiết lập và ngân sách.
- Colab hợp người mới và thực hành nhỏ; RunPod linh hoạt theo giờ; Vast.ai cần kỹ thuật; Lambda Labs thiên về GPU cao cấp và ổn định.
- GCP và AWS phục vụ nhu cầu đám mây lớn, nhưng cấu trúc chi phí và vận hành có thể khó với người mới.
- Giá và gói thay đổi; mức khoảng 11 USD/tháng của Colab Pro là con số trong tài liệu khóa học, cần kiểm tra lại.
- Với máy thuê theo giờ, lưu checkpoint ra ngoài, bảo vệ dữ liệu và tắt máy đúng lúc.
- Không có GPU mạnh vẫn có thể học; học lại nếu cần để hiểu vững hơn.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
2. Jupyter Notebook; GPU; TPU; Docker; checkpoint; Google Colab; RunPod; Vast.ai; Lambda Labs; Google Cloud Platform; AWS.

## 14. Bài học tiếp theo

Tiếp theo là [Lần huấn luyện LLM đầu tiên với Axolotl](./05-huan-luyen-llm-dau-tien-voi-axolotl.md), nơi bạn sẽ đưa các lựa chọn về phần cứng và môi trường vào một quy trình huấn luyện cụ thể.
