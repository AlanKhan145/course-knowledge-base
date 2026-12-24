---
id: "star-shooter--02"
title: "Mục tiêu khóa học, nền tảng C# và Unity API"
description: "Giải thích mục tiêu khóa học, nền tảng C# và cách dùng Unity API cùng reference để xây dựng gameplay có tổ chức."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "unity-api", "gameplay"]
objectives:
  - "Giải thích mục tiêu và nhóm chức năng của khóa học làm game bắn phi thuyền 2D."
  - "Phân biệt biến, kiểu dữ liệu, hàm và logic điều khiển trong script C#."
  - "Mô tả cách gọi Unity API và cách tham chiếu đối tượng trong game."
  - "Vận dụng script nhỏ để đọc dữ liệu, kiểm tra điều kiện và gọi hành động Unity."
prerequisites:
  - "Bài trước: Khởi tạo dự án Unity 2D và làm quen Editor"
assessment: true
---

# Mục tiêu khóa học, nền tảng C# và Unity API
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối việc làm quen Unity Editor với cách đọc và viết script C# phục vụ gameplay. Khi hiểu dữ liệu, hàm, điều kiện, Unity API và reference, bạn sẽ biết mỗi đoạn mã cần điều khiển đối tượng nào và vì sao.

## 1. Tổng quan
Một trò chơi hoàn chỉnh cần nhiều phần phối hợp: đối tượng trong cảnh, dữ liệu, quy tắc điều khiển và phản hồi khi người chơi hành động. Khóa học dùng trò chơi bắn phi thuyền 2D làm dự án xuyên suốt để thực hành kỹ năng cơ bản trong Unity, lập trình C# và những tính năng quan trọng của game bắn súng. Bài này đặt nền cho các bài thực hành gameplay bằng cách làm rõ C# cung cấp logic, còn Unity cung cấp môi trường và các khả năng dựng sẵn để tương tác với cảnh. Bạn không cần ghi nhớ mọi hàm ngay; mục tiêu là nhận ra vấn đề nào cần dữ liệu, hàm, điều kiện hoặc tham chiếu.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu và nhóm chức năng của khóa học làm game bắn phi thuyền 2D.
- [ ] Phân biệt biến, kiểu dữ liệu, hàm và logic điều khiển trong script C#.
- [ ] Mô tả cách gọi Unity API và cách tham chiếu đối tượng trong game.
- [ ] Vận dụng script nhỏ để đọc dữ liệu, kiểm tra điều kiện và gọi hành động Unity.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Khởi tạo dự án Unity 2D và làm quen Editor](./01-khoi-tao-du-an-unity-2d-va-lam-quen-editor.md), đặc biệt là cách mở dự án, chọn đối tượng trong Hierarchy và quan sát Inspector. Bài này vẫn giải thích các khái niệm cần thiết để bạn có thể tự học độc lập.

Hai ý cần nhớ: **GameObject** là một đối tượng trong cảnh, chẳng hạn phi thuyền hoặc viên đạn; **component** là thành phần gắn vào GameObject để cung cấp dữ liệu hay hành vi. Một script C# có thể được biên dịch thành component rồi gắn vào đối tượng trong Unity.

## 4. Thử đoán trước

1. Nếu phi thuyền cần biết tốc độ bay, phần nào trong mã sẽ giữ giá trị đó?
2. Một hàm có sẵn của Unity có thể làm gì khác với một hàm do bạn tự viết?
3. Nếu script muốn điều khiển một đối tượng khác, nó cần biết điều gì về đối tượng ấy?

## 5. Kiến thức cốt lõi

### 5.1. Đích đến của khóa học

Khóa học hướng đến bốn kết quả liên kết với nhau. Thứ nhất, bạn hiểu kỹ năng cơ bản để tạo trò chơi trong Unity: tổ chức đối tượng, gắn component và đưa script vào cảnh. Thứ hai, bạn nắm nguyên tắc cơ bản của C# để diễn đạt dữ liệu và quy tắc. Thứ ba, bạn biết dùng Unity API, tức các kiểu và hàm Unity cung cấp sẵn. Cuối cùng, bạn tạo được các tính năng quan trọng trong một trò chơi bắn súng, bắt đầu từ đối tượng và hành vi nhỏ rồi kết hợp thành vòng chơi.

Các phần sau của khóa lần lượt mở rộng sang va chạm, điều khiển, sinh kẻ địch, power-up, trạng thái và điểm số, hiệu ứng, kiểm thử, rồi build và chia sẻ. Bài hiện tại không triển khai toàn bộ các hệ thống đó; nó giúp bạn hiểu ngôn ngữ chung cần thiết để đọc các bài tiếp theo.

### 5.2. C# tổ chức dữ liệu và hành vi

**C#** là ngôn ngữ lập trình dùng trong các script của dự án. **Biến** (variable) là tên gắn với một giá trị mà chương trình có thể đọc hoặc thay đổi. **Kiểu dữ liệu** (data type) quy định dạng giá trị và phép toán phù hợp. Chẳng hạn, int dùng cho số nguyên như số mạng, float cho giá trị có phần thập phân như tốc độ, bool cho đúng/sai, và string cho văn bản.

**Hàm** (method) gom các bước có tên để có thể gọi khi cần. **Logic điều khiển** (control flow) quyết định bước nào chạy, thường qua if, else hoặc vòng lặp. Khi viết gameplay, biến giữ thông tin, hàm mô tả hành động, còn logic điều khiển chọn lúc hành động xảy ra.

### 5.3. Script Unity là C# gắn với đối tượng

Một script thường kế thừa MonoBehaviour, để Unity quản lý nó như component. Unity có thể gọi một số hàm vòng đời như Start khi component bắt đầu hoạt động và Update theo từng khung hình. Bạn cũng có thể tự tạo hàm như Fire hoặc TakeDamage để đặt tên cho quy tắc của game. Tên hàm tự tạo không tự chạy; một đoạn mã khác phải gọi hàm đó.

~~~~csharp
using UnityEngine;

public class ShipStatus : MonoBehaviour
{
    [SerializeField] private float speed = 5f;
    private bool canMove = true;

    private void Update()
    {
        if (canMove)
        {
            transform.position += Vector3.right * speed * Time.deltaTime;
        }
    }
}
~~~~

Ở đây speed và canMove là biến có kiểu rõ ràng. Update là hàm Unity gọi trong quá trình hoạt động. Điều kiện chỉ chạy phần di chuyển khi canMove là true. transform.position truy cập vị trí của chính GameObject mang component; Time.deltaTime cho phép quy đổi tốc độ theo thời gian giữa các khung hình thay vì phụ thuộc trực tiếp vào số khung hình.

### 5.4. Unity API và reference

**Unity API** (giao diện lập trình ứng dụng của Unity) là tập hợp kiểu, thuộc tính và hàm có sẵn để script làm việc với cảnh, thời gian, vật lý, giao diện và nhiều hệ thống khác. Gọi API nghĩa là dùng một khả năng Unity cung cấp, chẳng hạn đọc vị trí qua transform.position hoặc yêu cầu Unity tạo đối tượng bằng hàm phù hợp.

**Reference** (tham chiếu) là cách script giữ khả năng truy cập đến một đối tượng hoặc component cụ thể. Có thể gán reference trong Inspector, hoặc tìm/nhận nó bằng mã trong tình huống thích hợp. Khi không có reference hợp lệ, script không biết cần thao tác lên đối tượng nào; việc gọi hàm trên reference rỗng có thể gây lỗi khi chạy.

| Thành phần | Vai trò | Ví dụ trong game |
|---|---|---|
| Biến và kiểu dữ liệu | Lưu một giá trị có ý nghĩa | float speed lưu tốc độ |
| Hàm C# tự viết | Gom hành động theo tên | Fire mô tả thao tác bắn |
| Unity API | Cung cấp khả năng của engine | transform.position đọc vị trí |
| Reference | Chỉ ra đối tượng cần truy cập | Transform target tham chiếu mục tiêu |

### 5.5. Luồng từ ý tưởng đến hành động

~~~~mermaid
flowchart LR
    A["Ý tưởng gameplay"] --> B["Dữ liệu C#"]
    B --> C["Điều kiện và hàm"]
    C --> D["Unity API"]
    D --> E["Đối tượng trong cảnh"]
~~~~

Giả sử phi thuyền chỉ được bắn khi còn đạn. Mã cần dữ liệu số đạn, điều kiện kiểm tra số đạn lớn hơn không, hàm thực hiện thao tác bắn, và reference đến điểm bắn hoặc prefab đạn. Unity API giúp tạo hoặc di chuyển đối tượng trong cảnh. Mỗi phần giải quyết một câu hỏi riêng, nên khi có lỗi bạn có thể kiểm tra từng mắt xích.

## 6. Giải thích chi tiết

C# không tự biết “phi thuyền”, “đạn” hay “kẻ địch” theo nghĩa gameplay. Chương trình chỉ xử lý các giá trị, đối tượng và lệnh được viết ra. Unity cung cấp cấu trúc để biến script thành component, gọi hàm vòng đời và kết nối component với đối tượng trong cảnh. Vì vậy, học Unity API không phải học thuộc danh sách hàm; đó là học cách xác định dữ liệu nào đang có, đối tượng nào cần thao tác và API nào phù hợp.

Một cách phân tích chức năng là bắt đầu từ kết quả nhìn thấy. Muốn phi thuyền di chuyển, hãy hỏi tốc độ nằm ở đâu, điều kiện nhận lệnh là gì, vị trí thuộc đối tượng nào và cách cập nhật vị trí nào phù hợp. Muốn một viên đạn xuất hiện, hãy hỏi script có reference đến prefab và điểm bắn chưa, điều kiện nào gọi hàm bắn, và cần kiểm tra gì để tránh tạo đạn khi không hợp lệ. Các bài sau sẽ triển khai từng nhóm tính năng sâu hơn.

> [!TIP] Mẹo tách vấn đề
> Khi đọc một script, đánh dấu riêng biến, hàm Unity, hàm tự viết và reference. Cách này giúp bạn nhanh chóng thấy dữ liệu đến từ đâu và hành động tác động lên đối tượng nào.

> [!WARNING] Kiểm tra tham chiếu
> Một biến reference có thể chưa được gán. Nếu Inspector không có đối tượng cần thiết, hoặc mã chưa tìm thấy component, thao tác tiếp theo có thể thất bại. Hãy kiểm tra reference trước khi gọi hành động quan trọng.

> [!NOTE] Phụ thuộc phiên bản
> Tên và cách dùng một số API có thể thay đổi theo phiên bản Unity hoặc cấu hình dự án. Hãy xem tài liệu gắn với phiên bản Editor đang dùng và ưu tiên API ổn định, phù hợp mục tiêu của tính năng.

## 7. Ví dụ minh họa

Giả sử bạn muốn phi thuyền chỉ được di chuyển khi trạng thái cho phép. Ta chưa cần tạo hệ thống điều khiển hoàn chỉnh; mục tiêu là thấy rõ vai trò của dữ liệu, logic và API.

1. Tạo một component C# kế thừa MonoBehaviour và gắn vào GameObject phi thuyền. Như vậy script có thể truy cập transform của chính đối tượng.
2. Khai báo float speed để giữ tốc độ và bool canMove để giữ trạng thái cho phép. Dùng float vì tốc độ có thể là số thập phân; bool chỉ cần hai trạng thái.
3. Trong Update, kiểm tra canMove. Nếu điều kiện đúng, lấy vị trí hiện tại rồi cộng một lượng dịch chuyển theo hướng mong muốn.
4. Dùng Time.deltaTime để lượng di chuyển phụ thuộc vào thời gian đã trôi qua giữa các khung hình. Nếu bỏ yếu tố này, tốc độ cảm nhận có thể phụ thuộc vào tốc độ khung hình.
5. Chạy cảnh và quan sát. Nếu tàu không di chuyển, kiểm tra component có gắn đúng đối tượng không, canMove có đang là true không, và giá trị tốc độ có hợp lý không.

Đoạn mã ở mục 5.3 thể hiện cấu trúc tối thiểu. Trong game thực tế, đầu vào người chơi, giới hạn màn hình và vật lý sẽ được xử lý riêng. Tách các phần này giúp thay đổi cách điều khiển mà không phải viết lại toàn bộ logic dữ liệu.

## 8. Thực hành

Tạo một script PracticeMover gắn lên GameObject bất kỳ trong cảnh thử nghiệm. Hãy dùng biến float cho tốc độ, biến bool để bật/tắt hành vi và một hàm tự viết tên MoveRight. Trong Update, gọi hàm đó chỉ khi hành vi đang bật. Dùng Unity API để cập nhật vị trí và Time.deltaTime để chuyển động theo thời gian.

- [ ] Có biến tốc độ kiểu float với giá trị khởi tạo.
- [ ] Có biến trạng thái kiểu bool.
- [ ] Có hàm MoveRight và gọi hàm từ Update khi điều kiện đúng.
- [ ] Chạy thử, tắt trạng thái rồi xác nhận đối tượng ngừng di chuyển.
- [ ] Ghi lại một câu giải thích biến nào là dữ liệu, hàm nào là hành vi và API nào được dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

~~~~csharp
using UnityEngine;

public class PracticeMover : MonoBehaviour
{
    [SerializeField] private float speed = 3f;
    [SerializeField] private bool movementEnabled = true;

    private void Update()
    {
        if (movementEnabled)
        {
            MoveRight();
        }
    }

    private void MoveRight()
    {
        transform.position += Vector3.right * speed * Time.deltaTime;
    }
}
~~~~

speed và movementEnabled là dữ liệu. MoveRight là hàm do bạn định nghĩa. Update được Unity gọi, còn transform.position và Time.deltaTime là các thành phần API được dùng để cập nhật chuyển động. Các trường có SerializeField có thể chỉnh trong Inspector dù vẫn để private.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biến với hàm** — biến giữ giá trị như speed; hàm thực hiện một nhóm lệnh như MoveRight.
- **Nhầm hàm Unity với hàm tự viết** — Unity tự gọi các hàm vòng đời có quy ước phù hợp; hàm tự đặt tên chỉ chạy khi được gọi.
- **Nhầm reference với bản thân đối tượng** — reference là đường truy cập đến đối tượng hoặc component; nó không tạo ra đối tượng mới.
- **Nhầm API với luật gameplay** — API cung cấp công cụ, còn quy tắc “chỉ bắn khi còn đạn” do bạn diễn đạt bằng dữ liệu và logic của game.

## 10. Giải thích bằng lời của bạn

1. Vì sao một script gameplay cần cả dữ liệu lẫn hàm?
2. Hãy giải thích bằng ví dụ của bạn sự khác nhau giữa hàm Unity và hàm tự viết.
3. Reference giúp script làm việc với đối tượng trong cảnh ra sao?
4. Chọn một tính năng bắn phi thuyền và nêu dữ liệu, điều kiện, hàm cùng API có thể cần.

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào phù hợp nhất để giữ tốc độ di chuyển có thể thay đổi của phi thuyền?

A. Biến kiểu float  
B. Hàm kiểu void  
C. Reference đến Transform  
D. Điều kiện if  

**Đáp án:** A. **Giải thích:** Tốc độ là một giá trị số có thể có phần thập phân. Hàm thực hiện hành động, reference chỉ đối tượng, còn if rẽ nhánh.

### Câu 2

Trong script kế thừa MonoBehaviour, vai trò thường thấy của Update là gì?

A. Tạo file C# mới mỗi khung hình  
B. Được Unity gọi trong quá trình cập nhật component  
C. Tự động gán mọi reference trong Inspector  
D. Lưu toàn bộ dữ liệu game vào ổ đĩa  

**Đáp án:** B. **Giải thích:** Update là hàm vòng đời được Unity gọi khi component hoạt động. Nó không tạo file, tự gán mọi tham chiếu hay tự lưu dữ liệu.

### Câu 3

Điều gì mô tả đúng nhất Unity API?

A. Tên gọi cho mọi luật do người làm game tự nghĩ ra  
B. Một kiểu dữ liệu duy nhất chứa toàn bộ cảnh  
C. Tập hợp kiểu và khả năng có sẵn để script làm việc với Unity  
D. Một reference bắt buộc phải đặt trong Inspector  

**Đáp án:** C. **Giải thích:** Unity API gồm các kiểu, thuộc tính và hàm do Unity cung cấp. Nó không đồng nghĩa với luật gameplay, một kiểu duy nhất hay reference Inspector.

### Câu 4

Điều gì có thể xảy ra nếu script gọi hành động qua một reference chưa được gán?

A. Unity tự tạo đối tượng phù hợp trong mọi trường hợp  
B. Giá trị reference tự đổi thành true  
C. C# bỏ qua mọi lệnh còn lại trong dự án  
D. Thao tác có thể gây lỗi khi chạy vì không có đối tượng để truy cập  

**Đáp án:** D. **Giải thích:** Reference rỗng không chỉ đến đối tượng hợp lệ, nên truy cập thành viên qua nó có thể gây lỗi. Unity không tự tạo đối tượng trong mọi trường hợp.

### Câu 5

Những phát biểu nào đúng về script Unity và C#? (chọn nhiều)

A. Biến có thể giữ dữ liệu mà gameplay cần đọc hoặc đổi.  
B. Mọi hàm do người viết đặt tên đều được Unity tự gọi.  
C. Logic điều khiển có thể quyết định khi nào một hành động xảy ra.  
D. Script kế thừa MonoBehaviour có thể được gắn làm component lên GameObject.  

**Đáp án:** A, C, D. **Giải thích:** Biến giữ dữ liệu, điều kiện điều khiển luồng và script MonoBehaviour có thể làm component. Hàm tự viết cần được gọi, không tự chạy chỉ vì đã được định nghĩa.

### Câu 6

Đúng hay sai: Reference và đối tượng được tham chiếu là cùng một khái niệm, nên tạo reference cũng luôn tạo ra đối tượng mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Reference là cách truy cập đến đối tượng; bản thân nó không đồng nghĩa với đối tượng và không tự tạo đối tượng mới.

### Câu 7

Giả sử một chức năng bắn cần kiểm tra còn đạn rồi tạo viên đạn tại điểm bắn. Hãy nêu ngắn gọn các loại thành phần mà script cần phối hợp.

**Đáp án:** Script cần dữ liệu lưu số đạn, logic điều kiện kiểm tra số đạn, một hàm thực hiện hành động bắn và reference đến điểm bắn hoặc đối tượng cần dùng. Unity API có thể được dùng để tạo viên đạn trong cảnh.

## 12. Tóm tắt kiến thức

- Khóa học kết hợp kỹ năng Unity, nguyên tắc C#, Unity API và các tính năng quan trọng của game bắn súng.
- Biến và kiểu dữ liệu lưu thông tin; hàm gom hành động; logic điều khiển chọn lúc hành động xảy ra.
- Script C# có thể thành component trên GameObject và dùng các hàm vòng đời do Unity gọi.
- Unity API cung cấp công cụ làm việc với cảnh; reference cho script biết đối tượng nào cần truy cập.
- Kiểm tra dữ liệu và reference giúp tìm lỗi gameplay theo từng mắt xích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Làm game bắn phi thuyền 2D bằng Unity và C#.
- C# cơ bản: biến, kiểu dữ liệu, phương thức và câu lệnh điều khiển.
- Unity Scripting API: MonoBehaviour, Transform và Time.

## 14. Bài học tiếp theo

Tiếp tục với [C# thực hành cho gameplay](./03-c-thuc-hanh-cho-gameplay.md) để luyện cách tổ chức dữ liệu, hàm và điều kiện trong các tình huống gameplay cụ thể.
