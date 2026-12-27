window.THEORY_SOURCE_2 = {
  id: 'source2',
  title: 'Nguồn 2: Bài giảng PowerPoint Nguyên Lý Kế Toán (Cô Châu - HUIT)',
  subtitle: 'Tổng kết trọng tâm toàn bộ 7 chương bài giảng Trường Đại học Công Thương TP.HCM (HUIT), bám sát ví dụ Công ty Hoa Bình Minh, các bút toán điều chỉnh, kế toán thương mại và 6 chỉ số phân tích BCTC.',
  chapters: [
    {
      id: 's2-c1',
      title: 'Chương 1: Tổng quan về kế toán và Đạo đức nghề nghiệp',
      html: `
        <h3>1. Khái niệm kế toán dưới 3 khía cạnh</h3>
        <p>Để người mới học hình dung đầy đủ, bài giảng tiếp cận kế toán ở 3 góc độ bổ trợ cho nhau:</p>
        <ol>
          <li><strong>Góc độ chức năng (Quá trình):</strong> Kế toán là quá trình nhận diện (thu thập), đo lường, ghi chép và truyền đạt (cung cấp) thông tin kinh tế hữu ích cho người ra quyết định.</li>
          <li><strong>Góc độ hệ thống thông tin:</strong> Kế toán là ngôn ngữ của kinh doanh, chuyển hóa dữ liệu thô từ các giao dịch thành báo cáo tài chính rõ ràng.</li>
          <li><strong>Góc độ pháp lý (Luật Kế toán):</strong> Là việc thu thập, xử lý, kiểm tra, phân tích và cung cấp thông tin kinh tế tài chính dưới hình thức giá trị, hiện vật và thời gian lao động.</li>
        </ol>

        <h3>2. Giả định kế toán và Nguyên tắc kế toán</h3>
        <ul>
          <li><strong>Các giả định nền tảng:</strong> Thực thể kinh doanh (tách biệt tài sản của chủ sở hữu và tài sản của doanh nghiệp), Đơn vị tiền tệ (chỉ ghi nhận những gì quy đổi được ra tiền), Kỳ kế toán (chia đời sống doanh nghiệp thành từng khoảng thời gian tháng/quý/năm để báo cáo), và Hoạt động liên tục.</li>
          <li><strong>Các nguyên tắc kế toán chủ đạo:</strong> Cơ sở dồn tích, Giá gốc, Phù hợp, Nhất quán, Thận trọng, Trọng yếu.</li>
        </ul>

        <h3>3. Phân biệt Tài sản, Nợ phải trả, Vốn chủ sở hữu &amp; Điều kiện Ngắn hạn / Dài hạn</h3>
        <ul>
          <li><strong>Tài sản:</strong> Nguồn lực do doanh nghiệp kiểm soát và có thể thu được lợi ích kinh tế trong tương lai. Phân loại <strong>Ngắn hạn</strong> khi thu hồi, sử dụng hoặc bán trong vòng 12 tháng (hoặc 1 chu kỳ kinh doanh bình thường); trên 12 tháng là <strong>Dài hạn</strong>.</li>
          <li><strong>Nợ phải trả:</strong> Nghĩa vụ hiện tại phát sinh từ giao dịch quá khứ mà doanh nghiệp phải thanh toán bằng nguồn lực của mình. Phân loại <strong>Nợ ngắn hạn</strong> khi đáo hạn thanh toán trong vòng 12 tháng; trên 12 tháng là <strong>Nợ dài hạn</strong>.</li>
          <li><strong>Vốn chủ sở hữu:</strong> Giá trị vốn của doanh nghiệp, tính bằng <strong>Tài sản trừ (-) Nợ phải trả</strong>.</li>
        </ul>

        <h3>4. Năm nguyên tắc đạo đức nghề nghiệp kế toán</h3>
        <ol>
          <li><strong>Tính chính trực:</strong> Thẳng thắn, trung thực trong mọi mối quan hệ chuyên môn và kinh doanh.</li>
          <li><strong>Tính khách quan:</strong> Không để sự thiên vị, xung đột lợi ích hay áp lực bên ngoài làm sai lệch xét đoán chuyên môn.</li>
          <li><strong>Năng lực chuyên môn và tính thận trọng:</strong> Duy trì kiến thức, kỹ năng chuyên môn ở mức cần thiết và làm việc cẩn trọng theo chuẩn mực.</li>
          <li><strong>Tính bảo mật:</strong> Giữ kín thông tin có được từ công việc kế toán, không tiết lộ khi chưa được phép trừ khi pháp luật yêu cầu.</li>
          <li><strong>Tư cách nghề nghiệp:</strong> Tuân thủ pháp luật và tránh mọi hành động làm giảm uy tín nghề nghiệp.</li>
        </ol>
      `
    },
    {
      id: 's2-c2',
      title: 'Chương 2: Bảng cân đối kế toán, Tài khoản và Ví dụ Công ty Hoa Bình Minh',
      html: `
        <h3>1. Phương trình kế toán và ảnh hưởng nghiệp vụ</h3>
        <div class="formula-box">Tài sản = Nguồn vốn = Nợ phải trả + Vốn chủ sở hữu</div>
        <p>Minh họa qua <strong>Ví dụ Công ty Hoa Bình Minh</strong> trong bài giảng Chương 2 (đơn vị: triệu đồng):</p>
        <ul>
          <li><strong>Chủ sở hữu góp vốn</strong> 1.400 tiền mặt và 1.000 nhà cửa &rarr; Tiền mặt (+1.400), Nhà cửa (+1.000), Vốn góp CSH (+2.400). Tổng Tài sản = Tổng Nguồn vốn = 2.400.</li>
          <li><strong>Mua hàng hóa nhập kho</strong> 500 chưa trả tiền người bán &rarr; Hàng hóa (+500), Phải trả người bán (+500). Cả hai vế cùng tăng lên 2.900.</li>
          <li><strong>Chi tiền mặt trả nợ người bán</strong> 500 &rarr; Tiền mặt (-500), Phải trả người bán (-500). Cả hai vế cùng giảm về 2.400.</li>
        </ul>
        <p><strong>Kết quả cuối tháng 1 của Hoa Bình Minh:</strong> Tiền mặt 900, Hàng hóa 500, Nhà cửa 1.000 (Tổng TS = 2.400); Nợ phải trả 0, Vốn góp CSH 2.400 (Tổng NV = 2.400). Đây chính là số dư đầu kỳ sang Chương 3.</p>

        <h3>2. Các bước trình bày Báo cáo tài chính (Chu trình cơ bản)</h3>
        <ol>
          <li><strong>Mở sổ (Đầu kỳ):</strong> Mở sổ cái các tài khoản và ghi số dư đầu kỳ từ Bảng CĐKT kỳ trước.</li>
          <li><strong>Ghi sổ (Trong kỳ):</strong> Căn cứ chứng từ, định khoản ghi vào Sổ Nhật ký chung rồi chuyển sang Sổ Cái và Sổ chi tiết.</li>
          <li><strong>Khóa sổ (Cuối kỳ):</strong> Cộng phát sinh Nợ, phát sinh Có và tính số dư cuối kỳ.</li>
          <li><strong>Lập Bảng cân đối tài khoản (Bảng cân đối số phát sinh):</strong> Kiểm tra cân đối Tổng Nợ = Tổng Có ở cả 3 cặp cột (Số dư đầu kỳ, Phát sinh trong kỳ, Số dư cuối kỳ).</li>
          <li><strong>Lập Báo cáo tài chính:</strong> Lấy số dư cuối kỳ các tài khoản loại 1 đến 4 để lập Bảng cân đối kế toán.</li>
        </ol>
      `
    },
    {
      id: 's2-c3',
      title: 'Chương 3: Báo cáo kết quả hoạt động kinh doanh & Các bút toán điều chỉnh',
      html: `
        <h3>1. Phương trình lợi nhuận và Thuế TNDN</h3>
        <div class="formula-box">Lợi nhuận trước thuế TNDN = Tổng Doanh thu &amp; Thu nhập khác - Tổng Chi phí</div>
        <div class="formula-box">Thuế TNDN = Lợi nhuận trước thuế &times; Thuế suất thuế TNDN (thường 20%)</div>
        <div class="formula-box">Lợi nhuận sau thuế TNDN = Lợi nhuận trước thuế - Chi phí thuế TNDN</div>
        <p><strong>Phương trình kế toán mở rộng:</strong> Tài sản = Nợ phải trả + Vốn góp CSH + Doanh thu - Chi phí.</p>

        <h3>2. Phân biệt nhóm Doanh thu và Chi phí</h3>
        <ul>
          <li><strong>Doanh thu (TK loại 5, 7 - tăng ghi Có, giảm/kết chuyển ghi Nợ, không có số dư):</strong> Doanh thu bán hàng và cung cấp dịch vụ (TK 511), Doanh thu hoạt động tài chính (TK 515: lãi tiền gửi, cổ tức), Thu nhập khác (TK 711: thanh lý TSCĐ, thu tiền phạt vi phạm hợp đồng).</li>
          <li><strong>Chi phí (TK loại 6, 8 - tăng ghi Nợ, giảm/kết chuyển ghi Có, không có số dư):</strong> Giá vốn hàng bán (TK 632), Chi phí bán hàng (TK 641), Chi phí quản lý doanh nghiệp (TK 642), Chi phí tài chính (TK 635: lãi vay), Chi phí khác (TK 811: chi thanh lý TSCĐ, phạt hành chính), Chi phí thuế TNDN (TK 821).</li>
          <li><strong>Tài khoản Xác định kết quả kinh doanh (TK 911):</strong> Bên Có tập hợp doanh thu kết chuyển sang; Bên Nợ tập hợp chi phí kết chuyển sang. Nếu Có &gt; Nợ (Lãi): Nợ 911 / Có 421. Nếu Nợ &gt; Có (Lỗ): Nợ 421 / Có 911. Cuối kỳ TK 911 không có số dư.</li>
        </ul>

        <h3>3. Bốn nhóm Bút toán điều chỉnh cuối kỳ</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nhóm điều chỉnh</th>
                <th>Bản chất</th>
                <th>Ví dụ định khoản mẫu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Khấu hao TSCĐ</strong></td>
                <td>Phân bổ dần nguyên giá TSCĐ vào chi phí từng kỳ. TK 214 (Hao mòn TSCĐ) là tài khoản điều chỉnh giảm tài sản (tăng ghi Có).</td>
                <td>Nợ TK 641 / 642<br>Có TK 214 (Hao mòn TSCĐ)</td>
              </tr>
              <tr>
                <td><strong>2. Chi phí trả trước</strong></td>
                <td>Đã chi tiền trước cho nhiều kỳ (ví dụ quảng cáo 12 triệu/năm ghi Nợ 242). Cuối mỗi tháng phân bổ 1 phần vào chi phí.</td>
                <td>Nợ TK 641 / 642 (1 triệu)<br>Có TK 242 (Chi phí trả trước)</td>
              </tr>
              <tr>
                <td><strong>3. Chi phí phải trả</strong></td>
                <td>Chi phí đã phát sinh trong kỳ nhưng chưa thanh toán (lương tháng, lãi vay, điện nước). Ghi nhận đúng kỳ theo cơ sở dồn tích.</td>
                <td>Nợ TK 641 / 642<br>Có TK 334 (Phải trả NLĐ) hoặc TK 335</td>
              </tr>
              <tr>
                <td><strong>4. Doanh thu chưa thực hiện</strong></td>
                <td>Khách hàng trả tiền trước cho nhiều kỳ (ví dụ thuê mặt bằng 60 triệu/năm ghi Có 3387). Mỗi tháng khi cung cấp dịch vụ mới ghi nhận doanh thu.</td>
                <td>Nợ TK 3387 (DT chưa thực hiện: 5 triệu)<br>Có TK 511 (Doanh thu BH &amp; CCDV: 5 triệu)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>4. Các bút toán kết chuyển cuối kỳ (Ví dụ Hoa Bình Minh tháng 2)</h3>
        <ol>
          <li>Kết chuyển doanh thu: <strong>Nợ TK 511 / Có TK 911</strong> (300.000).</li>
          <li>Kết chuyển chi phí: <strong>Nợ TK 911 / Có TK 632 (180.000), TK 641 (38.450), TK 642 (31.800)</strong>.</li>
          <li>Tính thuế TNDN (LNTT = 49.750 &times; 20% = 9.950): <strong>Nợ TK 821 / Có TK 3334</strong> (9.950), sau đó kết chuyển <strong>Nợ TK 911 / Có TK 821</strong> (9.950).</li>
          <li>Kết chuyển lãi sau thuế (39.800): <strong>Nợ TK 911 / Có TK 421</strong> (39.800).</li>
        </ol>
      `
    },
    {
      id: 's2-c4',
      title: 'Chương 4: Kế toán trong Doanh nghiệp Thương mại & Thuế GTGT',
      html: `
        <h3>1. Khái niệm và đặc điểm Doanh nghiệp thương mại (DNTM)</h3>
        <p>Thương mại là hoạt động mua, bán hàng hóa nhằm mục đích sinh lời (mua bán hàng hóa, cung ứng dịch vụ, xúc tiến và trung gian thương mại). Khác với doanh nghiệp sản xuất, DNTM không chế biến nguyên vật liệu thành thành phẩm mà mua hàng hóa về nhập kho (TK 156) rồi bán ra kiếm chênh lệch.</p>

        <h3>2. Hai quy trình cốt lõi và chứng từ kèm theo</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Quy trình</th>
                <th>Các bước thực hiện</th>
                <th>Chứng từ kế toán kèm theo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Quy trình mua hàng</strong></td>
                <td>1. Yêu cầu mua hàng &rarr; 2. Yêu cầu báo giá &rarr; 3. Chọn NCC &amp; đặt hàng &rarr; 4. Nhận hàng (Nhập kho) &rarr; 5. Thanh toán</td>
                <td>Giấy đề nghị mua hàng; Bảng báo giá; Đơn đặt hàng/Hợp đồng; Hóa đơn, Biên bản bàn giao, Phiếu nhập kho; Phiếu chi / Giấy báo Nợ.</td>
              </tr>
              <tr>
                <td><strong>Quy trình bán hàng</strong></td>
                <td>1. KH yêu cầu &rarr; 2. Báo giá &rarr; 3. KH đặt hàng &rarr; 4. Giao hàng (Xuất kho) &rarr; 5. Thu tiền</td>
                <td>Bảng báo giá; Đơn đặt hàng/Hợp đồng; Phiếu xuất kho, Biên bản bàn giao, Hóa đơn bán hàng; Phiếu thu / Giấy báo Có.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>3. Nguyên tắc ghi nhận tài sản theo mục đích sử dụng &amp; Bán hàng 2 bút toán</h3>
        <ul>
          <li><strong>Ghi nhận theo mục đích:</strong> Cùng mua 1 chiếc xe ô tô, nếu mua để bán lại ghi nhận là <strong>Hàng hóa (TK 156)</strong>; nếu mua để chở hàng phục vụ công ty ghi nhận là <strong>TSCĐ hữu hình (TK 211)</strong>.</li>
          <li><strong>Khi bán hàng luôn có 2 bút toán song song:</strong>
            <ul>
              <li>Bút toán 1 (Ghi nhận giá vốn): <strong>Nợ TK 632 / Có TK 156</strong> (tính theo phương pháp đích danh, FIFO hoặc bình quân gia quyền).</li>
              <li>Bút toán 2 (Ghi nhận doanh thu): <strong>Nợ TK 111, 112, 131 / Có TK 511, Có TK 3331 (Thuế GTGT phải nộp)</strong>.</li>
            </ul>
          </li>
        </ul>

        <h3>4. Ảnh hưởng của Thuế GTGT (VAT - Phương pháp khấu trừ)</h3>
        <ul>
          <li><strong>Khi mua hàng:</strong> Thuế GTGT đầu vào là khoản doanh nghiệp sẽ được Nhà nước khấu trừ lại nên là <strong>Tài sản (TK 133 - Thuế GTGT được khấu trừ)</strong>, ghi bên Nợ khi mua.</li>
          <li><strong>Khi bán hàng:</strong> Thuế GTGT đầu ra là khoản doanh nghiệp thu hộ Nhà nước nên là <strong>Nợ phải trả (TK 3331 - Thuế GTGT phải nộp)</strong>, ghi bên Có khi bán.</li>
        </ul>
        <div class="formula-box">Giá chưa có thuế GTGT = Giá đã có thuế GTGT / (1 + Thuế suất thuế GTGT)</div>
      `
    },
    {
      id: 's2-c5',
      title: 'Chương 5: Thông tin BCTC và 6 Chỉ số phân tích tài chính',
      html: `
        <h3>1. Mục tiêu và đặc điểm chất lượng thông tin BCTC</h3>
        <ul>
          <li><strong>Đặc điểm chất lượng cơ bản:</strong> Tính thích hợp và Trình bày trung thực.</li>
          <li><strong>Đặc điểm chất lượng bổ sung:</strong> Tính so sánh được, Có thể kiểm chứng, Kịp thời và Dễ hiểu.</li>
          <li><strong>Mối liên hệ giữa các BCTC:</strong> Lợi nhuận sau thuế từ BCKQKD chuyển vào Lợi nhuận chưa phân phối trên Bảng CĐKT; Chỉ tiêu Tiền trên Bảng CĐKT khớp với Tiền cuối kỳ trên Báo cáo LCTT; Lợi nhuận trước thuế kết nối BCKQKD với Báo cáo LCTT (gián tiếp).</li>
        </ul>

        <h3>2. Sáu chỉ số tài chính cơ bản và ý nghĩa</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nhóm &amp; Tên chỉ số</th>
                <th>Công thức tính</th>
                <th>Ý nghĩa &amp; Đánh giá</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Hệ số thanh toán nợ ngắn hạn</strong> (Thanh toán)</td>
                <td>Tài sản ngắn hạn / Nợ ngắn hạn</td>
                <td>Đo khả năng trả nợ ngắn hạn bằng toàn bộ TSNH. Mức &ge; 1 cho thấy cứ 1 đồng nợ ngắn hạn được đảm bảo bằng từ 1 đồng TSNH trở lên.</td>
              </tr>
              <tr>
                <td><strong>Hệ số thanh toán nhanh</strong> (Thanh toán)</td>
                <td>(Tiền + Đầu tư NH + Phải thu) / Nợ ngắn hạn</td>
                <td>Đo khả năng trả nợ ngắn hạn mà không cần bán hàng tồn kho. Mức &ge; 1 cho thấy năng lực thanh toán tức thời tốt.</td>
              </tr>
              <tr>
                <td><strong>ROA</strong> (Tỷ suất LN trên Tổng TS)</td>
                <td>(Lợi nhuận sau thuế / Tài sản bình quân) &times; 100%</td>
                <td>Hiệu quả sử dụng tài sản: mỗi đồng đầu tư vào tài sản tạo ra bao nhiêu đồng lợi nhuận ròng. Càng cao càng tốt.</td>
              </tr>
              <tr>
                <td><strong>ROE</strong> (Tỷ suất LN trên VCSH)</td>
                <td>(Lợi nhuận sau thuế / VCSH bình quân) &times; 100%</td>
                <td>Hiệu quả sử dụng vốn chủ sở hữu: mỗi đồng vốn chủ sở hữu tạo ra bao nhiêu đồng lợi nhuận ròng. Càng cao càng tốt.</td>
              </tr>
              <tr>
                <td><strong>ROS</strong> (Tỷ suất LN trên Doanh thu)</td>
                <td>(Lợi nhuận sau thuế / Doanh thu thuần) &times; 100%</td>
                <td>Mức sinh lời trên mỗi đồng doanh thu thuần. Càng cao chứng tỏ kiểm soát chi phí càng hiệu quả.</td>
              </tr>
              <tr>
                <td><strong>Số vòng quay tài sản</strong> (Hiệu quả/Sinh lời)</td>
                <td>Doanh thu thuần / Tài sản bình quân</td>
                <td>Tốc độ xoay vòng tài sản: mỗi đồng tài sản tạo ra bao nhiêu đồng doanh thu thuần trong kỳ. Càng cao càng tốt.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 's2-c6',
      title: 'Chương 6: Hệ thống thông tin kế toán (AIS)',
      html: `
        <p><strong>Hệ thống thông tin kế toán (AIS)</strong> là một bộ phận của hệ thống thông tin quản lý dùng để thu thập, xử lý dữ liệu giao dịch và truyền đạt thông tin tài chính phục vụ ra quyết định, đồng thời kiểm soát các hoạt động của doanh nghiệp.</p>
        <ul>
          <li><strong>Quy trình xử lý dữ liệu:</strong> Chứng từ kế toán &rarr; Sổ kế toán (Sổ tổng hợp: Nhật ký, Sổ Cái; Sổ chi tiết; Nhật ký đặc biệt như mua hàng, bán hàng, thu tiền, chi tiền) &rarr; Báo cáo tài chính.</li>
          <li><strong>Ba yêu cầu của AIS:</strong> Chi phí thấp (hiệu quả chi phí), Hữu ích (phục vụ ra quyết định), Linh hoạt (thích ứng khi doanh nghiệp thay đổi).</li>
          <li><strong>Phân loại hệ thống:</strong> Hệ thống kế toán thủ công và Hệ thống kế toán bằng máy tính (Phần mềm đóng gói chuẩn cho DN vừa và nhỏ như MISA; Hệ thống hoạch định nguồn lực doanh nghiệp ERP cho DN lớn).</li>
        </ul>
      `
    },
    {
      id: 's2-c7',
      title: 'Chương 7: Hệ thống kế toán Việt Nam',
      html: `
        <h3>1. Tháp pháp lý kế toán Việt Nam (từ cao xuống thấp)</h3>
        <ol>
          <li><strong>Luật Kế toán (Luật Kế toán 2015):</strong> Hành lang pháp lý cao nhất quy định nội dung công tác kế toán, bộ máy, người làm kế toán và quản lý nhà nước.</li>
          <li><strong>Hệ thống Chuẩn mực kế toán Việt Nam (VAS - 26 chuẩn mực):</strong> Các nguyên tắc và phương pháp kế toán cơ bản để ghi sổ và lập BCTC.</li>
          <li><strong>Các Chế độ kế toán (Thông tư hướng dẫn):</strong>
            <ul>
              <li><strong>Thông tư 200/2014/TT-BTC:</strong> Áp dụng cho mọi doanh nghiệp (đặc biệt doanh nghiệp lớn).</li>
              <li><strong>Thông tư 133/2017/TT-BTC:</strong> Áp dụng cho doanh nghiệp vừa và nhỏ.</li>
              <li><strong>Thông tư 210/2014/TT-BTC:</strong> Công ty chứng khoán; <strong>QĐ 16/2007/QĐ-NHNN:</strong> Tổ chức tín dụng; <strong>TT 107/2017/TT-BTC:</strong> Đơn vị hành chính sự nghiệp.</li>
            </ul>
          </li>
        </ol>

        <h3>2. Quy định thực hành về Chứng từ và Sổ kế toán</h3>
        <ul>
          <li><strong>Chứng từ:</strong> Chỉ lập 1 lần khi nghiệp vụ phát sinh, lập đủ số liên cùng nội dung, không tẩy xóa, không viết tắt, số tiền bằng số phải khớp bằng chữ. Quy trình luân chuyển: Lập &rarr; Ký &rarr; Ghi sổ &rarr; Lưu trữ (5 năm, 10 năm, vĩnh viễn).</li>
          <li><strong>Sổ kế toán:</strong> Mỗi đơn vị chỉ có 1 hệ thống sổ chính thức và duy nhất. Gồm 4 hoạt động: Mở sổ, Ghi sổ, Khóa sổ và Sửa sổ (Cải chính, Ghi số âm, Ghi bổ sung).</li>
        </ul>
      `
    }
  ]
};
