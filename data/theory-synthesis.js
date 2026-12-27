window.THEORY_OUTLINE = {
  id: 'outline',
  title: 'Đề cương ôn tập trọng tâm (Theo File Yêu Cầu.docx)',
  subtitle: 'Checklist ôn thi từ Chương I đến Chương VI bám sát từng gạch đầu dòng trong File Yêu Cầu.docx, bổ sung bài tập tự luận mẫu về tính giá nhập kho và sửa sổ kế toán.',
  chapters: [
    {
      id: 'ol-c1',
      title: 'Chương I: Khái niệm, Phân loại, Nguyên tắc và Đạo đức nghề nghiệp',
      html: `
        <ul>
          <li><strong>Khái niệm kế toán (3 khía cạnh):</strong> Quá trình thu thập/đo lường/ghi chép/cung cấp thông tin; Hệ thống thông tin ngôn ngữ kinh doanh; Quy định tại Luật Kế toán (3 thước đo: giá trị, hiện vật, thời gian lao động).</li>
          <li><strong>Kế toán Tài chính vs Kế toán Quản trị:</strong> Giống nhau ở chỗ cùng dùng chung dữ liệu kế toán ban đầu và phản ánh trách nhiệm quản lý. Khác nhau ở đối tượng sử dụng (ngoài vs trong), tính pháp lệnh (bắt buộc vs không bắt buộc), kỳ báo cáo (định kỳ vs thường xuyên) và hướng thời gian (quá khứ vs tương lai).</li>
          <li><strong>Giả định và Nguyên tắc:</strong> 4 giả định (Thực thể kinh doanh, Đơn vị tiền tệ, Kỳ kế toán, Hoạt động liên tục) và 7 nguyên tắc trọng tâm (Cơ sở dồn tích, Giá gốc, Phù hợp, Nhất quán, Thận trọng, Trọng yếu, Khách quan).</li>
          <li><strong>Điều kiện Ngắn hạn / Dài hạn:</strong> Mốc ranh giới là <strong>12 tháng</strong> (hoặc 1 chu kỳ kinh doanh bình thường). Tài sản thu hồi/sử dụng &le; 12 tháng là Ngắn hạn, &gt; 12 tháng là Dài hạn. Nợ đáo hạn &le; 12 tháng là Nợ ngắn hạn, &gt; 12 tháng là Nợ dài hạn.</li>
          <li><strong>5 nguyên tắc đạo đức nghề nghiệp:</strong> Chính trực, Khách quan, Năng lực chuyên môn và tính thận trọng, Bảo mật, Tư cách nghề nghiệp.</li>
        </ul>
      `
    },
    {
      id: 'ol-c2',
      title: 'Chương II & III: Phương trình, Chữ T, Định khoản, Điều chỉnh & Kết chuyển',
      html: `
        <ul>
          <li><strong>Phương trình kế toán:</strong> Tài sản = Nợ phải trả + Vốn chủ sở hữu. Mở rộng: Tài sản = Nợ phải trả + Vốn góp CSH + Doanh thu - Chi phí.</li>
          <li><strong>Kết cấu chữ T:</strong> Tài sản (Loại 1, 2) và Chi phí (Loại 6, 8) tăng ghi Nợ, giảm ghi Có. Nguồn vốn (Loại 3, 4) và Doanh thu (Loại 5, 7) tăng ghi Có, giảm ghi Nợ. Riêng TK 214 (Hao mòn TSCĐ) và TK 521 (Giảm trừ doanh thu) có kết cấu ngược lại nhóm của chúng.</li>
          <li><strong>Tình huống nhận diện nguyên tắc kế toán:</strong>
            <ul>
              <li>Bán hàng tháng 3 nhưng tháng 4 khách mới trả tiền, vẫn ghi doanh thu tháng 3 &rarr; <strong>Cơ sở dồn tích</strong>.</li>
              <li>Ghi nhận doanh thu bán hàng đồng thời ghi nhận giá vốn hàng bán trong cùng kỳ &rarr; <strong>Nguyên tắc Phù hợp</strong>.</li>
              <li>Mua đất 2 tỷ, giá thị trường tăng lên 3 tỷ nhưng sổ sách vẫn giữ 2 tỷ &rarr; <strong>Nguyên tắc Giá gốc</strong>.</li>
              <li>Lập dự phòng giảm giá hàng tồn kho khi giá thị trường giảm thấp hơn giá gốc, nhưng không ghi lãi khi giá thị trường tăng &rarr; <strong>Nguyên tắc Thận trọng</strong>.</li>
            </ul>
          </li>
          <li><strong>Thuế TNDN:</strong> LNTT = Tổng DT - Tổng CP; Chi phí thuế TNDN (TK 821) = LNTT &times; 20% (nếu có lãi); LNST = LNTT - Thuế TNDN.</li>
          <li><strong>4 nhóm bút toán điều chỉnh:</strong> Khấu hao TSCĐ (Nợ 641, 642 / Có 214), Phân bổ chi phí trả trước (Nợ 641, 642 / Có 242), Chi phí phải trả (Nợ 641, 642 / Có 334, 335), Phân bổ doanh thu chưa thực hiện (Nợ 3387 / Có 511).</li>
        </ul>
      `
    },
    {
      id: 'ol-c4',
      title: 'Chương IV: Doanh nghiệp thương mại & Dạng bài tự luận mẫu',
      html: `
        <h3>1. Bài tập mẫu 1: Tính giá gốc nhập kho (Theo nguyên tắc Giá gốc)</h3>
        <p><strong>Đề bài mẫu:</strong> Công ty thương mại Minh Anh (nộp thuế GTGT theo phương pháp khấu trừ) mua 400 cái máy lọc không khí với giá mua chưa thuế 3.000.000đ/cái, thuế GTGT 10%. Chi phí vận chuyển về kho chưa thuế 8.000.000đ (VAT 10%). Do mua số lượng lớn, công ty được chiết khấu thương mại 2% trên giá mua chưa thuế. Hãy tính tổng giá gốc nhập kho và đơn giá nhập kho 1 chiếc.</p>
        <div class="tutor-note">
          <p><strong>Lời giải từng bước:</strong></p>
          <p>1. Giá mua chưa thuế: 400 &times; 3.000.000 = 1.200.000.000 đ.</p>
          <p>2. Chiết khấu thương mại được hưởng (trừ ra): 2% &times; 1.200.000.000 = 24.000.000 đ.</p>
          <p>3. Chi phí vận chuyển (cộng vào): 8.000.000 đ. (Thuế GTGT 10% được khấu trừ ghi vào TK 133, không tính vào giá gốc).</p>
          <p>4. <strong>Tổng giá gốc nhập kho</strong> = 1.200.000.000 - 24.000.000 + 8.000.000 = <strong>1.184.000.000 đ</strong>.</p>
          <p>5. <strong>Đơn giá nhập kho</strong> = 1.184.000.000 / 400 = <strong>2.960.000 đ/cái</strong>.</p>
        </div>

        <h3>2. Bài tập mẫu 2: Sửa sổ kế toán (Tương tự Bài tập 1 tự luận trang 266 giáo trình)</h3>
        <p><strong>Đề bài mẫu:</strong> Kiểm tra và sửa các bút toán kế toán đã ghi sai sau đây (giả sử đã cộng tổng trang sổ):</p>
        <ol>
          <li><em>Chi tiền gửi ngân hàng trả nợ người bán 85.000.000đ.</em> Kế toán ghi: Nợ TK 331 / Có TK 112: 58.000.000đ.<br>
          <strong>Cách sửa (Phương pháp ghi bổ sung):</strong> Đúng tài khoản nhưng ghi thiếu 27.000.000đ. Lập chứng từ ghi sổ bổ sung: <strong>Nợ TK 331: 27.000.000 / Có TK 112: 27.000.000</strong>.</li>
          <li><em>Mua hàng hóa nhập kho chưa trả tiền người bán 60.000.000đ.</em> Kế toán ghi: Nợ TK 331 / Có TK 156: 60.000.000đ.<br>
          <strong>Cách sửa (Phương pháp ghi số âm):</strong> Sai quan hệ đối ứng tài khoản. Bước 1 (ghi âm hủy bút toán sai): Nợ TK 331 (60.000.000) / Có TK 156 (60.000.000). Bước 2 (ghi lại bút toán đúng): <strong>Nợ TK 156: 60.000.000 / Có TK 331: 60.000.000</strong>.</li>
          <li><em>Mua công cụ dụng cụ trả bằng tiền mặt 18.000.000đ.</em> Kế toán ghi: Nợ TK 153 / Có TK 111: 28.000.000đ.<br>
          <strong>Cách sửa (Phương pháp ghi số âm):</strong> Đúng tài khoản nhưng ghi thừa 10.000.000đ sau khi cộng sổ. Ghi âm phần chênh lệch (hoặc ghi âm hủy 28.000.000 rồi ghi lại đúng 18.000.000): <strong>Nợ TK 153 (10.000.000) / Có TK 111 (10.000.000)</strong>.</li>
        </ol>
      `
    },
    {
      id: 'ol-c56',
      title: 'Chương V & VI: Báo cáo tài chính, Chỉ số & Luật Kế toán (tr. 313-316)',
      html: `
        <ul>
          <li><strong>4 Báo cáo tài chính:</strong> Bảng CĐKT (tình hình TS &amp; NV tại một thời điểm), BCKQKD (DT, CP, LN trong một thời kỳ), BCLCTT (dòng tiền thu chi từ 3 hoạt động: Kinh doanh, Đầu tư, Tài chính), Thuyết minh BCTC (giải trình chi tiết chính sách và số liệu).</li>
          <li><strong>6 Chỉ số tài chính:</strong> Thanh toán nợ ngắn hạn, Thanh toán nhanh, ROA, ROE, ROS, Số vòng quay tài sản.</li>
          <li><strong>Nội dung cốt lõi trang 313-316 Giáo trình (Luật Kế toán):</strong> Quy định về chữ số Ả Rập (Điều 12), Kỳ kế toán tháng/quý/năm và quy tắc gộp kỳ &lt; 90 ngày không quá 15 tháng (Điều 13), 9 nhóm hành vi bị nghiêm cấm (Điều 14), Giá trị pháp lý của tài liệu kế toán (Điều 15) và Trách nhiệm quản lý, cung cấp thông tin trung thực minh bạch (Điều 16).</li>
        </ul>
      `
    }
  ]
};

window.THEORY_SYNTHESIS = {
  id: 'synthesis',
  title: 'Tổng kết tổng hợp từ tất cả các nguồn',
  subtitle: 'Bản tổng hợp hệ thống hóa toàn bộ kiến thức Nguyên Lý Kế Toán từ Nguồn 1 (Giáo trình Nguyễn Khắc Hùng), Nguồn 2 (Bài giảng Cô Châu - HUIT) và Đề cương ôn tập, giúp người học nhìn rõ bức tranh toàn cảnh trước khi làm trắc nghiệm.',
  chapters: [
    {
      id: 'syn-1',
      title: '1. Bản đồ tư duy: Từ Nghiệp vụ kinh tế đến Báo cáo tài chính',
      html: `
        <p>Khi gộp tất cả các nguồn lại, toàn bộ môn Nguyên Lý Kế Toán thực chất xoay quanh một dòng chảy duy nhất gọi là <strong>Chu trình kế toán</strong>:</p>
        <div class="formula-box">Nghiệp vụ kinh tế phát sinh &rarr; Chứng từ kế toán &rarr; Định khoản &amp; Sổ Nhật ký chung &rarr; Sổ Cái &amp; Sổ chi tiết &rarr; Bút toán điều chỉnh &amp; Kết chuyển (TK 911) &rarr; Bảng cân đối tài khoản &rarr; 4 Báo cáo tài chính</div>
        <div class="tutor-note">
          <p><strong>Góc nhìn gia sư:</strong> Mọi bài tập định khoản, chữ T, tính giá xuất kho hay lập báo cáo đều chỉ là một mắt xích trong chuỗi trên. Nếu nắm chắc (1) Tài khoản thuộc loại nào, (2) Quy tắc Nợ/Có và (3) Nguyên tắc kế toán chi phối, người học có thể giải quyết hầu hết các câu hỏi lý thuyết lẫn bài tập tính toán.</p>
        </div>
      `
    },
    {
      id: 'syn-2',
      title: '2. Bảng vàng Quy tắc Nợ / Có của Hệ thống tài khoản (TT 200)',
      html: `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Loại TK</th>
                <th>Nhóm đối tượng</th>
                <th>Phát sinh Tăng</th>
                <th>Phát sinh Giảm</th>
                <th>Số dư cuối kỳ</th>
                <th>Lên báo cáo nào?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Loại 1, 2</strong></td>
                <td>Tài sản (111, 112, 131, 133, 152, 156, 211, 242...)</td>
                <td>Bên Nợ</td>
                <td>Bên Có</td>
                <td>Bên Nợ</td>
                <td>Bảng CĐKT</td>
              </tr>
              <tr>
                <td><strong>Loại 3, 4</strong></td>
                <td>Nguồn vốn (331, 333, 334, 341, 3387, 411, 421...)</td>
                <td>Bên Có</td>
                <td>Bên Nợ</td>
                <td>Bên Có</td>
                <td>Bảng CĐKT</td>
              </tr>
              <tr>
                <td><strong>Loại 5, 7</strong></td>
                <td>Doanh thu &amp; Thu nhập (511, 515, 711)</td>
                <td>Bên Có</td>
                <td>Bên Nợ</td>
                <td>Không có số dư</td>
                <td>Báo cáo KQKD</td>
              </tr>
              <tr>
                <td><strong>Loại 6, 8</strong></td>
                <td>Chi phí (632, 635, 641, 642, 811, 821)</td>
                <td>Bên Nợ</td>
                <td>Bên Có</td>
                <td>Không có số dư</td>
                <td>Báo cáo KQKD</td>
              </tr>
              <tr>
                <td><strong>Loại 9</strong></td>
                <td>Xác định KQKD (911)</td>
                <td colspan="2">Nợ: Kết chuyển chi phí &amp; Lãi | Có: Kết chuyển doanh thu &amp; Lỗ</td>
                <td>Không có số dư</td>
                <td>Trung gian lập BCKQKD</td>
              </tr>
              <tr>
                <td><strong>Đặc biệt</strong></td>
                <td>TK 214 (Hao mòn TSCĐ) &amp; TK 229 (Dự phòng)</td>
                <td>Bên Có</td>
                <td>Bên Nợ</td>
                <td>Bên Có (ghi âm trên TS)</td>
                <td>Bảng CĐKT (điều chỉnh giảm TS)</td>
              </tr>
              <tr>
                <td><strong>Đặc biệt</strong></td>
                <td>TK 521 (Các khoản giảm trừ doanh thu)</td>
                <td>Bên Nợ</td>
                <td>Bên Có</td>
                <td>Không có số dư</td>
                <td>Giảm trừ trên BCKQKD</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 'syn-3',
      title: '3. Tổng hợp Công thức tính toán cốt lõi cần thuộc',
      html: `
        <ul>
          <li><strong>Phương trình kế toán mở rộng:</strong> Tài sản = Nợ phải trả + Vốn góp CSH + Doanh thu - Chi phí.</li>
          <li><strong>Giá gốc nhập kho hàng hóa:</strong> Giá mua chưa VAT (nếu khấu trừ) + Thuế không hoàn lại + Chi phí thu mua - Chiết khấu thương mại, giảm giá, hàng trả lại.</li>
          <li><strong>Đơn giá bình quân gia quyền:</strong> (Trị giá tồn đầu kỳ + Trị giá nhập trong kỳ) / (Số lượng tồn đầu kỳ + Số lượng nhập trong kỳ).</li>
          <li><strong>Giá xuất kho (Kiểm kê định kỳ):</strong> Tồn đầu kỳ + Nhập trong kỳ - Tồn cuối kỳ.</li>
          <li><strong>Thuế GTGT:</strong> Giá chưa thuế = Giá đã có thuế / (1 + Thuế suất).</li>
          <li><strong>Lợi nhuận &amp; Thuế TNDN:</strong> LNTT = Tổng Doanh thu - Tổng Chi phí; Thuế TNDN = LNTT &times; Thuế suất (20%); LNST = LNTT - Thuế TNDN.</li>
          <li><strong>Khấu hao đường thẳng:</strong> Mức KH năm = Nguyên giá / Số năm sử dụng; Mức KH tháng = Mức KH năm / 12.</li>
          <li><strong>Phân tích tài chính:</strong>
            <ul>
              <li>Thanh toán nợ ngắn hạn = TSNH / Nợ ngắn hạn (&ge; 1 là đạt).</li>
              <li>Thanh toán nhanh = (TSNH - Hàng tồn kho) / Nợ ngắn hạn = (Tiền + Đầu tư NH + Phải thu) / Nợ ngắn hạn.</li>
              <li>ROA = LNST / Tổng tài sản bình quân; ROE = LNST / VCSH bình quân; ROS = LNST / Doanh thu thuần; Vòng quay TS = Doanh thu thuần / Tổng tài sản bình quân.</li>
            </ul>
          </li>
        </ul>
      `
    },
    {
      id: 'syn-4',
      title: '4. Đối chiếu điểm bổ sung giữa Nguồn 1 và Nguồn 2',
      html: `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Chủ đề</th>
                <th>Điểm mạnh của Nguồn 1 (Giáo trình Nguyễn Khắc Hùng)</th>
                <th>Điểm mạnh của Nguồn 2 (Bài giảng Cô Châu - HUIT)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Pháp lý &amp; Chế độ</strong></td>
                <td>Trích dẫn chi tiết Luật Kế toán (các Điều 8-16), danh mục 26 Chuẩn mực kế toán, phân loại chứng từ và kiểm kê đầy đủ.</td>
                <td>Cập nhật chế độ kế toán hiện hành (Thông tư 200/2014, Thông tư 133/2017) và bổ sung 5 nguyên tắc đạo đức nghề nghiệp.</td>
              </tr>
              <tr>
                <td><strong>Thực hành ghi sổ</strong></td>
                <td>Phân tích sâu 5 hình thức sổ kế toán và ví dụ chi tiết 3 phương pháp sửa sổ (Cải chính, Ghi bổ sung, Ghi số âm).</td>
                <td>Xây dựng chuỗi bài tập xuyên suốt Công ty Hoa Bình Minh từ Chương 2 sang Chương 3, làm rõ 4 nhóm bút toán điều chỉnh và kết chuyển TK 911.</td>
              </tr>
              <tr>
                <td><strong>Thương mại &amp; Phân tích</strong></td>
                <td>Đi sâu tính giá TSCĐ, chứng khoán, ngoại tệ và 2 phương pháp kế toán hàng tồn kho (Kê khai thường xuyên và Kiểm kê định kỳ).</td>
                <td>Trình bày rõ quy trình mua/bán hàng thương mại kèm chứng từ, hạch toán thuế GTGT (133/3331) và 6 chỉ số phân tích BCTC thực tế.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};
