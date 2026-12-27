window.THEORY_SOURCE_1 = {
  id: 'source1',
  title: 'Nguồn 1: Giáo trình Nguyên Lý Kế Toán (PGS.TS. Nguyễn Khắc Hùng)',
  subtitle: 'Tổng kết trọng tâm 8 chương và phụ lục Luật Kế toán từ Giáo trình Nguyên Lý Kế Toán của PGS.TS. Nguyễn Khắc Hùng (Chủ biên), diễn giải khách quan cho người mới bắt đầu.',
  chapters: [
    {
      id: 's1-c1',
      title: 'Chương 1: Một số vấn đề chung của kế toán',
      html: `
        <h3>1. Kế toán là gì và phục vụ ai?</h3>
        <p>Theo Luật Kế toán, kế toán là việc <strong>thu thập, xử lý, kiểm tra, phân tích và cung cấp thông tin kinh tế, tài chính</strong> dưới hình thức giá trị, hiện vật và thời gian lao động. Nói dễ hiểu cho người mới bắt đầu, kế toán đóng vai trò như một hệ thống ghi chép có quy chuẩn giúp mọi bên liên quan nhìn thấy rõ tình hình tiền bạc, tài sản và kết quả làm ăn của một tổ chức.</p>
        <ul>
          <li><strong>Đối tượng sử dụng bên trong:</strong> Ban giám đốc, các nhà quản trị dùng số liệu để điều hành, kiểm soát chi phí và lập kế hoạch.</li>
          <li><strong>Đối tượng sử dụng bên ngoài:</strong> Nhà đầu tư (xem có nên góp vốn không), chủ nợ/ngân hàng (xem doanh nghiệp có đủ khả năng trả nợ không), cơ quan thuế và Nhà nước (kiểm tra nghĩa vụ thuế và tuân thủ pháp luật).</li>
        </ul>

        <h3>2. Đối tượng nghiên cứu của kế toán</h3>
        <p>Kế toán không theo dõi mọi thứ một cách rời rạc mà tập trung vào <strong>vốn kinh doanh</strong> dưới hai mặt và sự vận động của nó:</p>
        <ul>
          <li><strong>Tài sản (mặt hiện hữu của vốn):</strong> Toàn bộ nguồn lực doanh nghiệp đang nắm giữ và kiểm soát, gồm <strong>Tài sản ngắn hạn</strong> (luân chuyển, thu hồi trong vòng 1 năm như tiền mặt, tiền gửi ngân hàng, hàng tồn kho, phải thu khách hàng) và <strong>Tài sản dài hạn</strong> (sử dụng trên 1 năm như máy móc, nhà xưởng, quyền sử dụng đất).</li>
          <li><strong>Nguồn vốn (nguồn gốc hình thành tài sản):</strong> Gồm <strong>Nợ phải trả</strong> (vốn đi vay, mua chịu, thuế phải nộp, lương phải trả) và <strong>Vốn chủ sở hữu</strong> (vốn góp ban đầu của chủ sở hữu, lợi nhuận chưa phân phối, các quỹ doanh nghiệp).</li>
          <li><strong>Sự vận động của vốn:</strong> Quá trình chuyển hóa liên tục từ tiền sang vật tư, sản xuất ra sản phẩm, bán hàng thu tiền và xác định lãi hoặc lỗ.</li>
        </ul>
        <div class="formula-box">Tổng Tài sản = Tổng Nguồn vốn = Nợ phải trả + Vốn chủ sở hữu</div>

        <h3>3. Sáu yêu cầu và các nguyên tắc kế toán cơ bản</h3>
        <p>Thông tin kế toán phải đạt 6 yêu cầu: <strong>Đầy đủ, Kịp thời, Rõ ràng dễ hiểu, Trung thực, Liên tục và Có thể so sánh</strong>. Để bảo đảm điều đó, kế toán tuân thủ các nguyên tắc nền tảng:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nguyên tắc</th>
                <th>Nội dung cốt lõi dễ hiểu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cơ sở dồn tích</strong></td>
                <td>Ghi sổ ngay tại thời điểm nghiệp vụ kinh tế phát sinh, không chờ đến lúc thực sự thu tiền hay chi tiền.</td>
              </tr>
              <tr>
                <td><strong>Hoạt động liên tục</strong></td>
                <td>Giả định doanh nghiệp sẽ tiếp tục hoạt động bình thường trong tương lai gần, không giải thể hay thu hẹp đột ngột.</td>
              </tr>
              <tr>
                <td><strong>Giá gốc</strong></td>
                <td>Tài sản được ghi nhận theo đúng số tiền đã chi ra (hoặc phải trả) để có được tài sản đó, không tự ý điều chỉnh theo giá thị trường tăng lên.</td>
              </tr>
              <tr>
                <td><strong>Phù hợp</strong></td>
                <td>Khi ghi nhận một khoản doanh thu thì phải ghi nhận đồng thời khoản chi phí tương ứng tạo ra doanh thu đó trong cùng kỳ.</td>
              </tr>
              <tr>
                <td><strong>Nhất quán</strong></td>
                <td>Chính sách và phương pháp kế toán đã chọn phải áp dụng thống nhất ít nhất trong một kỳ kế toán năm; nếu thay đổi phải giải trình.</td>
              </tr>
              <tr>
                <td><strong>Thận trọng</strong></td>
                <td>Không đánh giá cao hơn giá trị thực tế của tài sản và thu nhập; không đánh giá thấp hơn giá trị thực tế của nợ phải trả và chi phí. Thừa nhận lỗ dự kiến nhưng không ghi trước lãi chưa chắc chắn.</td>
              </tr>
              <tr>
                <td><strong>Trọng yếu</strong></td>
                <td>Tập trung phản ánh chính xác những thông tin mà nếu thiếu hoặc sai sẽ làm thay đổi quyết định của người đọc báo cáo tài chính.</td>
              </tr>
              <tr>
                <td><strong>Khách quan &amp; Công khai</strong></td>
                <td>Số liệu phải có bằng chứng kiểm tra được (chứng từ); báo cáo tài chính năm phải công khai đúng quy định, không che giấu sự kiện quan trọng.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>4. Quy định về đơn vị tính, chữ viết, chữ số và kỳ kế toán</h3>
        <ul>
          <li><strong>Đơn vị tính:</strong> Đơn vị tiền tệ là Đồng Việt Nam (VND); ngoài ra còn dùng đơn vị hiện vật (kg, cái, mét) và thời gian lao động (ngày công, giờ công) trong kế toán chi tiết.</li>
          <li><strong>Chữ viết và chữ số:</strong> Tiếng Việt và chữ số Ả Rập (0 đến 9). Dùng dấu chấm (.) phân cách hàng nghìn, triệu, tỷ và dấu phẩy (,) cho phần thập phân.</li>
          <li><strong>Kỳ kế toán:</strong> Gồm kỳ tháng (1 tháng), kỳ quý (3 tháng) và kỳ năm (12 tháng, thường từ 01/01 đến 31/12). Kỳ năm đầu tiên hoặc cuối cùng nếu ngắn hơn 90 ngày được phép gộp với kỳ liền kề, nhưng tổng thời gian không quá 15 tháng.</li>
        </ul>

        <h3>5. Phân biệt Kế toán Tài chính và Kế toán Quản trị</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th>Kế toán Tài chính</th>
                <th>Kế toán Quản trị</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Đối tượng phục vụ</strong></td>
                <td>Chủ yếu các bên bên ngoài doanh nghiệp (nhà đầu tư, ngân hàng, thuế) và lãnh đạo chung.</td>
                <td>Các nhà quản trị bên trong nội bộ doanh nghiệp.</td>
              </tr>
              <tr>
                <td><strong>Đặc điểm thông tin</strong></td>
                <td>Phản ánh quá khứ, bắt buộc tuân thủ chuẩn mực, biểu hiện bằng tiền.</td>
                <td>Hướng về tương lai, xử lý linh hoạt nhanh chóng, dùng cả giá trị và hiện vật.</td>
              </tr>
              <tr>
                <td><strong>Phạm vi &amp; Kỳ báo cáo</strong></td>
                <td>Toàn doanh nghiệp; lập định kỳ (tháng, quý, năm).</td>
                <td>Từng bộ phận, từng khâu công việc; lập thường xuyên theo yêu cầu.</td>
              </tr>
              <tr>
                <td><strong>Tính pháp lệnh</strong></td>
                <td>Có tính pháp lệnh bắt buộc.</td>
                <td>Không có tính pháp lệnh.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 's1-c2',
      title: 'Chương 2: Hệ thống Báo cáo tài chính',
      html: `
        <p>Báo cáo tài chính là bức tranh tổng hợp số liệu từ sổ kế toán theo biểu mẫu thống nhất của Nhà nước, gồm 4 báo cáo chính: <strong>Bảng cân đối kế toán (B01-DN)</strong>, <strong>Báo cáo kết quả hoạt động kinh doanh (B02-DN)</strong>, <strong>Báo cáo lưu chuyển tiền tệ (B03-DN)</strong> và <strong>Thuyết minh BCTC (B09-DN)</strong>.</p>

        <h3>1. Bảng cân đối kế toán và 4 trường hợp biến động cân bằng</h3>
        <p>Bảng cân đối kế toán phản ánh toàn bộ Tài sản và Nguồn vốn tại <strong>một thời điểm nhất định</strong> (ví dụ ngày 31/12). Dù nghiệp vụ kinh tế phát sinh đa dạng thế nào, chúng chỉ rơi vào đúng 4 trường hợp sau và <strong>Tổng Tài sản luôn bằng Tổng Nguồn vốn</strong>:</p>
        <ol>
          <li><strong>Một tài sản tăng, một tài sản khác giảm cùng lượng:</strong> Ví dụ rút tiền gửi ngân hàng nhập quỹ tiền mặt 40 triệu. Tổng tài sản không đổi.</li>
          <li><strong>Một nguồn vốn tăng, một nguồn vốn khác giảm cùng lượng:</strong> Ví dụ vay ngắn hạn trả nợ người bán 50 triệu. Tổng nguồn vốn không đổi.</li>
          <li><strong>Một tài sản tăng, một nguồn vốn tăng cùng lượng:</strong> Ví dụ vay ngắn hạn mua hàng hóa 30 triệu. Tổng tài sản và tổng nguồn vốn cùng tăng thêm 30 triệu.</li>
          <li><strong>Một tài sản giảm, một nguồn vốn giảm cùng lượng:</strong> Ví dụ chuyển khoản trả nợ vay ngắn hạn 20 triệu. Tổng tài sản và tổng nguồn vốn cùng giảm đi 20 triệu.</li>
        </ol>

        <h3>2. Báo cáo kết quả hoạt động kinh doanh &amp; Báo cáo lưu chuyển tiền tệ</h3>
        <ul>
          <li><strong>Báo cáo kết quả hoạt động kinh doanh:</strong> Phản ánh kết quả trong <strong>một thời kỳ</strong> (tháng, quý, năm) bằng cách đối chiếu Doanh thu và Chi phí để xác định Lợi nhuận gộp, Lợi nhuận thuần từ hoạt động kinh doanh, Lợi nhuận trước thuế và Lợi nhuận sau thuế.</li>
          <li><strong>Báo cáo lưu chuyển tiền tệ:</strong> Theo dõi dòng tiền thực thu vào và thực chi ra trong kỳ (lập theo phương pháp trực tiếp hoặc gián tiếp). Trên báo cáo này, dòng tiền chi ra được ghi trong ngoặc đơn (số âm).</li>
        </ul>
        <div class="formula-box">Số dư tiền cuối kỳ = Số dư tiền đầu kỳ + Lưu chuyển tiền thuần trong kỳ</div>
      `
    },
    {
      id: 's1-c3',
      title: 'Chương 3: Tài khoản và Ghi sổ kép',
      html: `
        <h3>1. Tài khoản kế toán và mô hình chữ T</h3>
        <p>Mỗi đối tượng kế toán (như Tiền mặt, Hàng hóa, Phải trả người bán) được mở một <strong>Tài khoản kế toán</strong> để theo dõi tăng và giảm thường xuyên. Trong học tập, tài khoản được vẽ dạng chữ T gồm hai bên quy ước: <strong>bên trái là Bên Nợ</strong>, <strong>bên phải là Bên Có</strong>.</p>
        <div class="tutor-note">
          <p><strong>Lưu ý quan trọng cho người mới:</strong> Từ "Nợ" và "Có" trong kế toán chỉ là quy ước vị trí (trái và phải), không mang nghĩa "mắc nợ" hay "có tiền" như đời thường.</p>
        </div>

        <div class="t-grid">
          <div class="t-account">
            <div class="t-account-title">TK Tài sản (Loại 1, 2)</div>
            <div class="t-account-cols">
              <div class="t-col-left">
                <div class="t-side-head">Bên Nợ</div>
                <div>Số dư đầu kỳ</div>
                <div>Phát sinh TĂNG</div>
                <div>Số dư cuối kỳ</div>
              </div>
              <div class="t-col-right">
                <div class="t-side-head">Bên Có</div>
                <div>Phát sinh GIẢM</div>
              </div>
            </div>
          </div>
          <div class="t-account">
            <div class="t-account-title">TK Nguồn vốn (Loại 3, 4)</div>
            <div class="t-account-cols">
              <div class="t-col-left">
                <div class="t-side-head">Bên Nợ</div>
                <div>Phát sinh GIẢM</div>
              </div>
              <div class="t-col-right">
                <div class="t-side-head">Bên Có</div>
                <div>Số dư đầu kỳ</div>
                <div>Phát sinh TĂNG</div>
                <div>Số dư cuối kỳ</div>
              </div>
            </div>
          </div>
          <div class="t-account">
            <div class="t-account-title">TK Doanh thu (Loại 5, 7)</div>
            <div class="t-account-cols">
              <div class="t-col-left">
                <div class="t-side-head">Bên Nợ</div>
                <div>Giảm trừ &amp; Kết chuyển sang 911</div>
                <div>(Không có số dư)</div>
              </div>
              <div class="t-col-right">
                <div class="t-side-head">Bên Có</div>
                <div>Phát sinh TĂNG doanh thu</div>
              </div>
            </div>
          </div>
          <div class="t-account">
            <div class="t-account-title">TK Chi phí (Loại 6, 8)</div>
            <div class="t-account-cols">
              <div class="t-col-left">
                <div class="t-side-head">Bên Nợ</div>
                <div>Phát sinh TĂNG chi phí</div>
              </div>
              <div class="t-col-right">
                <div class="t-side-head">Bên Có</div>
                <div>Kết chuyển sang 911</div>
                <div>(Không có số dư)</div>
              </div>
            </div>
          </div>
        </div>

        <div class="formula-box">Số dư cuối kỳ = Số dư đầu kỳ + Tổng phát sinh tăng - Tổng phát sinh giảm</div>

        <h3>2. Ghi sổ kép và 4 bước Định khoản</h3>
        <p><strong>Ghi sổ kép</strong> là việc ghi số tiền của một nghiệp vụ vào ít nhất hai tài khoản liên quan: ghi Nợ tài khoản này đồng thời ghi Có tài khoản khác với <strong>Tổng số tiền bên Nợ luôn bằng Tổng số tiền bên Có</strong>.</p>
        <ul>
          <li><strong>Định khoản giản đơn:</strong> Liên quan đúng 2 tài khoản (1 Nợ, 1 Có).</li>
          <li><strong>Định khoản phức tạp:</strong> Liên quan từ 3 tài khoản trở lên (1 Nợ nhiều Có hoặc nhiều Nợ 1 Có).</li>
        </ul>
        <p><strong>Quy trình 4 bước định khoản chuẩn:</strong> (1) Xác định đối tượng kế toán bị ảnh hưởng, (2) Chọn tài khoản tương ứng, (3) Xác định đối tượng tăng hay giảm, (4) Xác định ghi Nợ hay ghi Có và số tiền (luôn viết Nợ trước, Có sau).</p>

        <h3>3. Kế toán tổng hợp và Kế toán chi tiết</h3>
        <p><strong>Kế toán tổng hợp</strong> phản ánh tổng quát bằng thước đo tiền tệ trên các tài khoản cấp 1 (ví dụ tổng giá trị Hàng hóa). <strong>Kế toán chi tiết</strong> theo dõi cụ thể từng đối tượng bằng cả tiền và hiện vật trên tài khoản cấp 2, sổ chi tiết, thẻ kho (ví dụ từng mã sản phẩm, từng khách hàng). Tổng số liệu trên các sổ chi tiết phải luôn khớp đúng với Sổ Cái tài khoản tổng hợp tương ứng.</p>
      `
    },
    {
      id: 's1-c4',
      title: 'Chương 4: Chứng từ kế toán và Kiểm kê',
      html: `
        <h3>1. Chứng từ kế toán</h3>
        <p>Chứng từ kế toán là những giấy tờ và vật mang tin (hóa đơn, phiếu thu, phiếu chi, dữ liệu điện tử) phản ánh nghiệp vụ kinh tế phát sinh đã hoàn thành, làm căn cứ pháp lý duy nhất để ghi sổ kế toán.</p>
        <ul>
          <li><strong>Trình tự xử lý 4 bước:</strong> Kiểm tra chứng từ &rarr; Hoàn thiện chứng từ &rarr; Luân chuyển chứng từ (do Kế toán trưởng tổ chức) &rarr; Lưu trữ và bảo quản.</li>
          <li><strong>Thời hạn lưu trữ tối thiểu:</strong> 5 năm (tài liệu quản lý điều hành không dùng trực tiếp ghi sổ), 10 năm (chứng từ ghi sổ trực tiếp, sổ kế toán, BCTC năm), Vĩnh viễn (tài liệu có tính sử liệu, ý nghĩa đặc biệt).</li>
        </ul>

        <h3>2. Kiểm kê tài sản</h3>
        <p>Kiểm kê là phương pháp cân, đong, đo, đếm trực tiếp tại chỗ (hoặc đối chiếu ngân hàng, công nợ) để so sánh tài sản thực tế với số liệu trên sổ sách, phát hiện thừa thiếu nhằm bảo vệ tài sản.</p>
        <ul>
          <li><strong>Theo phạm vi:</strong> Kiểm kê từng phần (một số loại tài sản) và Kiểm kê toàn phần (tất cả tài sản).</li>
          <li><strong>Theo thời gian:</strong> Kiểm kê định kỳ (theo lịch định sẵn) và Kiểm kê bất thường (đột xuất khi thanh tra, bàn giao, thiên tai).</li>
          <li><strong>Vai trò của kế toán:</strong> Ban giám đốc chỉ đạo chung, nhưng <strong>bộ phận kế toán chỉ đạo nghiệp vụ</strong> (lập kế hoạch, khóa sổ trước kiểm kê, chứng kiến kiểm kê, lập biên bản và điều chỉnh sổ theo Biên bản xử lý).</li>
        </ul>
      `
    },
    {
      id: 's1-c5',
      title: 'Chương 5: Tính giá các đối tượng kế toán',
      html: `
        <p>Tính giá là phương pháp biểu hiện các đối tượng kế toán bằng tiền theo nguyên tắc <strong>Giá gốc</strong>.</p>

        <h3>1. Tính giá Tài sản cố định (TSCĐ)</h3>
        <p>Một tài sản được xếp vào TSCĐ khi chắc chắn thu lợi ích kinh tế tương lai, thời gian sử dụng <strong>trên 1 năm</strong> và có nguyên giá xác định đáng tin cậy đạt chuẩn quy định (trong giáo trình nêu mốc từ 10 triệu đồng trở lên theo quy định thời điểm biên soạn; theo chế độ hiện hành TT45/2013 là từ 30 triệu đồng).</p>
        <div class="formula-box">Nguyên giá TSCĐ mua sắm = Giá mua thực tế + Thuế không được hoàn lại + Chi phí trực tiếp đưa vào sẵn sàng sử dụng (vận chuyển, lắp đặt, chạy thử, lệ phí trước bạ) - Chiết khấu/giảm giá</div>
        <div class="formula-box">Mức khấu hao đường thẳng hàng năm = Nguyên giá TSCĐ / Thời gian sử dụng (năm)</div>
        <p><strong>Giá trị còn lại</strong> = Nguyên giá - Giá trị hao mòn lũy kế.</p>

        <h3>2. Tính giá Hàng tồn kho (Nhập kho và Xuất kho)</h3>
        <div class="formula-box">Giá gốc nhập kho = Giá mua (chưa VAT nếu khấu trừ) + Thuế không được hoàn lại + Chi phí thu mua (vận chuyển, bốc xếp) - Chiết khấu thương mại, giảm giá hàng mua</div>
        <p>Khi xuất kho sử dụng hoặc bán, có <strong>4 phương pháp tính giá xuất kho</strong> được trình bày trong giáo trình:</p>
        <ol>
          <li><strong>Thực tế đích danh:</strong> Hàng thuộc lô nào xuất đúng giá lô đó. Phù hợp hàng giá trị lớn, dễ nhận diện riêng biệt.</li>
          <li><strong>Nhập trước, xuất trước (FIFO):</strong> Giả định lô nhập trước được xuất bán trước; hàng tồn cuối kỳ mang giá của những lô nhập gần cuối kỳ.</li>
          <li><strong>Nhập sau, xuất trước (LIFO):</strong> Giả định lô nhập sau xuất trước (lưu ý: theo Thông tư 200/2014/TT-BTC hiện hành tại Việt Nam đã bỏ phương pháp LIFO, nhưng cần nắm bản chất để làm bài lý thuyết).</li>
          <li><strong>Bình quân gia quyền:</strong> Tính đơn giá trung bình theo công thức tổng giá trị chia tổng số lượng (có 2 cách: bình quân cuối kỳ cố định và bình quân liên hoàn/di động sau mỗi lần nhập).</li>
        </ol>
        <p><strong>Hai phương pháp kế toán hàng tồn kho:</strong> <em>Kê khai thường xuyên</em> (theo dõi nhập xuất tồn liên tục) và <em>Kiểm kê định kỳ</em> (cuối kỳ kiểm kê tồn cuối rồi tính Xuất = Tồn đầu + Nhập - Tồn cuối).</p>
      `
    },
    {
      id: 's1-c7',
      title: 'Chương 6 & 7: Quá trình kinh doanh, Sổ kế toán và 3 phương pháp sửa sổ',
      html: `
        <h3>1. Phân loại sổ kế toán và 5 hình thức kế toán</h3>
        <ul>
          <li><strong>Theo nội dung ghi chép:</strong> Sổ kế toán tổng hợp (Sổ Nhật ký, Sổ Cái) và Sổ kế toán chi tiết (Sổ chi tiết, Thẻ kho).</li>
          <li><strong>Theo cách ghi chép:</strong> Sổ ghi theo trình tự thời gian (Nhật ký chung), Sổ ghi theo hệ thống (Sổ Cái), Sổ liên hợp (Nhật ký - Sổ Cái).</li>
          <li><strong>5 hình thức sổ kế toán:</strong> Nhật ký chung, Nhật ký - Sổ Cái, Chứng từ ghi sổ, Nhật ký - Chứng từ, và Kế toán trên máy vi tính. Trình tự hình thức Nhật ký chung: Chứng từ kế toán &rarr; Sổ Nhật ký chung &rarr; Sổ Cái &rarr; Báo cáo tài chính.</li>
        </ul>

        <h3>2. Ba phương pháp sửa sổ kế toán (không được tẩy xóa)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Phương pháp</th>
                <th>Khi nào áp dụng?</th>
                <th>Cách thực hiện</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Ghi cải chính</strong></td>
                <td>Sai sót trong diễn giải, không liên quan quan hệ đối ứng tài khoản, hoặc sai số tiền nhưng chưa cộng sổ cuối trang.</td>
                <td>Gạch 1 đường thẳng ngang chỗ sai (vẫn đọc rõ), viết số/chữ đúng bằng mực thường lên trên, Kế toán trưởng ký xác nhận bên cạnh.</td>
              </tr>
              <tr>
                <td><strong>2. Ghi bổ sung</strong></td>
                <td>Định khoản đúng tài khoản nhưng ghi thiếu số tiền so với chứng từ, hoặc bỏ sót nghiệp vụ/cộng thiếu.</td>
                <td>Lập "Chứng từ ghi sổ bổ sung" và ghi thêm 1 bút toán đúng với đúng phần số tiền chênh lệch còn thiếu.</td>
              </tr>
              <tr>
                <td><strong>3. Ghi số âm (ghi đỏ)</strong></td>
                <td>Sai quan hệ đối ứng tài khoản; ghi trùng nghiệp vụ; ghi số tiền lớn hơn chứng từ sau khi đã cộng sổ; hoặc phát hiện sai sau khi nộp BCTC.</td>
                <td>Lập "Chứng từ ghi sổ đính chính". Bước 1: Ghi lại bút toán sai bằng mực đỏ hoặc để trong ngoặc đơn để hủy. Bước 2: Ghi lại bút toán đúng bằng mực thường.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Lưu ý khi ghi sổ bằng máy vi tính:</strong> Chỉ áp dụng phương pháp <em>ghi số âm</em> hoặc <em>ghi bổ sung</em> (không dùng cải chính gạch tay).</p>
      `
    },
    {
      id: 's1-c8',
      title: 'Chương 8 & Phụ lục: Tổ chức kế toán, Kiểm toán và Luật Kế toán',
      html: `
        <h3>1. Kiểm tra kế toán và 3 loại hình Kiểm toán</h3>
        <ul>
          <li><strong>Kiểm toán nội bộ:</strong> Do bộ phận trực thuộc doanh nghiệp thực hiện nhằm kiểm soát nội bộ và tư vấn quản trị.</li>
          <li><strong>Kiểm toán độc lập:</strong> Do công ty kiểm toán bên ngoài thực hiện để xác nhận tính trung thực, hợp lý của Báo cáo tài chính cho nhà đầu tư, ngân hàng.</li>
          <li><strong>Kiểm toán Nhà nước:</strong> Do cơ quan Kiểm toán Nhà nước thực hiện đối với việc quản lý, sử dụng ngân sách, tiền và tài sản Nhà nước.</li>
        </ul>

        <h3>2. Các hành vi bị nghiêm cấm theo Luật Kế toán (Điều 14, trang 313-316)</h3>
        <ul>
          <li>Giả mạo, khai man, thỏa thuận hoặc ép buộc người khác giả mạo, khai man, tẩy xóa tài liệu kế toán.</li>
          <li>Cố ý cung cấp, xác nhận thông tin, số liệu kế toán sai sự thật.</li>
          <li>Để ngoài sổ kế toán tài sản của đơn vị kế toán.</li>
          <li>Hủy bỏ hoặc cố ý làm hư hỏng tài liệu kế toán trước thời hạn lưu trữ quy định.</li>
          <li>Người có trách nhiệm quản lý, điều hành đơn vị kế toán kiêm làm kế toán, thủ kho, thủ quỹ hoặc mua bán tài sản (trừ doanh nghiệp tư nhân và hộ kinh doanh cá thể).</li>
          <li>Bố trí người làm kế toán, kế toán trưởng không đủ tiêu chuẩn, điều kiện theo Luật Kế toán.</li>
        </ul>
      `
    }
  ]
};
