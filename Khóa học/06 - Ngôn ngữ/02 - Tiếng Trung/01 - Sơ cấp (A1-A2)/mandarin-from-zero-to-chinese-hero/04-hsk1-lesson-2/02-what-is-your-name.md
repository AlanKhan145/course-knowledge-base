---
id: mandarin-hero-43167460
title: "What is your name?"
description: "Luyện hỏi tên, giới thiệu tên và đọc Pinyin qua các mẫu câu tiếng Trung cơ bản."
order: 2
difficulty: beginner
language: vi
tags: [mandarin, hsk1, pinyin]
assessment: true
udemy_lecture_id: "43167460"
udemy_url: "https://www.udemy.com/course/mandarin-from-zero-to-chinese-hero/learn/lecture/43167460#overview"
objectives:
  - Hỏi và trả lời tên bằng mẫu câu với 叫.
  - Phân biệt câu hỏi về tên và câu hỏi về họ với 姓.
  - Đọc Pinyin và tự tạo một đoạn hội thoại giới thiệu ngắn.
---

# What is your name? — Bạn tên là gì?

> [!SUMMARY]
> Dùng **你叫什么名字？** để hỏi tên và **我叫……。** để giới thiệu tên. Bài học giúp bạn đặt đúng từ hỏi, đọc Pinyin và luyện một cuộc hội thoại ngắn.

**Khóa học** Mandarin From Zero to Chinese Hero  
**Module 04** HSK1: Lesson 2  
**Bài 002** · [Mở bài trên Udemy](https://www.udemy.com/course/mandarin-from-zero-to-chinese-hero/learn/lecture/43167460#overview)

## 1. Tổng quan

Khi gặp một người mới, bạn có thể chào họ rồi hỏi tên để bắt đầu cuộc trò chuyện. Trong tiếng Trung phổ thông, **叫** (jiào) có thể dùng với nghĩa “tên là” khi giới thiệu bản thân. Để hỏi tên, ta đặt **什么名字** (shénme míngzi) vào vị trí sẽ chứa tên trong câu trả lời.

Ví dụ, nếu một người nói **我叫小明。** (Wǒ jiào Xiǎomíng.), bạn hiểu là “Tôi tên Tiểu Minh”. Khi hỏi người đối diện, bạn có thể nói **你叫什么名字？** (Nǐ jiào shénme míngzi?).

> [!NOTE]
> Các ví dụ và bài tập trong bài được biên soạn để luyện tập. Pinyin giúp đọc âm và thanh điệu, còn âm thanh mẫu có thể nghe qua các liên kết từ vựng ở cuối bài.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể

- [ ] Giải thích nghĩa và cách dùng của 叫, 什么, 名字 và 姓.
- [ ] Đặt câu hỏi về tên theo trật tự từ tiếng Trung.
- [ ] Trả lời câu hỏi về tên hoặc họ bằng một câu hoàn chỉnh.
- [ ] Đọc và viết một đoạn hội thoại giới thiệu từ 2 đến 4 lượt.

## 3. Từ vựng và cách đọc

| Chữ Hán | Pinyin | Nghĩa trong bài | Ví dụ ngắn |
|---|---|---|---|
| 你 | nǐ | bạn | 你好 — Xin chào |
| 我 | wǒ | tôi, mình | 我叫…… — Tôi tên là… |
| 叫 | jiào | tên là, được gọi là | 我叫小明。 |
| 什么 | shénme | gì, cái gì | 你姓什么？ |
| 名字 | míngzi | tên | 什么名字 — tên gì |
| 姓 | xìng | mang họ; họ | 我姓王。 — Tôi họ Vương. |
| 他 / 她 | tā | anh ấy / cô ấy | 她叫小兰。 — Cô ấy tên Tiểu Lan. |

**Thanh điệu** làm thay đổi cách đọc âm tiết. Dấu trên nguyên âm trong Pinyin biểu thị thanh điệu cơ bản. Âm tiết không có dấu có thể mang thanh nhẹ, như *me* trong *shénme* và *zi* trong *míngzi* ở cách đọc thông dụng.

| Thanh | Ví dụ | Cách luyện |
|---|---|---|
| 1 | mā | Giữ giọng cao và tương đối bằng. |
| 2 | má | Nâng giọng từ vừa lên cao. |
| 3 | mǎ | Hạ giọng xuống thấp, có thể nhấc lên khi đọc riêng. |
| 4 | mà | Hạ giọng nhanh từ cao xuống thấp. |
| Nhẹ | ma | Đọc ngắn, nhẹ, độ cao phụ thuộc âm đứng trước. |

### 3.1. Nhìn đường nét thanh điệu

Đồ thị dưới đây minh họa đường giọng cơ bản của bốn thanh. Các mức cao thấp mang tính tương đối. Trong lời nói liên tục, nhất là với thanh 3, đường giọng có thể thay đổi theo ngữ cảnh.

```python
import matplotlib.pyplot as plt

tones = [
    ("Tone 1", [0, 1], [5, 5], "#2563eb"),
    ("Tone 2", [0, 1], [3, 5], "#059669"),
    ("Tone 3", [0, 0.55, 1], [2, 1, 4], "#9333ea"),
    ("Tone 4", [0, 1], [5, 1], "#dc2626"),
]

fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
for label, time, pitch, color in tones:
    ax.plot(time, pitch, marker="o", linewidth=2.5, label=label, color=color)
ax.set(xlim=(-0.04, 1.04), ylim=(0.7, 5.3),
       xlabel="Relative time", ylabel="Relative pitch (1–5)",
       title="Mandarin tones — simplified contours")
ax.set_yticks(range(1, 6))
ax.grid(alpha=0.25)
ax.legend(loc="center right")
plt.show()
```

Chạy đoạn mã bằng Python có cài `matplotlib` để xem đồ thị. Hãy đọc *jiào* và *xìng* với thanh 4, rồi đọc *nǐ* và *wǒ* với thanh 3. Trong câu chào **你好**, thanh 3 của 你 thường được phát âm gần thanh 2 khi đứng trước 好, dù Pinyin thường vẫn viết *nǐ hǎo*.

## 4. Kiến thức cốt lõi

### 4.1. Hỏi và trả lời tên

Mẫu hỏi gồm **你 + 叫 + 什么名字？**. Mẫu trả lời gồm **我 + 叫 + tên + 。**. Từ 叫 giữ nguyên khi đổi chủ ngữ từ 你 sang 我.

```mermaid
flowchart LR
    A["你 · bạn"] --> B["叫 · tên là"]
    B --> C["什么名字 · tên gì"]
    D["我 · tôi"] --> E["叫 · tên là"]
    E --> F["小明 · Tiểu Minh"]
```

Ở hàng hỏi, **什么名字** chiếm vị trí tên chưa biết. Ở hàng trả lời, tên cụ thể thay vào vị trí đó. Khi nói với người khác, bạn có thể thay 小明 bằng tên mình muốn dùng.

| Tiếng Trung | Pinyin | Nghĩa |
|---|---|---|
| 你叫什么名字？ | Nǐ jiào shénme míngzi? | Bạn tên là gì? |
| 我叫小明。 | Wǒ jiào Xiǎomíng. | Tôi tên Tiểu Minh. |
| 他叫王大山。 | Tā jiào Wáng Dàshān. | Anh ấy tên Vương Đại Sơn. |
| 她叫小兰。 | Tā jiào Xiǎolán. | Cô ấy tên Tiểu Lan. |

Trong câu hỏi này, **什么** đã biểu thị điều cần hỏi nên thường không thêm **吗** ở cuối. Với câu xác nhận như **你叫小明吗？** (Nǐ jiào Xiǎomíng ma?), người nói hỏi “Bạn tên Tiểu Minh phải không?” và chờ câu trả lời có hoặc không.

### 4.2. Hỏi và trả lời họ

Để hỏi họ, dùng **你姓什么？**. Câu trả lời có dạng **我姓 + họ**. Khi dùng 姓, bạn cung cấp họ của mình.

| Tiếng Trung | Pinyin | Nghĩa |
|---|---|---|
| 你姓什么？ | Nǐ xìng shénme? | Bạn họ gì? |
| 我姓王。 | Wǒ xìng Wáng. | Tôi họ Vương. |
| 我叫王大山。 | Wǒ jiào Wáng Dàshān. | Tôi tên Vương Đại Sơn. |

Trong ví dụ 王大山, 王 là họ, còn 大山 là tên riêng. Họ thường đứng trước tên riêng trong tên tiếng Trung. Một số họ có nhiều hơn một chữ Hán.

Khi cần hỏi họ lịch sự hơn, bạn có thể dùng **您贵姓？** (Nín guìxìng? — Xin hỏi ngài họ gì?). Khi trả lời, dùng **我姓……。**

### 4.3. Nhận diện chữ 叫

Chữ **叫** có phần **口** ở bên trái, liên quan đến miệng và lời nói. Phần **丩** bên phải là thành phần gợi âm trong cấu tạo chữ. Không cần đọc riêng 丩 để suy ra chính xác thanh điệu của 叫. Hãy học âm *jiào* cùng cả chữ.

![Ảnh động thứ tự viết các nét của chữ 叫](https://upload.wikimedia.org/wikipedia/commons/a/a2/%E5%8F%AB-order.gif "Thứ tự nét viết 叫")

Ảnh động cho thấy thứ tự viết chữ 叫. Quan sát phần 口 trước, sau đó luyện viết phần bên phải. Hình của DroEsperanto trên [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:叫-order.gif), giấy phép [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), giữ nguyên hình.

![Các bước viết chữ 名 từ trái sang phải](https://upload.wikimedia.org/wikipedia/commons/b/ba/%E5%90%8D-bw.png "Thứ tự nét viết 名")

Chữ **名** xuất hiện trong 名字. Hình thứ tự nét viết của M4RC0 trên [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:名-bw.png), tác giả công bố là tác phẩm thuộc phạm vi công cộng.

## 5. Phân tích câu mẫu

Xét câu **你叫什么名字？** (*Nǐ jiào shénme míngzi?*).

| Thành phần | Vai trò | Ý nghĩa |
|---|---|---|
| 你 | Chủ ngữ | Bạn |
| 叫 | Động từ | Tên là |
| 什么名字 | Cụm từ hỏi | Tên gì |

1. Xác định người được hỏi là 你.
2. Dùng 叫 để hỏi tên của người đó.
3. Đặt 什么名字 sau 叫, nơi câu trả lời sẽ có tên.
4. Khi trả lời, đổi 你 thành 我 và thay 什么名字 bằng tên của mình.

**Thử thay tên** bằng 小兰. Bạn sẽ có **我叫小兰。** (*Wǒ jiào Xiǎolán.*). Nếu hỏi về một người nữ khác, dùng **她叫什么名字？** (*Tā jiào shénme míngzi?*).

## 6. Hội thoại minh họa

Hai người mới gặp nhau và trao đổi tên.

| Người nói | Tiếng Trung | Pinyin | Tiếng Việt |
|---|---|---|---|
| A | 你好！你叫什么名字？ | Nǐ hǎo! Nǐ jiào shénme míngzi? | Xin chào! Bạn tên là gì? |
| B | 我叫王大山。你呢？ | Wǒ jiào Wáng Dàshān. Nǐ ne? | Tôi tên Vương Đại Sơn. Còn bạn? |
| A | 我叫小明。 | Wǒ jiào Xiǎomíng. | Tôi tên Tiểu Minh. |

**你呢？** có thể dùng để hỏi lại “Còn bạn?”. Nghĩa cụ thể dựa vào câu vừa nói. Khi B vừa giới thiệu tên, câu hỏi này mời A giới thiệu tên của mình.

```mermaid
sequenceDiagram
    participant A as Người A
    participant B as Người B
    A->>B: 你好！你叫什么名字？
    B-->>A: 我叫王大山。你呢？
    A->>B: 我叫小明。
```

Đọc lần lượt vai A và vai B. Sau đó đổi tên của hai người và thử nói lại mà không nhìn cột Pinyin.

## 7. Luyện nghe, nói và viết

### 7.1. Luyện nghe nhận diện

Nhờ bạn học đọc một trong ba từ **叫**, **什么**, **名字** theo thứ tự ngẫu nhiên. Người nghe chọn chữ tương ứng rồi đọc lại. Nếu học một mình, dùng nút phát âm trên các trang từ vựng được liên kết ở cuối bài khi có sẵn âm thanh.

1. Nghe lần đầu để nhận ra cả từ.
2. Nghe lần hai và chú ý thanh điệu, độ dài của âm tiết.
3. Nói lại rồi so sánh với mẫu âm thanh.

### 7.2. Tự làm

- [ ] Viết câu hỏi “Bạn tên là gì?” bằng chữ Hán và Pinyin.
- [ ] Trả lời bằng tên của bạn theo mẫu 我叫……。
- [ ] Viết câu hỏi về họ và một câu trả lời phù hợp.
- [ ] Đọc đoạn hội thoại ở mục 6 hai lần, lần cuối che Pinyin.

<details>
<summary>Đối chiếu sau khi tự làm</summary>

1. 你叫什么名字？ — *Nǐ jiào shénme míngzi?*
2. 我叫小明。 — *Wǒ jiào Xiǎomíng.* Có thể thay 小明 bằng tên bạn dùng.
3. 你姓什么？我姓王。 — *Nǐ xìng shénme? Wǒ xìng Wáng.*
4. Khi đọc, kiểm tra vị trí của 什么, âm cuối nhẹ trong *shénme*, *míngzi* và thanh 4 của *jiào*.

</details>

## 8. Những lỗi thường gặp

| Lỗi | Cách sửa |
|---|---|
| Đưa 什么 lên đầu câu hỏi theo trật tự tiếng Việt. | Dùng 你叫什么名字？ và đặt cụm hỏi sau 叫. |
| Nhầm 姓 với 叫 khi giới thiệu tên đầy đủ. | Dùng 我姓王。 để nói họ, hoặc 我叫王大山。 để giới thiệu tên đầy đủ. |
| Thêm 吗 vào 你叫什么名字？ khi hỏi tên thông thường. | Giữ 什么 để hỏi thông tin còn thiếu. Dùng 吗 trong câu xác nhận như 你叫小明吗？ |
| Đọc *jiào* như thanh 1. | Chú ý dấu huyền trên à và luyện thanh 4 đi xuống. |

## 9. Giải thích bằng lời của bạn

Không nhìn bảng mẫu, hãy giải thích vì sao **什么名字** đứng sau **叫** trong câu hỏi. Sau đó viết một ví dụ dùng **姓** và giải thích thông tin mà câu đó hỏi hoặc trả lời.

## 10. Câu hỏi ôn tập

### Câu 1

**你叫什么名字？** có nghĩa là gì?

A. Bạn họ gì?  
B. Bạn tên là gì?  
C. Bạn đến từ đâu?  
D. Bạn có khỏe không?

**Đáp án:** B. **Giải thích:** 什么名字 hỏi tên của người đối diện. Hỏi họ dùng 你姓什么？

### Câu 2

Bạn muốn nói “Tôi tên Tiểu Minh”. Câu nào phù hợp?

A. 我叫小明。  
B. 你叫小明。  
C. 我姓什么？  
D. 他叫小明。

**Đáp án:** A. **Giải thích:** 我 là “tôi”, còn 叫 đứng trước tên 小明. B và D nói về người khác, C hỏi họ.

### Câu 3

Pinyin nào tương ứng với **你姓什么？**

A. Wǒ jiào Xiǎomíng.  
B. Nǐ jiào shénme míngzi?  
C. Nǐ xìng shénme?  
D. Tā jiào Wáng Dàshān.

**Đáp án:** C. **Giải thích:** 姓 đọc là *xìng*, 什么 đọc là *shénme*. Câu hỏi dùng 你 để chỉ người đối diện.

### Câu 4

Một người trả lời **我姓王。** Bạn đã biết thông tin nào?

A. Tên đầy đủ của họ là 王大山.  
B. Tên riêng của họ là 王.  
C. Họ đang hỏi tên bạn.  
D. Họ của họ là 王.

**Đáp án:** D. **Giải thích:** 姓 giới thiệu họ. Câu này chưa cho biết tên riêng.

### Câu 5

Để hỏi xác nhận “Bạn tên Tiểu Minh phải không?”, câu nào phù hợp?

A. 你姓什么？  
B. 你叫小明吗？  
C. 我叫小明。  
D. 你叫什么名字？

**Đáp án:** B. **Giải thích:** Câu đã có tên cần xác nhận. 吗 giúp tạo câu hỏi có hoặc không trong mẫu này.

### Câu 6

**Đúng hay sai** — Trong **你叫什么名字？**, 什么 đứng ở vị trí chứa thông tin tên cần hỏi.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Khi trả lời, bạn thay cụm hỏi 什么名字 bằng tên cụ thể sau 叫.

### Câu 7

**Đúng hay sai** — **我姓王。** cho biết cả họ và tên riêng của người nói.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Câu chỉ cho biết người nói họ 王. Muốn biết tên riêng, bạn cần thêm thông tin.

### Câu 8

**Đúng hay sai** — Trong Pinyin *jiào*, dấu trên *à* biểu thị thanh 4.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Dấu huyền trên nguyên âm, như `à`, biểu thị thanh 4 trong Pinyin. Khi đọc riêng, giọng thường đi xuống.

### Câu 9

Viết một câu hỏi tên và một câu trả lời bằng tiếng Trung, kèm Pinyin.

**Đáp án:** Ví dụ **你叫什么名字？我叫小兰。** — *Nǐ jiào shénme míngzi? Wǒ jiào Xiǎolán.* Tên trong câu trả lời có thể thay đổi.

## 11. Tóm tắt kiến thức

- Dùng **你叫什么名字？** để hỏi tên và **我叫……。** để giới thiệu tên.
- Dùng **你姓什么？** để hỏi họ và **我姓……。** để trả lời.
- Trong mẫu hỏi với 什么, giữ từ hỏi ở vị trí của thông tin cần biết.
- Luyện đọc chữ Hán cùng Pinyin, chú ý thanh 4 của 叫 và 姓, thanh nhẹ trong 什么 và 名字.

**Bài trước** [I am Chinese](./01-i-am-chinese.md)  
**Bài tiếp theo** [Lesson 2 - Practice](./03-lesson-2-practice.md)

## 12. Tài liệu và hình minh họa

1. [Learn Everyday Chinese](https://in.china-embassy.gov.cn/eng/xwfw/zgxw/201906/P020210622244387289676.pdf) — tài liệu có phần hỏi tên, hỏi họ và cách xưng hô lịch sự.
2. [叫](https://www.mdbg.net/chinese/dictionary?page=worddict&wdrst=0&wdqb=叫), [什么](https://www.mdbg.net/chinese/dictionary?page=worddict&wdrst=0&wdqb=什么), [名字](https://www.mdbg.net/chinese/dictionary?page=worddict&wdrst=0&wdqb=名字) — tra nghĩa và cách đọc trên MDBG.
3. [Thứ tự nét 叫](https://commons.wikimedia.org/wiki/File:叫-order.gif) và [thứ tự nét 名](https://commons.wikimedia.org/wiki/File:名-bw.png) — trang thông tin và giấy phép của hình minh họa.
