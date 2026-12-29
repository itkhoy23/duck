window.QUIZ_SET_3 = {
  "id": "set3",
  "title": "Đề 3: DN Thương mại, Tính giá, Chỉ số BCTC & Sửa sổ",
  "subtitle": "15 câu mô phỏng Bài tập Tổng hợp phần 2 (Giá gốc, FIFO/Bình quân, VAT, ROA/ROE, Chứng từ & Sửa sổ)",
  "questions": [
    {
      "id": "s3-q1",
      "topic": "Tính giá gốc nhập kho (DNTM)",
      "question": "Công ty nộp thuế GTGT theo phương pháp khấu trừ mua 100 chiếc quạt giá chưa thuế 500.000đ/chiếc (VAT 10%), chi phí vận chuyển về kho 2.000.000đ (chưa VAT 10%), được giảm giá hàng mua 1.000.000đ (chưa VAT). Tổng giá gốc nhập kho là:",
      "options": [
        {
          "key": "A",
          "text": "56.100.000 đồng.",
          "isCorrect": false,
          "why": "Sai. Đáp án này cộng cả thuế GTGT 10% vào giá gốc; chỉ cộng VAT vào giá gốc khi doanh nghiệp tính thuế theo phương pháp trực tiếp."
        },
        {
          "key": "B",
          "text": "51.000.000 đồng.",
          "isCorrect": true,
          "why": "Đúng. Giá gốc = Giá mua chưa VAT (50.000.000) + Chi phí vận chuyển (2.000.000) - Giảm giá hàng mua (1.000.000) = 51.000.000 đồng. VAT khấu trừ ghi riêng vào TK 133."
        },
        {
          "key": "C",
          "text": "50.000.000 đồng.",
          "isCorrect": false,
          "why": "Sai. Chưa tính chi phí vận chuyển thu mua và khoản giảm giá hàng mua."
        },
        {
          "key": "D",
          "text": "53.000.000 đồng.",
          "isCorrect": false,
          "why": "Sai. Đáp án này cộng nhầm khoản giảm giá hàng mua (1.000.000) thay vì trừ ra."
        }
      ],
      "conclusion": "Giá gốc nhập kho (PP khấu trừ) = Giá mua chưa VAT + Chi phí thu mua - Các khoản giảm trừ (chiết khấu thương mại, giảm giá, hàng trả lại)."
    },
    {
      "id": "s3-q2",
      "topic": "Tính giá xuất kho theo FIFO",
      "question": "Hàng hóa X đầu kỳ tồn 20 cái giá 100.000đ/cái. Ngày 05 nhập 30 cái giá 120.000đ/cái. Ngày 10 xuất bán 25 cái. Theo phương pháp Nhập trước - Xuất trước (FIFO), trị giá xuất kho ngày 10 là:",
      "options": [
        {
          "key": "A",
          "text": "3.000.000 đồng.",
          "isCorrect": false,
          "why": "Sai. 25 x 120.000 = 3.000.000 là tính theo phương pháp LIFO (lấy hết ở lô mới nhập sau)."
        },
        {
          "key": "B",
          "text": "2.800.000 đồng.",
          "isCorrect": false,
          "why": "Sai. 2.800.000 tương ứng đơn giá bình quân gia quyền 112.000đ/cái x 25 cái, không phải FIFO."
        },
        {
          "key": "C",
          "text": "2.600.000 đồng.",
          "isCorrect": true,
          "why": "Đúng. Theo FIFO, xuất hết 20 cái tồn đầu kỳ trước (20 x 100.000 = 2.000.000), rồi lấy thêm 5 cái ở lô ngày 05 (5 x 120.000 = 600.000). Tổng = 2.600.000 đồng."
        },
        {
          "key": "D",
          "text": "2.500.000 đồng.",
          "isCorrect": false,
          "why": "Sai. Lô tồn đầu chỉ có 20 cái, không đủ để lấy cả 25 cái ở đơn giá 100.000đ."
        }
      ],
      "conclusion": "FIFO xuất lần lượt từ lô cũ nhất trở đi; do đó hàng tồn kho cuối kỳ luôn mang giá của những lô nhập gần nhất."
    },
    {
      "id": "s3-q3",
      "topic": "Tính giá xuất kho theo Bình quân gia quyền",
      "question": "Dựa trên dữ liệu câu trên (Tồn đầu 20 cái x 100.000đ; Nhập 30 cái x 120.000đ; Xuất 25 cái), nếu áp dụng phương pháp Bình quân gia quyền, đơn giá xuất kho là:",
      "options": [
        {
          "key": "A",
          "text": "112.000 đ/cái.",
          "isCorrect": true,
          "why": "Đúng. Đơn giá BQGQ = (20 x 100.000 + 30 x 120.000) / (20 + 30) = 5.600.000 / 50 = 112.000 đ/cái."
        },
        {
          "key": "B",
          "text": "120.000 đ/cái.",
          "isCorrect": false,
          "why": "Sai. 120.000 là đơn giá của riêng lô nhập ngày 05, không phải đơn giá bình quân."
        },
        {
          "key": "C",
          "text": "108.000 đ/cái.",
          "isCorrect": false,
          "why": "Sai. Đáp án này đảo ngược số lượng giữa hai lô (30 x 100.000 + 20 x 120.000) / 50."
        },
        {
          "key": "D",
          "text": "110.000 đ/cái.",
          "isCorrect": false,
          "why": "Sai. (100.000 + 120.000) / 2 = 110.000 là bình quân giản đơn (không nhân trọng số số lượng), sai nguyên tắc kế toán."
        }
      ],
      "conclusion": "Bình quân gia quyền luôn lấy Tổng trị giá (tồn đầu + nhập) chia cho Tổng số lượng (tồn đầu + nhập), không lấy trung bình cộng đơn giá."
    },
    {
      "id": "s3-q4",
      "topic": "Ghi nhận tài sản theo mục đích sử dụng",
      "question": "Một doanh nghiệp kinh doanh ô tô nhập về 2 chiếc xe giống hệt nhau: 1 chiếc trưng bày để bán cho khách, 1 chiếc giao cho Ban giám đốc đi công tác. Kế toán phân loại 2 chiếc xe này như thế nào?",
      "options": [
        {
          "key": "A",
          "text": "Chiếc để bán ghi Hàng hóa (TK 156); chiếc để sử dụng ghi TSCĐ hữu hình (TK 211).",
          "isCorrect": true,
          "why": "Đúng. Nguyên tắc ghi nhận tài sản căn cứ vào mục đích sử dụng của tài sản tại doanh nghiệp."
        },
        {
          "key": "B",
          "text": "Cả 2 chiếc đều ghi nhận ngay vào Chi phí quản lý doanh nghiệp (TK 642).",
          "isCorrect": false,
          "why": "Sai. Ô tô là tài sản có giá trị lớn mang lại lợi ích dài hạn hoặc để bán, không ghi thẳng vào chi phí trong kỳ mua."
        },
        {
          "key": "C",
          "text": "Cả 2 chiếc đều ghi nhận là Hàng hóa (TK 156).",
          "isCorrect": false,
          "why": "Sai. Chiếc xe giao cho Ban giám đốc dùng để phục vụ hoạt động quản lý lâu dài chứ không phải để bán."
        },
        {
          "key": "D",
          "text": "Cả 2 chiếc đều ghi nhận là Tài sản cố định hữu hình (TK 211).",
          "isCorrect": false,
          "why": "Sai. Chiếc xe trưng bày để bán là hàng tồn kho luân chuyển ngắn hạn, không phải TSCĐ."
        }
      ],
      "conclusion": "Cùng một vật chất nhưng khác mục đích sử dụng sẽ thuộc các tài khoản khác nhau (để bán &rarr; 156; để dùng lâu dài &rarr; 211; để chế biến &rarr; 152)."
    },
    {
      "id": "s3-q5",
      "topic": "Thuế GTGT (VAT) đầu vào và đầu ra",
      "question": "Trong doanh nghiệp nộp thuế GTGT theo phương pháp khấu trừ, phát biểu nào sau đây ĐÚNG về bản chất của Thuế GTGT?",
      "options": [
        {
          "key": "A",
          "text": "Giá đã có thuế GTGT 10% là 110 triệu thì giá chưa thuế là 99 triệu.",
          "isCorrect": false,
          "why": "Sai. Giá chưa thuế = 110 / (1 + 10%) = 100 triệu đồng (không lấy 110 x 90%)."
        },
        {
          "key": "B",
          "text": "Thuế GTGT đầu vào (TK 133) là Chi phí, Thuế GTGT đầu ra (TK 3331) là Doanh thu.",
          "isCorrect": false,
          "why": "Sai. Theo phương pháp khấu trừ, thuế GTGT không làm tăng chi phí hay doanh thu của doanh nghiệp."
        },
        {
          "key": "C",
          "text": "Thuế GTGT đầu vào được khấu trừ (TK 133) là Tài sản, Thuế GTGT đầu ra phải nộp (TK 3331) là Nợ phải trả.",
          "isCorrect": true,
          "why": "Đúng. TK 133 là khoản thuế doanh nghiệp được Nhà nước khấu trừ lại (quyền lợi &rarr; Tài sản), còn TK 3331 là khoản thu hộ phải nộp Nhà nước (nghĩa vụ &rarr; Nợ phải trả)."
        },
        {
          "key": "D",
          "text": "Cả TK 133 và TK 3331 đều là Nợ phải trả.",
          "isCorrect": false,
          "why": "Sai. TK 133 là tài khoản loại 1 (Tài sản), không phải Nợ phải trả."
        }
      ],
      "conclusion": "Nhớ nhanh VAT phương pháp khấu trừ: Mua vào ghi Nợ 133 (Tài sản); Bán ra ghi Có 3331 (Nợ phải trả); Giá chưa thuế = Giá có thuế / (1 + thuế suất)."
    },
    {
      "id": "s3-q6",
      "topic": "Quy trình bán hàng và chứng từ",
      "question": "Trong quy trình bán hàng của doanh nghiệp thương mại, khi giao hàng cho khách và thu tiền qua chuyển khoản ngân hàng, bộ chứng từ tương ứng bao gồm:",
      "options": [
        {
          "key": "A",
          "text": "Phiếu nhập kho, Hóa đơn mua hàng, Giấy báo Nợ.",
          "isCorrect": false,
          "why": "Sai. Đây là bộ chứng từ của quy trình MUA hàng (nhập kho và chi tiền qua ngân hàng)."
        },
        {
          "key": "B",
          "text": "Phiếu xuất kho, Biên bản bàn giao, Hóa đơn bán hàng và Giấy báo Có.",
          "isCorrect": true,
          "why": "Đúng. Bán hàng làm giảm kho (Phiếu xuất kho), chuyển giao cho khách (Biên bản bàn giao, Hóa đơn) và nhận tiền qua ngân hàng (Giấy báo Có)."
        },
        {
          "key": "C",
          "text": "Giấy đề nghị mua hàng, Phiếu chi và Phiếu nhập kho.",
          "isCorrect": false,
          "why": "Sai. Tất cả đều là chứng từ của quy trình mua hàng và chi tiền mặt."
        },
        {
          "key": "D",
          "text": "Bảng chấm công, Phiếu chi và Giấy báo Nợ.",
          "isCorrect": false,
          "why": "Sai. Bảng chấm công thuộc quy trình tính lương, còn Phiếu chi và Giấy báo Nợ dùng cho chi tiền."
        }
      ],
      "conclusion": "Phân biệt chứng từ ngân hàng: Tiền vào tài khoản &rarr; Giấy báo Có; Tiền ra khỏi tài khoản &rarr; Giấy báo Nợ."
    },
    {
      "id": "s3-q7",
      "topic": "Nguyên giá Tài sản cố định",
      "question": "Công ty mua một máy đóng gói phục vụ sản xuất (PP khấu trừ VAT): giá mua chưa thuế 400 triệu (VAT 10%), chi phí vận chuyển 12 triệu, chi phí lắp đặt chạy thử 8 triệu. Nguyên giá TSCĐ này là:",
      "options": [
        {
          "key": "A",
          "text": "460 triệu đồng.",
          "isCorrect": false,
          "why": "Sai. Đáp án này cộng thêm 40 triệu tiền thuế GTGT được khấu trừ vào nguyên giá."
        },
        {
          "key": "B",
          "text": "412 triệu đồng.",
          "isCorrect": false,
          "why": "Sai. Thiếu 8 triệu chi phí lắp đặt, chạy thử."
        },
        {
          "key": "C",
          "text": "420 triệu đồng.",
          "isCorrect": true,
          "why": "Đúng. Nguyên giá = Giá mua chưa thuế (400) + Vận chuyển (12) + Lắp đặt chạy thử (8) = 420 triệu đồng. Thuế GTGT 10% được khấu trừ không tính vào nguyên giá."
        },
        {
          "key": "D",
          "text": "400 triệu đồng.",
          "isCorrect": false,
          "why": "Sai. Chưa cộng các chi phí trực tiếp cần thiết để đưa máy vào trạng thái sẵn sàng sử dụng."
        }
      ],
      "conclusion": "Nguyên giá TSCĐ mua sắm = Giá mua (chưa VAT khấu trừ) + Thuế không hoàn lại + Chi phí trực tiếp đưa vào trạng thái sẵn sàng sử dụng."
    },
    {
      "id": "s3-q8",
      "topic": "Phân tích BCTC - Hệ số thanh toán nhanh",
      "question": "Doanh nghiệp có Tài sản ngắn hạn 600 triệu (trong đó Hàng tồn kho 240 triệu) và Nợ ngắn hạn 300 triệu. Hệ số thanh toán nhanh của doanh nghiệp là:",
      "options": [
        {
          "key": "A",
          "text": "2,0 lần.",
          "isCorrect": false,
          "why": "Sai. 600 / 300 = 2,0 lần là Hệ số thanh toán nợ ngắn hạn (chưa loại trừ Hàng tồn kho)."
        },
        {
          "key": "B",
          "text": "2,8 lần.",
          "isCorrect": false,
          "why": "Sai. Đáp án này cộng thêm Hàng tồn kho thay vì trừ ra."
        },
        {
          "key": "C",
          "text": "0,8 lần.",
          "isCorrect": false,
          "why": "Sai. 240 / 300 = 0,8 là tỷ lệ Hàng tồn kho trên Nợ ngắn hạn, không phải hệ số thanh toán nhanh."
        },
        {
          "key": "D",
          "text": "1,2 lần.",
          "isCorrect": true,
          "why": "Đúng. Hệ số thanh toán nhanh = (TSNH - Hàng tồn kho) / Nợ ngắn hạn = (600 - 240) / 300 = 360 / 300 = 1,2 lần (&ge; 1, khả năng thanh toán tức thời tốt)."
        }
      ],
      "conclusion": "Hệ số thanh toán nhanh loại trừ Hàng tồn kho vì Hàng tồn kho có tính thanh khoản thấp nhất trong Tài sản ngắn hạn."
    },
    {
      "id": "s3-q9",
      "topic": "Phân tích BCTC - Chỉ số sinh lời (ROA, ROE, ROS)",
      "question": "Chỉ số tài chính nào đo lường trực tiếp số đồng lợi nhuận sau thuế thu được trên mỗi đồng vốn chủ sở hữu đầu tư vào doanh nghiệp?",
      "options": [
        {
          "key": "A",
          "text": "ROE (Return On Equity).",
          "isCorrect": true,
          "why": "Đúng. ROE = (Lợi nhuận sau thuế / Vốn chủ sở hữu bình quân) x 100%, phản ánh trực tiếp hiệu quả sinh lời của đồng vốn chủ sở hữu."
        },
        {
          "key": "B",
          "text": "Số vòng quay tài sản.",
          "isCorrect": false,
          "why": "Sai. Số vòng quay tài sản = Doanh thu thuần / Tài sản bình quân, đo tốc độ tạo doanh thu của tài sản."
        },
        {
          "key": "C",
          "text": "ROA (Return On Assets).",
          "isCorrect": false,
          "why": "Sai. ROA đo lường lợi nhuận sau thuế trên Tổng tài sản bình quân."
        },
        {
          "key": "D",
          "text": "ROS (Return On Sales).",
          "isCorrect": false,
          "why": "Sai. ROS đo lường tỷ suất lợi nhuận sau thuế trên Doanh thu thuần."
        }
      ],
      "conclusion": "Nhớ theo từ tiếng Anh: A = Assets (Tài sản &rarr; ROA), E = Equity (Vốn CSH &rarr; ROE), S = Sales (Doanh thu &rarr; ROS)."
    },
    {
      "id": "s3-q10",
      "topic": "Mối liên hệ giữa 4 Báo cáo tài chính",
      "question": "Thông tin về dòng tiền thực thu vào và thực chi ra phân chia theo 3 hoạt động (Kinh doanh, Đầu tư, Tài chính) được trình bày trên báo cáo nào?",
      "options": [
        {
          "key": "A",
          "text": "Bảng cân đối kế toán.",
          "isCorrect": false,
          "why": "Sai. Bảng cân đối kế toán chỉ cho biết số dư tiền tại một thời điểm (đầu kỳ và cuối kỳ), không phân tích nguyên nhân thu chi dòng tiền."
        },
        {
          "key": "B",
          "text": "Báo cáo lưu chuyển tiền tệ.",
          "isCorrect": true,
          "why": "Đúng. Báo cáo lưu chuyển tiền tệ (Mẫu B03-DN) trình bày chi tiết các luồng tiền thu và chi từ hoạt động kinh doanh, hoạt động đầu tư và hoạt động tài chính."
        },
        {
          "key": "C",
          "text": "Báo cáo kết quả hoạt động kinh doanh.",
          "isCorrect": false,
          "why": "Sai. BCKQKD lập theo cơ sở dồn tích (doanh thu và chi phí), không phản ánh dòng tiền thực thu thực chi."
        },
        {
          "key": "D",
          "text": "Bảng cân đối số phát sinh.",
          "isCorrect": false,
          "why": "Sai. Đây không phải một trong 4 Báo cáo tài chính bắt buộc."
        }
      ],
      "conclusion": "4 BCTC cơ bản: Bảng CĐKT (Tài sản/Nguồn vốn), BCKQKD (Doanh thu/Chi phí/Lãi lỗ), BCLCTT (Dòng tiền 3 hoạt động), Thuyết minh BCTC (Giải trình chi tiết)."
    },
    {
      "id": "s3-q11",
      "topic": "Sửa sổ kế toán - Phương pháp ghi bổ sung",
      "question": "Kế toán chuyển khoản trả nợ người bán 75 triệu đồng, nhưng đã ghi sổ Nợ TK 331 / Có TK 112: 57 triệu đồng (đã cộng tổng trang sổ). Để sửa sai sót này, kế toán áp dụng phương pháp nào?",
      "options": [
        {
          "key": "A",
          "text": "Phương pháp ghi bổ sung.",
          "isCorrect": true,
          "why": "Đúng. Quan hệ đối ứng tài khoản đúng nhưng số tiền ghi sổ (57 triệu) nhỏ hơn chứng từ (75 triệu), nên lập chứng từ ghi bổ sung đúng phần thiếu 18 triệu."
        },
        {
          "key": "B",
          "text": "Dùng bút xóa tẩy số 57 triệu rồi viết đè 75 triệu lên.",
          "isCorrect": false,
          "why": "Sai. Luật Kế toán nghiêm cấm tuyệt đối hành vi tẩy xóa làm mất dấu vết trên sổ kế toán."
        },
        {
          "key": "C",
          "text": "Phương pháp ghi số âm.",
          "isCorrect": false,
          "why": "Sai. Ghi số âm dùng khi sai tài khoản, ghi trùng hoặc ghi thừa số tiền lớn hơn chứng từ; trường hợp ghi thiếu chỉ cần ghi bổ sung."
        },
        {
          "key": "D",
          "text": "Phương pháp cải chính.",
          "isCorrect": false,
          "why": "Sai. Sai sót đã ảnh hưởng đến số tổng cộng cuối trang sổ nên không được dùng phương pháp gạch cải chính."
        }
      ],
      "conclusion": "Mẹo nhớ 3 cách sửa sổ: Sai chữ/chưa cộng sổ &rarr; Cải chính; Đúng TK nhưng ghi THIẾU tiền &rarr; Ghi bổ sung; Sai TK hoặc ghi THỪA tiền/trùng bút toán &rarr; Ghi số âm."
    },
    {
      "id": "s3-q12",
      "topic": "Sửa sổ kế toán - Phương pháp ghi số âm",
      "question": "Nghiệp vụ \"Mua nguyên vật liệu chưa trả tiền người bán 40 triệu\" bị kế toán định khoản nhầm thành: Nợ TK 331: 40 triệu / Có TK 152: 40 triệu. Phương pháp sửa sổ bắt buộc phải áp dụng là:",
      "options": [
        {
          "key": "A",
          "text": "Phương pháp cải chính.",
          "isCorrect": false,
          "why": "Sai. Sai sót này sai hoàn toàn quan hệ đối ứng giữa các tài khoản nên không thể sửa bằng gạch cải chính."
        },
        {
          "key": "B",
          "text": "Phương pháp ghi số âm.",
          "isCorrect": true,
          "why": "Đúng. Sai quan hệ đối ứng tài khoản bắt buộc dùng phương pháp ghi số âm (ghi mực đỏ hoặc ngoặc đơn để khử bút toán sai, rồi ghi lại bút toán đúng bằng mực thường)."
        },
        {
          "key": "C",
          "text": "Xé bỏ trang sổ cũ và chép lại từ đầu.",
          "isCorrect": false,
          "why": "Sai. Sổ kế toán có đánh số trang và đóng dấu giáp lai, nghiêm cấm xé bỏ trang sổ."
        },
        {
          "key": "D",
          "text": "Phương pháp ghi bổ sung.",
          "isCorrect": false,
          "why": "Sai. Ghi bổ sung chỉ cộng thêm tiền khi đã định khoản đúng tài khoản."
        }
      ],
      "conclusion": "Bất cứ khi nào sai tài khoản (sai quan hệ đối ứng) đều phải dùng Phương pháp ghi số âm để hủy sai và ghi lại đúng."
    },
    {
      "id": "s3-q13",
      "topic": "Thời hạn lưu trữ chứng từ kế toán",
      "question": "Theo Luật Kế toán Việt Nam, chứng từ kế toán sử dụng TRỰC TIẾP để ghi sổ kế toán và lập Báo cáo tài chính phải được lưu trữ tối thiểu bao nhiêu năm?",
      "options": [
        {
          "key": "A",
          "text": "Tối thiểu 10 năm.",
          "isCorrect": true,
          "why": "Đúng. Chứng từ dùng trực tiếp ghi sổ kế toán, sổ kế toán tổng hợp/chi tiết và BCTC năm bắt buộc lưu trữ tối thiểu 10 năm."
        },
        {
          "key": "B",
          "text": "Tối thiểu 5 năm.",
          "isCorrect": false,
          "why": "Sai. Mốc 5 năm áp dụng cho tài liệu quản lý điều hành không dùng trực tiếp để ghi sổ kế toán và lập BCTC."
        },
        {
          "key": "C",
          "text": "Chỉ cần lưu trữ đến khi kết thúc năm tài chính.",
          "isCorrect": false,
          "why": "Sai. Hủy bỏ tài liệu kế toán trước thời hạn lưu trữ là hành vi bị Luật Kế toán nghiêm cấm."
        },
        {
          "key": "D",
          "text": "Tối thiểu 3 năm.",
          "isCorrect": false,
          "why": "Sai. Luật Kế toán không có mốc lưu trữ 3 năm."
        }
      ],
      "conclusion": "3 mốc lưu trữ tài liệu kế toán: 5 năm (quản lý, không trực tiếp ghi sổ) &bull; 10 năm (trực tiếp ghi sổ, sổ kế toán, BCTC) &bull; Vĩnh viễn (tính sử liệu)."
    },
    {
      "id": "s3-q14",
      "topic": "Kiểm kê tài sản",
      "question": "Trong công tác kiểm kê tài sản tại doanh nghiệp, bộ phận nào chịu trách nhiệm chỉ đạo về mặt nghiệp vụ (lập kế hoạch, khóa sổ, hướng dẫn kiểm kê và điều chỉnh chênh lệch)?",
      "options": [
        {
          "key": "A",
          "text": "Thủ kho và thủ quỹ tự kiểm kê một mình.",
          "isCorrect": false,
          "why": "Sai. Thủ kho/thủ quỹ là người trực tiếp quản lý tài sản, không được tự kiểm kê một mình để tránh gian lận và bảo đảm tính khách quan."
        },
        {
          "key": "B",
          "text": "Bộ phận kế toán.",
          "isCorrect": true,
          "why": "Đúng. Thủ trưởng đơn vị là Trưởng ban kiểm kê chỉ đạo chung, nhưng Bộ phận kế toán là thành viên chủ chốt chỉ đạo về mặt nghiệp vụ trước, trong và sau kiểm kê."
        },
        {
          "key": "C",
          "text": "Bộ phận kinh doanh.",
          "isCorrect": false,
          "why": "Sai. Bộ phận kinh doanh phụ trách bán hàng, không chịu trách nhiệm nghiệp vụ kiểm kê kế toán."
        },
        {
          "key": "D",
          "text": "Cơ quan thuế địa phương.",
          "isCorrect": false,
          "why": "Sai. Kiểm kê tài sản định kỳ là trách nhiệm nội bộ của đơn vị kế toán."
        }
      ],
      "conclusion": "Kiểm kê là phương pháp đối chiếu tài sản thực tế với sổ sách; Kế toán chỉ đạo nghiệp vụ và căn cứ Biên bản kiểm kê, Biên bản xử lý để điều chỉnh sổ."
    },
    {
      "id": "s3-q15",
      "topic": "Hệ thống pháp lý kế toán Việt Nam",
      "question": "Theo hệ thống văn bản pháp lý kế toán Việt Nam hiện hành, chế độ kế toán doanh nghiệp áp dụng cho doanh nghiệp vừa và nhỏ được ban hành theo văn bản nào?",
      "options": [
        {
          "key": "A",
          "text": "Thông tư 107/2017/TT-BTC.",
          "isCorrect": false,
          "why": "Sai. Thông tư 107/2017/TT-BTC áp dụng cho các đơn vị hành chính, sự nghiệp."
        },
        {
          "key": "B",
          "text": "Thông tư 210/2014/TT-BTC.",
          "isCorrect": false,
          "why": "Sai. Thông tư 210/2014/TT-BTC hướng dẫn kế toán áp dụng đối với công ty chứng khoán."
        },
        {
          "key": "C",
          "text": "Thông tư 133/2017/TT-BTC.",
          "isCorrect": true,
          "why": "Đúng. Thông tư 133/2017/TT-BTC hướng dẫn Chế độ kế toán dành riêng cho doanh nghiệp nhỏ và vừa tại Việt Nam."
        },
        {
          "key": "D",
          "text": "Thông tư 200/2014/TT-BTC.",
          "isCorrect": false,
          "why": "Sai. Thông tư 200/2014/TT-BTC là chế độ kế toán áp dụng chung cho mọi doanh nghiệp (chủ yếu là doanh nghiệp lớn)."
        }
      ],
      "conclusion": "Tháp pháp lý kế toán VN: Luật Kế toán &rarr; 26 Chuẩn mực kế toán (VAS) &rarr; Chế độ kế toán (TT 200 cho DN lớn, TT 133 cho DN vừa và nhỏ)."
    }
  ]
};
