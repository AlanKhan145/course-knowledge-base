---
id: "ursa--05"
title: "Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan"
description: "Giải thích vì sao URSA hướng tới hỗ trợ nghiên cứu khoa học và phân biệt các hướng tác tử liên quan."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "scientific-discovery", "research-workflow"]
objectives:
  - "Giải thích động lực dùng tác tử LLM để hỗ trợ các vòng nghiên cứu dựa trên mô phỏng."
  - "Mô tả các đóng góp chính của URSA và vai trò của quy trình có phản hồi."
  - "So sánh URSA với một số hướng tác tử nghiên cứu liên quan."
  - "Vận dụng các khác biệt đó để chọn cấu trúc workflow phù hợp với một nhiệm vụ khoa học."
prerequisites:
  - "Ôn tập: Nền tảng hệ đa tác tử"
assessment: true
---

# Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan

> [!SUMMARY] Tóm tắt nhanh
> Nghiên cứu tính toán có thể bị chậm bởi những mô phỏng tốn kém nhưng không giúp thu hẹp câu hỏi khoa học. Bài này đặt URSA vào bối cảnh đó và phân biệt nó với các hướng tác tử nghiên cứu khác.

## 1. Tổng quan

AI đang chuyển từ một lời hứa xa thành khả năng hỗ trợ nghiên cứu trong tương lai gần. Các mô hình ngôn ngữ lớn ngày càng có khả năng suy luận, lập kế hoạch và sử dụng công cụ, nên có thể giúp nhà khoa học xử lý những việc lặp lại hoặc điều phối nhiều bước. Tuy nhiên, nghiên cứu khoa học tính toán khác việc tìm kiếm web hay sửa lỗi phần mềm: một quyết định sai có thể tiêu tốn tài nguyên mô phỏng lớn và dẫn tới kết luận khoa học yếu. URSA là một workflow tác tử mô-đun được phát triển tại Los Alamos National Laboratory cho cộng đồng khoa học; bài này giới thiệu động lực và các dòng nghiên cứu liên quan trước khi bài tiếp theo đi vào kiến trúc cụ thể.

## 2. Mục tiêu học tập

- [ ] Giải thích động lực dùng tác tử LLM để hỗ trợ các vòng nghiên cứu dựa trên mô phỏng.
- [ ] Mô tả các đóng góp chính của URSA và vai trò của quy trình có phản hồi.
- [ ] So sánh URSA với một số hướng tác tử nghiên cứu liên quan.
- [ ] Vận dụng các khác biệt đó để chọn cấu trúc workflow phù hợp với một nhiệm vụ khoa học.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Nền tảng hệ đa tác tử](../01-nen-tang-he-da-tac-tu/04-on-tap-nen-tang-he-da-tac-tu.md). Cần nhớ rằng tác tử là thành phần dùng mô hình cùng trạng thái, mục tiêu và công cụ để quyết định hành động; nhiều tác tử có thể chia vai trò và trao đổi kết quả. Công cụ thực thi tính toán cho ra dữ liệu, nhưng không tự đảm bảo rằng câu hỏi khoa học hay cách diễn giải là đúng.

## 4. Thử đoán trước

1. Vì sao một mô phỏng chính xác vẫn có thể làm chậm tiến độ khoa học?
2. Khi nào quy trình nghiên cứu cần quay lại sửa giả thuyết thay vì đi thẳng tới báo cáo?
3. Một hệ thống tác tử có thể hỗ trợ nhà khoa học mà không thay thế chuyên môn miền như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Nút thắt trong nghiên cứu dựa trên mô phỏng

Trong các lĩnh vực như **inertial confinement fusion (ICF, nhiệt hạch giam giữ quán tính)** và mô hình hóa vật liệu, nhà nghiên cứu dùng mô phỏng vật lý để khảo sát không gian giả thuyết và định hướng thí nghiệm. Mô phỏng độ trung thực cao có thể chạy hàng giờ hoặc hàng ngày trên những siêu máy tính lớn nhất. Theo tài liệu khóa học, các mô phỏng không hiệu quả, không giúp tăng hiểu biết, góp phần khiến khám phá bị trì hoãn hàng tháng hoặc lâu hơn.

Nút thắt không chỉ là tốc độ máy. Nếu nhóm nghiên cứu chọn chạy những cấu hình ít khả năng phân biệt giữa các giả thuyết, tài nguyên bị dùng mà tri thức không tăng tương ứng. Vì vậy, AI có thể tạo giá trị bằng cách giúp nhận diện mô phỏng nào đáng chạy, chứ không chỉ bằng cách làm máy chạy nhanh hơn.

### 5.2. Vì sao tác tử LLM được quan tâm

**Foundation model quy mô lớn** và khả năng dùng công cụ theo hướng tự chủ mở ra cách để hệ thống xử lý lượng dữ liệu lớn, lập luận, viết mã và đề xuất bước tiếp theo. Kiến trúc **planner-executor (lập kế hoạch–thực thi)** tách việc xác định kế hoạch khỏi việc chạy hành động. Khi có kết quả mới, hệ thống có thể cập nhật giả thuyết hoặc kế hoạch.

Các trình diễn tác tử trước đó thường nhắm tới việc ở quy mô Internet như gỡ lỗi phần mềm hoặc tìm kiếm web. Câu hỏi còn mở là làm sao kết hợp năng lực lập luận và lập trình với tính toán khoa học hiệu năng cao trong ứng dụng có tác động lớn và hệ quả nghiêm trọng. Môi trường khoa học đòi hỏi công cụ đáng tin, quy trình kiểm tra và chuyên gia miền tham gia, bởi kết quả mô phỏng có thể ảnh hưởng quyết định nghiên cứu tiếp theo.

### 5.3. URSA và các đóng góp

**URSA (The Universal Research and Scientific Agent)** là một workflow tác tử mô-đun, có thể ghép nối, dùng công cụ để hình thành giả thuyết, lập kế hoạch và thực hiện nhiệm vụ nghiên cứu nhằm bổ trợ chuyên môn của nhà khoa học. Các tác tử chuyên trách lập kế hoạch, hình thành giả thuyết, nghiên cứu và thực thi tính toán. Một số tác tử có thể dùng mô phỏng khoa học nâng cao, chẳng hạn mô hình radiation-hydrodynamics đáng tin cậy cho mô phỏng ICF.

Công trình nêu bốn đóng góp. Thứ nhất, URSA kết hợp lập kế hoạch bằng LLM quy mô lớn, nghiên cứu tự động và tối ưu thiết kế do LLM điều khiển. Thứ hai, hệ thống hướng tới các bài toán có độ phức tạp khác nhau bằng những tác tử có thể ghép lại. Thứ ba, công trình trình bày một chuỗi thực nghiệm trên các vấn đề ngày càng phức tạp. Thứ tư, với tối ưu thiết kế dựa trên mô phỏng thủy động lực học bức xạ, nhóm tác giả báo cáo URSA vượt các phương pháp chuẩn như tối ưu Bayes. Đây là kết quả được báo cáo cho nhiệm vụ cụ thể ấy, không phải bảo đảm URSA luôn thắng trên mọi bài toán.

### 5.4. Quy trình tuyến tính và quy trình có phản hồi

Một workflow tuyến tính quy định sẵn thứ tự, chẳng hạn tạo ý tưởng rồi thực nghiệm rồi viết báo cáo. Cách này dễ theo dõi nhưng khó xử lý khi kết quả cho thấy ý tưởng cần sửa. URSA kế thừa hướng tiếp cận end-to-end của Sakana AI Scientist nhưng hỗ trợ quy trình ít cứng nhắc hơn, có vòng lặp để phản hồi có thể dẫn tới phê duyệt, sửa đổi hoặc thử hướng khác.

```mermaid
flowchart LR
A["Câu hỏi nghiên cứu"] --> B["Giả thuyết và kế hoạch"]
B --> C["Nghiên cứu hoặc mô phỏng"]
C --> D["Phân tích kết quả"]
D --> E["Phản hồi và quyết định"]
E --> B
E --> F["Tổng hợp kết quả"]
```

Vòng lặp không có nghĩa là chạy lại vô hạn. Nó cần tiêu chí dừng, ngân sách tính toán và điểm kiểm tra để chuyên gia xem xét. Bài sau sẽ phân tích các vai trò tác tử cụ thể của URSA.

### 5.5. Bản đồ các hướng liên quan

| Hướng | Trọng tâm được mô tả | Khác biệt đáng chú ý |
|---|---|---|
| Khảo sát tác tử khoa học [7] | Chia quy trình khám phá thành nảy sinh ý tưởng; thiết kế và thực hiện thí nghiệm; phân tích và diễn giải dữ liệu; viết và phổ biến bài báo | Xem cả cách triển khai và tập dữ liệu ứng dụng |
| Khảo sát [16] | Planner, memory và bộ công cụ thực thi | Phân rã các thành phần và tổng quan tài liệu, kể cả miền khoa học |
| Tổng quan [24] | Các cách tiếp cận hàng đầu trong AI tác tử khoa học | Đặt các phương pháp cạnh nhau trong bối cảnh ứng dụng |
| Sakana AI Scientist [9, 23] | Tự động hóa nghiên cứu machine learning end-to-end | Sinh ý tưởng, rà soát độ mới, chấm điểm, triển khai, thí nghiệm, viết và rà soát |
| Aviary [13] | Huấn luyện hệ tác tử hoàn chỉnh bằng reinforcement learning để tinh chỉnh LLM | Đưa ra language decision process và hai cách huấn luyện; nghiên cứu công cụ và ra quyết định |
| Google Co-Scientist [5] | Tác tử giả thuyết và lập kế hoạch tinh vi | Nhấn mạnh hình thành giả thuyết và kế hoạch |
| SciAgents [2] | Đồ thị tri thức | Dùng tri thức từ các miền khoa học khác nhau để xây dựng giả thuyết |
| Agent Laboratory [18] | Khung nghiên cứu hoàn chỉnh | Xem xét workflow nghiên cứu đầu cuối |
| OpenAI Deep Research [14] | Nghiên cứu phức tạp và báo cáo chi tiết | Tập trung thu thập, tổng hợp thông tin và trình bày báo cáo |

Sakana AI Scientist là hướng gần với URSA. Hệ thống này dùng mô hình nền không tinh chỉnh thêm; phiên bản 2 mở rộng bằng tree-search cho thực nghiệm và mô hình vision-language để cải thiện hình trong bài viết. URSA lấy cảm hứng từ hướng end-to-end nhưng nhấn mạnh workflow linh hoạt, có vòng lặp phản hồi.

Aviary đi theo hướng huấn luyện: công trình cho biết các LLM nhỏ có thể được huấn luyện để đạt hiệu năng ngang các mô hình frontier lớn hơn. Đây là nhận định trong bối cảnh thiết lập nghiên cứu của Aviary, không nên suy rộng thành quy luật chung. Các khảo sát giúp phân loại thành phần và miền ứng dụng; chúng không phải một kiến trúc tác tử đơn lẻ.

## 6. Giải thích chi tiết

### Vì sao ưu tiên chọn mô phỏng

Giả sử một nhóm có nhiều cấu hình vật liệu cần khảo sát nhưng mỗi lần chạy mô phỏng đều tốn nguồn lực. Giá trị của một phép chạy nằm ở thông tin nó có thể cung cấp: liệu kết quả giúp loại bỏ giả thuyết, phân biệt hai phương án, hay quyết định bước thí nghiệm kế tiếp? Tác tử có thể hỗ trợ lập danh sách, tìm tài liệu, viết lệnh và tổng hợp đầu ra. Nhà nghiên cứu vẫn cần xác nhận giả định vật lý, chất lượng dữ liệu và ý nghĩa kết quả.

> [!TIP] Mẹo
> Trước khi đề xuất chạy mô phỏng, hãy hỏi: kết quả nào có thể khiến nhóm đổi quyết định? Nếu không có câu trả lời rõ, mô phỏng có thể chưa đáng ưu tiên.

### Ghép tác tử và vòng phản hồi

Tính mô-đun cho phép thay một thành phần mà không viết lại toàn bộ workflow. Một tác tử nghiên cứu web có thể cập nhật bằng chứng; tác tử giả thuyết dùng bằng chứng đó để chỉnh câu hỏi; tác tử thực thi kiểm tra cấu hình rồi chạy công cụ. Nhưng ghép nhiều thành phần cũng tạo lỗi ở ranh giới: đầu ra mơ hồ, đơn vị không rõ, hoặc giả định bị mất khi chuyển giao. Vì vậy cần chuẩn hóa đầu ra và kiểm tra giữa bước.

> [!WARNING] Cảnh báo
> Kết quả do LLM tạo ra không tự trở thành bằng chứng khoa học. Cần kiểm tra trích dẫn, lệnh, thiết lập mô phỏng và cách diễn giải bằng nguồn dữ liệu cùng chuyên môn phù hợp.

### Tác động và giới hạn

Mục tiêu dài hạn là hệ thống AI chủ động tham gia làm khoa học, đồng thời làm rõ những khoảng trống trong việc dùng tác tử tự chủ cho ứng dụng khoa học quan trọng. Năng lực lập luận hay viết mã không đủ để bảo đảm an toàn. Một workflow đáng tin cần truy vết quyết định, đánh giá riêng từng thành phần, quản lý ngân sách và có người duyệt ở các bước hệ quả cao. Các nội dung này sẽ được đào sâu ở những bài sau về đánh giá, giới hạn và quản trị.

## 7. Ví dụ minh họa

Giả sử nhóm nghiên cứu Linh khảo sát hai thiết kế cấu trúc vật liệu bằng mô phỏng tốn kém. Họ muốn biết thiết kế nào nên được ưu tiên cho vòng thí nghiệm tiếp theo.

1. **Xác định quyết định cần hỗ trợ.** Nhóm nêu rõ cần chọn thiết kế để thử trước, không yêu cầu tác tử tự tuyên bố vật liệu nào tốt nhất trong mọi điều kiện. Điều này giúp gắn mô phỏng với một quyết định cụ thể.
2. **Tìm bằng chứng và giả định.** Tác tử nghiên cứu tổng hợp tài liệu và ghi rõ điều kiện biên liên quan. Chuyên gia xác nhận điều kiện có phù hợp với mục tiêu nhóm hay không.
3. **Lập kế hoạch có thể kiểm tra.** Tác tử lập kế hoạch nêu cấu hình cần chạy, đầu ra cần lưu và tiêu chí so sánh. Tác tử thực thi kiểm tra lệnh trước khi gọi mô hình mô phỏng.
4. **Đọc kết quả rồi phản hồi.** Nếu đầu ra thiếu hoặc mâu thuẫn với giả định, workflow quay lại sửa kế hoạch thay vì viết kết luận vội. Nếu kết quả đủ để phân biệt thiết kế theo tiêu chí đã thống nhất, nhóm xem xét bước tiếp theo.
5. **Duyệt quyết định.** Nhà nghiên cứu kiểm tra dữ liệu và diễn giải trước khi dùng kết quả để chọn thí nghiệm. Tác tử giúp giảm thao tác điều phối; trách nhiệm khoa học vẫn thuộc nhóm nghiên cứu.

## 8. Thực hành

**Đề bài:** Giả sử một nhóm muốn dùng tác tử để đề xuất mô phỏng cho một câu hỏi về vật liệu. Viết workflow gồm bốn vai trò tác tử, một vòng phản hồi, một điều kiện dừng và một điểm cần chuyên gia duyệt. Nêu lý do cho từng lựa chọn.

- [ ] Tôi đã nêu rõ quyết định khoa học mà workflow cần hỗ trợ.
- [ ] Tôi đã phân biệt vai trò nghiên cứu, lập kế hoạch và thực thi.
- [ ] Tôi đã mô tả điều gì khiến workflow quay lại sửa giả thuyết hoặc kế hoạch.
- [ ] Tôi đã đặt điều kiện dừng và một điểm duyệt của con người.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án là dùng tác tử nghiên cứu để thu thập tài liệu, tác tử giả thuyết để đề xuất các khả năng cần phân biệt, tác tử lập kế hoạch để chọn mô phỏng và đầu ra cần lưu, rồi tác tử thực thi để kiểm tra lệnh và chạy công cụ. Nếu kết quả không phân biệt được các khả năng hoặc vi phạm giả định, workflow quay lại bước giả thuyết và lập kế hoạch. Dừng khi hết ngân sách đã định hoặc khi kết quả đủ trả lời quyết định mục tiêu. Chuyên gia duyệt giả định vật lý trước khi chạy và diễn giải trước khi dùng kết quả cho thí nghiệm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mô phỏng chính xác với quyết định tốt** — mô phỏng độ trung thực cao vẫn có thể không đem lại thông tin hữu ích nếu câu hỏi hoặc cấu hình được chọn kém.
- **Nhầm workflow có vòng lặp với tự chủ không giới hạn** — vòng lặp cần tiêu chí dừng, ngân sách và điểm kiểm tra.
- **Nhầm kết quả một nhiệm vụ với bảo đảm tổng quát** — kết quả URSA vượt tối ưu Bayes được báo cáo cho một tác vụ tối ưu thiết kế cụ thể.
- **Nhầm khảo sát thành hệ thống triển khai** — khảo sát phân loại và tổng hợp nghiên cứu; nó không tự thực hiện workflow khoa học.

## 10. Giải thích bằng lời của bạn

1. Vì sao mô phỏng không hiệu quả có thể là nút thắt dù máy tính rất mạnh?
2. URSA kết hợp những nhóm năng lực và tác tử nào?
3. Vòng phản hồi giúp ích gì khi kết quả mới làm thay đổi giả thuyết?
4. Bạn sẽ đặt điểm duyệt của chuyên gia ở đâu trong một workflow nghiên cứu và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao mô phỏng độ trung thực cao vẫn có thể làm chậm tiến độ nghiên cứu?

A. Vì kết quả mô phỏng không bao giờ dùng được cho thí nghiệm  
B. Vì cấu hình ít hữu ích vẫn tiêu tốn tài nguyên mà không giúp tăng hiểu biết  
C. Vì siêu máy tính chỉ chạy được một mô phỏng trong toàn bộ dự án  
D. Vì nhà nghiên cứu không thể dùng dữ liệu từ mô hình vật lý  

**Đáp án:** B. **Giải thích:** Mô phỏng tốn kém nhưng không giúp phân biệt giả thuyết là nguồn lực kém hiệu quả; các lựa chọn khác khẳng định quá mức.

### Câu 2

Đóng góp nào mô tả đúng trọng tâm kiến trúc URSA?

A. Thay mọi mô hình mô phỏng bằng một LLM duy nhất  
B. Chỉ tối ưu tốc độ thực thi trên siêu máy tính  
C. Kết hợp lập kế hoạch LLM, nghiên cứu tự động và tối ưu thiết kế do LLM điều khiển  
D. Loại bỏ chuyên gia khỏi các quyết định khoa học  

**Đáp án:** C. **Giải thích:** URSA kết hợp các năng lực và công cụ trong workflow; nó được định hướng bổ trợ chuyên môn chứ không loại bỏ chuyên gia.

### Câu 3

Điểm khác biệt nào phù hợp nhất giữa workflow tuyến tính và workflow có phản hồi?

A. Workflow có phản hồi có thể quay lại sửa giả thuyết khi kết quả mới yêu cầu  
B. Workflow tuyến tính luôn cần nhiều tác tử hơn  
C. Workflow có phản hồi không cần tiêu chí dừng  
D. Workflow tuyến tính không thể dùng công cụ tính toán  

**Đáp án:** A. **Giải thích:** Phản hồi cho phép cập nhật kế hoạch hoặc giả thuyết; cả hai loại vẫn có thể dùng công cụ, và vòng lặp cần điều kiện dừng.

### Câu 4

Theo mô tả về Sakana AI Scientist, những đặc điểm nào đúng? (chọn nhiều)

A. Sinh ý tưởng, rà soát độ mới và chấm điểm ý tưởng  
B. Chỉ lập đồ thị tri thức giữa các miền khoa học  
C. Ý tưởng được chọn có thể được triển khai cùng thí nghiệm số  
D. Phiên bản 2 dùng tree-search cho thực nghiệm và vision-language model để cải thiện hình  

**Đáp án:** A, C, D. **Giải thích:** Đây là các bước và mở rộng được mô tả cho Sakana AI Scientist; đồ thị tri thức là trọng tâm của SciAgents.

### Câu 5

Đúng hay sai: Khảo sát về tác tử khoa học có thể phân loại các thành phần hoặc giai đoạn nghiên cứu, nhưng bản thân khảo sát không phải một tác tử đang chạy mô phỏng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khảo sát tổng hợp và phân loại tài liệu; nó không phải hệ thống thực thi workflow.

### Câu 6

Hướng nào dùng đồ thị tri thức để xây dựng giả thuyết từ các miền khoa học khác nhau?

A. Aviary  
B. Agent Laboratory  
C. Google Co-Scientist  
D. SciAgents  

**Đáp án:** D. **Giải thích:** SciAgents được mô tả với đồ thị tri thức và giả thuyết liên miền; các hướng còn lại tập trung vào huấn luyện tác tử, khung nghiên cứu hoàn chỉnh hoặc giả thuyết và kế hoạch.

### Câu 7

Giả sử kết quả mô phỏng mâu thuẫn với giả định ban đầu, vì sao workflow nghiên cứu nên có bước phản hồi?

**Đáp án:** Bước phản hồi cho phép nhóm xem lại giả định, giả thuyết hoặc kế hoạch trước khi tiếp tục. Nhờ vậy, hệ thống không biến kết quả bất ngờ thành kết luận vội vàng.

## 12. Tóm tắt kiến thức

- Mô phỏng khoa học tốn kém; chọn sai câu hỏi hoặc cấu hình có thể làm lãng phí thời gian và tài nguyên.
- Tác tử LLM có thể hỗ trợ lập kế hoạch, nghiên cứu, giả thuyết và thực thi công cụ, nhưng cần kiểm tra trong ứng dụng hệ quả cao.
- URSA là workflow mô-đun, ghép nối được, hướng tới quy trình nghiên cứu có vòng phản hồi và hỗ trợ chuyên gia.
- URSA báo cáo kết quả tốt hơn tối ưu Bayes trên một nhiệm vụ tối ưu thiết kế mô phỏng thủy động lực học bức xạ.
- Sakana AI Scientist, Aviary, Co-Scientist, SciAgents, Agent Laboratory và Deep Research đại diện cho các trọng tâm khác nhau trong hệ tác tử nghiên cứu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- URSA: The Universal Research and Scientific Agent.
- AI Scientist và Sakana AI Scientist.
- Planner, memory và tool use trong hệ tác tử.
- Tối ưu Bayes và tối ưu thiết kế dựa trên mô phỏng.

## 14. Bài học tiếp theo

Đọc [Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra](./02-kien-truc-ursa-va-tac-tu-lap-ke-hoach-co-phan-bien.md) để thấy các động lực và vòng phản hồi được hiện thực hóa thành vai trò tác tử cùng đầu ra có cấu trúc như thế nào.
