// DL-VN-REMOTE gf-nhom-chat.js 2.5.0
// Đấu La Bàn Tay Vàng · Nhóm Chat Xuyên Thời Đại

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const GF = "Nhóm Chat Xuyên Thời Đại";

const GF_FRIENDS = {"Tên nhóm mặc định":"Vạn Tải Đấu La Thính Đạo Quần","Bạn nhóm":[{"Họ tên":"Bỉ Bỉ Đông","Phần":"Đấu 1","Thời điểm":"Ngày 15 tháng 06 năm 2618 Đấu La lịch","Phong ấn":"Vũ Hồn Điện","Hoàn cảnh":"Thánh nữ đương đại của Võ Hồn Điện, đang yêu Ngọc Tiểu Cương, vẫn chưa thổ lộ tâm ý với Giáo hoàng Thiên Tầm Tật.","Tính cách":"Thông minh kiêu hãnh, ngoài lạnh trong mềm, trọng tình cố chấp; lúc này chưa chìm vào oán hận mà vẫn ôm ấp khát vọng về tình yêu và tương lai.","Muốn biết":"Tình cảm với Ngọc Tiểu Cương có được sư phụ chấp thuận không, và song sinh Võ Hồn của mình sau này phải gia hoàn thế nào mới ổn thỏa.","Điểm đổi mệnh":"Sớm nhìn thấu dã tâm của Thiên Tầm Tật, né khỏi biến cố giam cầm tháng 02 năm 2619 Đấu La lịch, tự tay chọn lại cuộc đời và con đường của Võ Hồn Điện.","Lì xì":[{"Tên gọi":"Bản Chép Tàng Thư Các Võ Hồn Điện","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Đồ giám Hồn thú cao giai và sổ tay khắc chế thuộc tính do Võ Hồn Điện chỉnh lý, tra cứu điểm yếu Hồn thú cực kỳ hữu ích.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tử Tinh Ôn Dưỡng Hồn Lực Tán","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Bột thuốc ôn hòa do cung phụng Giáo Hoàng Điện bí chế; uống vào giúp tăng tốc hồi khí khi minh tưởng vài ngày và làm dịu chấn động kinh mạch.","Điểm rơi":"Hành trang"},{"Tên gọi":"Ngân Văn Thông Hành Lệnh Võ Hồn Điện","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Lệnh bài mật tín do Thánh nữ tự tay khắc ký; tại Đấu 1 hoặc thương hội thế lực tương ứng có thể đổi lấy nhân tình lớn và tiếp tế vật tư.","Điểm rơi":"Khác"},{"Tên gọi":"Thủ Trát Cân Bằng Song Sinh Võ Hồn","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tâm đắc gia hoàn chống phản phệ cho song sinh Võ Hồn do Bỉ Bỉ Đông dốc lòng suy diễn; nghiên đọc giúp tăng mạnh độ ổn định khi hấp thụ Hồn hoàn niên hạn cao.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Chữ viết tự dưng hiện lên trong thức hải? Cao nhân phương nào đang bày cục nơi đây, chi bằng hiện thân gặp mặt một phen."},{"Họ tên":"Thiên Nhận Tuyết","Phần":"Đấu 1","Thời điểm":"Ngày 20 tháng 04 năm 2645 Đấu La lịch","Phong ấn":"Thiên Đấu Hoàng Thất","Hoàn cảnh":"Cải trang thành Thái tử Thiên Đấu Tuyết Thanh Hà ẩn mình trong cung đã lâu, vừa kết giao với thiếu niên Đường Tam, đang mưu tính chính biến cung đình sau này.","Tính cách":"Kiêu ngạo ẩn nhẫn, tâm cơ thâm trầm, khát khao được mẫu thân công nhận nhưng tự tôn cực cao, mang cả phong thái hoàng thất lẫn sự sắc bén.","Muốn biết":"Mười năm ẩn nhẫn mưu đoạt đại vị Thiên Đấu liệu có thành công, và mẫu thân Bỉ Bỉ Đông trong lòng thật sự nghĩ gì về mình.","Điểm đổi mệnh":"Sớm nhận ra cục diện thất bại khi chính biến cung đình và mối họa Độc Cô Bác phát hiện hương độc, tránh nóng vội ra tay khiến mưu kế mười năm sụp đổ.","Lì xì":[{"Tên gọi":"Đàn Hương An Thần Cung Đình Thiên Đấu","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Hương an thần tiến cống phủ Thái tử Thiên Đấu; đốt lên giúp tĩnh tâm ngưng thần, tăng nhẹ hiệu suất minh tưởng ban đêm.","Điểm rơi":"Hành trang"},{"Tên gọi":"Hộp Kim Hồn Tệ Phủ Thái Tử Thiên Đấu","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Chứa năm trăm Kim Hồn Tệ tinh thuần, nhập sổ vào Ví tiền theo tiền tệ phần hiện tại (ở Thần Giới quy đổi kỳ trân vào Hành trang).","Điểm rơi":"Ví tiền"},{"Tên gọi":"Thiếp Kiếm Ý Thánh Quang Lục Dực Thiên Sứ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Đồ họa quán tưởng kiếm thế mang thuộc tính thần thánh; tham ngộ giúp kiểm soát công thủ hệ Quang Minh Thần Thánh tinh tiến rõ rệt.","Điểm rơi":"Công pháp"},{"Tên gọi":"Ngọc Hộ Tâm Thánh Huy Thiên Sứ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hộ phù phong tồn một tia Hồn lực thần thánh của Thiên Nhận Tuyết; lúc nguy cấp có thể cản một lần xâm thực tinh thần âm tà cùng đại tầng bậc.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Thú vị thật, ngay cả chốn thâm sâu thần hồn của Tuyết mỗ cũng truyền lời vào được. Chư vị nếu thực sự thông suốt cổ kim, chi bằng thử kiểm chứng thật giả xem sao."},{"Họ tên":"Tiểu Vũ","Phần":"Đấu 1","Thời điểm":"Ngày 05 tháng 06 năm 2645 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Theo Sử Lai Khắc Thất Quái chinh chiến Giải Đấu Hồn Sư Tinh Anh Toàn Đại Lục, mang theo Tương Tư Đoạn Trường Hồng bên người, vẫn chưa đến Võ Hồn Thành dự chung kết.","Tính cách":"Linh động hoạt bát, yêu ghét phân minh, cực kỳ bênh người nhà; hễ đã nhận định Đường Tam và đồng đội liền sẵn sàng xông pha biển lửa.","Muốn biết":"Tương Tư Đoạn Trường Hồng có giấu được khí tức hóa hình của mình mãi không, và mình với Đường Tam liệu có thể bình an bên nhau dài lâu.","Điểm đổi mệnh":"Cảnh giác nguy cơ bị Phong Hào Đấu La nhìn thấu chân thân tại chung kết Võ Hồn Thành, tránh kiếp nạn bị vây săn hiến tế ở Tinh Đấu tháng 10 năm 2650 Đấu La lịch.","Lì xì":[{"Tên gọi":"Củ Cải Linh Khô Giòn Ngọt","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Món ăn vặt linh thảo rừng Tinh Đấu do Tiểu Vũ cất kỹ; ăn vào thanh mát tỉnh táo, hồi phục nhẹ thể lực và tinh thần.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tâm Đắc Nhu Kỹ Bát Đoạn Suất","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Bí quyết nhu kỹ cận chiến tá lực do Tiểu Vũ tự tay vẽ minh họa và chú thích, nâng cao khả năng quần đấu áp sát và liên kích.","Điểm rơi":"Công pháp"},{"Tên gọi":"Lược Gỗ Tử Đàn Linh Vận Hộ Thân","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Lược gỗ chế tác phỏng theo vật thấm linh khí Hồn thú hóa hình mười vạn năm; mang bên người khiến Hồn thú ôn hòa giảm bớt địch ý.","Điểm rơi":"Hành trang"},{"Tên gọi":"Cảm Ngộ Thuấn Bộ Nhu Cốt Mị Thố","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tinh nghĩa thân pháp Mẫn Công đảo hướng cự ly ngắn và hư thực đổi chiều, có thể chuyển thành tinh tiến kỹ nghệ thân pháp thực chiến.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Ủa? Ai đang nói chuyện trong đầu mình vậy ta? Này này, nói trước nha, không được phép bắt nạt Tam ca đâu đấy!"},{"Họ tên":"Độc Cô Bác","Phần":"Đấu 1","Thời điểm":"Ngày 05 tháng 10 năm 2643 Đấu La lịch","Phong ấn":"Tán tu","Hoàn cảnh":"Sống ẩn dật tại Băng Hỏa Lưỡng Nghi Nhãn trong Rừng Lạc Nhật, chịu đựng Bích Lân Xà Độc phản phệ mỗi lúc trời mưa âm u giờ Tý giờ Ngọ, đau đáu lo cho bệnh cũ của cháu gái Độc Cô Nhạn.","Tính cách":"Âm trầm quái gở, cô ngạo cứng miệng, bênh người thân cực đoan; một khi đã nợ ân tình liền giữ trọn chữ tín tới chết.","Muốn biết":"Độc Bích Lân Xà phản phệ hành hạ ba đời nhà Độc Cô rốt cuộc có cách chữa tận gốc hay không, và Nhạn Nhạn liệu có sống thọ bình an được không.","Điểm đổi mệnh":"Sớm biết chính pháp mượn Hồn cốt trữ độc kết hợp tiên thảo Băng Hỏa để giải độc, tránh nhiều năm khổ sở độc ăn tận xương và bảo toàn huyết mạch nhà Độc Cô.","Lì xì":[{"Tên gọi":"Đan Giải Độc Tị Chướng Bích Lân","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Đan giải độc do Độc Đấu La tùy tay phối chế; có thể áp chế xà độc trùng chướng dưới nghìn năm thông thường và miễn nhiễm chướng khí rừng núi.","Điểm rơi":"Hành trang"},{"Tên gọi":"Bản Đồ Tầm U Vườn Thuốc Lạc Nhật","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Bản đồ vẽ tay cô bản đánh dấu rõ vị trí độc thảo cao giai và sào huyệt Hồn thú nguy hiểm ngoại vi Rừng Lạc Nhật, rất hợp đi rừng hái thuốc.","Điểm rơi":"Hành trang"},{"Tên gọi":"Linh Chi Trăm Năm Vườn Thuốc Băng Hỏa","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Dược liệu thượng hạng thấm linh khí Băng Hỏa Lưỡng Nghi Nhãn; uống vào cố bản bồi nguyên mạnh mẽ và đẩy nhanh hồi phục thương thế kinh mạch.","Điểm rơi":"Hành trang"},{"Tên gọi":"Kỳ Nhung Thông Thiên Cúc (Tiên phẩm)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên thảo trân tàng tại Băng Hỏa Lưỡng Nghi Nhãn; ăn vào vận khí tứ chi huyết thông bát mạch, tăng mạnh thể phách (tiêu hóa giới hạn theo đoạn hiện tại).","Điểm rơi":"Hành trang"},{"Tên gọi":"Độc Chướng Hộ Đạo Bích Lân Độc Đấu La","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Bình ngọc phong tồn một luồng độc nguyên cấp Phong Hào; ném vỡ sẽ bung màn khói kịch độc ép lui kẻ địch truy sát cùng đại tầng bậc.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Giả thần giả quỷ! Nếu không phải lão phu dò chẳng ra nửa điểm dấu vết Hồn lực, thì sớm dùng Bích Lân Xà Độc hóa tan hết các ngươi rồi."},{"Họ tên":"Ninh Vinh Vinh","Phần":"Đấu 1","Thời điểm":"Ngày 10 tháng 09 năm 2643 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Mới vào Học viện Sử Lai Khắc chưa lâu vừa bớt tính tiểu thư kiêu kỳ, thấu hiểu nỗi tiếc nuối Thất Bảo Lưu Ly Tháp bị kẹt cứng ở cấp 79, mong muốn mạnh lên để bảo vệ tông môn.","Tính cách":"Linh tú thông tuệ, ngoài cứng trong mềm, tinh thông giám bảo và quản lý tài chính; trong xương cốt hiếu thắng và cực kỳ che chở tông môn.","Muốn biết":"Truyền thuyết Thất Bảo Lưu Ly Tháp tiến hóa thành Cửu Bảo là thật hay giả, và Thất Bảo Lưu Ly Tông sau này có gặp đại kiếp nạn nào không.","Điểm đổi mệnh":"Sớm biết Ỷ La Uất Kim Hương giúp Võ Hồn tiến hóa Cửu Bảo và cảnh giác chiến dịch săn Hồn của Võ Hồn Điện để bảo vệ cơ nghiệp tông môn.","Lì xì":[{"Tên gọi":"Hối Phiếu Nghìn Kim Thương Hành Thất Bảo","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Chứng từ thương hành Lưu Ly tương đương một nghìn Kim Hồn Tệ, nhập sổ Ví tiền theo tiền tệ phần hiện tại (ở Thần Giới quy đổi kỳ trân vào Hành trang).","Điểm rơi":"Ví tiền"},{"Tên gọi":"Sơ Giải Phân Tâm Khống Chế Thất Bảo","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Thiên cơ bản của bí thuật bất truyền Thất Bảo Lưu Ly Tông; tu tập giúp tăng nhẹ độ chuẩn xác khi điều khiển cùng lúc nhiều Hồn kỹ và khí vật.","Điểm rơi":"Công pháp"},{"Tên gọi":"Lưu Ly Giám Bảo Thức Tài Lục","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Sổ tay giám bảo tông môn Ninh Vinh Vinh thuộc lòng từ nhỏ, nâng cao nhãn lực nhận biết kim loại hiếm, dược thảo và cổ vật.","Điểm rơi":"Nghề phụ trợ"},{"Tên gọi":"Ngọc Bội Trữ Vật Mật Tàng Thất Bảo Các","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ngọc bội Hồn đạo trữ vật chế tác tinh xảo, bên trong có hơn mười mét khối không gian hằng ôn, tiện bảo quản thảo dược và kỳ trân.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Bổn tiểu thư không dễ bị lừa đâu nhé, cơ mà thứ này ngay cả Kiếm gia gia cũng chưa từng thấy... Trong nhóm thật sự có cao nhân tiền bối sao?"},{"Họ tên":"Chu Trúc Thanh","Phần":"Đấu 1","Thời điểm":"Ngày 15 tháng 08 năm 2643 Đấu La lịch","Phong ấn":"Tinh La Hoàng Thất","Hoàn cảnh":"Tránh khỏi vòng truy sát dọc đường của chị gái Chu Trúc Vân vừa thi đỗ vào Học viện Sử Lai Khắc, vẫn mang lòng lạnh nhạt thất vọng với Đới Mộc Bạch, một mình khổ tu.","Tính cách":"Thanh lãnh ít nói, quật cường quyết đoán, không dễ tin người; nhưng đã xác định con đường liền sẵn sàng lấy mạng đánh cược.","Muốn biết":"Tự mình liều mạng tu luyện có thắng nổi cuộc cạnh tranh ở Tinh La để sống sót không, và Đới Mộc Bạch rốt cuộc có còn đáng phó thác không.","Điểm đổi mệnh":"Sớm đề phòng các đợt ám sát tiếp theo từ hoàng thất Tinh La cùng bình cảnh tu luyện Võ Hồn Dung Hợp Kỹ, sớm nắm lấy vận mệnh không còn bị động trốn chạy.","Lì xì":[{"Tên gọi":"Giày Mềm Ám Ảnh Tiềm Hành Tinh La","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Giày vải mềm chế thức trinh sát nhà họ Chu ở Tinh La; bước đi không tiếng động, nhẹ bền, tăng nhẹ độ ẩn nấp ban đêm và sự linh hoạt bộ pháp.","Điểm rơi":"Hành trang"},{"Tên gọi":"Cương Yếu Bộ Pháp U Minh Linh Miêu","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Bí quyết né tránh áp sát và đổi hướng cự ly ngắn của mạch Mẫn Công nhà họ Chu; nghiền ngẫm giúp tinh tiến phản xạ thân pháp cận chiến.","Điểm rơi":"Công pháp"},{"Tên gọi":"Cao Kim Sang Tinh Luyện Tinh La","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Cao thuốc cầm máu hiệu quả cao luôn mang theo trên đường trốn chạy, thoa ngoài giúp cầm máu và khép miệng vết thương ngoài da nhanh chóng.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tâm Đắc Tích Thế U Minh Đột Thứ","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Kỹ xảo phát lực Mẫn Công dồn nén Hồn lực vào đầu ngón tay phá phòng tại một điểm, tăng đáng kể sức xuyên thấu ở đòn tập kích đầu tiên.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Nếu không phải tử sĩ Tinh La tới lấy mạng ta, thì cứ nói thẳng. Ta chỉ muốn biết làm sao để sống sót, và làm sao để mạnh hơn."},{"Họ tên":"Hồ Liệt Na","Phần":"Đấu 1","Thời điểm":"Ngày 15 tháng 06 năm 2647 Đấu La lịch","Phong ấn":"Vũ Hồn Điện","Hoàn cảnh":"Sau thất bại tại Giải Đấu Tinh Anh đã bế quan rèn giũa gần hai năm, đang chuẩn bị thỉnh mệnh một mình tiến vào Sát Lục Chi Đô xông pha Con Đường Địa Ngục.","Tính cách":"Kiêu hãnh hiếu thắng, ngoài mị trong cương, cực kỳ trung thành với sư phụ Bỉ Bỉ Đông, nhưng đứng trước tình nghĩa lại dễ rơi vào giằng xé.","Muốn biết":"Con Đường Địa Ngục ở Sát Lục Chi Đô ẩn chứa những cửa ải sinh tử nào, và sau này mình có gặp phải kẻ khiến tâm thần dao động hay không.","Điểm đổi mệnh":"Sớm nhìn ra thân phận thật của Đường Ngân trong Sát Lục Chi Đô cùng độc tố của Hoàng Tuyền Lộ, tránh rơi vào cảnh tình nghĩa tan vỡ và tâm thần trọng thương.","Lì xì":[{"Tên gọi":"Hương Tán Liễm Tâm Yêu Hồ Mị Ảnh","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Hương tán thanh tâm do Võ Hồn Điện điều chế; thời khắc mấu chốt ngửi vào giúp tỉnh táo tức thì, chống lại quấy nhiễu mị hoặc tinh thần thông thường.","Điểm rơi":"Hành trang"},{"Tên gọi":"Chiến Kỹ Lục Hoàng Kim Nhất Đại Võ Hồn Điện","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ghi chép thực chiến khống trường và phối hợp quấy nhiễu tinh thần của tinh anh Võ Hồn Điện, nâng cao năng lực khống chế tầm gần-trung và kháng nhiễu.","Điểm rơi":"Công pháp"},{"Tên gọi":"Hộp Hồng Bảo Thạch Giáo Hoàng Điện Ban Thưởng","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Châu báu quý hiếm Giáo Hoàng Điện ban cho Hoàng Kim Nhất Đại; quy đổi ra tiền tệ giá trị cao theo phần hiện tại (ở Thần Giới chuyển vào Hành trang).","Điểm rơi":"Ví tiền"},{"Tên gọi":"Bí Pháp Ngưng Thị Tinh Thần Thiên Hồ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Bí thuật dùng Tinh thần lực ngưng tụ uy áp đồng tử hồ ly chấn nhiếp đối thủ; tu luyện giúp tăng vững vàng điểm số Tinh thần lực.","Điểm rơi":"Tinh thần lực"}],"Lời mở đầu":"Hồ Liệt Na của Võ Hồn Điện xin chào. Nghe nói nơi này hỏi được tiền đồ, chẳng hay có ai từng đi qua Con Đường Địa Ngục ở Sát Lục Chi Đô chưa?"},{"Họ tên":"Hoắc Vũ Hạo","Phần":"Đấu 2","Thời điểm":"Ngày 10 tháng 09 năm 12631 Đấu La lịch","Phong ấn":"Đường Môn","Hoàn cảnh":"Vừa mượn danh ngạch Đường Môn vào Ngoại viện Sử Lai Khắc, ở chung phòng với Vương Đông Nhi, trong thức hải ẩn giấu Thiên Mộng Băng Tằm cùng tàn hồn Y Lai Khắc Tư.","Tính cách":"Ẩn nhẫn kiên cường, tâm tư kín kẽ, trọng ân báo nghĩa và giấu mũi nhọn cực sâu; đối mặt mối hận phủ Bạch Hổ Công Tước chỉ âm thầm nghiến răng cố gắng.","Muốn biết":"Hồn lực tiên thiên thấp kém như mình làm sao nhanh chóng mạnh lên để rửa oan cho mẹ, và hai tồn tại trong thức hải có đáng tin cậy không.","Điểm đổi mệnh":"Sớm tránh được nhiều hiểm cục giai đoạn tân sinh, Cực Bắc và Minh Đô; sớm toan tính tâm nguyện cứu mẹ và con đường trung hưng Đường Môn.","Lì xì":[{"Tên gọi":"Cá Nướng Lửa Than Bí Chế Nhà Họ Hoắc","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Món cá nướng vàng ươm vang danh ngoài cổng Sử Lai Khắc, hương thơm nức mũi; ăn vào nhanh chóng bù đắp thể lực và thư thái tâm thần.","Điểm rơi":"Hành trang"},{"Tên gọi":"Khẩu Quyết Nhập Môn Huyền Thiên Công Đường Môn","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Pháp môn vận công cơ bản Huyền Thiên Công do Đường Nhã truyền thụ; mới học đã giúp khai thông kinh mạch và nâng dần độ tinh thuần Hồn lực.","Điểm rơi":"Công pháp"},{"Tên gọi":"Pháp Ngắm Mặt Trời Sơ Giai Tử Cực Ma Đồng","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tuyệt học Đường Môn hấp nạp tử khí lúc bình minh để tôi luyện nhãn lực và thức hải; kiên trì tu tập sẽ tăng đều điểm Tinh thần lực.","Điểm rơi":"Tinh thần lực"},{"Tên gọi":"Vi Điều Khiển Tinh Thần Dò Xét Linh Mâu","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tâm đắc dò xét và chia sẻ tinh thần do Hoắc Vũ Hạo kết hợp chỉ điểm của Thiên Mộng tự tìm tòi, tăng mạnh năng lực nắm bắt thế trận.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Kính chào các vị tiền bối, vãn bối là Hoắc Vũ Hạo, chỉ mới là học sinh năm nhất Sử Lai Khắc; có điều chi mạo muội xin được lượng thứ."},{"Họ tên":"Vương Đông Nhi","Phần":"Đấu 2","Thời điểm":"Ngày 15 tháng 03 năm 12632 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Nữ cải nam trang lấy tên Vương Đông theo học Ngoại viện Sử Lai Khắc, vừa cùng Hoắc Vũ Hạo đoạt quán quân khảo hạch tân sinh, đang giấu kín thân thế.","Tính cách":"Tươi sáng kiêu hãnh, ngoài bướng trong dịu dàng, ưa sạch sẽ cầu toàn; ngoài miệng hay đấu khẩu nhưng thực chất cực trọng tình nghĩa với bằng hữu.","Muốn biết":"Những mảnh ký ức mơ hồ thỉnh thoảng hiện lên trong đầu mình rốt cuộc từ đâu tới, và sau này giữa mình với Hoắc Vũ Hạo sẽ đi tới đâu.","Điểm đổi mệnh":"Sớm thấu hiểu di chúc xưa ở Hạo Thiên Tông cùng nhân quả tại Càn Khôn Vấn Tình Cốc và Thần Giới sau này, tránh cảnh hiểu lầm chia lìa và trầm miên đau khổ.","Lì xì":[{"Tên gọi":"Túi Hương Bách Hoa Ngưng Lộ Hạo Thiên Tông","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Túi hương an thần thanh khiết do Đại Minh - Nhị Minh chuẩn bị cho nàng, giúp xua tan mệt mỏi và giúp hô hấp thổ nạp thông thuận hơn.","Điểm rơi":"Hành trang"},{"Tên gọi":"Thẻ Sách Lông Vũ Quang Minh Nữ Thần Điệp","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Thẻ ngọc vân cánh bướm ẩn chứa một tia Hồn lực Quang Minh thuần khiết; mang bên người giúp tăng nhẹ kháng tính trước khí tức hắc ám âm hàn.","Điểm rơi":"Hành trang"},{"Tên gọi":"Bút Ký Hợp Kích Hạo Đông Hạo Nguyệt","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ghi chép trải nghiệm tự thân khi cộng hưởng song Hồn lực kích phát Võ Hồn Dung Hợp Kỹ, rút ngắn đáng kể chu kỳ rèn giũa ăn ý với đồng đội.","Điểm rơi":"Công pháp"},{"Tên gọi":"Yếu Quyết Bộ Pháp Điệp Dực Lăng Không","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Kỹ xảo lướt chuyển tầm thấp nhẹ nhàng linh hoạt cùng kiếm ý né tránh, nâng cao năng lực quần chiến trên không và đổi hướng tốc độ cao.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Hứ, cái nhóm chat kỳ quái gì thế này, lại có thể nói chuyện xuyên thời đại sao? Nói trước nhé, đừng có tùy tiện dò hỏi lai lịch của bổn thiếu gia!"},{"Họ tên":"Vương Thu Nhi","Phần":"Đấu 2","Thời điểm":"Ngày 10 tháng 05 năm 12637 Đấu La lịch","Phong ấn":"Tán tu","Hoàn cảnh":"Đế Hoàng Thụy Thú Tam Nhãn Kim Nghê hóa hình mới vào Học viện Sử Lai Khắc, vừa đột phá lục hoàn Hồn Đế, tay nắm Hoàng Kim Long Thương, âm thầm chú ý Hoắc Vũ Hạo.","Tính cách":"Thanh cao lạnh lùng, thẳng thắn quả cảm; trong xương cốt mang nỗi cô độc lẫn sự rực cháy của Thụy Thú, hễ đã động lòng liền tiến thẳng không hối tiếc.","Muốn biết":"Số mệnh hóa hình bước vào nhân thế của bản thân sẽ đi về đâu, và tộc đàn Đại Sâm Lâm Tinh Đấu tương lai liệu còn lối thoát nào không.","Điểm đổi mệnh":"Sớm nhìn rõ sợi dây túc mệnh ràng buộc với người dẫn dắt vận mệnh, né khỏi kết cục hiến tế ngã xuống vì yêu vào tháng 10 năm 12637 Đấu La lịch.","Lì xì":[{"Tên gọi":"Mảnh Vảy Vàng Thụy Thú Tinh Đấu","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Một mảnh vảy cát tường do Tam Nhãn Kim Nghê rụng xuống; mang bên mình giúp ổn định khí huyết trong thời gian ngắn và tăng nhẹ trực giác tầm bảo.","Điểm rơi":"Hành trang"},{"Tên gọi":"Yếu Nghĩa Đoán Cốt Hoàng Kim Long Thể","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Cảm ngộ tôi luyện thể phách theo hướng sức mạnh cực hạn và bộc phát khí huyết; tu tập giúp tăng vọt độ bền nhục thân lẫn sức mạnh cận chiến.","Điểm rơi":"Công pháp"},{"Tên gọi":"Ấn Kỳ Phúc Tường Thụy Của Thụy Thú","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Một tia khí số tường thụy ôn hòa do Đế Hoàng Thụy Thú trao tặng, có thể giảm bớt rủi ro phản phệ một lần lúc đột phá hoặc hấp thụ Hồn hoàn.","Điểm rơi":"Trạng thái hiệu lực"},{"Tên gọi":"Tàn Ý Thấu Thị Chi Nhãn Vận Mệnh","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Ấn ký tinh thần ẩn chứa một tia cảm nhận vận mệnh; hấp thụ giúp tăng Tinh thần lực và nhạy bén hơn trước sơ hở trong hiểm cục.","Điểm rơi":"Tinh thần lực"}],"Lời mở đầu":"Là bí cảnh thức hải kỳ dị của nhân loại ư? Nếu thật sự nhìn thấu được tận cùng vận mệnh, cũng đáng để ta nán lại lắng nghe."},{"Họ tên":"Đường Nhã","Phần":"Đấu 2","Thời điểm":"Ngày 15 tháng 08 năm 12637 Đấu La lịch","Phong ấn":"Thánh Linh Giáo","Hoàn cảnh":"Thức tỉnh Ám Hắc Lam Ngân Thảo sa vào Thánh Linh Giáo trở thành Lam Ngân Thánh Nữ, ký ức cũ bị tà dược phong tỏa, chỉ thỉnh thoảng thấy trống rỗng trong giấc mơ.","Tính cách":"Lúc này bề ngoài lạnh lẽo cô độc mang đầy tà ý và lệ khí, nhưng sâu trong tiềm thức vẫn sót lại chút khao khát mơ hồ về hơi ấm và cố nhân.","Muốn biết":"Bóng dáng Lam Điện Bá Vương Long hay lướt qua trong đầu rốt cuộc là ai, và Thánh Linh Giáo đã che giấu mình chuyện gì.","Điểm đổi mệnh":"Nhờ cao nhân trong nhóm chỉ rõ ký ức cũ Đường Môn và chân tướng tà dược của Thánh Linh Giáo, sớm tỉnh táo thoát khốn trùng phùng với Bối Bối và Đường Môn.","Lì xì":[{"Tên gọi":"Bản Vẽ Tàn Cơ Quát Thất Truyền Đường Môn","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Nửa cuộn bản thảo ám khí Đường Môn cũ mà Đường Nhã vô tình giữ sát bên mình, giúp nghiên cứu chế tạo cơ quan tinh xảo và ám khí.","Điểm rơi":"Nghề phụ trợ"},{"Tên gọi":"Hạt Giống Độc Đằng Ám Hắc Lam Ngân","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Hạt giống Lam Ngân biến dị mang độc tính thôn phệ bá đạo; thúc giục khéo léo có thể dùng làm độc trận khốn địch hoặc kỳ tài luyện độc.","Điểm rơi":"Hành trang"},{"Tên gọi":"Độc Đan Thực Cốt Bí Chế Thánh Linh Giáo","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Độc vật phòng thân cao giai của Tà Hồn Sư; dùng cẩn trọng có thể lập tức làm tan rã hộ thể Hồn lực của đối thủ dưới cùng cấp (chính đạo kiêng kỵ).","Điểm rơi":"Hành trang"},{"Tên gọi":"Phù Hộ Hồn Huyền Minh Thánh Nữ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Mật phù Thánh Linh Giáo ban cho Thánh nữ để chống chính đạo sưu hồn tinh thần, có thể triệt tiêu một lần xung kích tinh thần của cường địch.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Lam Ngân Thánh Nữ của Thánh Linh Giáo. Nếu các ngươi thật sự biết cái tên và kẻ thù mà ta đã quên, cứ việc ra giá."},{"Họ tên":"Tuyết Đế","Phần":"Đấu 2","Thời điểm":"Ngày 10 tháng 06 năm 12632 Đấu La lịch","Phong ấn":"Tán tu","Hoàn cảnh":"Chúa tể Cực Bắc Băng Nguyên, đại hạn bảy mươi vạn năm cận kề mà tìm Băng Đế không thấy, đang chuẩn bị một mình chọn hóa hình trọng tu.","Tính cách":"Thanh lãnh tuyệt trần, cao khiết uy nghiêm, luôn nặng lòng với sinh linh Cực Bắc Băng Nguyên; trước an nguy đồng tộc tuyệt đối không nhượng bộ.","Muốn biết":"Băng Đế hiện giờ đang ở phương nào, và tháng sau mình lựa chọn hóa hình trọng tu có bình an vượt qua cửa ải non nớt ban đầu không.","Điểm đổi mệnh":"Sớm biết cường giả nhân loại mang theo Phong Thần Đài đang mai phục tại Cực Bắc, tránh kiếp nạn bị phong ấn thành phôi thai khi hóa hình vào tháng 07 năm 12632 Đấu La lịch.","Lì xì":[{"Tên gọi":"Tinh Thể Băng Tủy Vạn Niên Cực Bắc","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Băng tinh chí thuần sản xuất từ vùng lõi Cực Bắc; Hồn sư hoặc Hồn thú hệ Băng hấp thụ giúp ngưng luyện Hồn lực, bình ổn táo hỏa.","Điểm rơi":"Hành trang"},{"Tên gọi":"Đồ Ý Cảnh Tuyết Đế Tam Tuyệt · Đế Kiếm","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bức quán tưởng kiếm ý do Hung thú bảy mươi vạn năm dùng Cực Chí Chi Băng khắc họa; tham ngộ giúp tăng vọt kiếm kỹ và uy thế sát phạt hệ Băng.","Điểm rơi":"Công pháp"},{"Tên gọi":"Lộ Tôi Thể Suối Băng Hàn Cực","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Ba giọt linh lộ ngưng tụ từ suối Hàn Cực nơi Cực Bắc; kết hợp vận công giúp tôi luyện gân cốt và áp chế tà hỏa độc nhiệt phản phệ.","Điểm rơi":"Hành trang"},{"Tên gọi":"Ấn Hộ Mệnh Cực Hàn Băng Thiên Tuyết Nữ","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Một đạo ấn ký hàn mang cực hạn do Tuyết Đế tùy tay phong tồn; kích hoạt lúc nguy cấp có thể đóng băng đối thủ cùng đại tầng bậc trong ba nhịp thở.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Tạo vật nhân loại mà lại xuyên thấu được phong tuyết Cực Bắc chạm thẳng tới linh thức của bổn đế sao? Nếu biết tung tích Băng Nhi, bổn đế ắt trọng tạ."},{"Họ tên":"Mã Tiểu Đào","Phần":"Đấu 2","Thời điểm":"Ngày 20 tháng 09 năm 12632 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Đại sư tỷ Nội viện Sử Lai Khắc, vừa mượn Cực Chí Chi Băng của Hoắc Vũ Hạo tạm áp chế tà hỏa, sắp dẫn đội xuất chinh Giải Đấu Toàn Đại Lục.","Tính cách":"Nóng nảy thẳng thắn, kiêu hãnh rực cháy, trọng nghĩa khí bênh vực đồng môn; ghét nhất cảnh đệ tử Sử Lai Khắc phải chịu nửa phần ấm ức.","Muốn biết":"Tà hỏa Phượng Hoàng quấy phá trong người có nhổ tận gốc được không, và sau này bản thân liệu có đột phá nổi cực hạn.","Điểm đổi mệnh":"Sớm đề phòng biến cố hắc hỏa của Thẩm Phán Chi Kiếm tại chung kết tháng 10 năm 12632 Đấu La lịch và kiếp nạn mất tích rơi vào Thánh Linh Giáo năm sau.","Lì xì":[{"Tên gọi":"Thủ Ký Hỏa Luyện Nội Viện Sử Lai Khắc","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Tâm đắc khống hỏa bộc phát hệ Cường Công do Mã Tiểu Đào chỉnh lý, giúp Hồn sư hệ Hỏa hoặc Cường Công tăng độ chuẩn xác khi xuất chiêu.","Điểm rơi":"Công pháp"},{"Tên gọi":"Lõi Hồn Đạo Tinh Hỏa Xích Diễm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Lõi kim loại thuộc tính hỏa độ tinh thuần cao cấp 5 trong kho Nội viện, thích hợp dùng rèn đúc hoặc cải tạo Hồn đạo khí hệ Hỏa.","Điểm rơi":"Hành trang"},{"Tên gọi":"Ngọc Phù Hộ Thân Liệt Diễm Phượng Hoàng","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ngọc đỏ ẩn chứa một tia liệt diễm bản nguyên Tà Hỏa Phượng Hoàng; lúc kịch chiến có thể đánh tan hàn độc hoặc tăng uy năng một kích hệ Hỏa.","Điểm rơi":"Hành trang"},{"Tên gọi":"Chứng Từ Cống Hiến Lịch Luyện Nội Viện","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Phiếu kim tiền trợ cấp khảo hạch thực chiến Nội viện Sử Lai Khắc của Mã Tiểu Đào, quy đổi vào Ví tiền theo phần hiện tại (Thần Giới chuyển Hành trang).","Điểm rơi":"Ví tiền"}],"Lời mở đầu":"Ai đang giở trò thế? Cơ mà trong nhóm này thật sự có cao nhân các triều đại à? Vậy mau nói xem thứ tà hỏa trên người ta chữa dứt điểm bằng cách nào!"},{"Họ tên":"Độc Bất Tử","Phần":"Đấu 2","Thời điểm":"Ngày 18 tháng 05 năm 12634 Đấu La lịch","Phong ấn":"Bản Thể Tông","Hoàn cảnh":"Tông chủ Bản Thể Tông cấp chín mươi tám, vừa tới Sử Lai Khắc tranh giành Hoắc Vũ Hạo bất thành, đang theo dõi sát sao động thái của Đế quốc Nhật Nguyệt.","Tính cách":"Cuồng ngạo bênh người mình, quái gở hào liệt, hành sự bất câu tiểu tiết nhưng cực kỳ coi trọng đại nghĩa gia quốc và cốt khí đồng bào.","Muốn biết":"Bí pháp thức tỉnh lần hai của Bản Thể Tông có đơm hoa kết trái trên người Hoắc Vũ Hạo không, và khi nào Đế quốc Nhật Nguyệt khai chiến toàn diện.","Điểm đổi mệnh":"Sớm nhìn thấu cục mai phục câu kết giữa Đế quốc Nhật Nguyệt và Thánh Linh Giáo, né khỏi kiếp nạn ngã xuống khi đột kích Minh Đô vào tháng 05 năm 12640 Đấu La lịch.","Lì xì":[{"Tên gọi":"Cao Tôi Thể Đoán Cốt Bản Thể Tông","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Dược cao luyện thể bí truyền của Bản Thể Tông; phối hợp khổ luyện cường độ cao giúp tăng vững gân cốt nhục thân và sức chịu đựng khi hấp thụ Hồn hoàn.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tổng Cương Thức Tỉnh Lần Hai Bản Thể Võ Hồn","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tâm pháp bí truyền Bản Thể Tông trân tàng của Độc Bất Tử; người có Bản Thể Võ Hồn đọc sẽ lay động thức tỉnh lần hai, Võ Hồn khác cũng cố bản mạnh mẽ.","Điểm rơi":"Công pháp"},{"Tên gọi":"Châu Tị Độc Thiên Độc Ngưng Lộ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Kỳ châu được Độc Bất Tử dùng bản nguyên Bích Độc ôn dưỡng nhiều năm; mang theo bên người làm suy yếu mạnh kịch độc và chướng khí dưới Thần cấp.","Điểm rơi":"Hành trang"},{"Tên gọi":"Kình Quyết Bá Thể Siêu Cấp Đấu La","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Bí pháp phát lực cận chiến bá đạo ngưng luyện khí huyết chấn địch trong một kích, tăng mạnh uy năng đối công trực diện và phá phòng.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Ha ha ha ha! Thú vị lắm, lão phu Độc Bất Tử! Nhà ai trong nhóm giấu mầm non Bản Thể Võ Hồn ngon nghẻ thì mau xưng danh đi nào!"},{"Họ tên":"Đường Vũ Đồng","Phần":"Thần Giới","Thời điểm":"Ngày 10 tháng 06 năm 22625 Đấu La lịch","Phong ấn":"Thần Giới","Hoàn cảnh":"Vừa đại hôn cùng Hoắc Vũ Hạo chưa lâu, sống ẩn cư tại nhà gỗ trong rừng Thần Giới, chưa hề nhận ra sóng ngầm đang cuộn trào ở Ủy ban Thần Giới.","Tính cách":"Kiều tiếu linh động, che chở người thân mãnh liệt, yêu ghét rạch ròi; gặp nguy cơ liên quan tới cha mẹ và người yêu liền hóa thành Điệp Thần kiên quyết không lùi.","Muốn biết":"Vì sao gần đây bầu không khí Thần Giới nặng nề thế, và nương thân Tiểu Vũ mới mang thai cùng đệ đệ liệu có gặp nguy hiểm không.","Điểm đổi mệnh":"Sớm phát hiện mưu đồ mở rộng Thần Giới đoạt trung khu của Hủy Diệt Chi Thần cùng họa Kim Long Vương phá phong ấn, sớm bày bố bảo vệ song thân và ấu đệ mới sinh.","Lì xì":[{"Tên gọi":"Mứt Linh Quả Rừng Thần Giới","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Món mứt làm từ linh quả thanh ngọt Thần Giới; phàm nhân ăn vào tẩy rửa kinh mạch, hồi đầy khí huyết tinh thần và tăng nhẹ nội hàm Hồn lực.","Điểm rơi":"Hành trang"},{"Tên gọi":"Vi Quang Cánh Bướm Quang Minh Long Thần","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Một tia bản nguyên Quang - Ám thuần khiết do Điệp Thần ngưng luyện; luyện hóa giúp tinh thuần Hồn lực Quang Ám và khiến tinh thần thêm thanh minh.","Điểm rơi":"Trạng thái hiệu lực"},{"Tên gọi":"Thần Vận Thân Pháp Tử Kim Điệp Ảnh","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Cảm ngộ thiểm bộ hư không do Thần cấp hai Điệp Thần lưu lại, quy đổi theo thước đo phàm gian thành kỹ nghệ né tránh Mẫn Công cực phẩm.","Điểm rơi":"Công pháp"},{"Tên gọi":"Dây Kết Đồng Tâm Chúc Phúc Điệp Thần","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Dây kết linh vận tự tay bện tại Thần Giới; mang bên người giúp tăng cộng hưởng Võ Hồn và độ ăn ý hợp kích với đồng bạn thân thiết.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Ủa, lại kết nối được với Đại lục Đấu La ở các thời đại khác nhau cơ à? Đừng nói với Vũ Hạo nhé, để ta xem trong nhóm có những ai trước đã!"},{"Họ tên":"Mã Hồng Tuấn","Phần":"Thần Giới","Thời điểm":"Ngày 20 tháng 05 năm 22625 Đấu La lịch","Phong ấn":"Thần Giới","Hoàn cảnh":"Là Phượng Hoàng Chi Thần cấp hai nằm cô độc bên hồ dung nham Thần Giới gần hai vạn năm, luôn day dứt vì năm xưa không thể đưa Bạch Trầm Hương cùng thành thần.","Tính cách":"Sự hóm hỉnh ngày xưa đã hóa thành nỗi si tình trầm lặng và cô độc; ngoài lạnh trong nóng, trọng tình nghĩa, nghe nhắc tên cố nhân vẫn không kìm được xúc động.","Muốn biết":"Liệu có còn một tia cơ duyên nào bù đắp nỗi tiếc nuối năm xưa không, và Thần Giới sắp tới có thật sự sắp xảy ra đại sự hay không.","Điểm đổi mệnh":"Xốc lại thần hồn cô quạnh để sớm đề phòng đại kiếp Thần Giới, chuẩn bị nghênh chiến hiệp phòng Thần Khu và tháo gỡ nút thắt hai vạn năm trong lòng.","Lì xì":[{"Tên gọi":"Viêm Tinh Địa Hỏa Hồ Dung Nham","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hỏa tinh đỏ thẫm kết tụ hai vạn năm dưới đáy hồ địa hỏa Thần Giới; Hồn sư hệ Hỏa luyện hóa giúp tôi luyện Hỏa ý cực hạn và tăng tu vi.","Điểm rơi":"Hành trang"},{"Tên gọi":"Hỏa Quyết Phượng Hoàng Thập Thủ Liệt Dương","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Cảm ngộ cả đời của Phượng Hoàng Chi Thần khi hóa tà hỏa thành Thuần Dương Chân Hỏa, giúp triệt tiêu phản phệ hệ Hỏa và tăng uy năng hỏa công.","Điểm rơi":"Công pháp"},{"Tên gọi":"Lông Vũ Xích Kim Thần Hỏa Đoán Thể","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Một chiếc lông phượng hoàng rụng xuống chứa dư ôn Thần Hỏa của Mã Hồng Tuấn; hộ thể thời khắc sinh tử cản được một kích trọng thương cùng đại tầng bậc.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tàn Ý Dục Hỏa Phượng Hoàng Niết Bàn","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Pháp môn bộc phát chiến đấu dẫn động sinh cơ dồi dào cùng ngọn lửa dữ; khi trọng thương tuyệt cảnh có thể giữ vững thương thế tạm thời phản công.","Điểm rơi":"Năng lực thiên phú"}],"Lời mở đầu":"Hai vạn năm rồi chẳng có ai quấy rầy sự thanh tịnh của ta... Nhóm Chat Xuyên Thời Đại? Nếu thật sự có cách giúp ta gặp lại Trầm Hương, Thần tinh đều cho ngươi hết."},{"Họ tên":"Hủy Diệt Chi Thần","Phần":"Thần Giới","Thời điểm":"Ngày 01 tháng 07 năm 22625 Đấu La lịch","Phong ấn":"Thần Giới","Hoàn cảnh":"Chấp chưởng Thần vị Hủy Diệt, muốn khuếch trương Trung khu Thần Giới nhưng bất đồng quan điểm với Đường Tam, đang bí mật tập hợp Thất Nguyên Tội Thần chuẩn bị đoạt quyền.","Tính cách":"Cô cao uy nghiêm, sắc bén cấp tiến, cố chấp bảo thủ; duy chỉ với ái thê Sinh Mệnh Nữ Thần lại dịu dàng kiềm chế và giữ trọn lời hứa.","Muốn biết":"Sau khi mở rộng Thần Giới thì Thần Giới có thực sự phồn vinh vạn cổ hay không, và lời tiên đoán bảo thủ của Hải Thần Đường Tam có mấy phần thật.","Điểm đổi mệnh":"Sớm thấu hiểu mở rộng Thần Giới sẽ châm ngòi Kim Long Vương phá phong ấn và đại kiếp loạn lưu thời không diệt thế, kịp dừng cương trước vực thẳm để không cùng Sinh Mệnh Nữ Thần tuẫn tiết.","Lì xì":[{"Tên gọi":"Tinh Hạch Tử Lôi Cổ Bảo Hủy Diệt","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Lôi tinh sinh ra khi Thần lực Hủy Diệt thấm vào mạch khoáng Thần Giới; luyện hóa tăng mạnh sức xuyên phá của thuộc tính Lôi Đình và Hủy Diệt.","Điểm rơi":"Hành trang"},{"Tên gọi":"Bí Thuật Ngưng Phong Ý Niệm Hủy Diệt","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tâm pháp chí cao dung nhập ý vận phá diệt vào chiêu thức phá phòng, quy đổi theo đại tầng bậc của nhân vật chính, chuyên khắc chế hộ tráo phòng ngự.","Điểm rơi":"Công pháp"},{"Tên gọi":"Ấn Hộ Đạo Thần Lôi Tử Ý","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Một tia lôi vận do Hủy Diệt Thần Vương tùy tay phong tồn (giới hạn theo đại tầng bậc hiện tại), có thể chấn nát lĩnh vực đồng cấp và trọng thương cường địch.","Điểm rơi":"Hành trang"},{"Tên gọi":"Pháp Tôi Luyện Thần Thức Phá Giới","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Pháp môn cấp Thần Vương rèn giũa độ sắc bén cho thức hải; phàm nhân tu tập vượt bình cảnh Tinh thần lực và miễn nhiễm uy áp tinh thần thông thường.","Điểm rơi":"Tinh thần lực"}],"Lời mở đầu":"Chút kỳ âm dị giới mà cũng dám vọng thẳng vào thức hải bổn vương? Đã tự xưng hiểu thấu tương lai, vậy thử nói xem mở rộng Thần Giới rốt cuộc là đúng hay sai!"},{"Họ tên":"Sinh Mệnh Nữ Thần","Phần":"Thần Giới","Thời điểm":"Ngày 05 tháng 07 năm 22625 Đấu La lịch","Phong ấn":"Thần Giới","Hoàn cảnh":"Sống ẩn cư trong nhà gỗ ở Rừng Sinh Mệnh, nhận thấy mâu thuẫn giữa phu quân Hủy Diệt Chi Thần và Đường Tam ngày càng gay gắt, lo lắng Thần Giới bùng nổ nội loạn.","Tính cách":"Ôn nhu từ bi, lý trí công tâm, ngoài mềm trong cứng; vì bảo vệ chúng sinh và phu quân sẵn sàng thiêu cháy trọn vẹn bản nguyên bản thân.","Muốn biết":"Làm sao khuyên giải Tiểu Tử từ bỏ kế hoạch đoạt trung khu cực đoan, và Thần Giới chẳng bao lâu nữa sẽ đón kiếp nạn kinh thiên nào.","Điểm đổi mệnh":"Mượn chân tướng tương lai tâm tình khuyên giải phu quân, hóa giải mâu thuẫn nội bộ Ủy ban Thần Giới, tránh kết cục cả hai cùng thiêu đốt thần hồn sáng thế mà ngã xuống.","Lì xì":[{"Tên gọi":"Thần Lộ Sớm Mai Cổ Thụ Sinh Mệnh (một giọt)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Thần lộ sinh cơ chí thuần do Cổ Thụ Sinh Mệnh ngưng tụ; uống vào lập tức ổn định trọng thương cận tử, bù đầy khí huyết và làm chậm suy kiệt.","Điểm rơi":"Hành trang"},{"Tên gọi":"Hạt Giống Linh Mộc Rừng Sinh Mệnh","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hạt giống linh thiêng thấm hơi thở Sinh Mệnh Thần Vương; mang bên người từ từ tẩm bổ ám thương kinh mạch và tăng độ thân hòa Võ Hồn Thực Vật.","Điểm rơi":"Hành trang"},{"Tên gọi":"Điều Tức Quyết Vạn Vật Sinh Tức","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Công pháp dưỡng nguyên ôn nhuận do Sinh Mệnh Nữ Thần truyền dạy; vận chuyển giúp thương thế và Hồn lực hồi phục nhanh chóng và hóa giải phản phệ bạo lệ.","Điểm rơi":"Công pháp"},{"Tên gọi":"Thúy Quang Hộ Mệnh Sinh Mệnh Thần Vương","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Trạng thái chúc phúc ẩn chứa dư âm sinh cơ sáng thế (không vượt đại tầng bậc), lúc nguy cấp cưỡng ép giữ mạng nối mạch và trừ khử phàm độc.","Điểm rơi":"Trạng thái hiệu lực"}],"Lời mở đầu":"Kính chào chư vị. Nghe nói chốn này chiếu rọi được nhân quả vạn cổ, chẳng hay có thể cho ta hay, gần đây Thần Giới liệu có tai ương huyết quang nào chăng?"},{"Họ tên":"Đường Vũ Lân","Phần":"Đấu 3","Thời điểm":"Ngày 20 tháng 12 năm 22638 Đấu La lịch","Phong ấn":"Đường Môn","Hoàn cảnh":"Vừa xuất quan từ lớp Không Đông Hải trở thành Thợ rèn cấp bốn, chuẩn bị thi vào Học viện Sử Lai Khắc, đang đau đầu vì phá phong ấn Kim Long Vương và mua linh vật.","Tính cách":"Tươi sáng kiên cường, chịu thương chịu khó, cực kỳ bênh bạn bè lại tính toán chi li từng đồng; sức ăn kinh người nhưng chưa bao giờ cúi đầu trước nghịch cảnh.","Muốn biết":"Phong ấn Kim Long Vương trong người phía sau hung hiểm tới mức nào, và cô em gái Na Nhi mất tích cùng cha mẹ ruột rốt cuộc đang ở đâu.","Điểm đổi mệnh":"Sớm đề phòng âm mưu của Thánh Linh Giáo và Truyền Linh Tháp, chuẩn bị sớm để bảo vệ Học viện Sử Lai Khắc cùng những đồng bạn yêu thương bên cạnh.","Lì xì":[{"Tên gọi":"Khối Trầm Ngân Thiên Đoán Nhất Phẩm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Kim loại hiếm Thiên Đoán Hữu Linh do chính tay Đường Vũ Lân rèn đúc, dùng làm vật liệu tuyệt phẩm cho Đấu khải nhất tự, Hồn đạo khí hoặc ám khí.","Điểm rơi":"Hành trang"},{"Tên gọi":"Tâm Đắc Rèn Đúc Loạn Phi Phong & Điệp Chùy","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Sổ tay rèn đúc và liên kích trọng khí dung hợp kỹ xảo tá lực Đường Môn, giúp tăng vững trình độ nghề rèn và sự liền mạch phát lực.","Điểm rơi":"Nghề phụ trợ"},{"Tên gọi":"Pháp Điều Tức Khí Huyết Kim Long","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Pháp dẫn dắt luyện thể do Đường Vũ Lân tự tìm tòi khi áp chế xung đột khí huyết, tăng độ dẻo dai khí huyết nhục thân và sức bền chống đói.","Điểm rơi":"Công pháp"},{"Tên gọi":"Phiếu Chuyển Khoản Năm Vạn Liên Bang Tệ","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Chứng từ Liên Bang Tệ do Đường Vũ Lân nhận làm thêm nghề rèn tích cóp được, quy đổi theo tiền tệ phần hiện tại (Thần Giới chuyển Hành trang).","Điểm rơi":"Ví tiền"}],"Lời mở đầu":"Cháu chào các tiền bối ạ! Cháu là Đường Vũ Lân, biết rèn sắt mà nấu ăn cũng khéo lắm; nếu tiền bối nào thiếu kim loại Thiên Đoán có thể tìm cháu đổi lấy chỉ điểm nha!"},{"Họ tên":"Cổ Nguyệt Na","Phần":"Đấu 3","Thời điểm":"Ngày 20 tháng 09 năm 22644 Đấu La lịch","Phong ấn":"Truyền Linh Tháp","Hoàn cảnh":"Vừa định tình với Đường Vũ Lân tại Hải Thần Duyên và nhận dây chuyền vảy vàng, lập tức trở về Truyền Linh Tháp mưu cầu đại quyền, rơi vào giằng xé giữa tình cảm và sứ mệnh.","Tính cách":"Thanh lãnh cô cao, trí tuệ thâm trầm, mang uy nghi Ngân Long Vương; duy chỉ trước mặt Đường Vũ Lân mới lộ nét dịu dàng và giằng xé đau khổ.","Muốn biết":"Giữa nhân loại và Hồn thú liệu có tồn tại con đường thứ ba cùng chung sống phồn vinh, để không phải rút kiếm chĩa vào Đường Vũ Lân hay không.","Điểm đổi mệnh":"Sớm nhìn thấu mưu tính của Vị diện Thâm Uyên và Thiên Cổ Đông Phong, tìm phương sách hóa giải tử kết nhân - thú để tránh cảnh chiến trận cuối cùng cả hai đều tự đóng băng.","Lì xì":[{"Tên gọi":"Lệnh Bài Thăng Linh Đài Cao Giai Truyền Linh Tháp","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tín vật cảm ứng bí cảnh do tầng lớp cao Truyền Linh Tháp ký phát; ở Đấu 3 dùng vào Thăng Linh Đài cao cấp, các thời đại khác quy đổi thành bí bảo tu luyện Hồn linh.","Điểm rơi":"Hành trang"},{"Tên gọi":"Quán Tưởng Pháp Thất Thải Chưởng Khống Nguyên Tố","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hiểu biết bản nguyên của Ngân Long Vương về bảy nguyên tố Địa Thủy Hỏa Phong Quang Minh Hắc Ám Không Gian; nghiên đọc tăng mạnh năng lực khống chế nguyên tố.","Điểm rơi":"Công pháp"},{"Tên gọi":"Nhẫn Trữ Vật Không Gian Vảy Ngân Long","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Nhẫn trữ vật hiếm gặp ẩn chứa sức mạnh không gian Ngân Long, dung tích rộng lớn và mang sẵn hiệu quả làm ổn định nhẹ hơi thở không gian.","Điểm rơi":"Hành trang"},{"Tên gọi":"Chúc Phúc Thân Hòa Nguyên Tố Long Thần","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Trạng thái cộng hưởng nguyên tố do Cổ Nguyệt Na dùng bản nguyên Ngân Long ban tặng, tạm thời tăng cường uy năng Hồn kỹ nguyên tố chủ thuộc tính.","Điểm rơi":"Trạng thái hiệu lực"}],"Lời mở đầu":"Tiếng nói xuyên qua thời đại ư... Nếu ngươi thật sự thấy được tương lai, hãy nói cho ta biết: Hồn thú nhất tộc và nhân loại lẽ nào chỉ có thể một mất một còn?"},{"Họ tên":"Vân Minh","Phần":"Đấu 3","Thời điểm":"Ngày 15 tháng 10 năm 22644 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Các chủ Hải Thần Các Học viện Sử Lai Khắc, Chuẩn Thần mạnh nhất đương đại Kình Thiên Đấu La, vừa tiễn Thất Quái đương đại đi quân huấn, chưa hề biết âm mưu Đạn Thí Thần.","Tính cách":"Trầm ổn uy nghiêm, ngạo nghễ nhìn xuống thiên hạ nhưng mang tấm lòng son sắt; hết mực che chở Sử Lai Khắc và ái thê Nhã Lị, thà gãy không cong.","Muốn biết":"Phái diều hâu Liên Bang, Truyền Linh Tháp và Thánh Linh Giáo trong bóng tối rốt cuộc đang ủ mưu độc kế gì nhắm vào Sử Lai Khắc.","Điểm đổi mệnh":"Sớm hay tin tử cục hai quả Đạn Thí Thần cấp 12 tập kích thành vào tháng 06 năm 22645 Đấu La lịch, kịp phá âm mưu bảo toàn Hải Thần Các và tính mạng.","Lì xì":[{"Tên gọi":"Tàn Quyển Thương Ý Kình Thiên Thần Thương","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Chí lý thương đạo do Chuẩn Thần đệ nhất đương đại tự tay ngưng ý viết thành; tham ngộ giúp sát phạt trường binh và độ sắc bén phá không lột xác hoàn toàn.","Điểm rơi":"Công pháp"},{"Tên gọi":"Tâm Đắc Tôi Luyện Tinh Thần Chuẩn Thần","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bí yếu mài giũa Tinh thần lực của Vân Minh sau khi bước qua Thần Nguyên Cảnh; nghiên đọc giúp tăng mạnh điểm Tinh thần lực và giữ vững thức hải.","Điểm rơi":"Tinh thần lực"},{"Tên gọi":"Bí Pháp Uẩn Linh Kim Loại Thiên Đoán","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tâm pháp ôn dưỡng Đấu khải và khí vật cao giai trân tàng tại Hải Thần Các, nâng cao độ hòa hợp khí vật và cảnh giới nghề phụ trợ rèn đúc.","Điểm rơi":"Nghề phụ trợ"},{"Tên gọi":"Lá Linh Hoàng Kim Cổ Thụ Hải Thần Các","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Chiếc lá xanh biếc thấm đẫm hơi thở sinh mệnh nồng đậm của Hoàng Kim Cổ Thụ; lúc nguy cấp ngậm nuốt giúp trị thương tức tốc và xua tan ăn mòn âm tà.","Điểm rơi":"Hành trang"}],"Lời mở đầu":"Chủ nhân Hải Thần Các Sử Lai Khắc, Vân Minh. Các hạ có thể lặng lẽ xuyên qua thức hải Thần Nguyên Cảnh của ta, ắt chẳng phải tầm thường, xin mời chỉ giáo."},{"Họ tên":"Vũ Trường Không","Phần":"Đấu 3","Thời điểm":"Ngày 10 tháng 07 năm 22635 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Sau nỗi đau mất Long Băng thì về giảng dạy lớp Không Đông Hải, vừa đột phá thất hoàn Hồn Thánh, một mặt nghiêm khắc rèn luyện nhóm Đường Vũ Lân, một mặt đóng băng cửa lòng.","Tính cách":"Lạnh lùng cô ngạo, ngoài lạnh trong nóng, ưa sạch sẽ kỷ luật nghiêm; cực kỳ bênh học trò, sẵn lòng dùng tấm áo trắng che gió chắn tuyết cho đệ tử.","Muốn biết":"Mấy đứa nhỏ lớp Không có thật sự thi đỗ vào Sử Lai Khắc không, và bao giờ mới tự tay chém đầu kẻ chủ mưu hại chết Long Băng năm xưa.","Điểm đổi mệnh":"Sớm nhìn thấu động thái của Truyền Linh Tháp và Thánh Linh Giáo, bảo vệ lứa thiếu niên lớp Không cùng ngọn lửa học viện, bước ra khỏi ngục băng tự giam lòng mình.","Lì xì":[{"Tên gọi":"Kiếm Phổ Băng Kiếm Cơ Bản Thiên Sương Kiếm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Kiếm quyết khoái kiếm lạnh lẽo và ngưng phong băng ý do Vũ Trường Không đích thân truyền lại, tu tập giúp tăng rõ độ chuẩn xác kiếm thuật và khống chế hệ Băng.","Điểm rơi":"Công pháp"},{"Tên gọi":"Bản Thảo Thiết Kế Đấu Khải Nhất Tự Thiên Băng","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Bản mẫu thiết kế Đấu khải nhất tự do chính Vũ Trường Không từng dùng năm xưa, cực kỳ thích hợp để học thiết kế Cơ giáp - Đấu khải và bài trí pháp trận.","Điểm rơi":"Nghề phụ trợ"},{"Tên gọi":"Khăn Tay Tố Bạch Băng Tâm Thanh Thần","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Khăn lụa trắng muốt vương khí tức thanh lãnh của Thiên Sương Kiếm; mang bên người giúp định thần giải nhiệt, làm dịu nhẹ tâm trạng nôn nóng.","Điểm rơi":"Hành trang"},{"Tên gọi":"Thực Chiến Lục Thể Năng Đặc Huấn Lớp Không","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Cương yếu huấn luyện kết tinh tinh túy thực chiến do Vũ Trường Không giảng dạy, luyện theo giúp tăng tốc mài giũa phối hợp thân pháp và phản ứng lâm trận.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Thật vớ vẩn. Nếu không có việc hệ trọng, đừng làm phiền buổi đặc huấn thực chiến chiều nay của lớp Không."},{"Họ tên":"Nguyên Ân Dạ Huy","Phần":"Đấu 3","Thời điểm":"Ngày 05 tháng 01 năm 22639 Đấu La lịch","Phong ấn":"Sử Lai Khắc","Hoàn cảnh":"Mới vào Ngoại viện Sử Lai Khắc làm học sinh vừa học vừa làm chưa lâu, giấu kín bí mật song sinh Thái Thản Cự Viên và Đọa Lạc Thiên Sứ, lo sợ huyết mạch mất kiểm soát.","Tính cách":"Lạnh cứng tự chế, tự tôn hiếu thắng, trầm ổn bênh đồng đội; dùng lớp vỏ cô độc lạnh nhạt để che giấu nỗi sợ dành cho chí thân và huyết mạch phản phệ.","Muốn biết":"Sự phản phệ hắc ám của Võ Hồn Đọa Lạc Thiên Sứ có hóa giải triệt để được không, và gia tộc Nguyên Ân bao giờ mới rửa sạch nỗi nhục.","Điểm đổi mệnh":"Sớm biết phương pháp điều hòa song mạch Quang - Ám và đề phòng mầm họa gia tộc, sớm kề vai chiến đấu cùng đồng bạn phá ma quy tông.","Lì xì":[{"Tên gọi":"Khóa Đá Rèn Lực Gia Tộc Thái Thản Cự Viên","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Khí cụ luyện thể trọng lực gia truyền của họ Thái Thản; đeo rèn khổ tu hằng ngày giúp tăng vững vàng khí lực nhục thân và độ dẻo dai gân cốt.","Điểm rơi":"Hành trang"},{"Tên gọi":"Gói Phôi Rèn Tiết Kiệm Của Học Sinh Công Độc","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Vài khối kim loại hiếm Bách Đoán do Nguyên Ân Dạ Huy chắt bóp từng bữa dành dụm được, đủ cho tân thủ tập tay hoặc sửa chữa binh khí thông thường.","Điểm rơi":"Hành trang"},{"Tên gọi":"Kình Pháp Trọng Lực Áp Chế Thái Thản","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Pháp môn phát lực trọng quyền chấn động nhất mạch tương truyền của gia tộc Nguyên Ân, giúp chiêu thức cận chiến Cường Công kèm chấn kích phá phòng trầm hùng.","Điểm rơi":"Công pháp"},{"Tên gọi":"Tâm Quyết Ám Dực Liễm Tức Kháng Xâm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Bí pháp tĩnh tâm do Nguyên Ân Dạ Huy ngày đêm áp chế xao động từ Đọa Lạc Thiên Sứ tự tìm tòi, giúp ổn định tâm thần chống lại tâm ma hữu hiệu.","Điểm rơi":"Công pháp"}],"Lời mở đầu":"Nguyên Ân Dạ Huy. Chỉ cần thật sự giúp ta áp chế được sự phản phệ của trọng Võ Hồn kia, những thứ ta tích cóp từ làm thêm đều có thể mang ra đổi."}]};
const GF_PROMPT_CHAT = "Bạn là bộ máy sinh hội thoại ngầm cho «Nhóm Chat Xuyên Thời Đại» trong thẻ nhân vật Vũ Trụ Đấu La. Căn cứ các thông tin dưới đây, hãy tạo ra cuộc đối thoại chân thực giữa các bạn nhóm xuyên thời đại ở lượt này, cùng biến động uy vọng, cập nhật tiết lộ và tiến triển đường thế giới tại dị thời không của bạn nhóm.\n\n【Định dạng đầu ra cứng nhắc】\nChỉ được xuất ra **duy nhất một đối tượng JSON thuần hợp lệ**, mở đầu trực tiếp bằng `{` và kết thúc bằng `}`, nghiêm cấm kèm khung mã markdown (cấm ```json), lời chào hỏi, giải thích hay văn bản dư thừa:\n{\n  \"Tin nhắn\": [\n    {\"Người nói\": \"Họ tên chuẩn của bạn nhóm\", \"Nội dung\": \"Nội dung phát ngôn\", \"Lì xì\": null},\n    {\"Người nói\": \"Họ tên chuẩn của bạn nhóm\", \"Nội dung\": \"Nội dung phát ngôn\", \"Lì xì\": {\"Tên gọi\": \"<= 48 ký tự\", \"Phẩm cấp\": \"Trắng|Vàng|Tím|Đỏ|Kim|Thải\", \"Xuất xứ\": \"Đấu La\", \"Giải thích\": \"<= 220 ký tự: hiệu dụng quy đổi theo thước đo Đấu La\", \"Điểm rơi\": \"Chọn 1 trong 14 điểm rơi, cấm ghi Bảng\"}}\n  ],\n  \"Biến động uy vọng\": 0,\n  \"Cập nhật tiết lộ\": [{\"Bạn nhóm\": \"Họ tên chuẩn\", \"Nội dung\": \"<= 120 ký tự\", \"Trạng thái\": \"Chờ ứng nghiệm|Đã ứng nghiệm|Trật lất\"}],\n  \"Cập nhật đường thế giới\": [{\"Họ tên\": \"Họ tên chuẩn\", \"Đường thế giới\": \"<= 220 ký tự\"}]\n}\n\n【Ngữ cảnh đầu vào】\n- Tóm tắt nhân vật chính: {{Tóm tắt nhân vật chính}}\n- Chính văn gần đây của nhân vật chính: {{Chính văn gần đây}}\n- Chỉ dẫn nguyên tác: {{Chỉ dẫn nguyên tác}}\n- Cốt lõi tự sự: {{Cốt lõi tự sự}}\n- Khí vận nhân vật chính (tham chiếu ngoài cuộc, bạn nhóm không nhìn thấy): {{Khí vận}}\n- Khẩu vị Bot Quản Nhóm: {{Khẩu vị}}\n- Hồ sơ bạn nhóm đã vào nhóm: {{Bạn nhóm}}\n- Lịch sử nhóm chat gần đây: {{Nhóm chat gần đây}}\n- Biệt danh của nhân vật chính: {{Biệt danh}}\n- Thiết lập tự định của nhân vật chính: {{Thiết lập}}\n- Uy vọng và mức uy vọng hiện tại của nhân vật chính: {{Uy vọng}}\n- Danh sách tiết lộ hiện có: {{Tiết lộ}}\n- Phát ngôn lượt này của nhân vật chính (nếu trống thì tự khuấy động hoặc báo tin gần đây): {{Phát ngôn}}\n\n【Quy tắc sinh nội dung】\n1. **Giới hạn nhân vật và phạm vi biết tin**:\n   - `Tin nhắn[].Người nói` chỉ được phép chọn **họ tên chuẩn đầy đủ** của nhân vật Đấu La có trong `{{Bạn nhóm}}` (không dùng biệt danh hay hậu tố biến thể); khi phát thông báo nhóm có thể dùng tên Bot Quản Nhóm theo `{{Khẩu vị}}`. Nghiêm cấm nói thay nhân vật chính, nghiêm cấm đưa nhân vật từ bất kỳ tác phẩm nào ngoài 4 phần Đấu La (`Đấu 1`, `Đấu 2`, `Thần Giới`, `Đấu 3`) vào nhóm.\n   - Bạn nhóm ở nguyên trong dị thời không và thời điểm riêng của mình, khẩu khí và kiến thức phải khớp đúng thời đại và tính cách; tuyệt đối không biết tên thật, vị trí của nhân vật chính hay các từ khóa `{{Khí vận}}` ngoài cuộc, chỉ phỏng đoán nhân vật chính qua `{{Biệt danh}}`, `{{Thiết lập}}` và lời nói.\n   - Thống nhất dùng thuật ngữ Đấu La chuẩn (nguyên tác, dị thời không, bạn nhóm, Thần vị, Hồn hoàn Thần cấp, đại tầng bậc, tình nghĩa); với các tình tiết nhạy cảm chỉ nêu mốc thời gian và biến cố, tuyệt đối không viết chi tiết thô tục hoặc phản cảm.\n2. **Số lượng tin nhắn và tương tác**:\n   - Khi `{{Phát ngôn}}` có nội dung, sinh ra 2–5 hồi đáp, có thể đan xen cảm thán hoặc hỏi đáp xuyên thời đại; khi trống, sinh ra 2–4 câu chuyện trò thường ngày, kiểm chứng lời tiết lộ cũ hoặc quay lại cảm tạ / cầu cứu sau khi đổi mệnh.\n3. **Thái độ theo năm mức `{{Uy vọng}}`**:\n   - `0–19 Vô Danh Tiểu Tốt`: Nghi nhân vật chính giả thần giả quỷ, giọng điệu hờ hững chất vấn, gần như không gửi lì xì giá trị.\n   - `20–39 Mới Lộ Phong Mang`: Nửa tin nửa ngờ thăm dò, thỉnh thoảng tặng lễ tạ bậc Trắng/Vàng.\n   - `40–59 Có Chút Danh Tiếng`: Bắt đầu nảy sinh kính trọng thỉnh giáo, sẵn lòng gửi đồ sưu tầm bậc Tím/Đỏ.\n   - `60–79 Cao Nhân Trong Nhóm`: Kính gọi tiền bối, coi chỉ điểm như cọng rơm cứu mạng, đổi mệnh thành công liền hậu tạ hào phóng.\n   - `80–100 Truyền Thuyết Vạn Cổ`: Đến Phong Hào Đấu La, Hung thú thậm chí Thần Vương cũng giữ lễ đạo hữu kính sợ thỉnh giáo, sẵn lòng dâng trọng bảo bậc Kim/Thải.\n4. **Uy vọng, tiết lộ và dị thời không**:\n   - `Biến động uy vọng` là số nguyên trong khoảng `-15` đến `15`: tiết lộ trúng điểm đổi mệnh hoặc ứng nghiệm tăng `3–15`; nói bừa lộ tẩy hoặc sai lệch trừ `3–15`; hàn huyên thường ngày ghi `0`.\n   - `Cập nhật tiết lộ` chỉ xuất ra khi có phán đoán mới (`Chờ ứng nghiệm`) hoặc xác nhận phán đoán cũ (`Đã ứng nghiệm`/`Trật lất`), nếu không ghi `[]`; `Cập nhật đường thế giới` chỉ xuất ra khi dị thời không của bạn nhóm thực sự chệch hướng (không làm thay đổi tuyến chính của nhân vật chính), nếu không ghi `[]`.\n5. **Thiết luật thu phát lì xì**:\n   - Nếu `{{Phát ngôn}}` cho thấy nhân vật chính vừa gửi lì xì vào nhóm: nếu là lì xì riêng thì đúng bạn nhóm được chỉ định phải mở bao trân trọng cảm tạ; nếu là cướp lì xì ngẫu nhiên thì chọn 1 bạn nhóm hợp duyên hoặc nhanh tay nhất nhận được, những người còn lại kinh ngạc bàn tán; nếu lễ vật rất quý hoặc là trọng bản nguyên giúp đổi mệnh, người nhận có thể gửi lại 1 lì xì đáp lễ tương xứng thời đại và cập nhật `Đường thế giới`.\n   - Cả lượt tối đa 0–1 bao lì xì của bạn nhóm (cầu chỉ điểm, tạ lễ ứng nghiệm hoặc đáp lễ lì xì trọng hậu từ nhân vật chính);\n   - Cả lượt tối đa 0–1 bao lì xì, chỉ gửi khi đặt trước lễ thỉnh giáo, trọng tạ sau khi tiết lộ ứng nghiệm hoặc bị khuất phục hoàn toàn; vật phẩm bắt buộc phải là thứ bạn nhóm đó tại thời điểm hiện tại thực sự lấy ra được ở Đấu La, `Xuất xứ` cố định là `\"Đấu La\"`, phẩm cấp tương xứng với thân gia và uy vọng.\n   - `Điểm rơi` nghiêm ngặt chọn trong `Hành trang|Ví tiền|Võ Hồn|Hồn hoàn|Hồn cốt|Lĩnh vực|Công pháp|Năng lực thiên phú|Trạng thái hiệu lực|Tinh thần lực|Cấp bậc Hồn lực|Nghề phụ trợ|Khí vận|Khác` (**nghiêm cấm ghi `Bảng`**); nghiêm cấm cho thẳng Thần vị, cấm vượt đại tầng bậc, cấm viết tấn giai liên tiếp.\n";

/* Đấu La Bàn Tay Vàng · Khung quy tắc dùng chung (trích đồng bộ từ Đấu La ZOD v1.5) */

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const entriesOf = (o) => (isObj(o) ? Object.entries(o) : []);

// ───────── Hệ số quy đổi cơ bản & trợ giúp cho Danh hiệu / Chiến lực ─────────
const GOD_LEVEL = Object.freeze({ "Thần quan": 99, "Thần cấp ba": 100, "Thần cấp hai": 110, "Thần cấp một": 120, "Chuẩn Thần Vương": 135, "Thần Vương": 150 });
const BEAST_POINTS = [[10, 10], [100, 24], [1e3, 44], [1e4, 70], [5e4, 86], [1e5, 95], [1e6, 109]];
const FIERCE_POINTS = [[2e5, 98], [3e5, 100], [4e5, 101], [5e5, 103], [7e5, 105], [8e5, 108], [9e5, 108], [9.9e5, 109], [1e6, 109]];
const NON_COMBAT_BEAST = /Thiên Mộng Băng Tằm|hồn thú phi chiến đấu|không giỏi chiến đấu|không có sức chiến đấu|không có lực công kích|天梦冰蚕|非战斗魂兽|不擅战斗|无战斗力|无攻击力/iu;
function isNonCombatBeast(p) {
  if (!p) return false;
  const text = [p['Họ tên'], p['Chủng tộc'], p['Thân phận'], p['Mô tả']].filter(Boolean).join(' ');
  return NON_COMBAT_BEAST.test(text);
}
function logInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) return y0 + (Math.log10(x) - Math.log10(x0)) / (Math.log10(x1) - Math.log10(x0)) * (y1 - y0);
  }
  return points[points.length - 1][1];
}
function beastLevel(years, fierce) {
  if (!isNum(years) || years <= 0) return 0;
  if (years >= 1e6) return 109;
  if (fierce || years >= 2e5) return Math.round(logInterp(FIERCE_POINTS, Math.max(years, 2e5)));
  if (years < 10) return Math.max(1, Math.round(years));
  return Math.round(logInterp(BEAST_POINTS, years));
}
function activeSoul(p) {
  const list = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] !== 'Huyết mạch');
  const on = list.find(([, w]) => w['Đang sử dụng']);
  return on ? on[1] : list[0] ? list[0][1] : null;
}
const hasSeat = (p) => !!(p && p['Thần đồ'] && p['Thần đồ']['Thần vị']);
const isTrueGod = (p) => hasSeat(p) || !!(p && p['Thần giai'] && GOD_LEVEL[p['Thần giai']] >= 100);

/* Biến Đấu La · 2.0.0 / 3.1.0 Hệ thống Chiến lực tổng hợp toàn chiều & Xúc xắc đối kháng thực 2d10 (hàm thuần túy, không đụng DOM / z / máy chủ)
 * Phụ thuộc (cùng phạm vi): Quy tắc dùng chung; khi Tông Môn Huyết Mạch đã nạp có thể đọc bloodTier / bloodLine / BLOOD_TIERS.
 */

// ───────── 1. Thước đo Chiến lực cơ chuẩn tu vi & quy đổi hai chiều ─────────
const BASE_POWER_PTS = Object.freeze([
  [0, 8], [1, 15], [10, 100], [20, 300], [30, 1000], [40, 3200],
  [50, 10000], [60, 32000], [70, 120000], [80, 400000], [89, 1100000],
  [90, 1500000], [91, 2200000], [92, 3300000], [93, 5000000], [94, 7500000],
  [95, 16000000], [96, 24000000], [97, 36000000], [98, 55000000], [99, 90000000],
  [100, 800000000], [110, 3000000000], [120, 12000000000], [135, 50000000000],
  [150, 200000000000], [160, 500000000000],
]);

// Cơ chuẩn ba bậc Cực Hạn Đấu La cấp 99 (Chuẩn Bán Thần 9,000 vạn / Bán Thần 1.5 ức / Chuẩn Thần 2.6 ức; Thần Nguyên Cảnh tăng thêm 18%)
const PEAK_BASE_POWER = Object.freeze({ "Chuẩn Bán Thần": 90000000, "Bán Thần": 150000000, "Chuẩn Thần": 260000000 });

// Cơ chuẩn Thần giai Thần vị (Đấu 1–Đấu 3 & Thần Giới)
const GOD_BASE_POWER = Object.freeze({
  "Thần quan": 90000000,
  "Thần cấp ba": 800000000,
  "Thần cấp hai": 3000000000,
  "Thần cấp một": 12000000000,
  "Chuẩn Thần Vương": 50000000000,
  "Thần Vương": 200000000000,
});

// Cơ chuẩn niên hạn tu vi Hồn thú & Hung thú (đã bao gồm thể phách & huyết mạch nền của giống loài; Đế Thiên 80 vạn năm ~ 3.8 ức)
const BEAST_POWER_PTS = Object.freeze([
  [1, 15], [10, 100], [100, 250], [1000, 4500], [10000, 120000],
  [50000, 650000], [99999, 9500000], [100000, 18000000], [199999, 48000000],
]);
const FIERCE_POWER_PTS = Object.freeze([
  [200000, 65000000], [300000, 100000000], [400000, 135000000],
  [500000, 190000000], [700000, 280000000], [800000, 380000000],
  [900000, 430000000], [990000, 480000000], [1000000, 520000000],
]);

function expInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) {
      const t = x1 === x0 ? 0 : (x - x0) / (x1 - x0);
      return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
    }
  }
  const [x0, y0] = points[points.length - 2], [x1, y1] = points[points.length - 1];
  const slope = (Math.log(y1) - Math.log(y0)) / Math.max(1, x1 - x0);
  return Math.exp(Math.log(y1) + Math.min(30, x - x1) * slope);
}

function logLogInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) {
      const t = (Math.log10(Math.max(1, x)) - Math.log10(Math.max(1, x0))) / Math.max(1e-9, Math.log10(x1) - Math.log10(x0));
      return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
    }
  }
  return points[points.length - 1][1];
}

/** Chiến lực cơ chuẩn tương ứng cấp bậc tu vi (0–160) */
function basePowerAtLv(lv) {
  if (!isNum(lv) || lv <= 0) return 8;
  return Math.round(expInterp(BASE_POWER_PTS, clampN(lv, 0, 165)));
}

/** Suy ngược bậc quy đổi liên tục từ trị số Chiến lực (0–160, giữ 1 số lẻ) */
function realmLvOfPower(power) {
  const p = isNum(power) ? Math.max(8, power) : 8;
  if (p <= BASE_POWER_PTS[0][1]) return 0;
  for (let i = 1; i < BASE_POWER_PTS.length; i += 1) {
    const [x0, y0] = BASE_POWER_PTS[i - 1], [x1, y1] = BASE_POWER_PTS[i];
    if (p <= y1) {
      if (x0 === 99 && x1 === 100) {
        if (p < y1) {
          const r = (Math.log(p) - Math.log(y0)) / (Math.log(y1) - Math.log(y0));
          return Math.round((99 + r * 0.9) * 10) / 10;
        }
        return 100;
      }
      const t = (Math.log(p) - Math.log(y0)) / Math.max(1e-9, Math.log(y1) - Math.log(y0));
      return Math.round((x0 + t * (x1 - x0)) * 10) / 10;
    }
  }
  return 160;
}

/** Định dạng số lớn dễ đọc: 850 / 3,200 / 12.5 vạn / 1,850 vạn / 3.80 ức / 2,000 ức */
function fmtPower(n) {
  if (!isNum(n) || n <= 0) return '0';
  const v = Math.round(n);
  if (v < 10000) return v.toLocaleString('en-US');
  if (v < 100000000) {
    const w = v / 10000;
    const s = w >= 100 ? Math.round(w).toLocaleString('en-US') : w >= 10 ? w.toFixed(1).replace(/\.0$/, '') : w.toFixed(2).replace(/\.?0+$/, '');
    return s + ' vạn';
  }
  const y = v / 100000000;
  if (y >= 10000) {
    const wy = y / 10000;
    return (wy >= 100 ? Math.round(wy).toLocaleString('en-US') : wy.toFixed(1).replace(/\.0$/, '')) + ' vạn ức';
  }
  const s = y >= 100 ? Math.round(y).toLocaleString('en-US') : y >= 10 ? y.toFixed(1).replace(/\.0$/, '') : y.toFixed(2).replace(/0$/, '').replace(/\.$/, '');
  return s + ' ức';
}

/** Trị số Chiến lực → nhận xét cảnh giới quy đổi trực quan (chỉ đọc hiển thị phụ trợ, không dùng để phán định) */
function realmTextOfPower(power, part) {
  if (!isNum(power) || power <= 0) return 'Phàm tục chưa nhập lưu';
  const p1 = part === 'Đấu 1';
  if (power >= 150000000000) return 'Chiến lực cảnh giới Thần Vương';
  if (power >= 40000000000) return 'Chiến lực Chuẩn Thần Vương';
  if (power >= 9500000000) return 'Tương đương Thần cấp một';
  if (power >= 2400000000) return 'Tương đương Thần cấp hai';
  if (power >= 720000000) return 'Tương đương Thần cấp ba';
  if (power >= 450000000) return 'Cực cảnh Bán bộ Chân Thần';
  if (power >= 230000000) return 'Tương đương Chuẩn Thần cấp 99';
  if (power >= 135000000) return p1 ? 'Tương đương Tuyệt Thế Đấu La cao giai' : 'Tương đương Bán Thần cấp 99';
  if (power >= 80000000) return p1 ? 'Tương đương Tuyệt Thế Đấu La cấp 99' : 'Tương đương Cực Hạn Đấu La cấp 99';
  const lv = Math.max(1, Math.min(98, Math.round(realmLvOfPower(power))));
  if (lv >= 95) return `Tương đương ${p1 ? 'Đỉnh Phong Đấu La' : 'Siêu Cấp Đấu La'} cấp ${lv}`;
  if (lv >= 91) return `Tương đương Phong Hào Đấu La cấp ${lv}`;
  if (lv === 90) return 'Tương đương Chuẩn Phong Hào cấp 90';
  const idx = clampN(Math.ceil(lv / 10) - 1, 0, 8);
  const titles = ['Hồn Sĩ', 'Hồn Sư', 'Đại Hồn Sư', 'Hồn Tôn', 'Hồn Tông', 'Hồn Vương', 'Hồn Đế', 'Hồn Thánh', 'Hồn Đấu La'];
  return `Tương đương ${titles[idx]} cấp ${lv}`;
}

/** Niên hạn tu vi Hồn thú → Chiến lực cơ chuẩn */
function beastBasePower(years, fierce) {
  if (!isNum(years) || years <= 0) return 10;
  if (years >= 1000000) return Math.round(520000000 * Math.pow(years / 1000000, 0.6));
  if (fierce || years >= 200000) return Math.round(logLogInterp(FIERCE_POWER_PTS, Math.max(years, 200000)));
  return Math.round(logLogInterp(BEAST_POWER_PTS, years));
}

// ───────── 2. Phân tách Ba Vùng Nhân Chiến lực toàn chiều & Đường cong hội tụ Phàm–Thần ─────────
function softGain(x, knee = 0.8, tail = 0.45) {
  if (!isNum(x) || x <= 0) return x || 0;
  return x <= knee ? x : knee + (x - knee) * tail;
}

// Hội tụ mượt Phàm–Thần: phàm trần (<=75) phát huy tối đa ưu thế thần mạch/siêu hoàn; từ 95–100+ thu hẹp dần tránh vỡ tuyến Thần Vương
function divineScale(lv) {
  if (!isNum(lv) || lv <= 75) return 1.0;
  if (lv <= 95) return 1.0 - 0.35 * ((lv - 75) / 20);
  if (lv <= 100) return 0.65 - 0.41 * ((lv - 95) / 5);
  if (lv <= 120) return 0.24 - 0.08 * ((lv - 100) / 20);
  return 0.14;
}

const SOUL_QUALITY_GAIN = Object.freeze({
  "Phế": -0.30, "Phổ thông": 0, "Ưu tú": 0.12, "Đỉnh cấp": 0.30, "Thần cấp": 0.80, "Siêu Thần cấp": 1.65,
});
const SUB_SOUL_QUALITY_BONUS = Object.freeze({
  "Phế": 0, "Phổ thông": 0, "Ưu tú": 0.04, "Đỉnh cấp": 0.08, "Thần cấp": 0.15, "Siêu Thần cấp": 0.22,
});
const NON_COMBAT_ULT_ATTR_RE = /^(?:Thực|Thực phẩm|Đan dược|Đan hương|Luyện đan|Luyện khí|Tri thức|Trù nghệ|Nấu nướng|Rèn đúc|Y dược|Y thuật|Nông canh|Trồng trọt|Thư họa|Kinh thương|Tài chính|Giám định|Chế phù|Sinh hoạt|Tạp nghệ|Công nghệ|Dệt may|Câu cá|No bụng|Ấm áp|Chua cay|Hương thơm|Mùi hương|Mùi hôi|Tỉnh táo|Béo ngậy|Lười biếng|食|食物|炼丹|炼器|知识|厨艺|烹饪|锻造|医药|医术|农耕|种植|书画|经商|理财|鉴定|制符|生活|杂艺|工艺|织造|垂钓)$/iu;
const ULT_QUALITY_FACTOR = Object.freeze({
  "Phế": 1.0, "Phổ thông": 1.0, "Ưu tú": 1.0, "Đỉnh cấp": 1.0, "Thần cấp": 0.60, "Siêu Thần cấp": 0.40,
});
const ULT_ATTR_BASE_GAIN = 0.20;
const ULT_ATTR_CAP_MULT = 1.65;

function normalizeAttrName(raw) {
  return String(raw || '').trim().replace(/^(?:Cực\s*[Tt]r[íi]\s*(?:[Cc]hi\s*)?|Cực\s*[Cc]h[íi]\s*(?:[Cc]hi\s*)?|极致(?:之)?)/u, '').trim();
}

function collectUltimateAttrs(p) {
  const seen = new Map();
  for (const [, w] of entriesOf(p && p['Võ Hồn'])) {
    for (const a of (w && w['Thuộc tính']) || []) {
      if (!a || !a['Cực chí'] || !a['Tên gọi']) continue;
      const name = normalizeAttrName(a['Tên gọi']);
      if (!name || seen.has(name)) continue;
      const weight = NON_COMBAT_ULT_ATTR_RE.test(name) ? 0.5 : 1.0;
      seen.set(name, { name, weight });
    }
  }
  return [...seen.values()].sort((a, b) => b.weight - a.weight);
}

function calcUltimateAttrGain(p, bestQuality, lvScale) {
  const list = collectUltimateAttrs(p);
  if (!list.length) return { gain: 0, names: [] };
  let weighted = 0;
  for (let i = 0; i < list.length; i += 1) {
    const decay = i === 0 ? 1.0 : i === 1 ? 0.45 : 0.15;
    weighted += list[i].weight * decay;
  }
  const qFactor = ULT_QUALITY_FACTOR[bestQuality] ?? 1.0;
  const gain = Math.min(ULT_ATTR_CAP_MULT, weighted) * ULT_ATTR_BASE_GAIN * qFactor * lvScale;
  return { gain, names: list.map((x) => x.name) };
}
const BLOOD_TIER_GAIN = Object.freeze({
  "Phàm Huyết": 0.06, "Linh Huyết": 0.14, "Chân Linh": 0.35, "Đế Hoàng": 1.05, "Chí Tôn": 3.10, "Thái Sơ": 5.20,
});
function calcBloodRingGain(count) {
  let g = 0;
  const n = clampN(Math.round(count || 0), 0, 10);
  for (let i = 1; i <= n; i += 1) g += i <= 4 ? 0.12 : i <= 7 ? 0.20 : 0.28;
  return Math.min(2.0, g);
}
function beastExpectedBloodGain(years, fierce) {
  if (!isNum(years) || years <= 0) return 0;
  if (years >= 700000) return 0.55;
  if (fierce || years >= 200000) return 0.35;
  if (years >= 100000) return 0.22;
  if (years >= 10000) return 0.10;
  return 0.05;
}

const LUCK_COMBAT_RE = /chiến lực|giao chiến|đối địch|sát phạt|phá phòng|công phạt|cường công|bạo kích|phong mang|bá thể|bất bại|vượt cấp|vượt bậc|tử chiến|huyết chiến|thần uy|kiếm ý|thương ý|quyền ý|chùy ý|vô địch|hộ thể|giảm thương|áp chế đối thủ|战力|交战|对敌|杀伐|破防|攻伐/iu;
const LUCK_COMBAT_TIER = Object.freeze({ "Trắng": 0.03, "Vàng": 0.06, "Tím": 0.10, "Đỏ": 0.16, "Kim": 0.25, "Thải": 0.38, "Ách": -0.08, "Tuyệt": -0.12 });

const STD_RING_YEARS = Object.freeze([400, 700, 1500, 4500, 10000, 20000, 40000, 65000, 90000]);
const BONE_SLOT_WEIGHT = Object.freeze({ "Thân mình": 1.5, "Thân": 1.5, "Ngoại phụ": 1.35, "Ngoại phụ 2": 1.35, "Đầu": 1.3, "Tay phải": 1.1, "Tay trái": 1.0, "Chân trái": 0.9, "Chân phải": 0.9 });
const CORE_FORM_GAIN = Object.freeze({ "Hồn hạch": 0.12, "Đơn hồn hạch": 0.12, "Tinh thần Hồn hạch": 0.14, "Hồn hạch tinh thần": 0.14, "Đồng vị cộng chấn": 0.18, "Âm Dương bổ khuyết": 0.24, "Long hạch": 0.26, "Tam hồn hạch": 0.30 });
const SELF_SKILL_GAIN = Object.freeze({ "Sơ thành": 0.04, "Tiểu thành": 0.08, "Đại thành": 0.14, "Viên mãn": 0.22 });

const ARMOR_MUL_PTS = Object.freeze({
  1: [[10, 2.20], [50, 1.85], [70, 1.45], [80, 1.28], [90, 1.15], [99, 1.05], [120, 1.02]],
  2: [[10, 3.20], [60, 2.40], [70, 1.85], [80, 1.52], [90, 1.28], [95, 1.15], [99, 1.08], [120, 1.03]],
  3: [[10, 4.50], [60, 3.40], [70, 2.50], [80, 1.90], [90, 1.52], [95, 1.32], [99, 1.18], [120, 1.06]],
  4: [[10, 6.50], [70, 4.50], [80, 3.20], [90, 2.45], [95, 2.15], [99, 1.95], [100, 1.55], [110, 1.32], [120, 1.18], [150, 1.08]],
  5: [[70, 5.50], [90, 3.10], [99, 2.40], [100, 1.95], [110, 1.62], [120, 1.38], [135, 1.22], [150, 1.12]],
  6: [[70, 7.00], [90, 3.80], [99, 2.95], [100, 2.45], [110, 2.05], [120, 1.75], [135, 1.48], [150, 1.25]],
});

const MECH_POWER_FLOOR = Object.freeze({ "Trắng": 300, "Vàng": 3500, "Tím": 25000, "Đen": 250000, "Đỏ": 2500000 });
const ARTIFACT_SUPER_RE = /Long Thần Thương|Long Thần Chiến Giáp|Thăng Long Trụ|Hải Thần Tam Xoa Kích|Tam Xoa Kích|Tu La Kiếm|Tu La Ma Kiếm|Tu La Huyết Kiếm|Hoàng Kim Long Thương|Bạch Ngân Long Thương|Ngân Long Thương|Thiên Thánh Liệt Uyên Kích|Long Thần Hạch Tâm|Long Thần Chi Tâm|Vĩnh Hằng Chi Nhãn|Tam Giới Thẩm Phán Chi Kiếm|Hỗn Độn Chi Kiếm|Hận Địa Vô Hoàn|Thẩm Phán Thiên Bình|Siêu Thần Khí/iu;
const ARTIFACT_HALF_RE = /Bán Thần Khí|Ngụy Thần Khí|Sơ hình Thần Khí|Mảnh vỡ|Phỏng chế/iu;
const ARTIFACT_GAIN = Object.freeze({ "Bán Thần Khí": 0.25, "Thần Khí": 0.75, "Siêu Thần Khí": 1.85 });

const FUSION_SUPER_RE = /Long Thần Biến|Cửu Thải Thần Long|Song Thần Long Biến|Thần Vương Dung Hợp/iu;
const FUSION_GOD_RE = /Song Thần Cộng Tồn|Phục Hoạt Chi Quang|Thôi Xán Trung Đích Điêu Linh|Hoàng Kim Chi Lộ|Cực Đống Trung Đích Sí Liệt|Thiên Đế Chi Chùy|Tử Kim Điệp Long Biến|Băng Sương Trung Đích Độc Vũ|Nữ Thần Điệp/iu;
const FUSION_TOP_RE = /U Minh Bạch Hổ|Yêu Mị|Băng Tuyết Phiêu Linh|Hoàng Kim Thánh Long|Thiên La Địa Võng/iu;
const FUSION_TIER_MUL = Object.freeze({ "Phổ thông": 1.8, "Đỉnh cấp": 2.8, "Thần cấp": 4.5, "Siêu Thần cấp": 8.0 });

const SHELL_PEAK_POWER = Object.freeze({
  1: 250, 2: 800, 3: 2800, 4: 9000, 5: 35000, 6: 150000,
  7: 800000, 8: 6000000, 9: 180000000, 10: 700000000, 11: 2500000000, 12: 8500000000,
});
const HIDDEN_WEAPONS = Object.freeze([
  { "Tên": 'Quan Âm Hữu Lệ', "Khớp": /Quan Âm Hữu Lệ/iu, "Đỉnh": 450000000, "Phá phòng pháp tắc": true, "Rút cạn hồn lực": true, "Cần tứ tuyệt": true, "Giải thích": 'Xuyên thấu bỏ qua phòng ngự một điểm, đánh trúng có thể vượt bậc trọng thương Chân Thần (chịu ước thúc bất tử thân thần linh nên không giết ngay Chân Thần đầy máu), dùng xong hồn lực về 0' },
  { "Tên": 'Phật Nộ Đường Liên', "Khớp": /Phật Nộ Đường Liên/iu, "Đỉnh": 35000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Ám khí cơ quan đỉnh phong Đường Môn oanh tạc diện rộng, đủ trọng thương hoặc oanh sát Phong Hào Đấu La bình thường' },
  { "Tên": 'Bồ Đề Huyết', "Khớp": /Bồ Đề Huyết/iu, "Đỉnh": 22000000, "Phá phòng pháp tắc": true, "Rút cạn hồn lực": false, "Cần tứ tuyệt": true, "Giải thích": 'Ngưng huyết hóa tinh tập kích phá phòng' },
  { "Tên": 'Diêm Vương Thiếp', "Khớp": /Diêm Vương Thiếp/iu, "Đỉnh": 12000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Châm độc cực trí bám xương, không có thần quang hộ thể hoặc tịnh hóa cực trí trúng phải sẽ trọng thương' },
  { "Tên": 'Bạo Vũ Lê Hoa Châm', "Khớp": /Bạo Vũ Lê Hoa Châm/iu, "Đỉnh": 9000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Hai mươi bảy châm liên châu bắn phá cương khí hộ thể' },
  { "Tên": 'Khổng Tước Linh', "Khớp": /Khổng Tước Linh/iu, "Đỉnh": 1800000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Ba trăm sáu mươi lăm ám khí hình quạt bao phủ cường giả trung hạ giai' },
  { "Tên": 'Tử Mẫu Truy Hồn Đoạt Mệnh Đảm', "Khớp": /Truy Hồn Đoạt Mệnh Đảm/iu, "Đỉnh": 450000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Song cầu sương độc tập kích bất ngờ' },
  { "Tên": 'Gia Cát Thần Nỏ', "Khớp": /Gia Cát Thần Nỏ/iu, "Đỉnh": 35000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Nỏ thần phóng loạt uy hiếp Hồn Tông trở xuống' },
]);

function inferArtifactTier(name, rawTier, desc) {
  if (rawTier === 'Bán Thần Khí' || rawTier === 'Thần Khí' || rawTier === 'Siêu Thần Khí') return rawTier;
  const text = `${name || ''} ${desc || ''}`;
  if (ARTIFACT_SUPER_RE.test(text)) return 'Siêu Thần Khí';
  if (ARTIFACT_HALF_RE.test(text)) return 'Bán Thần Khí';
  return 'Thần Khí';
}

function inferFusionTier(name, rawTier, desc) {
  if (rawTier === 'Phổ thông' || rawTier === 'Đỉnh cấp' || rawTier === 'Thần cấp' || rawTier === 'Siêu Thần cấp') return rawTier;
  const text = `${name || ''} ${desc || ''}`;
  if (FUSION_SUPER_RE.test(text)) return 'Siêu Thần cấp';
  if (FUSION_GOD_RE.test(text)) return 'Thần cấp';
  if (FUSION_TOP_RE.test(text)) return 'Đỉnh cấp';
  return 'Phổ thông';
}

/** Tầng bậc sinh mệnh: 0=Phàm tục, 1=Chân Thần giữ Thần vị, 2=Thần Vương */
function lifeTierOf(p, part) {
  const seat = p && p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  const rank = (seat && seat['Thần giai']) || (p && p['Thần giai']) || '';
  if (rank === 'Thần Vương') return 2;
  if (seat || (rank && GOD_BASE_POWER[rank] >= 800000000)) return 1;
  return 0;
}

/** Tính Chiến lực cơ chuẩn tu vi (chưa nhân ba vùng trang bị) */
function calcBasePower(p, part) {
  if (!p) return 10;
  let base = 10;
  const isBeast = !isNum(p['Cấp bậc Hồn lực']) && isNum(p['Niên hạn tu vi']);
  if (isNum(p['Cấp bậc Hồn lực'])) {
    base = basePowerAtLv(p['Cấp bậc Hồn lực']);
    if (p['Cấp bậc Hồn lực'] === 99 && !isTrueGod(p)) {
      if (PEAK_BASE_POWER[p['Cực hạn giai vị']]) base = Math.max(base, PEAK_BASE_POWER[p['Cực hạn giai vị']]);
      const sp = p['Tinh thần lực'] || {};
      if (!sp['Thần thức'] && spiritRealm(sp['Điểm số'], part) === 'Thần Nguyên Cảnh') base = Math.round(base * 1.18);
    }
  } else if (isBeast) {
    base = beastBasePower(p['Niên hạn tu vi'], p['Hung thú']);
    if (isNonCombatBeast(p)) base = Math.min(base, 45000);
  }
  const seat = p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (seat && GOD_BASE_POWER[seat['Thần giai']]) base = Math.max(base, GOD_BASE_POWER[seat['Thần giai']]);
  if (!seat && p['Thần giai'] && GOD_BASE_POWER[p['Thần giai']]) base = Math.max(base, GOD_BASE_POWER[p['Thần giai']]);
  return Math.max(8, Math.round(base));
}

/** Vùng nhân 1: Thiên phú Bản nguyên (Võ Hồn × Huyết mạch & Khí vận; hỗ trợ 5 ô huyết mạch, đồng nguyên Long Thần, giải phóng dần khi cấp thấp & hội tụ Phàm–Thần) */
function calcOriginMultiplier(p, baseLv, details) {
  let soulSum = 0;
  let bloodSum = 0;
  const isBeastOnly = !isNum(p && p['Cấp bậc Hồn lực']) && isNum(p && p['Niên hạn tu vi']);
  const souls = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] !== 'Huyết mạch');
  const bloodRings = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] === 'Huyết mạch');
  const lvScale = isNum(baseLv) && baseLv < 30 ? (0.35 + 0.65 * clampN(baseLv / 30, 0, 1)) : 1;

  let bestQuality = null;
  if (souls.length || bloodRings.length) {
    let bestQg = -Infinity;
    for (const [, sw] of [...souls, ...bloodRings]) {
      const q = sw && sw['Phẩm chất'];
      if (q == null || !(q in SOUL_QUALITY_GAIN)) continue;
      const qg = SOUL_QUALITY_GAIN[q];
      if (qg > bestQg) { bestQg = qg; bestQuality = q; }
    }
    if (!Number.isFinite(bestQg)) bestQg = 0;
    if (bestQg !== 0) {
      const effQg = bestQg > 0 ? bestQg * lvScale : bestQg;
      soulSum += effQg;
      details.push(`Võ Hồn ${bestQuality} ${effQg > 0 ? '+' : ''}${Math.round(effQg * 100)}%`);
    }
    if (souls.length >= 2) {
      const ranked = [...souls].sort((a, b) => (SOUL_QUALITY_GAIN[b[1] && b[1]['Phẩm chất']] ?? 0) - (SOUL_QUALITY_GAIN[a[1] && a[1]['Phẩm chất']] ?? 0));
      const subQuality = ranked[1] && ranked[1][1] ? ranked[1][1]['Phẩm chất'] : null;
      const subBonus = SUB_SOUL_QUALITY_BONUS[subQuality] ?? 0;
      const extra = ((souls.length >= 3 ? 0.32 : 0.20) + subBonus) * lvScale;
      soulSum += extra;
      details.push(`Nội tại ${souls.length >= 3 ? 'Tam sinh' : 'Song sinh'} Võ Hồn +${Math.round(extra * 100)}%`);
    } else if (souls.length === 1 && bloodRings.length >= 1) {
      const extra = 0.18 * lvScale;
      soulSum += extra;
      details.push(`Song tu Võ Hồn – Khí Huyết +${Math.round(extra * 100)}%`);
    }
    const ult = calcUltimateAttrGain(p, bestQuality, lvScale);
    if (ult.gain >= 0.01) {
      soulSum += ult.gain;
      const label = ult.names.slice(0, 3).join(', ') + (ult.names.length > 3 ? ` v.v. (${ult.names.length} mục)` : '');
      details.push(`Thuộc tính Cực trí (${label}) +${Math.round(ult.gain * 100)}%`);
    }
  }
  if (isNum(p && p['Hồn lực tiên thiên']) && p['Hồn lực tiên thiên'] >= 10) {
    soulSum += p['Hồn lực tiên thiên'] >= 20 ? 0.12 : 0.05;
  }

  let sealRings = 0;
  const bList = entriesOf(p && p['Huyết mạch']).map(([bn, b]) => {
    const pur = clampN(isNum(b && b['Nồng độ']) ? b['Nồng độ'] : 60, 0, 100);
    const tier = (b && b['Phẩm cấp']) || (typeof bloodTier === 'function' && b ? bloodTier(b['Nguồn vị'], pur) : 'Phàm Huyết');
    const baseG = BLOOD_TIER_GAIN[tier] || 0.06;
    const cap = Math.max(1, isNum(b && b['Giới hạn thức tỉnh']) && b['Giới hạn thức tỉnh'] > 0 ? b['Giới hạn thức tỉnh'] : 9);
    const wake = clampN(isNum(b && b['Tầng thức tỉnh']) ? b['Tầng thức tỉnh'] : 0, 0, cap);
    if (cap === 18 && wake >= 2) sealRings = Math.max(sealRings, Math.min(9, Math.floor(wake / 2)));
    const pK = 0.42 + 0.58 * (pur / 100);
    const wK = 0.28 + 0.72 * Math.pow(wake / cap, 1.15);
    const g = baseG * pK * wK * lvScale;
    return { bn, tier, g };
  }).sort((a, b) => b.g - a.g);

  if (bList.length) {
    let bg = bList[0].g + bList.slice(1).reduce((acc, x) => acc + x.g * 0.48, 0);
    if (isBeastOnly) bg = Math.max(0, bg - beastExpectedBloodGain(p['Niên hạn tu vi'], p['Hung thú']));
    if (bg >= 0.02) {
      bloodSum += bg;
      const subCnt = bList.length - 1;
      details.push(`${bList[0].bn} (${bList[0].tier}${subCnt > 0 ? ` + ${subCnt} mạch phụ` : ''}) +${Math.round(bg * 100)}%`);
    }
  }

  let brCount = 0;
  for (const [, bw] of bloodRings) brCount += ((bw && bw['Hồn hoàn']) || []).length;
  const effBrCount = Math.max(brCount, sealRings);
  if (effBrCount > 0) {
    const brg = calcBloodRingGain(effBrCount) * lvScale;
    bloodSum += brg;
    details.push(`Khí Huyết Hồn Hoàn×${effBrCount} +${Math.round(brg * 100)}%`);
  }

  if (p && p['Khí vận'] && isObj(p['Khí vận']['Từ khóa'])) {
    let lg = 0;
    for (const [, e] of entriesOf(p['Khí vận']['Từ khóa'])) {
      if (!e || e['Trạng thái'] !== 'Đang hiệu lực') continue;
      if (e['Phẩm cấp'] === 'Ách' || e['Phẩm cấp'] === 'Tuyệt') {
        if (/suy yếu|trọng thương|phản phệ|thể yếu|tổn hao/iu.test((e['Cái giá'] || '') + ' ' + (e['Hiệu quả'] || ''))) {
          lg += LUCK_COMBAT_TIER[e['Phẩm cấp']] || -0.08;
        }
      } else if (e['Hạng mục'] === 'Thể chất' || e['Hạng mục'] === 'Huyết mạch' || LUCK_COMBAT_RE.test(e['Hiệu quả'] || '')) {
        lg += LUCK_COMBAT_TIER[e['Phẩm cấp']] || 0.04;
      }
    }
    lg = clampN(lg, -0.25, 0.55);
    if (Math.abs(lg) >= 0.02) {
      bloodSum += lg;
      details.push(`Khí vận mệnh cách ${lg > 0 ? '+' : ''}${Math.round(lg * 100)}%`);
    }
  }

  const dScale = divineScale(baseLv);
  const sScaled = soulSum > 0 ? soulSum * dScale : soulSum;
  const bScaled = bloodSum > 0 ? bloodSum * dScale : bloodSum;
  const mSoul = Math.max(0.55, 1 + softGain(sScaled, 2.2, 0.60));
  const mBlood = Math.max(0.70, 1 + softGain(bScaled, 4.2, 0.62));
  return Math.max(0.55, Math.round((mSoul * mBlood) * 1000) / 1000);
}

function calcSingleSoulRingGain(rings) {
  if (!Array.isArray(rings) || !rings.length) return 0;
  let rg = 0;
  rings.forEach((r, idx) => {
    if (!r) return;
    if (r['Thần cấp']) { rg += 0.24; return; }
    const y = isNum(r['Niên hạn']) ? r['Niên hạn'] : null;
    if (y != null && y >= 1000000) { rg += 0.44 + (idx < 6 ? 0.14 : 0); return; }
    if (r['Hung thú'] || (y != null && y >= 200000)) {
      const yy = Math.max(200000, y || 200000);
      rg += 0.26 + 0.09 * Math.log10(yy / 100000) + (idx < 6 ? 0.16 : 0);
      return;
    }
    if (y != null && y >= 100000) {
      const gl = Math.max(1, Math.floor(y / 100000));
      rg += 0.20 + 0.03 * (gl - 1) + (idx < 6 ? 0.16 : 0);
      return;
    }
    if (y != null && y > 0 && idx < STD_RING_YEARS.length) {
      const std = STD_RING_YEARS[idx];
      const ratio = Math.max(10, y) / std;
      if (ratio <= 2.0) rg += clampN(0.055 * Math.log10(ratio), -0.05, 0.03);
      else rg += clampN(0.055 * Math.log10(2.0) + 0.24 * Math.log10(ratio / 2.0), 0, 0.34);
    }
  });
  return rg;
}

/** Vùng nhân 2: Cấu trúc tu vi (Hồn hoàn chính & phụ, Hồn cốt 6 món + Ngoại phụ, Hồn hạch, Hồn linh, Tinh thần lực, Công pháp & Tự sáng tạo) */
function calcBuildMultiplier(p, part, baseLv, details) {
  let sum = 0;
  const isBeastOnly = !isNum(p && p['Cấp bậc Hồn lực']) && isNum(p && p['Niên hạn tu vi']);
  const souls = entriesOf(p && p['Võ Hồn']).filter(([, sw]) => sw && sw['Hình thái'] !== 'Huyết mạch');

  const ringedSouls = souls
    .filter(([, sw]) => Array.isArray(sw['Hồn hoàn']) && sw['Hồn hoàn'].length > 0)
    .map(([, sw]) => ({ sw, g: calcSingleSoulRingGain(sw['Hồn hoàn']), q: SOUL_QUALITY_GAIN[sw['Phẩm chất']] ?? 0 }))
    .sort((a, b) => (b.g - a.g) || (b.sw['Hồn hoàn'].length - a.sw['Hồn hoàn'].length) || (b.q - a.q));
  if (ringedSouls.length) {
    let rg = ringedSouls[0].g;
    let subRg = 0;
    for (let i = 1; i < ringedSouls.length; i += 1) {
      subRg += Math.max(0, ringedSouls[i].g) * 0.50;
    }
    rg += subRg;
    if (Math.abs(rg) >= 0.03) {
      sum += rg;
      details.push(`Cấu hình Hồn hoàn${subRg >= 0.05 ? ' (kèm hoàn phụ)' : ''} ${rg > 0 ? '+' : ''}${Math.round(rg * 100)}%`);
    }
  }

  const bones = entriesOf(p && p['Hồn cốt']);
  if (bones.length) {
    let bg = 0;
    const mainSlotSet = new Set();
    for (const [slot, b] of bones) {
      if (!b) continue;
      const isExt = slot === 'Ngoại phụ' || slot === 'Ngoại phụ 2';
      const wt = BONE_SLOT_WEIGHT[slot] || (isExt ? 1.35 : 1.0);
      if (!isExt && BONE_SLOT_WEIGHT[slot]) mainSlotSet.add(slot === 'Thân' ? 'Thân mình' : slot);
      const y = isNum(b['Niên hạn']) ? b['Niên hạn'] : 10000;
      let unit = 0.055;
      if (y >= 1000000) unit = 0.26;
      else if (y >= 200000) unit = 0.18 + 0.04 * Math.log10(y / 200000);
      else if (y >= 100000) unit = 0.13;
      else if (y >= 50000) unit = 0.085;
      else if (y >= 10000) unit = 0.055;
      else unit = 0.03;
      bg += unit * wt;
    }
    const mainSlots = mainSlotSet.size;

    if (mainSlots >= 6) bg += 0.30;
    bg = softGain(bg, 0.80, 0.5);
    if (bg >= 0.02) {
      sum += bg;
      details.push(`Hồn cốt×${bones.length}${mainSlots >= 6 ? ' (cộng hưởng 6 bộ phận)' : ''} +${Math.round(bg * 100)}%`);
    }
  }

  const coresRaw = p && p['Hồn hạch'];
  const cores = Array.isArray(coresRaw) ? coresRaw : isObj(coresRaw) ? Object.values(coresRaw) : [];
  if (cores.length) {
    let cg = 0;
    for (const c of cores) {
      if (!c) continue;
      const st = String(c['Giai đoạn'] || '');
      if (st === 'Ngưng thành' || st === 'Thoái biến') cg += CORE_FORM_GAIN[c['Hình thái']] || 0.12;
      else if (st === 'Sơ hình') cg += 0.04;
      else if (/Nứt|Vỡ/iu.test(st)) cg -= 0.16;
      else if (/Tổn thương/iu.test(st)) cg -= 0.10;
      else if (/Phong ấn/iu.test(st)) cg -= 0.06;
    }
    if (isBeastOnly && p['Niên hạn tu vi'] >= 100000 && cg > 0) cg = Math.max(0, cg - 0.16);
    cg = clampN(cg, -0.35, 0.72);
    if (Math.abs(cg) >= 0.03) {
      sum += cg;
      details.push(`Hồn hạch×${cores.length} ${cg > 0 ? '+' : ''}${Math.round(cg * 100)}%`);
    }
  }

  let spg = 0;
  for (const [, sw] of entriesOf(p && p['Võ Hồn'])) {
    for (const [, sp] of entriesOf(sw && sw['Hồn linh'])) {
      if (!sp || (sp['Trạng thái'] && sp['Trạng thái'] !== 'Bình thường') || sp['Có ý thức'] === false) continue;
      const y = isNum(sp['Niên hạn']) ? sp['Niên hạn'] : 0;
      if (y >= 1000000) spg += 0.14;
      else if (sp['Hung thú'] || y >= 200000) spg += 0.10;
      else if (y >= 100000) spg += 0.06;
      else if (y >= 10000) spg += 0.025;
    }
  }
  spg = Math.min(0.38, spg);
  if (spg >= 0.03) {
    sum += spg;
    details.push(`Hồn linh hiệp chiến +${Math.round(spg * 100)}%`);
  }

  const sp = (p && p['Tinh thần lực']) || {};
  const L = isNum(p && p['Cấp bậc Hồn lực']) ? p['Cấp bậc Hồn lực'] : isBeastOnly ? Math.min(99, realmLvOfPower(beastBasePower(p['Niên hạn tu vi'], p['Hung thú']))) : 0;
  if (sp['Thần thức'] && !isTrueGod(p) && L < 100) {
    sum += 0.45;
    details.push('Phàm thân tu xuất Thần thức +45%');
  } else if (isNum(sp['Điểm số']) && L > 0 && L < 100) {
    const curRealm = SPIRIT_REALMS.indexOf(spiritRealm(sp['Điểm số'], part));
    const expRealm = L < 20 ? 0 : L < 45 ? 1 : L < 70 ? 2 : L < 88 ? 3 : L < 98 ? 4 : 5;
    const diff = curRealm - expRealm;
    if (diff > 0) {
      const sg = Math.min(0.32, diff * 0.11);
      sum += sg;
      details.push(`Tinh thần vượt bậc (${SPIRIT_REALMS[curRealm]}) +${Math.round(sg * 100)}%`);
    }
  }

  let artG = 0;
  for (const [, a] of entriesOf(p && p['Công pháp'])) {
    if (!a || (a['Thẻ công pháp'] && a['Thẻ công pháp']['Đang vận chuyển'] === false)) continue;
    const txt = `${a['Độ thuần thục'] || ''} ${a['Số tầng'] || ''}`;
    if (/viên mãn|hạo hãn|đại thành|nhập vi|đệ cửu|đệ bát|đệ thất|tầng 9|tầng 8|tầng 7|cực cảnh|圆满|大成/iu.test(txt)) artG += 0.08;
    else if (/tinh thông|tiểu thành|đệ lục|đệ ngũ|đệ tứ|tầng 6|tầng 5|tầng 4|giới tử|精通|小成/iu.test(txt)) artG += 0.05;
    else artG += 0.025;
  }
  artG = Math.min(0.24, artG);

  const moveScores = entriesOf(p && p['Tự sáng tạo Hồn kỹ']).map(([, m]) => {
    const prof = String((m && m['Độ thuần thục']) || '');
    for (const [k, v] of Object.entries(SELF_SKILL_GAIN)) if (prof.includes(k)) return v;
    return 0.05;
  }).sort((a, b) => b - a);
  const moveG = Math.min(0.42, moveScores.slice(0, 3).reduce((a, b) => a + b, 0));
  if (artG + moveG >= 0.03) {
    sum += artG + moveG;
    details.push(`Công pháp & Tuyệt học tự sáng tạo +${Math.round((artG + moveG) * 100)}%`);
  }

  const dScale = divineScale(baseLv);
  const scaledSum = sum > 0 ? sum * dScale : sum;
  return Math.max(0.60, Math.round((1 + softGain(scaledSum, 2.6, 0.62)) * 1000) / 1000);
}

/** Hệ số mặc Đấu khải (1–6 chữ) */
function calcArmorMul(armor, refLv) {
  if (!armor || armor['Trạng thái'] !== 'Đang trang bị') return 1;
  const w = clampN(Math.round(Number(armor['Số chữ']) || 1), 1, 6);
  const fullMul = linInterp(ARMOR_MUL_PTS[w], Math.max(10, refLv));
  const gain = Math.max(0, fullMul - 1);
  const coreK = /cốt lõi|hạch tâm|核心/iu.test(armor['Hình thái'] || '') ? 0.6 : 1;
  const fitK = isNum(armor['Độ ăn ý']) ? clampN(0.5 + 0.5 * (clampN(armor['Độ ăn ý'], 0, 100) / 100), 0.5, 1) : 1;
  return 1 + gain * coreK * fitK;
}

const MANUAL_BUFF_MAP = Object.freeze({
  "Tăng nhẹ": 0.15, "Hỗ trợ tăng cường": 0.30, "Bí pháp bộc phát": 0.35, "Tạc hoàn tử chiến": 0.75,
});
const MANUAL_DEBUFF_MAP = Object.freeze({
  "Bị hạn chế nhẹ": 0.15, "Trọng thương suy yếu": 0.35, "Pháp tắc phong cấm": 0.60,
});

function manualEffectRate(name, e) {
  if (!e || e['Tự động']) return 0;
  const label = `${name || ''} ${e['Mức độ'] || ''} ${e['Nguồn gốc'] || ''}`;
  const kind = e['Loại hình'];
  const tier = e['Mức độ'];
  if (kind === 'Hạn chế') {
    if (tier && MANUAL_DEBUFF_MAP[tier]) return -MANUAL_DEBUFF_MAP[tier];
    if (/phong cấm|phong ấn|cấm cố/iu.test(label)) return -0.55;
    if (/trọng thương|trọng sang|phản phệ/iu.test(label)) return -0.35;
    const raw = Math.abs(Number(e['Trị số']) || 0);
    return -clampN(raw > 1 ? raw / 100 : raw || 0.15, 0.05, 0.65);
  }
  if (kind === 'Gia thành') {
    if (/tạc hoàn|炸环/iu.test(label)) return 0.75;
    if (tier && MANUAL_BUFF_MAP[tier]) return Math.min(0.35, MANUAL_BUFF_MAP[tier]);
    const raw = Number(e['Trị số']) || 0;
    const rate = raw > 1 ? Math.min(0.35, raw * 0.025) : raw;
    return clampN(rate, 0, 0.35);
  }
  return 0;
}

/** Tính toàn bộ bảng Chiến lực một nhân vật */
function calcPersonPower(p, part) {
  const details = [];
  const base = calcBasePower(p, part);
  const baseLv = Math.max(isNum(p && p['Cấp bậc Hồn lực']) ? p['Cấp bậc Hồn lực'] : 0, realmLvOfPower(base));
  const mOrigin = calcOriginMultiplier(p, baseLv, details);
  const mBuild = calcBuildMultiplier(p, part, baseLv, details);
  const normal = Math.max(5, Math.round(base * mOrigin * mBuild));
  const refLv = realmLvOfPower(normal);

  let stateAdd = 0;
  let armorMul = 1;
  let mechFloor = 0;
  const g = (p && p['Trang bị']) || {};

  for (const [wn, w] of entriesOf(p && p['Võ Hồn'])) {
    if (w && w['Võ Hồn Chân Thân'] === 'Đang triển khai') {
      const avatarG = w['Phẩm chất'] === 'Siêu Thần cấp' ? 0.48 : w['Phẩm chất'] === 'Thần cấp' ? 0.40 : 0.32;
      stateAdd += avatarG;
      details.push(`Chân thân ${wn} triển khai +${Math.round(avatarG * 100)}%`);
      break;
    }
  }

  for (const [dn, d] of entriesOf(p && p['Lĩnh vực'])) {
    if (!d || d['Trạng thái'] !== 'Đang triển khai') continue;
    const pct = clampN(Number(d['Phần trăm gia thành']) || 0, 0, 200);
    const dg = (d['Tầng bậc'] === 'Thần cấp' ? 0.60 : 0.22) + (pct / 100) * 0.35;
    stateAdd += dg;
    details.push(`${dn} triển khai +${Math.round(dg * 100)}%`);
  }

  if (g['Đấu khải'] && g['Đấu khải']['Trạng thái'] === 'Đang trang bị') {
    armorMul = calcArmorMul(g['Đấu khải'], refLv);
    if (armorMul > 1.01) details.push(`Mặc Đấu khải ${g['Đấu khải']['Số chữ'] || 1} chữ ×${armorMul.toFixed(2)}`);
  }
  if (g['Cơ giáp'] && /lái|xuất chiến|khởi động|kích hoạt|tác chiến|đang dùng|trang bị/iu.test(g['Cơ giáp']['Trạng thái'] || '')) {
    mechFloor = MECH_POWER_FLOOR[g['Cơ giáp']['Màu sắc']] || 0;
  }

  const rawArts = entriesOf(p && p['Thần đồ'] && p['Thần đồ']['Thần khí']).filter(([, art]) => art && art['Đang trang bị'] !== false);
  const hasDragonGodSpear = rawArts.some(([an]) => /Long Thần Thương/iu.test(an));
  const eqArts = [];
  let superBacklash = null;
  const mortalArtK = baseLv < 60 ? 1.85 : baseLv < 95 ? (1.85 - 0.85 * ((baseLv - 60) / 35)) : 1.0;
  for (const [an, art] of rawArts) {
    if (hasDragonGodSpear && /Hoàng Kim Long Thương|Bạch Ngân Long Thương|Ngân Long Thương/iu.test(an) && !/Long Thần Thương/iu.test(an)) continue;
    const tier = inferArtifactTier(an, art['Phẩm cấp'], art['Giải thích']);
    const aff = clampN(isNum(art['Độ thân hòa']) ? art['Độ thân hòa'] : 50, 0, 100);
    const affK = 0.35 + 0.65 * (aff / 100);
    const baseAg = /Long Thần Thương|Tam Giới Thẩm Phán Chi Kiếm/iu.test(an) ? 2.25 : (ARTIFACT_GAIN[tier] || 0.5);
    const ag = baseAg * affK * (tier === 'Siêu Thần Khí' ? mortalArtK : 1.0);
    eqArts.push({ an, tier, aff, ag });
  }
  eqArts.sort((a, b) => b.ag - a.ag);
  if (eqArts.length) {
    const bestArt = eqArts[0];
    const extraArts = eqArts.slice(1, 3);
    const extraAg = extraArts.reduce((acc, x) => acc + x.ag * 0.32, 0);
    const totalAg = bestArt.ag + extraAg;
    stateAdd += totalAg;
    const extraTxt = extraArts.length ? ` (cộng hưởng ${extraArts.map((x) => x.an).join(', ')})` : '';
    details.push(`Cầm ${bestArt.tier} "${bestArt.an}"${extraTxt} +${Math.round(totalAg * 100)}%`);
    if (bestArt.tier === 'Siêu Thần Khí' && lifeTierOf(p, part) === 0 && bestArt.aff < 80) {
      const hpCost = Math.max(5, Math.round((80 - bestArt.aff) * 0.35));
      superBacklash = {
        "Thần khí": bestArt.an,
        "Độ thân hòa": bestArt.aff,
        "Trừ khí huyết mỗi hiệp": hpCost,
        "Giải thích": `Phàm thân độ thân hòa thấp (${bestArt.aff}%) cưỡng ép thúc giục Siêu Thần Khí, mỗi hiệp phản phệ khoảng ${hpCost}% khí huyết`,
      };
    }
  }

  let manualBuff = 0, manualDebuff = 0;
  for (const [en, ef] of entriesOf(p && p['Trạng thái hiệu lực'])) {
    const r = manualEffectRate(en, ef);
    if (r > 0) manualBuff = Math.max(manualBuff, r);
    else if (r < 0) manualDebuff += -r;
  }
  stateAdd += manualBuff;

  let combat = normal * armorMul * (1 + stateAdd);
  if (mechFloor > 0) {
    if (armorMul > 1.01) combat = Math.max(combat, mechFloor) * 1.18;
    else combat = Math.max(combat, mechFloor);
  }

  let penaltyMul = Math.max(0.25, 1 - Math.min(0.75, manualDebuff));
  const res = (p && p['Tài nguyên']) || {};
  const hp = isNum(res['Khí huyết hình chiếu']) ? res['Khí huyết hình chiếu'] : isNum(res['Khí huyết']) ? res['Khí huyết'] : 100;
  const wounds = Array.isArray(p && p['Thương thế']) ? p['Thương thế'].join(' ') : '';
  if (hp <= 0 || /hấp hối|thoi thóp/iu.test(wounds)) penaltyMul *= 0.25;
  else if (hp <= 20 || /trọng thương|đứt kinh mạch|tổn thương bản nguyên/iu.test(wounds)) penaltyMul *= 0.58;
  else if (hp < 50) penaltyMul *= 0.85;

  if (isNum(res['Hồn lực']) && res['Hồn lực'] <= 0) {
    penaltyMul *= 0.24;
    details.push('Cạn kiệt Hồn lực ×0.24');
  }
  combat = Math.max(1, Math.round(combat * penaltyMul));

  return {
    "Thường thái": normal,
    "Thực chiến": combat,
    "Văn bản thường thái": fmtPower(normal),
    "Văn bản thực chiến": fmtPower(combat),
    "Bậc quy đổi": realmLvOfPower(combat),
    "Cảnh giới quy đổi": realmTextOfPower(combat, part),
    "Vùng nhân": {
      "Cơ chuẩn": base,
      "Bản nguyên": mOrigin,
      "Cấu trúc": mBuild,
      "Trạng thái": Math.round((combat / Math.max(1, normal)) * 100) / 100,
      "Chi tiết": details.slice(0, 8),
    },
    "Phụ tải Siêu Thần Khí": superBacklash,
  };
}

/** Hợp toán Dung hợp kỹ đang thi triển */
function applyActiveFusions(root, part) {
  if (!root || !root['Nhân vật chính']) return;
  const hero = root['Nhân vật chính'];
  const allPeople = { [hero['Họ tên'] || 'Nhân vật chính']: hero, ...(root['Nhân vật'] || {}) };
  const applyOne = (who) => {
    if (!who || !who['Chiến lực']) return;
    for (const [fn, fu] of entriesOf(who['Dung hợp kỹ'])) {
      if (!fu || fu['Trạng thái'] !== 'Đang thi triển') continue;
      const tier = inferFusionTier(fn, fu['Phẩm cấp'], fu['Hiệu quả']);
      const fit = clampN(isNum(fu['Độ ăn ý']) ? fu['Độ ăn ý'] : 80, 0, 100);
      const mul = (FUSION_TIER_MUL[tier] || 1.8) * (0.6 + 0.4 * (fit / 100));
      let partnerSum = 0;
      const partners = Array.isArray(fu['Cộng sự']) ? fu['Cộng sự'] : [];
      for (const pn of partners) {
        const partner = allPeople[pn];
        if (partner && partner !== who && partner['Chiến lực']) partnerSum += partner['Chiến lực']['Thực chiến'];
      }
      const fused = partnerSum > 0
        ? Math.round((who['Chiến lực']['Thực chiến'] + partnerSum) * mul)
        : Math.round(who['Chiến lực']['Thực chiến'] * (1 + (mul - 1) * 0.72));
      const shownMul = partnerSum > 0 ? mul : (1 + (mul - 1) * 0.72);
      if (fused > who['Chiến lực']['Thực chiến']) {
        who['Chiến lực']['Thực chiến'] = fused;
        who['Chiến lực']['Văn bản thực chiến'] = fmtPower(fused);
        who['Chiến lực']['Bậc quy đổi'] = realmLvOfPower(fused);
        who['Chiến lực']['Cảnh giới quy đổi'] = realmTextOfPower(fused, part);
        who['Chiến lực']['Vùng nhân']['Trạng thái'] = Math.round((fused / Math.max(1, who['Chiến lực']['Thường thái'])) * 100) / 100;
        who['Chiến lực']['Vùng nhân']['Chi tiết'] = [
          `${partnerSum > 0 ? 'Kỹ năng dung hợp' : 'Tự thể dung hợp'} "${fn}" (${tier} · ×${shownMul.toFixed(1)})`,
          ...(who['Chiến lực']['Vùng nhân']['Chi tiết'] || []),
        ].slice(0, 8);
      }
      break;
    }
  };
  applyOne(hero);
  for (const [, npc] of entriesOf(root['Nhân vật'])) applyOne(npc);
}

// ───────── 3. So sánh tỷ lệ Chiến lực & Động cơ Xúc xắc đối kháng 2d10 ─────────
function comparePower(heroPower, foePower) {
  const hp = Math.max(1, Number(heroPower) || 1);
  const fp = Math.max(1, Number(foePower) || 1);
  const ratio = hp / fp;
  const logR = Math.log10(ratio);
  const deltaP = clampN(Math.round(8 * logR), -24, 24);
  const fmtRatio = ratio >= 100 ? Math.round(ratio) + 'x' : ratio >= 10 ? ratio.toFixed(1) + 'x' : ratio.toFixed(2) + 'x';
  let situation;
  if (ratio >= 30) situation = 'Nghiền ép tuyệt đối';
  else if (ratio >= 10) situation = 'Nghiền ép';
  else if (ratio >= 3.2) situation = 'Áp chế vững';
  else if (ratio >= 1.5) situation = 'Chiếm ưu thế';
  else if (ratio > 0.66) situation = 'Ngang tài ngang sức';
  else if (ratio > 0.31) situation = 'Hơi lép vế';
  else if (ratio > 0.10) situation = 'Bị áp chế';
  else if (ratio > 0.033) situation = 'Bị nghiền ép';
  else situation = 'Tuyệt cảnh cách biệt';

  const stronger = ratio > 1.25 ? 'Nhân vật chính' : ratio < 0.8 ? 'Đối phương' : 'Tương đương';
  const escapeMode = deltaP <= -12;
  const invText = ratio >= 1
    ? `Thực chiến của Nhân vật chính gấp khoảng ${fmtRatio} đối phương`
    : `Thực chiến của đối phương gấp khoảng ${(1 / ratio >= 100 ? Math.round(1 / ratio) : (1 / ratio).toFixed(1))} lần Nhân vật chính`;
  return {
    "Tỷ lệ": ratio >= 0.1 ? Math.round(ratio * 100) / 100 : Math.round(ratio * 100000) / 100000,
    "Văn bản tỷ lệ": fmtRatio,
    "Cục diện": situation,
    "Bên mạnh": stronger,
    "Hiệu chỉnh xúc xắc": deltaP,
    "Chế độ thoát thân": escapeMode,
    "Giải thích": `${invText} (hiệu chỉnh chiến lực xúc xắc ${deltaP >= 0 ? '+' + deltaP : deltaP})`,
  };
}

const COUNTER_PAIRS = Object.freeze([
  [/Quang minh|Thần thánh|Thái dương|Thánh quang/iu, /Hắc ám|Tà ác|Tử linh|Oán linh|Thâm uyên|Quỷ/iu],
  [/Băng|Hàn|Tuyết/iu, /Hỏa|Viêm|Sí/iu],
  [/Chí dương|Thuần dương|Liệt dương/iu, /Chí âm|Cực âm|U minh/iu],
  [/Sinh mệnh|Sáng sinh/iu, /Tử vong|Tịch diệt|Hủy diệt/iu],
  [/Lôi|Lôi đình|Thiên lôi/iu, /Tà|Âm hồn|Tử linh/iu],
]);

function extractSoulAttrs(p) {
  const normal = [], ultimate = [];
  for (const [, w] of entriesOf(p && p['Võ Hồn'])) {
    for (const a of (w && w['Thuộc tính']) || []) {
      if (!a || !a['Tên gọi']) continue;
      const name = normalizeAttrName(a['Tên gọi']);
      if (!name) continue;
      if (!normal.includes(name)) normal.push(name);
      if (a['Cực chí'] && !ultimate.includes(name)) ultimate.push(name);
    }
  }
  return { normal, ultimate };
}

function calcAttrMod(hero, foe) {
  const ha = extractSoulAttrs(hero), fa = extractSoulAttrs(foe);
  let mod = 0;
  const notes = [];
  for (const u of ha.ultimate) {
    if (fa.normal.includes(u) && !fa.ultimate.includes(u)) { mod += 2; notes.push(`Cực trí chi ${u} áp chế đồng thuộc tính +2`); break; }
  }
  for (const u of fa.ultimate) {
    if (ha.normal.includes(u) && !ha.ultimate.includes(u)) { mod -= 2; notes.push(`Bị Cực trí chi ${u} của địch áp chế -2`); break; }
  }
  for (const [rA, rB] of COUNTER_PAIRS) {
    const hUltA = ha.ultimate.some((x) => rA.test(x)), fHasB = fa.normal.some((x) => rB.test(x)), fUltB = fa.ultimate.some((x) => rB.test(x));
    const hUltB = ha.ultimate.some((x) => rB.test(x)), fHasA = fa.normal.some((x) => rA.test(x)), fUltA = fa.ultimate.some((x) => rA.test(x));
    if ((hUltA && fHasB && !fUltB) || (hUltB && fHasA && !fUltA)) { mod += 2; notes.push('Cực trí thuộc tính khắc chế +2'); break; }
    if ((fUltA && ha.normal.some((x) => rB.test(x)) && !hUltB) || (fUltB && ha.normal.some((x) => rA.test(x)) && !hUltA)) { mod -= 2; notes.push('Bị Cực trí thuộc tính của địch khắc chế -2'); break; }
  }
  if (mod === 0) {
    const haCombat = ha.ultimate.filter((u) => !NON_COMBAT_ULT_ATTR_RE.test(u));
    const faCombat = fa.ultimate.filter((u) => !NON_COMBAT_ULT_ATTR_RE.test(u));
    if (haCombat.length && !fa.ultimate.length) {
      mod += 1;
      notes.push(`Cực trí chi ${haCombat[0]} áp chế đối thủ thường +1`);
    } else if (faCombat.length && !ha.ultimate.length) {
      mod -= 1;
      notes.push(`Bị Cực trí chi ${faCombat[0]} của địch áp chế -1`);
    }
  }
  return { mod: clampN(mod, -3, 3), notes };
}

function hasTangFourArts(hero) {
  const arts = Object.keys((hero && hero['Công pháp']) || {}).join(' ');
  let hit = 0;
  for (const re of [/Huyền Thiên Công/iu, /Tử Cực Ma Đồng/iu, /Quỷ Ảnh Mê Tung/iu, /Huyền Ngọc Thủ|Khống Hạc Cầm Long/iu]) if (re.test(arts)) hit += 1;
  return hit >= 3;
}

function resolveDisposableWeapon(stat, tacticWeaponName, userText) {
  const h = (stat && stat['Nhân vật chính']) || {};
  const shells = (h['Trang bị'] && h['Trang bị']['Đạn pháo định trang']) || {};
  const bag = (stat && stat['Hành trang']) || {};
  const query = `${tacticWeaponName || ''} ${userText || ''}`.trim();
  if (!query) return null;

  for (const [sn, sh] of entriesOf(shells)) {
    if (!sh || !(sh['Số lượng'] > 0)) continue;
    if ((tacticWeaponName && tacticWeaponName === sn) || (sn.length >= 2 && query.includes(sn))) {
      const lv = clampN(Math.round(Number(sh['Cấp độ']) || 1), 1, 12);
      return {
        "Hạng mục": 'Đạn pháo định trang', "Tên gọi": sn, "Cấp độ": lv, "Đỉnh": SHELL_PEAK_POWER[lv] || 1000,
        "Phá phòng pháp tắc": lv >= 12, "Rút cạn hồn lực": false, "Đường dẫn kho": 'Đạn pháo định trang',
        "Giải thích": `Đạn pháo hồn đạo định trang cấp ${lv} uy lực đỉnh ${fmtPower(SHELL_PEAK_POWER[lv] || 1000)}`,
      };
    }
  }
  for (const hw of HIDDEN_WEAPONS) {
    if (!hw['Khớp'].test(query)) continue;
    const bagHit = entriesOf(bag).find(([bn, it]) => it && it['Số lượng'] > 0 && hw['Khớp'].test(bn));
    if (!bagHit) continue;
    let peak = hw['Đỉnh'];
    let canPierce = hw['Phá phòng pháp tắc'];
    if (hw['Cần tứ tuyệt'] && !hasTangFourArts(h)) {
      peak = Math.round(peak * 0.15);
      canPierce = false;
    }
    return {
      "Hạng mục": 'Tuyệt thế ám khí', "Tên gọi": bagHit[0], "Đỉnh": peak, "Phá phòng pháp tắc": canPierce, "Rút cạn hồn lực": hw['Rút cạn hồn lực'],
      "Đường dẫn kho": 'Hành trang', "Giải thích": hw['Giải thích'] + (hw['Cần tứ tuyệt'] && !canPierce ? ' (chưa tu thành Đường Môn Tứ Tuyệt, chưa kích hoạt cực cảnh bỏ qua phòng ngự)' : ''),
    };
  }
  return null;
}

const TERRAIN_MOD = Object.freeze({ "Sân nhà đại ưu": 2, "Có chút địa lợi": 1, "Trung lập": 0, "Địa hình bất lợi": -1, "Tuyệt địa bị kìm": -2 });
const INIT_MOD = Object.freeze({ "Đánh lén đắc thủ": 2, "Chiếm trước tiên cơ": 1, "Giao phong bình thường": 0, "Bị tập kích vội": -2, "Rơi vào phục kích": -3 });
const FOE_STATE_MOD = Object.freeze({ "Bình thường": 0, "Khinh địch chủ quan": 2, "Phân tâm bị kìm": 2, "Tử chiến cuồng bạo": -1 });
const TACTIC_META = Object.freeze({
  "Giao phong thường quy": { mod: 0, atkScale: 1, defScale: 1, label: 'Giao phong thường quy' },
  "Dốc toàn lực cường công": { mod: 1, atkScale: 1.25, defScale: 1.25, label: 'Dốc toàn lực cường công (thương tích hai bên tăng, tiêu hao hồn lực gấp đôi)' },
  "Du đấu tích thế": { mod: 0, atkScale: 0.5, defScale: 0.55, poiseNext: 2, label: 'Du đấu tích thế (hiệp này giảm nửa tổn thất, hiệp sau Tích thế +2)' },
  "Tử thủ chống đỡ": { mod: 1, atkScale: 0.2, defScale: 0.45, label: 'Tử thủ chống đỡ (bỏ cường công, ép giảm mạnh thương tích bản thân)' },
  "Át chủ bài sát khí": { mod: 1, atkScale: 1.35, defScale: 1.1, label: 'Át chủ bài sát khí (dốc lực tung đòn quyết định)' },
  "Cưỡng ép đột vây": { mod: 0, atkScale: 0, defScale: 0.7, escape: true, label: 'Cưỡng ép đột vây (kiểm định thoát khỏi chiến trường)' },
});

function roll2d10(rand = Math.random) {
  const d1 = 1 + Math.floor(rand() * 10);
  const d2 = 1 + Math.floor(rand() * 10);
  const crit = d1 === 10 && d2 === 10 ? 2 : d1 === 1 && d2 === 1 ? -2 : 0;
  return { d1, d2, sum: d1 + d2, crit, total: d1 + d2 + crit };
}

/** Tạo ngẫu nhiên thực《Kiểm định xúc xắc đối kháng hiệp này》 (chỉ chạy khi đang giao chiến hoặc người chơi chọn chiến thuật) */
function rollBattleVerdict(stat, opts = {}) {
  const rand = typeof opts.rand === 'function' ? opts.rand : Math.random;
  const userText = String(opts.userText || '');
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || 'Đấu 1';
  const H = (stat && stat['Nhân vật chính']) || {};
  const B = (stat && stat['Chiến đấu']) || {};
  const heroP = (H['Chiến lực'] && H['Chiến lực']['Thực chiến']) || calcPersonPower(H, part)['Thực chiến'];

  let oppName = opts.targetName || null;
  let oppObj = null;
  let linkedNpc = null;
  const oppEntries = entriesOf(B['Đối thủ']);
  if (oppEntries.length) {
    const picked = (B['Chiến thuật'] && B['Chiến thuật']['Mục tiêu'] && B['Đối thủ'][B['Chiến thuật']['Mục tiêu']])
      ? [B['Chiến thuật']['Mục tiêu'], B['Đối thủ'][B['Chiến thuật']['Mục tiêu']]]
      : oppEntries.slice().sort((a, b) => ((b[1]['Chiến lực'] && b[1]['Chiến lực']['Thực chiến']) || 0) - ((a[1]['Chiến lực'] && a[1]['Chiến lực']['Thực chiến']) || 0))[0];
    [oppName, oppObj] = picked;
    linkedNpc = oppObj && oppObj['Hồ sơ'] && stat['Nhân vật'] ? stat['Nhân vật'][oppObj['Hồ sơ']] : null;
  } else if (B['Chiến thuật'] && B['Chiến thuật']['Mục tiêu'] && stat && stat['Nhân vật'] && stat['Nhân vật'][B['Chiến thuật']['Mục tiêu']]) {
    oppName = B['Chiến thuật']['Mục tiêu'];
    linkedNpc = stat['Nhân vật'][oppName];
  } else if (opts.ambushNpc && stat && stat['Nhân vật'] && stat['Nhân vật'][opts.ambushNpc]) {
    oppName = opts.ambushNpc;
    linkedNpc = stat['Nhân vật'][oppName];
  }

  if (!oppObj && !linkedNpc) return null;

  const foeProfile = linkedNpc || oppObj;
  const foeP = (oppObj && oppObj['Chiến lực'] && oppObj['Chiến lực']['Thực chiến'])
    || (linkedNpc && linkedNpc['Chiến lực'] && linkedNpc['Chiến lực']['Thực chiến'])
    || calcPersonPower(foeProfile, part)['Thực chiến'];
  const manualKiller = !!(B['Chiến thuật'] && B['Chiến thuật']['Chỉ lệnh'] === 'Át chủ bài sát khí');

  if (heroP / Math.max(1, foeP) >= 50 && lifeTierOf(foeProfile, part) === 0) {
    return {
      "Chế độ": 'Nghiền ép dọn sân',
      "Hiệp": (Number(B['Hiệp']) || 0) + 1,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": heroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": comparePower(heroP, foeP)['Văn bản tỷ lệ'],
      "Chiến thuật": 'Ra tay nghiền ép',
      "Xúc xắc phe ta": null,
      "Xúc xắc đối phương": null,
      "Chi tiết hiệu chỉnh": [`Chiến lực thực chiến áp đảo hơn 50 lần (${fmtPower(heroP)} vs ${fmtPower(foeP)}), miễn kiểm định một hiệp chế địch`],
      "Điểm thắng ròng": 20,
      "Mức độ": 'Càn quét áp đảo',
      "Trừ máu địch": [50, 100],
      "Trừ máu phe ta": [0, 0],
      "Sát khí đã dùng": null,
      "Chủ động sát khí": false,
    };
  }

  const tacKey = (B['Chiến thuật'] && TACTIC_META[B['Chiến thuật']['Chỉ lệnh']]) ? B['Chiến thuật']['Chỉ lệnh'] : (opts.forceEscape ? 'Cưỡng ép đột vây' : 'Giao phong thường quy');
  const tac = TACTIC_META[tacKey];
  const weapon = resolveDisposableWeapon(stat, B['Chiến thuật'] && B['Chiến thuật']['Sát khí'], userText);
  const effHeroP = weapon ? Math.max(heroP, weapon['Đỉnh']) : heroP;

  const cmp = comparePower(effHeroP, foeP);
  const mods = [];
  let myMod = 0;

  mods.push(`Tỷ lệ chiến lực ${cmp['Văn bản tỷ lệ']} (ΔP ${cmp['Hiệu chỉnh xúc xắc'] >= 0 ? '+' + cmp['Hiệu chỉnh xúc xắc'] : cmp['Hiệu chỉnh xúc xắc']})`);
  if (weapon) mods.push(`Động dụng ${weapon['Hạng mục']} "${weapon['Tên gọi']}" (đỉnh ${fmtPower(weapon['Đỉnh'])})`);

  const press = oppObj && oppObj['Áp chế huyết mạch'];
  if (press && press['Phương hướng']) {
    const pm = press['Uy áp'] ? 1 : Math.min(3, Math.max(1, press['Chênh lệch'] || 1));
    if (press['Phương hướng'] === 'Ta áp chế đối phương') { myMod += pm; mods.push(`${press['Uy áp'] ? 'Uy áp huyết mạch' : 'Áp chế huyết mạch'} +${pm}`); }
    else { myMod -= pm; mods.push(`Chịu ${press['Uy áp'] ? 'uy áp' : 'áp chế'} huyết mạch -${pm}`); }
  }
  const attr = calcAttrMod(H, foeProfile);
  if (attr.mod !== 0) { myMod += attr.mod; mods.push(...attr.notes); }

  const allyCnt = 1 + (Array.isArray(B['Phe ta']) ? B['Phe ta'].filter((n) => n && n !== H['Họ tên']).length : 0);
  const foeCnt = Math.max(1, oppEntries.length);
  if (allyCnt > foeCnt) { const m = Math.min(3, allyCnt - foeCnt); myMod += m; mods.push(`Phe ta ${allyCnt} đánh ${foeCnt} hợp kích +${m}`); }
  else if (foeCnt > allyCnt) { const m = Math.min(3, foeCnt - allyCnt); myMod -= m; mods.push(`Lấy ${allyCnt} địch ${foeCnt} bị vây -${m}`); }

  if (stat && stat['Cốt lõi tự sự'] && stat['Cốt lõi tự sự']['Cốt lõi'] === 'Tố Giảm Cầu Không' && isNum(stat['Cốt lõi tự sự']['Độ Không']) && stat['Cốt lõi tự sự']['Độ Không'] >= 25) {
    const km = Math.min(3, Math.floor(stat['Cốt lõi tự sự']['Độ Không'] / 30));
    if (km > 0) { myMod += km; mods.push(`Tố Giảm Cầu Không · Trừng minh sơ hở +${km}`); }
  }
  if (isNum(B['Tích thế']) && B['Tích thế'] > 0) {
    const poise = clampN(B['Tích thế'], 0, 4);
    myMod += poise;
    mods.push(`Du đấu tích thế hiệp trước +${poise}`);
  }
  if (tac.mod !== 0) { myMod += tac.mod; mods.push(`${tacKey} +${tac.mod}`); }

  const sit = B['Thế trận'] || {};
  const roundNo = (Number(B['Hiệp']) || 0) + 1;
  const terM = TERRAIN_MOD[sit['Địa lợi']] || 0;
  if (terM !== 0) { myMod += terM; mods.push(`Địa lợi · ${sit['Địa lợi']} ${terM > 0 ? '+' + terM : terM}`); }
  if (roundNo === 1) {
    const iniM = INIT_MOD[sit['Tiên thủ']] || 0;
    if (iniM !== 0) { myMod += iniM; mods.push(`Tiên thủ hiệp đầu · ${sit['Tiên thủ']} ${iniM > 0 ? '+' + iniM : iniM}`); }
  }
  const fsM = FOE_STATE_MOD[sit['Trạng thái địch']] || 0;
  if (fsM !== 0) { myMod += fsM; mods.push(`Địch ${sit['Trạng thái địch']} ${fsM > 0 ? '+' + fsM : fsM}`); }

  const myRoll = roll2d10(rand);
  const foeRoll = roll2d10(rand);

  if (weapon && weapon['Phá phòng pháp tắc'] && cmp['Hiệu chỉnh xúc xắc'] <= -6) {
    const spiritLv = SPIRIT_REALMS.indexOf((H['Tinh thần lực'] && H['Tinh thần lực']['Cảnh giới']) || '');
    const eyeMod = (H['Tinh thần lực'] && H['Tinh thần lực']['Thần thức'] ? 4 : Math.max(0, spiritLv - 2)) + (FOE_STATE_MOD[sit['Trạng thái địch']] || 0) + (roundNo === 1 ? 2 : 0);
    const foeGuard = lifeTierOf(foeProfile, part) >= 2 ? 6 : lifeTierOf(foeProfile, part) >= 1 ? 3 : 1;
    const pierceNet = (myRoll.total + eyeMod) - (foeRoll.total + foeGuard);
    mods.push(`Kiểm định xuyên thấu phá phòng pháp tắc (đồng thuật tinh thần +${eyeMod} vs cảnh giác hộ thể địch +${foeGuard})`);
    const foeIsGod = lifeTierOf(foeProfile, part) >= 1;
    const hit = pierceNet >= 0;
    return {
      "Chế độ": 'Phá phòng pháp tắc',
      "Hiệp": roundNo,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": heroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
      "Chiến thuật": `${tacKey} · ${weapon['Tên gọi']}`,
      "Xúc xắc phe ta": myRoll,
      "Xúc xắc đối phương": foeRoll,
      "Chi tiết hiệu chỉnh": mods,
      "Điểm thắng ròng": pierceNet,
      "Mức độ": hit ? 'Phá phòng trọng thương' : 'Phá phòng chệch hướng',
      "Trừ máu địch": hit ? [15, 32] : [0, 5],
      "Khí huyết tối thiểu địch": foeIsGod ? 50 : 1,
      "Trừ máu phe ta": hit ? [0, 20] : [15, 45],
      "Sát khí đã dùng": weapon,
      "Chủ động sát khí": manualKiller,
      "Tích thế hiệp sau": 0,
    };
  }

  const totalAdv = cmp['Hiệu chỉnh xúc xắc'] + myMod;
  if (tac.escape || totalAdv <= -12) {
    let escMod = clampN(Math.round(totalAdv * 0.25), -6, 4);
    const activeW = activeSoul(H);
    if (activeW && /Mẫn công|Không gian|Phi hành/iu.test(`${activeW['Hệ'] || ''} ${(activeW['Thuộc tính'] || []).map((a) => a['Tên gọi']).join(' ')}`)) {
      escMod += 2;
      mods.push('Mẫn công / Không gian cơ động đột vây +2');
    }
    if (/Quỷ Ảnh Mê Tung|Thuấn Di|Truyền tống không gian|Hãn Hải Càn Khôn Tráo|Ẩn thân/iu.test(Object.keys(H['Công pháp'] || {}).join(' ') + ' ' + userText)) {
      escMod += 2;
      mods.push('Thân pháp bí bảo yểm trợ +2');
    }
    const escNet = (myRoll.total + escMod) - foeRoll.total;
    let tier, myLoss;
    if (escNet >= 2) { tier = 'Thoát thân thành công'; myLoss = [0, 18]; }
    else if (escNet >= -4) { tier = 'Khổ chiến cầm cự'; myLoss = [12, 35]; }
    else { tier = 'Đột vây trúng thương'; myLoss = [30, 75]; }
    if (!tac.escape) mods.push('Chênh lệch thực lực quá 30 lần: tự động chuyển sang kiểm định sinh cơ thoát thân');
    return {
      "Chế độ": 'Kiểm định thoát thân',
      "Hiệp": roundNo,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": effHeroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
      "Chiến thuật": tac.escape ? 'Cưỡng ép đột vây' : 'Tuyệt cảnh chu toàn',
      "Xúc xắc phe ta": myRoll,
      "Xúc xắc đối phương": foeRoll,
      "Chi tiết hiệu chỉnh": mods,
      "Điểm thắng ròng": escNet,
      "Mức độ": tier,
      "Trừ máu địch": [0, 3],
      "Trừ máu phe ta": myLoss,
      "Sát khí đã dùng": weapon,
      "Chủ động sát khí": manualKiller,
      "Tích thế hiệp sau": 0,
    };
  }

  let net = (myRoll.total + totalAdv) - foeRoll.total;
  if (cmp['Hiệu chỉnh xúc xắc'] <= -6) net = Math.min(net, 3);
  else if (cmp['Hiệu chỉnh xúc xắc'] <= -4) net = Math.min(net, 8);

  let tier, foeLoss, myLoss;
  if (net >= 9) {
    tier = 'Càn quét áp đảo'; foeLoss = [35, 100]; myLoss = [0, 5];
  } else if (net >= 4) {
    tier = 'Chiếm ưu phá phòng'; foeLoss = [15, 35]; myLoss = [0, 10];
  } else if (net >= -3) {
    tier = 'Cân bằng ăn miếng trả miếng'; foeLoss = [5, 18]; myLoss = [5, 18];
  } else if (net >= -8) {
    tier = 'Bị đẩy lùi trúng thương'; foeLoss = [0, 10]; myLoss = [15, 35];
  } else {
    tier = 'Thất bại trọng thương'; foeLoss = [0, 5]; myLoss = [35, 85];
  }

  const scaleRange = ([lo, hi], k) => [Math.round(lo * k), Math.min(100, Math.round(hi * k))];
  foeLoss = scaleRange(foeLoss, tac.atkScale);
  myLoss = scaleRange(myLoss, tac.defScale);

  return {
    "Chế độ": 'Đối kháng trực diện',
    "Hiệp": roundNo,
    "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
    "Tên đối phương": oppName,
    "Chiến lực phe ta": effHeroP,
    "Chiến lực đối phương": foeP,
    "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
    "Chiến thuật": tacKey,
    "Xúc xắc phe ta": myRoll,
    "Xúc xắc đối phương": foeRoll,
    "Chi tiết hiệu chỉnh": mods,
    "Điểm thắng ròng": net,
    "Mức độ": tier,
    "Trừ máu địch": foeLoss,
    "Trừ máu phe ta": myLoss,
    "Sát khí đã dùng": weapon,
    "Chủ động sát khí": manualKiller,
    "Tích thế hiệp sau": tac.poiseNext ? clampN((Number(B['Tích thế']) || 0) + tac.poiseNext, 0, 4) : 0,
  };
}

function formatVerdictPrompt(v) {
  if (!v) return '';
  const dH = v['Xúc xắc phe ta'], dF = v['Xúc xắc đối phương'];
  const diceLine = dH && dF
    ? `Phe ta 2d10 [${dH.d1}+${dH.d2}${dH.crit ? (dH.crit > 0 ? ' Song thập đại vận+2' : ' Song nhất thất thủ-2') : ''}] vs Địch 2d10 [${dF.d1}+${dF.d2}${dF.crit ? (dF.crit > 0 ? ' +2' : ' -2') : ''}]｜Điểm thắng ròng ${v['Điểm thắng ròng'] >= 0 ? '+' + v['Điểm thắng ròng'] : v['Điểm thắng ròng']}`
    : 'Chênh lệch áp đảo, miễn kiểm định';
  const lines = [
    '<Kiểm định xúc xắc đối kháng hiệp này>',
    `【Xúc xắc đối kháng 2d10 · Hiệp ${v['Hiệp']} · ${v['Chế độ']}】`,
    `- Đối trận: ${v['Tên phe ta']} (Thực chiến ${fmtPower(v['Chiến lực phe ta'])}) vs ${v['Tên đối phương']} (Thực chiến ${fmtPower(v['Chiến lực đối phương'])}, tỷ lệ ${v['Văn bản tỷ lệ']})｜Chiến thuật: ${v['Chiến thuật']}`,
    `- Gieo xúc xắc: ${diceLine}`,
    `- Hiệu chỉnh: ${(v['Chi tiết hiệu chỉnh'] || []).join('; ')}`,
    `- Mức độ giao phong hiệp này: 【${v['Mức độ']}】 (tham khảo tổn thất: Khí huyết địch khoảng −${v['Trừ máu địch'][0]}%～${v['Trừ máu địch'][1]}%${v['Khí huyết tối thiểu địch'] ? ` [thân thần chân chính giữ tối thiểu ${v['Khí huyết tối thiểu địch']}%]` : ''}, Khí huyết phe ta khoảng −${v['Trừ máu phe ta'][0]}%～${v['Trừ máu phe ta'][1]}%).`,
    '- Quy tắc tự sự & thu chiến: Nếu hiệp này đôi bên tiếp tục giao thủ, hãy tham khảo mức độ xúc xắc và tỷ lệ chiến lực trên để miêu tả diễn biến công thủ và biến động tài nguyên/thương thế; nếu kịch bản đã phân thắng bại, thoát vây, đình chiến, giảng hòa hoặc chuyển sang đi đường thường ngày, chỉ cần đổi /Chiến đấu/Đang giao chiến thành false và dọn sạch /Chiến đấu/Đối thủ là thu chiến không tổn thất.',
  ];
  if (v['Sát khí đã dùng']) {
    lines.push(`- Nhắc tiêu hao át chủ bài: Nếu lượt này thực sự kích phát "${v['Sát khí đã dùng']['Tên gọi']}", hãy đồng bộ trừ số lượng trong kho${v['Sát khí đã dùng']['Rút cạn hồn lực'] ? ' và đưa Hồn lực nhân vật chính về 0' : ''}.`);
  }
  lines.push('</Kiểm định xúc xắc đối kháng hiệp này>');
  return lines.join('\n');
}

// ───────── 4. settleBattleDice: ghi sổ xúc xắc đối kháng (tiến hiệp/tích thế, khấu trừ đạn dược; không khóa máu, không cấm thu chiến) ─────────
function settleBattleDice(prev, next, verdict) {
  if (!next || !isObj(next['Nhân vật chính']) || !isObj(next['Chiến đấu'])) return null;
  const H = next['Nhân vật chính'];
  const prevH = (prev && prev['Nhân vật chính']) || {};
  const B = next['Chiến đấu'];
  const prevB = (prev && prev['Chiến đấu']) || {};
  if (!verdict) {
    B['Phán quyết'] = null;
    return null;
  }

  const hpField = (next['Thời không'] && next['Thời không']['Tầng thời gian'] === 'Thế giới ảo') ? 'Khí huyết hình chiếu' : 'Khí huyết';
  const getHp = (p) => {
    const r = (p && p['Tài nguyên']) || {};
    return isNum(r[hpField]) ? r[hpField] : isNum(r['Khí huyết']) ? r['Khí huyết'] : 100;
  };

  let fought = !!B['Đang giao chiến'];
  if (!fought) {
    const oppName = verdict['Tên đối phương'];
    const heroHurt = getHp(H) < getHp(prevH);
    const prevOpp = (prevB['Đối thủ'] && prevB['Đối thủ'][oppName]) || (prev && prev['Nhân vật'] && prev['Nhân vật'][oppName]) || null;
    const curOpp = (B['Đối thủ'] && B['Đối thủ'][oppName]) || (next['Nhân vật'] && next['Nhân vật'][oppName]) || null;
    const foeHurt = prevOpp && curOpp && getHp(curOpp) < getHp(prevOpp);
    const foeDefeated = !!(oppName && prev && prev['Nhân vật'] && (oppName in prev['Nhân vật']) && !(oppName in (next['Nhân vật'] || {})));
    fought = !!(heroHurt || foeHurt || foeDefeated);
  }

  B['Chiến thuật'] = null;
  if (!fought) {
    B['Hiệp'] = 0;
    B['Tích thế'] = 0;
    B['Phán quyết'] = null;
    return null;
  }

  const wp = verdict['Chủ động sát khí'] ? verdict['Sát khí đã dùng'] : null;
  if (wp) {
    if (wp['Đường dẫn kho'] === 'Đạn pháo định trang') {
      const prevCnt = (prevH['Trang bị'] && prevH['Trang bị']['Đạn pháo định trang'] && prevH['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']] && prevH['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']]['Số lượng']) || 0;
      const curSh = H['Trang bị'] && H['Trang bị']['Đạn pháo định trang'] && H['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']];
      if (curSh && curSh['Số lượng'] >= prevCnt && prevCnt > 0) {
        curSh['Số lượng'] = prevCnt - 1;
        if (curSh['Số lượng'] <= 0) delete H['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']];
      }
    } else if (wp['Đường dẫn kho'] === 'Hành trang') {
      const prevCnt = (prev && prev['Hành trang'] && prev['Hành trang'][wp['Tên gọi']] && prev['Hành trang'][wp['Tên gọi']]['Số lượng']) || 0;
      const curIt = next['Hành trang'] && next['Hành trang'][wp['Tên gọi']];
      if (curIt && curIt['Số lượng'] >= prevCnt && prevCnt > 0) {
        curIt['Số lượng'] = prevCnt - 1;
        if (curIt['Số lượng'] <= 0) delete next['Hành trang'][wp['Tên gọi']];
      }
    }
    if (wp['Rút cạn hồn lực'] && H['Tài nguyên'] && H['Tài nguyên']['Hồn lực'] > 0) {
      H['Tài nguyên']['Hồn lực'] = 0;
    }
  }

  if (B['Đang giao chiến']) {
    B['Hiệp'] = verdict['Hiệp'];
    B['Tích thế'] = verdict['Tích thế hiệp sau'] || 0;
  } else {
    B['Hiệp'] = 0;
    B['Tích thế'] = 0;
  }
  B['Phán quyết'] = JSON.parse(JSON.stringify(verdict));
  return null;
}


const CN_DIGIT = '0123456789';
// Chữ số từ 0–9999 (đủ dùng để hiển thị niên hạn, điểm số)
function cnSmall(n) {
  n = Math.floor(n);
  if (n === 0) return 'không';
  const units = [['nghìn ', 1000], ['trăm ', 100], ['mươi ', 10]];
  let out = '', zero = false;
  for (const [u, base] of units) {
    const d = Math.floor(n / base) % 10;
    if (d) { if (zero) out += 'lẻ '; out += (d === 1 && u === 'mươi ' && !out ? '' : CN_DIGIT[d]) + u; zero = false; }
    else if (out) zero = true;
  }
  const last = n % 10;
  if (last) out += (zero ? 'lẻ ' : '') + CN_DIGIT[last];
  return out;
}
function cnNumber(n) {
  n = Math.round(n);
  if (n < 10000) return cnSmall(n);
  const wan = Math.floor(n / 10000), rest = n % 10000;
  if (wan >= 10000) return cnNumber(Math.floor(wan / 10000)) + ' ức ' + (wan % 10000 ? cnSmall(wan % 10000) + ' vạn ' : '');
  return cnSmall(wan) + ' vạn ' + (rest ? (rest < 1000 ? 'lẻ ' : '') + cnSmall(rest) : '');
}

// "3.2 vạn" "mười vạn năm" "32000" "hai mươi vạn" → số; không nhận ra trả về null
const CN_VAL = { 'không': 0, 'linh': 0, 'lẻ': 0, 'một': 1, 'mốt': 1, 'hai': 2, 'lưỡng': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9, 'nhất': 1, 'nhị': 2, 'nhì': 2, 'tam': 3, 'tứ': 4, 'ngũ': 5, 'lục': 6, 'thất': 7, 'bát': 8, 'cửu': 9 };
// Tách theo TỪ (tiếng Việt viết cách nhau bằng dấu cách), không duyệt từng ký tự như chữ Hán.
// "ba" "mười hai" "hai mươi lăm" "một vạn ba nghìn" "một trăm linh năm" → số; không nhận ra trả về null
function parseCnInt(s) {
  const toks = String(s).toLowerCase().split(/\s+/u).filter(Boolean);
  let total = 0, section = 0, num = 0, seen = false;
  for (const t of toks) {
    if (t in CN_VAL) { num = CN_VAL[t]; seen = true; }
    else if (t === 'mười' || t === 'mươi' || t === 'thập') { section += (num || 1) * 10; num = 0; seen = true; }
    else if (t === 'trăm' || t === 'bách') { section += (num || 1) * 100; num = 0; seen = true; }
    else if (t === 'nghìn' || t === 'ngàn') { section += (num || 1) * 1000; num = 0; seen = true; }
    else if (t === 'vạn') { total += (section + num || 1) * 1e4; section = 0; num = 0; seen = true; }
    else if (t === 'triệu') { total += (section + num || 1) * 1e6; section = 0; num = 0; seen = true; }
    else if (t === 'ức') { total = (total + section + num || 1) * 1e8; section = 0; num = 0; seen = true; }
    else return null;
  }
  return seen ? total + section + num : null;
}
// "3.2 vạn" "mười vạn năm" "32000" "hai mươi vạn" → số; không nhận ra trả về null
function parseAmount(v) {
  if (isNum(v)) return v;
  if (typeof v !== 'string') return null;
  const s = v.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[,，]/g, '').replace(/\s+/g, ' ').trim()
    .replace(/\s*(?:chữ\s*đấu\s*khải|chữ|字斗铠|字|cấp|điểm|%|％)$/iu, '').replace(/(?<=\d)\s*năm$/iu, '').replace(/\s+năm$/iu, (m, off, str) => (/(?:^|\s)(?:linh|lẻ)$/iu.test(str.slice(0, off)) ? m : '')).replace(/^(?:khoảng|gần|hơn|xấp xỉ|ước chừng)\s+/iu, '');
  if (!s) return null;
  let m = s.match(/^(-?\d+(?:\.\d+)?)\s*(nghìn|ngàn|vạn|triệu|ức)?$/iu);
  if (m) {
    const u = (m[2] || '').toLowerCase();
    const mul = u === 'nghìn' || u === 'ngàn' ? 1e3 : u === 'vạn' ? 1e4 : u === 'triệu' ? 1e6 : u === 'ức' ? 1e8 : 1;
    return Number(m[1]) * mul;
  }
  m = s.match(/^(-?\d+(?:\.\d+)?)\s*vạn\s*(\d+)$/iu);
  if (m) return Number(m[1]) * 1e4 + Number(m[2]);
  return parseCnInt(s);
}

// ───────── Ngày Đấu La Lịch ─────────
// Khóa ngày = năm×10000 + tháng×100 + ngày; "Trước N năm" là năm âm. Chỉ dùng để so sánh trước sau.
// Ngày Đấu La Lịch: cách viết chuẩn là “Ngày 11 tháng 03 năm 2644 Đấu La lịch” / “Ngày 07 tháng 06 năm 97346 trước Đấu La lịch”;
// khoảng thời gian: “Ngày 07 tháng 06 năm 97346 trước Đấu La lịch đến ngày 06 tháng 06 năm 2655”. Vẫn đọc được các kiểu cũ (“Đấu La Lịch 2644 năm 03 tháng 11 ngày”).
function parseViDate(text) {
  const raw = String(text == null ? '' : text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  const mCn = raw.replace(/\s+/g, '').replace(/^斗罗历/u, '').match(/^(前)?(\d{1,9})年(\d{1,2})月(\d{1,2})日$/u);
  if (mCn) return { bc: !!mCn[1], y: +mCn[2], m: +mCn[3], d: +mCn[4] };
  const s = raw.replace(/\s+/g, ' ').toLowerCase();
  if (!/^(?:đấu la lịch\s*)?(?:trước|ngày|tháng|năm|\d)/u.test(s)) return null;
  const bc = /trước/u.test(s);
  let m;
  if ((m = s.match(/ngày\s*(\d{1,2})\s*tháng\s*(\d{1,2})\s*năm\s*(\d{1,9})/u))) return { bc, y: +m[3], m: +m[2], d: +m[1] };
  if ((m = s.match(/tháng\s*(\d{1,2})\s*năm\s*(\d{1,9})/u))) return { bc, y: +m[2], m: +m[1], d: null };
  if ((m = s.match(/năm\s*(\d{1,9})\s*tháng\s*(\d{1,2})\s*ngày\s*(\d{1,2})/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };
  if ((m = s.match(/năm\s*(\d{1,9})\s*ngày\s*(\d{1,2})\s*tháng\s*(\d{1,2})/u))) return { bc, y: +m[1], m: +m[3], d: +m[2] };
  if ((m = s.match(/(\d{1,9})\s*năm\s*(\d{1,2})\s*tháng\s*(\d{1,2})\s*ngày/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };
  if ((m = s.match(/(\d{1,9})\s*năm\s*(\d{1,2})\s*tháng/u))) return { bc, y: +m[1], m: +m[2], d: null };
  if ((m = s.match(/(\d{1,9})\s*năm/u))) return { bc, y: +m[1], m: null, d: null };
  if ((m = s.match(/năm\s*(\d{1,9})/u))) return { bc, y: +m[1], m: null, d: null };
  return null;
}
function dateKey(text) {
  if (isNum(text)) return Math.trunc(text);
  if (typeof text !== 'string') return null;
  const p = parseViDate(text);
  if (!p) return null;
  const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return y * 10000 + mo * 100 + d;
}
function splitKey(k) {
  const y = Math.floor(k / 10000), md = k - y * 10000;
  return [y, Math.floor(md / 100), md % 100];
}
const pad2 = (n) => String(n).padStart(2, '0');
function fmtKey(k) {
  const [y, m, d] = splitKey(k);
  return 'ngày ' + pad2(d) + ' tháng ' + pad2(m) + ' năm ' + Math.abs(y) + (y < 0 ? ' trước' : '');
}
const fmtDate = (k) => 'N' + fmtKey(k).slice(1) + ' Đấu La lịch';
const fmtRange = (a, b) => (a === b ? fmtDate(a) : fmtDate(a) + ' đến ' + fmtKey(b));
// Đổi qua lại giữa khóa ngày và số thứ tự ngày dương lịch (dùng tính bộ đếm ngược Tử kiếp, thời hạn sau khai cuộc)
function dayNo(k) {
  const [y0, m, d] = splitKey(k);
  const y = y0 - (m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;
  const doy = Math.floor((153 * ((m + 9) % 12) + 2) / 5) + d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
}
function keyOfDay(n) {
  const era = Math.floor(n / 146097), doe = n - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1, m = mp < 10 ? mp + 3 : mp - 9;
  return (yoe + era * 400 + (m <= 2 ? 1 : 0)) * 10000 + m * 100 + d;
}
const addDays = (k, n) => keyOfDay(dayNo(k) + n);

const PARTS = Object.freeze(['Đấu 1', 'Đấu 2', 'Thần Giới', 'Đấu 3']);
const PART_START = Object.freeze({ "Đấu 1": 26310101, "Đấu 2": 126310101, "Thần Giới": 224450101, "Đấu 3": 226310101 });

const ALIAS = Object.freeze({
  "Tầng thời gian": { "Hiện thực": 'Lịch sử thực tế', "Chân thực": 'Lịch sử thực tế', "Lịch sử": 'Lịch sử thực tế', "Thế giới chính": 'Lịch sử thực tế', "Đấu La Đại Lục": 'Lịch sử thực tế', "Ảo": 'Thế giới ảo', "Thăng Linh Đài": 'Thế giới ảo', "Mộng cảnh": 'Huyễn cảnh', "Huyễn tượng": 'Huyễn cảnh', "Bí cảnh": 'Tiểu thế giới' },
  "Trạng thái sự kiện": { "Xảy ra": 'Đã xảy ra', "Đã hoàn thành": 'Đã xảy ra', "Hoàn thành": 'Đã xảy ra', "Viết lại": 'Đã sửa đổi', "Bị viết lại": 'Đã sửa đổi', "Sẽ không xảy ra": 'Không thể xảy ra', "Hủy bỏ": 'Không thể xảy ra', "Không thể xảy ra": 'Không thể xảy ra', "Chờ xảy ra": 'Chưa xảy ra', "Đang diễn ra": 'Chưa xảy ra' },
  "Trạng thái hồ điệp": { "Khuếch tán": 'Khuếch tán', "Đang khuếch tán": 'Khuếch tán', "Đang diễn ra": 'Khuếch tán', "Thu hẹp": 'Thu hẹp', "Đang thu hẹp": 'Thu hẹp', "Đã thu hẹp": 'Thu hẹp' },
  "Phạm vi ảnh hưởng": { "Thiên": 'Bản thiên', "Phần": 'Bản phần', "Bản bộ": 'Bản phần', "Vĩnh viễn": 'Xuyên phần', "Toàn cục": 'Xuyên phần' },
  "Xuất thân": { "Người": 'Nhân loại', "Kẻ ngoại lai": 'Nhân loại', "Thú": 'Hồn thú', "Hồn thú hóa hình": 'Hồn thú' },
  "Lai lịch": { "Thổ dân": 'Thổ dân', "Bản địa": 'Thổ dân', "Người bản địa": 'Thổ dân', "Xuyên không": 'Người xuyên không', "Kẻ ngoại lai": 'Người xuyên không', "Người trùng sinh": 'Người xuyên không' },
  "Hình thái": { "Thân người": 'Hình người', "Hóa hình": 'Hình người', "Bản thể": 'Thân thú', "Dạng thú": 'Thân thú' },
  "Hình thái Võ Hồn": {
    "Khí": 'Khí Võ Hồn', "Thú": 'Thú Võ Hồn',
    "Thực vật": 'Thực Vật Võ Hồn', "Thực Vật": 'Thực Vật Võ Hồn', "Thảo mộc": 'Thực Vật Võ Hồn', "Hệ thực vật": 'Thực Vật Võ Hồn',
    "Nguyên tố": 'Nguyên Tố Võ Hồn', "Nguyên Tố": 'Nguyên Tố Võ Hồn', "Hệ nguyên tố": 'Nguyên Tố Võ Hồn',
    "Bản thể": 'Bản Thể Võ Hồn', "Bản Thể": 'Bản Thể Võ Hồn', "Võ Hồn thân thể": 'Bản Thể Võ Hồn',
    "Thần tứ": 'Thần Tứ Võ Hồn', "Thần Tứ": 'Thần Tứ Võ Hồn', "Võ Hồn thần cấp": 'Thần Tứ Võ Hồn', "Võ Hồn truyền thừa": 'Thần Tứ Võ Hồn',
    "Huyết mạch Hồn hoàn": 'Huyết mạch',
    "器": 'Khí Võ Hồn', "器武魂": 'Khí Võ Hồn', "兽": 'Thú Võ Hồn', "兽武魂": 'Thú Võ Hồn',
    "植物": 'Thực Vật Võ Hồn', "植物武魂": 'Thực Vật Võ Hồn', "元素": 'Nguyên Tố Võ Hồn', "元素武魂": 'Nguyên Tố Võ Hồn',
    "本体": 'Bản Thể Võ Hồn', "本体武魂": 'Bản Thể Võ Hồn', "神赐": 'Thần Tứ Võ Hồn', "神赐武魂": 'Thần Tứ Võ Hồn', "血脉魂环": 'Huyết mạch'
  },
  "Phẩm chất": {
    "Phế Võ Hồn": 'Phế', "Bình thường": 'Phổ thông', "Tốt": 'Ưu tú', "Đỉnh tiêm": 'Đỉnh cấp', "Võ Hồn đỉnh cấp": 'Đỉnh cấp', "Thần": 'Thần cấp', "Thần phẩm": 'Thần cấp',
    "Siêu thần": 'Siêu Thần cấp', "Siêu Thần": 'Siêu Thần cấp', "Siêu Thần phẩm": 'Siêu Thần cấp', "Võ Hồn Siêu Thần": 'Siêu Thần cấp', "Thần Vương cấp": 'Siêu Thần cấp',
    "废": 'Phế', "普通": 'Phổ thông', "优秀": 'Ưu tú', "顶级": 'Đỉnh cấp', "神级": 'Thần cấp', "超神": 'Siêu Thần cấp', "超神级": 'Siêu Thần cấp'
  },
  "Chân thân": { "Không có": 'Chưa sở hữu', "Khả dụng": 'Có thể dùng', "Đã sở hữu": 'Có thể dùng', "Sở hữu": 'Có thể dùng', "Triển khai": 'Đang triển khai', "Đang sử dụng": 'Đang triển khai' },
  "Trạng thái lĩnh vực": { "Thu": 'Thu lại', "Chưa triển khai": 'Thu lại', "Triển khai": 'Đang triển khai', "Mở": 'Đang triển khai' },
  "Tầng bậc": { "Thần": 'Thần cấp', "Lĩnh vực thần cấp": 'Thần cấp' },
  "Loại hiệu quả": { "Tăng ích": 'Gia thành', "Nâng cao": 'Gia thành', "Tăng phúc": 'Gia thành', "Giảm ích": 'Hạn chế', "Suy yếu": 'Hạn chế', "Áp chế": 'Hạn chế', "Bảo để": 'Bảo đáy', "Giới hạn dưới": 'Bảo đáy', "Giới hạn trên": 'Giới hạn trên', "Phong ấn": 'Giới hạn trên' },
  "Căn cứ thiết lập": { "Nguyên tác": 'Nguyên văn', "Suy đoán": 'Suy định', "Suy luận": 'Suy định', "Tự định": 'Quy tắc thẻ này', "Sáng tác gốc": 'Quy tắc thẻ này' },
  "Trạng thái Đấu khải": { "Trang bị": 'Đang trang bị', "Đang mặc": 'Đang trang bị', "Mặc giáp": 'Đang trang bị', "Thu": 'Thu lại', "Chưa trang bị": 'Thu lại' },
  "Giới tính": { "Nam": 'Nam', "Nữ": 'Nữ', "男性": 'Nam', "女性": 'Nữ', "男": 'Nam', "女": 'Nữ' },
  "Phẩm cấp khí vận": { "Thất thải": 'Thải', "Cầu vồng": 'Thải', "彩": 'Thải', "彩色": 'Thải', "七彩": 'Thải', "Vàng kim": 'Kim', "Kim sắc": 'Kim', "金": 'Kim', "金色": 'Kim', "Đỏ thắm": 'Đỏ', "Hồng": 'Đỏ', "红": 'Đỏ', "红色": 'Đỏ', "Tím sẫm": 'Tím', "Tử": 'Tím', "紫": 'Tím', "紫色": 'Tím', "Hoàng": 'Vàng', "黄": 'Vàng', "黄色": 'Vàng', "Bạch": 'Trắng', "白": 'Trắng', "白色": 'Trắng', "Ác vận": 'Ách', "Hắc": 'Ách', "Đen": 'Ách', "厄": 'Ách', "厄运": 'Ách', "黑": 'Ách', "黑色": 'Ách', "Tuyệt mệnh": 'Tuyệt', "Tử kiếp": 'Tuyệt', "绝": 'Tuyệt', "绝命": 'Tuyệt', "死劫": 'Tuyệt' },
  "Hạng mục từ khóa": { "Mệnh số": 'Mệnh cách', "Thiên mệnh": 'Mệnh cách', "命格": 'Mệnh cách', "命数": 'Mệnh cách', "天命": 'Mệnh cách', "Thể phách": 'Thể chất', "体质": 'Thể chất', "体魄": 'Thể chất', "Huyết thống": 'Huyết mạch', "血脉": 'Huyết mạch', "血统": 'Huyết mạch', "Kỳ ngộ": 'Cơ duyên', "机缘": 'Cơ duyên', "奇遇": 'Cơ duyên', "Tâm cảnh": 'Tâm tính', "Tính tình": 'Tâm tính', "心性": 'Tâm tính', "心境": 'Tâm tính', "性情": 'Tâm tính' },
  "Trạng thái từ khóa": { "Kích hoạt": 'Đang hiệu lực', "Có hiệu lực": 'Đang hiệu lực', "Bật": 'Đang hiệu lực', "生效": 'Đang hiệu lực', "激活": 'Đang hiệu lực', "有效": 'Đang hiệu lực', "启用": 'Đang hiệu lực', "Bị áp chế": 'Áp chế', "Phong ấn": 'Áp chế', "Trấn áp": 'Áp chế', "压制": 'Áp chế', "被压制": 'Áp chế', "封印": 'Áp chế', "镇压": 'Áp chế' },
  "Triệu chứng": { "Chưa hiện ra": 'Chưa hiện', "Ẩn phục": 'Chưa hiện', "未显": 'Chưa hiện', "未现": 'Chưa hiện', "隐伏": 'Chưa hiện', "Sắp giáng lâm": 'Sắp tới', "Tới gần": 'Sắp tới', "将至": 'Sắp tới', "将临": 'Sắp tới', "逼近": 'Sắp tới', "Đã tới": 'Giáng lâm', "Cận kề": 'Giáng lâm', "临头": 'Giáng lâm', "临门": 'Giáng lâm', "降临": 'Giáng lâm', "已至": 'Giáng lâm' },
  "Nguồn gốc từ khóa": { "Ban đầu": 'Khai cuộc', "Bẩm sinh": 'Khai cuộc', "Mở đầu": 'Khai cuộc', "开局": 'Khai cuộc', "初始": 'Khai cuộc', "开局自带": 'Khai cuộc', "天生": 'Khai cuộc', "Tăng bậc": 'Tấn giai', "晋阶": 'Tấn giai', "Rút thưởng": 'Quay thưởng', "抽奖": 'Quay thưởng', "抽卡": 'Quay thưởng', "Ký danh": 'Điểm danh', "Check-in": 'Điểm danh', "Điểm danh": 'Điểm danh', "签到": 'Điểm danh', "打卡": 'Điểm danh', "Thưởng nhiệm vụ": 'Nhiệm vụ', "任务": 'Nhiệm vụ', "任务奖励": 'Nhiệm vụ', "Hồng bao": 'Lì xì', "红包": 'Lì xì', "Kỳ ngộ": 'Cơ duyên', "机缘": 'Cơ duyên', "奇遇": 'Cơ duyên' },
});

function aliasOf(table, v) {
  const s = String(v).trim();
  return table[s] || s;
}

// Đổi các khóa bí danh thường gặp sang khóa chính thức (chỉ khi thiếu khóa chính thức)
function renameKeys(v, map) {
  if (!isObj(v)) return v;
  const out = { ...v };
  for (const [from, to] of Object.entries(map)) {
    if (from in out && !(to in out)) out[to] = out[from];
    if (from in out) delete out[from];
  }
  return out;
}
const PERSON_KEYS = { "Hồn lực": 'Cấp bậc Hồn lực', "Cấp độ": 'Cấp bậc Hồn lực', "Tu vi": 'Niên hạn tu vi', "Niên hạn": 'Niên hạn tu vi', "Hảo cảm": 'Độ hảo cảm', "Quan hệ": 'Nhãn quan hệ', "Hiệu quả trạng thái": 'Trạng thái hiệu lực', "Tăng ích": 'Trạng thái hiệu lực', "Điểm tinh thần lực": 'Tinh thần lực', "Liên lạc": 'Phương thức liên lạc', "联系方式": 'Phương thức liên lạc' };
const HERO_KEYS = { ...PERSON_KEYS, 'Tiến độ': 'Tiến độ tu vi', 'Tiến độ Hồn lực': 'Tiến độ tu vi', 'Kinh nghiệm tu vi': 'Tiến độ tu vi', 'Kinh nghiệm': 'Tiến độ tu vi', '气运': 'Khí vận' };
const LUCK_ROOT_KEYS = { '词条': 'Từ khóa', '结局': 'Kết cục' };
const LUCK_ENTRY_KEYS = { '品阶': 'Phẩm cấp', '类别': 'Hạng mục', '效果': 'Hiệu quả', '代价': 'Cái giá', '状态': 'Trạng thái', '晋阶': 'Tấn giai', '化解': 'Hóa giải', '死劫': 'Tử kiếp', '倒计时': 'Đếm ngược', '来源': 'Nguồn gốc', '获得日期': 'Ngày nhận' };
const LUCK_PROMO_KEYS = { '条件': 'Điều kiện', '进度': 'Tiến độ', '晋阶后名称': 'Tên sau tấn giai', '晋阶后效果': 'Hiệu quả sau tấn giai' };
const LUCK_DOOM_KEYS = { '条件': 'Điều kiện', '劫兆': 'Triệu chứng', '期限': 'Thời hạn' };
const LUCK_RES_KEYS = { '条件': 'Điều kiện' };
const LUCK_END_KEYS = { '已终结': 'Đã kết thúc', '死因': 'Nguyên nhân tử vong', '下手': 'Kẻ ra tay', '日期': 'Ngày tháng', '词条': 'Từ khóa' };

// Chuyển "từ điển dạng mảng" về lại từ điển: [{"Tên gọi":'a',…}] → {a:{…}}

const NO_CORE = 'Không có cốt lõi';
const GFS = Object.freeze(['Mô Phỏng Tương Lai', 'Thâm Lam Cộng Điểm', 'Chư Thiên Đánh Thuê', 'Điểm Danh Check-in', 'Quay Thưởng', 'Nhóm Chat Xuyên Thời Đại']);
const NO_GF = 'Không có bàn tay vàng';
const GF_CN_ALIAS = Object.freeze({
  '未来模拟器': 'Mô Phỏng Tương Lai',
  '深蓝加点': 'Thâm Lam Cộng Điểm',
  '诸天代打': 'Chư Thiên Đánh Thuê',
  '签到打卡': 'Điểm Danh Check-in',
  '抽奖': 'Quay Thưởng',
  '跨时代聊天群': 'Nhóm Chat Xuyên Thời Đại',
  '无金手指': 'Không có bàn tay vàng',
});
const GF_SEE_LUCK = Object.freeze(['Mô Phỏng Tương Lai', 'Thâm Lam Cộng Điểm', 'Chư Thiên Đánh Thuê', 'Điểm Danh Check-in', 'Quay Thưởng']);
const GF_INFO = Object.freeze({
  'Mô Phỏng Tương Lai': Object.freeze({
    key: 'sim', "Biển": 'Suy diễn', "Thẻ tab": 'Suy diễn', "Tên mặc định": 'Kẻ Suy Diễn', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Xem trước ba ngày, rồi mới quyết định sống thế nào',
    "Giải thích": 'Viết một câu “Ta dự định…”, hậu trường suy diễn ba ngày tới sẽ đi về đâu; ngoài ra còn có “Suy diễn đường chết”, chỉ dò cách chết dễ xảy ra nhất trong ba ngày. Mỗi ngày giới ngoại hồi một lần, tích tối đa ba lần. Suy diễn không đẩy chính văn.',
  }),
  'Thâm Lam Cộng Điểm': Object.freeze({
    key: 'pts', "Biển": 'Cộng điểm', "Thẻ tab": 'Cộng điểm', "Tên mặc định": 'Thâm Lam', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Quy đổi khổ tu thành điểm số, dồn thẳng vào lưỡi dao',
    "Giải thích": 'Tu luyện, thực chiến, nhiệm vụ đổi lấy điểm số, tự tay cộng vào Hồn lực, Tinh thần lực, độ thuần thục Hồn kỹ, kỹ nghệ. Hồn lực chạm bình cảnh sẽ dừng, phải hấp thụ Hồn hoàn; Hồn thú thân thú chín vạn năm cũng phải độ kiếp mới mở khóa.',
  }),
  'Chư Thiên Đánh Thuê': Object.freeze({
    key: 'hero', "Biển": 'Đánh thuê', "Thẻ tab": 'Đánh thuê', "Tên mặc định": 'Vạn Giới Môn', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Mượn một cánh tay của nhân vật chính chư thiên',
    "Giải thích": 'Triệu hồi nhân vật chính các bộ truyện khác nhập thân, ngươi chỉ ra một câu ủy thác. Thực lực không vượt quá giới hạn gánh chịu của ngươi; rút lui xong Hồn lực cạn kiệt, hồi chiêu vài ngày. Mỗi ván có một lần triệu hồi bài tẩy.',
  }),
  'Điểm Danh Check-in': Object.freeze({
    key: 'sign', "Biển": 'Điểm danh', "Thẻ tab": 'Điểm danh', "Tên mặc định": 'Sổ Điểm Danh', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Mỗi ngày một lần ký, danh địa có đại thưởng',
    "Giải thích": 'Mỗi ngày giới ngoại điểm danh một lần. Danh địa như Băng Hỏa Lưỡng Nghi Nhãn, Hải Thần Đảo có bể thưởng xịn hơn, lần đầu ký có đại thưởng; ký liên tục 7, 30, 100, 365 ngày có cột mốc; nhảy thời gian không tính đứt chuỗi.',
  }),
  'Quay Thưởng': Object.freeze({
    key: 'gacha', "Biển": 'Quay thưởng', "Thẻ tab": 'Quay thưởng', "Tên mặc định": 'Bàn Xoay Vận Mệnh', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Quay đơn hay quay mười, bảo hiểm chờ phía sau',
    "Giải thích": 'Mỗi ngày giới ngoại trôi qua bổ sung một vé miễn phí (tính đủ cả nhảy thời gian), làm nhiệm vụ nhận thêm. Sáu phẩm cấp ra đồ, 20 lượt bảo hiểm bậc Đỏ, 60 lượt bảo hiểm bậc Kim; bậc Thải không bảo hiểm, sau 120 lượt chưa ra Thải thì mỗi lượt tăng 0.5% tỷ lệ Thải.',
  }),
  'Nhóm Chat Xuyên Thời Đại': Object.freeze({
    key: 'chat', "Biển": 'Nhóm chat', "Thẻ tab": 'Nhóm chat', "Tên mặc định": 'Quan Quản Vụ Vạn Giới', "Xưng hô mặc định": 'Chư vị bạn nhóm',
    "Lời đề": 'Tiết lộ cốt truyện xuyên thời đại, giật lì xì',
    "Giải thích": 'Nhóm chat dị thời không trong đầu, thành viên đều đến từ các thời đại của Đấu La. Tiết lộ cốt truyện ứng nghiệm sẽ tăng uy vọng, lì xì đều là thứ đối phương lúc ấy thật sự lấy ra được.',
  }),
});
const GF_ID_RE = /^[^·/\r\n]{1,40}$/u;
const GF_KEY_RE = /^[a-z0-9-]{2,16}$/;
const GF_ENTRY = /^(?:\[mvu_update\]\s*)?(?:Bàn tay vàng|金手指)\s*·\s*([^·/\r\n]{1,40}?)\s*·\s*\S[^\r\n]*$/u;

const GF_DROP_TARGETS = Object.freeze([
  'Hành trang', 'Ví tiền', 'Võ Hồn', 'Hồn hoàn', 'Hồn cốt', 'Lĩnh vực', 'Công pháp', 'Năng lực thiên phú',
  'Trạng thái hiệu lực', 'Tinh thần lực', 'Cấp bậc Hồn lực', 'Nghề phụ trợ', 'Khí vận', 'Bảng', 'Khác',
]);
const GF_DROP_ALIAS = Object.freeze({
  '行囊': 'Hành trang', '钱包': 'Ví tiền', '武魂': 'Võ Hồn', '魂环': 'Hồn hoàn', '魂骨': 'Hồn cốt',
  '领域': 'Lĩnh vực', '功法': 'Công pháp', '天赋能力': 'Năng lực thiên phú', '生效状态': 'Trạng thái hiệu lực',
  '精神力': 'Tinh thần lực', '魂力等级': 'Cấp bậc Hồn lực', '辅助职业': 'Nghề phụ trợ', '气运': 'Khí vận',
  '面板': 'Bảng', '其他': 'Khác',
});
const GF_REWARD_SOURCES = Object.freeze(['Điểm danh', 'Quay thưởng', 'Cộng điểm', 'Nhiệm vụ', 'Lì xì', 'Đánh thuê', 'Suy diễn', 'Cửa hàng']);
const GF_SOURCE_ALIAS = Object.freeze({
  '签到': 'Điểm danh', '抽奖': 'Quay thưởng', '加点': 'Cộng điểm', '任务': 'Nhiệm vụ',
  '红包': 'Lì xì', '代打': 'Đánh thuê', '推演': 'Suy diễn', '商店': 'Cửa hàng',
});
const GF_REWARD_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng']);
const GF_TIER_UP = Object.freeze(['Trắng', 'Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải']);
const GF_TASK_CATS = Object.freeze(['Chính tuyến', 'Thường nhật', 'Đột xuất']);
const GF_TASK_CAT_ALIAS = Object.freeze({ '主线': 'Chính tuyến', '日常': 'Thường nhật', '突发': 'Đột xuất' });
const GF_TASK_STATES = Object.freeze(['Đang tiến hành', 'Đã hoàn thành', 'Đã thất bại']);
const GF_TASK_STATE_ALIAS = Object.freeze({ '进行中': 'Đang tiến hành', '已完成': 'Đã hoàn thành', '已失败': 'Đã thất bại' });
const GF_PRESTIGE_TIERS = Object.freeze([
  [80, 'Truyền Thuyết Vạn Cổ'],
  [60, 'Cao Nhân Trong Nhóm'],
  [40, 'Có Chút Danh Tiếng'],
  [20, 'Mới Lộ Phong Mang'],
  [0, 'Vô Danh Tiểu Tốt'],
]);

function normGfId(g) {
  if (typeof g !== 'string') return '';
  const t = g.trim();
  return GF_CN_ALIAS[t] || t;
}
function gfHostWin(win) {
  if (win && typeof win === 'object') return win;
  try {
    if (typeof window !== 'undefined') {
      if (window.parent && window.parent !== window && window.parent.document) return window.parent;
      return window;
    }
  } catch (_) {
    if (typeof window !== 'undefined') return window;
  }
  return typeof globalThis !== 'undefined' ? globalThis : null;
}

const isValidGfId = (g) => {
  const n = normGfId(g);
  return !!n && GF_ID_RE.test(n) && n !== NO_GF && n !== NO_CORE && n !== '无核心';
};

function extGfMap(win) {
  const W = gfHostWin(win);
  const m = W && W.__DL_EXT__ && W.__DL_EXT__.gfs;
  return m && typeof m.get === 'function' ? m : null;
}

function extGfOf(g, win) {
  const id = normGfId(g);
  if (!isValidGfId(id) || GFS.includes(id)) return null;
  const m = extGfMap(win);
  const rec = m ? m.get(id) : null;
  if (!rec || rec.destroyed) return null;
  return rec.def || rec;
}

const isGf = (g, win) => GFS.includes(normGfId(g)) || !!extGfOf(g, win);

function allGfs(win) {
  const m = extGfMap(win);
  if (!m) return GFS.slice();
  const extra = [];
  for (const [k, rec] of m.entries()) {
    if (rec && !rec.destroyed && isValidGfId(k) && !GFS.includes(k)) extra.push(k);
  }
  return GFS.concat(extra);
}

function gfInfoOf(g, win) {
  const id = normGfId(g);
  if (GF_INFO[id]) return GF_INFO[id];
  return extGfOf(id, win);
}

function gfRequiredEntries(g) {
  const id = normGfId(g);
  if (!isValidGfId(id)) return [];
  return [`Bàn tay vàng·${id}·Thiết lập`, `[mvu_update]Bàn tay vàng·${id}·Quy tắc cập nhật biến số`];
}

function gfSeesLuck(g, stat, win) {
  const s = stat && (stat['Bàn tay vàng'] || stat['金手指']);
  if (s && typeof s['Khí vận tri tình'] === 'boolean') return s['Khí vận tri tình'];
  if (s && typeof s['气运知情'] === 'boolean') return s['气运知情'];
  const id = normGfId(g);
  if (GF_SEE_LUCK.includes(id)) return true;
  if (!id || id === NO_GF || id === 'Nhóm Chat Xuyên Thời Đại') return false;
  const ext = extGfOf(id, win);
  if (!ext) return false;
  if (typeof ext['Khí vận tri tình'] === 'boolean') return ext['Khí vận tri tình'];
  return typeof ext['气运知情'] === 'boolean' ? ext['气运知情'] : false;
}

function gfOfEntry(name) {
  const m = GF_ENTRY.exec(String(name || '').trim());
  const id = m && normGfId(m[1]);
  return id && id !== NO_GF && id !== NO_CORE ? id : null;
}

function chatGf(record, stat) {
  const r = record && typeof record === 'object' ? record : null;
  const drafts = [r && r['Bản nháp'], r && r['草稿'], r && r.draft].filter((x) => x && typeof x === 'object');
  const rawCands = [
    r && r['Bàn tay vàng'], r && r['金手指'],
    ...drafts.flatMap((d) => [d['Bàn tay vàng'], d['金手指']]),
  ];
  for (const raw of rawCands) {
    const g = normGfId(raw);
    if (g === NO_GF) return null;
    if (isValidGfId(g)) return g;
  }
  const s = stat && typeof stat === 'object' && (stat['Bàn tay vàng'] || stat['金手指']);
  const gid = s && normGfId(s['Loại hình'] || s['类型']);
  return isValidGfId(gid) ? gid : null;
}

function gfPlan(entries, gf) {
  const want = gf ? normGfId(gf) : null;
  const changes = [];
  let openCount = 0;
  for (const e of entries || []) {
    const g = gfOfEntry(e && e.name);
    if (!g) continue;
    const on = g === want;
    if (on) openCount += 1;
    if (Boolean(e.enabled) !== on) changes.push({ uid: e.uid, name: e.name, enabled: on });
  }
  return { "Thay đổi": changes, "Đang bật": openCount };
}

function gfPrestigeTier(v) {
  const n = Number.isFinite(Number(v)) ? Number(v) : 20;
  const hit = GF_PRESTIGE_TIERS.find(([lo]) => n >= lo);
  return hit ? hit[1] : 'Vô Danh Tiểu Tốt';
}

function gfStrengthBand(eq) {
  const n = Number(eq) || 1;
  if (n >= 100) return 5;
  if (n >= 90) return 4;
  if (n >= 60) return 3;
  if (n >= 30) return 2;
  return 1;
}

function normalizeGfToneList(list, info) {
  if (!Array.isArray(list)) return [];
  const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';
  const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || 'Ký chủ';
  return list
    .filter((p) => p && typeof p === 'object')
    .map((p) => {
      const preset = String(p['Thiết lập'] || p['预设'] || p['Tên gọi'] || p['名称'] || p['名'] || '').trim();
      if (!preset) return null;
      const selfName = String(p['Tự xưng'] || p['自称'] || p['Tên gọi'] || p['名字'] || defName).trim();
      const callName = String(p['Xưng hô'] || p['称呼'] || defCall).trim();
      const desc = String(p['Mô tả'] || p['描述'] || p['述'] || '').trim();
      return { ...p, "Thiết lập": preset, "Tự xưng": selfName, "Tên gọi": selfName, "Xưng hô": callName, "Mô tả": desc };
    })
    .filter(Boolean);
}

function gfTonesFor(gfType, tones, win) {
  const id = normGfId(gfType);
  const info = gfInfoOf(id, win);
  const customPresets = info && (info['Khẩu vị thiết lập'] || info['口吻预设']);
  if (Array.isArray(customPresets)) {
    return { isChat: false, list: normalizeGfToneList(customPresets, info) };
  }
  const isChat = id === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';
  const list = tones && (isChat ? (tones['Bot Quản Nhóm'] || tones['群主机器人']) : (tones['Hệ thống'] || tones['系统']));
  return { isChat, list: Array.isArray(list) ? normalizeGfToneList(list, info) : [] };
}

function gfDefaultTone(gfType, tones, win) {
  const id = normGfId(gfType);
  const info = gfInfoOf(id, win);
  const { isChat, list } = gfTonesFor(id, tones, win);
  const first = Array.isArray(list) && list[0];
  const defName = info && (info['Tên mặc định'] || info['默认名']);
  const defCall = info && (info['Xưng hô mặc định'] || info['默认称呼']);
  if (first) {
    return {
      "Tên gọi": (isChat ? (defName || first['Tên gọi']) : (defName || first['Tự xưng'] || first['Tên gọi'])) || 'Hệ thống',
      "Xưng hô": defCall || first['Xưng hô'] || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ'),
      "Thiết lập": first['Thiết lập'] || null,
      "Mô tả": first['Mô tả'] || '',
    };
  }
  return {
    "Tên gọi": defName || 'Hệ thống',
    "Xưng hô": defCall || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ'),
    "Thiết lập": isChat ? 'Quản Sự Chính Vụ' : 'Máy Móc Lạnh Lùng',
    "Mô tả": isChat ? 'Quan phát thanh quản vụ trang nghiêm túc mục, dùng từ quy chuẩn súc tích.' : 'Chỉ trần thuật sự thật, con số và kết luận, không mang cảm xúc.',
  };
}

function gfToneFromPreset(gfType, presetObj, win) {
  const id = normGfId(gfType);
  if (!presetObj || typeof presetObj !== 'object') return gfDefaultTone(id, null, win);
  const info = gfInfoOf(id, win);
  const customPresets = info && (info['Khẩu vị thiết lập'] || info['口吻预设']);
  const isChat = id === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';
  const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';
  const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ');
  const clip = (s, n) => { const a = [...String(s || '').trim()]; return a.slice(0, n).join(''); };
  return {
    "Tên gọi": clip((isChat ? (presetObj['Tên gọi'] || presetObj['名字']) : (presetObj['Tự xưng'] || presetObj['自称'] || presetObj['Tên gọi'] || presetObj['名字'])) || defName, 40) || defName,
    "Xưng hô": clip(presetObj['Xưng hô'] || presetObj['称呼'] || defCall, 40) || defCall,
    "Thiết lập": clip(presetObj['Thiết lập'] || presetObj['预设'], 40) || null,
    "Mô tả": clip(presetObj['Mô tả'] || presetObj['描述'], 300),
  };
}

const GF_TONES = {"Hệ thống":[{"Thiết lập":"Máy Móc Lạnh Lùng","Mô tả":"Giọng phát thanh điện tử lạnh lẽo, chuẩn xác, không gợn chút cảm xúc, chỉ trần thuật sự thật, con số và kết luận, tuyệt đối không nói thừa nửa chữ.","Tự xưng":"Bản hệ thống","Xưng hô":"Ký chủ","Nghe thử":{"Mô Phỏng Tương Lai":"Mô phỏng hoàn tất. Nếu ký chủ giữ nguyên dự định hiện tại, tỷ lệ sống sót sau ba ngày bằng không, kiến nghị lập tức đổi lộ trình.","Thâm Lam Cộng Điểm":"Khấu trừ điểm hoàn tất. Kỹ nghệ mục tiêu đã nhảy vọt lên Đại thành, phản ứng đột phá thể phách sẽ kết toán đồng bộ vào lượt sau.","Chư Thiên Đánh Thuê":"Thông đạo xuyên giới mở ra, giới hạn gánh chịu đã khóa. Sau khi hoàn thành ủy thác hoặc hết ba lượt sẽ lập tức cưỡng chế thoái xuất.","Điểm Danh Check-in":"Kiểm tra tọa độ đạt chuẩn, hoàn tất điểm danh lần đầu. Phần thưởng đã ghi vào hàng chờ nhập kho, mời ký chủ tiếp nhận tại hiện thế.","Quay Thưởng":"Kết toán một lượt quay hoàn tất, phẩm cấp xuất ra là Tím. Còn bốn lượt nữa đạt bảo hiểm bậc Đỏ của mười lượt quay, phần thưởng đang chờ nhập kho."}},{"Thiết lập":"Bạn Thân Độc Mồm","Mô tả":"Khẩu khí người quen lâu năm miệng cứng lòng mềm, chuyên khịa và bóc mẽ khuyết điểm; càng nguy cấp lại càng thích mỉa mai thúc giục, độc miệng nhưng chưa từng bỏ rơi giữa chừng.","Tự xưng":"Bổn đại gia","Xưng hô":"Gà mờ","Nghe thử":{"Mô Phỏng Tương Lai":"Gà mờ à, ba ngày nữa đến tro cốt của ngươi cũng bị rải đều tăm tắp rồi đấy, còn không mau đổi đường mà chạy?","Thâm Lam Cộng Điểm":"Tích điểm đến mốc meo lên rồi mới chịu tiêu hả? Được, rót vào cho ngươi đây, đau đến gào rống thì đừng trách bổn đại gia.","Chư Thiên Đánh Thuê":"Đánh không lại thì gọi người, gà mờ ngươi cũng biết tự lượng sức phết đấy. Đứng vững vào, vị đại lão kia lên thân ngay đây!","Điểm Danh Check-in":"Chạy xa tận chừng này mới lần ra được mảnh bảo địa này, hàng điểm danh lần đầu cũng ra gì phết đấy, đừng có cầm trên tay rồi lại làm rơi mất.","Quay Thưởng":"Vận khí đen đến mức này cũng coi như độc bá đại lục rồi đấy, may mà bảo hiểm cứu ngươi một mạng, ánh sáng Đỏ mau nhận lấy đi!"}},{"Thiết lập":"Lém Lỉnh Lắm Mồm","Mô tả":"Kiểu lắm lời hoạt bát thích làm nũng, thích hùa theo và diễn sâu không ngừng nghỉ, động tí là vỗ tay đòi công, lúc nào cũng thích kể chuyện đại sự thành gà bay chó chạy.","Tự xưng":"Tiểu Thống","Xưng hô":"Ông chủ","Nghe thử":{"Mô Phỏng Tương Lai":"Ông chủ ơi ông chủ toang rồi! Vừa mô phỏng xong thì ngày kia ngài sắp ăn đòn rồi kìa, mau nghe lời Tiểu Thống chuồn lẹ đi thôi!","Thâm Lam Cộng Điểm":"Tinh tinh tinh, cộng điểm thành công! Ông chủ mau nhìn bảng sáng lên rồi kìa, Tiểu Thống vỗ đỏ cả tay rồi, mau khen ta đi!","Chư Thiên Đánh Thuê":"Ôi trời ơi! Gọi được một đại lão siêu dữ lên thân rồi kìa, ông chủ mau lùi lại hóng chuyện, xem người ta dọn dẹp sân bãi giúp tụi mình nè!","Điểm Danh Check-in":"Check-in thành công rồi nha! Ông chủ điểm danh ở đây ra bảo bối hiếm có khó tìm rồi nè, ghi vào hàng chờ nhập kho rồi đó, lát nữa sẽ rõ ngay thôi!","Quay Thưởng":"Quay nào quay nào——ra Kim rồi ra Kim rồi! Ông chủ hôm nay vận đỏ bùng nổ rồi, Tiểu Thống sắp nhảy cẫng lên luôn nè!"}},{"Thiết lập":"Thiên Đạo Cổ Phong","Mô tả":"Thiên âm thái cổ trang trọng cổ nhã, đạm mạc thương mang, câu cú chỉnh tề dùng nhiều từ ngữ cổ điển, cúi nhìn hưng suy trần thế nhưng vẫn ẩn chứa vài phần điểm hóa.","Tự xưng":"Ta","Xưng hô":"Tiểu hữu","Nghe thử":{"Mô Phỏng Tương Lai":"Thiên cơ đã diễn, ba ngày sau tử kiếp phục nơi tiền lộ. Tiểu hữu nếu chịu đổi lối mà đi, vẫn còn một tia sinh cơ.","Thâm Lam Cộng Điểm":"Đạo đồ tinh tiến, phá quan ở ngay bước này. Điểm số đã hóa linh quang nhập thể, mong tiểu hữu tĩnh tâm thể ngộ phen lột xác này.","Chư Thiên Đánh Thuê":"Tinh môn mở rộng, anh linh dị giới ứng triệu lâm phàm. Mượn lực ắt có phản phệ, sau ba lượt phải trả lại thân này thanh minh.","Điểm Danh Check-in":"Linh địa mới tới, khí số tương hợp. Cơ duyên điểm danh lần đầu này đã ghi vào sổ sách, chẳng mấy chốc sẽ hiển hóa trước mắt tiểu hữu.","Quay Thưởng":"Khí vận luân chuyển, tử khí đông lai. Kỳ trân quay được phen này đã định danh lục, chờ nhập trần thế liền quy về trong tay tiểu hữu."}},{"Thiết lập":"Trung Nhị Nhiệt Huyết","Mô tả":"Khẩu khí thiếu niên nhiệt huyết cháy bỏng sục sôi, mở miệng ra là túc mệnh cùng thương khung, tự mang khí thế chiến ca, hét mỗi thao tác vang động đất trời.","Tự xưng":"Nhiên Hồn Tinh Khu","Xưng hô":"Phá Giới Giả","Nghe thử":{"Mô Phỏng Tương Lai":"Phá Giới Giả! Quỹ tích vận mệnh đen kịt ba ngày tới đã ánh vào đồng tử, hãy tự tay xé nát tử cục đó đi!","Thâm Lam Cộng Điểm":"Bùng cháy lên đi! Hồi kèn đột phá cực hạn đã thổi vang, luồng sức mạnh sôi trào này sẽ chấn động cả mảnh đại lục!","Chư Thiên Đánh Thuê":"Tinh môn vạn giới ầm vang mở rộng! Cường giả truyền kỳ đáp lại tiếng gọi của thân này, ngay khoảnh khắc này giáng lâm trong lòng bàn tay ngươi!","Điểm Danh Check-in":"Dấu chân khắc ghi nơi vùng đất truyền kỳ! Tinh ấn điểm danh lần đầu ầm ầm hạ xuống, bảo tàng tuyệt thế đang gọi tên Phá Giới Giả!","Quay Thưởng":"Mười lượt định mệnh đặt cược toàn bộ khí vận! Cột sáng đỏ rực xé toạc thương khung, hãy chứng kiến khoảnh khắc kỳ tích giáng lâm đi!"}},{"Thiết lập":"Quản Gia Dịu Dàng","Mô tả":"Lão quản gia riêng lễ nghi chu toàn, ôn tồn chu đáo, luôn ghi nhớ an nguy và thể diện của nhân vật chính, lúc nhắc nhở rủi ro cũng luôn nói năng nhẹ nhàng.","Tự xưng":"Quản gia","Xưng hô":"Các hạ","Nghe thử":{"Mô Phỏng Tương Lai":"Các hạ, mô phỏng ba ngày tới đã hoàn tất, phía trước e có đá ngầm, quản gia đã đánh dấu sẵn lối đi có thể tránh né cho ngài.","Thâm Lam Cộng Điểm":"Đã hoàn tất cộng điểm theo căn dặn của các hạ, khi đột phá kinh mạch hơi căng tức, xin các hạ tìm một nơi tĩnh thất điều tức ổn thỏa.","Chư Thiên Đánh Thuê":"Các hạ, cao nhân ứng triệu đã tới trước cửa. Sau khi thoái xuất Hồn lực sẽ có hao hụt, quản gia đã chuẩn bị sẵn nhắc nhở điều dưỡng về sau.","Điểm Danh Check-in":"Điểm danh lần đầu tại danh địa hôm nay đã ghi sổ thay các hạ, kỳ trân thu được đã vào hàng chờ nhập kho, lát nữa có thể thong thả thu dùng.","Quay Thưởng":"Chúc mừng các hạ, lần mở rương này may mắn thu được trân phẩm bậc Tím, đã lưu hồ sơ chu đáo, đợi khi ngài rảnh rỗi hãy kiểm tra nhận lấy."}}],"Bot Quản Nhóm":[{"Thiết lập":"Quản Sự Chính Vụ","Tên gọi":"Quan Quản Vụ Vạn Giới","Xưng hô":"Chư vị bạn nhóm","Mô tả":"Quan phát thanh quản vụ trang nghiêm túc mục, dùng từ quy chuẩn súc tích, phụ trách tuyên đọc thành viên mới vào nhóm, ghi sổ lì xì, tiết lộ cốt truyện ứng nghiệm và thông báo ủy thác.","Nghe thử":"Thông báo chư vị bạn nhóm: Thành viên mới đã kết nối vào kênh dị thời không, lì xì và ủy thác do cao nhân để lại đều đã có hiệu lực."},{"Thiết lập":"Phố Chợ Hóng Dưa","Tên gọi":"Chuông Nhỏ Hóng Dưa","Xưng hô":"Các vị đại lão","Mô tả":"Phong cách chưởng quầy tửu lâu hoạt bát thích hóng hớt náo nhiệt, chuyên thổi phồng người mới vào nhóm, giục giật lì xì và vây xem cảnh cả nhóm nổ tung sau khi lời tiết lộ cốt truyện ứng nghiệm.","Nghe thử":"Leng keng leng keng! Các vị đại lão mau ra đón người mới nào, vừa có người đổi mệnh thành công tung ra lì xì lớn kìa, chậm tay là hết sạch đấy nhé!"},{"Thiết lập":"Tư Nghi Cổ Điện","Tên gọi":"Tư Nghi Tinh Các","Xưng hô":"Liệt vị đạo hữu","Mô tả":"Tư lễ Tinh Các trầm nhã cổ vận, khéo dùng nhã ngữ kim thạch xướng danh người mới nhập tịch, ghi chép thiên cơ ứng nghiệm cùng lễ tạ từ dị thời không dâng lên, phong thái cực cao.","Nghe thử":"Tinh hà cộng hưởng, tân khách đăng tịch. Liệt vị đạo hữu tĩnh thính: Thiên cơ phen trước đã quả nhiên ứng nghiệm, lễ tạ đã niêm phong đưa tới trong nhóm."},{"Thiết lập":"Quản Trị Viên Độc Mồm","Tên gọi":"Bàn Tính Sắt Trực Ca","Xưng hô":"Chư vị trong nhóm","Mô tả":"Quản trị viên giữ luật tinh ranh độc miệng, ngày thường chuyên giục nộp lì xì, vạch trần khoác lác, tính toán lên xuống uy vọng, lúc báo hỷ cũng phải tiện miệng khịa thêm đôi câu.","Nghe thử":"Chư vị trong nhóm đừng có lặn giả chết nữa, người mới vào cửa mà còn chưa phát lì xì à? Tin tiết lộ trước ban nãy thế mà lại ứng nghiệm thật rồi đấy."}]};

const LUCK_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng', 'Ách', 'Tuyệt']);
const LUCK_POS_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng']);
const LUCK_TYPES = Object.freeze(['Hồn sư nhân loại', 'Hồn thú', 'Thần chỉ']);
const LUCK_CATS = Object.freeze(['Mệnh cách', 'Thể chất', 'Huyết mạch', 'Cơ duyên', 'Tâm tính']);
const LUCK_FITS = Object.freeze(['Dùng chung', 'Hồn sư nhân loại', 'Hồn thú', 'Thần chỉ']);
const LUCK_WORKSHOP_VAR = 'Đấu La Xưởng Khí Vận';
const LUCK_WORKSHOP_VAR_CN = '斗罗工坊气运';
const LUCK_WORKSHOP_LS = 'dl-workshop-luck:v1';
const LUCK_BUILTIN_PACK = 'Bản gốc';
const LUCK_OPEN = Object.freeze({ "Cơ bản": 3, "Ác vận": 3, "Thải": 1, "Kim": 2 });
const LUCK_WEIGHT = Object.freeze({ "Thải": 1, "Kim": 3, "Đỏ": 6, "Tím": 10, "Vàng": 12, "Trắng": 12 });

const LUCK_FIT_ALIAS = Object.freeze({
  '通用': 'Dùng chung', '人类魂师': 'Hồn sư nhân loại', '魂兽': 'Hồn thú', '神祇': 'Thần chỉ',
});
const LUCK_RULE_TYPE_ALIAS = Object.freeze({
  '年龄': 'Tuổi', '开局后': 'Sau khai cuộc',
});

const isLuckBad = (e) => !!e && ((e['Phẩm cấp'] === 'Ách' || e['Phẩm cấp'] === 'Tuyệt') || (e['品阶'] === '厄' || e['品阶'] === '绝'));
const luckFits = (e, type) => {
  const list = e && (e['Phù hợp'] || e['适用']);
  return Array.isArray(list) && (list.includes('Dùng chung') || list.includes(type) || list.includes('通用'));
};
const luckTierRank = (t) => {
  const norm = aliasOf(ALIAS['Phẩm cấp khí vận'], t);
  const i = LUCK_TIERS.indexOf(norm);
  return i < 0 ? LUCK_TIERS.length : i;
};
const luckCharLen = (s) => [...String(s || '')].length;

function luckHostWin(win) {
  if (win && typeof win === 'object') return win;
  try {
    if (typeof window !== 'undefined') {
      if (window.parent && window.parent !== window && window.parent.document) return window.parent;
      return window;
    }
  } catch (_) {
    if (typeof window !== 'undefined') return window;
  }
  return typeof globalThis !== 'undefined' ? globalThis : null;
}

/** Chuẩn hóa cả từ khóa Khí vận tiếng Việt lẫn gói tiếng Trung từ Xưởng */
function normalizeLuckRaw(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return raw;
  const g = (vn, cn) => (raw[vn] !== undefined ? raw[vn] : raw[cn]);
  const tierRaw = String(g('Phẩm cấp', '品阶') || '').trim();
  const catRaw = String(g('Hạng mục', '类别') || '').trim();
  const fitsRaw = g('Phù hợp', '适用');
  const fits = Array.isArray(fitsRaw) ? fitsRaw.map((x) => {
    const s = String(x || '').trim();
    return LUCK_FIT_ALIAS[s] || s;
  }) : fitsRaw;

  let promo = g('Tấn giai', '晋阶');
  if (promo && typeof promo === 'object' && !Array.isArray(promo)) {
    promo = {
      "Điều kiện": promo['Điều kiện'] !== undefined ? promo['Điều kiện'] : promo['条件'],
      "Tên sau tấn giai": promo['Tên sau tấn giai'] !== undefined ? promo['Tên sau tấn giai'] : promo['晋阶后名称'],
      "Hiệu quả sau tấn giai": promo['Hiệu quả sau tấn giai'] !== undefined ? promo['Hiệu quả sau tấn giai'] : promo['晋阶后效果'],
    };
  }
  let resolve = g('Hóa giải', '化解');
  if (resolve && typeof resolve === 'object' && !Array.isArray(resolve)) {
    resolve = { "Điều kiện": resolve['Điều kiện'] !== undefined ? resolve['Điều kiện'] : resolve['条件'] };
  }
  let doom = g('Tử kiếp', '死劫');
  if (doom && typeof doom === 'object' && !Array.isArray(doom)) {
    let rr = doom['Quy tắc thời hạn'] !== undefined ? doom['Quy tắc thời hạn'] : doom['期限规则'];
    if (rr && typeof rr === 'object' && !Array.isArray(rr)) {
      const rtRaw = String(rr['Loại hình'] !== undefined ? rr['Loại hình'] : rr['类型'] || '').trim();
      rr = {
        "Loại hình": LUCK_RULE_TYPE_ALIAS[rtRaw] || rtRaw,
        "Giá trị": rr['Giá trị'] !== undefined ? rr['Giá trị'] : rr['值'],
      };
    }
    doom = {
      "Điều kiện": doom['Điều kiện'] !== undefined ? doom['Điều kiện'] : doom['条件'],
      "Cảnh báo": doom['Cảnh báo'] !== undefined ? doom['Cảnh báo'] : doom['预警'],
      "Quy tắc thời hạn": rr,
    };
  }
  return {
    "Tên gọi": g('Tên gọi', '名称'),
    "Phẩm cấp": ALIAS['Phẩm cấp khí vận'][tierRaw] || tierRaw,
    "Hạng mục": ALIAS['Hạng mục từ khóa'][catRaw] || catRaw,
    "Phù hợp": fits,
    "Giới thiệu": g('Giới thiệu', '简介'),
    "Hiệu quả": g('Hiệu quả', '效果'),
    "Cái giá": g('Cái giá', '代价'),
    "Tấn giai": promo,
    "Hóa giải": resolve,
    "Tử kiếp": doom,
    "Tương khắc": g('Tương khắc', '互斥'),
    "Văn phong": g('Văn phong', '风味'),
  };
}

/** Kiểm định 1 từ khóa Khí vận của Xưởng Sáng Tạo (hỗ trợ cả bản tiếng Việt & gói tiếng Trung) */
function validateLuckItem(input, builtinNames) {
  const raw = normalizeLuckRaw(input);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, why: 'Từ khóa phải là một đối tượng' };
  const name = typeof raw['Tên gọi'] === 'string' ? raw['Tên gọi'].trim() : '';
  const nLen = luckCharLen(name);
  if (!nLen || nLen > 40 || /[\/\r\n]/u.test(name)) return { ok: false, why: 'Tên từ khóa phải dài 1~40 ký tự và không chứa dấu / hoặc xuống dòng' };
  if ((builtinNames && builtinNames.has(name)) || CN_BUILTIN_LUCK_NAMES.has(name)) {
    return { ok: false, why: `Từ khóa “${name}” trùng tên với từ khóa bản gốc` };
  }

  const tier = typeof raw['Phẩm cấp'] === 'string' ? raw['Phẩm cấp'].trim() : '';
  if (!LUCK_TIERS.includes(tier)) return { ok: false, why: `“${name}” phẩm cấp không hợp lệ: ${tier}` };

  const cat = typeof raw['Hạng mục'] === 'string' ? raw['Hạng mục'].trim() : '';
  if (!LUCK_CATS.includes(cat)) return { ok: false, why: `“${name}” hạng mục không hợp lệ: ${cat}` };

  if (!Array.isArray(raw['Phù hợp']) || !raw['Phù hợp'].length) return { ok: false, why: `“${name}” Phù hợp phải là mảng không rỗng` };
  const fits = [];
  for (const x of raw['Phù hợp']) {
    const s = typeof x === 'string' ? x.trim() : '';
    if (!LUCK_FITS.includes(s)) return { ok: false, why: `“${name}” mục Phù hợp không hợp lệ: ${s}` };
    if (!fits.includes(s)) fits.push(s);
  }

  const brief = typeof raw['Giới thiệu'] === 'string' ? raw['Giới thiệu'].trim() : '';
  if (!brief || luckCharLen(brief) > 140) return { ok: false, why: `“${name}” Giới thiệu phải dài 1~140 ký tự` };

  const eff = typeof raw['Hiệu quả'] === 'string' ? raw['Hiệu quả'].trim() : '';
  if (!eff || luckCharLen(eff) > 420) return { ok: false, why: `“${name}” Hiệu quả phải dài 1~420 ký tự` };

  const bad = tier === 'Ách' || tier === 'Tuyệt';
  let cost = null;
  if (raw['Cái giá'] != null && raw['Cái giá'] !== '') {
    if (typeof raw['Cái giá'] !== 'string') return { ok: false, why: `“${name}” Cái giá phải là chuỗi hoặc null` };
    const c = raw['Cái giá'].trim();
    if (!c || luckCharLen(c) > 300) return { ok: false, why: `“${name}” Cái giá phải dài 1~300 ký tự` };
    cost = c;
  }
  if (bad && !cost) return { ok: false, why: `“${name}” thuộc bậc Ách/Tuyệt nên bắt buộc điền Cái giá` };

  let promo = null;
  if (raw['Tấn giai'] != null) {
    if (bad || tier === 'Thải') return { ok: false, why: `“${name}” (bậc ${tier}) thì Tấn giai phải là null` };
    if (typeof raw['Tấn giai'] !== 'object' || Array.isArray(raw['Tấn giai'])) return { ok: false, why: `“${name}” Tấn giai phải là đối tượng hoặc null` };
    const cond = typeof raw['Tấn giai']['Điều kiện'] === 'string' ? raw['Tấn giai']['Điều kiện'].trim() : '';
    const nextEff = typeof raw['Tấn giai']['Hiệu quả sau tấn giai'] === 'string' ? raw['Tấn giai']['Hiệu quả sau tấn giai'].trim() : '';
    let nextName = null;
    if (raw['Tấn giai']['Tên sau tấn giai'] != null && raw['Tấn giai']['Tên sau tấn giai'] !== '') {
      if (typeof raw['Tấn giai']['Tên sau tấn giai'] !== 'string') return { ok: false, why: `“${name}” Tên sau tấn giai phải là chuỗi hoặc null` };
      nextName = raw['Tấn giai']['Tên sau tấn giai'].trim();
      if (!nextName || luckCharLen(nextName) > 40 || /[\/\r\n]/u.test(nextName)) return { ok: false, why: `“${name}” Tên sau tấn giai phải dài 1~40 ký tự` };
    }
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện tấn giai phải dài 1~220 ký tự` };
    if (!nextEff || luckCharLen(nextEff) > 420) return { ok: false, why: `“${name}” Hiệu quả sau tấn giai phải dài 1~420 ký tự` };
    promo = { "Điều kiện": cond, "Tên sau tấn giai": nextName, "Hiệu quả sau tấn giai": nextEff };
  }

  let resolve = null;
  if (bad) {
    if (!raw['Hóa giải'] || typeof raw['Hóa giải'] !== 'object' || Array.isArray(raw['Hóa giải'])) return { ok: false, why: `“${name}” bắt buộc điền điều kiện Hóa giải` };
    const cond = typeof raw['Hóa giải']['Điều kiện'] === 'string' ? raw['Hóa giải']['Điều kiện'].trim() : '';
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện hóa giải phải dài 1~220 ký tự` };
    resolve = { "Điều kiện": cond };
  } else if (raw['Hóa giải'] != null) {
    return { ok: false, why: `“${name}” là từ khóa chính diện, Hóa giải phải là null` };
  }

  let doom = null;
  if (tier === 'Tuyệt') {
    if (!raw['Tử kiếp'] || typeof raw['Tử kiếp'] !== 'object' || Array.isArray(raw['Tử kiếp'])) return { ok: false, why: `“${name}” bậc Tuyệt bắt buộc có Tử kiếp` };
    const cond = typeof raw['Tử kiếp']['Điều kiện'] === 'string' ? raw['Tử kiếp']['Điều kiện'].trim() : '';
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện tử kiếp phải dài 1~220 ký tự` };
    if (!Array.isArray(raw['Tử kiếp']['Cảnh báo']) || raw['Tử kiếp']['Cảnh báo'].length !== 3) return { ok: false, why: `“${name}” Cảnh báo tử kiếp phải gồm đúng 3 đoạn chữ` };
    const warns = [];
    for (const w of raw['Tử kiếp']['Cảnh báo']) {
      const ws = typeof w === 'string' ? w.trim() : '';
      if (!ws || luckCharLen(ws) > 220) return { ok: false, why: `“${name}” mỗi đoạn Cảnh báo phải dài 1~220 ký tự` };
      warns.push(ws);
    }
    let rule = null;
    if (raw['Tử kiếp']['Quy tắc thời hạn'] != null) {
      const rr = raw['Tử kiếp']['Quy tắc thời hạn'];
      if (typeof rr !== 'object' || Array.isArray(rr)) return { ok: false, why: `“${name}” Quy tắc thời hạn phải là đối tượng hoặc null` };
      if (rr['Loại hình'] !== 'Tuổi' && rr['Loại hình'] !== 'Sau khai cuộc') return { ok: false, why: `“${name}” Loại hình thời hạn không hợp lệ` };
      const val = Number(rr['Giá trị']);
      if (!Number.isInteger(val) || val <= 0) return { ok: false, why: `“${name}” Giá trị thời hạn phải là số nguyên dương` };
      rule = { "Loại hình": rr['Loại hình'], "Giá trị": val };
    }
    doom = { "Điều kiện": cond, "Cảnh báo": warns, "Quy tắc thời hạn": rule };
  } else if (raw['Tử kiếp'] != null) {
    return { ok: false, why: `“${name}” không phải bậc Tuyệt nên Tử kiếp phải là null` };
  }

  const clash = [];
  if (raw['Tương khắc'] != null) {
    if (!Array.isArray(raw['Tương khắc']) || raw['Tương khắc'].length > 8) return { ok: false, why: `“${name}” Tương khắc tối đa 8 mục` };
    for (const x of raw['Tương khắc']) {
      const s = typeof x === 'string' ? x.trim() : '';
      if (!s || luckCharLen(s) > 40) return { ok: false, why: `“${name}” tên mục Tương khắc phải dài 1~40 ký tự` };
      if (s !== name && !clash.includes(s)) clash.push(s);
    }
  }

  let flavor = '';
  if (raw['Văn phong'] != null && raw['Văn phong'] !== '') {
    if (typeof raw['Văn phong'] !== 'string') return { ok: false, why: `“${name}” Văn phong phải là chuỗi` };
    flavor = raw['Văn phong'].trim();
    if (luckCharLen(flavor) > 180) return { ok: false, why: `“${name}” Văn phong tối đa 180 ký tự` };
  }

  const item = {
    "Tên gọi": name, "Phẩm cấp": tier, "Hạng mục": cat, "Phù hợp": fits,
    "Giới thiệu": brief, "Hiệu quả": eff, "Cái giá": cost,
    "Tấn giai": promo, "Hóa giải": resolve, "Tử kiếp": doom, "Tương khắc": clash,
  };
  if (flavor) item['Văn phong'] = flavor;
  return { ok: true, item };
}

/** Kiểm định một gói từ khóa Khí vận của Xưởng */
function validateLuckPack(raw, builtinNames) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, why: 'Gói Khí vận phải là đối tượng', errors: ['Gói Khí vận phải là đối tượng'] };
  const rawPackName = raw['Tên gói'] || raw['Tên tác phẩm'] || raw['包名'] || raw['作品名'] || raw.key || '';
  const packName = [...String(rawPackName).trim()].slice(0, 48).join('');
  if (!packName || packName === LUCK_BUILTIN_PACK || packName === 'Tất cả' || packName === '原版' || packName === '全部') {
    return { ok: false, why: 'Tên gói không hợp lệ hoặc trùng tên bảo lưu', errors: ['Tên gói không hợp lệ hoặc trùng tên bảo lưu'] };
  }
  const rawList = Array.isArray(raw['Từ khóa']) ? raw['Từ khóa'] : (Array.isArray(raw['词条']) ? raw['词条'] : null);
  if (!rawList || !rawList.length) {
    return { ok: false, why: `Gói “${packName}” chưa có từ khóa nào`, errors: [`Gói “${packName}” chưa có từ khóa nào`] };
  }
  const items = [], errors = [], seen = new Set();
  for (const it of rawList) {
    const r = validateLuckItem(it, builtinNames);
    if (!r.ok) { errors.push(r.why); continue; }
    if (seen.has(r.item['Tên gọi'])) { errors.push(`“${r.item['Tên gọi']}” bị lặp trong cùng một gói`); continue; }
    seen.add(r.item['Tên gọi']);
    items.push(r.item);
  }
  if (!items.length) return { ok: false, why: errors[0] || `Gói “${packName}” không có từ khóa hợp lệ`, errors };
  const roleStr = raw['Nhân vật'] != null ? raw['Nhân vật'] : raw['角色'];
  return {
    ok: true,
    pack: {
      key: String(raw.key || packName).trim(),
      "Tên gói": packName,
      "Từ khóa": items,
      "Tác phẩm": raw['Tác phẩm'] || raw['作品'] || null,
      "Tên tác phẩm": raw['Tên tác phẩm'] || raw['作品名'] || packName,
      "Phiên bản": raw['Phiên bản'] || raw['版本'] || 1,
      "Nhân vật": roleStr ? String(roleStr).trim() : '',
    },
    errors,
  };
}

function luckCurrentCharCandidates(win) {
  const W = luckHostWin(win);
  const out = new Set();
  const add = (v) => { if (v != null && String(v).trim()) out.add(String(v).trim()); };
  try { if (typeof getCurrentCharacterName === 'function') add(getCurrentCharacterName()); } catch (_) { /* ignore */ }
  try { if (W && typeof W.getCurrentCharacterName === 'function') add(W.getCurrentCharacterName()); } catch (_) { /* ignore */ }
  try {
    const c = W && W.SillyTavern && typeof W.SillyTavern.getContext === 'function' ? W.SillyTavern.getContext() : null;
    if (c) {
      add(c.name2);
      if (c.characterId != null) {
        add(c.characterId);
        const ch = Array.isArray(c.characters) ? c.characters[c.characterId] : null;
        if (ch) { add(ch.name); add(ch.avatar); }
      }
    }
  } catch (_) { /* ignore */ }
  return out;
}

function readWorkshopLuckRows(win) {
  const W = luckHostWin(win);
  let rows = null;
  const pickRows = (v) => {
    if (!v) return null;
    if (Array.isArray(v[LUCK_WORKSHOP_VAR]) && v[LUCK_WORKSHOP_VAR].length) return v[LUCK_WORKSHOP_VAR];
    if (Array.isArray(v[LUCK_WORKSHOP_VAR_CN]) && v[LUCK_WORKSHOP_VAR_CN].length) return v[LUCK_WORKSHOP_VAR_CN];
    return Array.isArray(v[LUCK_WORKSHOP_VAR]) ? v[LUCK_WORKSHOP_VAR] : Array.isArray(v[LUCK_WORKSHOP_VAR_CN]) ? v[LUCK_WORKSHOP_VAR_CN] : null;
  };
  const tryGet = (fn) => {
    if (typeof fn !== 'function') return null;
    try { return pickRows(fn({ type: 'global' })); } catch (_) { return null; }
  };
  rows = tryGet(typeof getVariables === 'function' ? getVariables : null)
    || tryGet(W && W.getVariables)
    || (W && W.Mvu && typeof W.Mvu.getMvuData === 'function' ? (() => {
      try { return pickRows(W.Mvu.getMvuData({ type: 'global' })); } catch (_) { return null; }
    })() : null);

  if ((!rows || !rows.length) && W && W.localStorage) {
    try {
      const raw = W.localStorage.getItem(LUCK_WORKSHOP_LS);
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) rows = parsed;
      else if (parsed && Array.isArray(parsed.packs)) rows = parsed.packs;
    } catch (_) { /* ignore */ }
  }

  const list = Array.isArray(rows) ? rows.slice() : [];
  const extLuck = W && W.__DL_EXT__ && W.__DL_EXT__.luck;
  if (extLuck && typeof extLuck.values === 'function') {
    for (const rec of extLuck.values()) {
      if (rec && !rec.destroyed && rec.pack) list.push(rec.pack);
    }
  }

  const chars = luckCurrentCharCandidates(W);
  return list.filter((r) => {
    if (!r || typeof r !== 'object') return false;
    const roleRaw = r['Nhân vật'] != null ? r['Nhân vật'] : r['角色'];
    const role = roleRaw != null ? String(roleRaw).trim() : '';
    if (role && chars.size && !chars.has(role)) return false;
    return true;
  });
}

function mergeWorkshopLuck(baseLib, rawRows, baseNotes) {
  const baseItems = (baseLib && Array.isArray(baseLib['Từ khóa'])) ? baseLib['Từ khóa'] : [];
  const builtinNames = new Set(baseItems.map((e) => e['Tên gọi']));
  const notes = Object.assign({}, baseNotes || {});
  for (const e of baseItems) {
    if (!notes[e['Tên gọi']]) {
      notes[e['Tên gọi']] = e['Tử kiếp']
        ? { "Giới thiệu": e['Giới thiệu'], "Cảnh báo": e['Tử kiếp']['Cảnh báo'] }
        : { "Giới thiệu": e['Giới thiệu'] };
    }
  }
  const rows = Array.isArray(rawRows) ? rawRows : [];
  if (!rows.length) {
    return {
      lib: baseLib,
      notes,
      packs: [{ key: LUCK_BUILTIN_PACK, "Tên gói": LUCK_BUILTIN_PACK, count: baseItems.length, builtin: true }],
      packOf: new Map(baseItems.map((e) => [e['Tên gọi'], LUCK_BUILTIN_PACK])),
      errors: [],
    };
  }

  const taken = new Set(builtinNames);
  const packOf = new Map(baseItems.map((e) => [e['Tên gọi'], LUCK_BUILTIN_PACK]));
  const merged = baseItems.slice();
  const packs = [{ key: LUCK_BUILTIN_PACK, "Tên gói": LUCK_BUILTIN_PACK, count: baseItems.length, builtin: true }];
  const packIndex = new Map();
  const errors = [];

  for (const raw of rows) {
    const v = validateLuckPack(raw, builtinNames);
    if (!v.ok) { errors.push(...v.errors); continue; }
    if (v.errors.length) errors.push(...v.errors);
    const pName = v.pack['Tên gói'];
    let added = 0;
    for (const it of v.pack['Từ khóa']) {
      if (taken.has(it['Tên gọi'])) { errors.push(`“${it['Tên gọi']}” trùng tên với gói khác, đã bỏ qua`); continue; }
      taken.add(it['Tên gọi']);
      const copy = { ...it };
      Object.defineProperty(copy, '_pack', { value: pName, enumerable: false });
      merged.push(copy);
      packOf.set(it['Tên gọi'], pName);
      notes[it['Tên gọi']] = it['Tử kiếp']
        ? { "Giới thiệu": it['Giới thiệu'], "Cảnh báo": it['Tử kiếp']['Cảnh báo'], "Tên gói": pName }
        : { "Giới thiệu": it['Giới thiệu'], "Tên gói": pName };
      added += 1;
    }
    if (added > 0) {
      if (packIndex.has(pName)) {
        packs[packIndex.get(pName)].count += added;
      } else {
        packIndex.set(pName, packs.length);
        packs.push({ key: v.pack.key || pName, "Tên gói": pName, count: added, builtin: false });
      }
    }
  }

  if (merged.length === baseItems.length) {
    return { lib: baseLib, notes, packs, packOf, errors };
  }
  const lib = { ...baseLib, "Từ khóa": merged };
  Object.defineProperty(lib, '_packOf', { value: packOf, enumerable: false });
  Object.defineProperty(lib, '_packs', { value: packs, enumerable: false });
  return { lib, notes, packs, packOf, errors };
}

function luckPackOf(lib, name) {
  if (lib && lib._packOf && typeof lib._packOf.get === 'function') return lib._packOf.get(name) || LUCK_BUILTIN_PACK;
  return LUCK_BUILTIN_PACK;
}

function getLuckLib(baseLib, win) {
  const W = luckHostWin(win);
  if (!baseLib) {
    return W && W.__DL_LUCK__ && typeof W.__DL_LUCK__.lib === 'function' ? W.__DL_LUCK__.lib() : null;
  }
  if (W && W.__DL_LUCK__ && W.__DL_LUCK__._base === baseLib && typeof W.__DL_LUCK__.lib === 'function') {
    return W.__DL_LUCK__.lib();
  }
  const rows = readWorkshopLuckRows(W);
  if (!rows.length) return baseLib;
  return mergeWorkshopLuck(baseLib, rows).lib;
}

function installLuckRuntime(win, baseLib, baseNotes) {
  const W = luckHostWin(win);
  if (!W || !baseLib) return null;
  if (W.__DL_LUCK__ && typeof W.__DL_LUCK__.detach === 'function') {
    try { W.__DL_LUCK__.detach(); } catch (_) { /* ignore */ }
  }
  let state = mergeWorkshopLuck(baseLib, readWorkshopLuckRows(W), baseNotes);
  function rebuild(opts) {
    state = mergeWorkshopLuck(baseLib, readWorkshopLuckRows(W), baseNotes);
    if (!opts || opts.emit !== false) {
      try {
        const Ev = W.CustomEvent || W.Event;
        if (typeof W.dispatchEvent === 'function' && typeof Ev === 'function') {
          W.dispatchEvent(new Ev('dl-luck-changed'));
        }
      } catch (_) { /* ignore */ }
    }
    return state.lib;
  }
  const onWs = () => rebuild({ emit: true });
  try { if (typeof W.addEventListener === 'function') W.addEventListener('dl-workshop-changed', onWs); } catch (_) { /* ignore */ }
  const api = {
    _base: baseLib,
    rebuild,
    lib: () => state.lib,
    notes: () => state.notes,
    packs: () => state.packs,
    packOf: (name) => state.packOf.get(name) || LUCK_BUILTIN_PACK,
    errors: () => state.errors.slice(),
    validateItem: validateLuckItem,
    validatePack: validateLuckPack,
    detach() {
      try { if (typeof W.removeEventListener === 'function') W.removeEventListener('dl-workshop-changed', onWs); } catch (_) { /* ignore */ }
    },
  };
  W.__DL_LUCK__ = api;
  W.DLLuckRebuild = rebuild;
  return api;
}

const LUCK_MAPS = new WeakMap();
function luckIndex(lib) {
  let m = LUCK_MAPS.get(lib);
  if (!m) { m = new Map(lib['Từ khóa'].map((e) => [e['Tên gọi'], e])); LUCK_MAPS.set(lib, m); }
  return m;
}
function luckClash(lib, names, e) {
  const by = luckIndex(lib);
  return names.find((n) => n !== e['Tên gọi'] && ((e['Tương khắc'] || []).includes(n) || ((by.get(n) || {})['Tương khắc'] || []).includes(e['Tên gọi']))) || null;
}

// ── Cấu trúc ngoại gắn Bàn tay vàng ──
const gfIsPlainObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
function gfDropHoles(x) {
  if (Array.isArray(x)) return x.filter((v) => v !== undefined && v !== null).map(gfDropHoles);
  if (gfIsPlainObj(x)) {
    const o = {};
    for (const [k, v] of Object.entries(x)) if (v !== undefined) o[k] = gfDropHoles(v);
    return o;
  }
  return x;
}

function gfRootSchema(z, gfType, gfSchema, live) {
  return z.any().transform((input) => {
    let now = null;
    try { now = live(); } catch (_) { now = null; }
    const base = gfIsPlainObj(now) ? now : {};
    const g = gfIsPlainObj(input) && gfIsPlainObj(input['Bàn tay vàng']) ? input['Bàn tay vàng'] : null;
    if (!g || normGfId(g['Loại hình']) !== gfType) return { ...base };
    if (gfIsPlainObj(now) && JSON.stringify(g) === JSON.stringify(now['Bàn tay vàng'])) return { ...base };
    const r = gfSchema.safeParse(g);
    return r.success ? { ...base, "Bàn tay vàng": r.data } : { ...base };
  });
}

function guardGf(gfType, gfSchema, after, before) {
  const was = gfIsPlainObj(before) && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === gfType;
  const cur = gfIsPlainObj(after) && gfIsPlainObj(after['Bàn tay vàng']) ? after['Bàn tay vàng'] : null;
  const is = !!cur && normGfId(cur['Loại hình']) === gfType;
  if (was && !is) {
    return {
      value: JSON.parse(JSON.stringify(before['Bàn tay vàng'])),
      note: cur ? `Bàn tay vàng.Loại hình bị đổi thành “${cur['Loại hình']}”, đã thu hồi` : 'Bàn tay vàng bị xóa, đã thu hồi',
    };
  }
  if (!is) return null;
  const clean = gfDropHoles(cur);
  const r = gfSchema.safeParse(clean);
  if (!r.success) return was ? { value: JSON.parse(JSON.stringify(before['Bàn tay vàng'])), note: 'Bàn tay vàng bị viết hỏng, đã khôi phục về trước lượt này' } : null;
  return JSON.stringify(r.data) === JSON.stringify(cur) ? null : { value: r.data, note: '' };
}

function gfKit(z) {
  const pre = (fn, s) => z.preprocess(fn, s);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const toNum = (v) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v.replace(/[^\d.+-]/gu, '')) : NaN);
  const clipStr = (s, max) => (max && [...s].length > max ? [...s].slice(0, max).join('') : s);
  const int = (def, lo = 0, hi = 99999) => pre((v) => { const n = toNum(v); return Number.isFinite(n) ? clamp(Math.round(n), lo, hi) : def; }, z.number());
  const num = (def, lo = 0, hi = 100, dec = 2) => pre((v) => {
    const n = toNum(v);
    if (!Number.isFinite(n)) return def;
    const f = Math.pow(10, dec);
    return Math.round(clamp(n, lo, hi) * f) / f;
  }, z.number());
  const bool = (def = false) => pre((v) => (v === true || v === 'true' ? true : v === false || v === 'false' ? false : def), z.boolean());
  const str = (def = '', max = 0) => pre((v) => {
    if (v == null || typeof v === 'object') return def;
    const s = String(v).trim();
    return s ? clipStr(s, max) : def;
  }, z.string()).catch(def);
  const strNull = (def = null, max = 0) => pre((v) => {
    if (v == null || v === '' || typeof v === 'object') return def;
    const s = String(v).trim();
    return s ? clipStr(s, max) : def;
  }, z.string().nullable()).catch(def);
  const pick = (list, def, aliasMap) => pre((v) => {
    if (v == null || v === '') return def;
    const s = String(v).trim();
    return (aliasMap && aliasMap[s]) || s;
  }, z.enum(list)).catch(def);
  const pickNull = (list, def = null, aliasMap) => pre((v) => {
    if (v == null || v === '') return def;
    const raw = String(v).trim();
    const s = (aliasMap && aliasMap[raw]) || raw;
    return list.includes(s) ? s : def;
  }, z.enum(list).nullable()).catch(def);
  const list = (shape, max) => pre((v) => {
    const a = Array.isArray(v) ? v : gfIsPlainObj(v) ? Object.values(v) : [];
    return a.filter(gfIsPlainObj).slice(-max);
  }, z.array(typeof shape.parse === 'function' ? shape : z.object(shape)));
  const headList = (shape, max) => pre((v) => {
    const a = Array.isArray(v) ? v : gfIsPlainObj(v) ? Object.values(v) : [];
    return a.filter(gfIsPlainObj).slice(0, max);
  }, z.array(typeof shape.parse === 'function' ? shape : z.object(shape)));
  const strList = (max, itemMax = 48) => pre((v) => {
    const a = Array.isArray(v) ? v : [];
    const seen = new Set();
    const out = [];
    for (const x of a) {
      if (x == null || typeof x === 'object') continue;
      const s = clipStr(String(x).trim(), itemMax);
      if (s && !seen.has(s)) { seen.add(s); out.push(s); }
    }
    return out.slice(0, max);
  }, z.array(z.string()));
  const derived = () => pre(() => null, z.any());
  return { pre, int, num, bool, str, strNull, pick, pickNull, list, headList, strList, derived, clipStr };
}

function gfRewardSchema(z, K) {
  const promoShape = z.object({
    "Điều kiện": K.str('', 240),
    "Tiến độ": K.str('', 100),
    "Tên sau tấn giai": K.strNull(null, 45),
    "Hiệu quả sau tấn giai": K.str('', 450),
  }).nullable().catch(null);
  const fixShape = z.object({ "Điều kiện": K.str('', 240) }).nullable().catch(null);
  const doomShape = z.object({
    "Điều kiện": K.str('', 240),
    "Triệu chứng": K.pick(['Chưa hiện', 'Sắp tới', 'Giáng lâm'], 'Chưa hiện', ALIAS['Triệu chứng']),
    "Thời hạn": K.strNull(null, 60),
  }).nullable().catch(null);
  const luckObj = z.object({
    "Phẩm cấp": K.pick(LUCK_TIERS, 'Tím', ALIAS['Phẩm cấp khí vận']),
    "Hạng mục": K.pick(LUCK_CATS, 'Cơ duyên', ALIAS['Hạng mục từ khóa']),
    "Hiệu quả": K.str('', 450),
    "Cái giá": K.strNull(null, 320),
    "Trạng thái": K.pick(['Đang hiệu lực', 'Áp chế'], 'Đang hiệu lực', ALIAS['Trạng thái từ khóa']),
    "Tấn giai": promoShape,
    "Hóa giải": fixShape,
    "Tử kiếp": doomShape,
  });
  return z.object({
    "Tên gọi": K.str('Phần thưởng chưa rõ', 80),
    "Phẩm cấp": K.pickNull(GF_REWARD_TIERS, null, ALIAS['Phẩm cấp khí vận']),
    "Nguồn gốc": K.pick(GF_REWARD_SOURCES, 'Nhiệm vụ', GF_SOURCE_ALIAS),
    "Xuất xứ": K.str('Đấu La', 40),
    "Giải thích": K.str('', 320),
    "Giới hạn": K.pre((v) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 200) : undefined), z.string().optional()).catch(undefined),
    "Điểm ưu đãi": K.pre((v) => { const n = Number(v); return Number.isFinite(n) && Math.round(n) >= 0 ? Math.round(n) : undefined; }, z.number().optional()).catch(undefined),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
    "Trạng thái": K.pick(['Chờ nhập sổ', 'Đã nhập sổ'], 'Chờ nhập sổ', { '待入账': 'Chờ nhập sổ', '已入账': 'Đã nhập sổ' }),
    "Số lượng": K.int(1, 1, 9999).optional(),
    "Hạng mục": K.str('', 40).optional(),
    "Từ khóa": K.pre((v) => (gfIsPlainObj(v) ? normalizeLuckRaw(v) : undefined), luckObj.optional()).catch(undefined),
  }).transform((r) => {
    const o = { ...r };
    if (!o['Từ khóa']) delete o['Từ khóa'];
    if (!o['Số lượng'] || o['Số lượng'] <= 1) delete o['Số lượng'];
    if (!o['Hạng mục']) delete o['Hạng mục'];
    if (!o['Giới hạn']) delete o['Giới hạn'];
    if (o['Điểm ưu đãi'] == null) delete o['Điểm ưu đãi'];
    return o;
  });
}

function gfCommonShape(z, K, gfType, tones, opts) {
  const win = opts && opts.win;
  const defTone = gfDefaultTone(gfType, tones, win);
  const seesLuck = opts && typeof opts['Khí vận tri tình'] === 'boolean' ? opts['Khí vận tri tình'] : gfSeesLuck(gfType, null, win);
  const toneSchema = K.pre((v) => (gfIsPlainObj(v) ? v : {}), z.object({
    "Tên gọi": K.str(defTone['Tên gọi'], 40),
    "Xưng hô": K.str(defTone['Xưng hô'], 40),
    "Thiết lập": K.strNull(null, 40),
    "Mô tả": K.str(defTone['Mô tả'], 300),
  }));
  const taskSchema = z.object({
    "Tiêu đề": K.str('Nhiệm vụ chưa đặt tên', 60),
    "Hạng mục": K.pick(GF_TASK_CATS, 'Thường nhật', GF_TASK_CAT_ALIAS),
    "Nội dung": K.str('', 240),
    "Thời hạn": K.str('Không hạn', 60),
    "Phần thưởng": K.str('', 160),
    "Thất bại": K.str('Không', 160),
    "Trạng thái": K.pick(GF_TASK_STATES, 'Đang tiến hành', GF_TASK_STATE_ALIAS),
  });
  const logSchema = z.object({
    "Tên gọi": K.str('', 80),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
  });
  return {
    "Loại hình": z.literal(gfType).catch(gfType),
    "Khí vận tri tình": K.bool(seesLuck),
    "Nhắc nhở": K.str('', 320),
    "Khẩu vị": toneSchema,
    "Nhiệm vụ": K.list(taskSchema, 8),
    "Chờ nhập sổ": K.list(gfRewardSchema(z, K), 999),
    "Nhật ký nhập sổ": K.headList(logSchema, 50),
    "Tóm tắt nhập thẳng": K.strList(120, 96),
  };
}

function gfBlockSchema(z, gfType, extraShape, finish, tones, opts) {
  const K = gfKit(z);
  const base = K.pre(
    (v) => (gfIsPlainObj(v) ? v : {}),
    z.object({ ...gfCommonShape(z, K, gfType, tones, opts), ...extraShape }),
  );
  return typeof finish === 'function' ? base.transform(finish) : base;
}

function gfHeroEq(stat) {
  const h = stat && stat['Nhân vật chính'];
  if (!h || typeof h !== 'object') return 1;
  if (h['Chiến lực'] && typeof h['Chiến lực'] === 'object' && Number.isFinite(h['Chiến lực']['Thường thái']) && typeof realmLvOfPower === 'function') {
    return Math.max(1, Math.round(realmLvOfPower(h['Chiến lực']['Thường thái'])));
  }
  return Number.isFinite(h['Cấp bậc Hồn lực']) ? Math.max(1, h['Cấp bậc Hồn lực']) : 1;
}

function gfHeroType(stat) {
  const h = stat && stat['Nhân vật chính'];
  if (!h || typeof h !== 'object') return 'Hồn sư nhân loại';
  if (h['Xuất thân'] === 'Hồn thú') return 'Hồn thú';
  if ((h['Thần đồ'] && h['Thần đồ']['Thần vị']) || h['Thần giai'] || (Number(h['Cấp bậc Hồn lực']) >= 100)) return 'Thần chỉ';
  return 'Hồn sư nhân loại';
}

function gfFixDropTarget(target, part) {
  if (target === 'Ví tiền' && part === 'Thần Giới') return 'Hành trang';
  return target;
}

const GF_AI_PENDING_CAP = 12;

function gfPushPending(G, reward, part) {
  const drop = gfFixDropTarget(reward['Điểm rơi'] || 'Khác', part);
  const item = { ...reward, "Điểm rơi": drop, "Trạng thái": 'Chờ nhập sổ' };
  const qty = Math.max(1, Math.round(Number(item['Số lượng']) || 1));
  const list = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];
  if ((drop === 'Hành trang' || drop === 'Ví tiền') && !item['Từ khóa']) {
    const idx = list.findIndex((x) => x && x['Trạng thái'] === 'Chờ nhập sổ' && x['Tên gọi'] === item['Tên gọi'] && x['Điểm rơi'] === drop && !x['Từ khóa']);
    if (idx >= 0) {
      const prev = list[idx];
      list[idx] = { ...prev, "Số lượng": Math.min(9999, Math.max(1, Math.round(Number(prev['Số lượng']) || 1) + qty)) };
      G['Chờ nhập sổ'] = list.slice(-999);
      return list[idx];
    }
  }
  if (qty > 1) item['Số lượng'] = qty;
  else delete item['Số lượng'];
  list.push(item);
  G['Chờ nhập sổ'] = list.slice(-999);
  return item;
}

const GF_WALLET_TIER_VAL = Object.freeze({ 'Trắng': 100, 'Vàng': 500, 'Tím': 2500, 'Đỏ': 12000, 'Kim': 60000, 'Thải': 300000 });

function gfParseViMoneyVal(rawText, tier, coin) {
  const clean = String(rawText || '').replace(/(?<=\d)\.(?=\d{3}(?:\D|$))/g, '');
  const coinPat = coin === 'Liên Bang Tệ' ? 'Liên\\s*Bang\\s*Tệ' : '(?:Kim\\s*Hồn\\s*Tệ|Đấu\\s*La\\s*Tệ|Tinh\\s*La\\s*Tệ)';
  const unitMul = (u) => {
    const s = String(u || '').toLowerCase();
    if (s === 'tỷ') return 1e9;
    if (s === 'triệu') return 1e6;
    if (s === 'vạn') return 1e4;
    if (s === 'nghìn' || s === 'ngàn') return 1e3;
    return 1;
  };
  const mDig = new RegExp('(\\d+)\\s*(nghìn|ngàn|vạn|triệu|tỷ)?\\s*' + coinPat, 'iu').exec(clean);
  if (mDig) return Number(mDig[1]) * unitMul(mDig[2]);
  const wordNum = { không: 0, linh: 0, lẻ: 0, một: 1, mốt: 1, hai: 2, ba: 3, bốn: 4, tư: 4, năm: 5, lăm: 5, sáu: 6, bảy: 7, tám: 8, chín: 9 };
  const parseGroup = (toks) => {
    let val = 0, cur = 0, used = false;
    for (let i = 0; i < toks.length; i += 1) {
      const w = toks[i];
      if (w === 'trăm') { val += (cur || 1) * 100; cur = 0; used = true; }
      else if (w === 'mươi') { val += (cur || 1) * 10; cur = 0; used = true; }
      else if (w === 'mười') { val += 10; cur = 0; used = true; }
      else if (Object.prototype.hasOwnProperty.call(wordNum, w)) { cur = wordNum[w]; used = true; }
    }
    return used ? val + cur : 0;
  };
  const mTxt = new RegExp('([a-zà-ỹ\\s]{2,60}?)\\s*(?:đồng\\s+)?' + coinPat, 'iu').exec(clean.toLowerCase());
  if (mTxt) {
    const toks = mTxt[1].trim().split(/\s+/u);
    let total = 0, buf = [];
    for (const tk of toks) {
      if (tk === 'tỷ' || tk === 'triệu' || tk === 'vạn' || tk === 'nghìn' || tk === 'ngàn') {
        const g = parseGroup(buf) || 1;
        total += g * unitMul(tk);
        buf = [];
      } else if (tk === 'trăm' || tk === 'mươi' || tk === 'mười' || Object.prototype.hasOwnProperty.call(wordNum, tk)) {
        buf.push(tk);
      } else {
        buf = []; total = 0;
      }
    }
    if (buf.length) total += parseGroup(buf);
    if (total > 0) return total;
  }
  const mult = coin === 'Liên Bang Tệ' ? 50 : 1;
  return (GF_WALLET_TIER_VAL[tier] || 200) * mult;
}

/** Khi số mục Chờ nhập sổ vượt ngưỡng (12 mục), các mục thường quy xác định sẵn
 *  (Hành trang / Ví tiền / Khí vận kèm Từ khóa) được kịch bản tự động nhập thẳng vào biến chính,
 *  giữ <= 12 mục bậc cao/phức tạp cho AI đối chiếu, đảm bảo quay nhiều không bao giờ mất đồ. */
function gfAutoSettleBulk(stat, cap = GF_AI_PENDING_CAP) {
  const G = stat && stat['Bàn tay vàng'];
  if (!G || !Array.isArray(G['Chờ nhập sổ'])) return [];
  const pend = G['Chờ nhập sổ'].filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ');
  if (pend.length <= cap) return [];
  const part = (stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || 'Đấu 1';
  const today = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
  const tierRank = (t) => { const i = GF_TIER_UP.indexOf(t); return i < 0 ? -1 : i; };

  const canAuto = (r) => {
    const drop = gfFixDropTarget(r['Điểm rơi'] || 'Khác', part);
    if (drop === 'Hành trang' || drop === 'Ví tiền') return true;
    if (drop === 'Khí vận' && gfIsPlainObj(r['Từ khóa'])) {
      const hero = stat['Nhân vật chính'] || (stat['Nhân vật chính'] = {});
      const luck = hero['Khí vận'] && gfIsPlainObj(hero['Khí vận']) ? hero['Khí vận'] : (hero['Khí vận'] = { "Từ khóa": {}, "Kết cục": null });
      const bag = gfIsPlainObj(luck['Từ khóa']) ? luck['Từ khóa'] : (luck['Từ khóa'] = {});
      if (bag[r['Tên gọi']] || Object.keys(bag).length >= 9) return false;
      if (r['Phẩm cấp'] === 'Thải' && Object.values(bag).filter((x) => x && x['Phẩm cấp'] === 'Thải').length >= 2) return false;
      return true;
    }
    return false;
  };

  const indexed = G['Chờ nhập sổ'].map((r, idx) => ({ r, idx }));
  const autoCands = indexed
    .filter(({ r }) => r && r['Trạng thái'] === 'Chờ nhập sổ' && canAuto(r))
    .sort((a, b) => tierRank(a.r['Phẩm cấp']) - tierRank(b.r['Phẩm cấp']) || a.idx - b.idx);

  let needSettle = pend.length - cap;
  const settledIdx = new Set();
  const summaries = Array.isArray(G['Tóm tắt nhập thẳng']) ? G['Tóm tắt nhập thẳng'].slice() : [];
  const log = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'].slice() : [];

  for (const { r, idx } of autoCands) {
    if (needSettle <= 0) break;
    const drop = gfFixDropTarget(r['Điểm rơi'] || 'Khác', part);
    const qty = Math.max(1, Math.round(Number(r['Số lượng']) || 1));
    if (drop === 'Hành trang') {
      if (!gfIsPlainObj(stat['Hành trang'])) stat['Hành trang'] = {};
      const ex = gfIsPlainObj(stat['Hành trang'][r['Tên gọi']]) ? stat['Hành trang'][r['Tên gọi']] : null;
      if (ex) {
        ex['Số lượng'] = Math.min(1e9, Math.max(1, Number(ex['Số lượng']) || 1) + qty);
      } else {
        stat['Hành trang'][r['Tên gọi']] = {
          "Hạng mục": r['Hạng mục'] || 'Kỳ trân',
          "Số lượng": qty,
          "Giải thích": r['Giải thích'] || `${r['Xuất xứ'] && r['Xuất xứ'] !== 'Đấu La' ? `Xuyên giới (${r['Xuất xứ']}) · ` : ''}Phần thưởng bậc ${r['Phẩm cấp'] || ''}`,
          ...(r['Phẩm cấp'] ? { "Phẩm cấp": `Bậc ${r['Phẩm cấp']}` } : {}),
        };
      }
    } else if (drop === 'Ví tiền') {
      if (!gfIsPlainObj(stat['Ví tiền'])) stat['Ví tiền'] = {};
      const coin = part === 'Đấu 3' ? 'Liên Bang Tệ' : 'Kim Hồn Tệ';
      const unitVal = gfParseViMoneyVal(String(r['Giải thích'] || '') + ' ' + String(r['Tên gọi'] || ''), r['Phẩm cấp'], coin);
      stat['Ví tiền'][coin] = Math.max(0, Number(stat['Ví tiền'][coin]) || 0) + unitVal * qty;
    } else if (drop === 'Khí vận' && gfIsPlainObj(r['Từ khóa'])) {
      const bag = stat['Nhân vật chính']['Khí vận']['Từ khóa'];
      if (bag[r['Tên gọi']] || Object.keys(bag).length >= 9) continue;
      if (r['Phẩm cấp'] === 'Thải' && Object.values(bag).filter((x) => x && x['Phẩm cấp'] === 'Thải').length >= 2) continue;
      bag[r['Tên gọi']] = { ...JSON.parse(JSON.stringify(r['Từ khóa'])), "Nguồn gốc": r['Nguồn gốc'] || 'Quay thưởng', "Ngày nhận": r['Ngày tháng'] || today };
    } else {
      continue;
    }
    settledIdx.add(idx);
    needSettle -= 1;
    const label = qty > 1 ? `${r['Tên gọi']}×${qty}` : r['Tên gọi'];
    log.unshift({ "Tên gọi": String(label).slice(0, 76), "Điểm rơi": drop, "Ngày tháng": r['Ngày tháng'] || today });
    summaries.push(`${label} (${r['Phẩm cấp'] ? 'Bậc ' + r['Phẩm cấp'] + '→' : '→'}${drop})`.slice(0, 92));
  }

  if (!settledIdx.size) return [];
  G['Chờ nhập sổ'] = G['Chờ nhập sổ'].filter((_, i) => !settledIdx.has(i));
  G['Nhật ký nhập sổ'] = log.slice(0, 50);
  G['Tóm tắt nhập thẳng'] = [...new Set(summaries)].slice(-120);
  return [...settledIdx];
}

function gfOnUpdatedCommon(gfType, after, before) {
  const G = after && after['Bàn tay vàng'];
  if (!G || normGfId(G['Loại hình']) !== gfType) return;
  const prevG = before && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === gfType ? before['Bàn tay vàng'] : null;
  const part = (after['Thời không'] && after['Thời không']['Phần hiện tại']) || null;
  const todayStr = (after['Thời không'] && after['Thời không']['Ngày giới ngoại']) || '';
  const todayKey = dateKey(todayStr);

  if (prevG && gfIsPlainObj(prevG['Khẩu vị'])) G['Khẩu vị'] = JSON.parse(JSON.stringify(prevG['Khẩu vị']));
  if (prevG && typeof prevG['Khí vận tri tình'] === 'boolean') G['Khí vận tri tình'] = prevG['Khí vận tri tình'];
  const log = prevG && Array.isArray(prevG['Nhật ký nhập sổ']) ? JSON.parse(JSON.stringify(prevG['Nhật ký nhập sổ'])) : (Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'].slice() : []);

  const prevActive = new Set((prevG && Array.isArray(prevG['Nhiệm vụ']) ? prevG['Nhiệm vụ'] : []).filter((t) => t['Trạng thái'] === 'Đang tiến hành').map((t) => t['Tiêu đề']));
  const rawTasks = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];
  let activeCount = 0;
  const keepFlags = rawTasks.map((t) => {
    if (t['Trạng thái'] !== 'Đang tiến hành') return true;
    if (prevActive.has(t['Tiêu đề'])) { activeCount += 1; return activeCount <= 3; }
    return null;
  });
  const tasks = [];
  for (let i = 0; i < rawTasks.length; i += 1) {
    let keep = keepFlags[i];
    if (keep === null) {
      if (activeCount < 3) { activeCount += 1; keep = true; }
      else keep = false;
    }
    if (!keep) continue;
    const t = { ...rawTasks[i] };
    if (t['Trạng thái'] === 'Đang tiến hành' && t['Thời hạn'] && t['Thời hạn'] !== 'Không hạn' && t['Thời hạn'] !== '不限' && todayKey != null) {
      const dueKey = dateKey(t['Thời hạn']);
      if (dueKey != null && todayKey > dueKey) t['Trạng thái'] = 'Đã thất bại';
    }
    tasks.push(t);
  }
  G['Nhiệm vụ'] = tasks.slice(-8);

  const pending = [];
  for (const r of (Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [])) {
    const fixed = { ...r, "Điểm rơi": gfFixDropTarget(r['Điểm rơi'], part) };
    if (fixed['Trạng thái'] === 'Đã nhập sổ') {
      const q = Math.max(1, Math.round(Number(fixed['Số lượng']) || 1));
      const nm = q > 1 ? `${fixed['Tên gọi']}×${q}` : fixed['Tên gọi'];
      log.unshift({ "Tên gọi": String(nm).slice(0, 76), "Điểm rơi": fixed['Điểm rơi'], "Ngày tháng": fixed['Ngày tháng'] || todayStr });
    } else {
      pending.push(fixed);
    }
  }
  G['Chờ nhập sổ'] = pending.slice(-999);
  G['Nhật ký nhập sổ'] = log.slice(0, 50);
  G['Tóm tắt nhập thẳng'] = [];
}

function gfPickLuckReward(lib, stat, tier, source, today, rand = Math.random) {
  if (!lib || !Array.isArray(lib['Từ khóa'])) return null;
  const ownedObj = (stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Khí vận'] && stat['Nhân vật chính']['Khí vận']['Từ khóa']) || {};
  const pendingLuck = ((stat && stat['Bàn tay vàng'] && stat['Bàn tay vàng']['Chờ nhập sổ']) || [])
    .filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ' && r['Điểm rơi'] === 'Khí vận' && r['Từ khóa']);
  const ownedNames = [...new Set(Object.keys(ownedObj).concat(pendingLuck.map((r) => r['Tên gọi'])))];
  if (ownedNames.length >= 9) return null;
  if (tier === 'Thải') {
    const rb = Object.values(ownedObj).filter((x) => x && x['Phẩm cấp'] === 'Thải').length
      + pendingLuck.filter((r) => r['Phẩm cấp'] === 'Thải').length;
    if (rb >= 2) return null;
  }
  const heroType = gfHeroType(stat);
  const cand = lib['Từ khóa'].filter((e) => e['Phẩm cấp'] === tier && !isLuckBad(e) && luckFits(e, heroType) && !ownedNames.includes(e['Tên gọi']) && !luckClash(lib, ownedNames, e));
  if (!cand.length) return null;
  const e = cand[Math.floor(rand() * cand.length)];
  const entry = {
    "Phẩm cấp": e['Phẩm cấp'],
    "Hạng mục": e['Hạng mục'],
    "Hiệu quả": e['Hiệu quả'],
    "Cái giá": e['Cái giá'] || null,
    "Trạng thái": 'Đang hiệu lực',
    "Tấn giai": e['Phẩm cấp'] !== 'Thải' && e['Tấn giai'] ? {
      "Điều kiện": e['Tấn giai']['Điều kiện'],
      "Tiến độ": '',
      "Tên sau tấn giai": e['Tấn giai']['Tên sau tấn giai'] || null,
      "Hiệu quả sau tấn giai": e['Tấn giai']['Hiệu quả sau tấn giai'],
    } : null,
    "Hóa giải": null,
    "Tử kiếp": null,
  };
  return {
    "Tên gọi": e['Tên gọi'],
    "Phẩm cấp": e['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": 'Đấu La',
    "Giải thích": e['Giới thiệu'],
    "Điểm rơi": 'Khí vận',
    "Ngày tháng": today || '',
    "Trạng thái": 'Chờ nhập sổ',
    "Từ khóa": entry,
  };
}

function gfPrizeCategory(x) {
  if (!x) return 'Khác';
  if (x['Điểm rơi'] === 'Công pháp') return 'Công pháp';
  if (x['Loại hình'] || x['Hạng mục']) return x['Loại hình'] || x['Hạng mục'];
  const n = String(x['Tên gọi'] || '') + ' ' + String(x['Giải thích'] || '');
  if (/ký ức|tâm đắc|thủ trác|thể ngộ|chiến ức|cảm ngộ/iu.test(n)) return 'Ký ức tu hành';
  if (/đan|thang|hoàn|tán|dịch|lộ|tửu|mì|quả|thảo|chi|liên|sâm|hoa/iu.test(n)) return 'Đan dược linh thực';
  if (/công|quyết|kinh|pháp|thuật|kiếm ý|hô hấp|bộ|đồng/iu.test(n)) return 'Công pháp';
  if (/tinh huyết|huyết mạch|cốt|tủy|hồn hoàn|thú hồn/iu.test(n) || x['Điểm rơi'] === 'Hồn cốt' || x['Điểm rơi'] === 'Hồn hoàn') return 'Huyết mạch cốt hoàn';
  if (/đồ|phương|quyển|phổ|trận/iu.test(n)) return 'Bí quyển đồ phổ';
  if (/kiếm|đao|thương|chùy|thuẫn|giáp|châm|pháo|kính|tháp|đỉnh|chung|ấn|xích|nhận/iu.test(n)) return 'Pháp bảo khí vật';
  return x['Điểm rơi'] || 'Kỳ vật';
}

const GF_ART_BASE_WEIGHT = 0.40;
const GF_ART_TARGET_SHARE = 0.048;

function gfOwnedArtNames(stat) {
  const out = new Set();
  const arts = stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Công pháp'];
  if (arts && typeof arts === 'object' && !Array.isArray(arts)) {
    for (const k of Object.keys(arts)) if (k && k.trim()) out.add(k.trim());
  }
  const pend = (stat && stat['Bàn tay vàng'] && Array.isArray(stat['Bàn tay vàng']['Chờ nhập sổ'])) ? stat['Bàn tay vàng']['Chờ nhập sổ'] : [];
  for (const r of pend) {
    if (r && r['Trạng thái'] === 'Chờ nhập sổ' && r['Điểm rơi'] === 'Công pháp' && r['Tên gọi']) out.add(String(r['Tên gọi']).trim());
  }
  return out;
}

function gfRollPoolReward({ pool, luckLib: lib, stat, gfType, tier, source, rand = Math.random, luckChance = 0.1, seen = null, batch = null }) {
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
  const today = (stat && stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
  const band = gfStrengthBand(gfHeroEq(stat));
  const rawList = Array.isArray(pool) ? pool : (pool && (pool['Phần thưởng'] || pool['奖品'])) || [];
  const items = rawList.filter((x) => x && x['Phẩm cấp'] === tier && !(gfType !== 'Thâm Lam Cộng Điểm' && x['Điểm rơi'] === 'Bảng'));
  let cand = items.filter((x) => Array.isArray(x['Khoảng cường độ']) && x['Khoảng cường độ'].includes(band));
  if (!cand.length && items.length) {
    let bestDist = Infinity;
    for (const x of items) {
      const segs = Array.isArray(x['Khoảng cường độ']) && x['Khoảng cường độ'].length ? x['Khoảng cường độ'] : [band];
      const dist = Math.min(...segs.map((s) => Math.abs(s - band)));
      if (dist < bestDist) { bestDist = dist; cand = [x]; }
      else if (dist === bestDist) cand.push(x);
    }
  }

  const ownedArts = gfOwnedArtNames(stat);
  if (ownedArts.size && cand.length > 1) {
    const filtered = cand.filter((x) => !(x['Điểm rơi'] === 'Công pháp' && ownedArts.has(String(x['Tên gọi'] || '').trim())));
    if (filtered.length) cand = filtered;
  }

  let picked = null;
  if (cand.length === 1) {
    picked = cand[0];
  } else if (cand.length > 1) {
    if (batch && !batch.drops) batch.drops = new Map();
    const seenSet = seen && typeof seen.has === 'function' ? seen : null;
    const hasArt = cand.some((x) => x['Điểm rơi'] === 'Công pháp');
    const hasCustomWeight = hasArt || !!(seenSet && seenSet.size) || !!batch;
    if (!hasCustomWeight) {
      picked = cand[Math.floor(rand() * cand.length)];
    } else {
      const artCntInCand = hasArt ? cand.reduce((n, x) => n + (x['Điểm rơi'] === 'Công pháp' ? 1 : 0), 0) : 0;
      const nonArtCntInCand = cand.length - artCntInCand;
      const artNormWeight = (artCntInCand > 0 && nonArtCntInCand > 0)
        ? Math.min(GF_ART_BASE_WEIGHT, (GF_ART_TARGET_SHARE * nonArtCntInCand) / ((1 - GF_ART_TARGET_SHARE) * artCntInCand))
        : GF_ART_BASE_WEIGHT;
      let totalW = 0;
      const weights = cand.map((x) => {
        let w = 1;
        if (x['Điểm rơi'] === 'Công pháp') {
          w *= artNormWeight;
          if (batch && batch.drops) {
            const artCnt = batch.drops.get('Công pháp') || 0;
            if (artCnt >= 2) w *= 0.06;
            else if (artCnt >= 1) w *= 0.22;
          }
        }
        if (batch && batch.names && batch.names.has(x['Tên gọi'])) w *= 0.001;
        else if (seenSet && seenSet.has(x['Tên gọi'])) w *= 0.05;
        if (batch && batch.sources) {
          const src = x['Xuất xứ'] || 'Đấu La';
          const cnt = batch.sources.get(src) || 0;
          const lim = src === 'Đấu La' ? 2 : 1;
          if (cnt >= lim) w *= 0.15;
        }
        if (batch && batch.cats) {
          const cat = gfPrizeCategory(x);
          if ((batch.cats.get(cat) || 0) >= 2) w *= 0.25;
        }
        totalW += w;
        return w;
      });
      if (!(totalW > 0)) {
        picked = cand[Math.floor(rand() * cand.length)];
      } else {
        let roll = rand() * totalW;
        picked = cand[cand.length - 1];
        for (let i = 0; i < cand.length; i += 1) {
          roll -= weights[i];
          if (roll < 0) { picked = cand[i]; break; }
        }
      }
    }
    if (picked && picked['Điểm rơi'] === 'Công pháp' && ownedArts.has(String(picked['Tên gọi'] || '').trim())) {
      const nonArts = cand.filter((x) => x['Điểm rơi'] !== 'Công pháp');
      if (nonArts.length) picked = nonArts[Math.floor(rand() * nonArts.length)];
    }
  }

  const highTier = GF_TIER_UP.indexOf(tier) >= GF_TIER_UP.indexOf('Tím');
  if (highTier && (!picked || picked['Điểm rơi'] !== 'Khí vận') && rand() < luckChance) {
    const lr = gfPickLuckReward(lib, stat, tier, source, today, rand);
    if (lr) {
      if (batch) {
        if (batch.names) batch.names.add(lr['Tên gọi']);
        if (batch.cats) batch.cats.set('Khí vận', (batch.cats.get('Khí vận') || 0) + 1);
        if (batch.drops) batch.drops.set('Khí vận', (batch.drops.get('Khí vận') || 0) + 1);
      }
      return lr;
    }
  }
  if (!picked) {
    return {
      "Tên gọi": `Kỳ trân bậc ${tier}`,
      "Phẩm cấp": tier,
      "Nguồn gốc": source,
      "Xuất xứ": 'Đấu La',
      "Giải thích": 'Một phần cơ duyên tiếp tế phù hợp tu vi hiện tại.',
      "Điểm rơi": 'Hành trang',
      "Ngày tháng": today,
      "Trạng thái": 'Chờ nhập sổ',
    };
  }
  if (batch) {
    const src = picked['Xuất xứ'] || 'Đấu La';
    const cat = gfPrizeCategory(picked);
    const drop = picked['Điểm rơi'] || 'Hành trang';
    if (batch.names) batch.names.add(picked['Tên gọi']);
    if (batch.sources) batch.sources.set(src, (batch.sources.get(src) || 0) + 1);
    if (batch.cats) batch.cats.set(cat, (batch.cats.get(cat) || 0) + 1);
    if (batch.drops) batch.drops.set(drop, (batch.drops.get(drop) || 0) + 1);
  }
  const out = {
    "Tên gọi": picked['Tên gọi'],
    "Phẩm cấp": picked['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": picked['Xuất xứ'] || 'Đấu La',
    "Giải thích": picked['Giải thích'] || '',
    "Điểm rơi": gfFixDropTarget(picked['Điểm rơi'], picked['Xuất xứ'], part),
    "Ngày tháng": today,
    "Trạng thái": 'Chờ nhập sổ',
  };
  if (picked['Hạng mục'] || picked['Loại']) out['Hạng mục'] = picked['Hạng mục'] || picked['Loại'];
  if (picked['Giới hạn']) out['Giới hạn'] = picked['Giới hạn'];
  if (picked['Phục sinh']) out['Phục sinh'] = true;
  if (picked['Điểm rơi'] === 'Tiền tệ' && picked['Số lượng']) out['Số lượng'] = picked['Số lượng'];
  return out;
}

function gfDeleteTask(G, payload = {}) {
  if (!G || !Array.isArray(G['Nhiệm vụ'])) return { ok: false, why: 'Không tìm thấy danh sách nhiệm vụ' };
  const idx = Number.isInteger(payload.idx) ? payload.idx : -1;
  const wantTitle = typeof payload['Tiêu đề'] === 'string' ? payload['Tiêu đề'].trim() : (typeof payload['标题'] === 'string' ? payload['标题'].trim() : '');
  let hit = -1;
  if (idx >= 0 && idx < G['Nhiệm vụ'].length) {
    const t = G['Nhiệm vụ'][idx];
    if (t && (!wantTitle || t['Tiêu đề'] === wantTitle)) hit = idx;
  }
  if (hit < 0 && wantTitle) {
    hit = G['Nhiệm vụ'].findIndex((t) => t && t['Tiêu đề'] === wantTitle);
  }
  if (hit < 0) return { ok: false, why: 'Danh sách nhiệm vụ đã thay đổi, vui lòng thử lại' };
  const [removed] = G['Nhiệm vụ'].splice(hit, 1);
  return { ok: true, "Tiêu đề": (removed && removed['Tiêu đề']) || wantTitle || 'Nhiệm vụ' };
}

function gfApplyTone(G, gfType, payload, win) {
  if (!G || !payload || typeof payload !== 'object') return { ok: false, why: 'Nội dung khẩu vị chưa đầy đủ' };
  const clip = (s, max) => { const t = String(s == null ? '' : s).trim(); return max && [...t].length > max ? [...t].slice(0, max).join('') : t; };
  const info = gfInfoOf(gfType, win) || {};
  const oldTone = G['Khẩu vị'] || {};
  const name = clip(payload['Tên gọi'] || payload['名字'], 40) || oldTone['Tên gọi'] || info['Tên mặc định'] || 'Hệ thống';
  const call = clip(payload['Xưng hô'] || payload['称呼'], 40) || oldTone['Xưng hô'] || info['Xưng hô mặc định'] || 'Ký chủ';
  const preset = clip(payload['Thiết lập'] || payload['预设'], 40) || null;
  const desc = clip(payload['Mô tả'] || payload['描述'], 300);
  G['Khẩu vị'] = { "Tên gọi": name, "Xưng hô": call, "Thiết lập": preset, "Mô tả": desc };
  return { ok: true, "Khẩu vị": G['Khẩu vị'] };
}

function gfDiscardPending(G, payload = {}) {
  if (!G || !Array.isArray(G['Chờ nhập sổ'])) return { ok: false, why: 'Không tìm thấy danh sách chờ nhập sổ' };
  const idx = Number.isInteger(payload.idx) ? payload.idx : -1;
  const wantName = typeof payload['Tên gọi'] === 'string' ? payload['Tên gọi'].trim() : (typeof payload['名称'] === 'string' ? payload['名称'].trim() : '');
  let hit = -1;
  if (idx >= 0 && idx < G['Chờ nhập sổ'].length) {
    const item = G['Chờ nhập sổ'][idx];
    if (item && item['Trạng thái'] === 'Chờ nhập sổ' && (!wantName || item['Tên gọi'] === wantName)) hit = idx;
  }
  if (hit < 0 && wantName) {
    for (let i = G['Chờ nhập sổ'].length - 1; i >= 0; i -= 1) {
      const item = G['Chờ nhập sổ'][i];
      if (item && item['Trạng thái'] === 'Chờ nhập sổ' && item['Tên gọi'] === wantName) { hit = i; break; }
    }
  }
  if (hit < 0) return { ok: false, why: 'Mục chờ nhập sổ này đã không còn trong danh sách' };
  const [removed] = G['Chờ nhập sổ'].splice(hit, 1);
  return { ok: true, "Tên gọi": removed['Tên gọi'], "Điểm rơi": removed['Điểm rơi'] || 'Khác' };
}

function gfRecentProse(env, maxMsgs = 4, maxChars = 1800) {
  const list = env && typeof env.chat === 'function' ? (env.chat() || []) : [];
  if (!Array.isArray(list) || !list.length) return '(Chưa có chính văn)';
  const tail = list.filter((m) => m && !m.is_hidden && !m.is_system).slice(-maxMsgs);
  const cleaned = tail.map((m) => {
    const raw = String(m.mes != null ? m.mes : (m.message != null ? m.message : ''));
    return raw
      .replace(/<(UpdateVariable|update|thinking|think|core_review|thẩm_tra_cốt_lõi|核心审查|status|StatusPlaceHolderImpl)[^>]*>[\s\S]*?<\/\1>/giu, '')
      .replace(/```[\s\S]*?```/gu, '')
      .replace(/<[^>]+>/gu, '')
      .replace(/\n{2,}/gu, '\n')
      .trim();
  }).filter(Boolean).join('\n…\n');
  if (!cleaned) return '(Chưa có chính văn)';
  return cleaned.length > maxChars ? cleaned.slice(-maxChars) : cleaned;
}

function gfPromptContext(stat, env) {
  const h = (stat && stat['Nhân vật chính']) || {};
  const t = (stat && stat['Thời không']) || {};
  const G = (stat && stat['Bàn tay vàng']) || {};
  const pw = h['Chiến lực'] && typeof h['Chiến lực'] === 'object' ? (h['Chiến lực']['Văn bản thực chiến'] || fmtPower(h['Chiến lực']['Thực chiến'] || h['Chiến lực']['Thường thái'])) : null;
  const souls = h['Võ Hồn'] && typeof h['Võ Hồn'] === 'object' ? Object.keys(h['Võ Hồn']).join(', ') : '';
  const present = stat && stat['Nhân vật'] && typeof stat['Nhân vật'] === 'object'
    ? Object.entries(stat['Nhân vật']).filter(([, p]) => p && p['Có mặt']).map(([k]) => k)
    : [];
  const heroBits = [
    h['Họ tên'] ? `Họ tên: ${h['Họ tên']}` : '',
    t['Phần hiện tại'] ? `Phần: ${t['Phần hiện tại']}` : '',
    t['Ngày giới ngoại'] ? `Ngày giới ngoại: ${t['Ngày giới ngoại']}` : '',
    t['Địa điểm'] ? `Địa điểm: ${t['Địa điểm']}` : '',
    h['Xuất thân'] ? `Xuất thân: ${h['Xuất thân']}` : '',
    pw ? `Chiến lực thực chiến: ${pw}` : '',
    h['Cấp bậc Hồn lực'] != null ? `Hồn lực: cấp ${h['Cấp bậc Hồn lực']}` : '',
    souls ? `Võ Hồn: ${souls}` : '',
    h['Thương thế'] && String(h['Thương thế']) !== 'Không' ? `Thương thế: ${h['Thương thế']}` : '',
    present.length ? `Có mặt: ${present.join(', ')}` : '',
  ].filter(Boolean);

  const g0 = stat && stat['Chỉ dẫn nguyên tác'];
  const guideBits = [];
  if (t['Màn hiện tại']) guideBits.push(`Màn hiện tại: ${t['Màn hiện tại']}`);
  if (g0 && typeof g0 === 'object') {
    if (g0['Sự kiện hiện tại']) guideBits.push(`Sự kiện hiện tại: ${g0['Sự kiện hiện tại']}`);
  } else if (typeof g0 === 'string' && g0.trim()) {
    guideBits.push(g0.trim());
  }

  const nc = stat && stat['Cốt lõi tự sự'];
  const coreText = nc && typeof nc === 'object' && nc['Cốt lõi']
    ? `${nc['Cốt lõi']}${nc['Giai đoạn'] ? ` (Giai đoạn: ${nc['Giai đoạn']})` : ''}`
    : 'Không có';

  const luckMap = (h['Khí vận'] && h['Khí vận']['Từ khóa'] && typeof h['Khí vận']['Từ khóa'] === 'object') ? h['Khí vận']['Từ khóa'] : {};
  const luckList = Object.entries(luckMap).map(([nm, e]) => {
    if (!e || typeof e !== 'object') return nm;
    const dj = e['Tử kiếp'] && e['Tử kiếp']['Triệu chứng'] && e['Tử kiếp']['Triệu chứng'] !== 'Chưa hiện'
      ? ` [Tử kiếp: ${e['Tử kiếp']['Triệu chứng']}${e['Tử kiếp']['Thời hạn'] ? ', hạn ' + e['Tử kiếp']['Thời hạn'] : ''}]`
      : '';
    return `${nm} (${e['Phẩm cấp'] || ''} · ${e['Trạng thái'] || 'Đang hiệu lực'}): ${e['Hiệu quả'] || ''}${dj}`;
  });

  const tone = (G['Khẩu vị'] && typeof G['Khẩu vị'] === 'object') ? G['Khẩu vị'] : {};
  const toneText = `Tên gọi: ${tone['Tên gọi'] || 'Hệ thống'}; Xưng hô: ${tone['Xưng hô'] || 'Ký chủ'}${tone['Thiết lập'] ? `; Thiết lập: ${tone['Thiết lập']}` : ''}${tone['Mô tả'] ? `; Phong cách: ${tone['Mô tả']}` : ''}`;

  return {
    "Tóm tắt nhân vật chính": heroBits.join('; ') || '(Không)',
    "Chính văn gần đây": gfRecentProse(env),
    "Chỉ dẫn nguyên tác": guideBits.join('; ') || '(Không có mốc nguyên tác cụ thể)',
    "Cốt lõi tự sự": coreText,
    "Khí vận": luckList.length ? luckList.join('; ') : 'Không có',
    "Khẩu vị": toneText,
  };
}

function gfParseJsonObject(raw) {
  let s = String(raw == null ? '' : raw).replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/giu, '').trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/iu.exec(s);
  if (fenced) s = fenced[1].trim();
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try {
    const obj = JSON.parse(s.slice(a, b + 1));
    return gfIsPlainObj(obj) ? obj : null;
  } catch (_) { return null; }
}

function gfRollTable(table, rand = Math.random) {
  const total = table.reduce((s, [, w]) => s + Math.max(0, w), 0);
  if (!(total > 0)) return table[table.length - 1][0];
  let r = rand() * total;
  for (const [k, w] of table) {
    r -= Math.max(0, w);
    if (r < 0) return k;
  }
  return table[table.length - 1][0];
}

function gfFillTemplate(tpl, map) {
  return String(tpl || '').replace(/\{\{([^{}]+)\}\}/gu, (m, k) => (Object.prototype.hasOwnProperty.call(map, k) ? String(map[k] == null ? '' : map[k]) : m));
}


/* Bàn tay vàng · Nhóm Chat Xuyên Thời Đại (cấu trúc biến, mời bạn nhóm, bộ nhớ chat, bơm gợi ý chính văn) */
const GF_DEF = (() => {
  const INJECT_ID = 'dl-gf-chat';
  const ERAS = ['Đấu 1', 'Đấu 2', 'Thần Giới', 'Đấu 3'];
  const ERA_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };
  const SPOILER_STATES = ['Chờ ứng nghiệm', 'Đã ứng nghiệm', 'Trật lất'];
  const SPOILER_ALIAS = {
    '待应验': 'Chờ ứng nghiệm',
    '已应验': 'Đã ứng nghiệm',
    '落空': 'Trật lất',
    'Sai lệch': 'Trật lất',
    'Không thành': 'Trật lất',
    'Lỡ lời': 'Trật lất',
  };
  const TIER_ALIAS = { '白': 'Trắng', '黄': 'Vàng', '紫': 'Tím', '红': 'Đỏ', '金': 'Kim', '彩': 'Thải' };
  const clip = (s, max) => {
    const t = String(s == null ? '' : s).trim();
    return max && [...t].length > max ? [...t].slice(0, max).join('') : t;
  };
  const friendsPool = () => (typeof GF_FRIENDS !== 'undefined' && GF_FRIENDS && (GF_FRIENDS['Bạn nhóm'] || GF_FRIENDS['群友'])
    ? (GF_FRIENDS['Bạn nhóm'] || GF_FRIENDS['群友'])
    : []);
  const friendMeta = (name) => friendsPool().find((f) => f && (f['Họ tên'] === name || f['姓名'] === name)) || null;

  // ── Kho nhớ tạm trong RAM (dùng khi chưa bật Tiểu Điện Thoại Đấu La hoặc chạy kiểm thử) ──
  const memByChat = new Map();
  let lastInjectSig = '';
  let injected = false;
  let pendingInvites = [];

  function currentChatId(W) {
    try {
      const c = W && W.SillyTavern && W.SillyTavern.getContext && W.SillyTavern.getContext();
      return String((c && (c.getCurrentChatId ? c.getCurrentChatId() : c.chatId)) || 'default');
    } catch (_) { return 'default'; }
  }
  function blankChat() { return { msgs: [], packets: [], unread: 0, seeded: false }; }
  function getChat(W) {
    try {
      const api = W && W.__DL_PHONE__ && W.__DL_PHONE__.gfChat;
      if (api && typeof api.get === 'function') {
        const g = api.get();
        if (g && typeof g === 'object') return g;
      }
    } catch (_) { /* lùi về bộ nhớ tạm */ }
    const cid = currentChatId(W);
    if (!memByChat.has(cid)) memByChat.set(cid, blankChat());
    return memByChat.get(cid);
  }
  function mutateChat(W, fn) {
    try {
      const api = W && W.__DL_PHONE__ && W.__DL_PHONE__.gfChat;
      if (api && typeof api.sync === 'function') {
        api.sync(fn);
        return;
      }
    } catch (_) { /* lùi về bộ nhớ tạm */ }
    const g = getChat(W);
    fn(g);
  }
  function nowHm() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function seedIfNeeded(stat, W) {
    const G = stat && stat['Bàn tay vàng'];
    const C = G && G['Nhóm chat'];
    if (!C || !Array.isArray(C['Bạn nhóm']) || !C['Bạn nhóm'].length) return;
    const cur = getChat(W);
    if (cur.seeded || (cur.msgs && cur.msgs.length)) return;
    const bot = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Bot Quản Nhóm';
    const today = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
    const hm = nowHm();
    mutateChat(W, (gc) => {
      if (gc.seeded || gc.msgs.length) return;
      gc.seeded = true;
      let seq = 1;
      const nid = () => `gc_${Date.now().toString(36)}_${seq++}`;
      const names = C['Bạn nhóm'].map((f) => f['Họ tên']).join(', ');
      gc.msgs.push({
        id: nid(),
        kind: 'bot',
        who: bot,
        text: `Chào mừng «${C['Biệt danh'] || 'Thành viên bí ẩn'}» gia nhập «${C['Tên nhóm']}». Bạn nhóm đang trực tuyến: ${names}.`,
        tm: hm,
        date: today,
      });
      for (const f of C['Bạn nhóm']) {
        const meta = friendMeta(f['Họ tên']);
        const line = meta && (meta['Lời mở đầu'] || meta['开场白']);
        if (line) {
          gc.msgs.push({ id: nid(), kind: 'msg', who: f['Họ tên'], era: f['Phần'], text: line, tm: hm, date: today });
        }
      }
    });
  }

  // ── Bơm 6 tin nhắn gần nhất & lì xì chưa nhận cho mô hình chính văn ──
  function buildInjectText(stat, W) {
    const G = stat && stat['Bàn tay vàng'];
    if (!G || normGfId(G['Loại hình']) !== 'Nhóm Chat Xuyên Thời Đại' || !G['Nhóm chat']) return '';
    const C = G['Nhóm chat'];
    const gc = getChat(W);
    const msgs = (Array.isArray(gc.msgs) ? gc.msgs : [])
      .filter((m) => m && (m.kind === 'me' || m.kind === 'msg' || m.kind === 'shift'))
      .slice(-6);
    const unclaimed = (Array.isArray(gc.packets) ? gc.packets : []).filter((p) => p && !p['Đã nhận'] && !p.已领);
    if (!msgs.length && !unclaimed.length) return '';
    const lines = [
      `[Nhóm Chat Xuyên Thời Đại · Diễn biến gần đây] Tên nhóm «${C['Tên nhóm']}», Biệt danh nhân vật chính «${C['Biệt danh'] || 'Chưa đặt'}» (Uy vọng ${C['Uy vọng']} · ${C['Mức uy vọng']}). Bạn nhóm đều ở dị thời không riêng, không can thiệp trực tiếp tuyến chính; nhân vật chính biết nhưng người đời không hay biết, chính văn có thể tiếp nối tự nhiên hoặc dùng <group_msg> trích vài dòng.`,
    ];
    if (msgs.length) {
      lines.push('Tin nhắn gần đây:');
      for (const m of msgs) {
        const tag = m.kind === 'me'
          ? `${C['Biệt danh'] || 'Nhân vật chính'} (Nhân vật chính)`
          : m.kind === 'shift'
            ? `Lệch đường thế giới · ${m.who}`
            : `${m.who}${m.era ? ' · ' + m.era : ''}`;
        const sp = m.sentPacket;
        const body = sp
          ? `[Gửi lì xì · ${sp['Mục tiêu'] === 'Ngẫu nhiên' ? 'Ngẫu nhiên' : 'Riêng ' + sp['Mục tiêu']}] ${sp['Tên gọi']}${sp['Số lượng'] > 1 ? '×' + sp['Số lượng'] : ''}${sp['Trọng bản nguyên'] ? ' (Trọng bản nguyên)' : ''} | ${m.text || ''}`
          : String(m.text || '');
        lines.push(`- ${tag}: ${body.slice(0, 220)}`);
      }
    }
    if (unclaimed.length) {
      lines.push('Lì xì chưa nhận (người chơi phải bấm nhận mới vào Chờ nhập sổ):');
      for (const p of unclaimed.slice(0, 4)) {
        const pName = p['Tên gọi'] || p['名称'] || 'Lì xì';
        const pTier = p['Phẩm cấp'] || p['品阶'] || 'Trắng';
        const pFrom = p['Bạn nhóm'] || p['群友'] || 'Bạn nhóm';
        const pDesc = p['Giải thích'] || p['说明'] || '';
        lines.push(`- ${pFrom}: ${pName} (Bậc ${pTier} | ${pDesc})`);
      }
    }
    return lines.join('\n');
  }

  function syncInject(stat, W) {
    const text = buildInjectText(stat, W);
    if (text === lastInjectSig) return;
    try {
      if (injected && typeof uninjectPrompts === 'function') uninjectPrompts([INJECT_ID]);
    } catch (_) { /* chưa bơm */ }
    injected = false;
    lastInjectSig = text;
    if (!text) return;
    try {
      if (typeof injectPrompts === 'function') {
        injectPrompts([{ id: INJECT_ID, position: 'in_chat', depth: 2, role: 'system', content: text, should_scan: false }]);
        injected = true;
      }
    } catch (e) { console.warn('[Đấu La Bàn Tay Vàng · Nhóm Chat] Bơm gợi ý thất bại', e); }
  }

  function clearInject() {
    try {
      if (injected && typeof uninjectPrompts === 'function') uninjectPrompts([INJECT_ID]);
    } catch (_) { /* đã gỡ */ }
    injected = false;
    lastInjectSig = '';
  }

  // ── Cấu trúc biến ──
  function schema(z, K, tones) {
    const friendShape = {
      "Họ tên": K.str('', 32),
      "Phần": K.pick(ERAS, 'Đấu 1', ERA_ALIAS),
      "Thời điểm": K.str('', 60),
      "Hoàn cảnh": K.str('', 240),
      "Đường thế giới": K.str('', 240),
      "Vào nhóm": K.str('', 60),
    };
    const spoilerShape = {
      "Bạn nhóm": K.str('', 32),
      "Nội dung": K.str('', 120),
      "Trạng thái": K.pick(SPOILER_STATES, 'Chờ ứng nghiệm', SPOILER_ALIAS),
    };
    const chatShape = K.pre((v) => (gfIsPlainObj(v) ? v : {}), z.object({
      "Tên nhóm": K.str('Vạn Tải Đấu La Thính Đạo Quần', 40),
      "Biệt danh": K.str('', 32),
      "Thiết lập": K.str('', 160),
      "Uy vọng": K.int(20, 0, 100),
      "Mức uy vọng": K.derived(),
      "Bạn nhóm": K.list(friendShape, 8),
      "Tiết lộ": K.list(spoilerShape, 12),
      "Đã truyền công pháp": K.strList(120, 48),
    })).transform((c) => ({ ...c, "Mức uy vọng": gfPrestigeTier(c['Uy vọng']) }));
    return gfBlockSchema(z, 'Nhóm Chat Xuyên Thời Đại', { "Nhóm chat": chatShape }, null, tones);
  }

  // ── Chốt chặn mỗi lượt + tự động mời bạn nhóm mới ──
  function pickInvite(existing, preferPart, rand = Math.random) {
    const have = new Set(existing.map((f) => f && f['Họ tên']));
    const pool = friendsPool().filter((f) => f && (f['Họ tên'] || f['姓名']) && !have.has(f['Họ tên'] || f['姓名']));
    if (!pool.length) return null;
    const same = preferPart ? pool.filter((f) => (f['Phần'] || f['部']) === preferPart) : [];
    const cand = same.length ? same : pool;
    return cand[Math.floor(rand() * cand.length)];
  }

  function onUpdated(after, before, opts = {}) {
    const G = after && after['Bàn tay vàng'];
    if (!G || normGfId(G['Loại hình']) !== 'Nhóm Chat Xuyên Thời Đại' || !gfIsPlainObj(G['Nhóm chat'])) return;
    const C = G['Nhóm chat'];
    const prevG = before && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === 'Nhóm Chat Xuyên Thời Đại' ? before['Bàn tay vàng'] : null;
    const prevC = prevG && gfIsPlainObj(prevG['Nhóm chat']) ? prevG['Nhóm chat'] : null;
    const todayStr = (after['Thời không'] && after['Thời không']['Ngày giới ngoại']) || '';
    const part = (after['Thời không'] && after['Thời không']['Phần hiện tại']) || null;

    if (prevC) {
      C['Tên nhóm'] = prevC['Tên nhóm'];
      C['Biệt danh'] = prevC['Biệt danh'];
      C['Thiết lập'] = prevC['Thiết lập'];
      C['Uy vọng'] = prevC['Uy vọng'];
      C['Bạn nhóm'] = JSON.parse(JSON.stringify(Array.isArray(prevC['Bạn nhóm']) ? prevC['Bạn nhóm'] : []));
      C['Tiết lộ'] = JSON.parse(JSON.stringify(Array.isArray(prevC['Tiết lộ']) ? prevC['Tiết lộ'] : []));
    }

    // Tự động mời 1 bạn nhóm mới khi chuyển sang phần mới hoặc hoàn thành nhiệm vụ Chính tuyến (tối đa 8)
    let invites = 0;
    if (before && before['Thời không'] && before['Thời không']['Phần hiện tại'] && part && before['Thời không']['Phần hiện tại'] !== part) {
      invites += 1;
    }
    if (prevG) {
      const prevDoneMain = new Set((Array.isArray(prevG['Nhiệm vụ']) ? prevG['Nhiệm vụ'] : [])
        .filter((t) => t && (t['Hạng mục'] === 'Chính tuyến' || t['类别'] === '主线') && (t['Trạng thái'] === 'Đã hoàn thành' || t['状态'] === '已完成'))
        .map((t) => t['Tiêu đề'] || t['标题']));
      for (const t of (Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [])) {
        if (t && (t['Hạng mục'] === 'Chính tuyến' || t['类别'] === '主线') && (t['Trạng thái'] === 'Đã hoàn thành' || t['状态'] === '已完成') && !prevDoneMain.has(t['Tiêu đề'] || t['标题'])) {
          invites += 1;
        }
      }
    }
    const rand = typeof opts.rand === 'function' ? opts.rand : Math.random;
    for (let i = 0; i < invites && C['Bạn nhóm'].length < 8; i += 1) {
      const f = pickInvite(C['Bạn nhóm'], part, rand);
      if (!f) break;
      const entry = {
        "Họ tên": f['Họ tên'] || f['姓名'],
        "Phần": f['Phần'] || f['部'] || 'Đấu 1',
        "Thời điểm": f['Thời điểm'] || f['时间点'] || '',
        "Hoàn cảnh": clip(f['Hoàn cảnh'] || f['处境'], 240),
        "Đường thế giới": 'Đi theo nguyên tác.',
        "Vào nhóm": todayStr,
      };
      C['Bạn nhóm'].push(entry);
      pendingInvites.push({ friend: entry, openLine: f['Lời mở đầu'] || f['开场白'] || '' });
    }
    C['Mức uy vọng'] = gfPrestigeTier(C['Uy vọng']);
  }

  // ── Tương tác: Phát ngôn / Khuấy động / Nhận lì xì ──

  // ── Liệt kê & trừ tài nguyên khi nhân vật chính tự phát lì xì ──
  function collectSendableItems(stat) {
    const out = { "Tài vật khí cụ": [], "Bản nguyên bản thân": [], "Công pháp cảm ngộ": [] };
    if (!gfIsPlainObj(stat)) return out;
    const H = gfIsPlainObj(stat['Nhân vật chính']) ? stat['Nhân vật chính'] : {};
    const C = stat['Bàn tay vàng'] && gfIsPlainObj(stat['Bàn tay vàng']['Nhóm chat']) ? stat['Bàn tay vàng']['Nhóm chat'] : {};
    const sentSet = new Set(Array.isArray(C['Đã truyền công pháp']) ? C['Đã truyền công pháp'] : []);

    // 1. Tài vật khí cụ: Hành trang, Ví tiền, Hồn đạo khí, Đạn pháo định trang, Hồn cốt, Thần khí
    if (gfIsPlainObj(stat['Hành trang'])) {
      for (const [k, v] of Object.entries(stat['Hành trang'])) {
        if (!k || !gfIsPlainObj(v)) continue;
        const maxN = Math.trunc(Number(v['Số lượng'] == null ? 1 : v['Số lượng']));
        if (!(maxN > 0)) continue;
        const desc = [v['Phẩm cấp'], v['Niên hạn'] ? `${v['Niên hạn']} năm` : '', v['Giải thích']].filter(Boolean).join(' | ') || `Vật phẩm ${v['Hạng mục'] || 'Hành trang'}`;
        out['Tài vật khí cụ'].push({ key: `bag:${k}`, tab: 'Tài vật khí cụ', "Loại con": v['Hạng mục'] || 'Hành trang', "Tên gọi": k, "Tên gốc": k, "Số lượng tối đa": maxN, "Đơn vị": 'món', "Giải thích": clip(desc, 140) });
      }
    }
    if (gfIsPlainObj(stat['Ví tiền'])) {
      for (const [k, v] of Object.entries(stat['Ví tiền'])) {
        const amt = Math.trunc(Number(v));
        if (!k || !(amt > 0)) continue;
        out['Tài vật khí cụ'].push({ key: `coin:${k}`, tab: 'Tài vật khí cụ', "Loại con": 'Tiền tệ', "Tên gọi": k, "Tên gốc": k, "Số lượng tối đa": amt, "Đơn vị": k, "Giải thích": 'Tiền tệ mang theo bên người nhân vật chính' });
      }
    }
    if (gfIsPlainObj(H['Trang bị'])) {
      if (gfIsPlainObj(H['Trang bị']['Hồn đạo khí'])) {
        for (const [k, v] of Object.entries(H['Trang bị']['Hồn đạo khí'])) {
          if (!k || !gfIsPlainObj(v)) continue;
          out['Tài vật khí cụ'].push({ key: `gear:${k}`, tab: 'Tài vật khí cụ', "Loại con": 'Hồn đạo khí', "Tên gọi": k, "Tên gốc": k, "Số lượng tối đa": 1, "Đơn vị": 'món', "Giải thích": clip(`Hồn đạo khí cấp ${v['Cấp độ'] || 1} ${v['Nhóm lớn'] || ''} | ${v['Công dụng'] || 'Khí vật thực chiến'}`, 140) });
        }
      }
      if (gfIsPlainObj(H['Trang bị']['Đạn pháo định trang'])) {
        for (const [k, v] of Object.entries(H['Trang bị']['Đạn pháo định trang'])) {
          if (!k || !gfIsPlainObj(v)) continue;
          const maxN = Math.trunc(Number(v['Số lượng'] == null ? 1 : v['Số lượng']));
          if (!(maxN > 0)) continue;
          out['Tài vật khí cụ'].push({ key: `shell:${k}`, tab: 'Tài vật khí cụ', "Loại con": 'Đạn pháo định trang', "Tên gọi": k, "Tên gốc": k, "Số lượng tối đa": maxN, "Đơn vị": 'viên', "Giải thích": `Đạn pháo hồn đạo định trang cấp ${v['Cấp độ'] || 1}` });
        }
      }
    }
    if (gfIsPlainObj(H['Hồn cốt'])) {
      for (const [slot, v] of Object.entries(H['Hồn cốt'])) {
        if (!slot || !gfIsPlainObj(v) || !v['Tên gọi']) continue;
        out['Tài vật khí cụ'].push({ key: `bone:${slot}`, tab: 'Tài vật khí cụ', "Loại con": 'Hồn cốt', "Tên gọi": v['Tên gọi'], "Tên gốc": slot, "Số lượng tối đa": 1, "Đơn vị": 'khối', "Giải thích": clip(`Tự bóc Hồn cốt ${slot}${v['Niên hạn'] ? ' · ' + v['Niên hạn'] + ' năm' : ''}`, 140) });
      }
    }
    if (H['Thần đồ'] && gfIsPlainObj(H['Thần đồ']['Thần khí'])) {
      for (const [k, v] of Object.entries(H['Thần đồ']['Thần khí'])) {
        if (!k || !gfIsPlainObj(v)) continue;
        out['Tài vật khí cụ'].push({ key: `art:${k}`, tab: 'Tài vật khí cụ', "Loại con": 'Thần khí', "Tên gọi": k, "Tên gốc": k, "Số lượng tối đa": 1, "Đơn vị": 'kiện', "Giải thích": clip(v['Giải thích'] || 'Thần khí đang nắm giữ của nhân vật chính', 140) });
      }
    }

    // 2. Bản nguyên bản thân
    if (gfIsPlainObj(H['Huyết mạch'])) {
      for (const [k, v] of Object.entries(H['Huyết mạch'])) {
        if (!k || !gfIsPlainObj(v)) continue;
        out['Bản nguyên bản thân'].push({
          key: `origin:blood:${k}`, tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên huyết mạch', "Tên gọi": `Tinh huyết bản nguyên ${k}`, "Tên gốc": k, "Số lượng tối đa": 1, "Đơn vị": 'giọt',
          "Giải thích": clip(`${v['Nguồn vị'] || 'Chân Mạch'} · Nồng độ ${v['Nồng độ'] ?? 50}% | ${v['Thiên phú'] || 'Ẩn chứa bản nguyên huyết mạch'}`, 140), "Có trọng bản nguyên": true,
        });
      }
    }
    if (gfIsPlainObj(H['Võ Hồn'])) {
      for (const [k, v] of Object.entries(H['Võ Hồn'])) {
        if (!k || !gfIsPlainObj(v)) continue;
        out['Bản nguyên bản thân'].push({
          key: `origin:soul:${k}`, tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Võ Hồn', "Tên gọi": `Lạc ấn bản nguyên ${k}`, "Tên gốc": k, "Số lượng tối đa": 1, "Đơn vị": 'đạo',
          "Giải thích": clip(`Lạc ấn pháp tắc và khí tức bản nguyên ${v['Phẩm chất'] || 'Phổ thông'} · ${v['Hình thái'] || 'Võ Hồn'}`, 140), "Có trọng bản nguyên": true,
        });
      }
    }
    if (H['Họ tên'] || Object.keys(H).length) {
      if (H['Thần giai'] || (H['Thần đồ'] && H['Thần đồ']['Thần vị'])) {
        const godNm = (H['Thần đồ'] && H['Thần đồ']['Thần vị'] && H['Thần đồ']['Thần vị']['Thần danh']) || H['Thần giai'] || 'Thần chỉ';
        out['Bản nguyên bản thân'].push({
          key: 'origin:power:divine', tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Thần lực', "Tên gọi": `Một tia bản nguyên Thần lực ${godNm}`, "Tên gốc": godNm, "Số lượng tối đa": 1, "Đơn vị": 'tia',
          "Giải thích": 'Ngưng tụ Thần lực tinh thuần cùng chân ý thần tắc giúp bạn nhóm hộ thân phạt tủy', "Có trọng bản nguyên": true,
        });
      } else {
        out['Bản nguyên bản thân'].push({
          key: 'origin:power:soul', tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Hồn lực', "Tên gọi": 'Bản nguyên Hồn lực tinh thuần', "Tên gốc": 'Hồn lực', "Số lượng tối đa": 1, "Đơn vị": 'luồng',
          "Giải thích": `Ngưng tụ bản nguyên Hồn lực tinh thuần cấp ${H['Cấp bậc Hồn lực'] || 10} tặng bạn nhóm ôn dưỡng kinh mạch`, "Có trọng bản nguyên": true,
        });
      }
      out['Bản nguyên bản thân'].push({
        key: 'origin:spirit', tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Tinh thần', "Tên gọi": 'Linh quang bản nguyên Thức hải', "Tên gốc": 'Tinh thần lực', "Số lượng tối đa": 1, "Đơn vị": 'tia',
        "Giải thích": `Tách một tia linh quang bản nguyên Thức hải (Tinh thần lực ${(H['Tinh thần lực'] && H['Tinh thần lực']['Điểm số']) || 100}) giúp bạn nhóm củng cố thần hồn`, "Có trọng bản nguyên": true,
      });
      if (H['Xuất thân'] === 'Hồn thú' && Number(H['Niên hạn tu vi']) >= 1000) {
        out['Bản nguyên bản thân'].push({
          key: 'origin:beast', tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Hồn thú', "Tên gọi": `Tinh túy sinh mệnh ${H['Chủng tộc'] || 'Hồn thú'}`, "Tên gốc": H['Chủng tộc'] || 'Hồn thú', "Số lượng tối đa": 1, "Đơn vị": 'đoàn',
          "Giải thích": `Ngưng tụ tinh túy bản nguyên sinh mệnh Hồn thú ${H['Niên hạn tu vi']} năm`, "Có trọng bản nguyên": true,
        });
      }
    }
    if (stat['Cốt lõi tự sự'] && stat['Cốt lõi tự sự']['Cốt lõi'] === 'Chư Thiên Liệp Trường' && Number(stat['Cốt lõi tự sự']['Bản nguyên']) >= 1) {
      const wMax = Math.trunc(Number(stat['Cốt lõi tự sự']['Bản nguyên']));
      out['Bản nguyên bản thân'].push({
        key: 'origin:world', tab: 'Bản nguyên bản thân', "Loại con": 'Bản nguyên Thế giới', "Tên gọi": 'Chư Thiên Liệp Trường · Bản nguyên Thế giới', "Tên gốc": 'Bản nguyên Thế giới', "Số lượng tối đa": wMax, "Đơn vị": 'điểm',
        "Giải thích": 'Bản nguyên thế giới ngưng tụ từ Chư Thiên Liệp Trường, có thể tẩy luyện căn cốt, vá bù khiếm khuyết', "Có trọng bản nguyên": false,
      });
    }

    // 3. Công pháp cảm ngộ (sao chép không mất bản gốc, mỗi môn truyền tối đa 1 lần trong nhóm)
    const addKnow = (dict, prefix, sub, wrapName, fallback) => {
      if (!gfIsPlainObj(dict)) return;
      for (const [k, v] of Object.entries(dict)) {
        if (!k || !gfIsPlainObj(v)) continue;
        const d = [v['Hạng mục'], v['Độ thuần thục'], v['Số tầng'], v['Cảnh giới'], v['Hiệu quả']].filter(Boolean).join(' | ') || fallback;
        out['Công pháp cảm ngộ'].push({
          key: `know:${prefix}:${k}`, tab: 'Công pháp cảm ngộ', "Loại con": sub, "Tên gọi": wrapName(k), "Tên gốc": k, "Số lượng tối đa": 1, "Đơn vị": 'phần',
          "Giải thích": clip(d, 140), "Đã truyền": sentSet.has(k),
        });
      }
    };
    addKnow(H['Công pháp'], 'art', 'Thủ trát công pháp', (k) => `Bản sao chép «${k}»`, 'Tâm quyết công pháp do nhân vật chính tự ghi chép');
    addKnow(H['Tự sáng tạo Hồn kỹ'], 'self', 'Cảm ngộ chiêu thức', (k) => `Ngọc giản «${k}»`, 'Chân giải vận lực Hồn kỹ tự sáng tạo');
    addKnow(H['Lĩnh vực'], 'domain', 'Cảm ngộ Lĩnh vực', (k) => `Thác ấn Lĩnh vực «${k}»`, 'Cảm ngộ pháp tắc Lĩnh vực bản thân');
    addKnow(H['Năng lực thiên phú'], 'talent', 'Tâm đắc Thiên phú', (k) => `Tâm đắc «${k}»`, 'Pháp môn vận dụng năng lực thiên phú bản thân');
    return out;
  }

  function applySentPacketCost(stat, C, item, qty, heavy) {
    const H = gfIsPlainObj(stat['Nhân vật chính']) ? stat['Nhân vật chính'] : (stat['Nhân vật chính'] = {});
    const k = item['Tên gốc'];
    if (item.key.startsWith('bag:')) {
      if (stat['Hành trang'] && gfIsPlainObj(stat['Hành trang'][k])) {
        const rem = Math.trunc(Number(stat['Hành trang'][k]['Số lượng'] == null ? 1 : stat['Hành trang'][k]['Số lượng'])) - qty;
        if (rem <= 0) delete stat['Hành trang'][k];
        else stat['Hành trang'][k]['Số lượng'] = rem;
      }
      return `Đã trừ «${k}» ×${qty} trong Hành trang`;
    }
    if (item.key.startsWith('coin:')) {
      if (stat['Ví tiền'] && k in stat['Ví tiền']) {
        const rem = Math.trunc(Number(stat['Ví tiền'][k]) || 0) - qty;
        if (rem <= 0) delete stat['Ví tiền'][k];
        else stat['Ví tiền'][k] = rem;
      }
      return `Đã trừ ${qty} ${k} trong Ví tiền`;
    }
    if (item.key.startsWith('gear:')) {
      if (H['Trang bị'] && H['Trang bị']['Hồn đạo khí']) delete H['Trang bị']['Hồn đạo khí'][k];
      return `Đã tặng Hồn đạo khí «${k}»`;
    }
    if (item.key.startsWith('shell:')) {
      if (H['Trang bị'] && H['Trang bị']['Đạn pháo định trang'] && H['Trang bị']['Đạn pháo định trang'][k]) {
        const rem = Math.trunc(Number(H['Trang bị']['Đạn pháo định trang'][k]['Số lượng']) || 1) - qty;
        if (rem <= 0) delete H['Trang bị']['Đạn pháo định trang'][k];
        else H['Trang bị']['Đạn pháo định trang'][k]['Số lượng'] = rem;
      }
      return `Đã tặng «${k}» ×${qty}`;
    }
    if (item.key.startsWith('bone:')) {
      if (H['Hồn cốt']) delete H['Hồn cốt'][k];
      return `Đã tự bóc Hồn cốt ${k} «${item['Tên gọi']}» gửi tặng`;
    }
    if (item.key.startsWith('art:')) {
      if (H['Thần đồ'] && H['Thần đồ']['Thần khí']) delete H['Thần đồ']['Thần khí'][k];
      return `Đã tặng Thần khí «${k}»`;
    }
    if (item.key === 'origin:world') {
      if (stat['Cốt lõi tự sự']) stat['Cốt lõi tự sự']['Bản nguyên'] = Math.max(0, Math.trunc(Number(stat['Cốt lõi tự sự']['Bản nguyên']) || 0) - qty);
      return `Đã tiêu hao ${qty} điểm Bản nguyên Thế giới`;
    }
    if (item.key.startsWith('origin:')) {
      if (!gfIsPlainObj(H['Tài nguyên'])) H['Tài nguyên'] = { "Khí huyết": 100, "Hồn lực": 100, "Tinh thần": 100 };
      const ratio = heavy ? 0.5 : 0.7;
      H['Tài nguyên']['Khí huyết'] = Math.max(10, Math.round((Number(H['Tài nguyên']['Khí huyết']) || 100) * ratio));
      H['Tài nguyên']['Hồn lực'] = Math.max(10, Math.round((Number(H['Tài nguyên']['Hồn lực']) || 100) * ratio));
      H['Tài nguyên']['Tinh thần'] = Math.max(10, Math.round((Number(H['Tài nguyên']['Tinh thần']) || 100) * ratio));
      if (!gfIsPlainObj(H['Trạng thái hiệu lực'])) H['Trạng thái hiệu lực'] = {};
      H['Trạng thái hiệu lực']['Bản nguyên khuy không'] = {
        "Loại hình": 'Hạn chế',
        "Trị số": heavy ? -12 : -4,
        "Còn lại": heavy ? 'Điều dưỡng 7 ngày Đấu La lịch sẽ hồi phục' : 'Điều tức 3 ngày Đấu La lịch sẽ hồi phục',
        "Nguồn gốc": `Ngưng tụ «${item['Tên gọi']}» gửi lì xì nhóm`,
      };
      let extraCost = 'Tạm hao 3 thành Khí huyết/Hồn lực/Tinh thần, gắn 3 ngày «Bản nguyên khuy không»';
      if (heavy) {
        if (item.key.startsWith('origin:blood:') && H['Huyết mạch'] && H['Huyết mạch'][k]) {
          H['Huyết mạch'][k]['Nồng độ'] = Math.max(5, Math.round((Number(H['Huyết mạch'][k]['Nồng độ']) || 50) - 10));
          extraCost = `Dồn tinh huyết cốt lõi, nồng độ huyết mạch «${k}» giảm vĩnh viễn 10%, gắn 7 ngày «Bản nguyên khuy không»`;
        } else if (item.key === 'origin:beast' && Number(H['Niên hạn tu vi']) >= 1000) {
          H['Niên hạn tu vi'] = Math.max(100, Math.round(Number(H['Niên hạn tu vi']) * 0.95));
          extraCost = 'Dồn bản nguyên sinh mệnh, niên hạn tu vi Hồn thú giảm vĩnh viễn 5%, gắn 7 ngày «Bản nguyên khuy không»';
        } else if (item.key === 'origin:spirit' && H['Tinh thần lực'] && Number(H['Tinh thần lực']['Điểm số']) > 20) {
          H['Tinh thần lực']['Điểm số'] = Math.max(10, Math.round(Number(H['Tinh thần lực']['Điểm số']) * 0.92));
          extraCost = 'Dồn bản nguyên Thức hải, điểm Tinh thần lực giảm vĩnh viễn 8%, gắn 7 ngày «Bản nguyên khuy không»';
        } else if (Number(H['Cấp bậc Hồn lực']) > 11) {
          H['Cấp bậc Hồn lực'] = Math.max(1, Math.trunc(Number(H['Cấp bậc Hồn lực'])) - 1);
          extraCost = 'Dồn bản nguyên tu vi cốt lõi, Cấp bậc Hồn lực giảm vĩnh viễn 1 cấp, gắn 7 ngày «Bản nguyên khuy không»';
        } else {
          extraCost = 'Dồn trọng bản nguyên, Khí huyết/Hồn lực/Tinh thần giảm một nửa và gắn 7 ngày trọng trạng «Bản nguyên khuy không»';
        }
      }
      return extraCost;
    }
    if (item.key.startsWith('know:')) {
      if (!Array.isArray(C['Đã truyền công pháp'])) C['Đã truyền công pháp'] = [];
      if (!C['Đã truyền công pháp'].includes(k)) {
        C['Đã truyền công pháp'].push(clip(k, 48));
        if (C['Đã truyền công pháp'].length > 120) C['Đã truyền công pháp'].splice(0, C['Đã truyền công pháp'].length - 120);
      }
      return `Sao chép thác ấn «${k}» (giữ nguyên bản gốc, trong nhóm chỉ truyền 1 lần)`;
    }
    return 'Đã gửi đi';
  }

  function sanitizePacket(raw, sender, part, todayStr) {
    if (!gfIsPlainObj(raw)) return null;
    const rawName = String(raw['Tên gọi'] || raw['名称'] || '').trim();
    if (!rawName) return null;
    const rawDrop = String(raw['Điểm rơi'] || raw['落点'] || 'Hành trang').trim();
    const safeDrop = (rawDrop === 'Bảng' || rawDrop === '面板' || !GF_DROP_TARGETS.includes(rawDrop))
      ? 'Hành trang'
      : gfFixDropTarget(rawDrop, part);
    const rawTier = raw['Phẩm cấp'] || raw['品阶'] || 'Vàng';
    const normTier = TIER_ALIAS[rawTier] || rawTier;
    const tier = GF_REWARD_TIERS.includes(normTier) ? normTier : 'Vàng';
    const meta = friendMeta(sender);
    const seal = (meta && (meta['Phong ấn'] || meta['封口'])) || 'Tán tu';
    const desc = clip(raw['Giải thích'] || raw['Mô tả'] || raw['说明'] || 'Vật phẩm bạn nhóm gửi tặng xuyên thời không.', 220);
    return {
      id: `pk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      "Bạn nhóm": sender,
      "Phong ấn": seal,
      "Lời chúc": clip(raw['Lời chúc'] || raw['祝福'] || desc || rawName, 120),
      "Tên gọi": clip(rawName, 60),
      "Phẩm cấp": tier,
      "Xuất xứ": 'Đấu La',
      "Giải thích": desc,
      "Điểm rơi": safeDrop,
      "Ngày tháng": todayStr,
      "Đã nhận": false,
    };
  }

  async function act(action, payload, stat, env) {
    const G = stat && stat['Bàn tay vàng'];
    const C = G && G['Nhóm chat'];
    if (!C) return { ok: false, why: 'Không tìm thấy dữ liệu Nhóm Chat Xuyên Thời Đại' };
    const part = (stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
    const todayStr = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
    const W = env && env.W;

    if (action === 'Nhận lì xì' || action === '领红包') {
      const gc = getChat(W);
      let pk = null;
      if (payload && payload.id && Array.isArray(gc.packets)) {
        pk = gc.packets.find((p) => p && p.id === payload.id) || null;
      }
      if (!pk && payload && gfIsPlainObj(payload['Lì xì'] || payload['红包'])) {
        pk = payload['Lì xì'] || payload['红包'];
      }
      if (!pk) return { ok: false, why: 'Không tìm thấy bao lì xì này' };
      if (pk['Đã nhận'] || pk.已领) return { ok: false, why: 'Bao lì xì này đã được nhận rồi' };
      const rawDrop = String(pk['Điểm rơi'] || pk['落点'] || 'Hành trang').trim();
      const safeDrop = (rawDrop === 'Bảng' || rawDrop === '面板' || !GF_DROP_TARGETS.includes(rawDrop))
        ? 'Hành trang'
        : gfFixDropTarget(rawDrop, part);
      const rawTier = pk['Phẩm cấp'] || pk['品阶'] || 'Vàng';
      const normTier = TIER_ALIAS[rawTier] || rawTier;
      const reward = gfPushPending(G, {
        "Tên gọi": clip(pk['Tên gọi'] || pk['名称'], 60) || 'Lì xì bạn nhóm',
        "Phẩm cấp": GF_REWARD_TIERS.includes(normTier) ? normTier : 'Vàng',
        "Nguồn gốc": 'Lì xì',
        "Xuất xứ": 'Đấu La',
        "Giải thích": clip(pk['Giải thích'] || pk['Mô tả'] || pk['说明'], 320),
        "Điểm rơi": safeDrop,
        "Ngày tháng": todayStr || pk['Ngày tháng'] || pk['日期'] || '',
      }, part);
      return {
        ok: true,
        id: pk.id || null,
        "Phần thưởng": reward,
        "Bạn nhóm": pk['Bạn nhóm'] || pk['群友'] || '',
      };
    }

    const isSendPk = action === 'Phát lì xì' || action === '发红包';
    let sendItem = null, sendQty = 1, sendTarget = 'Ngẫu nhiên', sendWish = '', sendHeavy = false;
    if (isSendPk) {
      if (!Array.isArray(C['Bạn nhóm']) || !C['Bạn nhóm'].length) return { ok: false, why: 'Trong nhóm chưa có bạn nhóm nào, tạm thời chưa thể phát lì xì' };
      const all = collectSendableItems(stat);
      const flat = [...all['Tài vật khí cụ'], ...all['Bản nguyên bản thân'], ...all['Công pháp cảm ngộ']];
      const wantKey = String((payload && payload.key) || '').trim();
      sendItem = flat.find((x) => x.key === wantKey) || null;
      if (!sendItem) return { ok: false, why: 'Không tìm thấy vật phẩm hoặc bản nguyên cần bỏ vào lì xì (có thể đã tiêu hao)' };
      if (sendItem['Đã truyền']) return { ok: false, why: `«${sendItem['Tên gốc'] || sendItem['Tên gọi']}» đã từng truyền thụ trong nhóm rồi, mỗi môn chỉ gửi 1 lần` };
      const rawReq = payload && (payload['Số lượng'] ?? payload.数量);
      const reqQty = rawReq != null ? Math.trunc(Number(rawReq)) : 1;
      if (!(reqQty >= 1)) return { ok: false, why: 'Số lượng lì xì tối thiểu phải là 1' };
      if (reqQty > (sendItem['Số lượng tối đa'] || 1)) return { ok: false, why: `Số lượng không đủ: hiện tối đa chỉ có thể gửi ${sendItem['Số lượng tối đa']}${sendItem['Đơn vị'] || ' món'}` };
      sendQty = reqQty;
      const rawTargetIn = clip(payload && (payload['Mục tiêu'] ?? payload.目标), 32) || 'Ngẫu nhiên';
      const rawTarget = rawTargetIn === '拼手气' ? 'Ngẫu nhiên' : rawTargetIn;
      if (rawTarget !== 'Ngẫu nhiên' && !C['Bạn nhóm'].some((f) => f && (f['Họ tên'] === rawTarget || f['姓名'] === rawTarget))) {
        return { ok: false, why: `«${rawTarget}» không có trong danh sách bạn nhóm hiện tại` };
      }
      sendTarget = rawTarget;
      sendWish = clip(payload && (payload['Lời chúc'] ?? payload.寄语), 80) || 'Chút tâm ý, chúc đạo hữu phá cục';
      sendHeavy = !!(payload && (payload['Trọng bản nguyên'] ?? payload.重本源) && sendItem['Có trọng bản nguyên']);
    }
    const isSpeak = action === 'Phát ngôn' || action === '发言';
    const isIdle = action === 'Khuấy động' || action === '活跃';
    if (!isSpeak && !isIdle && !isSendPk) return { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };

    const rawText = payload && (payload['Nội dung'] ?? payload['Văn bản'] ?? payload['文本'] ?? payload.text);
    const userText = isSpeak ? clip(rawText, 400) : '';
    const isSpoiler = isSpeak && !!(payload && (payload['Tiết lộ'] ?? payload['剧透'] ?? payload.spoiler));
    if (isSpeak && !userText) return { ok: false, why: 'Bạn chưa nhập nội dung muốn nói' };

    const gc = getChat(W);
    const recentMsgs = (Array.isArray(gc.msgs) ? gc.msgs : [])
      .filter((m) => m && (m.kind === 'me' || m.kind === 'msg' || m.kind === 'bot' || m.kind === 'shift'))
      .slice(-10)
      .map((m) => `${m.kind === 'me' ? (C['Biệt danh'] || 'Nhân vật chính') : (m.who || 'Hệ thống')}: ${m.sentPacket ? `[Phát lì xì: ${m.sentPacket['Tên gọi']}] ${m.text}` : m.text}`)
      .join('\n') || '(Chưa có lịch sử nhóm chat)';

    const friendsText = (C['Bạn nhóm'] || []).map((f) => {
      const m = friendMeta(f['Họ tên']) || {};
      const personality = m['Tính cách'] || m['性格'];
      const want = m['Muốn biết'] || m['想知道'];
      const turn = m['Điểm đổi mệnh'] || m['改命点'];
      return `${f['Họ tên']} (${f['Phần']} | ${f['Thời điểm']} | Hoàn cảnh: ${f['Hoàn cảnh']} | Đường thế giới: ${f['Đường thế giới'] || 'Đi theo nguyên tác.'}${personality ? ' | Tính cách: ' + personality : ''}${want ? ' | Muốn biết: ' + want : ''}${turn ? ' | Điểm đổi mệnh: ' + turn : ''})`;
    }).join('\n') || '(Chưa có bạn nhóm)';

    const spoilersText = (C['Tiết lộ'] || []).length
      ? C['Tiết lộ'].map((s) => `${s['Bạn nhóm']}: ${s['Nội dung']} (${s['Trạng thái']})`).join('; ')
      : 'Không';

    const pkActionDesc = isSendPk
      ? `[Nhân vật chính vừa phát ${sendTarget === 'Ngẫu nhiên' ? 'lì xì ngẫu nhiên trong nhóm' : `lì xì riêng (chỉ định: ${sendTarget})`}] Vật phẩm lì xì: ${sendItem['Tên gọi']}${sendQty > 1 ? ` ×${sendQty}${sendItem['Đơn vị'] || ''}` : ''} (Loại: ${sendItem['Loại con']}${sendHeavy ? ' | Dồn trọng bản nguyên cốt lõi, giá trị cực lớn' : ''} | Công dụng: ${sendItem['Giải thích']}) | Lời chúc: «${sendWish}». Hãy để ${sendTarget === 'Ngẫu nhiên' ? 'bạn nhóm hợp duyên hoặc nhanh tay nhất cướp được lì xì mở ra cảm tạ, những người còn lại trầm trồ bàn luận' : `«${sendTarget}» mở lì xì riêng và trang trọng đáp tạ, các bạn nhóm khác bình luận thêm`}; tăng uy vọng tương xứng giá trị (+6 đến +15 nếu là kỳ trân/trọng bản nguyên), nếu đủ thay đổi cục diện dị giới thì xuất Cập nhật đường thế giới, và nếu chịu đại ân có thể gửi lại 1 lì xì đáp lễ hợp cảnh giới.`
      : '';

    const baseCtx = gfPromptContext(stat, env);
    const tpl = typeof GF_PROMPT_CHAT === 'string' ? GF_PROMPT_CHAT : '';
    const prompt = gfFillTemplate(tpl, {
      ...baseCtx,
      "Bạn nhóm": friendsText,
      "Nhóm chat gần đây": recentMsgs,
      "Biệt danh": C['Biệt danh'] || 'Thành viên bí ẩn',
      "Thiết lập": C['Thiết lập'] || '(Chưa đặt)',
      "Uy vọng": `${C['Uy vọng']} (${C['Mức uy vọng']})`,
      "Tiết lộ": spoilersText,
      "Phát ngôn": isSendPk ? pkActionDesc : (isSpeak ? `${isSpoiler ? '[Nhân vật chính đánh dấu tiết lộ] ' : ''}${userText}` : ''),
    });

    let res;
    try {
      res = await env.generate([
        { role: 'system', content: prompt },
        {
          role: 'user',
          content: isSpeak
            ? `Nhân vật chính (${C['Biệt danh'] || 'Thành viên bí ẩn'}) phát ngôn trong nhóm: ${userText}`
            : 'Hãy tạo tin nhắn khuấy động nhóm chat lượt này hoặc cập nhật hậu quả tiết lộ cũ, chỉ xuất duy nhất một đối tượng JSON hợp lệ.',
        },
      ], { tag: 'gf-chat' });
    } catch (e) {
      return { ok: false, why: `Tạo hội thoại nhóm chat thất bại hoặc quá thời gian: ${(e && e.message) || e}` };
    }

    const rawRes = typeof res === 'string' ? res : (res && res.text) || '';
    const parsed = gfParseJsonObject(rawRes);
    const msgList = parsed && (Array.isArray(parsed['Tin nhắn']) ? parsed['Tin nhắn'] : (Array.isArray(parsed['消息']) ? parsed['消息'] : null));
    if (!parsed || !msgList) {
      return { ok: false, why: 'Định dạng phản hồi nhóm chat không hợp lệ (chưa nhận được mảng Tin nhắn JSON), có thể thử lại' };
    }

    let sentPacket = null;
    if (isSendPk && sendItem) {
      const costNote = applySentPacketCost(stat, C, sendItem, sendQty, sendHeavy);
      sentPacket = {
        id: `spk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        "Tên gọi": sendItem['Tên gọi'],
        "Số lượng": sendQty,
        "Đơn vị": sendItem['Đơn vị'] || 'món',
        "Loại con": sendItem['Loại con'],
        "Mục tiêu": sendTarget,
        "Lời chúc": sendWish,
        "Trọng bản nguyên": sendHeavy,
        "Giải thích cái giá": costNote,
      };
    }

    const botName = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Bot Quản Nhóm';
    const joinedByName = new Map((C['Bạn nhóm'] || []).map((f) => [f['Họ tên'], f]));
    let returnPacket = null;
    const cleanMsgs = [];
    let newPacket = null;
    for (const item of msgList) {
      if (!gfIsPlainObj(item)) continue;
      const who = clip(item['Người nói'] || item['发言'], 32);
      const text = clip(item['Nội dung'] || item['内容'], 450);
      if (!who || !text) continue;
      const isBot = who === botName || who === 'Bot Quản Nhóm' || who === 'Quản Quản Nhóm' || who === '群主机器人';
      const f = joinedByName.get(who);
      if (!isBot && !f) continue; // Chặn nhân vật chưa vào nhóm hoặc ngoài 4 phần
      let pk = null;
      const rawPk = item['Lì xì'] || item['红包'];
      if (!isBot && !newPacket && rawPk) {
        pk = sanitizePacket(rawPk, who, part, todayStr);
        if (pk) newPacket = pk;
      }
      cleanMsgs.push({
        kind: isBot ? 'bot' : 'msg',
        who: isBot ? botName : who,
        era: f ? f['Phần'] : '',
        text,
        packet: pk,
      });
      if (cleanMsgs.length >= 5) break;
    }

    const rawDelta = parsed['Biến động uy vọng'] !== undefined ? parsed['Biến động uy vọng'] : parsed['威望变化'];
    const delta = Math.max(-15, Math.min(15, Math.trunc(Number(rawDelta) || 0)));
    C['Uy vọng'] = Math.max(0, Math.min(100, (C['Uy vọng'] || 0) + delta));
    C['Mức uy vọng'] = gfPrestigeTier(C['Uy vọng']);

    // Cập nhật tiết lộ (tối đa 12)
    const spList = Array.isArray(C['Tiết lộ']) ? C['Tiết lộ'].slice() : [];
    const cleanSpoilers = [];
    let addedPendingSpoiler = false;
    const rawSpUpdates = parsed['Cập nhật tiết lộ'] || parsed['剧透更新'];
    for (const s of (Array.isArray(rawSpUpdates) ? rawSpUpdates : [])) {
      if (!gfIsPlainObj(s)) continue;
      const who = clip(s['Bạn nhóm'] || s['群友'], 32);
      const content = clip(s['Nội dung'] || s['内容'], 120);
      const rawSt = s['Trạng thái'] || s['状态'];
      const normSt = SPOILER_ALIAS[rawSt] || rawSt;
      const st = SPOILER_STATES.includes(normSt) ? normSt : 'Chờ ứng nghiệm';
      if (!who || !content || !joinedByName.has(who)) continue;
      const idx = spList.findIndex((x) => x['Bạn nhóm'] === who && x['Nội dung'] === content);
      if (idx >= 0) spList[idx] = { "Bạn nhóm": who, "Nội dung": content, "Trạng thái": st };
      else {
        spList.push({ "Bạn nhóm": who, "Nội dung": content, "Trạng thái": st });
        if (st === 'Chờ ứng nghiệm') addedPendingSpoiler = true;
      }
      cleanSpoilers.push({ "Bạn nhóm": who, "Nội dung": content, "Trạng thái": st });
    }
    if (isSpoiler && !addedPendingSpoiler && C['Bạn nhóm'].length) {
      const hitFriend = C['Bạn nhóm'].find((f) => userText.includes(f['Họ tên'])) || C['Bạn nhóm'][0];
      const auto = {
        "Bạn nhóm": hitFriend['Họ tên'],
        "Nội dung": clip(userText.replace(/^@\S+\s*/u, ''), 120),
        "Trạng thái": 'Chờ ứng nghiệm',
      };
      spList.push(auto);
      cleanSpoilers.push(auto);
    }
    C['Tiết lộ'] = spList.slice(-12);

    // Cập nhật đường thế giới
    const cleanShifts = [];
    const rawWlUpdates = parsed['Cập nhật đường thế giới'] || parsed['世界线更新'];
    for (const w of (Array.isArray(rawWlUpdates) ? rawWlUpdates : [])) {
      if (!gfIsPlainObj(w)) continue;
      const who = clip(w['Họ tên'] || w['姓名'], 32);
      const wl = clip(w['Đường thế giới'] || w['世界线'], 240);
      const f = joinedByName.get(who);
      if (!f || !wl || f['Đường thế giới'] === wl) continue;
      f['Đường thế giới'] = wl;
      cleanShifts.push({ "Họ tên": who, "Đường thế giới": wl });
    }

    return {
      ok: true,
      userText,
      isSpoiler,
      "Phát lì xì": sentPacket,
      发包: sentPacket,
      "Lì xì mới": returnPacket,
      新红包: returnPacket,
      "Tin nhắn": cleanMsgs,
      "Biến động uy vọng": delta,
      "Uy vọng": C['Uy vọng'],
      "Mức uy vọng": C['Mức uy vọng'],
      "Cập nhật tiết lộ": cleanSpoilers,
      "Cập nhật đường thế giới": cleanShifts,
      "Lì xì mới": newPacket,
      via: (res && res.via) || 'tavern',
    };
  }

  function afterAct(action, res, stat, ctx) {
    const W = ctx && ctx.W;
    const todayStr = (stat && stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
    const hm = nowHm();
    const isSendPk = action === 'Phát lì xì' || action === '发红包';
    if (action === 'Nhận lì xì' || action === '领红包') {
      if (res && res.id) {
        mutateChat(W, (gc) => {
          const pk = (gc.packets || []).find((p) => p && p.id === res.id);
          if (pk) pk['Đã nhận'] = true;
        });
      }
      syncInject(stat, W);
      return;
    }
    if (action === 'Phát ngôn' || action === '发言' || action === 'Khuấy động' || action === '活跃' || isSendPk) {
      seedIfNeeded(stat, W);
      const msgsOut = (res && (res['Tin nhắn'] || res['消息'])) || [];
      const shiftsOut = (res && (res['Cập nhật đường thế giới'] || res['世界线更新'])) || [];
      mutateChat(W, (gc) => {
        gc.seeded = true;
        let seq = 1;
        const nid = () => `gc_${Date.now().toString(36)}_${seq++}`;
        if (isSendPk && res && (res['Phát lì xì'] || res.发包)) {
          const spk = res['Phát lì xì'] || res.发包;
          gc.msgs.push({
            id: nid(),
            kind: 'me',
            who: (stat['Bàn tay vàng']['Nhóm chat'] && stat['Bàn tay vàng']['Nhóm chat']['Biệt danh']) || 'Thành viên bí ẩn',
            text: spk['Lời chúc'] || `Gửi lì xì: ${spk['Tên gọi']}`,
            tm: hm,
            date: todayStr,
            sentPacket: spk,
          });
        } else if ((action === 'Phát ngôn' || action === '发言') && res && res.userText) {
          gc.msgs.push({
            id: nid(),
            kind: 'me',
            who: (stat['Bàn tay vàng']['Nhóm chat'] && stat['Bàn tay vàng']['Nhóm chat']['Biệt danh']) || 'Thành viên bí ẩn',
            text: res.userText,
            tm: hm,
            date: todayStr,
            spoiler: !!res.isSpoiler,
            spoilerState: res.isSpoiler ? 'Chờ ứng nghiệm' : null,
          });
        }
        for (const m of msgsOut) {
          if (m.packet) {
            gc.packets.unshift(m.packet);
            if (gc.packets.length > 24) gc.packets.length = 24;
          }
          gc.msgs.push({
            id: nid(),
            kind: m.kind,
            who: m.who,
            era: m.era || '',
            text: m.text,
            tm: hm,
            date: todayStr,
            packetId: m.packet ? m.packet.id : null,
          });
        }
        for (const sh of shiftsOut) {
          gc.msgs.push({
            id: nid(),
            kind: 'shift',
            who: sh['Họ tên'] || sh['姓名'],
            text: sh['Đường thế giới'] || sh['世界线'],
            tm: hm,
            date: todayStr,
          });
        }
        if (gc.msgs.length > 200) gc.msgs.splice(0, gc.msgs.length - 200);
        try {
          const openGc = W && W.__DL_PHONE__ && W.__DL_PHONE__.gfChat && typeof W.__DL_PHONE__.gfChat.isVisible === 'function' && W.__DL_PHONE__.gfChat.isVisible();
          if (!openGc) gc.unread = (gc.unread || 0) + msgsOut.length;
        } catch (_) { /* bỏ qua */ }
      });
      syncInject(stat, W);
    }
  }

  function onSync(stat, ctx) {
    const W = ctx && ctx.W;
    if (!stat || !stat['Bàn tay vàng'] || normGfId(stat['Bàn tay vàng']['Loại hình']) !== 'Nhóm Chat Xuyên Thời Đại') {
      clearInject();
      return;
    }
    seedIfNeeded(stat, W);
    if (pendingInvites.length) {
      const list = pendingInvites.splice(0);
      const bot = (stat['Bàn tay vàng']['Khẩu vị'] && stat['Bàn tay vàng']['Khẩu vị']['Tên gọi']) || 'Bot Quản Nhóm';
      const todayStr = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
      const hm = nowHm();
      mutateChat(W, (gc) => {
        let seq = 1;
        const nid = () => `gc_${Date.now().toString(36)}_inv${seq++}`;
        for (const inv of list) {
          gc.msgs.push({
            id: nid(),
            kind: 'bot',
            who: bot,
            text: `Thành viên mới «${inv.friend['Họ tên']}» (${inv.friend['Phần']}) đã gia nhập nhóm chat!`,
            tm: hm,
            date: todayStr,
          });
          if (inv.openLine) {
            gc.msgs.push({ id: nid(), kind: 'msg', who: inv.friend['Họ tên'], era: inv.friend['Phần'], text: inv.openLine, tm: hm, date: todayStr });
          }
          gc.unread = (gc.unread || 0) + 1;
        }
      });
    }
    syncInject(stat, W);
  }

  function onDestroy() {
    clearInject();
  }

  function pageData() {
    return {
      friends: friendsPool().map((f) => ({
        "Họ tên": f['Họ tên'] || f['姓名'],
        "Phần": f['Phần'] || f['部'],
        "Phong ấn": f['Phong ấn'] || f['封口'] || 'Tán tu',
      })),
    };
  }

  function bridge({ W, latestStat }) {
    return {
      chatState: () => getChat(W),
      buildInject: (stat) => buildInjectText(stat, W),
      sendableItems: (stat) => collectSendableItems(stat || (typeof latestStat === 'function' ? latestStat() : null)),
    };
  }

  return { schema, onUpdated, act, afterAct, onSync, onDestroy, pageData, bridge };
})();


const GF_PAGE = "function DLGF_SHARED(GF, INFO, BRIDGE) {\n  const esc = (s) => String(s == null ? '' : s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n  const TIER = ['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng'];\n  const TIER_CN_MAP = { '彩': 'Thải', '金': 'Kim', '红': 'Đỏ', '紫': 'Tím', '黄': 'Vàng', '白': 'Trắng' };\n  const SYS_KEY = {\n    'Mô Phỏng Tương Lai': 'sim', 'Thâm Lam Cộng Điểm': 'pts', 'Chư Thiên Đánh Thuê': 'hero',\n    'Điểm Danh Check-in': 'sign', 'Quay Thưởng': 'gacha', 'Nhóm Chat Xuyên Thời Đại': 'chat',\n  };\n  const GF_CN_ALIAS = {\n    '未来模拟器': 'Mô Phỏng Tương Lai',\n    '深蓝加点': 'Thâm Lam Cộng Điểm',\n    '诸天代打': 'Chư Thiên Đánh Thuê',\n    '签到打卡': 'Điểm Danh Check-in',\n    '抽奖': 'Quay Thưởng',\n    '跨时代聊天群': 'Nhóm Chat Xuyên Thời Đại',\n    '无金手指': 'Không có Bàn tay vàng',\n  };\n  const normGfId = (g) => {\n    if (typeof g !== 'string') return '';\n    const t = g.trim();\n    return GF_CN_ALIAS[t] || t;\n  };\n  function parseViDate(text) {\n    const raw = String(text == null ? '' : text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();\n    const mCn = raw.replace(/\\s+/g, '').replace(/^斗罗历/u, '').match(/^(前)?(\\d{1,9})年(\\d{1,2})月(\\d{1,2})日$/u);\n    if (mCn) return { bc: !!mCn[1], y: +mCn[2], m: +mCn[3], d: +mCn[4] };\n    const s = raw.replace(/\\s+/g, ' ').toLowerCase();\n    if (!/^(?:đấu la lịch\\s*)?(?:trước|ngày|tháng|năm|\\d)/u.test(s)) return null;\n    const bc = /trước/u.test(s);\n    let m;\n    if ((m = s.match(/ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[3], m: +m[2], d: +m[1] };\n    if ((m = s.match(/tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[2], m: +m[1], d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*tháng\\s*(\\d{1,2})\\s*ngày\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[3], d: +m[2] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*ngày/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng/u))) return { bc, y: +m[1], m: +m[2], d: null };\n    if ((m = s.match(/(\\d{1,9})\\s*năm/u))) return { bc, y: +m[1], m: null, d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})/u))) return { bc, y: +m[1], m: null, d: null };\n    return null;\n  }\n  function dateKey(text) {\n    if (typeof text === 'number' && Number.isFinite(text)) return Math.trunc(text);\n    if (typeof text !== 'string') return null;\n    const p = parseViDate(text);\n    if (!p) return null;\n    const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;\n    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;\n    return y * 10000 + mo * 100 + d;\n  }\n  function splitKey(k) {\n    const y = Math.floor(k / 10000), md = k - y * 10000;\n    return [y, Math.floor(md / 100), md % 100];\n  }\n  function dayNo(k) {\n    const [y0, m, d] = splitKey(k);\n    const y = y0 - (m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;\n    const doy = Math.floor((153 * ((m + 9) % 12) + 2) / 5) + d - 1;\n    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;\n  }\n  function normalizeGfToneList(list, info) {\n    if (!Array.isArray(list)) return [];\n    const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';\n    const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || 'Ký chủ';\n    return list\n      .filter((p) => p && typeof p === 'object')\n      .map((p) => {\n        const preset = String(p['Thiết lập'] || p['预设'] || p['Tên gọi'] || p['名称'] || p['名'] || '').trim();\n        if (!preset) return null;\n        const selfName = String(p['Tự xưng'] || p['自称'] || p['Tên gọi'] || p['名字'] || defName).trim();\n        const callName = String(p['Xưng hô'] || p['称呼'] || defCall).trim();\n        const desc = String(p['Mô tả'] || p['描述'] || p['述'] || '').trim();\n        return { ...p, \"Thiết lập\": preset, \"Tự xưng\": selfName, \"Tên gọi\": selfName, \"Xưng hô\": callName, \"Mô tả\": desc };\n      })\n      .filter(Boolean);\n  }\n  const gfOf = (st) => (st && st['Bàn tay vàng'] && typeof st['Bàn tay vàng'] === 'object' ? st['Bàn tay vàng'] : null);\n  const mine = (st) => { const g = gfOf(st); return !!g && normGfId(g['Loại hình']) === GF; };\n\n  function dayNoText(s) {\n    const k = dateKey(s);\n    return k == null ? null : dayNo(k);\n  }\n  const daysTo = (from, to) => { const a = dayNoText(from), b = dayNoText(to); return a == null || b == null ? null : b - a; };\n  const short = (s) => { const k = dateKey(s); if (k == null) return '—'; const [, m, d] = splitKey(k); return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}`; };\n  const year = (s) => { const k = dateKey(s); if (k == null) return '—'; const [y] = splitKey(k); return y < 0 ? 'Tr.' + -y : String(y); };\n  const tierIn = (text) => {\n    const m = /(?:bậc|phẩm)\\s+(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\b|(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\s*(?:giai|bậc)|([彩金红紫黄白])阶/iu.exec(String(text || ''));\n    if (!m) return null;\n    const raw = m[1] || m[2] || m[3];\n    if (TIER_CN_MAP[raw]) return TIER_CN_MAP[raw];\n    return TIER.find((t) => t.toLowerCase() === raw.toLowerCase()) || raw;\n  };\n\n  function motionOf(kit) {\n    const raw = (kit && kit.motion) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset.dlMotion) || 'full';\n    if (raw === 'off') return 'off';\n    try { if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'; } catch (_) { /* ignore */ }\n    return raw === 'reduced' || raw === 'lite' ? 'lite' : 'full';\n  }\n  const still = (kit) => motionOf(kit) !== 'full';\n\n  function frag(html) {\n    const t = document.createElement('template');\n    t.innerHTML = String(html || '').trim();\n    return t.content.firstElementChild;\n  }\n\n  function typeIn(el, text, kit, speed = 26) {\n    if (!el) return;\n    if (el._typing) { clearInterval(el._typing); el._typing = null; }\n    const s = String(text || '');\n    if (still(kit)) { el.innerHTML = `<q>${esc(s)}</q>`; return; }\n    let i = 0;\n    const q = document.createElement('q');\n    const cur = document.createElement('i');\n    cur.className = 'cur';\n    el.replaceChildren(q, cur);\n    el._typing = setInterval(() => {\n      if (!el.isConnected) { clearInterval(el._typing); el._typing = null; return; }\n      i += 1;\n      q.textContent = s.slice(0, i);\n      if (i >= s.length) {\n        clearInterval(el._typing); el._typing = null;\n        setTimeout(() => { if (cur.isConnected) cur.remove(); }, 1600);\n      }\n    }, speed);\n  }\n\n  function roll(el, to, kit, ms = 700) {\n    if (!el) return;\n    let tn = [...el.childNodes].find((n) => n.nodeType === 3);\n    if (!tn) tn = el.insertBefore(document.createTextNode(''), el.firstChild);\n    const from = Number(el.dataset.v != null ? el.dataset.v : parseFloat(tn.textContent)) || 0;\n    el.dataset.v = String(to);\n    if (still(kit) || from === to) { tn.textContent = String(to); return; }\n    const t0 = performance.now();\n    const step = () => {\n      if (!el.isConnected) return;\n      const p = Math.min(1, (performance.now() - t0) / ms);\n      tn.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));\n      if (p < 1) setTimeout(step, 16);\n    };\n    step();\n  }\n\n  function burst(host, x, y, colors, kit, n = 18, spread = 90) {\n    if (still(kit) || !host || !host.isConnected) return;\n    const cols = colors && colors.length ? colors : ['#fff'];\n    for (let i = 0; i < n; i += 1) {\n      const s = document.createElement('i');\n      s.className = 'jp-spark';\n      s.style.left = x + 'px';\n      s.style.top = y + 'px';\n      s.style.setProperty('--c', cols[i % cols.length]);\n      host.appendChild(s);\n      const a = Math.random() * Math.PI * 2;\n      const r = spread * (0.4 + Math.random() * 0.8);\n      if (s.animate) {\n        s.animate([\n          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },\n          { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },\n        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => s.remove();\n      } else {\n        setTimeout(() => s.remove(), 400);\n      }\n    }\n  }\n\n  function toast(root, msg) {\n    if (!root) return;\n    root.querySelectorAll('.jp-toast').forEach((t) => t.remove());\n    const t = document.createElement('div');\n    t.className = 'jp-toast';\n    t.setAttribute('role', 'status');\n    t.textContent = String(msg || '');\n    root.appendChild(t);\n    setTimeout(() => { if (t.isConnected) t.remove(); }, 2700);\n  }\n\n  const disabled = (kit) => (BRIDGE && typeof BRIDGE.disabled === 'function' ? BRIDGE.disabled(kit) : '');\n  const act = (action, payload, opts) => (BRIDGE && typeof BRIDGE.act === 'function'\n    ? BRIDGE.act(action, payload, opts)\n    : Promise.resolve({ ok: false, why: 'Cầu ghi Bàn tay vàng chưa sẵn sàng' }));\n  const syncBar = () => { if (BRIDGE && typeof BRIDGE.syncBar === 'function') BRIDGE.syncBar(); };\n\n  function lockBanner(reason) {\n    return reason ? `<div class=\"jp-lock\" role=\"note\">${esc(reason)}</div>` : '';\n  }\n\n  function caveat(extra) {\n    const text = extra || 'Thao tác trên bảng sẽ ghi vào tầng AI mới nhất; khi tạo lại hoặc lướt sang phương án khác ở tầng đó, các thao tác điểm danh, quay thưởng, cộng điểm đã làm ở tầng này sẽ hoàn tác cùng lúc.';\n    return `<p class=\"jp-caveat\">${esc(text)}</p>`;\n  }\n\n  function head(G, o, kit) {\n    const tone = (G && G['Khẩu vị']) || {};\n    const lock = disabled(kit);\n    const nameStr = tone['Tên gọi'] || o['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';\n    const presetStr = tone['Thiết lập'] ? ' · ' + esc(tone['Thiết lập']) : ' · Tự đặt khẩu vị';\n    return `<header class=\"jp-hd\">\n      <div class=\"jp-mark\" aria-hidden=\"true\">${o.mark || ''}</div>\n      <div class=\"jp-nm\"><b>${esc(nameStr)}</b><span>${esc(G['Loại hình'])}${presetStr}</span><button type=\"button\" class=\"jp-tone-btn\" data-tone-toggle ${lock ? 'disabled' : ''}>Đổi khẩu vị</button></div>\n      <div class=\"jp-hs\">${(o.stats || []).map((s) => `<div><b data-k=\"${esc(s.k)}\">${esc(s.v)}${s.u ? `<small>${esc(s.u)}</small>` : ''}</b><span>${esc(s.label)}</span></div>`).join('')}</div>\n      <p class=\"jp-say\" aria-live=\"polite\"></p>\n    </header><div class=\"jp-tone\" data-part=\"tone\" hidden></div>`;\n  }\n\n  function bindToneEditor(root, G, kit) {\n    let curG = G;\n    root._syncSharedG = (nextG) => { if (nextG) curG = nextG; };\n    const notifyStat = (stat, action, extra) => {\n      if (stat && stat['Bàn tay vàng']) curG = stat['Bàn tay vàng'];\n      if (typeof root._dlSetStat === 'function') root._dlSetStat(stat);\n      if (typeof root._onStatUpdate === 'function') root._onStatUpdate(stat, { action, ...(extra || {}) });\n      try {\n        if (typeof CustomEvent === 'function' && root.dispatchEvent) {\n          root.dispatchEvent(new CustomEvent('dl-gf-stat', { detail: { action, stat, ...(extra || {}) } }));\n        }\n      } catch (_) { /* ignore */ }\n    };\n    if (root && root.classList && root.classList.contains('jp-in')) {\n      const kids = root.children ? root.children.length : 0;\n      const waitMs = still(kit) ? 0 : (560 + Math.max(0, kids - 1) * 60);\n      if (waitMs <= 0) root.classList.remove('jp-in');\n      else setTimeout(() => { if (root && root.classList) root.classList.remove('jp-in'); }, waitMs);\n    }\n    const btn = root.querySelector('[data-tone-toggle]');\n    const box = root.querySelector('[data-part=\"tone\"]');\n    if (btn && box) {\n      const customPresets = INFO && (INFO['Khẩu vị thiết lập'] || INFO['口吻预设']);\n      const isChat = (curG && (curG['Loại hình'] === 'Nhóm Chat Xuyên Thời Đại' || curG['Loại hình'] === 'Nhóm Chat Chư Thiên')) || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';\n      const rawPresets = Array.isArray(customPresets)\n        ? customPresets\n        : ((BRIDGE && BRIDGE.tones && (isChat ? (BRIDGE.tones['Bot Quản Nhóm'] || BRIDGE.tones['群主机器人']) : (BRIDGE.tones['Hệ thống'] || BRIDGE.tones['系统']))) || []);\n      const presets = normalizeGfToneList(rawPresets, INFO);\n      let open = false;\n      function renderBox() {\n        if (!open) { box.hidden = true; box.replaceChildren(); return; }\n        const tone = (curG && curG['Khẩu vị']) || {};\n        box.hidden = false;\n        box.innerHTML = `<div class=\"jp-tone-in\">\n          <div class=\"jp-tone-row\">\n            <label><span>${isChat ? 'Tên bot' : 'Tên hệ thống'}</span><input type=\"text\" data-tk=\"Tên gọi\" maxlength=\"40\" value=\"${esc(tone['Tên gọi'] || '')}\"></label>\n            <label><span>Xưng hô ${isChat ? 'bạn nhóm' : 'với bạn'}</span><input type=\"text\" data-tk=\"Xưng hô\" maxlength=\"40\" value=\"${esc(tone['Xưng hô'] || '')}\"></label>\n          </div>\n          ${presets.length ? `<div class=\"jp-tone-pre\">${presets.map((p, i) => `<button type=\"button\" data-tp=\"${i}\" aria-pressed=\"${String(tone['Thiết lập'] === p['Thiết lập'])}\">${esc(p['Thiết lập'])}</button>`).join('')}</div>` : ''}\n          <label class=\"jp-tone-desc\"><span>Tính cách & giọng điệu</span><textarea data-tk=\"Mô tả\" maxlength=\"300\" rows=\"2\">${esc(tone['Mô tả'] || '')}</textarea></label>\n          <div class=\"jp-tone-acts\">\n            <button type=\"button\" class=\"jp-btn\" data-tone-cancel>Hủy</button>\n            <button type=\"button\" class=\"jp-btn pri\" data-tone-save>Lưu khẩu vị</button>\n          </div>\n        </div>`;\n        let curPreset = tone['Thiết lập'] || null;\n        const nmIn = box.querySelector('[data-tk=\"Tên gọi\"]');\n        const callIn = box.querySelector('[data-tk=\"Xưng hô\"]');\n        const descIn = box.querySelector('[data-tk=\"Mô tả\"]');\n        box.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => {\n          const p = presets[Number(b.dataset.tp)];\n          if (!p) return;\n          curPreset = p['Thiết lập'];\n          nmIn.value = (isChat ? p['Tên gọi'] : (p['Tự xưng'] || p['Tên gọi'])) || nmIn.value;\n          callIn.value = p['Xưng hô'] || callIn.value;\n          descIn.value = p['Mô tả'] || '';\n          box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));\n        }));\n        descIn.addEventListener('input', () => {\n          curPreset = null;\n          box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', 'false'));\n        });\n        box.querySelector('[data-tone-cancel]').addEventListener('click', () => { open = false; renderBox(); });\n        box.querySelector('[data-tone-save]').addEventListener('click', async () => {\n          const r = await act('Đổi khẩu vị', { \"Tên gọi\": nmIn.value, \"Xưng hô\": callIn.value, \"Thiết lập\": curPreset, \"Mô tả\": descIn.value }, { deferRefresh: true });\n          if (!r.ok) { toast(root, r.why || 'Chưa lưu được'); return; }\n          if (r.stat && r.stat['Bàn tay vàng']) {\n            curG = r.stat['Bàn tay vàng'];\n            const t2 = curG['Khẩu vị'] || {};\n            const nmEl = root.querySelector('.jp-nm b');\n            const subEl = root.querySelector('.jp-nm span');\n            if (nmEl) nmEl.textContent = t2['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';\n            if (subEl) subEl.textContent = `${curG['Loại hình']}${t2['Thiết lập'] ? ' · ' + t2['Thiết lập'] : ' · Tự đặt khẩu vị'}`;\n            notifyStat(r.stat, 'Đổi khẩu vị');\n          }\n          open = false;\n          renderBox();\n          toast(root, 'Đã cập nhật khẩu vị, có hiệu lực từ lượt chính văn tiếp theo');\n        });\n      }\n      btn.addEventListener('click', () => {\n        if (btn.disabled) return;\n        open = !open;\n        renderBox();\n      });\n    }\n    if (!root.__dlLedgerBound) {\n      root.__dlLedgerBound = true;\n      root.addEventListener('click', async (e) => {\n        const tkDel = e.target && e.target.closest ? e.target.closest('[data-tk-del]') : null;\n        if (tkDel && !tkDel.disabled) {\n          const lock = disabled(kit);\n          if (lock) { toast(root, lock); return; }\n          const wrap = tkDel.closest('[data-tk-ctrl]');\n          if (!wrap) return;\n          const step = tkDel.dataset.tkDel;\n          if (step === 'arm') {\n            root.querySelectorAll('[data-tk-confirm]:not([hidden])').forEach((c) => {\n              c.hidden = true;\n              const arm = c.parentElement && c.parentElement.querySelector('[data-tk-del=\"arm\"]');\n              if (arm) arm.hidden = false;\n            });\n            tkDel.hidden = true;\n            const boxC = wrap.querySelector('[data-tk-confirm]');\n            if (boxC) boxC.hidden = false;\n            return;\n          }\n          if (step === 'cancel') {\n            const boxC = wrap.querySelector('[data-tk-confirm]');\n            if (boxC) boxC.hidden = true;\n            const arm = wrap.querySelector('[data-tk-del=\"arm\"]');\n            if (arm) arm.hidden = false;\n            return;\n          }\n          if (step === 'ok') {\n            tkDel.disabled = true;\n            const idx = Number(wrap.dataset.tkIdx);\n            const title = wrap.dataset.tkTitle || '';\n            const r = await act('Xóa nhiệm vụ', { idx: Number.isInteger(idx) ? idx : -1, \"Tiêu đề\": title }, { deferRefresh: true });\n            if (!r.ok) {\n              tkDel.disabled = false;\n              toast(root, r.why || 'Xóa nhiệm vụ thất bại');\n              return;\n            }\n            toast(root, `Đã xóa nhiệm vụ «${r['Tiêu đề'] || title}»`);\n            if (r.stat && r.stat['Bàn tay vàng']) {\n              swap(root, 'tasks', tasks(r.stat['Bàn tay vàng'], r.stat, kit));\n              notifyStat(r.stat, 'Xóa nhiệm vụ', { idx: Number.isInteger(idx) ? idx : -1, \"Tiêu đề\": r['Tiêu đề'] || title });\n            }\n          }\n          return;\n        }\n        const dropBtn = e.target && e.target.closest ? e.target.closest('[data-drop-pending]') : null;\n        if (!dropBtn || dropBtn.disabled) return;\n        const lock = disabled(kit);\n        if (lock) { toast(root, lock); return; }\n        const rawIdx = Number(dropBtn.dataset.dropIdx);\n        const name = dropBtn.dataset.dropName || '';\n        dropBtn.disabled = true;\n        const r = await act('Bỏ qua chờ nhập sổ', { idx: Number.isInteger(rawIdx) ? rawIdx : -1, \"Tên gọi\": name }, { deferRefresh: true });\n        if (!r.ok) {\n          dropBtn.disabled = false;\n          toast(root, r.why || 'Bỏ qua thất bại');\n          return;\n        }\n        toast(root, `Đã bỏ qua 「${r['Tên gọi'] || name}」`);\n        if (r.stat && r.stat['Bàn tay vàng']) {\n          const lim = root._dlLedgerLimit != null ? root._dlLedgerLimit : 30;\n          swap(root, 'ledger', ledger(r.stat['Bàn tay vàng'], 0, lim));\n          notifyStat(r.stat, 'Bỏ qua chờ nhập sổ', { idx: Number.isInteger(rawIdx) ? rawIdx : -1, \"Tên gọi\": r['Tên gọi'] || name });\n        }\n      });\n    }\n  }\n\n  function tasks(G, S, kit) {\n    const list = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];\n    const on = list.filter((t) => t['Trạng thái'] === 'Đang tiến hành').length;\n    const today = S && S['Thời không'] && S['Thời không']['Ngày giới ngoại'];\n    const sysName = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Hệ thống';\n    const lock = disabled(kit);\n    return `<section class=\"jp-sec\" data-part=\"tasks\"><h5 class=\"jp-st\">Nhiệm vụ<em>Đang tiến hành ${on}/3</em></h5>\n      ${list.length ? `<div class=\"jp-tks\">${list.map((t, idx) => {\n        const isUnlimited = !t['Thời hạn'] || t['Thời hạn'] === 'Không hạn' || t['Thời hạn'] === '不限';\n        const d = isUnlimited ? null : daysTo(today, t['Thời hạn']);\n        const due = isUnlimited ? 'Không hạn' : d == null ? short(t['Thời hạn']) : d < 0 ? 'Đã quá hạn' : d === 0 ? 'Hết hạn hôm nay' : `Còn ${d} ngày`;\n        const tier = tierIn(t['Phần thưởng']);\n        return `<article class=\"jp-tk\" data-c=\"${esc(t['Hạng mục'])}\" data-s=\"${esc(t['Trạng thái'])}\">\n          <span class=\"jp-tk-k\">${esc(t['Hạng mục'])}</span>\n          <div class=\"jp-tk-b\">\n            <div class=\"jp-tk-t\"><b>${esc(t['Tiêu đề'])}</b>${t['Trạng thái'] === 'Đang tiến hành' ? `<time data-k=\"${d != null && d <= 1 ? 'soon' : ''}\">${esc(due)}</time>` : ''}</div>\n            <p class=\"jp-tk-c\">${esc(t['Nội dung'])}</p>\n            <div class=\"jp-tk-f\"><span class=\"g\"${tier ? ` data-tier=\"${tier}\"` : ''}>${esc(t['Phần thưởng'])}</span>${t['Thất bại'] && t['Thất bại'] !== 'Không' && t['Thất bại'] !== '无' ? `<span class=\"l\">${esc(t['Thất bại'])}</span>` : ''}<span class=\"jp-tk-del\" data-tk-ctrl data-tk-idx=\"${idx}\" data-tk-title=\"${esc(t['Tiêu đề'])}\"><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"arm\" ${lock ? 'disabled' : ''}>Xóa</button><span data-tk-confirm hidden><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"ok\" ${lock ? 'disabled' : ''}>Xác nhận xóa</button><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"cancel\">Hủy</button></span></span></div>\n          </div>\n          ${t['Trạng thái'] !== 'Đang tiến hành' ? `<span class=\"jp-tk-stamp\">${t['Trạng thái'] === 'Đã hoàn thành' ? 'Xong' : 'Hỏng'}</span>` : ''}\n        </article>`;\n      }).join('')}</div>` : `<p class=\"jp-none\">${esc(sysName)} chưa giao nhiệm vụ.</p>`}\n    </section>`;\n  }\n\n  function rewardCard(r, cls = '', opts = null) {\n    const cross = r['Xuất xứ'] && r['Xuất xứ'] !== 'Đấu La';\n    const canDrop = !!(opts && opts.canDrop && r['Trạng thái'] === 'Chờ nhập sổ');\n    const dropLabel = r['Điểm rơi'] === 'Công pháp' ? 'Không học / Bỏ qua' : 'Bỏ qua';\n    return `<article class=\"jp-rw ${cls}\"${r['Phẩm cấp'] ? ` data-tier=\"${esc(r['Phẩm cấp'])}\"` : ''}>\n      <div class=\"jp-rw-h\">${r['Phẩm cấp'] ? `<span class=\"jp-rw-t\">${esc(r['Phẩm cấp'])}</span>` : ''}<b>${esc(r['Tên gọi'])}</b>${cross ? `<span class=\"jp-rw-x\">${r['Phục sinh'] ? 'Phục sinh · ' : 'Xuyên giới · '}${esc(r['Xuất xứ'])}</span>` : ''}</div>\n      ${r['Giải thích'] ? `<p>${esc(r['Giải thích'])}</p>` : ''}\n      <div class=\"jp-rw-f\"><span class=\"to\">${esc(r['Điểm rơi'] || 'Khác')}</span><span>${esc(r['Nguồn gốc'] || '')} · ${short(r['Ngày tháng'])}</span>${r['Trạng thái'] === 'Chờ nhập sổ' ? '<span class=\"wait\">Chờ nhập sổ chính văn</span>' : ''}${canDrop ? `<button type=\"button\" class=\"jp-rw-drop\" data-drop-pending=\"1\" data-drop-idx=\"${opts.rawIdx}\" data-drop-name=\"${esc(r['Tên gọi'])}\" title=\"Xóa trực tiếp khỏi danh sách chờ nhập sổ (không hoàn phiếu, không quy đổi tiền)\">${dropLabel}</button>` : ''}</div>\n    </article>`;\n  }\n\n  function ledger(G, freshCount = 0) {\n    const raw = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [];\n    const list = [];\n    for (let i = raw.length - 1; i >= 0; i -= 1) {\n      if (raw[i] && raw[i]['Trạng thái'] === 'Chờ nhập sổ') list.push({ r: raw[i], rawIdx: i });\n    }\n    const log = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'] : [];\n    const autoList = Array.isArray(G['Tóm tắt nhập thẳng']) ? G['Tóm tắt nhập thẳng'] : [];\n    return `<section class=\"jp-sec\" data-part=\"ledger\"><h5 class=\"jp-st\">Chờ nhập sổ<em>${list.length} mục chờ xử lý${autoList.length ? ` · Tầng này đã nhập thẳng ${autoList.length} mục` : ' · Sẽ vào sổ ở lượt chính văn tiếp theo'}</em></h5>\n      ${autoList.length ? `<p class=\"jp-none\" style=\"margin-bottom:8px;color:var(--ok)\">Đã tự động vào túi (đã hiệu lực ở Hành trang / Ví tiền / Khí vận, lượt chính văn kế tiếp lướt qua): ${esc(autoList.slice(-12).join(', '))}${autoList.length > 12 ? ` và ${autoList.length - 12} mục khác` : ''}</p>` : ''}\n      ${list.length ? `<div class=\"jp-lg\">${list.map((it, i) => rewardCard(it.r, i < freshCount ? 'new' : '', { canDrop: true, rawIdx: it.rawIdx })).join('')}</div>` : '<p class=\"jp-none\">Không có phần thưởng đang chờ nhập sổ.</p>'}\n      ${log.length ? `<ol class=\"jp-log\">${log.slice(0, 8).map((x) => `<li><b>${esc(x['Tên gọi'])}</b><span>→ ${esc(x['Điểm rơi'])}</span><time>${short(x['Ngày tháng'])}</time></li>`).join('')}</ol>` : ''}\n    </section>`;\n  }\n  function swap(root, part, html) {\n    const old = root.querySelector(`[data-part=\"${part}\"]`);\n    const nu = frag(html);\n    if (nu && typeof nu.setAttribute === 'function') nu.setAttribute('data-swapped', '1');\n    if (old && nu) old.replaceWith(nu);\n    return nu;\n  }\n\n  function dockMark(sys, iconPath, inner, k, title, kit, tab) {\n    const el = frag(`<button type=\"button\" class=\"jp-dk\" data-sys=\"${esc(sys)}\" data-k=\"${esc(k || '')}\" title=\"${esc(title || '')}\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"square\" aria-hidden=\"true\">${iconPath}</svg>${inner}</button>`);\n    if (kit && typeof kit.open === 'function' && tab) el.addEventListener('click', () => kit.open(tab));\n    return el;\n  }\n\n  const BLOCK_META_ALIASES = new Map([\n    ['hạng mục', 'Hạng mục'], ['loại', 'Hạng mục'], ['loại hình', 'Hạng mục'], ['phân loại', 'Hạng mục'], ['mục', 'Hạng mục'], ['类别', 'Hạng mục'], ['类型', 'Hạng mục'],\n    ['tiêu đề', 'Tiêu đề'], ['chủ đề', 'Tiêu đề'], ['tên', 'Tiêu đề'], ['标题', 'Tiêu đề'],\n    ['nhân vật', 'Nhân vật'], ['tên nhân vật', 'Nhân vật'], ['人物', 'Nhân vật'],\n    ['xuất xứ', 'Xuất xứ'], ['nguồn', 'Xuất xứ'], ['nguồn gốc', 'Xuất xứ'], ['出处', 'Xuất xứ'],\n    ['giai đoạn', 'Giai đoạn'], ['màn', 'Giai đoạn'], ['阶段', 'Giai đoạn'],\n  ]);\n  const BLOCK_META_KEYS = new Set(['Hạng mục', 'Tiêu đề', 'Nhân vật', 'Xuất xứ', 'Giai đoạn', '类别', '类型', '标题', '人物', '出处', '阶段']);\n  function normBlockMetaKey(raw) {\n    const clean = String(raw || '').replace(/^[\\s*_【\\[]+|[\\s*_】\\]]+$/gu, '').trim().toLowerCase();\n    return BLOCK_META_ALIASES.get(clean) || '';\n  }\n  function stripMetaValWrap(v) {\n    let s = String(v || '').trim();\n    if (/^\\*{2}[^*]+\\*{2}$/u.test(s)) s = s.slice(2, -2).trim();\n    return s;\n  }\n  const SYS_CAT_CANON = new Map([\n    ['giao nhiệm vụ', 'Giao nhiệm vụ'],\n    ['hoàn thành nhiệm vụ', 'Hoàn thành nhiệm vụ'],\n    ['nhiệm vụ thất bại', 'Nhiệm vụ thất bại'],\n    ['nhập sổ phần thưởng', 'Nhập sổ phần thưởng'],\n    ['cảnh báo', 'Cảnh báo'],\n    ['nhắc nhở', 'Nhắc nhở'],\n  ]);\n  function canonSysCat(v) {\n    const k = String(v || '').replace(/^[\\s*_【\\[「『]+|[\\s*_】\\]」』]+$/gu, '').trim().toLowerCase();\n    return SYS_CAT_CANON.get(k) || '';\n  }\n  function parseBlock(inner) {\n    const lines = String(inner == null ? '' : inner)\n      .replace(/^\\n+|\\n+$/gu, '')\n      .split('\\n')\n      .flatMap((ln) => {\n        const t = ln.trim();\n        if (!t) return [ln];\n        const parts = t.split(/[ \\t]*[｜|][ \\t]*(?=(?:\\*{2}|【|\\[)?(?:Hạng\\s+mục|Tiêu\\s+đề|Nhân\\s+vật|Xuất\\s+xứ|Giai\\s+đoạn|Loại(?:\\s+hình)?|Phân\\s+loại|Chủ\\s+đề|标题|人物|出处|阶段)(?:\\*{2}|】|\\])?(?:[ \\t]*[｜|：:]|[ \\t]+))/iu);\n        return parts.length > 1 && /^(?:[-•*]+\\s+)?(?:\\*{2}|【|\\[)?(?:Hạng\\s+mục|Loại(?:\\s+hình)?|Phân\\s+loại|Tiêu\\s+đề|Chủ\\s+đề|Nhân\\s+vật|Xuất\\s+xứ|Giai\\s+đoạn|类别|类型|标题|人物|出处|阶段)/iu.test(parts[0]) ? parts : [ln];\n      });\n    const meta = {};\n    let i = 0;\n    for (; i < lines.length; i += 1) {\n      const rawLine = lines[i].trim();\n      if (!rawLine) continue;\n      let line = rawLine.replace(/^[-•*]+\\s+/u, '').trim();\n      if (/^\\*{2}[\\s\\S]+\\*{2}$/u.test(line)) line = line.slice(2, -2).trim();\n      let mk = '', mv = '';\n      const mSep = /^([^｜|:\\r\\n]{1,32}?)[\\t ]*[｜|：:][\\t ]*(?![/\\\\])(.*)$/u.exec(line);\n      if (mSep) {\n        mk = normBlockMetaKey(mSep[1]);\n        mv = mSep[2];\n      } else {\n        const mBr = /^(?:【([^】\\r\\n]{1,32})】|\\[([^\\]\\r\\n]{1,32})\\])[\\t ]*(?:[:：]\\s*)?(.*)$/u.exec(line);\n        if (mBr) {\n          mk = normBlockMetaKey(mBr[1] || mBr[2]);\n          mv = mBr[3];\n        } else {\n          const mSp = /^(\\*{2})?(Hạng\\s+mục|Tiêu\\s+đề|Xuất\\s+xứ|Giai\\s+đoạn|Loại(?:\\s+hình)?|Phân\\s+loại|Chủ\\s+đề|类别|类型|标题|出处|阶段)(?:\\*{2})?[\\t ]+(.+)$/iu.exec(line);\n          if (mSp) {\n            const cand = normBlockMetaKey(mSp[2]);\n            if (cand && !(cand in meta)) { mk = cand; mv = mSp[3]; }\n          } else if (!Object.keys(meta).length) {\n            const bareCat = canonSysCat(line);\n            if (bareCat) { mk = 'Hạng mục'; mv = bareCat; }\n          }\n        }\n      }\n      if (!mk) break;\n      meta[mk] = stripMetaValWrap(mv);\n    }\n    return { meta, body: lines.slice(i).join('\\n').trim() };\n  }\n\n  const systemBlock = {\n    render(seg, kit) {\n      const { meta, body } = parseBlock(seg.inner);\n      const attrsIn = (seg && seg.attrs) || {};\n      const st = kit && kit.env && kit.env.stat;\n      const G = (st && st['Bàn tay vàng']) || { \"Loại hình\": GF, \"Khẩu vị\": { \"Tên gọi\": INFO['Tên mặc định'] } };\n      const key = (INFO && INFO.key) || SYS_KEY[normGfId(G['Loại hình'])] || 'sim';\n      const tone = G['Khẩu vị'] || {};\n      const cat = meta['Hạng mục'] || meta['类别'] || attrsIn['hạng mục'] || attrsIn.cat || attrsIn.type || attrsIn.category || 'Nhắc nhở';\n      const title = meta['Tiêu đề'] || meta['标题'] || attrsIn['tiêu đề'] || attrsIn.title || '';\n      const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n      const attrs = {\n        class: 'sx qt-sx' + (t != null ? ' in' : ''),\n        'data-sys': key,\n        'data-cat': cat,\n        style: t != null ? { '--gf-t': `-${t.toFixed(2)}s` } : null,\n      };\n      const lines = body ? body.split('\\n').filter((l) => l.trim()) : [];\n      return kit.h('section', attrs,\n        kit.h('div', { class: 'sx-hd' },\n          kit.h('span', { class: 'sx-ding', text: key === 'chat' ? 'Thông báo nhóm' : 'Đinh' }),\n          kit.h('span', { class: 'sx-nm', text: tone['Tên gọi'] || G['Loại hình'] || 'Hệ thống' }),\n          kit.h('span', { class: 'sx-k', text: cat })),\n        title ? kit.h('h5', { class: 'qt-sx-t', text: title }) : null,\n        lines.map((l) => kit.h('div', { class: 'sx-line' }, kit.sub ? kit.sub(l) : l)));\n    },\n  };\n\n  const extraSysColor = INFO && INFO.key && !SYS_KEY[GF] && Array.isArray(INFO['Màu'])\n    ? `:is(.jp,.jp-dk,.sx)[data-sys=\"${String(INFO.key).replace(/[^a-z0-9-]/g, '')}\"]{--s1:${INFO['Màu'][0] || '#5FE3F0'};--s2:${INFO['Màu'][1] || '#04141c'};--sg:color-mix(in srgb,${INFO['Màu'][0] || '#5FE3F0'} 45%,transparent);--s3:${INFO['Màu'][2] || '#FFD36B'}}`\n    : '';\n\n  const CSS = `\n@property --qa{syntax:'<angle>';inherits:false;initial-value:0deg}\n@keyframes qyHue{to{--qa:360deg}}\n@keyframes qyShine{0%{background-position:130% 0}55%,100%{background-position:-130% 0}}\n@keyframes sxBlink{50%{opacity:0}}\n@keyframes sxIn{from{opacity:0;transform:translateY(8px)}}\n@keyframes sxScan{to{top:110%}}\n@keyframes sxGlitch{0%{opacity:0;clip-path:inset(40% 0 52% 0);transform:translateX(-6px)}20%{opacity:1;clip-path:inset(10% 0 70% 0);transform:translateX(5px)}40%{clip-path:inset(60% 0 10% 0);transform:translateX(-3px)}60%{clip-path:inset(0 0 30% 0)}80%,100%{clip-path:inset(0);transform:none}}\n@keyframes sxFlowY{to{background-position:0 14px}}\n@keyframes sxRoll{from{transform:translateY(70%);opacity:0}}\n@keyframes sxTurn{to{transform:rotate(405deg)}}\n@keyframes sxStamp{0%{transform:rotate(-10deg) scale(2.4);opacity:0}60%{transform:rotate(-10deg) scale(.92);opacity:1}100%{transform:rotate(-10deg) scale(1)}}\n@keyframes sxSweep{40%,100%{transform:translateX(100%)}}\n@keyframes jpRise{from{opacity:0;transform:translateY(10px)}}\n@keyframes jpPulse{50%{opacity:.2}}\n@keyframes jpDrop{0%{opacity:0;transform:translateY(-16px) scale(1.04);filter:brightness(2.2)}60%{opacity:1}100%{filter:none}}\n@keyframes jpToast{0%{opacity:0;transform:translate(-50%,10px)}12%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}\n@keyframes jpSpin{to{transform:rotate(360deg)}}\n\n:is(.jp,.jp-dk,.sx)[data-sys=\"sim\"]{--s1:#5FE3F0;--s2:#04141c;--sg:rgba(95,227,240,.45);--s3:#FF4D6A}\n:is(.jp,.jp-dk,.sx)[data-sys=\"pts\"]{--s1:#4C9BFF;--s2:#030b1c;--sg:rgba(76,155,255,.45);--s3:#9FF3FF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"hero\"]{--s1:#B994FF;--s2:#0b0718;--sg:rgba(185,148,255,.45);--s3:#FFD36B}\n:is(.jp,.jp-dk,.sx)[data-sys=\"sign\"]{--s1:#E6B562;--s2:#140c04;--sg:rgba(230,181,98,.45);--s3:#FFF0C2}\n:is(.jp,.jp-dk,.sx)[data-sys=\"gacha\"]{--s1:#FFB341;--s2:#0d0a12;--sg:rgba(255,179,65,.42);--s3:#D96BFF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"chat\"]{--s1:#7CF5C8;--s2:#061412;--sg:rgba(124,245,200,.4);--s3:#D8C39A}\n${extraSysColor}\n\n#dl-root .jp :is([data-tier=\"Trắng\"],[data-tier=\"白\"]){--c1:#F4F1EA;--c2:#A9A291;--cg:rgba(244,241,234,.28)}\n#dl-root .jp :is([data-tier=\"Vàng\"],[data-tier=\"黄\"]){--c1:#FFF066;--c2:#C9A818;--cg:rgba(255,240,102,.38)}\n#dl-root .jp :is([data-tier=\"Tím\"],[data-tier=\"紫\"]){--c1:#C3A2F2;--c2:#4E2585;--cg:rgba(176,138,224,.44)}\n#dl-root .jp :is([data-tier=\"Đỏ\"],[data-tier=\"红\"]){--c1:#F0565E;--c2:#7A111B;--cg:rgba(224,71,79,.5)}\n#dl-root .jp :is([data-tier=\"Kim\"],[data-tier=\"金\"]){--c1:#FFAE34;--c2:#9E5608;--cg:rgba(255,174,52,.55)}\n#dl-root .jp :is([data-tier=\"Thải\"],[data-tier=\"彩\"]){--c1:#7CE8FF;--c2:#C97BFF;--cg:rgba(124,232,255,.48);--rb:linear-gradient(98deg,#FF6B8B 0%,#FFB84D 24%,#5CE6A0 50%,#4DC9FF 76%,#C97BFF 100%);--rb-tx:linear-gradient(95deg,#FF85A1 0%,#FFD166 26%,#6FF2B3 52%,#66D9FF 78%,#D896FF 100%)}\n#dl-root .jp :is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){--c1:#FF8AD8;--c2:#9B5DE5;--cg:rgba(255,138,216,.42);--rb:linear-gradient(98deg,#FF7EB3 0%,#FFB86C 52%,#C98BFF 100%);--rb-tx:linear-gradient(95deg,#FF94C2 0%,#FFD08A 52%,#D8A6FF 100%)}\n#dl-root .jp :is([data-tier=\"Ách\"],[data-tier=\"厄\"]){--c1:#A49FB1;--c2:#0A090D;--cg:rgba(0,0,0,.9)}\n#dl-root .jp :is([data-tier=\"Tuyệt\"],[data-tier=\"绝\"]){--c1:#E0263B;--c2:#060509;--cg:rgba(150,10,26,.6)}\n\n#dl-root .jp{--tx:#E8ECF2;--tx2:#A9B0BF;--tx3:#687084;--ln:color-mix(in srgb,var(--s1) 16%,transparent);--ln2:color-mix(in srgb,var(--s1) 32%,transparent);--ok:#7BE0A6;--bad:#FF7A86;--warn:#FFC15A;--serif:\"Playfair Display\",\"Noto Serif\",Georgia,serif;--sans:\"Be Vietnam Pro\",\"Inter\",system-ui,-apple-system,sans-serif;--mono:\"JetBrains Mono\",\"Cascadia Mono\",Consolas,ui-monospace,monospace;--ease:cubic-bezier(.2,.7,.2,1);--snap:cubic-bezier(.7,0,.2,1);container:jp/inline-size;position:relative;isolation:isolate;min-height:100%;color:var(--tx);background:var(--s2);font:13.5px/1.65 var(--sans);overflow-x:clip;border:1px solid var(--ln)}\n#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after{box-sizing:border-box}\n#dl-root .jp button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}\n#dl-root .jp :focus-visible{outline:1px solid var(--s1);outline-offset:2px}\n#dl-root .jp p{margin:0}#dl-root .jp h4,#dl-root .jp h5{margin:0}\n#dl-root .jp.jp-in>:not([data-swapped]){animation:jpRise .55s var(--ease) both;animation-delay:calc(var(--i,0) * 60ms)}\n\n#dl-root .jp-lock{padding:8px 16px;font:600 12px/1.5 var(--sans);color:var(--warn);background:rgba(255,193,90,.09);border-bottom:1px solid rgba(255,193,90,.28)}\n#dl-root .jp-caveat{padding:10px 20px 14px;font:11.5px/1.55 var(--sans);color:var(--tx3);border-top:1px solid var(--ln)}\n\n#dl-root .jp-hd{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:18px 20px 16px;border-bottom:1px solid var(--ln);overflow:hidden}\n#dl-root .jp-hd::before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 140% at 0% 0%,color-mix(in srgb,var(--s1) 18%,transparent),transparent 60%)}\n#dl-root .jp-mark{grid-row:span 2;width:54px;height:54px;color:var(--s1);filter:drop-shadow(0 0 10px var(--sg))}\n#dl-root .jp-mark svg{width:100%;height:100%;overflow:visible}\n#dl-root .jp-nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;min-width:0}\n#dl-root .jp-nm b{font:900 22px/1.1 var(--serif);letter-spacing:.08em;color:#fff;text-shadow:0 0 18px var(--sg)}\n#dl-root .jp-nm span{font:600 10.5px/1 var(--mono);letter-spacing:.12em;color:color-mix(in srgb,var(--s1) 75%,#fff)}\n#dl-root .jp .jp-tone-btn{padding:2px 8px;font:600 11px/1.5 var(--sans);color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 8%,transparent)}\n#dl-root .jp .jp-tone-btn:hover:not([disabled]){border-color:var(--s1)}\n#dl-root .jp .jp-tone-btn[disabled]{opacity:.38;cursor:not-allowed}\n#dl-root .jp-say{grid-column:2/4;min-height:1.65em;color:var(--tx2);font-size:13px}\n#dl-root .jp-say q{quotes:\"\\u201c\" \"\\u201d\";color:var(--tx)}\n#dl-root .jp-say .cur{display:inline-block;width:.45em;height:1em;margin-left:2px;vertical-align:-.12em;background:var(--s1);animation:sxBlink 1s steps(1) infinite}\n#dl-root .jp-hs{grid-row:1;grid-column:3;display:flex;gap:18px}\n#dl-root .jp-hs div{text-align:right}\n#dl-root .jp-hs b{display:block;font:700 22px/1 var(--mono);color:var(--s1);text-shadow:0 0 12px var(--sg);font-variant-numeric:tabular-nums}\n#dl-root .jp-hs b small{font-size:12px;color:var(--tx3);margin-left:2px}\n#dl-root .jp-hs span{font:600 10px/1.9 var(--mono);letter-spacing:.12em;color:var(--tx3)}\n\n#dl-root .jp-tone{padding:12px 20px 14px;background:rgba(0,0,0,.32);border-bottom:1px solid var(--ln)}\n#dl-root .jp-tone-in{display:flex;flex-direction:column;gap:10px}\n#dl-root .jp-tone-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#dl-root .jp-tone label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--tx2)}\n#dl-root .jp-tone input,#dl-root .jp-tone textarea{width:100%;padding:7px 10px;font:13px/1.5 var(--sans);color:var(--tx);background:#05060a;border:1px solid var(--ln2);outline:none;border-radius:0}\n#dl-root .jp-tone input:focus,#dl-root .jp-tone textarea:focus{border-color:var(--s1)}\n#dl-root .jp-tone-pre{display:flex;flex-wrap:wrap;gap:6px}\n#dl-root .jp .jp-tone-pre button{padding:4px 10px;font:600 12px/1.4 var(--serif);color:var(--tx2);border:1px solid var(--ln2);background:rgba(255,255,255,.02)}\n#dl-root .jp .jp-tone-pre button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1);border-color:var(--s1)}\n#dl-root .jp-tone-acts{display:flex;justify-content:flex-end;gap:8px}\n#dl-root .jp .jp-tone-acts .jp-btn{min-height:34px;padding:0 14px;font-size:12px}\n\n#dl-root .jp-sec{position:relative;padding:16px 20px}\n#dl-root .jp-sec+.jp-sec{border-top:1px solid var(--ln)}\n#dl-root .jp-st{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:700 11px/1 var(--mono);letter-spacing:.18em;color:color-mix(in srgb,var(--s1) 80%,#fff)}\n#dl-root .jp-st::before{content:\"\";width:14px;height:2px;background:var(--s1);box-shadow:0 0 6px var(--s1)}\n#dl-root .jp-st::after{content:\"\";flex:1;height:1px;background:linear-gradient(90deg,var(--ln2),transparent)}\n#dl-root .jp-st em{order:2;font-style:normal;font-weight:500;letter-spacing:.08em;color:var(--tx3)}\n#dl-root .jp-none{color:var(--tx3);font-size:12.5px}\n\n#dl-root .jp .jp-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 18px;font:700 13px/1 var(--serif);letter-spacing:.12em;color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 6%,transparent);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);transition:background .25s,border-color .25s,color .25s,transform .15s}\n#dl-root .jp .jp-btn:hover:not([disabled]){border-color:var(--s1);background:color-mix(in srgb,var(--s1) 14%,transparent)}\n#dl-root .jp .jp-btn:active:not([disabled]){transform:translateY(1px)}\n#dl-root .jp .jp-btn.pri{color:var(--s2);background:linear-gradient(100deg,color-mix(in srgb,var(--s1) 80%,#fff),var(--s1));border-color:transparent;box-shadow:0 0 18px var(--sg)}\n#dl-root .jp .jp-btn[disabled]{opacity:.38;cursor:not-allowed;filter:saturate(.3)}\n#dl-root .jp .jp-btn svg{width:15px;height:15px}\n#dl-root .jp .jp-seg{display:inline-flex;border:1px solid var(--ln2)}\n#dl-root .jp .jp-seg button{padding:7px 14px;font:600 12px/1 var(--serif);letter-spacing:.1em;color:var(--tx2);transition:background .25s,color .25s}\n#dl-root .jp .jp-seg button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1)}\n#dl-root .jp-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;font:600 11px/1.5 var(--mono);letter-spacing:.06em;color:var(--tx2);border:1px solid var(--ln2)}\n#dl-root .jp-chip[data-tier]{color:var(--c1);border-color:color-mix(in srgb,var(--c1) 45%,transparent);background:color-mix(in srgb,var(--c1) 8%,transparent)}\n#dl-root .jp-chip:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(98deg,rgba(255,107,139,.15),rgba(255,184,77,.12) 25%,rgba(92,230,160,.12) 50%,rgba(77,201,255,.15) 75%,rgba(201,123,255,.17));color:#8BE9FF;font-weight:700}\n#dl-root .jp-chip:is([data-tier=\"Thải\"],[data-tier=\"彩\"])>span{display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}\n#dl-root .jp-chip:is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(98deg,rgba(255,126,179,.15),rgba(255,184,108,.12) 52%,rgba(201,139,255,.16));color:#FF94C2;font-weight:700}\n#dl-root .jp-chip:is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"])>span{display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}\n\n#dl-root .jp-tks{display:grid;gap:8px}\n#dl-root .jp-tk{--kc:var(--tx3);position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);background:rgba(255,255,255,.025);border:1px solid var(--ln);overflow:hidden;transition:border-color .3s,background .3s}\n#dl-root .jp-tk:is([data-c=\"Chính tuyến\"],[data-c=\"主线\"]){--kc:var(--s1)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]){--kc:#FF9A3D}\n#dl-root .jp-tk:hover{border-color:var(--ln2);background:rgba(255,255,255,.04)}\n#dl-root .jp-tk-k{display:grid;place-items:center;writing-mode:vertical-rl;font:800 10.5px/1 var(--serif);letter-spacing:.12em;color:var(--s2);background:var(--kc)}\n#dl-root .jp-tk:is([data-c=\"Thường nhật\"],[data-c=\"日常\"]) .jp-tk-k{color:var(--tx2);background:rgba(255,255,255,.06)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]) .jp-tk-k{background:repeating-linear-gradient(-45deg,#FF9A3D 0 6px,#E07A1C 6px 12px)}\n#dl-root .jp-tk-b{padding:9px 12px 10px;min-width:0}\n#dl-root .jp-tk-t{display:flex;align-items:baseline;gap:10px}\n#dl-root .jp-tk-t b{font:700 14px/1.4 var(--serif);letter-spacing:.04em}\n#dl-root .jp-tk-t time{margin-left:auto;flex:none;font:600 11px/1 var(--mono);color:var(--tx3)}\n#dl-root .jp-tk-t time[data-k=\"soon\"]{color:var(--warn)}\n#dl-root .jp-tk-c{margin-top:3px;color:var(--tx2);font-size:12.5px}\n#dl-root .jp-tk-f{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:7px;font-size:11.5px;color:var(--tx3)}\n#dl-root .jp-tk-f .g{color:var(--tx)}#dl-root .jp-tk-f .g[data-tier]{color:var(--c1)}#dl-root .jp-tk-f .g:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-weight:700}#dl-root .jp-tk-f .g::before{content:\"Thưởng \";color:var(--kc);-webkit-text-fill-color:var(--kc);font-family:var(--mono)}\n#dl-root .jp-tk-f .l::before{content:\"Phạt \";color:var(--bad);font-family:var(--mono)}\n#dl-root .jp-tk-del{margin-left:auto;display:inline-flex;align-items:center;gap:4px}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"],[data-s=\"Đã thất bại\"],[data-s=\"已失败\"]){opacity:.55}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ok) 70%,transparent)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:var(--bad)}\n#dl-root .jp-tk-stamp{position:absolute;right:12px;bottom:6px;padding:1px 6px;font:900 13px/1.3 var(--serif);letter-spacing:.15em;border:2px solid;transform:rotate(-8deg);opacity:.9}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-stamp{color:var(--ok)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-stamp{color:var(--bad)}\n\n#dl-root .jp-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:8px}\n#dl-root .jp-rw{position:relative;padding:10px 12px 10px 15px;border:1px solid color-mix(in srgb,var(--c1,#888) 30%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c1,#888) 13%,transparent),transparent 70%),rgba(0,0,0,.25);overflow:hidden}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(100deg,rgba(255,107,139,.11),rgba(77,201,255,.10) 42%,rgba(201,123,255,.11) 70%,transparent 88%),rgba(0,0,0,.28)}\n#dl-root .jp-rw::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c1,#888);box-shadow:0 0 10px var(--c1,#888)}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::before{background:linear-gradient(180deg,#FF6B8B,#FFB84D,#5CE6A0,#4DC9FF,#C97BFF);box-shadow:0 0 10px rgba(124,232,255,.55)}\n#dl-root .jp-rw:is([data-tier=\"Kim\"],[data-tier=\"金\"])::after,#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::after{content:\"\";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,240,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:qyShine 4.4s var(--ease) infinite;pointer-events:none}\n#dl-root .jp-rw-h{display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap}\n#dl-root .jp-rw-h b{font:700 14.5px/1.35 var(--serif);color:#fff;flex:1 1 8em;min-width:0;overflow-wrap:anywhere}\n#dl-root .jp-rw-t{flex:none;padding:1px 5px;font:800 10.5px/1.4 var(--mono);color:#0b0c10;background:var(--c1,#888)}\n#dl-root :is([data-tier=\"Thải\"],[data-tier=\"彩\"],[data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]) .jp-rw-t,#dl-root .jp-rw-t:is([data-tier=\"Thải\"],[data-tier=\"彩\"],[data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){background:var(--rb);color:#0b0c10}\n#dl-root .jp-rw-x{margin-left:auto;flex:none;padding:1px 6px;font:700 10.5px/1.4 var(--mono);letter-spacing:.06em;color:var(--s3);border:1px solid color-mix(in srgb,var(--s3) 55%,transparent);text-shadow:0 0 6px var(--s3)}\n#dl-root .jp-rw p{margin-top:4px;color:var(--tx2);font-size:12px}\n#dl-root .jp-rw-f{display:flex;align-items:center;gap:10px;margin-top:7px;font:600 10.5px/1 var(--mono);color:var(--tx3);letter-spacing:.05em;flex-wrap:wrap}\n#dl-root .jp-rw-f .to{color:var(--tx)}#dl-root .jp-rw-f .to::before{content:\"→ \";color:var(--c1,#888)}\n#dl-root .jp-rw-f .wait{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:var(--warn)}\n#dl-root .jp-rw-f .wait::before{content:\"\";width:5px;height:5px;background:var(--warn);animation:jpPulse 1.4s ease-in-out infinite}\n#dl-root .jp-rw-drop{margin-left:4px;padding:2px 8px;border:1px solid rgba(255,110,120,.42);border-radius:999px;background:rgba(255,90,95,.1);color:#ff9aa2;font:600 10.5px/1.35 var(--mono);cursor:pointer;transition:background .15s,border-color .15s,color .15s}\n#dl-root .jp-rw-drop:hover:not([disabled]){background:rgba(255,90,95,.24);border-color:rgba(255,110,120,.78);color:#ffd6da}\n#dl-root .jp-rw-drop[disabled]{opacity:.45;cursor:not-allowed}\n#dl-root .jp-rw.new{animation:jpDrop .7s var(--snap) both}\n#dl-root .jp-log{display:grid;gap:4px;margin-top:10px;padding:0;margin-bottom:0;font-size:12px;color:var(--tx3)}\n#dl-root .jp-log li{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;list-style:none}\n#dl-root .jp-log b{font-weight:500;color:var(--tx2);min-width:0;overflow-wrap:anywhere}#dl-root .jp-log time{margin-left:auto;font-family:var(--mono);white-space:nowrap;flex:none}\n\n#dl-root .jp-toast{position:absolute;left:50%;bottom:14px;z-index:30;max-width:calc(100% - 32px);padding:9px 16px;font:600 13px/1.4 var(--serif);letter-spacing:.04em;color:var(--s2);background:var(--s1);box-shadow:0 0 24px var(--sg);transform:translateX(-50%);animation:jpToast 2.6s var(--ease) both;pointer-events:none}\n#dl-root .jp-spark{position:absolute;z-index:25;width:4px;height:4px;background:var(--c,#fff);box-shadow:0 0 6px var(--c,#fff);pointer-events:none}\n\n#dl-root .jp-dk{display:inline-flex;align-items:center;gap:5px;padding:2px 6px;font:700 12px/1 ui-monospace,Consolas,monospace;color:var(--s1);font-variant-numeric:tabular-nums;background:transparent;border:0;cursor:pointer;white-space:nowrap}\n#dl-root .jp-dk svg{width:15px;height:15px;flex:none;filter:drop-shadow(0 0 4px var(--sg))}\n#dl-root .jp-dk small{font-weight:500;color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"dim\"]{color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"hot\"] svg{animation:jpPulse 1.6s ease-in-out infinite}\n#dl-root .jp-dk .dot{width:6px;height:6px;background:var(--s3);box-shadow:0 0 6px var(--s3)}\n\n[data-dlp-theme] .sx{position:relative;max-width:640px;margin:16px auto;padding:14px 18px 16px;font:14.5px/1.75 var(--dlp-sans,system-ui,sans-serif);color:#E8ECF2;background:var(--s2);border:1px solid color-mix(in srgb,var(--s1) 45%,transparent);isolation:isolate;overflow:hidden;--dlp-on:#E8ECF2;--dlp-on2:#A9B0BF}\n[data-dlp-theme] .sx-hd{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-bottom:8px}\n[data-dlp-theme] .sx-ding{font:900 15px/1 var(--dlp-serif,serif);letter-spacing:.18em;color:var(--s1);white-space:nowrap;flex:none}\n[data-dlp-theme] .sx-nm{font:700 13px/1.3 var(--dlp-serif,serif);letter-spacing:.12em;color:#fff;min-width:0;overflow-wrap:anywhere}\n[data-dlp-theme] .sx-k{margin-left:auto;padding:4px 8px;font:600 11px/1 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--s2);background:var(--s1);white-space:nowrap;flex:none}\n[data-dlp-theme] .qt-sx-t{margin:0 0 4px;font:800 15px/1.4 var(--dlp-serif,serif);letter-spacing:.06em;color:#fff}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Cảnh báo\"],[data-cat=\"警告\"]) .sx-k{background:#FF7A86!important;color:#1a0508!important}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Nhiệm vụ thất bại\"],[data-cat=\"任务失败\"]) .sx-k{background:#6f7689!important;color:#fff!important}\n[data-dlp-theme] .sx-line{margin:5px 0 0;min-height:1.5em}[data-dlp-theme] .sx-line > p{margin:0}[data-dlp-theme] .sx-line > p.dlp-lead::first-letter{font-family:inherit;font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;padding-right:0}\n[data-dlp-theme] .sx.in{animation:sxIn .7s var(--gf-t,0s) cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"sim\"]{background:linear-gradient(180deg,rgba(8,40,52,.9),rgba(3,16,22,.94)),var(--s2);border-color:rgba(95,227,240,.55);box-shadow:0 0 24px rgba(95,227,240,.16),inset 0 0 30px rgba(95,227,240,.08)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::before{content:\"\";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,rgba(95,227,240,.06) 0 1px,transparent 1px 3px)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::after{content:\"\";position:absolute;left:0;right:0;top:-30%;height:30%;background:linear-gradient(180deg,transparent,rgba(95,227,240,.14),transparent);animation:sxScan 3.2s linear infinite;pointer-events:none}\n[data-dlp-theme] .sx[data-sys=\"sim\"] .sx-nm::before{content:\"◇ \";color:var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"sim\"].in{animation:sxGlitch .6s var(--gf-t,0s) steps(6) both}\n[data-dlp-theme] .sx[data-sys=\"pts\"]{padding-left:26px;background:linear-gradient(100deg,rgba(10,36,84,.95),rgba(3,11,28,.96));border-color:rgba(76,155,255,.5);font-family:ui-monospace,Consolas,monospace;font-size:13.5px}\n[data-dlp-theme] .sx[data-sys=\"pts\"]::before{content:\"\";position:absolute;left:9px;top:12px;bottom:12px;width:4px;background:repeating-linear-gradient(180deg,var(--s1) 0 3px,transparent 3px 7px);opacity:.7;animation:sxFlowY 1.2s linear infinite}\n[data-dlp-theme] .sx[data-sys=\"pts\"] .sx-ding{font-family:ui-monospace,Consolas,monospace;letter-spacing:.08em}\n[data-dlp-theme] .sx[data-sys=\"hero\"]{background:radial-gradient(60% 90% at 85% 0%,rgba(185,148,255,.28),transparent 70%),radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1px 1px at 70% 60%,#fff6,transparent),radial-gradient(1px 1px at 40% 80%,#fff7,transparent),linear-gradient(180deg,#120b26,#07040f);border:1px solid rgba(255,211,107,.45);border-top:2px solid var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-ding{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-k{background:linear-gradient(90deg,var(--s3),var(--s1))}\n[data-dlp-theme] .sx[data-sys=\"hero\"]::after{content:\"\";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border:1px solid rgba(255,211,107,.25);transform:rotate(45deg);box-shadow:0 0 0 10px rgba(185,148,255,.06),0 0 0 22px rgba(185,148,255,.04);animation:sxTurn 18s linear infinite;z-index:-1}\n[data-dlp-theme] .sx[data-sys=\"sign\"]{background:linear-gradient(135deg,rgba(230,181,98,.10),transparent 40%),linear-gradient(180deg,#24160a,#130b04);border:1px solid #8a6328;box-shadow:inset 0 0 0 3px #130b04,inset 0 0 0 4px rgba(230,181,98,.5)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-ding,[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-nm{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-k{color:#2a1808;background:linear-gradient(180deg,#F4D28E,#B9852F)}\n[data-dlp-theme] .sx[data-sys=\"sign\"]::after{content:\"KÝ\";position:absolute;right:14px;bottom:10px;z-index:-1;display:grid;place-items:center;width:46px;height:46px;font:900 20px/1 var(--dlp-serif,serif);color:rgba(230,181,98,.22);border:2px solid rgba(230,181,98,.22);transform:rotate(-10deg)}\n[data-dlp-theme] .sx[data-sys=\"sign\"].in::after{animation:sxStamp .7s .25s cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]{padding-top:18px;background:linear-gradient(180deg,#1a1222,#0b0810);border-color:rgba(255,179,65,.4)}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#F4F1EA 0 16.6%,#FFF066 0 33.3%,#C3A2F2 0 50%,#F0565E 0 66.6%,#FFAE34 0 83.3%,#FF6B8B 83.3%,#FFB84D 87.5%,#5CE6A0 91.6%,#4DC9FF 95.8%,#C97BFF 100%)}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,transparent 35%,rgba(255,236,190,.12),transparent 65%);transform:translateX(-100%);animation:sxSweep 3.4s cubic-bezier(.2,.7,.2,1) infinite}\n[data-dlp-theme] .sx[data-sys=\"chat\"]{background:linear-gradient(180deg,#0c201d,#061210);border-color:rgba(124,245,200,.4);border-left:3px solid var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"chat\"] .sx-ding{font-size:13px;letter-spacing:.08em}\n\n#dl-root .ch-pk-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}\n#dl-root .ch-pk-hd .jp-st{margin-bottom:0}\n#dl-root .ch-red-btn{background:linear-gradient(135deg,#d93b44,#9e1b24)!important;border-color:#f2ce6b!important;color:#fff6dc!important}\n#dl-root .ch-send{margin-bottom:14px;padding:12px 14px;border:1px solid rgba(242,206,107,.42);background:linear-gradient(170deg,rgba(54,14,20,.65),rgba(12,10,14,.92))}\n#dl-root .ch-send-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}\n#dl-root .ch-stab{padding:5px 11px;font:700 12px/1.2 var(--serif);color:var(--tx2);background:rgba(255,255,255,.04);border:1px solid var(--ln2);cursor:pointer}\n#dl-root .ch-stab small{font:600 10.5px/1 var(--mono);color:var(--tx3)}\n#dl-root .ch-stab.on{color:#220a0d;background:#F2CE6B;border-color:#F2CE6B}\n#dl-root .ch-stab.on small{color:#4a1a1f}\n#dl-root .ch-send-body{display:grid;gap:9px}\n#dl-root .ch-srow{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}\n#dl-root .ch-sf{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--tx2)}\n#dl-root .ch-sf select,#dl-root .ch-sf input{height:34px;padding:0 9px;font:13px/1.3 var(--sans,sans-serif);color:#fff;background:#0a0d12;border:1px solid var(--ln2)}\n#dl-root .ch-sdesc{margin:0;padding:6px 9px;font-size:12px;line-height:1.5;color:#f3dfb6;background:rgba(242,206,107,.07);border-left:2px solid #F2CE6B}\n#dl-root .ch-sheavy{display:flex;align-items:flex-start;gap:7px;padding:6px 9px;font-size:12px;line-height:1.45;color:#ffb4bc;background:rgba(217,59,68,.12);border:1px solid rgba(217,59,68,.4);cursor:pointer}\n#dl-root .ch-sact{display:flex;gap:8px;margin-top:2px}\n#dl-root .ch-sent-list{margin-top:12px;padding-top:10px;border-top:1px dashed var(--ln2)}\n#dl-root .ch-sent-list h6{margin:0 0 6px;font:700 11.5px/1.2 var(--mono);letter-spacing:.16em;color:var(--tx3)}\n#dl-root .ch-sent-list ul{display:grid;gap:5px;margin:0;padding:0;list-style:none}\n#dl-root .ch-sent-list li{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;padding:6px 9px;font-size:12px;background:rgba(217,59,68,.08);border-left:2px solid #F2CE6B}\n#dl-root .ch-sent-list li b{color:#ffe7a8;font-family:var(--serif)}\n#dl-root .ch-sent-list li span{color:var(--tx2);font-size:11.5px}\n#dl-root .ch-sent-list li small{flex:1 1 100%;color:var(--tx3);font-size:11px}\n@container jp (max-width:560px){\n  #dl-root .jp-hd{grid-template-columns:auto minmax(0,1fr);padding:14px 16px 12px}\n  #dl-root .jp-hs{grid-column:1/-1;grid-row:auto;justify-content:flex-start;gap:22px;padding-top:6px}\n  #dl-root .jp-hs div{text-align:left}\n  #dl-root .jp-say{grid-column:1/-1}\n  #dl-root .jp-mark{width:44px;height:44px;grid-row:span 1}\n  #dl-root .jp-nm b{font-size:19px}\n  #dl-root .jp-sec{padding:12px}\n  #dl-root .jp-lg{grid-template-columns:1fr}\n  #dl-root .jp-st{flex-wrap:wrap;row-gap:5px;white-space:nowrap}\n  #dl-root .jp-st em{order:3;flex:1 0 100%;padding-left:24px;font-size:10px;letter-spacing:.06em;white-space:normal}\n  #dl-root .jp-tone-row{grid-template-columns:1fr}\n}\n#dl-root[data-motion=\"off\"] .jp *,#dl-root[data-motion=\"off\"] .jp *::before,#dl-root[data-motion=\"off\"] .jp *::after,#dl-root[data-motion=\"off\"] .jp-dk svg,[data-dlp-motion=\"off\"] .sx,[data-dlp-motion=\"off\"] .sx *,[data-dlp-motion=\"off\"] .sx::before,[data-dlp-motion=\"off\"] .sx::after{animation:none!important;transition:none!important}\n#dl-root[data-motion=\"reduced\"] .jp-rw::after,#dl-root[data-motion=\"reduced\"] .jp-say .cur,#dl-root[data-motion=\"reduced\"] .jp-dk[data-k=\"hot\"] svg,[data-dlp-motion=\"reduced\"] .sx::before,[data-dlp-motion=\"reduced\"] .sx::after{animation:none!important}\n@media (prefers-reduced-motion:reduce){#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after,#dl-root .jp-dk svg,[data-dlp-theme] .sx,[data-dlp-theme] .sx *,[data-dlp-theme] .sx::before,[data-dlp-theme] .sx::after{animation:none!important;transition:none!important}}\n`;\n  return {\n    GF, INFO, BRIDGE, CSS, TIER, esc, gfOf, mine, dayNo: dayNoText, daysTo, short, year, tierIn,\n    motionOf, still, frag, typeIn, roll, burst, toast, disabled, act, syncBar,\n    lockBanner, caveat, head, bindToneEditor, tasks, rewardCard, ledger, swap, dockMark,\n    parseBlock, systemBlock,\n  };\n}\n\n\nfunction DLGF_PAGE_6(GF, INFO, BRIDGE, U) {\n  const iconPath = '<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9.5h8M8 12.5h5\"/>';\n  const mark = `<svg viewBox=\"-30 -30 60 60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\">\n    <path d=\"M-22-18h34v24h-18l-10 8v-8h-6z\"/><path d=\"M-6-6h34v24h-6v8l-10-8h-18z\" opacity=\".55\"/>\n    <circle cx=\"-12\" cy=\"-6\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"-5\" cy=\"-6\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"2\" cy=\"-6\" r=\"1.6\" fill=\"currentColor\"/>\n  </svg>`;\n  const ERA = { 'Đấu 1': 'Giấy da', 'Đấu 2': 'Khắc văn Hồn đạo', 'Thần Giới': 'Thần Giới', 'Đấu 3': 'Toàn tức' };\n  const ERA_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normEra = (e) => ERA_ALIAS[e] || e || 'Đấu 1';\n\n  const SEAL = {\n    'Vũ Hồn Điện': { c1: '#F2CE6B', c2: '#2a1838', svg: '<path d=\"M0-13v26M-5-7h10\" stroke-width=\"2\"/><path d=\"M-3-4C-10-8-14-4-15 2c4-2 7-2 9 0M3-4C10-8 14-4 15 2c-4-2-7-2-9 0\" stroke-width=\"1.3\"/>' },\n    'Sử Lai Khắc': { c1: '#7CF5C8', c2: '#0c2a22', svg: Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 - Math.PI / 2; return `<circle cx=\"${(Math.cos(a) * 9).toFixed(1)}\" cy=\"${(Math.sin(a) * 9).toFixed(1)}\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>`; }).join('') + '<circle r=\"4\" stroke-width=\"1.4\"/>' },\n    'Đường Môn': { c1: '#9FB4FF', c2: '#141a33', svg: '<path d=\"M0-13L3-3 13 0 3 3 0 13-3 3-13 0-3-3Z\" stroke-width=\"1.3\"/><circle r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>' },\n    'Thiên Đấu Hoàng Thất': { c1: '#E8C670', c2: '#241c0d', svg: '<path d=\"M-11 8L-13-5-5 1 0-10 5 1 13-5 11 8Z\" stroke-width=\"1.4\"/><path d=\"M-11 11h22\" stroke-width=\"1.4\"/>' },\n    'Tinh La Hoàng Thất': { c1: '#D8B4E2', c2: '#201228', svg: '<polygon points=\"0,-13 4,-4 13,-4 6,2 9,12 0,6 -9,12 -6,2 -13,-4 -4,-4\" stroke-width=\"1.3\"/>' },\n    'Truyền Linh Tháp': { c1: '#6FE8F5', c2: '#0b242c', svg: '<path d=\"M0-13L8-3H-8Z M-10 3H10 M-7 3L-9 11H9L7 3\" stroke-width=\"1.4\"/>' },\n    'Bản Thể Tông': { c1: '#F0A868', c2: '#29170b', svg: '<polygon points=\"0,-13 11,-6 11,6 0,13 -11,6 -11,-6\" stroke-width=\"1.5\"/><circle r=\"4\" stroke-width=\"1.4\"/>' },\n    'Thánh Linh Giáo': { c1: '#C98AE8', c2: '#1f0e29', svg: '<path d=\"M6-11A12 12 0 1 0 6 11A9 9 0 1 1 6-11Z\" stroke-width=\"1.4\"/><circle cx=\"-4\" cy=\"0\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/>' },\n    'Thần Giới': { c1: '#F5DF8E', c2: '#1e1a0c', svg: '<circle r=\"6\" stroke-width=\"1.4\"/><path d=\"M0-14v4M0 10v4M-14 0h4M10 0h4M-10-10l3 3M7 7l3 3M10-10l-3 3M-7 7l-3 3\" stroke-width=\"1.3\"/>' },\n    'Tán tu': { c1: '#C8C2B0', c2: '#1d1c19', svg: '<path d=\"M-11 4a5 5 0 0 1 1-10 6 6 0 0 1 11-1 4 4 0 0 1 1 8H-11Z\" stroke-width=\"1.4\"/>' },\n  };\n  const SEAL_ALIAS = {\n    '武魂殿': 'Vũ Hồn Điện',\n    '史莱克': 'Sử Lai Khắc',\n    '唐门': 'Đường Môn',\n    '天斗皇室': 'Thiên Đấu Hoàng Thất',\n    '星罗皇室': 'Tinh La Hoàng Thất',\n    '传灵塔': 'Truyền Linh Tháp',\n    '本体宗': 'Bản Thể Tông',\n    '圣灵教': 'Thánh Linh Giáo',\n    '神界': 'Thần Giới',\n    '散修': 'Tán tu',\n  };\n  const TIER_ALIAS = { '白': 'Trắng', '黄': 'Vàng', '紫': 'Tím', '红': 'Đỏ', '金': 'Kim', '彩': 'Thải' };\n  const normSeal = (s) => SEAL[SEAL_ALIAS[s] || s] || SEAL['Tán tu'];\n  const normTier = (t) => TIER_ALIAS[t] || t || 'Vàng';\n\n  function chatState() {\n    try {\n      if (BRIDGE && BRIDGE.extra && typeof BRIDGE.extra.chatState === 'function') {\n        const s = BRIDGE.extra.chatState();\n        if (s && typeof s === 'object') return s;\n      }\n    } catch (_) { /* bỏ qua */ }\n    return { msgs: [], packets: [], unread: 0 };\n  }\n\n  function friendSeal(name) {\n    const list = (BRIDGE && BRIDGE.data && BRIDGE.data.friends) || [];\n    const hit = list.find((f) => f && (f['Họ tên'] === name || f['姓名'] === name));\n    return (hit && (hit['Phong ấn'] || hit['封口'])) || 'Tán tu';\n  }\n\n  function overviewHtml(C, G, unread) {\n    const tick = [20, 40, 60, 80];\n    const gName = C['Tên nhóm'] || 'Vạn Tải Đấu La Thính Đạo Quần';\n    const gCard = C['Biệt danh'] || 'Chưa đặt biệt danh';\n    const gPersona = C['Thiết lập'] || 'Chưa viết thiết lập cá nhân.';\n    const prestige = Number(C['Uy vọng'] != null ? C['Uy vọng'] : 20);\n    const pTier = C['Mức uy vọng'] || 'Mới Lộ Phong Mang';\n    const tone = G['Khẩu vị'] || {};\n    return `<section class=\"jp-sec ch-ov\" data-part=\"ov\">\n      <div class=\"ch-gp\"><span class=\"ch-gp-k\">NHÓM</span><b>${U.esc(gName)}</b><button type=\"button\" class=\"jp-btn pri ch-open\">Mở nhóm chat${unread ? `<i class=\"ch-badge\">${unread}</i>` : ''}</button></div>\n      <div class=\"ch-me\"><span class=\"ch-me-k\">Biệt danh trong nhóm</span><b>${U.esc(gCard)}</b><p>${U.esc(gPersona)}</p></div>\n      <div class=\"ch-pr\"><div class=\"ch-pr-h\"><span>Uy vọng</span><b data-k=\"pr\">${prestige}</b><em>${U.esc(pTier)}</em></div>\n        <div class=\"ch-pr-bar\" style=\"--p:${prestige}%\"><i></i>${tick.map((t) => `<s style=\"left:${t}%\"></s>`).join('')}</div>\n        <p>Tiết lộ ứng nghiệm tăng uy vọng, trật lất giảm uy vọng; tối đa ±15 mỗi lần. Bot Quản Nhóm: ${U.esc(tone['Tên gọi'] || 'Bot Quản Nhóm')} (${U.esc(tone['Thiết lập'] || 'Tự đặt')})</p></div>\n    </section>`;\n  }\n\n  function sendableOf(stat) {\n    try {\n      if (BRIDGE && BRIDGE.extra && typeof BRIDGE.extra.sendableItems === 'function') {\n        const r = BRIDGE.extra.sendableItems(stat);\n        if (r && typeof r === 'object') return r;\n      }\n    } catch (_) { /* bỏ qua */ }\n    return { \"Tài vật khí cụ\": [], \"Bản nguyên bản thân\": [], \"Công pháp cảm ngộ\": [] };\n  }\n\n  function packetsHtml(packets, msgs, C, stat, lock) {\n    const list = Array.isArray(packets) ? packets : [];\n    const sentList = (Array.isArray(msgs) ? msgs : []).filter((m) => m && m.sentPacket).slice(-6).reverse();\n    const items = sendableOf(stat);\n    const tabs = [['Tài vật khí cụ', 'Tài vật khí cụ'], ['Bản nguyên bản thân', 'Bản nguyên bản thân'], ['Công pháp cảm ngộ', 'Công pháp cảm ngộ']];\n    const friends = Array.isArray(C['Bạn nhóm']) ? C['Bạn nhóm'] : [];\n    return `<section class=\"jp-sec\" data-part=\"pk\">\n      <div class=\"ch-pk-hd\"><h5 class=\"jp-st\">Lì xì<em>Nhận lì xì bạn nhóm vào Chờ nhập sổ · Có thể tự gói vật phẩm, bản nguyên hoặc công pháp gửi tặng</em></h5>\n        <button type=\"button\" class=\"jp-btn pri ch-red-btn\" ${lock || !friends.length ? 'disabled' : ''}>Phát lì xì</button></div>\n      <div class=\"ch-send\" hidden>\n        <div class=\"ch-send-tabs\" role=\"tablist\">${tabs.map(([k, lb], idx) => `<button type=\"button\" class=\"ch-stab${idx === 0 ? ' on' : ''}\" data-rtab=\"${k}\">${lb} <small>${(items[k] || []).length}</small></button>`).join('')}</div>\n        <div class=\"ch-send-body\">\n          <label class=\"ch-sf\"><span>Chọn vật phẩm muốn bỏ vào lì xì</span><select data-rk=\"item\"></select></label>\n          <p class=\"ch-sdesc\" data-rk=\"desc\"></p>\n          <div class=\"ch-srow\">\n            <label class=\"ch-sf ch-sqty\" hidden><span>Số lượng</span><input type=\"number\" min=\"1\" max=\"1\" value=\"1\" data-rk=\"qty\"/></label>\n            <label class=\"ch-sf\"><span>Gửi cho ai</span><select data-rk=\"target\">\n              <option value=\"Ngẫu nhiên\">Ngẫu nhiên cả nhóm (hợp duyên / nhanh tay nhận)</option>\n              ${friends.map((f) => `<option value=\"${U.esc(f['Họ tên'] || f['姓名'])}\">Riêng · ${U.esc(f['Họ tên'] || f['姓名'])} (${U.esc(f['Phần'] || f['部'])})</option>`).join('')}\n            </select></label>\n          </div>\n          <label class=\"ch-sheavy\" hidden><input type=\"checkbox\" data-rk=\"heavy\"/><span>Dồn trọng bản nguyên cốt lõi (trừ vĩnh viễn một phần nồng độ huyết mạch / tu vi để đổi lấy hiệu quả cải mệnh cực lớn và trọng lễ đáp tạ)</span></label>\n          <label class=\"ch-sf\"><span>Lời chúc lì xì (tối đa 80 ký tự)</span><input type=\"text\" maxlength=\"80\" placeholder=\"Chút tâm ý, chúc đạo hữu phá cục\" data-rk=\"wish\"/></label>\n          <div class=\"ch-sact\">\n            <button type=\"button\" class=\"jp-btn pri ch-send-go\">Gói lì xì và gửi ngay</button>\n            <button type=\"button\" class=\"jp-btn ch-send-cancel\">Thu gọn</button>\n          </div>\n        </div>\n      </div>\n      ${list.length ? `<div class=\"ch-pk\">${list.map((p) => {\n        const fromName = p['Bạn nhóm'] || p['群友'] || 'Bạn nhóm';\n        const sealName = p['Phong ấn'] || p['封'] || friendSeal(fromName);\n        const s = normSeal(sealName);\n        const done = !!(p['Đã nhận'] || p['已领']);\n        const tier = normTier(p['Phẩm cấp'] || p['品阶'] || 'Vàng');\n        const pkName = p['Tên gọi'] || p['名称'] || 'Lì xì';\n        const pkMsg = p['Lời chúc'] || p['祝福'] || p['Giải thích'] || p['说明'] || '';\n        return `<button type=\"button\" class=\"ch-env${done ? ' open' : ''}\" data-pk-id=\"${U.esc(p.id)}\" style=\"--e1:${s.c1};--e2:${s.c2}\" ${done || lock ? 'disabled' : ''} aria-label=\"${done ? 'Đã nhận' : 'Nhận'} lì xì của ${U.esc(fromName)}\">\n          <span class=\"ch-env-body\"><span class=\"ch-env-from\">${U.esc(fromName)}</span><span class=\"ch-env-msg\">${U.esc(pkMsg)}</span></span>\n          <span class=\"ch-env-flap\"></span>\n          <span class=\"ch-env-seal\"><svg viewBox=\"-16 -16 32 32\" fill=\"none\" stroke=\"currentColor\">${s.svg}</svg></span>\n          <span class=\"ch-env-in\" data-tier=\"${U.esc(tier)}\"><i>${U.esc(tier)}</i><b>${U.esc(pkName)}</b></span>\n          <span class=\"ch-env-st\">${done ? 'Đã nhận' : 'Nhận'}</span>\n        </button>`;\n      }).join('')}</div>` : '<p class=\"jp-none\">Trong nhóm tạm thời chưa có bạn nhóm gửi lì xì. Bấm «Phát lì xì» hoặc mở Tiểu Điện Thoại để giao lưu nhé.</p>'}\n      ${sentList.length ? `<div class=\"ch-sent-list\"><h6>Lì xì bạn đã phát</h6><ul>${sentList.map((m) => {\n        const sp = m.sentPacket;\n        return `<li><b>${U.esc(sp['Tên gọi'])}${sp['Số lượng'] > 1 ? ` ×${sp['Số lượng']}` : ''}</b><span>${sp['Mục tiêu'] === 'Ngẫu nhiên' ? 'Ngẫu nhiên' : `Gửi riêng ${U.esc(sp['Mục tiêu'])}`} · ${U.esc(sp['Loại con'])}${sp['Trọng bản nguyên'] ? ' · Trọng bản nguyên' : ''}</span><small>${U.esc(sp['Giải thích cái giá'] || '')}</small></li>`;\n      }).join('')}</ul></div>` : ''}</section>`;\n  }\n\n  function friendsHtml(C) {\n    const list = Array.isArray(C['Bạn nhóm']) ? C['Bạn nhóm'] : [];\n    return `<section class=\"jp-sec\" data-part=\"fr\"><h5 class=\"jp-st\">Bạn nhóm<em>${list.length}/8 · Mỗi lần qua phần mới hoặc hoàn thành Chính tuyến mời thêm 1 người</em></h5>\n      <div class=\"ch-fr\">${list.map((f) => {\n        const name = f['Họ tên'] || f['姓名'] || '';\n        const era = normEra(f['Phần'] || f['部']);\n        const tStr = f['Thời điểm'] || f['时间点'] || '';\n        const sit = f['Hoàn cảnh'] || f['处境'] || '';\n        const wl = f['Đường thế giới'] || f['世界线'] || '';\n        const moved = Boolean(wl && wl !== 'Đi theo nguyên tác.' && wl !== 'Đi theo nguyên tác' && wl !== '照原作走。' && wl !== '照原作走');\n        return `<article class=\"ch-f\" data-era=\"${U.esc(era)}\"${moved ? ' data-moved=\"1\"' : ''}>\n          <i class=\"ch-f-tx\" aria-hidden=\"true\"></i>\n          <header><b>${U.esc(name)}</b><span>${U.esc(era)} · ${U.esc(ERA[era] || '')}</span></header>\n          <p class=\"ch-f-t\">Năm ${U.esc(U.year(tStr))} Đấu La lịch</p>\n          <p class=\"ch-f-s\">${U.esc(sit)}</p>\n          <p class=\"ch-f-w\"><span>${moved ? 'Đường thế giới đã lệch' : 'Đường thế giới'}</span>${U.esc(wl || 'Đi theo nguyên tác.')}</p>\n        </article>`;\n      }).join('')}</div></section>`;\n  }\n\n  function spoilersHtml(C) {\n    const list = Array.isArray(C['Tiết lộ']) ? C['Tiết lộ'] : [];\n    return `<section class=\"jp-sec\" data-part=\"sp\"><h5 class=\"jp-st\">Sổ tiết lộ<em>${list.length}/12</em></h5>\n      ${list.length ? `<ol class=\"ch-sp\">${list.map((s) => `<li data-s=\"${U.esc(s['Trạng thái'])}\"><b>${U.esc(s['Bạn nhóm'])}</b><p>${U.esc(s['Nội dung'])}</p><span>${U.esc(s['Trạng thái'])}</span></li>`).join('')}</ol>` : '<p class=\"jp-none\">Chưa từng tiết lộ thiên cơ.</p>'}</section>`;\n  }\n\n  function say(G, packets) {\n    const C = G['Nhóm chat'] || {};\n    const c = (G['Khẩu vị'] && G['Khẩu vị']['Xưng hô']) || 'Các bạn nhóm';\n    const n = (packets || []).filter((p) => p && !p['Đã nhận'] && !p['已领']).length;\n    return n ? `${c}, trong nhóm vẫn còn ${n} bao lì xì chưa nhận.` : `${c}, hôm nay «${C['Tên nhóm'] || 'Nhóm Chat'}» cũng rất rộn ràng.`;\n  }\n\n  function page(stat, kit) {\n    const G = U.gfOf(stat);\n    if (!G || !G['Nhóm chat']) return U.frag('<div class=\"jp\" data-sys=\"chat\"><p class=\"jp-none\">Tầng hiện tại không có dữ liệu Nhóm Chat Xuyên Thời Đại.</p></div>');\n    const C = G['Nhóm chat'], lock = U.disabled(kit);\n    const gc = chatState();\n    const unread = Number(gc.unread) || 0;\n    const packets = Array.isArray(gc.packets) ? gc.packets : [];\n    const msgs = Array.isArray(gc.msgs) ? gc.msgs : [];\n    let curRedTab = 'Tài vật khí cụ';\n    let redMap = new Map();\n    const el = U.frag(`<div class=\"jp jp-in\" data-sys=\"chat\">\n      ${U.head(G, { mark, stats: [{ k: 'n', v: (C['Bạn nhóm'] || []).length, u: '/8', label: 'Bạn nhóm' }, { k: 'un', v: unread, label: 'Chưa đọc' }] }, kit)}\n      ${U.lockBanner(lock)}\n      ${overviewHtml(C, G, unread)}\n      ${packetsHtml(packets, msgs, C, stat, lock)}\n      ${friendsHtml(C)}\n      ${spoilersHtml(C)}\n      ${U.tasks(G, stat, kit)}\n      ${U.ledger(G)}\n      ${U.caveat('Lịch sử trò chuyện được lưu trong dữ liệu đoạn chat của Tiểu Điện Thoại Đấu La; nhận lì xì, thay đổi uy vọng, tiết lộ và bạn nhóm sẽ ghi vào tầng AI mới nhất — nếu tạo lại hoặc lướt sang phương án khác ở tầng đó, các biến đổi này sẽ được hoàn tác cùng lúc.')}\n    </div>`);\n    [...el.children].forEach((c, i) => c.style.setProperty('--i', i));\n    U.bindToneEditor(el, G, kit);\n\n    function syncRedItem() {\n      const box = el.querySelector('.ch-send');\n      if (!box) return;\n      const sel = box.querySelector('[data-rk=\"item\"]');\n      const desc = box.querySelector('[data-rk=\"desc\"]');\n      const qtyWrap = box.querySelector('.ch-sqty');\n      const qtyIn = box.querySelector('[data-rk=\"qty\"]');\n      const heavyWrap = box.querySelector('.ch-sheavy');\n      const heavyIn = box.querySelector('[data-rk=\"heavy\"]');\n      const goBtn = box.querySelector('.ch-send-go');\n      const it = sel ? redMap.get(sel.value) : null;\n      if (!it) {\n        if (desc) desc.textContent = curRedTab === 'Tài vật khí cụ'\n          ? 'Trong Hành trang, Ví tiền, Hồn đạo khí, Hồn cốt hoặc Thần khí hiện chưa có món nào.'\n          : curRedTab === 'Công pháp cảm ngộ'\n            ? 'Sau khi sở hữu Công pháp, Tự sáng tạo Hồn kỹ, Lĩnh vực hoặc Năng lực thiên phú có thể sao chép tặng (mỗi môn 1 lần).'\n            : 'Hiện chưa có bản nguyên có thể ngưng tụ.';\n        if (qtyWrap) qtyWrap.hidden = true;\n        if (heavyWrap) heavyWrap.hidden = true;\n        if (goBtn) goBtn.disabled = true;\n        return;\n      }\n      if (it['Đã truyền']) {\n        if (desc) desc.textContent = `${it['Giải thích']} | [Đã từng truyền thụ môn này trong nhóm, tránh phát trùng lặp]`;\n        if (qtyWrap) qtyWrap.hidden = true;\n        if (heavyWrap) heavyWrap.hidden = true;\n        if (goBtn) goBtn.disabled = true;\n        return;\n      }\n      const ruleHint = it.tab === 'Tài vật khí cụ'\n        ? 'Sau khi phát sẽ trừ thực tế khỏi Hành trang / Ví tiền / Trang bị.'\n        : it.tab === 'Công pháp cảm ngộ'\n          ? 'Sao chép thác ấn gửi tặng: bản thân vẫn giữ nguyên bản gốc, mỗi môn truyền tối đa 1 lần trong nhóm.'\n          : it.key === 'origin:world'\n            ? 'Sau khi gửi sẽ trừ thẳng điểm Bản nguyên Thế giới tương ứng.'\n            : 'Mặc định tiêu hao nhẹ (tạm hao 3 thành Khí huyết/Hồn lực/Tinh thần và gắn 3 ngày Bản nguyên khuy không); tích chọn «Dồn trọng bản nguyên cốt lõi» sẽ trừ vĩnh viễn một phần căn cơ để đổi kỳ hiệu cải mệnh.';\n      if (desc) desc.textContent = `${it['Giải thích']} | ${ruleHint}`;\n      if (qtyWrap && qtyIn) {\n        qtyWrap.hidden = !(it['Số lượng tối đa'] > 1);\n        qtyIn.max = String(it['Số lượng tối đa'] || 1);\n        qtyIn.value = '1';\n      }\n      if (heavyWrap && heavyIn) {\n        heavyWrap.hidden = !it['Có trọng bản nguyên'];\n        heavyIn.checked = false;\n      }\n      if (goBtn) goBtn.disabled = false;\n    }\n\n    function syncRedForm() {\n      const box = el.querySelector('.ch-send');\n      if (!box) return;\n      const items = sendableOf(stat);\n      const list = items[curRedTab] || [];\n      redMap = new Map(list.map((x) => [x.key, x]));\n      box.querySelectorAll('.ch-stab').forEach((b) => {\n        b.classList.toggle('on', b.dataset.rtab === curRedTab);\n        const sm = b.querySelector('small');\n        if (sm) sm.textContent = String((items[b.dataset.rtab] || []).length);\n      });\n      const sel = box.querySelector('[data-rk=\"item\"]');\n      if (sel) {\n        sel.innerHTML = list.length\n          ? list.map((it) => `<option value=\"${U.esc(it.key)}\">${it['Đã truyền'] ? '[Đã truyền] ' : ''}${U.esc(it['Loại con'])} · ${U.esc(it['Tên gọi'])}${it['Số lượng tối đa'] > 1 ? ` (tồn ${it['Số lượng tối đa']}${it['Đơn vị'] || ''})` : ''}</option>`).join('')\n          : '<option value=\"\">(Không có vật phẩm khả dụng ở mục này)</option>';\n      }\n      syncRedItem();\n    }\n\n    el.addEventListener('change', (e) => {\n      if (e.target.matches('[data-rk=\"item\"]')) syncRedItem();\n    });\n\n    el.addEventListener('click', async (e) => {\n      if (e.target.closest('.ch-red-btn')) {\n        const box = el.querySelector('.ch-send');\n        if (box) { box.hidden = !box.hidden; if (!box.hidden) syncRedForm(); }\n        return;\n      }\n      if (e.target.closest('.ch-send-cancel')) {\n        const box = el.querySelector('.ch-send');\n        if (box) box.hidden = true;\n        return;\n      }\n      const rtab = e.target.closest('.ch-stab');\n      if (rtab) {\n        curRedTab = rtab.dataset.rtab || 'Tài vật khí cụ';\n        syncRedForm();\n        return;\n      }\n      const sendGo = e.target.closest('.ch-send-go');\n      if (sendGo && !sendGo.disabled && !lock) {\n        const box = el.querySelector('.ch-send');\n        const key = (box.querySelector('[data-rk=\"item\"]') || {}).value || '';\n        const qty = Number((box.querySelector('[data-rk=\"qty\"]') || {}).value || 1);\n        const target = (box.querySelector('[data-rk=\"target\"]') || {}).value || 'Ngẫu nhiên';\n        const wish = ((box.querySelector('[data-rk=\"wish\"]') || {}).value || '').trim();\n        const heavy = !!((box.querySelector('[data-rk=\"heavy\"]') || {}).checked);\n        if (!key) return;\n        sendGo.disabled = true;\n        sendGo.textContent = 'Bạn nhóm đang mở bao…';\n        const res = await U.act('Phát lì xì', { key, \"Số lượng\": qty, \"Mục tiêu\": target, \"Lời chúc\": wish, \"Trọng bản nguyên\": heavy }, { deferRefresh: true });\n        if (!res || !res.ok) {\n          sendGo.disabled = false;\n          sendGo.textContent = 'Gói lì xì và gửi ngay';\n          U.toast(el, (res && res.why) || 'Phát lì xì thất bại');\n          return;\n        }\n        const spk = res['Phát lì xì'] || res.发包 || {};\n        const dv = res['Biến động uy vọng'] ?? res.威望变化;\n        const retPk = res['Lì xì mới'] || res.新红包;\n        U.toast(el, `Lì xì «${spk['Tên gọi'] || ''}» đã phát${dv ? `, uy vọng ${dv > 0 ? '+' : ''}${dv}` : ''}${retPk ? `, nhận hồi lễ «${retPk['Tên gọi'] || retPk.名称 || ''}»!` : ''}`);\n        U.syncBar();\n        return;\n      }\n      if (e.target.closest('.ch-open')) {\n        const ok = BRIDGE && typeof BRIDGE.openPhone === 'function' && BRIDGE.openPhone('gfchat');\n        if (!ok) U.toast(el, 'Hãy bật kịch bản «Tiểu Điện Thoại Đấu La» trước để mở Nhóm Chat Xuyên Thời Đại');\n        return;\n      }\n      const envBtn = e.target.closest('.ch-env');\n      if (!envBtn || envBtn.disabled || lock) return;\n      envBtn.disabled = true;\n      const res = await U.act('Nhận lì xì', { id: envBtn.dataset.pkId }, { deferRefresh: true });\n      if (!res || !res.ok) {\n        envBtn.disabled = false;\n        U.toast(el, (res && res.why) || 'Nhận lì xì thất bại');\n        return;\n      }\n      envBtn.classList.add('open');\n      const stEl = envBtn.querySelector('.ch-env-st');\n      if (stEl) stEl.textContent = 'Đã nhận';\n      if (!U.still(kit)) {\n        const h = el.getBoundingClientRect(), b = envBtn.getBoundingClientRect();\n        U.burst(el, b.left - h.left + b.width / 2, b.top - h.top + 20, [getComputedStyle(envBtn).getPropertyValue('--e1').trim(), '#fff'], kit, 18, 86);\n      }\n      if (res.stat && res.stat['Bàn tay vàng']) {\n        G['Chờ nhập sổ'] = res.stat['Bàn tay vàng']['Chờ nhập sổ'];\n        G['Nhật ký nhập sổ'] = res.stat['Bàn tay vàng']['Nhật ký nhập sổ'];\n      }\n      setTimeout(() => {\n        if (!el.isConnected) return;\n        const old = el.querySelector('[data-part=\"ledger\"]');\n        const nu = U.frag(U.ledger(G));\n        if (old && nu) old.replaceWith(nu);\n        U.syncBar();\n      }, U.still(kit) ? 0 : 750);\n      const rw = res['Phần thưởng'] || res['奖励'] || {};\n      const fromFriend = res['Bạn nhóm'] || res['群友'] || 'Bạn nhóm';\n      U.toast(el, `Đã nhận «${rw['Tên gọi'] || rw['名称'] || 'Lì xì'}», đã đưa vào Chờ nhập sổ`);\n      U.typeIn(el.querySelector('.jp-say'), `${(G['Khẩu vị'] && G['Khẩu vị']['Xưng hô']) || 'Các bạn nhóm'}, lì xì của ${fromFriend} đã thu vào Chờ nhập sổ.`, kit);\n    });\n    setTimeout(() => U.typeIn(el.querySelector('.jp-say'), say(G, packets), kit), 160);\n    return el;\n  }\n\n  function dock(stat, kit) {\n    const G = U.gfOf(stat);\n    if (!G || !G['Nhóm chat']) return null;\n    const gc = chatState();\n    const unread = Number(gc.unread) || 0;\n    const pkCount = (Array.isArray(gc.packets) ? gc.packets : []).filter((p) => p && !p['Đã nhận'] && !p['已领']).length;\n    const hot = unread > 0 || pkCount > 0;\n    return U.dockMark('chat', iconPath, `${unread || ''}${hot ? '<i class=\"dot\"></i>' : ''}`, hot ? 'hot' : 'dim',\n      `Nhóm Chat Xuyên Thời Đại · Chưa đọc ${unread}${pkCount ? ` · ${pkCount} lì xì` : ''}`, kit, INFO['Thẻ tab']);\n  }\n\n  // ── Khối chính văn <group_msg> / <tin_nhóm> / <群消息> ──\n  function cleanSenderName(raw) {\n    return String(raw || '').replace(/^[\\s*_]+|[\\s*_]+$/gu, '')\n      .replace(/^(?:【([^】]+)】|\\[([^\\]]+)\\])$/u, (_, a, b) => (a || b).trim())\n      .replace(/^[\\s*_]+|[\\s*_]+$/gu, '').trim();\n  }\n  function stripOuterQuotes(raw) {\n    let s = String(raw || '').trim();\n    const pairs = [['「', '」'], ['『', '』'], ['“', '”'], ['\"', '\"']];\n    for (const [l, r] of pairs) {\n      if (s.length >= 2 && s.startsWith(l) && s.endsWith(r)) {\n        const inner = s.slice(l.length, s.length - r.length).trim();\n        if (!inner.includes(l) || !inner.includes(r)) { s = inner; break; }\n      }\n    }\n    return s;\n  }\n  function parseChatLine(raw) {\n    const line = String(raw || '').replace(/^[-•*]\\s+/u, '').trim();\n    if (!line) return { who: '', said: '' };\n    const pIdx = line.search(/[｜|]/u);\n    if (pIdx > 0) {\n      const who = cleanSenderName(line.slice(0, pIdx));\n      const said = stripOuterQuotes(line.slice(pIdx + 1));\n      if (who && said) return { who, said };\n    }\n    const mBr = /^(?:【([^】\\r\\n]{1,48})】|\\[([^\\]\\r\\n]{1,48})\\])\\s*(?:[:：\\-–—]\\s*)?([\\s\\S]+)$/u.exec(line);\n    if (mBr) {\n      const brWho = cleanSenderName(mBr[1] || mBr[2]);\n      if (brWho && !/^(?:lì xì|红包)$/iu.test(brWho)) {\n        return { who: brWho, said: stripOuterQuotes(mBr[3]) };\n      }\n    }\n    const mCol = /^\\*{0,2}([^:：\\r\\n]{1,40}?)\\*{0,2}\\s*[:：]\\s*(?![/\\\\])([\\s\\S]+)$/u.exec(line);\n    if (mCol) {\n      const cWho = cleanSenderName(mCol[1]);\n      if (cWho && /\\p{L}/u.test(cWho) && !/^https?$/iu.test(cWho) && !/^ftp$/iu.test(cWho)) {\n        return { who: cWho, said: stripOuterQuotes(mCol[2]) };\n      }\n    }\n    return { who: '', said: stripOuterQuotes(line) };\n  }\n  const groupMsgBlock = {\n    render(seg, kit) {\n      const st = (kit && ((kit.env && kit.env.stat) || kit.stat || kit.S)) || {};\n      const C = (st['Bàn tay vàng'] && st['Bàn tay vàng']['Nhóm chat']) || { \"Bạn nhóm\": [], \"Tên nhóm\": 'Nhóm Chat Xuyên Thời Đại', \"Biệt danh\": '' };\n      const hero = st['Nhân vật chính'] || {};\n      const heroName = String(hero['Họ tên'] || hero['Tên'] || '').trim();\n      const heroCall = String(hero['Xưng hô'] || '').trim();\n      const lines = String((seg && seg.inner) || '').split('\\n').map((l) => l.trim()).filter(Boolean);\n      const friends = Array.isArray(C['Bạn nhóm']) ? C['Bạn nhóm'] : [];\n      const eraOf = (n) => {\n        if (!n) return '';\n        const hit = friends.find((f) => f && (f['Họ tên'] === n || f['姓名'] === n));\n        if (hit && (hit['Phần'] || hit['部'])) return normEra(hit['Phần'] || hit['部']);\n        const m = ((BRIDGE && BRIDGE.data && BRIDGE.data.friends) || []).find((f) => f && (f['Họ tên'] === n || f['姓名'] === n));\n        return m && (m['Phần'] || m['部']) ? normEra(m['Phần'] || m['部']) : '';\n      };\n      return U.frag(`<section class=\"qt-chat\">\n        <header><i aria-hidden=\"true\"></i><b>${U.esc(C['Tên nhóm'] || 'Nhóm Chat Xuyên Thời Đại')}</b><span>${lines.length} tin</span></header>\n        ${lines.map((l) => {\n          const parsed = parseChatLine(l);\n          const who = parsed.who;\n          const said = parsed.said || l;\n          const me = Boolean(\n            (who && C['Biệt danh'] && who === C['Biệt danh'])\n            || (who && heroName && who === heroName)\n            || (who && heroCall && who === heroCall)\n            || who === 'Biệt danh nhân vật chính'\n            || who === 'Biệt danh'\n            || who === 'Nhân vật chính'\n            || who === '主角群名片'\n          );\n          const era = me ? '' : eraOf(who);\n          const pk = /^\\[(?:Lì xì|红包)\\]/iu.exec(said);\n          const sealObj = normSeal(friendSeal(who));\n          return `<div class=\"qt-msg${me ? ' me' : ''}\" data-era=\"${U.esc(era)}\">\n            ${who ? `<span class=\"who\">${U.esc(who)}${era ? `<small>${U.esc(era)}</small>` : ''}</span>` : ''}\n            ${pk\n              ? `<span class=\"pk\" style=\"--e1:${sealObj.c1};--e2:${sealObj.c2}\"><i aria-hidden=\"true\"></i><b>${U.esc(said.replace(/^\\[(?:Lì xì|红包)\\]\\s*/iu, ''))}</b><small>Lì xì · Mở bảng hệ thống hoặc Tiểu Điện Thoại để nhận</small></span>`\n              : `<span class=\"bb\">${U.esc(said)}</span>`}\n          </div>`;\n        }).join('')}\n      </section>`);\n    },\n  };\n\n  const pageCss = `\n#dl-root .jp[data-sys=\"chat\"]{background:radial-gradient(70% 50% at 0% 0%,rgba(124,245,200,.10),transparent 60%),linear-gradient(180deg,#081816,#040b0a)}\n#dl-root .ch-ov{display:grid;grid-template-columns:1.1fr 1fr;gap:14px 24px}\n#dl-root .ch-gp{grid-column:1/-1;display:flex;align-items:center;gap:12px}\n#dl-root .ch-gp-k{display:grid;place-items:center;padding:0 8px;height:28px;font:900 11.5px/1 var(--serif);letter-spacing:.1em;color:#061412;background:#7CF5C8;box-shadow:0 0 14px rgba(124,245,200,.5)}\n#dl-root .ch-gp b{font:900 20px/1.15 var(--serif);letter-spacing:.06em;color:#fff}\n#dl-root .ch-open{margin-left:auto}\n#dl-root .ch-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;margin-left:4px;padding:0 4px;font:700 11px/1 var(--mono);font-style:normal;background:#D8C39A;color:#1a140a}\n#dl-root .ch-me{padding:10px 12px;border:1px solid var(--ln2);background:rgba(124,245,200,.04)}\n#dl-root .ch-me-k{font:600 10px/1 var(--mono);letter-spacing:.16em;color:var(--tx3)}\n#dl-root .ch-me b{display:block;margin-top:4px;font:800 16px/1.3 var(--serif);color:#7CF5C8}\n#dl-root .ch-me p{margin-top:4px;font-size:12.5px;color:var(--tx2)}\n#dl-root .ch-pr-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}\n#dl-root .ch-pr-h span{font:600 10px/1 var(--mono);letter-spacing:.16em;color:var(--tx3)}\n#dl-root .ch-pr-h b{font:800 30px/1 var(--mono);color:#7CF5C8;text-shadow:0 0 14px rgba(124,245,200,.5)}\n#dl-root .ch-pr-h em{font:700 12.5px/1 var(--serif);font-style:normal;letter-spacing:.08em;color:#D8C39A}\n#dl-root .ch-pr-bar{position:relative;height:8px;margin:10px 0 8px;background:rgba(255,255,255,.06)}\n#dl-root .ch-pr-bar i{position:absolute;left:0;top:0;bottom:0;width:var(--p);background:linear-gradient(90deg,#2a7a62,#7CF5C8);box-shadow:0 0 10px rgba(124,245,200,.5)}\n#dl-root .ch-pr-bar s{position:absolute;top:-3px;bottom:-3px;width:1px;background:rgba(255,255,255,.25)}\n#dl-root .ch-pr p{font-size:11.5px;color:var(--tx3)}\n#dl-root .ch-fr{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}\n#dl-root .ch-f{position:relative;isolation:isolate;padding:12px 14px;min-height:150px;border:1px solid rgba(255,255,255,.1);overflow:hidden}\n#dl-root .ch-f-tx{position:absolute;inset:0;z-index:-1}\n#dl-root .ch-f header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}\n#dl-root .ch-f header b{font:900 16px/1.2 var(--serif);letter-spacing:.04em}\n#dl-root .ch-f header span{font:600 10px/1 var(--mono);letter-spacing:.06em;text-align:right}\n#dl-root .ch-f-t{margin-top:2px;font:600 11px/1.4 var(--mono)}\n#dl-root .ch-f-s{margin-top:6px;font-size:12.5px;line-height:1.6}\n#dl-root .ch-f-w{margin-top:8px;padding-top:6px;font-size:12px;line-height:1.55;border-top:1px dashed}\n#dl-root .ch-f-w span{display:block;font:700 10px/1.6 var(--mono);letter-spacing:.12em}\n#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]){color:#3b2a14;border-color:#8a6a3a}\n#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]) .ch-f-tx{background:radial-gradient(120% 80% at 20% 10%,#efe0bd,#d8bf8c 70%,#b89458);box-shadow:inset 0 0 24px rgba(90,60,20,.45)}\n#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]) header span,#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]) .ch-f-t{color:#7a5a2a}#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]) .ch-f-w{border-color:rgba(90,60,20,.35)}\n#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]){color:#d8e2ea;border-color:#5a6a78}\n#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) .ch-f-tx{background:repeating-linear-gradient(90deg,transparent 0 22px,rgba(150,200,240,.08) 22px 23px),repeating-linear-gradient(0deg,transparent 0 22px,rgba(150,200,240,.06) 22px 23px),linear-gradient(160deg,#3a4652,#1a2028)}\n#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) .ch-f-tx::after{content:\"\";position:absolute;right:8px;top:8px;width:46px;height:46px;border:1px solid rgba(150,200,240,.3);border-radius:50%;box-shadow:inset 0 0 0 6px rgba(26,32,40,.9),inset 0 0 0 7px rgba(150,200,240,.25)}\n#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) header span,#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) .ch-f-t{color:#8fb8d8}#dl-root .ch-f:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) .ch-f-w{border-color:rgba(150,200,240,.3)}\n#dl-root .ch-f:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]){color:#f5ebd0;border-color:rgba(245,223,142,.48)}\n#dl-root .ch-f:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]) .ch-f-tx{background:radial-gradient(80% 70% at 80% 10%,rgba(245,223,142,.2),transparent 65%),linear-gradient(160deg,#262014,#0e0b06)}\n#dl-root .ch-f:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]) header span,#dl-root .ch-f:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]) .ch-f-t{color:#F5DF8E}\n#dl-root .ch-f:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]) .ch-f-w{border-color:rgba(245,223,142,.32)}\n#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]){color:#dffaff;border-color:rgba(95,227,240,.5)}\n#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) .ch-f-tx{background:repeating-linear-gradient(0deg,rgba(95,227,240,.07) 0 1px,transparent 1px 3px),linear-gradient(160deg,rgba(20,70,90,.8),rgba(4,20,28,.95))}\n#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) .ch-f-tx::after{content:\"\";position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,rgba(95,227,240,.14),transparent);animation:sxScan 4s linear infinite}\n#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) header span,#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) .ch-f-t{color:#5FE3F0}#dl-root .ch-f:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) .ch-f-w{border-color:rgba(95,227,240,.3)}\n#dl-root .ch-f[data-moved] .ch-f-w span{color:#FF9A6B}\n#dl-root .ch-f:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"])[data-moved] .ch-f-w span{color:#a8401c}\n#dl-root .ch-f[data-moved]::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:2px;background:repeating-linear-gradient(90deg,#FF9A6B 0 6px,transparent 6px 10px);animation:chShift 1.2s linear infinite}\n@keyframes chShift{to{background-position:10px 0}}\n#dl-root .ch-sp{display:grid;gap:5px;margin:0;padding:0;list-style:none}\n#dl-root .ch-sp li{display:grid;grid-template-columns:108px 1fr auto;gap:12px;align-items:center;padding:7px 10px;background:rgba(255,255,255,.025);border-left:2px solid var(--sc,#888)}\n#dl-root .ch-sp li:is([data-s=\"Chờ ứng nghiệm\"],[data-s=\"待应验\"]){--sc:#FFC15A}\n#dl-root .ch-sp li:is([data-s=\"Đã ứng nghiệm\"],[data-s=\"已应验\"]){--sc:#7BE0A6}\n#dl-root .ch-sp li:is([data-s=\"Trật lất\"],[data-s=\"Sai lệch\"],[data-s=\"Không thành\"],[data-s=\"Lỡ lời\"],[data-s=\"落空\"]){--sc:#6f7689}\n#dl-root .ch-sp b{font:700 13px var(--serif);color:#fff}#dl-root .ch-sp p{font-size:12.5px;color:var(--tx2)}\n#dl-root .ch-sp span{padding:2px 7px;font:800 10.5px/1.4 var(--serif);letter-spacing:.08em;color:var(--sc);border:1.5px solid var(--sc);transform:rotate(-4deg)}\n#dl-root .ch-sp li:is([data-s=\"Trật lất\"],[data-s=\"Sai lệch\"],[data-s=\"Không thành\"],[data-s=\"Lỡ lời\"],[data-s=\"落空\"]) p{text-decoration:line-through;text-decoration-color:#6f7689}\n#dl-root .ch-pk{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}\n#dl-root .ch-env{position:relative;height:150px;padding:0;text-align:left;perspective:600px;overflow:visible}\n#dl-root .ch-env-body{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:12px 14px;background:linear-gradient(170deg,var(--e2),#060608);border:1px solid color-mix(in srgb,var(--e1) 55%,transparent);box-shadow:inset 0 0 0 3px #060608,inset 0 0 0 4px color-mix(in srgb,var(--e1) 30%,transparent)}\n#dl-root .ch-env-from{font:900 15px/1.2 var(--serif);color:var(--e1)}\n#dl-root .ch-env-msg{margin-top:3px;font-size:12px;line-height:1.45;color:var(--tx2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#dl-root .ch-env-flap{position:absolute;left:0;right:0;top:0;height:62px;z-index:2;background:linear-gradient(180deg,color-mix(in srgb,var(--e2) 70%,#000),var(--e2));clip-path:polygon(0 0,100% 0,100% 30%,50% 100%,0 30%);border-top:1px solid var(--e1);transform-origin:50% 0;transition:transform .6s cubic-bezier(.2,.7,.2,1)}\n#dl-root .ch-env-seal{position:absolute;left:50%;top:44px;z-index:3;display:grid;place-items:center;width:38px;height:38px;margin-left:-19px;color:var(--e2);background:radial-gradient(circle at 35% 30%,#fff8,transparent 50%),var(--e1);border-radius:50%;box-shadow:0 0 0 3px color-mix(in srgb,var(--e1) 40%,transparent),0 0 16px var(--e1);transition:transform .5s,opacity .5s}\n#dl-root .ch-env-seal svg{width:26px;height:26px}\n#dl-root .ch-env:not(.open):hover .ch-env-seal{transform:scale(1.08) rotate(-8deg)}\n#dl-root .ch-env-in{position:absolute;left:12px;right:12px;top:14px;z-index:1;display:flex;flex-direction:column;gap:2px;padding:8px 10px;background:#0b0b10;border:1px solid var(--c1);box-shadow:0 0 14px var(--cg);opacity:0;transform:translateY(20px);transition:transform .7s .25s cubic-bezier(.2,.7,.2,1),opacity .4s .25s}\n#dl-root .ch-env-in i{font:800 10px/1 var(--mono);font-style:normal;color:var(--c1)}\n#dl-root .ch-env-in b{font:700 13px/1.35 var(--serif);color:#fff}\n#dl-root .ch-env-st{position:absolute;right:10px;bottom:10px;z-index:3;font:700 11px/1 var(--mono);letter-spacing:.12em;color:var(--e1)}\n#dl-root .ch-env.open .ch-env-flap{transform:rotateX(180deg);opacity:.18}\n#dl-root .ch-env.open .ch-env-seal{opacity:0;transform:translateY(-10px) scale(.5)}\n#dl-root .ch-env.open .ch-env-in{opacity:1;transform:none;z-index:3}\n#dl-root .ch-env.open .ch-env-st{color:var(--tx3)}\n/* Khối chính văn <group_msg> */\n.qt-chat{margin:18px auto;max-width:680px;padding:14px 16px 16px;background:linear-gradient(180deg,#0c201d,#061210);border:1px solid rgba(124,245,200,.3);font-family:\"Be Vietnam Pro\",\"Inter\",sans-serif}\n.qt-chat header{display:flex;align-items:center;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid rgba(124,245,200,.15)}\n.qt-chat header i{width:8px;height:8px;background:#7CF5C8;box-shadow:0 0 8px #7CF5C8;transform:rotate(45deg)}\n.qt-chat header b{font:800 15px/1.2 \"Playfair Display\",\"Noto Serif\",serif;letter-spacing:.06em;color:#fff}\n.qt-chat header span{margin-left:auto;font:600 11.5px/1 Consolas,monospace;color:#6aa894}\n.qt-msg{display:flex;flex-direction:column;align-items:flex-start;margin-top:10px}\n.qt-msg.me{align-items:flex-end}\n.qt-msg .who{margin-bottom:4px;font:600 12.5px/1.35 \"Be Vietnam Pro\",\"Inter\",sans-serif;color:#8fb8ab}\n.qt-msg .who small{margin-left:6px;font:600 11px Consolas,monospace;color:#5c7d73}\n.qt-msg .bb{max-width:88%;padding:8px 13px;font-size:14.5px;line-height:1.65;color:#1f1a12;background:#e6dcc6;border:1px solid rgba(0,0,0,.2);word-break:break-word}\n.qt-msg:is([data-era=\"Đấu 1\"],[data-era=\"斗1\"]) .bb{background:radial-gradient(120% 100% at 20% 10%,#f2e4c2,#d9c08e);color:#3b2a14}\n.qt-msg:is([data-era=\"Đấu 2\"],[data-era=\"斗2\"]) .bb{background:linear-gradient(160deg,#46525e,#232a33);color:#dfe8ef;border-color:#6a7a88}\n.qt-msg:is([data-era=\"Thần Giới\"],[data-era=\"神界\"]) .bb{background:linear-gradient(160deg,#2a2314,#120e07);color:#f5ebd0;border-color:rgba(245,223,142,.48)}\n.qt-msg:is([data-era=\"Đấu 3\"],[data-era=\"斗3\"]) .bb{background:linear-gradient(160deg,rgba(30,90,110,.85),rgba(6,26,34,.95));color:#dffaff;border-color:rgba(95,227,240,.5);box-shadow:0 0 10px rgba(95,227,240,.2)}\n.qt-msg.me .bb{color:#061412;background:#7CF5C8;border-color:transparent}\n.qt-msg .pk{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;align-items:center;min-width:220px;max-width:92%;padding:9px 12px;background:linear-gradient(160deg,var(--e2,#2a1838),#0d0812);border:1px solid var(--e1,#D8C39A);box-shadow:inset 0 0 0 3px #0d0812,inset 0 0 0 4px color-mix(in srgb,var(--e1,#D8C39A) 35%,transparent)}\n.qt-msg .pk i{grid-row:span 2;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff8,transparent 50%),var(--e1,#D8C39A);box-shadow:0 0 10px var(--e1,#D8C39A)}\n.qt-msg .pk b{font:700 13px/1.4 \"Playfair Display\",\"Noto Serif\",serif;color:#fff}\n.qt-msg .pk small{font:500 10.5px/1.3 Consolas,monospace;color:var(--e1,#D8C39A)}\n@container jp (max-width:560px){\n#dl-root .ch-ov{grid-template-columns:1fr}\n#dl-root .ch-gp b{font-size:17px}\n#dl-root .ch-fr,#dl-root .ch-pk{grid-template-columns:1fr}\n#dl-root .ch-sp li{grid-template-columns:1fr auto;gap:2px 10px}#dl-root .ch-sp p{grid-column:1/-1;grid-row:2}\n}\n#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ch-f-tx::after,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ch-f[data-moved]::after{animation:none!important}\n@media (prefers-reduced-motion:reduce){#dl-root .ch-f-tx::after,#dl-root .ch-f[data-moved]::after{animation:none!important}}\n`;\n\n  return {\n    css: U.CSS + pageCss,\n    blocks: {\n      'system': U.systemBlock,\n      'hệ_thống': U.systemBlock,\n      '\\u7cfb\\u7edf': U.systemBlock,\n      'group_msg': groupMsgBlock,\n      'tin_nhóm': groupMsgBlock,\n      '\\u7fa4\\u6d88\\u606f': groupMsgBlock,\n    },\n    bar: { tab: INFO['Thẻ tab'], iconPath, when: U.mine, page, dock },\n  };\n}\n\n\nreturn DLGF_PAGE_6(GF, INFO, BRIDGE, DLGF_SHARED(GF, INFO, BRIDGE));";
/* Đấu La Bàn Tay Vàng · Cầu nối vòng đời kịch bản Tavern Helper
 * Mỗi kịch bản Bàn tay vàng chạy độc lập, nhưng chỉ kích hoạt thao tác & hiển thị
 * khi chat hiện tại đang chọn đúng Bàn tay vàng của mình.
 */
const NAME = `Đấu La Bàn Tay Vàng · ${GF}`;
const W = (() => {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (_) { /* khác tên miền */ }
  return window;
})();
const D = W.document;
const GLOBAL = '__DL_GF_' + GF + '__';
const EVENTS = {
  CHAT_CHANGED: 'chat_id_changed', MESSAGE_RECEIVED: 'message_received', MESSAGE_SENT: 'message_sent', MESSAGE_SWIPED: 'message_swiped',
  MESSAGE_EDITED: 'message_edited', MESSAGE_UPDATED: 'message_updated', MESSAGE_DELETED: 'message_deleted',
  GENERATION_STARTED: 'generation_started', GENERATION_ENDED: 'generation_ended', GENERATION_STOPPED: 'generation_stopped',
};
const OPENING_KEYS = ['Mở đầu Đấu La', '斗罗开局'];

const stops = [];
function listen(name, fn) {
  if (!name) return;
  try {
    const r = eventOn(name, fn);
    stops.push(typeof r === 'function' ? r : r && typeof r.stop === 'function' ? () => r.stop() : () => {});
  } catch (e) { console.warn(`[${NAME}] Lắng nghe sự kiện ${name} thất bại`, e); }
}
const on = (key, fn) => listen((window.tavern_events || W.tavern_events || {})[key] || EVENTS[key], fn);

// ───────── Đăng ký cấu trúc biến ─────────
const gfSchema = GF_DEF.schema(z, gfKit(z), typeof GF_TONES !== 'undefined' ? GF_TONES : null);
let liveVars = null;
const rootSchema = gfRootSchema(z, GF, gfSchema, () => (liveVars && liveVars.stat_data) || null);
function registerSchema() {
  try {
    const reg = W.__DL_EXT_SCHEMAS__ || (W.__DL_EXT_SCHEMAS__ = { core: {}, gf: {} });
    if (reg && reg.gf) reg.gf[GF] = gfSchema;
  } catch (_) { /* ignore */ }
  try { window.registerVariableSchema = undefined; } catch (_) {
    try { Object.defineProperty(window, 'registerVariableSchema', { value: undefined, configurable: true, writable: true }); } catch (__) { /* chỉ ảnh hưởng trình quản lý biến */ }
  }
  listen('mag_variable_initialized', (vars) => { liveVars = vars; });
  listen('mag_command_parsed_for_zod', (vars) => { liveVars = vars; });
  registerMvuSchema(rootSchema);
  listen('mag_variable_initialized', () => { liveVars = null; });
  listen('mag_command_parsed_for_zod', () => { liveVars = null; });
}

function guard(vars, before) {
  const after = vars && vars.stat_data;
  if (!after || typeof after !== 'object') return;
  const beforeStat = before && before.stat_data;
  const r = guardGf(GF, gfSchema, after, beforeStat);
  if (r) {
    after['Bàn tay vàng'] = r.value;
    if (r.note) console.warn(`[${NAME}] ${r.note}`);
  }
  const curG = after['Bàn tay vàng'];
  if (curG && normGfId(curG['Loại hình']) === GF) {
    curG['Loại hình'] = GF;
    const keep = JSON.parse(JSON.stringify(curG));
    try {
      gfOnUpdatedCommon(GF, after, beforeStat);
      if (typeof GF_DEF.onUpdated === 'function') GF_DEF.onUpdated(after, beforeStat);
      const r2 = gfSchema.safeParse(after['Bàn tay vàng']);
      after['Bàn tay vàng'] = r2.success ? r2.data : keep;
    } catch (e) {
      after['Bàn tay vàng'] = keep;
      console.error(`[${NAME}] Lỗi khi xử lý cập nhật Bàn tay vàng, giữ nguyên biến cũ`, e);
    }
  }
}

// ───────── Đọc / ghi biến ở tầng AI mới nhất ─────────
const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
const mvu = () => window.Mvu || W.Mvu || null;
function openingRecord() {
  try {
    const v = getVariables({ type: 'chat' });
    if (!v || typeof v !== 'object') return null;
    for (const k of OPENING_KEYS) {
      if (v[k] && typeof v[k] === 'object') return v[k];
    }
    return null;
  } catch (_) { return null; }
}
function latestAiFloor() {
  const c = ctx(), list = c && Array.isArray(c.chat) ? c.chat : [];
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const m = list[i];
    if (!m || m.is_user || m.is_system) continue;
    try {
      const M = mvu();
      const v = M && typeof M.getMvuData === 'function'
        ? M.getMvuData({ type: 'message', message_id: i })
        : getVariables({ type: 'message', message_id: i });
      if (v && v.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) {
        return { floor: i, data: v, stat: v.stat_data };
      }
    } catch (_) { /* tầng này chưa có biến */ }
  }
  return null;
}
function latestStat() {
  const hit = latestAiFloor();
  return hit ? hit.stat : null;
}
const active = () => chatGf(openingRecord(), latestStat()) === GF;

function disabledReason(kit) {
  if (kit && kit.floor != null) return 'Đang xem ảnh chụp lịch sử, hãy quay về tầng mới nhất rồi thao tác';
  try {
    if (W.DLStatusBar && W.DLStatusBar.state && W.DLStatusBar.state.floor != null) return 'Đang xem ảnh chụp lịch sử, hãy quay về tầng mới nhất rồi thao tác';
  } catch (_) { /* chưa có thanh trạng thái */ }
  if (D && D.body && D.body.dataset && D.body.dataset.generating === 'true') return 'AI đang tạo nội dung, đợi lượt này viết xong rồi thao tác';
  if (D && D.documentElement && D.documentElement.hasAttribute('data-dlc-ended')) return 'Ván này đã kết thúc, không thể thao tác thêm';
  return '';
}

async function writeFloor(floor, data) {
  const M = mvu();
  if (M && typeof M.replaceMvuData === 'function') {
    await M.replaceMvuData(data, { type: 'message', message_id: floor });
    return;
  }
  if (typeof replaceVariables === 'function') {
    await replaceVariables(data, { type: 'message', message_id: floor });
    return;
  }
  throw new Error('Không tìm thấy Mvu.replaceMvuData hoặc replaceVariables');
}

function syncBar() {
  try { if (W.__DL_BAR__ && typeof W.__DL_BAR__.refresh === 'function') W.__DL_BAR__.refresh(0); } catch (_) { /* thanh trạng thái chưa gắn */ }
}

/** Cầu tạo nội dung ngầm: ưu tiên cấu hình API của Tiểu Điện Thoại Đấu La, không có thì lùi về generateRaw của Tavern */
async function backgroundGenerate(messages, opts = {}) {
  try {
    const ph = W.__DL_PHONE__;
    if (ph && typeof ph.generate === 'function') {
      return await ph.generate(messages, opts);
    }
  } catch (e) {
    if (e && e.fromPhoneApi) throw e;
  }
  if (typeof generateRaw === 'function') {
    const out = await generateRaw({
      ordered_prompts: messages,
      should_stream: false,
      ...(opts.max_tokens ? { max_tokens: opts.max_tokens } : {}),
    });
    return { text: String(out || ''), via: 'tavern' };
  }
  throw new Error('Môi trường hiện tại không có giao diện tạo ngầm khả dụng (chưa bật Tiểu Điện Thoại Đấu La và không thấy generateRaw)');
}

let writing = false;
async function act(action, payload, opts = {}) {
  if (destroyed) return { ok: false, why: 'Kịch bản Bàn tay vàng đã gỡ' };
  if (!active()) return { ok: false, why: 'Đoạn chat hiện tại chưa bật Bàn tay vàng này' };
  const why = disabledReason();
  if (why) return { ok: false, why };
  if (writing) return { ok: false, why: 'Thao tác trước đang ghi dữ liệu, vui lòng đợi một chút' };
  const hit = latestAiFloor();
  const curG = hit && hit.stat && hit.stat['Bàn tay vàng'];
  if (!curG || normGfId(curG['Loại hình']) !== GF) {
    return { ok: false, why: 'Không tìm thấy biến Bàn tay vàng hiện tại ở tầng AI mới nhất' };
  }
  writing = true;
  try {
    const next = JSON.parse(JSON.stringify(hit.data));
    const stat = next.stat_data;
    if (stat['Bàn tay vàng']) stat['Bàn tay vàng']['Loại hình'] = GF;
    let res;
    if (action === 'Đổi khẩu vị' || action === '改口吻') {
      res = gfApplyTone(stat['Bàn tay vàng'], GF, payload, W);
    } else if (action === 'Bỏ qua chờ nhập sổ' || action === '舍弃待入账') {
      res = gfDiscardPending(stat['Bàn tay vàng'], payload || {});
    } else if (action === 'Xóa nhiệm vụ' || action === '删除任务') {
      res = gfDeleteTask(stat['Bàn tay vàng'], payload || {});
    } else if (typeof GF_DEF.act === 'function') {
      res = await GF_DEF.act(action, payload || {}, stat, {
        generate: backgroundGenerate,
        chat: () => { const c = ctx(); return c && Array.isArray(c.chat) ? c.chat : []; },
        record: openingRecord,
        W, D,
      });
    } else {
      res = { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };
    }
    if (!res || !res.ok) return res || { ok: false, why: 'Thao tác không có hiệu lực' };
    const parsed = gfSchema.safeParse(stat['Bàn tay vàng']);
    if (!parsed.success) return { ok: false, why: 'Dữ liệu sau thao tác không vượt qua kiểm định cấu trúc' };
    stat['Bàn tay vàng'] = parsed.data;
    await writeFloor(hit.floor, next);
    if (typeof GF_DEF.afterAct === 'function') {
      try { GF_DEF.afterAct(action, res, stat, { W, D, floor: hit.floor }); } catch (e) { console.warn(`[${NAME}] Lỗi đồng bộ sau khi ghi`, e); }
    }
    if (!opts.deferRefresh) syncBar();
    return { ...res, ok: true, stat, floor: hit.floor };
  } catch (e) {
    console.error(`[${NAME}] Thao tác ${action} thất bại`, e);
    return { ok: false, why: `Thao tác thất bại: ${(e && e.message) || e}` };
  } finally {
    writing = false;
  }
}

// ───────── Trang chính: thẻ khối chính văn & tab thanh trạng thái ─────────
let mounted = null;
function registry(key) {
  const m = W[key];
  if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
  return (W[key] = new W.Map());
}
const changed = () => { try { W.dispatchEvent(new W.Event('dl-ext-changed')); } catch (_) { /* trang chính đã đóng */ } };

function makeBridge() {
  return {
    act,
    syncBar,
    disabled: disabledReason,
    tones: typeof GF_TONES !== 'undefined' ? GF_TONES : null,
    data: typeof GF_DEF.pageData === 'function' ? GF_DEF.pageData() : null,
    extra: typeof GF_DEF.bridge === 'function' ? GF_DEF.bridge({ W, D, latestStat, syncBar }) : null,
    openPhone(app, opts) {
      try {
        if (W.__DL_PHONE__ && typeof W.__DL_PHONE__.openApp === 'function') { W.__DL_PHONE__.openApp(app, opts); return true; }
        if (W.DLPhone && typeof W.DLPhone.open === 'function') { W.DLPhone.open(); return true; }
      } catch (e) { console.warn(`[${NAME}] Mở Tiểu Điện Thoại thất bại`, e); }
      return false;
    },
    hasPhoneApi() { return !!(W.__DL_PHONE__ && typeof W.__DL_PHONE__.generate === 'function'); },
  };
}

function mount() {
  const info = GF_INFO[GF];
  const spec = new W.Function('GF', 'INFO', 'BRIDGE', GF_PAGE)(GF, info, makeBridge()) || {};
  const style = D.createElement('style');
  style.id = 'dl-gf-style-' + (info && info.key ? info.key : GF);
  style.textContent = spec.css || '';
  const old = D.getElementById(style.id);
  if (old) old.remove();
  D.head.appendChild(style);
  const blocks = registry('__DL_PROSE_BLOCKS__'), bar = registry('__DL_BAR_EXT__');
  const tags = [];
  for (const [tag, r] of Object.entries(spec.blocks || {})) { blocks.set(tag, r); tags.push([tag, r]); }
  if (spec.bar) bar.set('gf:' + GF, spec.bar);
  mounted = { spec, tags, style };
  changed();
}

function apply(stat, spec) {
  const sp = spec || (mounted && mounted.spec);
  if (sp && typeof sp.apply === 'function') {
    try { sp.apply(stat, D); } catch (e) { console.error(`[${NAME}] Không cập nhật được trạng thái trang`, e); }
  }
  if (typeof GF_DEF.onSync === 'function') {
    try { GF_DEF.onSync(stat, { mounted: !!mounted, W, D }); } catch (e) { console.warn(`[${NAME}] Lỗi hook đồng bộ`, e); }
  }
}

function unmount() {
  if (!mounted) return;
  const { spec, tags, style } = mounted;
  mounted = null;
  apply(null, spec);
  try {
    const blocks = W.__DL_PROSE_BLOCKS__, bar = W.__DL_BAR_EXT__;
    for (const [tag, r] of tags) if (blocks && blocks.get(tag) === r) blocks.delete(tag);
    if (bar && bar.get('gf:' + GF) === spec.bar) bar.delete('gf:' + GF);
    style.remove();
  } catch (_) { /* trang chính đã đóng */ }
  changed();
}

let timer = 0;
function refresh() {
  W.clearTimeout(timer);
  timer = W.setTimeout(() => {
    if (destroyed) return;
    const want = active();
    if (want && !mounted) mount();
    else if (!want && mounted) unmount();
    const stat = mounted ? latestStat() : null;
    apply(stat);
  }, 120);
}

// ───────── Khởi động & thu dọn ─────────
let destroyed = false;
function destroy() {
  if (destroyed) return;
  destroyed = true;
  W.clearTimeout(timer);
  for (const s of stops.splice(0)) { try { s(); } catch (_) { /* đã hủy */ } }
  if (typeof GF_DEF.onDestroy === 'function') {
    try { GF_DEF.onDestroy({ W, D }); } catch (_) { /* đã dọn */ }
  }
  unmount();
  try {
    if (W.__DL_EXT_SCHEMAS__ && W.__DL_EXT_SCHEMAS__.gf && W.__DL_EXT_SCHEMAS__.gf[GF] === gfSchema) delete W.__DL_EXT_SCHEMAS__.gf[GF];
  } catch (_) { /* ignore */ }
  try {
    if (W[GLOBAL] && W[GLOBAL].destroy === destroy) delete W[GLOBAL];
    if (GF === 'Nhóm Chat Xuyên Thời Đại') {
      if (W.__DL_GF_NHOM_CHAT__ && W.__DL_GF_NHOM_CHAT__.destroy === destroy) delete W.__DL_GF_NHOM_CHAT__;
      if (W['__DL_GF_跨时代聊天群__'] && W['__DL_GF_跨时代聊天群__'].destroy === destroy) delete W['__DL_GF_跨时代聊天群__'];
    }
  } catch (_) { /* trang chính đã đóng */ }
}
function start() {
  try { if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy(); } catch (_) { /* thể hiện cũ đã hết hiệu lực */ }
  const apiObj = {
    destroy, refresh, act,
    status: () => ({ 'Bàn tay vàng': GF, 'Chat hiện tại': chatGf(openingRecord(), latestStat()), 'Đang hiển thị': !!mounted }),
  };
  W[GLOBAL] = apiObj;
  if (GF === 'Nhóm Chat Xuyên Thời Đại') {
    try { if (W.__DL_GF_NHOM_CHAT__ && W.__DL_GF_NHOM_CHAT__ !== apiObj && typeof W.__DL_GF_NHOM_CHAT__.destroy === 'function') W.__DL_GF_NHOM_CHAT__.destroy(); } catch (_) { /* ignore */ }
    W.__DL_GF_NHOM_CHAT__ = apiObj;
    W['__DL_GF_跨时代聊天群__'] = apiObj;
  }
  registerSchema();
  for (const k of Object.keys(EVENTS)) on(k, () => {
    refresh();
    if ((k === 'GENERATION_STARTED' || k === 'GENERATION_STOPPED') && mounted) {
      W.setTimeout(() => {
        try {
          const sb = W.DLStatusBar;
          const tab = GF_INFO[GF] && GF_INFO[GF]['Thẻ tab'];
          if (sb && sb.state && sb.state.open && sb.state.page === tab) sb.render();
        } catch (_) { /* chưa có thanh trạng thái */ }
      }, 60);
    }
  });
  Promise.resolve(typeof waitGlobalInitialized === 'function' ? waitGlobalInitialized('Mvu') : null).then(() => {
    const M = window.Mvu || W.Mvu;
    if (destroyed || !M || !M.events) return;
    listen(M.events.VARIABLE_UPDATE_ENDED, (vars, before) => { guard(vars, before); refresh(); });
  }, () => {});
  const onGfChatEvt = () => {
    if (destroyed || !mounted) return;
    const stat = latestStat();
    apply(stat);
    syncBar();
  };
  if (GF === 'Nhóm Chat Xuyên Thời Đại') {
    try { W.addEventListener('dl-gfchat-changed', onGfChatEvt); stops.push(() => W.removeEventListener('dl-gfchat-changed', onGfChatEvt)); } catch (_) { /* ignore */ }
  }
  if (typeof GF_DEF.beforeGeneration === 'function') {
    const evGen = ((typeof window !== 'undefined' && window.tavern_events) || W.tavern_events || {}).GENERATION_AFTER_COMMANDS || 'GENERATION_AFTER_COMMANDS';
    listen(evGen, async (type, _opts, dryRun) => {
      if (destroyed || dryRun || type === 'quiet' || type === 'impersonate' || type === 'regenerate' || type === 'swipe' || !active() || writing) return;
      await GF_DEF.beforeGeneration({
        W, D,
        async settleBeforeSend(mutator) {
          if (writing) return;
          const hit = latestAiFloor();
          if (!hit || !hit.stat || !hit.stat['Bàn tay vàng'] || normGfId(hit.stat['Bàn tay vàng']['Loại hình']) !== GF) return;
          writing = true;
          try {
            const next = JSON.parse(JSON.stringify(hit.data));
            const changedItems = mutator(next.stat_data);
            if (Array.isArray(changedItems) && changedItems.length) {
              const parsed = gfSchema.safeParse(next.stat_data['Bàn tay vàng']);
              if (parsed.success) next.stat_data['Bàn tay vàng'] = parsed.data;
              await writeFloor(hit.floor, next);
              syncBar();
            }
          } catch (e) { console.warn(`[${NAME}] Tiền xử lý nhập sổ trước khi gửi thất bại`, e); }
          finally { writing = false; }
        },
      });
    });
  }
  if (typeof GF_DEF.onWorldbookUpdated === 'function') {
    const evWb = ((typeof window !== 'undefined' && window.tavern_events) || W.tavern_events || {}).WORLDINFO_UPDATED || 'worldinfo_updated';
    listen(evWb, () => { if (!destroyed) GF_DEF.onWorldbookUpdated(); });
  }
  refresh();
}
$(() => {
  try {
    start();
    window.addEventListener('pagehide', destroy, { once: true });
  } catch (e) { console.error(`[${NAME}] Khởi chạy thất bại`, e); }
});
// DL-VN-REMOTE-END
