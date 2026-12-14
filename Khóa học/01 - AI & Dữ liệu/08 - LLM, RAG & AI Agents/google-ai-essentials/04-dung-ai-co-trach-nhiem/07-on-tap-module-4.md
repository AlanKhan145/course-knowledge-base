---
id: "gai-ess--25"
title: "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
description: "Giúp người học giải thích các rủi ro của AI và vận dụng cách kiểm tra đầu ra, dữ liệu, quyền riêng tư trước khi sử dụng hoặc chia sẻ kết quả."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "ai-co-trach-nhiem", "quyen-rieng-tu"]
objectives:
  - "Giải thích các nguyên tắc và giới hạn của AI có trách nhiệm."
  - "Phân biệt thiên kiến, năm loại tác hại, sai lệch và giới hạn kiến thức."
  - "Liệt kê cách bảo vệ dữ liệu, quyền riêng tư và kiểm chứng đầu ra AI."
  - "Vận dụng tư duy phản biện để đánh giá một tình huống sử dụng AI."
prerequisites:
  - "AI vì lợi ích xã hội: danh sách kiểm tra khi dùng AI"
assessment: true
---

# Ôn tập Module 4: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> AI có thể hỗ trợ công việc nhưng cũng có thể sai, thiên vị hoặc làm lộ dữ liệu. Bài ôn này giúp bạn nhận diện rủi ro và giữ vai trò chủ động khi đánh giá, sử dụng, chia sẻ kết quả AI.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 4 đi từ nguyên tắc dùng AI vì lợi ích con người đến những rủi ro cụ thể: thiên kiến trong dữ liệu và hệ thống, các loại tác hại, quyền riêng tư và bảo mật, sai lệch theo thời gian, giới hạn kiến thức của mô hình. Phần cuối chuyển kiến thức thành hành động: kiểm tra đầu ra, cân nhắc tác động, bảo vệ thông tin và minh bạch khi AI tham gia vào công việc.

AI có thể giúp lên ý tưởng, phác thảo thông cáo, chỉnh sửa nội dung hay nhận diện mẫu trong dữ liệu. Nhưng tính hữu ích không tự động bảo đảm tính công bằng hoặc chính xác. Người dùng cần đánh giá dữ liệu và kết quả, cân nhắc ai có thể bị ảnh hưởng, và giữ con người tham gia vào quyết định quan trọng. Bài này hệ thống hóa thuật ngữ, chỉ ra các cặp dễ nhầm và cho bạn cơ hội tự kiểm tra.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vì sao AI có thể phản ánh thiên kiến và giá trị của con người.
- [ ] Phân loại tình huống theo năm loại tác hại và phân biệt chúng với thiên kiến.
- [ ] Nêu cách bảo vệ dữ liệu cá nhân, thông tin nhạy cảm và bí mật công việc.
- [ ] Chọn cách kiểm chứng, giám sát và công khai việc dùng AI phù hợp với tình huống.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn có thể xem lại [Nguyên tắc AI có trách nhiệm: AI làm được gì và không làm được gì](./01-nguyen-tac-ai-co-trach-nhiem-va-gioi-han-cua-ai.md), [Thiên kiến trong AI: thiên kiến hệ thống, thiên kiến dữ liệu và giá trị của người tạo ra AI](./02-thien-kien-du-lieu-he-thong-va-gia-tri-nguoi-tao.md), [Năm loại tác hại của AI](./03-nam-loai-tac-hai-cua-ai.md), [Quyền riêng tư và bảo mật khi dùng AI](./04-quyen-rieng-tu-va-bao-mat.md), và [Sai lệch (drift), giới hạn kiến thức và cách giảm thiểu rủi ro](./05-sai-lech-gioi-han-kien-thuc-va-cach-giam-thieu.md). Bài ngay trước là [AI vì lợi ích xã hội: danh sách kiểm tra khi dùng AI](./06-ai-vi-loi-ich-xa-hoi-danh-sach-kiem-tra.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["AI có trách nhiệm"] --> B["Thiên kiến và giá trị con người"]
 A --> C["Năm loại tác hại"]
 A --> D["Quyền riêng tư và bảo mật"]
 A --> E["Sai lệch và giới hạn kiến thức"]
 B --> F["Kiểm tra dữ liệu và đầu ra"]
 C --> F
 D --> G["Minh bạch và cân nhắc tác động"]
 E --> F
 F --> H["Con người quyết định"]
 G --> H
```

AI có trách nhiệm là mục tiêu chung: tạo lợi ích và tránh gây hại. Thiên kiến có thể bắt nguồn từ dữ liệu hoặc từ những khuôn mẫu xã hội rộng hơn; cách thiết kế cũng thể hiện ưu tiên của người tạo ra hệ thống. Tác hại mô tả hậu quả mà con người hoặc xã hội phải chịu, còn quyền riêng tư và bảo mật tập trung vào dữ liệu và khả năng truy cập thông tin. Sai lệch và giới hạn kiến thức nhắc ta rằng kết quả cần được kiểm tra theo thời gian và đối chiếu với nguồn đáng tin cậy.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **responsible AI** (AI có trách nhiệm) | Phát triển và sử dụng AI nhằm tạo lợi ích cho con người, xã hội; chú trọng minh bạch, công bằng, quyền riêng tư và tránh tác hại. | Con người kiểm tra đề xuất AI trước khi áp dụng. |
| **systemic bias** (thiên kiến hệ thống) | Thiên lệch bắt nguồn từ các khuôn mẫu hoặc bất bình đẳng trong hệ thống xã hội, có thể tác động đến kết quả AI. | Dữ liệu về thực thi pháp luật mang thiên kiến xã hội làm lệch dự đoán tái phạm. |
| **data bias** (thiên kiến dữ liệu) | Dữ liệu đầu vào hoặc dữ liệu huấn luyện thiếu đại diện, sai lệch hay mất cân bằng, khiến kết quả không công bằng hoặc thiếu chính xác. | Yêu cầu tạo ảnh CEO nhưng kết quả chỉ thể hiện một nhóm người. |
| **allocative harm** (tác hại phân bổ) | AI làm một người hoặc nhóm mất cơ hội, tài nguyên hay thông tin quan trọng. | Công cụ sàng lọc từ chối nhầm người thuê nhà. |
| **quality-of-service harm** (tác hại về chất lượng dịch vụ) | AI hoạt động kém hơn đối với một số nhóm người. | Nhận dạng giọng nói không hiểu tiếng nói của người khuyết tật. |
| **representational harm** (tác hại về đại diện) | AI củng cố cách thể hiện hoặc khuôn mẫu gây bất lợi cho một nhóm xã hội. | Bản dịch gán nghề y tá cho nữ và bác sĩ cho nam. |
| **social system harm** (tác hại hệ thống xã hội) | AI góp phần gây ảnh hưởng rộng đến xã hội, chẳng hạn làm tăng bất bình đẳng hoặc lan truyền thông tin sai lệch. | Deepfake giả mạo một ứng viên làm ảnh hưởng cuộc bầu chọn. |
| **interpersonal harm** (tác hại giữa cá nhân) | AI bị dùng để xâm phạm, thao túng hoặc gây hại trong quan hệ giữa người với người. | Dùng AI truy cập trái phép thiết bị nhà thông minh để quấy rối người khác. |
| **deepfake** (nội dung giả mạo bằng AI) | Hình ảnh, âm thanh hoặc video được tạo hay chỉnh sửa bằng AI để khiến người xem tưởng là thật. | Video giả mạo một người phát biểu điều họ chưa từng nói. |
| **privacy** (quyền riêng tư) | Quyền kiểm soát thông tin cá nhân, gồm cách thông tin được thu thập, lưu trữ và sử dụng. | Người dùng xem xét thông tin nào được phép đưa vào công cụ. |
| **security** (bảo mật) | Biện pháp bảo vệ thông tin khỏi truy cập trái phép. | Tổ chức giới hạn quyền truy cập vào hồ sơ khách hàng. |
| **drift** (sai lệch theo thời gian) | Độ chính xác hoặc hiệu quả của AI giảm khi dữ liệu và bối cảnh thực tế thay đổi mà hệ thống không được cập nhật. | Dự báo nhu cầu dựa trên hành vi cũ không còn phù hợp sau biến động lớn. |
| **knowledge cutoff** (giới hạn kiến thức) | Mốc dữ liệu huấn luyện khiến mô hình có thể không biết các sự kiện xảy ra sau đó. | AI không cập nhật một quy định mới nếu không được cung cấp thông tin mới. |
| **SHARE** (quy tắc kiểm tra nội dung) | S: dùng nguồn tin cậy; H: đọc toàn bộ; A: phân tích dữ liệu để xác minh; R: cảnh giác hình ảnh/video chỉnh sửa; E: lưu ý lỗi chính tả. | Trước khi chia sẻ tin, đọc toàn bài và xác minh nội dung. |
| **critical thinking** (tư duy phản biện) | Đặt câu hỏi, đánh giá bằng chứng và cân nhắc hệ quả thay vì chấp nhận đầu ra AI một cách tự động. | So sánh câu trả lời AI với tài liệu gốc và nguồn đáng tin cậy. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về loại tác hại:** Giả sử một công cụ AI đánh giá hồ sơ thuê nhà bị lỗi dữ liệu và từ chối một người đủ điều kiện, khiến họ mất cơ hội thuê nhà. Trước tiên, xác định hậu quả: người đó bị mất một cơ hội quan trọng. Đây là tác hại phân bổ. Không phải tác hại chất lượng dịch vụ, vì vấn đề không chỉ là hệ thống hoạt động kém cho một nhóm; cũng không phải tác hại về đại diện, vì tình huống không mô tả khuôn mẫu trong cách thể hiện nhóm.

**Mẫu câu về drift:** Giả sử một nhóm nhận thấy công cụ dự báo nhu cầu ngày càng kém chính xác vì hành vi khách hàng đã thay đổi. Dấu hiệu quyết định là hiệu suất giảm theo thời gian khi dữ liệu thực tế đổi khác. Đó là drift. Giới hạn kiến thức chỉ nói mô hình có thể không biết sự kiện sau thời điểm huấn luyện; nó không mô tả trực tiếp mức giảm hiệu suất do phân phối dữ liệu thay đổi. Cách xử lý là theo dõi hiệu suất và cập nhật dữ liệu phù hợp.

**Mẫu câu về SHARE:** Với một video gây tranh cãi do AI tạo, bắt đầu bằng việc xác minh với nguồn tin cậy và xem toàn bộ thông tin liên quan. Tiếp đó phân tích dữ liệu, kiểm tra dấu hiệu chỉnh sửa hình ảnh hoặc video, và để ý lỗi bất thường. Chỉ nhìn tiêu đề hoặc yêu cầu chính AI xác nhận chính nó không đủ để xác minh.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Thiên kiến dữ liệu** nói về dữ liệu lệch hoặc thiếu đại diện; **thiên kiến hệ thống** nói về xu hướng bất bình đẳng rộng hơn trong xã hội. Hai dạng có thể cùng xuất hiện và củng cố lẫn nhau.
- **Thiên kiến** là một dạng vấn đề có thể góp phần gây ra tác hại; **tác hại** là hậu quả cụ thể. Chẳng hạn, sàng lọc thiên lệch có thể dẫn đến tác hại phân bổ nếu ai đó mất cơ hội.
- **Tác hại phân bổ** liên quan đến mất cơ hội hoặc tài nguyên; **tác hại chất lượng dịch vụ** xảy ra khi công cụ phục vụ một số người kém hơn.
- **Tác hại về đại diện** củng cố khuôn mẫu hoặc làm một nhóm bị thể hiện bất lợi; **tác hại hệ thống xã hội** có phạm vi ảnh hưởng rộng hơn đến xã hội.
- **Quyền riêng tư** liên quan đến quyền kiểm soát thông tin; **bảo mật** là các biện pháp chống truy cập trái phép. Bảo mật yếu có thể đe dọa quyền riêng tư.
- **Drift** là hiệu suất giảm do bối cảnh hoặc dữ liệu thay đổi; **giới hạn kiến thức** là mô hình thiếu thông tin về sự kiện sau mốc huấn luyện. Cần giám sát, cập nhật và kiểm chứng trong cả hai trường hợp.
- AI có thể tạo bản nháp, đề xuất câu hỏi hoặc gợi ý ý tưởng, nhưng quyết định tuyển dụng, đánh giá cá nhân nhạy cảm hay chăm sóc tâm lý cần năng lực và trách nhiệm của con người. Tự động hóa một bước không đồng nghĩa giao toàn bộ phán đoán cho máy.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ.

### Câu 1

Nguyên tắc nào mô tả đúng nhất mục tiêu của AI có trách nhiệm?

A. Tạo lợi ích cho con người và xã hội, đồng thời tránh gây hại  
B. Tự động hóa mọi quyết định để giảm vai trò con người  
C. Ưu tiên tốc độ, dù dữ liệu chưa được kiểm tra  
D. Giữ kín mọi cách sử dụng AI trong tổ chức  

**Đáp án:** A. **Giải thích:** AI có trách nhiệm hướng đến lợi ích, công bằng, minh bạch và tránh tác hại. Tự động hóa hoàn toàn, bỏ kiểm tra hoặc che giấu việc dùng AI không bảo đảm các nguyên tắc đó.

### Câu 2

Giả sử một hệ thống dự đoán tái phạm được huấn luyện bằng dữ liệu phản ánh thiên kiến phân biệt chủng tộc trong xã hội. Khái niệm nào mô tả rõ nhất xu hướng xã hội có thể ảnh hưởng đến kết quả này?

A. Giới hạn kiến thức  
B. Thiên kiến hệ thống  
C. Quyền riêng tư  
D. Sai lệch theo thời gian  

**Đáp án:** B. **Giải thích:** Thiên kiến hệ thống bắt nguồn từ khuôn mẫu hoặc bất bình đẳng xã hội. Giới hạn kiến thức liên quan đến mốc dữ liệu; quyền riêng tư liên quan đến kiểm soát thông tin; drift là suy giảm khi bối cảnh thay đổi.

### Câu 3

Giả sử một công cụ sàng lọc ứng viên thuê nhà từ chối nhầm một người do dữ liệu hồ sơ bị lỗi, làm người đó mất cơ hội thuê nhà. Đây là loại tác hại nào?

A. Tác hại về đại diện  
B. Tác hại giữa cá nhân  
C. Tác hại phân bổ  
D. Tác hại chất lượng dịch vụ  

**Đáp án:** C. **Giải thích:** Người đó bị tước một cơ hội quan trọng nên đây là tác hại phân bổ. Tình huống không tập trung vào hình ảnh nhóm, quan hệ cá nhân hay chất lượng dịch vụ đối với cả một nhóm.

### Câu 4

Giả sử một hệ thống nhận dạng giọng nói thường xuyên không hiểu lời nói của người khuyết tật vì dữ liệu huấn luyện không bao gồm đủ kiểu giọng nói đó. Đây là loại tác hại nào?

A. Tác hại chất lượng dịch vụ  
B. Tác hại hệ thống xã hội  
C. Tác hại phân bổ  
D. Tác hại giữa cá nhân  

**Đáp án:** A. **Giải thích:** Công cụ hoạt động kém đối với một nhóm người, đúng với tác hại chất lượng dịch vụ. Tình huống không nêu việc mất cơ hội, ảnh hưởng xã hội rộng hay lạm dụng giữa cá nhân.

### Câu 5

Một ứng dụng dịch thuật thường gán nghề y tá với nữ và bác sĩ với nam, khiến bản dịch củng cố khuôn mẫu giới. Đây là loại tác hại nào?

A. Tác hại phân bổ  
B. Tác hại hệ thống xã hội  
C. Tác hại chất lượng dịch vụ  
D. Tác hại về đại diện  

**Đáp án:** D. **Giải thích:** Cách thể hiện củng cố khuôn mẫu về giới, nên đây là tác hại về đại diện. Không có dấu hiệu trực tiếp về mất tài nguyên, suy giảm dịch vụ cho nhóm người hoặc ảnh hưởng xã hội rộng.

### Câu 6

Giả sử một nhóm muốn yêu cầu AI tạo hình ảnh của các giám đốc điều hành. Kết quả lặp đi lặp lại chỉ có đàn ông da trắng. Họ muốn kiểm tra nguyên nhân và cải thiện mức độ bao quát của kết quả. Những hành động nào phù hợp? (chọn nhiều)

A. Kiểm tra xem dữ liệu có đa dạng và đại diện hay không  
B. Giả định rằng kết quả phản ánh đầy đủ mọi giám đốc ngoài đời  
C. Cân nhắc dữ liệu huấn luyện có thể bị thiên lệch  
D. Dùng tiếp kết quả mà không đánh giá vì hình ảnh trông hợp lý  

**Đáp án:** A, C. **Giải thích:** Dữ liệu thiếu đa dạng có thể tạo ra thiên kiến dữ liệu, nên cần kiểm tra tính đại diện và cải thiện dữ liệu. Chỉ nhìn vẻ hợp lý hoặc coi kết quả là đại diện đầy đủ sẽ bỏ qua rủi ro.

### Câu 7

Đúng hay sai: Một video deepfake có thể gây tác hại hệ thống xã hội nếu được dùng để lan truyền thông tin sai lệch và ảnh hưởng đến cộng đồng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Deepfake có thể làm lan truyền thông tin giả và gây ảnh hưởng rộng đến xã hội. Tác động không chỉ giới hạn ở trải nghiệm của một cá nhân.

### Câu 8

Thông tin nào dưới đây không nên nhập vào một công cụ AI khi chưa được tổ chức cho phép và chưa rõ cách công cụ xử lý dữ liệu?

A. Một yêu cầu chung để lên ý tưởng cho buổi họp  
B. Tên khách hàng cùng hồ sơ y tế và thông tin tài chính của họ  
C. Một đề bài công khai không chứa dữ liệu nhận dạng  
D. Một câu hỏi chung về cách viết thông cáo báo chí  

**Đáp án:** B. **Giải thích:** Hồ sơ y tế, thông tin tài chính và dữ liệu nhận dạng là thông tin nhạy cảm. Cần tuân thủ chính sách của tổ chức, giảm dữ liệu cung cấp và không đưa bí mật vào công cụ khi chưa được phép.

### Câu 9

Trong quy tắc SHARE, chữ R nhắc người đọc cần làm gì?

A. Chỉ đọc tiêu đề để tiết kiệm thời gian  
B. Yêu cầu AI tự xác nhận mọi thông tin  
C. Cảnh giác với hình ảnh hoặc video bị chỉnh sửa  
D. Chia sẻ ngay nội dung có lỗi chính tả  

**Đáp án:** C. **Giải thích:** R là cảnh giác với hình ảnh hoặc video bị chỉnh sửa. SHARE cũng nhắc dùng nguồn tin cậy, đọc toàn bộ nội dung, phân tích dữ liệu để xác minh và lưu ý lỗi chính tả.

### Câu 10

Đúng hay sai: Quyền riêng tư và bảo mật có nghĩa giống hệt nhau, vì cả hai chỉ nói về mã hóa dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quyền riêng tư là quyền kiểm soát việc thu thập, lưu trữ và sử dụng thông tin cá nhân. Bảo mật là hành động bảo vệ thông tin khỏi truy cập trái phép; mã hóa chỉ là một biện pháp có thể dùng.

### Câu 11

Giả sử công cụ dự báo của một công ty ngày càng kém chính xác vì hành vi khách hàng đã thay đổi, nhưng dữ liệu và mô hình không được cập nhật. Khái niệm và cách xử lý nào phù hợp nhất?

A. Deepfake; xóa mọi dự báo  
B. Drift; giám sát hiệu suất và cập nhật dữ liệu phù hợp  
C. Quyền riêng tư; công khai dữ liệu khách hàng  
D. Giới hạn kiến thức; ngừng mọi hoạt động kiểm chứng  

**Đáp án:** B. **Giải thích:** Hiệu suất giảm khi dữ liệu thực tế đổi khác là drift. Theo dõi thường xuyên và cập nhật dữ liệu giúp mô hình phản ánh bối cảnh hiện tại. Các lựa chọn còn lại không mô tả nguyên nhân này hoặc đề xuất hành động không phù hợp.

### Câu 12

Một người cần câu trả lời về một sự kiện xảy ra sau thời điểm dữ liệu huấn luyện của mô hình. Vì sao họ cần kiểm tra chéo câu trả lời với nguồn đáng tin cậy?

A. Vì mô hình có thể có giới hạn kiến thức và không biết sự kiện mới  
B. Vì mọi câu trả lời AI đều cố ý sai  
C. Vì kiểm tra chéo khiến dữ liệu cá nhân được bảo mật tự động  
D. Vì mô hình luôn từ chối câu hỏi về sự kiện mới  

**Đáp án:** A. **Giải thích:** Mô hình có thể không có thông tin sau mốc huấn luyện. Kiểm tra chéo và có con người đánh giá giúp xác nhận tính cập nhật; điều đó không có nghĩa mọi câu trả lời đều sai hay mô hình luôn từ chối.

### Câu 13

Đúng hay sai: AI tự nhiên mang lại lợi ích cho xã hội dù thiết kế, dữ liệu và cách sử dụng không được cân nhắc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lợi ích phụ thuộc vào cách AI được thiết kế và sử dụng. Cần xem xét thiên kiến, tác động, quyền riêng tư, độ chính xác và người có thể bị ảnh hưởng.

### Câu 14

Nêu hai việc người dùng nên làm trước khi chia sẻ nội dung do AI tạo ra.

**Đáp án:** Dùng nguồn đáng tin cậy để kiểm chứng thông tin và đọc toàn bộ nội dung thay vì chỉ dựa vào tiêu đề. Có thể kiểm tra dấu hiệu chỉnh sửa hình ảnh hoặc video và đánh giá xem sai sót có thể gây hại hay không.

### Câu 15

Vì sao quyết định tuyển dụng hoặc đánh giá quan trọng không nên được giao hoàn toàn cho AI?

**Đáp án:** AI có thể sai hoặc thiên vị, còn quyết định có ảnh hưởng lớn đến con người cần ngữ cảnh, tư duy phản biện và trách nhiệm đạo đức. AI có thể hỗ trợ phân tích, nhưng con người phải kiểm tra và chịu trách nhiệm quyết định.

### Câu 16

Nêu hai cách người dùng hoặc tổ chức có thể góp phần giảm thiên kiến và tác hại của AI.

**Đáp án:** Kiểm tra dữ liệu có đa dạng và đại diện hay không, đồng thời giám sát kết quả để phát hiện vấn đề. Khi thấy hệ thống gây hại, người dùng có thể gửi phản hồi để nhóm phát triển xem xét sửa đổi.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- AI có trách nhiệm hướng đến lợi ích xã hội, sự công bằng, minh bạch, quyền riêng tư và tránh tác hại.
- Dữ liệu và hệ thống xã hội có thể mang thiên kiến; thiết kế AI cũng phản ánh lựa chọn và giá trị của người tạo ra nó.
- Năm loại tác hại giúp mô tả hậu quả: phân bổ, chất lượng dịch vụ, đại diện, hệ thống xã hội và giữa cá nhân.
- Quyền riêng tư là quyền kiểm soát thông tin; bảo mật bảo vệ thông tin khỏi truy cập trái phép.
- Drift xảy ra khi bối cảnh thay đổi làm hiệu suất giảm; giới hạn kiến thức liên quan đến thông tin sau mốc huấn luyện.
- Kiểm tra đầu ra, đối chiếu nguồn, theo dõi hiệu suất và dùng dữ liệu đa dạng giúp giảm rủi ro.
- Minh bạch về việc dùng AI và giữ con người trong quyết định quan trọng giúp bảo vệ người bị ảnh hưởng.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước học tiếp theo gợi ý là áp dụng ngay vào một nhiệm vụ lặp lại trong công việc của chính bạn: viết lời nhắc theo khung đã học, đánh giá kết quả, lặp lại và kiểm chứng bằng nguồn đáng tin cậy).

Tiếp theo, bạn sẽ học [Cập nhật thông tin về AI và cách bắt đầu](../05-theo-kip-ai/01-cap-nhat-thong-tin-ve-ai-va-cach-bat-dau.md), để xây dựng thói quen theo dõi thay đổi và thử công cụ mới một cách có chủ đích.
