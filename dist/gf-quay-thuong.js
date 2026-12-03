// DL-VN-REMOTE gf-quay-thuong.js 1.5.10
// Đấu La Bàn Tay Vàng · Quay Thưởng

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const GF = "Quay Thưởng";

const LUCK_LIB = {"Từ khóa":[{"Tên gọi":"Vị Diện Chung Linh","Phẩm cấp":"Thải","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Được trời đất ưu ái, gặp hiểm cảnh tự có khí số vị diện âm thầm che chở","Hiệu quả":"Mỗi phần truyện khi gặp tuyệt cảnh hoặc dị tượng có thể kích hoạt một lần vị diện che chở, nguyên tố thiên địa thiên vị giúp nhân vật chính đỡ một đòn tuyệt sát cùng đại tầng bậc; bế quan phá cảnh hấp thu gấp đôi, dễ dẫn động manh mối Thần khảo (không trực tiếp nhận Thần vị).","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Thiên Sát Cô Tinh","Thần Vẫn Thiên Phạt","Túc Địch Sách Mệnh"],"Văn phong":"Sông núi hữu linh, trời xanh riêng thiên vị một người nơi cõi này."},{"Tên gọi":"Thụy Thú Lâm Thế","Phẩm cấp":"Thải","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Tường thụy tụ thân, tư dưỡng bách thú và dẫn động khí số tiếp dẫn","Hiệu quả":"Tường thụy quanh thân tư dưỡng đồng tộc, Hồn thú thân cận tu vi đại tăng và tự nguyện hộ đạo; bản thân khi độ Thiên kiếp uy lực lôi kiếp giảm mạnh, sau khi kết nhân quả sâu đậm với cường giả có thể kích hoạt tiếp dẫn thuộc tính, khiến căn cơ đôi bên cùng tăng.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Thiên Kiếp Bội Chí","Thiên Sát Cô Tinh"],"Văn phong":"Một thú gánh khí vận, vạn rừng tắm kim huy."},{"Tên gọi":"Chúng Niệm Quy Tông","Phẩm cấp":"Thải","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Ức triệu hương hỏa niệm lực hồi lưu, củng cố căn cơ Thần vị","Hiệu quả":"Lòng kính ngưỡng chốn phàm gian có thể vượt giới ngưng tụ thành niệm lực hồi lưu, trong kịch chiến hồi phục Thần lực và Thần thức tăng vọt; thúc đẩy quyền bính Thần vị tiêu hao giảm nửa, có thể mượn lời cầu nguyện của tín đồ cách giới hiển thánh hộ mệnh một người, không vượt quá đại tầng bậc Thần giai hiện tại.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vẫn Thiên Phạt","Thần Vị Sinh Liệt","Chúng Bội Thân Ly"],"Văn phong":"Nơi chúng sinh khởi niệm, thần tọa vĩnh viễn chẳng nghiêng."},{"Tên gọi":"Vạn Kiếp Bất Ma","Phẩm cấp":"Thải","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Gân cốt trăm rèn không sụp, gánh chịu phản phệ cực hạn mà bất hoại","Hiệu quả":"Khi hấp thu hoàn vượt giới hạn, dung hợp nhiều Hồn cốt, ngưng tụ Song Hồn Hạch hoặc độ Thiên kiếp, nguy cơ nổ thể tẩu hỏa giảm xuống cực thấp; mỗi lần trọng thương lành hẳn, thể phách và căn cơ Hồn lực vĩnh viễn tinh tiến, lại cực khó bị kịch độc hay băng hỏa phi Thần cấp xâm thực.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Hoàn Phệ Chi Khu","Độc Mạch Phản Phệ","Tàn Khu Tảo Yêu","Võ Hồn Băng Giải"],"Văn phong":"Nghìn búa rèn ngọc cốt, vạn kiếp hiện chân thân."},{"Tên gọi":"Cơ Duyên Thiên Thành","Phẩm cấp":"Thải","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Vào hiểm địa ắt gặp kỳ ngộ, nhanh chân hơn người đoạt trước bí tàng","Hiệu quả":"Mỗi khi thám hiểm bí cảnh, hiểm địa hoặc nút thắt đại thế, ắt phát hiện thêm một cơ duyên ẩn giấu (Tiên thảo, cổ tịch, manh mối Hồn cốt hoặc kỳ tài), nhìn thấu trước sơ hở bí bảo của kẻ khác; ngoại vật thu được đều phù hợp bản thân và tuân theo giới hạn phong đỉnh.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tán Tài Đồng Tử"],"Văn phong":"Kẻ khác chín chết tìm chẳng thấy lối, dưới chân ngươi chính là cửa bí tàng."},{"Tên gọi":"Nghịch Mệnh Tranh Phong","Phẩm cấp":"Thải","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Chiến ý áp đảo tuyệt cảnh, tử chiến vượt cấp luôn có thể phá hạn","Hiệu quả":"Khi đối mặt cường địch cao giai cùng đại tầng bậc, chiến ý trong sáng, miễn nhiễm sợ hãi và quấy nhiễu tinh thần thông thường, điều kiện vượt cấp được khuếch đại toàn diện; mỗi trận huyết chiến sinh tử có thể lâm trận ngộ ra sơ hình Hồn kỹ tự sáng tạo hoặc làm lung lay một tầng bình cảnh tu vi.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Vách trời dẫu cao, vẫn dám xuất một kiếm."},{"Tên gọi":"Hồng Vận Tề Thiên","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Đường cùng thường hóa kỳ ngộ, chọn bảo tầm bí luôn chiếm tiên cơ","Hiệu quả":"Khi đặt chân vào hiểm địa hoặc rơi xuống tuyệt cảnh, rất dễ vô tình phát hiện động phủ cổ nhân, di chỉ bí cảnh hoặc manh mối mạch khoáng Tiên thảo; khi đấu giá, bốc thăm hay chọn bảo vật luôn nhờ trực giác chọn trúng món giá trị cao nhất và hợp bản thân nhất.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ kỳ ngộ viết lại ít nhất hai cục diện trọng đại trong phần truyện này và danh chấn đại lục","Tên sau tấn giai":"Khí Vận Sở Chung","Hiệu quả sau tấn giai":"Mỗi phần truyện khi chủ động thám bí hoặc cuốn vào đại thế đều nhận được một lần kỳ duyên xoay chuyển cục diện, Thần khảo và manh mối bí tàng gặp phải ắt chừa đường lui; dưới nguy cục cùng đại tầng bậc, môi trường thiên địa và thiên tượng ngẫu nhiên có thể âm thầm giúp thoát hiểm một lần."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"Nơi sơn cùng thủy tận, lại có tiên quang dẫn lối tiền đồ."},{"Tên gọi":"Tuyệt Xứ Phùng Sinh","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Tử cục ắt chừa sinh môn, mỗi phần truyện vào thời khắc nguy nan đều thoát chết trong gang tấc","Hiệu quả":"Khi gặp phục kích, vây giết trí mạng hoặc hiểm họa mất kiểm soát, mỗi phần truyện tối đa hai lần ắt sinh biến cố ngoài ý muốn (sụt đất, viện quân tình cờ tới hoặc chiêu thức địch hơi lệch), giúp nhân vật chính giữ mạng thoát thân, nhưng khó cản đòn nghiền ép trực diện vượt đại tầng bậc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần phản sát kình địch hoặc lật ngược thế cờ ngay trong cảnh trọng thương hấp hối","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Lúc cận tử ắt kích hoạt một lần hồi quang tiềm năng và dẫn dắt sinh cơ, sát chiêu cùng đại tầng bậc khó khiến bỏ mạng tại chỗ; sau khi trọng thương thoát hiểm thường trong họa được phúc, ngộ ra tuyệt chiêu giữ mạng hoặc bắt gặp kỳ trân trị thương."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tàn Khu Tảo Yêu"],"Văn phong":"Thế cục thập tử vô sinh, luôn chừa cho ngươi một tia thiên quang."},{"Tên gọi":"Thiên Mệnh Quy Tâm","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mang sẵn khí tượng thủ lĩnh, dễ thu phục hào kiệt đương thời và được các thế lực ủng hộ","Hiệu quả":"Khi lập tông, thống lĩnh quân đội hoặc chiêu mộ kỳ tài, lòng đề phòng ban đầu của đối phương giảm mạnh và dễ khuất phục quy phụ; thuộc hạ cùng đồng bạn đồng hành khi nghe lệnh nhân vật chính đều tăng sĩ khí và phối hợp, tốc độ bành trướng lẫn sức gắn kết của thế lực dựng nên vượt xa người thường.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thống lĩnh một phương thế lực đỉnh cấp hoặc liên quân xoay chuyển thắng bại đại chiến của phần truyện này","Tên sau tấn giai":"Nhân Hoàng Khí Tượng","Hiệu quả sau tấn giai":"Ngọn cờ đại nghĩa hay thực lợi chỉ hướng nào, sức hiệu triệu xuyên thế lực tăng gấp bội; quyết chiến trong tuyệt cảnh khiến chiến ý toàn quân ngưng tụ bất tán, thậm chí khiến cường giả trung lập và Phong Hào Đấu La du tán chủ động đầu quân nghe điều động."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly","Chúng Nộ Công Địch"],"Văn phong":"Vung tay hô một tiếng, tự có phong vân tùy hành."},{"Tên gọi":"Võ Hồn Thông Huyền","Phẩm cấp":"Kim","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Võ Hồn ẩn chứa tiềm năng lột xác sâu xa, dễ dẫn động thức tỉnh lần hai và cộng hưởng","Hiệu quả":"Khi tu luyện tới nút thắt then chốt, luyện hóa Tiên thảo cao giai hoặc dung hợp Hồn linh phù hợp, tăng mạnh cơ hội biến dị lương tính hoặc thức tỉnh lần hai cho Võ Hồn; mang cộng hưởng thiên nhiên với Võ Hồn bổ trợ, giảm rõ rệt ngưỡng mài giũa Võ Hồn Dung Hợp Kỹ.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thúc đẩy thành công một lần Võ Hồn tiến hóa hoặc sáng tạo nên Võ Hồn Dung Hợp Kỹ cao giai","Tên sau tấn giai":"Bản Nguyên Thông Thần","Hiệu quả sau tấn giai":"Căn cơ Võ Hồn viên dung không tì vết, độ ăn khớp với Hồn hoàn và Hồn cốt cao giai gần như hoàn mỹ; Võ Hồn Chân Thân bảy hoàn không bị phản phệ suy yếu, uy lực Võ Hồn Dung Hợp Kỹ vượt trội hơn hẳn tổ hợp thông thường."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích","Võ Hồn Băng Giải"],"Văn phong":"Phàm thai giấu chân long, chỉ đợi phong vân hóa vực sâu."},{"Tên gọi":"Song Hạch Thiên Thành","Phẩm cấp":"Kim","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hồn lực tự thành khí toàn, ngưng tụ Song Hồn Hạch giảm mạnh phản phệ","Hiệu quả":"Hồn lực vận chuyển mang sẵn thế xoáy hấp thu, tu luyện và hồi khí ở trung hạ giai tăng tốc rõ rệt; khi xung kích Phong Hào cùng Cực Hạn Đấu La để ngưng tụ đơn Hồn Hạch và Song Hồn Hạch (âm dương hỗ bổ hoặc đồng vị cộng chấn), nguy cơ nổ thể giảm đột ngột.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ngưng tụ thành công Song Hồn Hạch hoặc chín hoàn viên mãn củng cố vững chắc hồn hải","Tên sau tấn giai":"Hỗn Nguyên Hồn Hạch","Hiệu quả sau tấn giai":"Song Hồn Hạch sinh sôi bất tận, chiến đấu lâu dài chỉ cần không chịu trọng thương mang tính hủy diệt thì Hồn lực gần như cuồn cuộn không dứt; thi triển Hồn kỹ tiêu hao cao và Lĩnh vực giảm nửa gánh nặng, lại có thể tùy thời bình ổn chấn động Hồn lực."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hồn Lực Lậu Đẩu"],"Văn phong":"Đan điền xoáy thương hải, một hơi thu bát hoang."},{"Tên gọi":"Hung Thú Chân Thân","Phẩm cấp":"Kim","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Trong thân ẩn bá huyết Hung thú viễn cổ, độ kiếp lẫn Hóa hình đều mang kỳ uy","Hiệu quả":"Cùng niên hạn tu vi, Khí huyết, lân giáp và uy thế kỹ năng Hồn thú vượt xa đồng tộc, đối diện uy áp Phong Hào nhân loại chẳng hề nao núng; khi độ Thiên kiếp độ dẻo dai thú khu tăng mạnh, sau khi Hóa hình trùng tu vẫn lưu giữ một tia thái cổ thú uy và căn cơ thể phách.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện vượt qua một lần Thiên kiếp mười vạn năm hoặc đánh bại cường giả đỉnh cấp đồng giai","Tên sau tấn giai":"Thái Cổ Thú Hoàng","Hiệu quả sau tấn giai":"Nhất cử nhất động mang sẵn thú áp thái cổ, Hồn thú vạn năm bình thường thoáng thấy liền cúi đầu; uy năng thú kỹ bản mệnh và Lĩnh vực tăng vọt, thú khu tự lành kinh người, khi độ đại kiếp kế tiếp căn cơ sinh cơ càng dày dặn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Huyết Mạch Bài Xích"],"Văn phong":"Huyết mạch mười vạn năm chưa nguội, một tiếng trường khiếu chấn sơn lâm."},{"Tên gọi":"Thần Giáng Vô Ngại","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thấu hiểu trật tự hạ giới, hành tẩu phàm trần ít chịu bài xích của vị diện","Hiệu quả":"Khi chân thân hạ giới hoặc cách giới phóng chiếu, áp chế trật tự vị diện và truy cứu quy củ Thần Giới giảm nhẹ đáng kể, có thể ung dung thu liễm Thần lực can thiệp cục diện phàm gian hơn; phân thân phóng chiếu giảm mạnh tổn hao, khó tan rã sớm.","Cái giá":null,"Tấn giai":{"Điều kiện":"Âm thầm viết lại đại thế một giới dưới tiền đề không chạm phải phán quyết của Thần Giới","Tên sau tấn giai":"Đạp Trần Thần Tôn","Hiệu quả sau tấn giai":"Ra vào phàm trần như đi trên đất bằng, vừa có thể thu liễm triệt để thần uy né tránh giám sát thông thường, vừa có thể dùng cái giá cực nhỏ quy đổi Thần lực thành vĩ lực khống chế được nơi phàm gian, trường trú nhân gian mà chẳng tổn thương bản nguyên."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vẫn Thiên Phạt","Thần Vị Sinh Liệt"],"Văn phong":"Ngự chốn chín tầng trời cao, cũng có thể đặt chân hồng trần."},{"Tên gọi":"Thần Khảo Thùy Thanh","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Khí tức phù hợp tàn ý cổ thần, cực dễ dẫn động Thần khảo cao giai","Hiệu quả":"Khi đặt chân vào di tích cổ thần, bí đảo hay nơi lưu dấu tích hoặc bộc lộ ý chí cực hạn, rất dễ thu hút sự ưu ái của tiền bối Thần chỉ mà mở ra Thần khảo cao giai; lĩnh ngộ chân ý đề khảo nhanh hơn, tôi luyện khi qua khảo hạch dày dặn hơn (không trực tiếp ban Thần vị).","Cái giá":null,"Tấn giai":{"Điều kiện":"Liên tiếp vượt qua ba hạng mục Thần khảo cao giai hoặc giành được sự công nhận sâu sắc của Thần khí","Tên sau tấn giai":"Thần Tuyển Chi Tử","Hiệu quả sau tấn giai":"Độ thân hòa với Thần khảo và Thần khí tăng trưởng cực nhanh, lúc cận kề thất bại khảo hạch cấp độ xóa sổ có thể nhận thêm một cơ hội chỉnh đốn lại; Hồn hoàn Thần ban hoặc hồi đáp từ Thần khí thu được luôn bù đắp đúng điểm yếu lớn nhất của bản thân."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Thần Vẫn Thiên Phạt","Tuyệt Mệnh Tử Khế"],"Văn phong":"Chư thần rủ mắt nhìn xuống vạn năm, duy chỉ ngươi ứng triệu mà đến."},{"Tên gọi":"Dĩ Chiến Dưỡng Đạo","Phẩm cấp":"Kim","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Càng đánh càng hăng, trong huyết chiến kỳ phùng địch thủ phá cảnh thần tốc","Hiệu quả":"Mỗi khi trải qua một trận thực chiến ngang tài ngang sức hoặc hơi lép vế, sau trận độ ngưng thực Hồn lực và khống chế chiêu thức tinh tiến mạnh mẽ, dễ làm lung lay bình cảnh ngay trong khổ chiến; chém giết cường độ cao liên hồi không lộ vẻ mệt mỏi, càng về sau phong mang càng sắc bén.","Cái giá":"Khi sống lâu trong an nhàn và nhiều tháng liền không có thực chiến giao đấu, tĩnh tọa bế quan tiến cảnh chậm lại, tâm tình dễ sinh bức bối.","Tấn giai":{"Điều kiện":"Lấy yếu thắng mạnh đánh bại từ mười danh kình địch thành danh trở lên ở cùng đại tầng bậc","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong chiến đấu chịu thương tổn chỉ cần chưa mất chiến lực, khí thế và độ sắc bén chiêu thức không giảm mà còn tăng, có thể nhanh chóng nhìn thấu tuần hoàn chiêu thức cùng kẽ hở nối tiếp Hồn kỹ của cường địch, ép chín tuyệt kỹ ngay giữa tuyệt chiến."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Minh Tưởng Tĩnh Tâm"],"Văn phong":"Tĩnh thất chẳng tu ra được chân phong, chỉ có huyết chiến mới chứng đạo đồ."},{"Tên gọi":"Khí Đạo Thần Tượng","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Rèn đúc ám khí và Hồn đạo khí vừa điểm đã thông, thành khí dễ sinh linh tính","Hiệu quả":"Nghiên tập rèn đúc, ám khí, Hồn đạo khí hoặc pháp trận Đấu khải làm ít công nhiều, phẩm chất thành phẩm và độ dung hợp vượt xa người thường; khí vật bản mệnh tự tay đúc nên hay ôn dưỡng cực dễ thông linh, xung kích rèn đúc cao giai khó nổ lò hỏng vật liệu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tự tay đúc thành một món khí vật tuyệt phẩm chấn động đương thời hoặc Đấu khải chữ cao","Tên sau tấn giai":"Tạo Hóa Thần Công","Hiệu quả sau tấn giai":"Ám khí, Hồn đạo khí hoặc bộ phận Đấu khải qua tay luyện chế đều hồn nhiên thiên thành, khi dẫn động Nguyên Tố Chi Kiếp tỷ lệ thành công tăng vọt và ít tổn thương Khí huyết; cầm khí vật tự chế lâm địch độ ăn khớp đạt tới cảnh giới xuất thần nhập hóa."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Trăm tôi nghìn búa giáng xuống, sắt đá vô tri cũng có hồn."},{"Tên gọi":"Linh Đài Minh Kính","Phẩm cấp":"Kim","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thức hải trong trẻo như gương, muôn vàn huyễn mị khó xâm và nhìn thấu hư vọng","Hiệu quả":"Biển tinh thần vững chãi không tì vết, công kích tinh thần, huyễn cảnh, mị hoặc và tà hồn xâm thực cùng đại tầng bậc cực khó lay động tâm thần; giao thiệp với người khác đặc biệt nhạy bén trước sự ngụy trang, tốc độ phá giải cổ trận và ngưng tụ Lĩnh vực tinh thần tăng gấp bội.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện nhìn thấu Lĩnh vực tinh thần của cường địch hoặc phát giác ám cục đủ sức lật đổ thế lực","Tên sau tấn giai":"Thái Hư Thần Kính","Hiệu quả sau tấn giai":"Phòng ngự tinh thần kiên cố bất khả phá, có thể phản chấn dò xét tinh thần đồng giai và lập tức khóa chặt phương vị địch; khi đối quyết có thể trong khoảnh khắc điện quang hỏa thạch đoán trước quỹ đạo xuất chiêu cùng sơ hở Hồn kỹ của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn","Tà Niệm Đoạt Xá"],"Văn phong":"Gương sáng soi vực thẳm, vạn tà chẳng thể lay."},{"Tên gọi":"Tiên Thảo Thánh Thể","Phẩm cấp":"Kim","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Trăm cỏ thân hòa, dùng thiên tài địa bảo dược lực đều hóa thành căn cơ","Hiệu quả":"Khi nuốt Tiên thảo, đan dược kỳ trân hoặc hấp thu năng lượng thực vật trân quý không lo bài xích cuồng bạo, chuyển hóa dược lực gần như viên mãn lại cố bản bồi nguyên thêm; khi tu luyện ở linh địa bí cảnh, linh khí thiên địa tụ hội tăng gấp bội.","Cái giá":null,"Tấn giai":{"Điều kiện":"Luyện hóa ít nhất ba gốc Tiên thảo hiếm có hoặc kỳ trân đỉnh cấp và tiêu hóa viên mãn","Tên sau tấn giai":"Vạn Mộc Triều Tông","Hiệu quả sau tấn giai":"Phàm dùng kỳ trân đều có thể kích phát dược tính tiềm ẩn, thúc đẩy thể phách và Võ Hồn lột xác tầng sâu; miễn nhiễm tự nhiên với mọi chướng độc và ký sinh từ thực vật phàm tục, đến gần bí cảnh dược thảo tự có cảm ứng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Độc Mạch Phản Phệ"],"Văn phong":"Cỏ cây vốn vô tình, riêng vì ngọc cốt mà nở rộ."},{"Tên gọi":"Vượt Hạn Thừa Hoàn","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Kinh mạch cứng cỏi phi thường, giới hạn trên niên hạn hấp thu Hồn hoàn tăng vọt","Hiệu quả":"Khi hấp thu Hồn hoàn thông thường, niên hạn chịu đựng an toàn cao hơn người thường đồng giai khoảng năm thành (như hoàn thứ nhất có thể đạt hơn sáu trăm năm, tăng dần theo từng hoàn), nguy cơ nổ thể khi vượt giới hạn giảm mạnh, Hồn kỹ thành hình càng ngưng thực.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần liên tiếp hấp thu thành công Hồn hoàn vượt xa giới hạn thông thường","Tên sau tấn giai":"Vạn Hoàn Quy Tông","Hiệu quả sau tấn giai":"Giới hạn chịu đựng khi hấp thu hoàn và dung hợp Hồn linh cao giai gần như tăng gấp đôi, có thể thuần hóa thuộc tính Hồn thú hơi xung khắc, đồng thời Hồn hoàn hiện có chậm rãi tăng trưởng niên hạn theo tu vi nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hoàn Phệ Chi Khu","Bệnh Cốt Chi Ly"],"Văn phong":"Nơi người thường dừng bước, chính là lúc ta khởi hành."},{"Tên gọi":"Hồn Cốt Duyên Thâm","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Săn hồn thám bí dễ gặp kỳ cốt, dung hợp thuận lợi trưởng thành càng nhanh","Hiệu quả":"Khi đánh bại Hồn thú cao giai hoặc thám hiểm di tích cổ cường giả, xác suất rơi ra Hồn cốt và Ngoại phụ Hồn cốt vượt xa người thường, lại càng dễ khớp thuộc tính Võ Hồn bản thân; bài xích khi dung hợp cốt rất nhẹ, trưởng thành nhanh hơn (vẫn giữ quy tắc bảy vị trí duy nhất).","Cái giá":null,"Tấn giai":{"Điều kiện":"Thu thập đủ ít nhất ba khối Hồn cốt niên hạn cao hoặc một khối Ngoại phụ Hồn cốt","Tên sau tấn giai":"Thần Cốt Thiên Thành","Hiệu quả sau tấn giai":"Giữa nhiều khối Hồn cốt trong cơ thể sản sinh cộng hưởng ngầm, khi liên động thúc giục kỹ năng Hồn cốt thì hao tổn Hồn lực giảm mạnh mà uy lực tương hỗ tăng cao, giới hạn Hồn cốt trưởng thành theo tu vi chủ nhân được mở rộng đáng kể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"Cốt quý vạn phần hiếm, lại tự tìm vào lòng."},{"Tên gọi":"Lĩnh Vực Tiên Giác","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thấu tỏ vận luật Lĩnh vực, từ sớm đã chạm được ngưỡng cửa Lĩnh vực","Hiệu quả":"Khi rơi vào Lĩnh vực phe địch mức độ bị áp chế giảm nửa, nhanh chóng nắm rõ sơ hở lưu chuyển của Lĩnh vực đối phương; bản thân trong cơ duyên, Hồn hoàn cao giai hoặc thí luyện cực dễ ngộ ra Lĩnh vực thiên phú hoặc sớm thai nghén sơ hình Lĩnh vực.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện đánh vỡ một Lĩnh vực cấp Phong Hào và tu thành Lĩnh vực hoàn chỉnh của bản thân","Tên sau tấn giai":"Vạn Vực Độc Tôn","Hiệu quả sau tấn giai":"Lĩnh vực bản thân triển khai nhanh gọn lại mượn sâu địa lợi môi trường, va chạm với Lĩnh vực đồng giai tự nhiên chiếm ưu thế, giữa song Lĩnh vực hoặc chuyển đổi Lĩnh vực với Hồn kỹ gần như không chừa kẽ hở."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Một niệm mở giới vực, trời đất thu trong lòng bàn tay."},{"Tên gọi":"Huyết Mạch Áp Chế","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thân ẩn uy áp huyết mạch thượng vị, chấn nhiếp Thú Võ Hồn cùng nguồn và Hồn thú","Hiệu quả":"Khi đối địch Thú Võ Hồn hạ vị cùng nguồn hoặc Hồn thú cấp thấp, có thể phóng thích uy áp huyết mạch vô hình khiến chúng vận chuyển Hồn lực trì trệ, uy năng chiêu thức sụt giảm một hai thành; đối mặt huyết mạch cao giai áp ngược lại cũng giữ vững được Khí huyết không tan.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong giao phong trực diện dùng uy thế huyết mạch áp phục ba đối thủ Thú Võ Hồn đỉnh cấp hoặc Hung thú","Tên sau tấn giai":"Hoàng Huyết Trấn Thế","Hiệu quả sau tấn giai":"Uy áp huyết mạch có thể hóa thành trường khí thế thực chất, đè nặng Hồn sư cùng nguồn và Hồn thú đồng thời đánh tan quấy nhiễu tinh thần thông thường, lúc nguy cấp dẫn động Khí huyết sôi trào nâng vọt chiến lực thể phách trong thời gian ngắn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích"],"Văn phong":"Huyết mạch phân tôn ti, gặp Hoàng há dám chẳng cúi đầu."},{"Tên gọi":"Đại Khí Vãn Thành","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Nửa chặng đầu tích lũy dày dặn, bước vào cao giai liền phá cảnh như thủy triều","Hiệu quả":"Trước cấp năm mươi (hoặc tu vi vạn năm) tu luyện tuy không quá kinh diễm nhưng căn cơ cực vững; vượt qua ngưỡng phân thủy trung giai rồi, lúc xung kích Chân Thân cấp bảy mươi, Phong Hào cấp chín mươi và ranh giới cấp chín lăm thì lĩnh ngộ tăng vọt, rất hiếm khi kẹt cứng bình cảnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Bước vào Phong Hào cấp chín mươi hoặc vượt qua đại hạn mười vạn năm mà căn cơ viên mãn","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Từ cấp chín lăm trở lên thời gian lĩnh ngộ mỗi cấp rút ngắn hơn phân nửa so với người thường, căn cơ Hồn lực hùng hậu miên trường, trong trường chiến đồng cấp cả sức bền lẫn trần bộc phát đều vững vàng đè ép kình địch một bậc."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tảo Tuệ Tảo Chiết"],"Văn phong":"Ẩn mình mười năm chẳng ai hay, một sớm phá mây thiên hạ kinh."},{"Tên gọi":"Dĩ Sát Chứng Đạo","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Sát khí ngưng tụ bất tán, trăm trận máu lửa tôi luyện sát ý lạnh lẽo","Hiệu quả":"Sau khi chém giết cường địch hoặc trải qua chém giết thảm liệt, sát khí không ăn mòn lý trí mà ngược lại ngưng tụ thành phong mang thực chất; trong chiến đấu phóng thích sát ý có thể chấn nhiếp kẻ yếu, làm suy giảm phản ứng của chúng, lại cực dễ mượn thí luyện sát phạt để tu thành Lĩnh vực sát khí hoặc tuyệt kỹ.","Cái giá":"Ngày thường giữa chân mày mang sẵn hàn ý lẫm liệt, bách tính và chính phái ôn hòa mới gặp dễ sinh lòng sợ hãi đề phòng.","Tấn giai":{"Điều kiện":"Trải qua trăm trận chẳng đánh mất bản tâm và tự tay chém chết một túc địch đồng giai","Tên sau tấn giai":"Tu La Kiếm Tâm","Hiệu quả sau tấn giai":"Sát ý thu phóng tùy tâm, ẩn tức như người thường, khi bộc phát có thể khiến đối thủ đồng giai tâm thần chấn động, ra tay Hồn kỹ chậm nửa nhịp, đồng thời miễn nhiễm xâm thực tâm trí dạng cuồng bạo khát máu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Diện Thiện Vô Hại","Hồn Thú Thân Hòa","Mèo Chó Thân Cận"],"Văn phong":"Sát khí nhập cốt chẳng nhập ma, mũi kiếm chỉ đâu thảy sương lạnh."},{"Tên gọi":"Đào Hoa Chiếu Mệnh","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Phong nghi xuất chúng hồng trần duyên sâu, dễ kết túc duyên cùng tuấn kiệt đương thời","Hiệu quả":"Khi thâm giao với nhân vật có dung mạo, tài tình hoặc địa vị xuất chúng, đối phương tự nhiên dễ sinh hảo cảm và tò mò, trở lực tăng Tình ý giảm mạnh; lúc nguy nan thường có người ngưỡng mộ nhân vật chính âm thầm báo tin, tặng bảo vật hoặc ra mặt dàn xếp.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kết giao Tình ý sâu đậm sinh tử bất du với ít nhất hai nhân vật cốt lõi đương thời","Tên sau tấn giai":"Hồng Trần Tuyệt Luyến","Hiệu quả sau tấn giai":"Cùng người có Tình ý sâu đậm kề vai chiến đấu tâm ý tương thông, độ ăn khớp Võ Hồn Dung Hợp Kỹ và hợp kích tăng vọt; khi nhân vật chính lâm nguy, người thân cận bên cạnh luôn cảm ứng được ngay lập tức."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Tình Kiếp Phệ Tâm"],"Văn phong":"Nhất kiến khuynh tâm dễ, đồng hành bạc đầu khó, riêng ngươi vẹn cả đôi."},{"Tên gọi":"Vạn Thú Cộng Tôn","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Trời sinh uy nghi vương giả rừng hoang, bách thú nghe điều động chẳng phạm lãnh địa","Hiệu quả":"Khi ở khu tụ cư của Hồn thú, trừ túc địch ra thì Hồn thú dưới vạn năm thông thường tuyệt đối không chủ động quấy phá, còn có thể sai khiến Hồn thú trung hạ giai cảnh giới, dò đường hoặc cản bước truy binh; lúc nguy cấp có thể gọi tộc đàn lân cận trợ trận ngắn hạn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thống ngự một phương lãnh địa Hồn thú và chính diện đánh tan đội săn hồn cấp Phong Hào của nhân loại","Tên sau tấn giai":"Bách Thú Chi Vương","Hiệu quả sau tấn giai":"Uy danh vang xa khắp cả vùng núi rừng hoặc hải vực, ngay cả Hồn thú vạn năm cao giai cũng nguyện vâng lệnh nghe điều khiển, nhất cử nhất động trong lãnh địa thu trọn vào tai mắt, gặp cường địch vây tiễu có thể dẫn động thú triều quy mô nhỏ phá vây."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú"],"Văn phong":"Rừng sâu muôn thú đều cúi đầu, đất này ai dám động đao binh."},{"Tên gọi":"Kiếp Lôi Đoán Cốt","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Dẫn lôi đình Thiên kiếp tẩy luyện gân cốt, hóa kiếp sinh tử thành đại tạo hóa","Hiệu quả":"Khi đối mặt thế công thuộc tính lôi hoặc độ Thiên kiếp tu vi, khả năng kháng thương vượt xa đồng tộc, càng có thể nuốt dẫn lôi đình tàn dư tôi luyện gân cốt; sau mỗi lần cứng rắn đỡ sét đánh hoặc độ kiếp, niên hạn tu vi tăng vọt thêm và nhục thân càng mạnh hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Cứng rắn chống đỡ một lần Thiên kiếp hoàn chỉnh hoặc tuyệt kỹ Phong Hào thuộc tính lôi mà chẳng ngã","Tên sau tấn giai":"Lôi Kiếp Hóa Long","Hiệu quả sau tấn giai":"Thế công mang sẵn một tia lôi vận phá ma của Thiên kiếp, có sức xuyên thấu phụ trội đối với Hồn kỹ phòng ngự và Lĩnh vực; về sau khi đón đại kiếp càng có thể dẫn lôi tôi hồn, khiến tu vi liên tiếp bước qua các bậc thềm."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Kiếp Bội Chí","Bệnh Cốt Chi Ly"],"Văn phong":"Thiên lôi vốn muốn dứt mạng ta, ngược lại giúp thân ta đúc vảy vàng."},{"Tên gọi":"Quyền Bính Dư Vận","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Dấu ấn quyền bính Thần vị lưu lại miên trường, ban phúc và phong ấn lập ra khó tan","Hiệu quả":"Sau khi vận dụng quyền bính Thần vị lập ban phúc, phong ấn hoặc cải tạo một vùng địa giới, thời hạn hiệu lực và phạm vi tăng gấp đôi; thần khế và ấn ký lập nên cực khó bị ngoại lực chưa đạt cấp Thần Vương xóa bỏ, lại có thể tùy thời mượn ấn ký cách không cảm ứng dị động.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lưu lại nơi phàm gian một thần tích hoặc đạo thống trải qua năm tháng mà chẳng suy tàn","Tên sau tấn giai":"Thần Trạch Vạn Cổ","Hiệu quả sau tấn giai":"Ân trạch quyền bính có thể hóa thành giới vực thường trú, che chở tín đồ và thân quyến khỏi tà ma quấy nhiễu; khi nhân vật chính giao chiến trong phạm vi thần tích của bản thân, Thần lực hồi lưu nhanh hơn và uy năng quyền bính tăng thêm một thành."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt","Thần Vẫn Thiên Phạt"],"Văn phong":"Bước thần dẫu đi xa, dư uy trấn sơn hà."},{"Tên gọi":"Thần Trang Tự Dựng","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần trang, Thần khí tương dung cùng Thần thức, tổn hại tự lành và dần sinh diệu dụng","Hiệu quả":"Sau khi Thần khí, Thần trang hoặc Đấu khải chữ cao tùy thân bị hư tổn trong kịch chiến, đưa vào Thần thức ôn dưỡng vài ngày là có thể tự phục hồi, chẳng cần chạy khắp nơi tìm kiếm kỳ tài; ôn dưỡng lâu dài còn liên tục nâng cao độ thân hòa và kích phát vi hiệu hộ thân.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng Thần thức ôn dưỡng một bộ Thần trang hoặc một món Thần khí đạt tới viên dung hoàn toàn","Tên sau tấn giai":"Thần Binh Hóa Nhất","Hiệu quả sau tấn giai":"Thần khí, Thần trang sai khiến như cánh tay, triệu hồi chuyển đổi gần như tức thì mà tiêu hao giảm mạnh, khi chiến đấu có thể gánh thay bản thể một lần phản chấn trọng kích đồng giai, giữ cho cốt lõi Thần khu vô sự."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt"],"Văn phong":"Thần thức sớm tối nuôi, giáp vàng tự có linh."},{"Tên gọi":"Nhiên Huyết Phần Khu","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Trong tuyệt cảnh chủ động đốt máu đổi lực, bộc phát chiến lực kinh thế trong chốc lát","Hiệu quả":"Lúc lâm vào tử chiến sinh tử có thể chủ động thiêu đốt Khí huyết, trong vài hơi thở đến một nén nhang tiếp theo Hồn lực bộc phát, lực và tốc tăng vọt một bậc (kích hoạt trạng thái bộc phát mạnh), đủ sức cưỡng ép định đoạt thắng bại chỉ bằng một đòn trong hiểm cục cùng đại tầng bậc.","Cái giá":"Sau trận Khí huyết hao hụt, suy nhược liền ba đến năm ngày, trong thời gian đó rơi vào hạn chế suy yếu và hồi lưu Hồn lực giảm mạnh.","Tấn giai":{"Điều kiện":"Nhờ bộc phát đốt máu ba lần nghịch trảm cường địch mà không để lại ám thương vĩnh viễn","Tên sau tấn giai":"Dục Huyết Tu La","Hiệu quả sau tấn giai":"Thời hạn bộc phát đốt máu kéo dài và suy yếu sau trận giảm mạnh, trong lúc đốt máu miễn nhiễm đau đớn thông thường cùng khống chế làm chậm, còn có thể cưỡng ép phá vỡ một lần Hồn kỹ dạng giam cầm đồng giai."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu","Hỏa Hầu Lão Lạt"],"Văn phong":"Thà làm ngọn lửa thiêu thân ba nhịp thở, chẳng làm kẻ sống mòn dưới bậc thềm."},{"Tên gọi":"Danh Sư Dẫn Lộ","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Duyên quý nhân sâu nặng, nơi ngã rẽ thường gặp cao nhân ẩn thế dốc lòng chỉ điểm","Hiệu quả":"Khi rơi vào bình cảnh tu vi, khốn cảnh Võ Hồn hay lưu lạc dị hương, rất dễ ngẫu nhiên gặp Phong Hào Đấu La ẩn thế, thái đẩu học viện hoặc truyền nhân tuyệt học thưởng thức, chẳng những sẵn lòng chỉ điểm bí quyết tu hành, lúc nguy cấp còn có thể ra mặt che chở đôi phần.","Cái giá":null,"Tấn giai":{"Điều kiện":"Được ít nhất hai vị cao nhân ẩn thế truyền chân truyền và trò giỏi hơn thầy","Tên sau tấn giai":"Tân Hỏa Truyền Nhân","Hiệu quả sau tấn giai":"Rất dễ được phép xem bí tàng cốt lõi của tông môn hay học viện đỉnh cấp, nghiên tập Hồn kỹ tự sáng tạo, bí pháp và lý luận cao giai làm ít công nhiều, hành tẩu thiên hạ tự mang thể diện sư môn tôn quý."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly"],"Văn phong":"Thiên lý mã thường có, riêng ngươi bước nào cũng gặp Bá Nhạc."},{"Tên gọi":"Tinh Thần Hải Khoát","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thức hải rộng lớn hùng hậu, gánh chịu Hồn linh và lột xác Thần thức cực nhanh","Hiệu quả":"Tốc độ tu luyện Tinh thần lực tăng rõ rệt, sức chứa Hồn linh cao giai, Hồn cốt hệ tinh thần và khả năng chống dò xét tinh thần vượt xa Hồn sư cùng tu vi; uy áp tinh thần đồng giai dày dặn hơn, cực khó bị cường địch hệ tinh thần chấn thương Thức hải.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tinh thần lực bước vào cấp Phong Hào hoặc Linh Vực Cảnh và dùng uy áp nhiếp phục đồng giai","Tên sau tấn giai":"Thương Minh Thức Hải","Hiệu quả sau tấn giai":"Thức hải mênh mông vô tận, có thể phân tâm điều khiển tinh vi nhiều khí vật hoặc thi triển song hành nhiều Hồn kỹ, rào cản khi tiến tới Thần Nguyên Cảnh hay linh thức hóa thần mỏng đi đáng kể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn","Tà Niệm Đoạt Xá"],"Văn phong":"Một niệm thu biển lớn, Thức hải rộng tựa trời."},{"Tên gọi":"Cơ Quan Toán Tận","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thành phủ mưu lược thâm trầm, giỏi bày ám cục mượn thế kiềm chế quần hùng","Hiệu quả":"Khi trù tính mai phục, dụ địch vào sâu hay ứng xử giữa hoàng thất tông môn, luôn sớm nhìn ra mối họa ngầm và chuẩn bị sẵn hậu chiêu; bày cục thành thế thường lấy quân bài yếu bẩy các thế lực lớn tự tiêu hao lẫn nhau, mượn đao phá cục mà chẳng vướng nhân quả.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không dựa vũ lực nghiền ép, chỉ bằng trí mưu làm tan rã một đại cục của cường địch","Tên sau tấn giai":"Chấp Kỳ Thiên Hạ","Hiệu quả sau tấn giai":"Nhìn thấu điểm yếu lòng người cùng lợi hại thế lực rõ như xem chỉ tay, mỗi nước cờ hạ xuống đều ép đối thủ vào tử địa tiến thoái lưỡng nan; đối mặt liên hoàn âm mưu của kẻ khác cũng cực khó bị che mắt hoàn toàn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Thiên hạ thảy bàn cờ, chúng sinh phần lớn bước trong tính toán."},{"Tên gọi":"Thương Hải Thông Thần","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Giám bảo sinh tài bách chiến bách thắng, lấy tài lực hùng hậu khuấy động tài nguyên","Hiệu quả":"Trực giác về giá cả kỳ trân, kim loại hiếm và Hồn cốt cực chuẩn, thường mua hời được trân tài ở chợ đen và đấu giá hội; tuyến buôn qua tay lời lãi hậu hĩnh, lo liệu tài nguyên tu luyện, chế tạo khí vật và mua chuộc tình báo tuyệt mật chưa từng túng thiếu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ tài phú và thương mạch chi phối huyết mạch tài nguyên chiến lược của một thành hoặc một tông môn","Tên sau tấn giai":"Phú Khả Địch Quốc","Hiệu quả sau tấn giai":"Mạng lưới thương nghiệp trải khắp yếu xung đại lục, bất kỳ kỳ dược, kim loại hiếm hay tình báo tuyệt mật nào đều có thể vung tiền mở đường mua được, còn có thể lấy tài lực tài trợ thế lực đỉnh cấp hoặc mời cường giả ra tay."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Dòng vàng chảy tới đâu, kỳ trân tự gõ cửa."},{"Tên gọi":"Tá Thế Hóa Lực","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Chiêu thức tròn chuyển như nước, giỏi triệt kình lực thô bạo và dẫn chiêu địch phản phệ","Hiệu quả":"Khi đối mặt thế công mãnh liệt hay trọng khí giáng xuống, có thể trút bỏ chuẩn xác hơn ba thành xung kích và thuận thế dẫn lệch chiêu địch; trong giao đấu dây dưa liên miên, mỗi lần hóa giải một đòn trọng kích thì độ xuyên thấu và chuẩn xác của đòn phản kích kế tiếp lại tăng theo.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lấy nhu thắng cương chính diện đánh bại kình địch hệ Cường Công cao hơn một hoàn trở lên","Tên sau tấn giai":"Tứ Lượng Bạt Thiên Cân","Hiệu quả sau tấn giai":"Triệt lực phản kích xuất thần nhập hóa, thậm chí có thể làm chệch hướng Hồn kỹ tầm xa hoặc tia xạ đồng giai dội ngược về trận địch, khiến kình địch hệ Cường Công ném chuột sợ vỡ bình, càng đánh càng túng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Mặc ngươi sức nặng ngàn cân, vào thái cực của ta thảy hóa thành gió."},{"Tên gọi":"Tiềm Ảnh Vô Tung","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thu liễm hơi thở giấu hình trời ban, ẩn nấp thám thính và độn tẩu xứng danh tuyệt kỹ","Hiệu quả":"Khi chủ động thu liễm Hồn lực và sát khí, cường giả cao hơn một hai tiểu giai cùng đại tầng bậc cũng khó phát giác tung tích; mượn bóng tối, cây cỏ hoặc đám đông thoát thân cực khó bị khóa định truy tung, đòn đầu tập kích ngầm ắt mang ưu thế bất ngờ phá phòng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lẻn vào trọng địa cốt lõi ngay dưới mí mắt cường địch cấp Phong Hào hoặc đồng giai rồi toàn thân rút lui","Tên sau tấn giai":"Vô Ảnh Vô Tướng","Hiệu quả sau tấn giai":"Thân hình khí tức hòa làm một với môi trường, quét dò tinh thần thông thường và pháp trận cảnh giới khó phát báo động; thoát chiến vài hơi thở là xóa sạch dấu vết, hệ Mẫn Công đỉnh cấp cũng khó lần ra hướng đi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Tinh Phủng Nguyệt"],"Văn phong":"Đến vô ảnh, đi vô trần, chỉ lưu bóng rỗng kinh hồn địch."},{"Tên gọi":"Hóa Hình Ẩn Tức","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Hóa hình trùng tu thú khí thu liễm sạch sẽ, khó bị Phong Hào Đấu La liếc mắt nhìn thấu","Hiệu quả":"Khi Hồn thú Hóa hình hành tẩu nhân thế, Phong Hào Đấu La thông thường nếu không áp sát dò xét sâu cực khó phát hiện chân thân Hồn thú; giai đoạn trùng tu tự ngưng Hồn hoàn có căn cơ dày dặn hơn, lại khó kích động bản năng cảnh giác của kẻ săn hồn nhân loại.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trạng thái Hóa hình bình yên đột phá kỳ thành thục bảy hoàn mà chưa từng lộ chân thân","Tên sau tấn giai":"Nhân Thú Vô Gian","Hiệu quả sau tấn giai":"Trừ Cực Hạn Đấu La cầm bí bảo áp sát kiểm nghiệm hoặc Thần chỉ ra, thế gian chẳng ai phân biệt được xuất thân Hồn thú; khi trùng tu cận kề kỳ hóa thần cấp chín mươi có thể sớm gọi về một phần căn cơ bản thể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Sát Khí Ngoại Lộ"],"Văn phong":"Trút sạch vảy lông vào hồng trần, ai hay chúa tể rừng sâu thuở xưa."},{"Tên gọi":"Thú Vực Thiên Thành","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Thân hợp địa lợi núi biển nguyên sinh, tác chiến sân nhà uy thế đại tăng","Hiệu quả":"Khi ở trong môi trường nguyên sinh phù hợp thuộc tính bản thân (rừng rậm, Cực Bắc, biển sâu, núi lửa...), hồi phục Hồn lực và tốc độ đại tăng, uy lực kỹ năng Hồn thú bản mệnh tăng khoảng hai thành, lại dễ sớm chạm tới ngưỡng cửa Lĩnh vực Hồn thú hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đánh lui hoặc chém giết một cường địch cấp Phong Hào xông vào lãnh địa ngay tại sân nhà nguyên sinh","Tên sau tấn giai":"Thương Hải Tang Điền","Hiệu quả sau tấn giai":"Có thể dẫn dắt nguyên khí địa mạch trong chu vi trăm trượng để tinh chỉnh cục bộ môi trường, dẫu rời khỏi sào huyệt nguyên sinh tác chiến vẫn có thể giữa không trung tạo nên một sân nhà phiên bản rút gọn có lợi cho bản thân."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một cỏ một cây thảy cánh tay ta, nghìn dặm sơn hà làm khiên chắn ta."},{"Tên gọi":"Thần Thức Động Vi","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần thức ngưng tơ dò xét kín đáo, khó chọc giận cường giả đồng giai","Hiệu quả":"Thần thức trinh sát từ xa mảnh mai không tiếng động, Thần chỉ hoặc Chuẩn Thần đồng giai cực khó phát giác sự dò xét mà coi là khiêu khích; đặc biệt nhạy bén với khe nứt không gian, sát trận ẩn giấu và sự bất hợp lý nhỏ nhặt của thân phận ngụy trang, thường phòng bị ám toán trước một bước.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ Thần thức dò xét ngầm hóa giải trước một lần mai phục tuyệt sát do cường địch đồng giai bày ra","Tên sau tấn giai":"Minh Sát Thu Hào","Hiệu quả sau tấn giai":"Thần thức như sợi tơ xuyên thấu tầng tầng che chắn, vừa có thể khóa chặt chuẩn xác điểm yếu cùng hư thực Hồn Hạch phe địch, vừa có thể truyền tin không tiếng động ngoài trăm dặm mà không bị kẻ khác nghe trộm."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ"],"Văn phong":"Sợi tơ lướt nghìn dặm, lặng lẽ thấu chân tướng."},{"Tên gọi":"Bách Độc Bất Xâm","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Kinh mạch kỳ dị, kịch độc và mê yên phàm tục khó lòng tổn thương phế phủ","Hiệu quả":"Khi gặp kịch độc, mê yên, dược tề tê liệt hoặc hồn kỹ hệ độc không phải cấp Thần, độc tính suy giảm mạnh và dễ tự bức xuất ra ngoài; thường ngày tiếp xúc độc thảo hay luyện chế độc khí không tự thương tổn bản thân, thậm chí có thể mượn vi độc tôi luyện khí huyết.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nuốt vào hoặc trực diện gánh chịu một loại kịch độc cấp Phong Hào rồi luyện hóa thành công cho bản thân sử dụng","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Chí độc phàm tục ngược lại hóa thành thuốc bổ; khi trúng kịch độc không những vô thương mà còn có thể tạm gắn dư độc lên hồn kỹ hoặc khí vật của bản thân để đáp trả đối thủ, khiến Phong Hào Đấu La hệ độc bó tay hết cách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Độc Mạch Phản Phệ"],"Văn phong":"Rượu độc vào họng tựa sương thanh, ngũ độc gặp ta tự tiêu tan."},{"Tên gọi":"Thiên Sinh Thần Lực","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Gân cốt trầm hùng, chưa vận hồn lực đã mang vĩ lực nứt đá lở non","Hiệu quả":"Khí lực thuần túy và sức bùng nổ của nhục thân vượt xa đồng giai; cận chiến chém giết, vung trọng khí hay ngạnh kháng Hồn sư cường công đều nắm chắc thượng phong; dẫu rơi vào cảnh hồn lực cạn kiệt hoặc bị cấm kỹ, vẫn có thể dựa vào man lực xé toạc khe hở huyết chiến phá vây.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không dựa tăng phúc hồn kỹ, chỉ dùng khí lực nhục thân chính diện áp chế Hồn sư cường công cao hơn một hoàn","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Giơ tay nhấc chân ẩn chứa kình lực ngàn cân sụp đổ, vòng bảo hộ hồn lực và giáp cứng thông thường khó lòng đỡ nổi; khi giáp lá cà đọ sức có thể trực tiếp chấn tán hồn kỹ cường công đang tụ lực của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Một lực phá mười khéo, vạn xảo khó địch sức ngàn cân."},{"Tên gọi":"Hồn Kỹ Tinh Vi","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thu phóng hồn kỹ cực kỳ tinh tế, tiết kiệm sức, tăng hiệu quả và giỏi phân tâm biến hóa","Hiệu quả":"Khi thi triển hồn kỹ tiêu hao hồn lực giảm khoảng hai thành, ra chiêu nhanh hơn và có thể vi chỉnh quỹ đạo giữa chừng; tu tập phân tâm khống chế, nối chiêu hồn kỹ và tự sáng tạo hồn kỹ tiến bộ thần tốc, thực chiến hiếm khi phí phạm hồn lực dư thừa.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trận đối quyết chính thức sáng tạo và tung thành công một thức hồn kỹ tự sáng tạo khiến đồng giai kinh diễm","Tên sau tấn giai":"Kỹ Cận Hồ Đạo","Hiệu quả sau tấn giai":"Có thể dung hợp vô thanh hai thức hồn kỹ hoàn thấp để phát tức thì, tạo nên kỳ hiệu phức hợp ngoài sức tưởng tượng; hồn kỹ từ hồn hoàn niên hạn thấp sau khi được phân giải tinh vi thì đến giai đoạn Phong Hào vẫn hữu dụng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hồn Lực Lậu Đẩu"],"Văn phong":"Trong khoảng hào ly thấy càn khôn, một phần hồn lực dùng thành hai."},{"Tên gọi":"Đoán Thể Như Cương","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Da màng gân cốt tựa huyền thiết, sở trường chịu đòn nặng và huyết chiến trường kỳ","Hiệu quả":"Phòng ngự vật lý và khả năng kháng chấn động tăng mạnh, hứng chịu đòn cường công đồng giai hoặc dư ba oanh kích rất khó tổn thương tạng phủ; sau trọng thương tốc độ cầm máu nối xương vượt xa người thường, cực kỳ thích hợp làm tuyến đầu gánh hỏa lực chính diện.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện hứng trọn ba chiêu tuyệt kỹ đồng giai mà vẫn sừng sững không ngã rồi lật ngược đánh bại đối thủ","Tên sau tấn giai":"Kim Cương Bất Hoại","Hiệu quả sau tấn giai":"Khoảnh khắc trúng đòn, hồn lực ngoài da tự động ngưng thuẫn triệt lực, lợi nhận xuyên giáp thông thường khó lòng phá phòng; mang ngoại thương nhẹ hoặc vừa thì động tác và chiến lực hầu như không bị ảnh hưởng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Đao kiếm chạm thân vang tiếng thép, một thân thiết cốt ngạo giữa mênh mông."},{"Tên gọi":"Khí Trận Kỳ Tài","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Tinh thông cơ quan trận văn, tu tập ám khí, hồn đạo khí và đấu khải hiệu quả gấp bội","Hiệu quả":"Khi khắc họa pháp trận cốt lõi, cải tạo hồn đạo khí, chế tạo lắp ráp ám khí hoặc rèn giũa linh kiện đấu khải, cơ giáp, tỷ lệ hư hỏng thất bại giảm mạnh còn hiệu suất tăng gấp đôi; thực chiến điều khiển nhiều khí vật cùng lúc vô cùng thuần thục, dễ nhìn thấu điểm yếu khí vật của địch.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tự tay chế tạo được khí vật hoặc linh kiện tinh lương vượt cấp số hoàn hiện tại của bản thân một bậc","Tên sau tấn giai":"Trận Văn Thông Linh","Hiệu quả sau tấn giai":"Tiện tay điều chỉnh liền khiến uy năng ám khí, hồn đạo khí hay cơ giáp trong tay tạm thời tăng lên một bậc; đối mặt phòng tuyến khí trận của địch chỉ liếc mắt đã khóa chặt tiết điểm cốt lõi để phá giải."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một nét khắc linh văn, tử vật hóa thần phong."},{"Tên gọi":"Xảo Thiệt Như Hoàng","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngôn từ sắc bén viên dung, đàm phán, ly gián hay thoát thân đều nhờ tài ăn nói","Hiệu quả":"Khi giao thiệp với quyền quý, tông chủ hay thế lực đối địch, rất dễ đánh trúng tử huyệt lợi ích buộc đối phương nhượng bộ; rơi vào vòng vây thẩm vấn vẫn dựa vào lời lẽ kín kẽ không kẽ hở để câu giờ, chuyển hướng nghi kỵ, thậm chí kích động nội bộ địch xâu xé nhau.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉ bằng khẩu tài sắc bén làm tan rã một cuộc vây tiễu liên thủ của nhiều thế lực nhắm vào phe mình","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Lên tiếng nơi công khai tự mang sức thuyết phục nhiếp người, chỉ dăm ba câu đã có thể xoay chuyển dư luận, làm rã sĩ khí phe địch, trong các cuộc điều đình giữa những đại thế lực luôn giành được phần lợi béo bở nhất."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly"],"Văn phong":"Ba tấc lưỡi không sờn, thắng cả mười vạn binh."},{"Tên gọi":"Lâm Nguy Bất Loạn","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Núi sập trước mặt sắc không đổi, giữa tử cục đầu óc càng thêm thanh minh","Hiệu quả":"Khi bất ngờ bị đánh lén, thú triều bao vây hoặc địch đông ta ít tuyệt đối không hoảng loạn, giác quan lập tức trầm tĩnh, trong chớp mắt chọn ra lộ tuyến né tránh và phá cục ổn thỏa nhất; các nhiễu loạn tinh thần dạng hù dọa uy áp mất phần lớn tác dụng với nhân vật chính.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong hiểm cục toàn đội rối loạn, một mình giữ vững trận tuyến và dẫn đội phá vây","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong tuyệt cảnh tốc độ phản ứng của bản thân tăng vọt rõ rệt, khí độ trầm ổn còn giúp đồng đội bên cạnh không tan rã, khiến đòn gây áp lực tâm lý và chiến thuật dương đông kích tây của cường địch hoàn toàn vô hiệu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Khi sóng dữ vỗ bờ, chỉ đèn tâm ta chẳng lay."},{"Tên gọi":"Đan Dược Lương Tướng","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhìn cỏ biết tính, dùng thuốc hay thực bổ đều khử tạp tăng hiệu","Hiệu quả":"Liếc mắt nhận ra tuổi thuốc và dược tính tương khắc của thảo dược, tuyệt đối không uống nhầm độc thảo hay mua phải thuốc giả; khi dùng đan dược trị thương hồi khí hoặc hồn kỹ hệ thực phẩm, thời gian phát huy rút ngắn một nửa và lượng hồi phục tăng thêm khoảng ba thành.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng dược thạch hoặc thuật thực bổ cứu sống tính mạng một cường giả đang hấp hối","Tên sau tấn giai":"Dược Vương Thánh Thủ","Hiệu quả sau tấn giai":"Có thể tùy địa lấy nguyên liệu điều chế bí dược giải độc, cố bản và trị thương hiệu quả cao, ngay cả nội thương ám tật mà y sư thường bó tay cũng nhổ bỏ dần được, khiến cường giả khắp nơi cam lòng mang ân tình."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Độc Mạch Phản Phệ"],"Văn phong":"Thuốc hay vốn đắng miệng, vào bụng người hết thảy hóa xuân."},{"Tên gọi":"Tật Phong Lược Ảnh","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thân pháp linh động mau lẹ, đoạt tiên cơ và bôn tập vạn dặm đều xuất chúng","Hiệu quả":"Tốc độ di chuyển, bùng nổ đổi hướng và đằng na trên không nhanh hơn hẳn đồng giai, khai chiến phần lớn đoạt được tiên thủ; bôn tập đường dài hay rút lui khẩn cấp tốn ít sức hơn, hồn kỹ khống chế phạm vi thông thường rất khó vây khốn chặt nhân vật chính.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không mượn ngoại vật, chính diện cắt đuôi cuộc truy sát của cường giả hệ mẫn công cao hơn mình một hoàn","Tên sau tấn giai":"Súc Địa Thành Thốn","Hiệu quả sau tấn giai":"Né tránh cự ly ngắn gần như chỉ còn tàn ảnh, giao phong rất dễ vòng ra điểm mù thị giác của cường địch để tập kích bất ngờ; chiến cục bất lợi chỉ cần không gian chưa bị phong tỏa hoàn toàn thì có tám phần nắm chắc toàn thân rút lui."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Gió vừa nổi nơi ngọn bèo xanh, thân đã vượt qua trùng non."},{"Tên gọi":"Thế Gia Để Uẩn","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thừa hưởng di trạch ẩn mạch cổ tộc, thông hiểu bí văn và giữ lại ám tuyến năm xưa","Hiệu quả":"Thông thuộc quy củ các đại tông môn, điểm yếu bí mật của thế lực và truyền thuyết cổ bí cảnh, chu toàn với tầng lớp cao không dễ lộ sơ hở; mỗi khi nguy cấp hoặc khan hiếm vật tư quý, có thể tìm lại nhân mạch cũ ở đại thành để ngầm móc nối thu xếp.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉnh hợp mạch cũ dệt nên mạng lưới tình báo bí mật đủ sức ảnh hưởng cả một quốc gia","Tên sau tấn giai":"Quyền Khuynh Ám Mạc","Hiệu quả sau tấn giai":"Gió lay cỏ động trong thiên hạ phần lớn đều lọt tai trước ba ngày, giao dịch ngầm và động tĩnh phục binh của các thế lực khó thoát tai mắt, hành sự hạ cờ luôn đi trước người một bước."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly"],"Văn phong":"Bóng xưa trăm năm chung đỉnh phú quý, hóa thành vài quân cờ ngầm trong tay áo."},{"Tên gọi":"Linh Mâu Đỗng Sát","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thị lực thanh minh nhạy bén, giỏi quan sát quỹ tích hồn lực và sơ hở ngụy trang","Hiệu quả":"Ban đêm nhìn vật rõ ràng, bắt cực chuẩn quỹ đạo tốc độ cao, đường bay ám khí và thần sắc nhỏ nhặt; giao đấu vài hiệp đã nắm rõ thói quen vận chuyển hồn lực cùng tiết điểm tụ lực của đối thủ, nâng cao mạnh độ chuẩn xác khi né tránh và phản kích.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không có phụ trợ hệ tinh thần, chỉ dựa vào nhãn lực khám phá tuyệt mệnh sát chiêu của cường địch ẩn nấp","Tên sau tấn giai":"Phá Vọng Kim Đồng","Hiệu quả sau tấn giai":"Có thể nhìn xuyên huyễn tượng thông thường, sương mù và dịch dung ngụy trang, nhìn thẳng hư thực hồn hạch cùng chỗ mỏng yếu trên hộ tráo của cường địch, bắn tỉa tầm xa hay điểm huyệt phá phòng chuẩn xác kinh người."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đôi mắt tựa nước thu, một ánh nhìn thấu mười tầng sa."},{"Tên gọi":"Nguyên Tố Thân Hòa","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Dùng chung"],"Giới thiệu":"Được nguyên tố thiên địa ưu ái sâu sắc, công thủ đồng thuộc tính như cá gặp nước","Hiệu quả":"Khi thi triển công thủ nguyên tố thuộc tính chính có thể dẫn dụ nguyên tố tự do trong thiên địa tăng phúc uy năng khoảng hai thành, đồng thời sát thương chịu từ chiêu thức đồng thuộc tính của địch giảm rõ rệt; tại khí hậu hay địa hình phù hợp, hồn lực hồi phục đặc biệt nhanh chóng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đẩy ngộ tính thuộc tính chính của bản thân lên ngưỡng cửa cận kề thuộc tính cực hạn","Tên sau tấn giai":"Nguyên Tố Chi Chủ","Hiệu quả sau tấn giai":"Khi giao chiến có thể cướp đoạt năng lượng tự do đồng thuộc tính do địch phóng thích trên chiến trường để phản bổ bản thân; hồn kỹ của cường địch đồng thuộc tính chưa đạt cực hạn trước mặt nhân vật chính đều bị giảm mạnh uy năng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Huyết Mạch Bài Xích"],"Văn phong":"Thiên địa vạn tượng tự hô ứng, giơ tay đều là linh khí đồng nguyên."},{"Tên gọi":"Chúng Tinh Phủng Nguyệt","Phẩm cấp":"Tím","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Phong thái rạng ngời, sức hút tự nhiên tốt, nơi công khai rất dễ nổi bật xuất chúng","Hiệu quả":"Khi tham gia đại tỉ, khảo hạch, yến tiệc hoặc mới bước vào vòng giao tế mới, lời nói việc làm rất dễ chiếm thiện cảm của sư trưởng, giám khảo và đồng bối; mọi người thường suy đoán nhân vật chính theo chiều hướng tốt, danh vọng thế lực tăng cực nhanh, lỗi nhỏ thường được khoan dung.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đoạt giải nhất tại thịnh hội hoặc đại tái được toàn đại lục chú mục, giành trọn sự kính ngưỡng của vạn người","Tên sau tấn giai":"Vạn Chúng Quy Vọng","Hiệu quả sau tấn giai":"Thanh danh truyền khắp đại lục, đi tới đâu cũng được lễ ngộ, tiểu nhân tầm thường chẳng dám làm khó ra mặt; khi lên tiếng hiệu triệu, tuấn kiệt đồng bối và hào cường địa phương phần nhiều đều nể vài phần mặt mũi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly","Sát Khí Ngoại Lộ","Chúng Nộ Công Địch","Huyết Trái Nan Thường","Tiềm Ảnh Vô Tung","Thần Uy Liễm Trần"],"Văn phong":"Nơi quần anh hội tụ, ánh nhìn luôn bất giác đổ dồn lên một thân ngươi."},{"Tên gọi":"Tá Hoa Hiến Phật","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Giỏi quan sát cường địch tranh đấu, giữa hỗn chiến luôn khéo tay ngư ông đắc lợi","Hiệu quả":"Khi bị cuốn vào hỗn chiến nhiều thế lực hoặc cuộc tranh đấu giữa hồn thú, rất dễ liếc thấy trọng bảo không người trông coi, con mồi trọng thương hay mật đạo rút lui; sau khi tiện tay ngư ông đắc lợi hiếm khi bị hai bên thắng bại phát hiện ghi hận ngay lập tức.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần toàn thân rút lui khỏi hỗn chiến giữa nhiều cường địch và mang đi chiến lợi phẩm cốt lõi","Tên sau tấn giai":"Duật Bạng Đắc Lợi","Hiệu quả sau tấn giai":"Bẩm sinh đánh hơi được khe hở trong cuộc đấu trí giữa các thế lực, thường dùng cái giá cực nhỏ kích động các phe đối địch sớm khai chiến, còn mình đứng sau màn ung dung thu tài nguyên và ân tình."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ"],"Văn phong":"Hai hổ tranh núi máu chưa khô, đã có người cười nhận tàn trân."},{"Tên gọi":"Nghịch Cảnh Thối Hồn","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Ở trong tuyệt địa áp lực cao càng gặp trắc trở càng dũng mãnh, hiệu suất khổ tu vượt hơn ngày thường","Hiệu quả":"Khi tu luyện trong trọng lực trường, nơi cực hàn nắng gắt, uy áp cao giai hay tuyệt địa khổ tu, chẳng những sức chịu đựng tăng gấp đôi mà hiệu suất tinh lọc và mài giũa hồn lực còn cao hơn ngày thường năm thành; sau khi chịu đả kích thảm bại tâm khí không suy mà ngược lại tăng lên.","Cái giá":null,"Tấn giai":{"Điều kiện":"Khổ tu nơi tuyệt địa cực đoan hơn một năm rồi liên tiếp phá bình cảnh xuất quan","Tên sau tấn giai":"Bách Luyện Thành Cương","Hiệu quả sau tấn giai":"Mọi hoàn cảnh chuyển xấu, ngoại lực áp chế hay thí luyện phong cấm tu vi đều khó khuất phục ý chí chiến đấu của nhân vật chính, trái lại không ngừng hóa thành nền tảng hùng hậu; ngày phá phong xuất quan chiến lực ắt tăng vọt."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Gió tuyết đè tùng xanh, càng bị ép cong sống lưng càng sừng sững."},{"Tên gọi":"Linh Dược Tầm Tung","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Hồn thú"],"Giới thiệu":"Khứu giác nhạy bén, rừng rậm khe sâu dễ tìm kỳ hoa dị thảo và linh tuyền","Hiệu quả":"Khi băng qua hoang dã, rừng rậm hay biển sâu, trong vòng trăm trượng hễ có linh thảo từ trăm năm trở lên, thiên tài địa bảo hoặc mắt linh tuyền liền sinh cảm ứng rõ rệt; lúc hái lượm cũng đánh hơi trước được hồn thú thủ hộ và độc chướng thiên nhiên.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào bản năng tìm được rồi thủ hộ hoặc luyện hóa một gốc tiên thảo hiếm thế vạn năm","Tên sau tấn giai":"Bách Thảo Linh Tị","Hiệu quả sau tấn giai":"Phạm vi cảm ứng mở rộng tới vài dặm, phân biệt được độ chín của dược thảo và vật cộng sinh tương sinh, ngay cả khi lẻn vào vườn thuốc nhân loại hay sâu trong bí tàng cũng chỉ thẳng được gốc trân quý nhất."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"U lan thung sâu chẳng ai hay, một làn gió mát sớm vào mũi."},{"Tên gọi":"Hương Hỏa Thường Tục","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Thần chỉ"],"Giới thiệu":"Hạ giới còn lưu miếu cũ di dân, hương hỏa mỏng manh kéo dài không dứt","Hiệu quả":"Dẫu ẩn thế hay bị bài xích, nhân gian vẫn còn lác đác tín đồ và cổ tộc ngầm thờ phụng; cách vài ngày lại có một tia niệm lực hương hỏa mỏng manh hồi lưu, giúp nhân vật chính giữ vững căn cơ thần lực và giảm bớt tiêu hao khi lưu lại nhân gian lâu dài.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chấn hưng lại một tòa thần điện hiển hách nơi hạ giới và khiến muôn dân thành tâm kính phụng","Tên sau tấn giai":"Hương Hỏa Đỉnh Thịnh","Hiệu quả sau tấn giai":"Tín ngưỡng hồi lưu tăng vọt gấp bội, ngày thường thần lực dồi dào không lo, lúc nguy cấp còn có thể thấu chi hương hỏa tích lũy để lập tức bù lại ba thành thần lực, giải nguy cấp bách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt","Chúng Bội Thân Ly"],"Văn phong":"Miếu nát non hoang một nén hương, vẫn vấn vương muôn sợi tình nhân gian."},{"Tên gọi":"Minh Tưởng Tĩnh Tâm","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Nhập định cực nhanh, chợ ồn hay hoang dã đều có thể yên ổn tu tập hồn lực","Hiệu quả":"Bất kể đang ở nơi xe ngựa ồn ã hay màn trời chiếu đất nơi hoang dã đều có thể lập tức nhập định; hiệu suất tu luyện hồn lực thường ngày hoặc tích lũy niên hạn tu vi tăng khoảng hai thành, lại thêm điều tức ban đêm thay thế giấc ngủ hồi phục tinh lực tốt hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tĩnh tâm khổ tu liên tiếp vượt qua hai cửa ải lớn mười cấp hoặc ngưỡng lớn vạn năm","Tên sau tấn giai":"Tâm Như Chỉ Thủy","Hiệu quả sau tấn giai":"Giữa lúc đi đứng nằm ngồi hồn lực đều âm thầm tự chuyển tăng nhẹ, hầu như chẳng kén tĩnh thất vẫn bế quan hiệu quả cao, khi xung kích đại bình cảnh tâm thần vững vàng khó bị rối loạn khí tức."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Dĩ Chiến Dưỡng Đạo"],"Văn phong":"Dựng am giữa chốn nhân gian, lòng tĩnh tự chẳng nghe tiếng xe ngựa ồn."},{"Tên gọi":"Đao Đầu Thiểm Huyết","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Quen chốn giang hồ hiểm ác, đánh hơi sát ý và ám toán cực kỳ nhạy bén","Hiệu quả":"Khi xung quanh có kẻ giấu sát ý, ngầm nhắm bắn hoặc giở trò vào đồ ăn thức uống, sau gáy tất sinh cảm giác lạnh lẽo cảnh báo, rất khó bị một kích lấy mạng khi hoàn toàn không phòng bị; lúc phản sát phục binh quyết đoán gọn lẹ, tuyệt không nương tay.","Cái giá":null,"Tấn giai":{"Điều kiện":"Năm lần liên tiếp nhìn thấu và phản chế các vụ ám sát chí mạng hoặc phục kích hiểm ác","Tên sau tấn giai":"Ưng Chuẩn Cảnh Giác","Hiệu quả sau tấn giai":"Trong vòng mười trượng mọi khóa chặt ác ý, tiếng động lạ từ bẫy rập hay bắn tỉa cao giai đều khiến trong lòng sớm vang chuông báo động trước vài nhịp thở, thích khách giỏi ẩn nấp cũng khó kiếm chác."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Kẻ từng sống sót qua mười mũi tên lạnh, nghe gió cũng phân biệt được sát cơ."},{"Tên gọi":"Tính Toán Tỉ Mỉ","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhãn quan quản tài kinh thương độc đáo, mua bán huy động vốn tuyệt không chịu thiệt ngầm","Hiệu quả":"Khi thu mua hồn đạo khí, dược liệu, trang bị hoặc mua tình báo, có thể nhìn thấu giá ảo để mặc cả giảm khoảng hai thành; bán ra chiến lợi phẩm và nguyên liệu hiếm cũng tìm được khách trả giá cao, tiền bạc tích lũy tăng đều đặn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ giao dịch điều phối tích góp được gia sản phong hậu đủ sức mua hồn cốt vạn năm","Tên sau tấn giai":"Điểm Thạch Thành Kim","Hiệu quả sau tấn giai":"Con mắt giao dịch càng thêm sắc sảo, liếc mắt nhìn thấu giá trị ẩn giấu của khoáng liệu ít người biết và tàn khí cổ xưa, thường mua rẻ được kỳ vật chuyển tay lãi gấp đôi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Một đồng Kim Hồn Tệ bẻ làm đôi mà tiêu, nửa đồng mua đao, nửa đồng mua đường."},{"Tên gọi":"Thể Kiện Như Ngưu","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Tinh lực dồi dào, sức bền dẻo dai, bôn ba đường dài hay đánh lâu khó mệt","Hiệu quả":"Khí huyết dày dặn, thể lực sung mãn, khi gấp rút lên đường liên tục, đặc huấn hà khắc hay ác chiến giằng co rất khó kiệt sức rã rời; phong hàn bệnh vặt thông thường khó xâm phạm, vết thương nhẹ nghỉ một đêm liền hồi phục quá nửa nguyên khí.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trải qua khổ huấn cực đoan hoặc huyết chiến liên ngày mà chưa từng kiệt sức ngã gục","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong trường kỳ chiến, thể năng và hồn lực nối kết trơn tru; dẫu hồn lực tiêu hao quá nửa vẫn giữ vững tiết tấu công thủ cường độ cao, thời gian nghỉ ngơi hồi phục sau trận giảm một nửa so với người thường."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu"],"Văn phong":"Người ta thở dốc như ống bễ rách, ngươi mới chỉ vừa khởi động gân cốt."},{"Tên gọi":"Trưởng Bối Thiên Ái","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hiểu lễ nghĩa hợp nhãn duyên, tại tông môn học viện rất dễ được tiền bối chiếu cố","Hiệu quả":"Khi ở học viện, tông môn hay quân ngũ, rất dễ được đạo sư, trưởng lão và tiền bối thiên vị chăm sóc; phân bổ tài nguyên, dẫn đội săn hồn hay tiến cử lịch luyện thường nhớ đến nhân vật chính trước tiên; lỡ phạm lỗi nhỏ cũng thường được giơ cao đánh khẽ.","Cái giá":null,"Tấn giai":{"Điều kiện":"Được trưởng lão nắm thực quyền của một đại thế lực thu làm thân truyền và dốc sức bồi dưỡng","Tên sau tấn giai":"Chưởng Thượng Minh Châu","Hiệu quả sau tấn giai":"Bí tịch cốt lõi, trường tu luyện nghĩ thái và tài nguyên hộ đạo của thế lực sở tại đều nghiêng về nhân vật chính; khi ra ngoài gặp hiểm, tiền bối phía sau càng sẵn lòng đích thân ra mặt chống lưng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly","Sát Khí Ngoại Lộ"],"Văn phong":"Trước mặt ngoan ngoãn ba phần cười, vật tốt trong tay áo trưởng lão tự nhiên để dành."},{"Tên gọi":"Hồn Thú Thân Hòa","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Khí tức ôn hòa thuần tịnh, hồn thú không bạo lệ khó lòng chủ động thù địch","Hiệu quả":"Đặt chân vào nơi hồn thú tụ cư chỉ cần không tỏa sát ý, hồn thú trung hạ giai thông thường phần nhiều tự tránh đường; khi giao tiếp với hồn thú ôn thuần, ký kết khế ước hồn linh hoặc vỗ về hồn thú nóng nảy, tỷ lệ thành công và độ ăn ý tăng mạnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lập ước thề sinh tử tin cậy lẫn nhau với một con hồn thú từ vạn năm trở lên","Tên sau tấn giai":"Vạn Linh Chi Hữu","Hiệu quả sau tấn giai":"Hồn thú theo bản năng tin tưởng thiện ý của nhân vật chính, thu nạp hồn linh cường lực hoặc cầu viện hồn thú cao giai gặp ít trở ngại hẳn, ngay cả hồn thú mười vạn năm lần đầu gặp cũng chịu nghe trước một lời."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Chẳng mang lòng săn giết, muôn linh chốn rừng tự thân gần."},{"Tên gọi":"Thủ Xảo Tâm Tế","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Mười ngón cực vững, rèn đúc minh khắc và sửa lắp khí vật tinh vi ít sai sót","Hiệu quả":"Khi rèn đúc tinh luyện, khắc pháp trận cốt lõi tinh vi, tháo lắp ám khí hay sửa gấp linh kiện đấu khải, cơ giáp, tay vững lòng tỉ mỉ nên tỷ lệ phế phẩm giảm mạnh; tốc độ tăng độ thuần thục nghề phụ trợ thường ngày nhanh hơn hẳn người thường.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tu luyện một nghề phụ trợ bất kỳ đạt tới trình độ cấp Đại Sư hoặc từ cấp bốn trở lên","Tên sau tấn giai":"Xảo Đoạt Thiên Công","Hiệu quả sau tấn giai":"Khí vật do tự tay sửa chữa hoặc vi chỉnh có độ bền và độ mượt mà tăng rõ rệt, ngay giữa kẽ hở chiến đấu cũng có thể sửa gấp linh kiện hư hại, thao tác tinh vi gần như không sai sót."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Sai một ly tay vẫn vững, nơi nhỏ nhặt thấy chân công."},{"Tên gọi":"Thuận Đằng Sờ Dưa","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Trực giác tra án truy hung nhạy bén, luôn lần ra được dấu vết bí ẩn","Hiệu quả":"Khi truy tìm người mất tích, dò tìm cứ điểm bí mật hoặc rà soát nội gián, luôn lôi ra được manh mối then chốt từ những chi tiết không đáng chú ý, giảm hẳn đường vòng; ngầm bám đuôi mục tiêu cũng dễ đoán trúng nơi đối phương đặt chân.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lần theo manh mối rời rạc vạch trần một đại âm mưu ngầm bày bố nhiều năm","Tên sau tấn giai":"Đỗng Nhược Quan Hỏa","Hiệu quả sau tấn giai":"Chỉ dựa vào hai ba tin tức rời rạc đã ghép ra được tám phần chân tướng, manh mối giả và thuật chướng nhãn thế thân do địch bày ra rất khó qua mắt nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Vệt tro dấu cỏ giấu ngàn dặm, lại để ngươi liếc mắt túm trúng đầu dây."},{"Tên gọi":"Nghĩa Bạc Vân Thiên","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Trọng lời hứa giữ chữ tín, kết giao hào khách chiến hữu phần nhiều sẵn sàng vào sinh ra tử","Hiệu quả":"Khi kết giao với người trọng tình nghĩa, hãn tướng quân ngũ hay du hiệp giang hồ thiện cảm tăng cực nhanh, dễ thành tri giao sinh tử; chỉ cần nhân vật chính giữ chữ tín với người, xác suất đồng đội bị uy hiếp dụ dỗ mà phản bội giảm mạnh, lúc nguy nan phần nhiều đều sẵn lòng che chở.","Cái giá":null,"Tấn giai":{"Điều kiện":"Vì cứu chí hữu mà thập tử nhất sinh, giành được tấm lòng ủng hộ chân thành","Tên sau tấn giai":"Can Đảm Tương Chiếu","Hiệu quả sau tấn giai":"Khi kết nghĩa cùng chí hữu kề vai tử chiến, yểm trợ phối hợp ăn khớp như trời sinh, sĩ khí toàn đội tuyệt không sụp đổ vì thế yếu, lại có thể dựa danh tiếng trong giới giang hồ khắp nơi mà mượn được viện thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly"],"Văn phong":"Một lời nặng ngàn vàng, sinh tử cùng gánh chẳng từng đổi thay."},{"Tên gọi":"Binh Pháp Thông Hiểu","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Giỏi quan sát chiến cục địa hình, dẫn đội đoàn chiến và bày trận vô cùng thuần thục","Hiệu quả":"Khi đoàn chiến bảy người, tiểu đội săn hồn hay giao phong chiến trận, có thể nhanh chóng nhìn thấu lợi hại địa thế và sơ hở trận địch, điều phối vị trí cường công, mẫn công cùng phụ trợ, khiến chiến lực phối hợp toàn đội tăng vọt thêm một bậc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉ huy ba trận đánh ác liệt lấy ít thắng nhiều và đại thắng toàn diện","Tên sau tấn giai":"Vận Trù Duy Ác","Hiệu quả sau tấn giai":"Chẳng những chiến trận tiểu đội kín kẽ không kẽ hở, thống lĩnh điều động đại quân cũng đánh thẳng vào tiếp tế và trận nhãn quân địch, thường dùng kỳ binh một kích xé toạc phòng tuyến cường địch."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Hình binh tựa nước theo đất biến, thắng bại sớm định tự trước trận."},{"Tên gọi":"Bách Bộ Xuyên Dương","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Tay mắt phối hợp chuẩn kỳ lạ, hồn kỹ tầm xa và ám khí chỉ đâu trúng đó","Hiệu quả":"Khi thi triển hồn kỹ tầm xa, phóng ám khí hoặc điều khiển tia xạ hồn đạo, dự đoán hướng gió, khoảng cách và di chuyển cực chuẩn, trong vòng trăm trượng phát nào trúng phát đó; nhắm vào mắt, khớp xương hoặc lõi khí vật tỷ lệ trúng tăng mạnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giữa hỗn chiến từ khoảng cách xa một kích bắn tỉa trúng chuẩn yếu hại cường địch cao giai","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Đòn công tầm xa có thể mượn góc nảy bật hoặc lách chướng ngại đánh thẳng góc chết, cường địch mẫn công đằng na tốc độ cao cũng khó dựa vào thân pháp thường để né trọn khóa định của nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Tiếng dây cung vừa vang tên chưa tới, giữa trán đã thấy lạnh toát."},{"Tên gọi":"Hỏa Hầu Lão Lạt","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Lâm trận giữ chắc lá bài tẩy, giỏi nắm kẽ hở, rất ít mạo tiến phạm sai lầm","Hiệu quả":"Giao đấu thực chiến luôn chừa ba thành dư lực phòng biến cố, rất khó bị dụ địch thâm nhập hay dứt điểm trong một lượt; canh chuẩn thời gian hồi hồn kỹ và kẽ hở đổi hơi của đối thủ để phản kích, chiêu nào cũng đánh trúng điểm khó chịu nhất của địch.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng lối đánh tiêu hao trầm ổn kéo sập rồi đánh bại ba kình địch nóng nảy","Tên sau tấn giai":"Tích Thủy Bất Lậu","Hiệu quả sau tấn giai":"Nhịp độ công thủ nằm gọn trong tầm kiểm soát, rất khó rơi vào cảnh hồn lực cạn kiệt; đối mặt đối thủ cao hơn một tiểu giai vẫn dựa vào sự lão luyện chu toàn giữ vững cục diện chờ thời cơ xoay chuyển."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Nhiên Huyết Phần Khu"],"Văn phong":"Mũi nhọn vội dễ gãy, chỉ kẻ vững vàng cười nhìn địch suy."},{"Tên gọi":"Dạ Đồng Di Mạch","Phẩm cấp":"Vàng","Hạng mục":"Huyết mạch","Phù hợp":["Dùng chung"],"Giới thiệu":"Đôi đồng tử mang huyết vận dạ hành mỏng manh, vào đêm ám chiến thị thính thanh minh","Hiệu quả":"Khi màn đêm buông, bước vào hang động hay ở nơi sương dày bóng tối, đôi mắt ánh lên tia sáng nhẹ khiến thị thính càng thêm rõ nét, thân pháp và ẩn nấp đều được cộng thêm nhẹ; tập kích ban đêm hay đề phòng tập kích đêm đều nắm chắc địa lợi.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trận ám chiến tuyệt cảnh tối đen đưa tay không thấy năm ngón, liên tiếp trảm cường địch","Tên sau tấn giai":"Ám Dạ Hành Giả","Hiệu quả sau tấn giai":"Bóng tối màn đêm tựa áo choàng thiên nhiên, thi triển hồn kỹ trong bóng tối động tĩnh thu liễm rõ rệt, ngay cả khí vật chiếu sáng thông thường cũng khó lập tức soi thấu nơi ẩn thân của nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đêm đen che mắt muôn người, lại thắp sáng đèn cho riêng ta."},{"Tên gọi":"Huyết Khí Sung Doanh","Phẩm cấp":"Vàng","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết mạch khí huyết nóng rực hùng hậu, kháng hàn kháng tà và lành thương nhanh chóng","Hiệu quả":"Khí huyết ngoài da vượng thịnh tựa lò ấm, kháng tính trước hoàn cảnh cực hàn, độc vụ âm hàn hay tà kỹ hút máu tăng rõ rệt; khi hấp thu hồn hoàn hoặc kỳ trân thuộc tính cương mãnh, nhục thân càng dễ trụ vững trước xung kích khí huyết.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng khí huyết cường hoành ngạnh kháng một lần hàn độc hoặc bão khí huyết mà không tổn căn cơ","Tên sau tấn giai":"Khí Huyết Như Lô","Hiệu quả sau tấn giai":"Khí huyết tự vang tựa lò nung, giảm mạnh xâm thực của băng sương, tử khí và âm tà; lúc nguy cấp có thể chấn tán khống chế vụn vặt, quyền cước cận chiến ẩn chứa cương kình nóng rực."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu"],"Văn phong":"Máu ấm tựa nắng xuân, băng tuyết lại gần tự tan."},{"Tên gọi":"Phùng Đổ Tất Doanh","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Vận hoạnh tài và tay may cực vượng, rút thăm, cá cược hay đặt cược hiểm thường chiếm thế thượng phong","Hiệu quả":"Khi bốc thăm xếp cặp, đổ thạch đãi khoáng, chọn mù hồn linh hay đánh cược nơi tửu quán, luôn né được thẻ xấu và thường xuyên bốc trúng thẻ tốt; khi liều một phen đánh cược xác suất trong hiểm cục, phần thắng thường nghiêng về phía nhân vật chính (không phá vỡ chênh lệch đẳng cấp chiến lực).","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa bản lĩnh và vận may tay đỏ thu hoạch đầy tay trong ba ván cược rủi ro cao hoặc chọn mù","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Càng vào những lượt bốc thăm then chốt, chọn mù bảo khố hay đánh cược tuyệt cảnh càng dễ trúng giải lớn; mỗi khi đánh cược tất tay luôn đụng phải cơ duyên nhỏ bất ngờ giúp lật ngược tình thế."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tán Tài Đồng Tử"],"Văn phong":"Xúc xắc còn chưa ngừng lăn, thế thắng đã nghiêng về phía ta."},{"Tên gọi":"Danh Môn Phong Phạm","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Cử chỉ quý khí thong dong, mới bước vào giới quyền quý đã tự có thể diện","Hiệu quả":"Ra vào hoàng cung, sảnh nghị sự đại tông môn, sàn đấu giá quý tân hay yến tiệc tầng lớp cao, lễ nghi không chút sơ hở, thủ vệ chấp sự khó lòng khinh mạn làm khó; càng dễ dựa vào khí độ giành được sự tôn trọng ban đầu và chỗ ngồi thể diện từ nhân vật thượng tầng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giành được một ghế tiếng nói trong cuộc đấu trí của hoàng thất đế quốc hoặc tầng lớp cao Liên Bang","Tên sau tấn giai":"Vương Hầu Khí Độ","Hiệu quả sau tấn giai":"Chẳng giận mà uy, quan viên tầm thường và tông chủ vừa nhỏ gặp mặt khí thế tự hụt ba phần; khi đứng ra điều đình tranh chấp hay xin thông hành thuận tiện, tầng lớp cao các phe phần nhiều đều nể đủ thể diện."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Nộ Công Địch"],"Văn phong":"Y quan tuy mộc mạc, giữa đôi mày tự mang khí độ non cao."},{"Tên gọi":"Thú Ngữ Thông Tâm","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Hồn thú"],"Giới thiệu":"Hiểu thấu tiếng gầm và cảm xúc bách thú, giao thiệp dị tộc ít sinh hiểu lầm","Hiệu quả":"Nghe hiểu tiếng rít gầm sơ đẳng và cảnh báo lãnh địa của phần lớn hồn thú dị tộc, băng qua thú vực xa lạ khó giẫm nhầm ranh giới mà vô cớ khai chiến; thỉnh thoảng còn nghe ra được động tĩnh Hồn sư nhân loại quanh đó từ miệng chim thú trong rừng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Mượn thú ngữ hóa giải một cuộc tranh chấp đẫm máu giữa hồn thú cao giai hai tộc","Tên sau tấn giai":"Bách Thú Thông Ngôn","Hiệu quả sau tấn giai":"Có thể thông ý trôi chảy với các loại hồn thú cao giai vạn năm, vừa mượn được chim bay thú chạy nơi rừng hoang dò la động tĩnh mười dặm, vừa dễ dàng hơn nhiều khi đàm phán mượn đường hay trao đổi linh quả."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Nơi rừng sâu gió động, từng tiếng đều là lời hữu tình."},{"Tên gọi":"Thần Uy Liễm Trần","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thu liễm trọn vẹn thần nghi cửu thiên, lẫn giữa chốn thị tỉnh chẳng chút lộ liễu","Hiệu quả":"Khi thu liễm thần lực giả làm du hiệp, tiểu thương hay Hồn sư hạ giai, thần thái thư giãn tự nhiên, dưới cấp Phong Hào Đấu La tuyệt đối không nghi ngờ lai lịch của nhân vật chính; ăn uống du ngoạn nơi phàm gian càng dễ hòa vào chốn khói lửa thị tỉnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ẩn giấu thân phận Thần sống yên ổn tròn một năm nơi thị tỉnh phàm gian hoặc học viện","Tên sau tấn giai":"Đại Ẩn Vu Thị","Hiệu quả sau tấn giai":"Ngay cả Phong Hào Đấu La và hồn đạo khí dò xét thông thường đều khó nhận ra thần vận trên người, có thể lặng lẽ đứng nhìn ở cự ly gần các hào kiệt đương thế cùng dòng chảy ngầm sau màn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Tinh Phủng Nguyệt"],"Văn phong":"Trút bỏ kim quang ngồi quán trà, một chén trà thô ngắm chúng sinh."},{"Tên gọi":"Trù Nghệ Tuyệt Giai","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Tay nghề bếp núc bậc nhất, một bữa cơm ngon liền kéo gần lòng người","Hiệu quả":"Nguyên liệu tầm thường qua tay nhân vật chính nấu nướng đều thơm nức mũi, cùng dùng một bữa rất dễ kéo gần khoảng cách với người lạ hay đồng đội; món ngon chế biến từ thịt hồn thú và dược thiện có thể tăng nhẹ tốc độ hồi phục thể lực và hồn lực sau bữa ăn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào trù nghệ chinh phục vị giác của ít nhất ba nhân vật lớn đương thế và kết thiện duyên","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Tinh thông dược thiện thực bổ, đại tiệc hồn thú tự tay nấu có thể khiến cả đội nửa ngày tinh lực sung mãn, tu luyện tăng nhẹ; cường giả kén chọn ngồi trước bàn ăn cũng sẵn lòng tiết lộ thêm vài câu bí văn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Thế gian muôn chuyện khó gỡ, chẳng bằng nếm trước một thìa ngon."},{"Tên gọi":"Tửu Lượng Kinh Nhân","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngàn chén chẳng say, trên bàn rượu dễ moi ra lời thật từ hào khách và thủ vệ nhất","Hiệu quả":"Uống rượu mạnh rất khó say gục thất thố, kháng tính với mê dược gây ngủ tăng nhẹ; đọ tửu lượng nơi tửu quán, quân doanh hay tiệc mừng công luôn đứng vững đến cuối cùng, nhân lúc đối phương ngà ngà say rất dễ moi được tin tức bí mật.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trên bàn rượu uống gục một hào kiệt cấp Phong Hào hoặc moi ra được một tin tình báo tuyệt mật","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Mê hồn tán và túy độc thông thường khó làm ngã nhân vật chính, trái lại có thể giả say làm lỏng phòng bị của cường địch; kết giao hào hiệp trên bàn rượu và dò la mật văn chợ đen đều thuận buồm xuôi gió."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đáy chén lắng trăng sao, mọi người đều say riêng ta tỉnh."},{"Tên gọi":"Thị Tỉnh Bách Hiểu","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Lăn lộn trà lâu ngõ nhỏ như cá gặp nước, tin đồn phong thanh luôn lọt tai trước tiên","Hiệu quả":"Mỗi khi tới thành mới thị trấn, dạo quán trà nửa ngày đã nắm rõ lối vào chợ đen địa phương, cục diện thế lực sáng tối cùng kỳ văn; khi bắt chuyện hỏi thăm tin tức với dân thường thị tỉnh, đối phương phần nhiều đều vui lòng kể thêm vài câu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Xây dựng được kênh tai mắt thị tỉnh cố định tại từ ba đại thành trở lên","Tên sau tấn giai":"Tam Giáo Cửu Lưu","Hiệu quả sau tấn giai":"Động tĩnh truy nã, bí văn vật phẩm chốt màn sàn đấu giá và chuyện kín hào môn luôn qua tay thương buôn lọt tai ngay lập tức; ẩn náu thoát thân trong thành cũng quen đường thuộc lối."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Chớ bảo trà quán lắm kẻ nhàn, nửa thành cơ mật nằm trong ấm."},{"Tên gọi":"Biện Thức Khoáng Thạch","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hiểu rõ vân sắc kim thạch, mua sắt đãi quặng khó lòng nhìn lầm","Hiệu quả":"Khi xem xét khoáng thạch, sắt rèn và nguyên liệu Hồn đạo khí, liếc mắt liền phân biệt được tốt xấu hay pha tạp, tránh bị tiệm gian lừa gạt; tình cờ qua thung lũng khoáng sản hay sạp phế liệu cũng dễ bắt gặp kỳ kim hiếm có lẫn bên trong.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giữa đống đá lộn xộn và hàng tạp nham dùng tuệ nhãn nhận ra rồi đãi được một khối kim loại quý hiếm đỉnh cấp","Tên sau tấn giai":"Điểm Thiết Thức Kim","Hiệu quả sau tấn giai":"Nhìn thấu ngay tạp vân bên trong kim loại Thiên đoán, Linh đoán, thu mua phôi rèn hay kiểm tra ám thương binh khí chưa từng sai sót, tiện tay còn có thể chỉ điểm thợ rèn vá lỗi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Bụi trần vùi lấp vàng ròng, duy chỉ mắt sáng nhận ra hàn quang."},{"Tên gọi":"Tảo Khởi Tinh Thần","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Rạng đông tỉnh giấc tinh thần sảng khoái, tu hành buổi sớm đặc biệt chuyên tâm","Hiệu quả":"Mỗi ngày hừng đông tỉnh dậy tuyệt đối không buồn ngủ, trong một canh giờ buổi sớm tinh thần đặc biệt trong trẻo tập trung, hiệu quả tu tập công pháp tinh thần, luyện nhãn lực hoặc rèn thể buổi sáng vượt trội người thường từ một đến hai thành.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kiên trì luyện tập buổi sớm suốt trăm ngày không dứt và nhờ đó tu thành một môn bí kỹ tinh tiến","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Mỗi ngày rạng đông tự động gột sạch mệt mỏi và uất khí đêm qua, trận đầu buổi sớm hoặc trạng thái bế quan đạt mức tuyệt hảo, tinh thần lực ngưng luyện vững vàng dẫn trước đồng trang lứa."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Tử khí phương đông vừa hé rạng, toàn thân thanh sảng hơn hẳn người nhàn."},{"Tên gọi":"Khắc Tinh Mù Đường","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Cảm giác phương hướng chuẩn xác lạ thường, rừng rậm mật đạo đi qua một lần liền không quên","Hiệu quả":"Ngã rẽ, địa đạo ngầm hay lối mòn xuyên rừng từng đi qua đều khắc ghi trong lòng, đặt chân vào rừng sâu, gió tuyết Cực Bắc hay thành trại phức tạp khó lòng lạc lối; lúc rút lui đi đường tắt luôn chọn đúng phương hướng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào cảm giác phương hướng chuẩn xác dẫn cả đội bình an thoát khỏi một vùng sương mù tuyệt địa hung hiểm","Tên sau tấn giai":"Sơn Hà Tại Hung","Hiệu quả sau tấn giai":"Dù rơi vào huyễn trận hay bí cảnh biến đổi địa hình cũng có thể dựa vào dấu hiệu nhỏ nhặt của đất trời mà định rõ phương vị, truy kích địch hay hoạch định hành quân đường dài rất ít khi sai lệch."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Dẫu cho sương đặc khóa ngàn non, đáy lòng tự có kim chỉ nam."},{"Tên gọi":"Diện Thiện Vô Hại","Phẩm cấp":"Trắng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mày mắt hiền hòa vẻ chất phác, lần đầu gặp mặt rất dễ khiến người khác buông lỏng đề phòng","Hiệu quả":"Khi kiểm tra ở cổng thành, mới gặp Hồn sư lạ mặt hay một mình xin ngủ nhờ, đối phương thường thấy nhân vật chính thật thà vô hại mà nới lỏng cảnh giác; giả ngây nghe lén, ngấm ngầm dò xét hay giả heo ăn thịt hổ đặc biệt trôi chảy.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào vẻ ngoài vô hại qua mặt liên tiếp ba lần dò xét của cường địch và bí mật hành sự thành công","Tên sau tấn giai":"Tiếu Diện Tàng Phong","Hiệu quả sau tấn giai":"Dẫu mang trọng bảo trong người hay ngấm ngầm sát cơ, trên mặt vẫn giữ được nụ cười chân thành bình thản như mây gió, cường địch tầm thường khó nhìn thấu nông sâu thật sự qua thần sắc."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Mắt cười cong tựa gió xuân sang, nào hay tay áo giấu mũi hàn."},{"Tên gọi":"Trả Giá Mặc Cả","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Khéo miệng giỏi kỳ kèo, đi chợ mua sắm luôn tiết kiệm được tiền và xin thêm phần bù","Hiệu quả":"Khi mua đồ tiếp tế thường ngày hay vật dụng nhỏ ở chợ phiên, tiệm thuốc, tạp hóa, luôn mặc cả khiến chưởng quầy xóa số lẻ bớt giá, lại tiện tay biếu thêm ít lương khô, băng vải hoặc bản đồ địa phương.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào tài ăn nói ép giảm được một khoản chênh lệch kinh người trong giao dịch của thương hội lớn","Tên sau tấn giai":"Thương Đàm Diệu Thủ","Hiệu quả sau tấn giai":"Không chỉ mua lẻ luôn chiếm hết phần hời, lúc thương nghị thù lao ủy thác, chia chác chiến lợi phẩm và khế ước thu mua tông môn cũng thường giành thêm được hai ba thành thực lợi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Chưởng quầy khoan xua tay, bớt thêm hai đồng Đồng Hồn Tệ là ta chốt giá ngay."},{"Tên gọi":"Bút Mặc Truyền Thần","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Nét chữ thanh tú vẽ đồ họa chỉnh tề, thư từ bái thiếp rất mực thể diện","Hiệu quả":"Khi vẽ bản đồ địa hình, bản phác khí vật hoặc viết bái thiếp, thư cầu viện đều mạch lạc rõ ràng, chữ nghĩa tuấn nhã khiến nhân vật lớn càng sẵn lòng dành thời gian đọc kỹ; sao chép làm giả văn thư, giấy thông hành thông thường cũng khó lộ sơ hở.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng một bức thư hoặc một tấm chiến đồ thúc đẩy hai thế lực lớn kết minh hay đình chiến","Tên sau tấn giai":"Diệu Bút Sinh Hoa","Hiệu quả sau tấn giai":"Thư từ chữ chữ thấu tâm, gửi thư từ xa có thể lay động cao nhân ẩn thế hoặc kích động địch trận sinh nghi; chiến đồ và bản vẽ khí vật độ chính xác cực cao, người khác nhìn theo liền hiểu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Hạ bút mây khói dậy, một lá thư sánh ngàn lời."},{"Tên gọi":"Nhĩ Thông Mục Minh","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngũ giác hơi nhạy, tiếng nói khẽ cách vách cùng âm thanh nhỏ trong rừng dễ lọt vào tai","Hiệu quả":"Ở nơi tĩnh lặng có thể nghe loáng thoáng tiếng thì thầm ở phòng bao bên cạnh hay bước chân nhẹ ngoài trăm bước, mắt tìm ngăn bí mật, cơ quan và vật nhỏ rơi rớt nhỉnh hơn người thường, canh gác tuần đêm rất ít khi bỏ sót dị động.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ ngũ giác nhạy bén nghe thấu trước một âm mưu trong mật thất hoặc một trận phục kích chí mạng","Tên sau tấn giai":"Thuận Phong Linh Nhĩ","Hiệu quả sau tấn giai":"Trong vòng trăm trượng, gió lay cỏ động, tiếng tụ lực khẽ khàng và lời bàn mưu nhỏ giọng đều lọt hết vào tai; dẫu tầm nhìn bị che khuất vẫn nghe gió định vị, đỡ được phần lớn ám khí quấy nhiễu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Góc tường tiếng gió nhỏ, vô tâm vẫn nghe tường."},{"Tên gọi":"Da Thô Thịt Dày","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Từ nhỏ chịu đòn giỏi, giao đấu va chạm phần lớn chỉ bầm tím ngoài da","Hiệu quả":"Lúc đối luyện hằng ngày, ngã từ trên cao hay bị vật tù sượt qua thường chỉ tụ máu bầm ngoài da, rất ít tổn thương gân cốt; khổ luyện thể năng chịu đau giỏi, cơ bắp đau nhức hồi phục nhanh hơn đồng trang lứa khá nhiều.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trải qua trăm trận khổ luyện cận chiến cường độ cao mà gân cốt càng đánh càng dẻo dai","Tên sau tấn giai":"Đồng Bì Thiết Cốt","Hiệu quả sau tấn giai":"Khả năng chịu đòn bước vào hàng thượng thừa, cận chiến đôi công có thể hứng trọn Hồn kỹ quyền cước thông thường mà không mất trọng tâm, nhân cơ hội áp sát phản chế đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Ngã xuống phủi bụi đất, ngày mai tái chiến ba trăm hiệp."},{"Tên gọi":"Tiểu Tài Thường Lâm","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Hay gặp món hời vụn vặt, túi tiền luôn chẳng đến nỗi rỗng không","Hiệu quả":"Khi lên đường, thu dọn chiến trường hay tiện tay giải vây, thường nhặt được Kim Hồn Tệ, Liên Bang Tệ rơi vãi, gói thuốc trị thương nhỏ hoặc món đồ đáp lễ của người khác, ăn ở quán trọ hằng ngày chưa bao giờ phải lo lắng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tích tiểu thành đại từ những món lợi lặt vặt gom góp nên cơ ngơi đáng kể đầu tiên","Tên sau tấn giai":"Tài Tinh Cao Chiếu","Hiệu quả sau tấn giai":"Vô tình lại gặp việc tiện đường thù lao hậu hĩnh hoặc hộp báu vô chủ sót lại, túi tiền luôn kịp thời bù đắp khoản chi cấp bách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Tuy chẳng có núi vàng rơi trúng đầu, nhưng trong túi luôn có dư."},{"Tên gọi":"Thủy Tính Cực Giai","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Xuống nước như cá, vượt sông lội biển nín thở lặn ngầm vượt xa người thường","Hiệu quả":"Nín thở dưới nước vượt xa cùng cấp, bơi lội nhẹ nhàng khó bị dòng chảy ngầm cuốn trôi, tác chiến ở sông hồ biển cả và đầm lầy giảm hẳn lực cản di chuyển, lỡ chân rơi xuống nước hầu như tuyệt đối không lo sặc chết đuối.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kịch chiến thắng đối thủ hệ Thủy giữa biển lớn sóng to gió gấp hoặc đầm sâu","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Áp suất nước sâu và dòng ngầm khó cản thân hình, giao đấu dưới nước chẳng yếu đi mà còn tăng thêm ba phần linh hoạt, ngay cả Hải Hồn thú và Hồn sư hệ Thủy cũng khó dựa vào thủy vực để dễ dàng vây khốn nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Sóng dữ cuộn bọt tuyết, lật mình giỡn nước biếc."},{"Tên gọi":"Huyết Mạch Ôn Thuận","Phẩm cấp":"Trắng","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết khí Hồn lực bình hòa thông suốt, rất ít khi sinh bài xích với ngoại lực","Hiệu quả":"Khi tu tập công pháp ôn hòa, tiếp nhận tăng phúc từ Hồn kỹ phụ trợ hay người khác truyền khí trị thương đều không chút trệ tắc, thời hiệu tăng phúc phụ trợ nhận được tăng nhẹ, ngày thường luyện công hầu như không bao giờ lạc khí tẩu hỏa.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong đoàn chiến tiếp nhận trọn vẹn luồng phụ trợ cực hạn từ nhiều người rót vào mà không loạn","Tên sau tấn giai":"Bách Xuyên Nạp Hải","Hiệu quả sau tấn giai":"Sức dung nạp của kinh mạch tăng mạnh, hiệu quả phụ trợ và trị liệu nhận từ đồng minh tăng thêm khoảng một thành, luyện hóa kỳ trân dị thuộc tính cũng bình ổn suôn sẻ hơn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích","Hoàn Phệ Chi Khu"],"Văn phong":"Nước chảy êm đềm không dậy sóng, muôn sông về biển tự an nhiên."},{"Tên gọi":"Băng Bó Gọn Gàng","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Thông thạo cấp cứu ngoại thương, lúc nguy cấp có thể giữ trước một hơi cho người bị thương","Hiệu quả":"Thủ pháp xử lý vết chém gãy xương mau lẹ, sau trận chiến có thể nhanh chóng cầm máu chống nhiễm trùng cho bản thân hoặc đồng đội; khi thiếu Hồn sư hệ Trị Liệu cũng giữ ổn định thương thế cầm cự tới lúc tìm được thầy thuốc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong tuyệt cảnh dựa vào tay nghề cấp cứu ngoại thương cứu sống ba đồng đội hấp hối","Tên sau tấn giai":"Hạnh Lâm Xảo Thủ","Hiệu quả sau tấn giai":"Thủ pháp cấp cứu dung hội bí quyết điểm mạch cầm máu, người trọng thương thoi thóp qua tay nhân vật chính cứu chữa có thể giữ vững tâm mạch nửa ngày không dứt, lại liếc mắt nhận ra ngay vết thương cũ ám tật của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một cuộn vải trắng nửa lọ thuốc, thường từ quỷ môn kéo người về."},{"Tên gọi":"Mèo Chó Thân Cận","Phẩm cấp":"Trắng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Chim thú sủng vật thông thường gặp liền hoan hỉ, hay dẫn đường báo vài tin khéo","Hiệu quả":"Mèo chó trong thành, bồ câu đưa thư và thú nhỏ vô hại trong rừng hễ thấy liền thích sáp lại cọ tay, thỉnh thoảng còn tha về đồ vật rơi rớt; khi gần đó có động tĩnh bất thường, thú nhỏ nôn nóng khác thường hay vô tình báo động trúng phóc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Cảm hóa hoặc thuần dưỡng một con kỳ thú thông linh làm tai mắt trung thành đi theo bên mình","Tên sau tấn giai":"Linh Thú Tùy Hành","Hiệu quả sau tấn giai":"Chim bay thú chạy chốn rừng hoang sẵn lòng thay nhân vật chính ngậm thư dò đường, dựng trại nơi hoang dã rất ít khi bị độc trùng mãnh thú tập kích ban đêm, tìm vật lần dấu càng thêm trợ thủ lanh lợi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Góc phố chó vàng vẫy đuôi đón, đầu cành chim xanh báo bình an."},{"Tên gọi":"Thiên Sát Cô Tinh","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Khắc thân khắc hữu khắc lương duyên, người thân cận liên tiếp gặp tai họa bất ngờ không dứt","Hiệu quả":"Phàm nhân vật quan trọng có tình cảm sâu đậm với nhân vật chính hoặc kết làm chí thân, sư đồ, bạn tri kỷ, thời gian gần liền liên tiếp gặp tai họa bất ngờ trọng thương hay bị kẻ thù liên lụy; khi áp chế thì mức độ tai họa giảm nửa, phần nhiều chỉ dừng ở vết thương nhẹ đầy hiểm nguy.","Cái giá":"Người thân cận ách nạn nối tiếp, rất dễ sinh ly tử biệt hoặc bị ép rời xa, khó bề yên ổn duy trì tình thân ấm áp cùng đồng minh sâu nặng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Vứt bỏ vật trân quý nhất thay người thân cận gánh trọn đại kiếp tất tử, hoặc tích đại công đức xoay chuyển mệnh cô độc"},"Tử kiếp":null,"Tương khắc":["Vị Diện Chung Linh","Thụy Thú Lâm Thế","Thiên Mệnh Quy Tâm","Đào Hoa Chiếu Mệnh","Danh Sư Dẫn Lộ","Nghĩa Bạc Vân Thiên"],"Văn phong":"Cô tinh soi đêm lạnh, phàm kẻ lại gần đều nhiễm sương."},{"Tên gọi":"Hoàn Phệ Chi Khu","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Mỗi lần nạp thêm Hồn hoàn mới tất sinh oán niệm phản phệ, tu vi càng cao đau đớn càng dữ dội","Hiệu quả":"Mỗi lần hấp thụ một Hồn hoàn hoặc dung hợp Hồn linh mới đều lưu lại một tia oán niệm phản phệ kinh mạch dài lâu; lúc giao chiến kéo dài hoặc tâm tình kích động, Hồn lực bỗng nhiễu loạn đau buốt khó nhẫn; khi áp chế chỉ còn đau âm ỉ, không đến mức ngắt quãng Hồn kỹ.","Cái giá":"Mỗi lần thêm một hoàn phản phệ lại nặng thêm một phần, không thể dễ dàng vượt giới hạn hấp thụ Hồn hoàn, đột phá cảnh giới cao rất dễ mất kiểm soát làm chấn thương gân mạch bản thân.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được tiên thảo chí thuần hoặc kỳ trân cấp Thần tái tạo kinh mạch, đồng thời vượt qua nỗi đau cạo xương lột hồn tẩy oán suốt ba ngày"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Vượt Hạn Thừa Hoàn","Huyết Mạch Ôn Thuận"],"Văn phong":"Ánh hoàn càng thịnh, gặm xương càng sâu."},{"Tên gọi":"Độc Mạch Phản Phệ","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Kịch độc trào ngược phế phủ, mỗi độ trời âm u giờ Tý Ngọ thấu tim gặm xương","Hiệu quả":"Cách vài ngày hoặc gặp lúc mưa dầm giá rét, tích độc trong cơ thể tất phản phệ hai sườn và tạng phủ; khi phát tác đau dữ dội khó kìm, chiến lực tụt dốc lại phải tiêu hao Hồn lực liều mạng đè nén; khi áp chế kỳ phát tác kéo giãn ra hơn tháng, cơn đau dịu bớt.","Cái giá":"Tích độc ngày đêm ăn mòn khí huyết cùng nội hàm tu vi, giữa trận ác chiến nếu đúng lúc độc phát rất dễ bại trận tại chỗ và bị bắt sống.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Gom đủ tiên thảo kỳ bảo tương khắc ép sạch kịch độc vào Hồn cốt, hoặc tiêu hao nhiều năm tu vi quyết liệt bài độc"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Tiên Thảo Thánh Thể","Bách Độc Bất Xâm","Đan Dược Lương Tướng"],"Văn phong":"Mỗi đêm gió lạnh mưa phùn tới, hai sườn như bị vạn kiến gặm."},{"Tên gọi":"Chúng Bội Thân Ly","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Trời sinh dễ chuốc nghi kỵ bị đâm sau lưng, khó được đại thế lực tín nhiệm lâu dài","Hiệu quả":"Mới gia nhập thế lực hay kết minh cùng ai rất dễ vô cớ bị nghi ngờ, sai sót nhỏ bị phóng đại gấp bội; một khi lộ tài sản hoặc tỏ vẻ suy yếu, xác suất đồng liêu, đồng minh phản bội bán đứng tăng vọt; khi áp chế chỉ còn thái độ lạnh nhạt đề phòng.","Cái giá":"Danh vọng thế lực tiến thoái lưỡng nan, khó dựa vào tài nguyên đại tông môn hay đế quốc để yên ổn phát triển, đi đâu cũng phải đề phòng dao lạnh sau lưng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Không chấp hiềm khích cũ xoay chuyển càn khôn cứu một phương đại thế lực thoát cảnh diệt vong, dùng thực tích thiết huyết gột sạch nghi kỵ"},"Tử kiếp":null,"Tương khắc":["Chúng Niệm Quy Tông","Thiên Mệnh Quy Tâm","Danh Sư Dẫn Lộ","Xảo Thiệt Như Hoàng","Thế Gia Để Uẩn","Chúng Tinh Phủng Nguyệt","Hương Hỏa Thường Tục","Trưởng Bối Thiên Ái","Nghĩa Bạc Vân Thiên"],"Văn phong":"Kẻ cười tươi trao chén rượu, xoay lưng liền thành khách rút đao."},{"Tên gọi":"Vị Diện Yếm Khí","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Hồn lực trời đất bài xích thân này, khổ tu cực chậm lại dễ chọc giận thiên uy","Hiệu quả":"Lúc minh tưởng, Hồn lực du ly cực kỳ khó tụ hội, tốc độ tu luyện thông thường chậm hơn người thường bốn thành, bình cảnh đột phá dày đặc dị thường; cơ quan hiểm địa và thiên tượng khắc nghiệt luôn ưu tiên nhắm vào nhân vật chính; khi áp chế lực cản trở giảm một nửa.","Cái giá":"Chỉ dựa vào tĩnh tọa khổ tu hoàn toàn không theo kịp bước tiến thời đại, duy chỉ liên tục liều mạng đoạt lấy kỳ trân dị bảo mới gượng phá được cục diện.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Hoàn thành một đại công lao mang lại lợi ích cho cả đại lục hoặc hộ trì căn cơ vị diện, giành lại sự công nhận của khí số trời đất"},"Tử kiếp":null,"Tương khắc":["Vị Diện Chung Linh","Thần Khảo Thùy Thanh","Nguyên Tố Thân Hòa"],"Văn phong":"Trời đất rộng lớn là thế, lại chẳng chịu ban thêm cho ngươi một làn gió mát."},{"Tên gọi":"Thú Huyết Chiêu Thú","Phẩm cấp":"Ách","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Quanh thân ẩn tỏa dị hương Hồn cốt cực phẩm, hóa thành bia sống cho Hồn sư thiên hạ","Hiệu quả":"Bất kể ẩn sâu trong rừng rậm hay hóa hình vào thành, quanh thân vẫn thoang thoảng mùi hương huyết mạch quý hiếm khiến Hồn sư cao giai thèm thuồng, liên tục chiêu mời đội săn hồn, Tà Hồn Sư cùng Phong Hào Đấu La vây săn; khi áp chế dị hương chỉ kề sát mới nhận ra.","Cái giá":"Mãi không có chốn yên ổn lâu dài, một khi hành tung bại lộ liền bị truy sát không dứt, sau khi hóa hình cũng rất dễ bị vạch trần tại chỗ.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Lột xác thay máu hoặc luyện hóa tiên thảo ẩn tức tuyệt thế gột sạch dị hương, đồng thời liên tiếp trảm sát đầu sỏ săn đuổi để lập uy"},"Tử kiếp":null,"Tương khắc":["Thụy Thú Lâm Thế","Hung Thú Chân Thân","Vạn Thú Cộng Tôn","Hóa Hình Ẩn Tức"],"Văn phong":"Ôm ngọc còn có thể giấu, đằng này đầy mình huyết hương gọi bầy sói."},{"Tên gọi":"Thần Vị Sinh Liệt","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần vị ẩn giấu vết nứt thương tích cũ, hễ vận dụng quyền bính liền rò rỉ thần lực và phản phệ","Hiệu quả":"Mỗi lần toàn lực vận dụng quyền bính Thần vị hoặc triển khai lĩnh vực cấp Thần, vết nứt ngầm liền chấn động dữ dội, phản phệ thần hồn và làm thất thoát mảng lớn Thần lực; khả năng hấp thụ hương hỏa phàm trần giảm nửa; khi áp chế nếu không động thần uy thì tạm không rò lực.","Cái giá":"Tuyệt đối không được phung phí Thần lực đánh dai với kẻ cùng cấp, bằng không chiến lực Thần giai tụt dốc liên tục, chân thân cũng khó trụ lâu.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được kỳ trân bản nguyên cấp sáng thế hoặc tụ hợp thuần niệm của hàng triệu tín đồ, bế quan năm tháng dài dằng dặc để hàn gắn vết nứt ngầm của Thần vị"},"Tử kiếp":null,"Tương khắc":["Chúng Niệm Quy Tông","Thần Giáng Vô Ngại","Quyền Bính Dư Vận","Thần Trang Tự Dựng","Hương Hỏa Thường Tục"],"Văn phong":"Ngai vàng dẫu cao, chân đế sớm đã rạn nứt dọc ngang."},{"Tên gọi":"Tâm Ma Phệ Hồn","Phẩm cấp":"Ách","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thức hải ẩn náu chấp niệm tâm ma, phá cảnh huyết chiến bất cứ lúc nào cũng làm loạn thần trí","Hiệu quả":"Mỗi độ đột phá bình cảnh mỗi mười cấp, gặp phản bội hoặc huyết chiến sát khí đỏ mắt, tâm ma tất thì thầm dậy sóng trong Thức hải, khiến nhân vật chính ảo tượng trùng trùng, Hồn kỹ mất kiểm soát thậm chí ngộ thương đồng đội; khi áp chế chỉ còn tạp âm không quấy nhiễu lúc ra tay.","Cái giá":"Phòng tuyến tinh thần giấu khe nứt chí mạng, cực kỳ e ngại cường địch hệ Tinh Thần và Mị Hoặc, hễ thất thủ e rằng gây nên đại họa suốt đời.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Đối diện nỗi sợ hãi hoặc hối hận sâu thẳm nhất đáy lòng, một mình tử chiến trong Thức hải không ai trợ giúp để chém diệt chân thân tâm ma"},"Tử kiếp":null,"Tương khắc":["Nghịch Mệnh Tranh Phong","Linh Đài Minh Kính","Lĩnh Vực Tiên Giác","Tinh Thần Hải Khoát","Nghịch Cảnh Thối Hồn"],"Văn phong":"Cường địch khó thắng nhất ngày đêm vẫn ngồi ngay nơi sâu thẳm Thức hải của ngươi."},{"Tên gọi":"Bệnh Cốt Chi Ly","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Khí huyết hư tổn thể phách cực yếu, sợ đòn nặng lại kỵ đánh lâu cưỡng công","Hiệu quả":"Khả năng chịu đựng của nhục thân cực thấp, một đòn nặng từ kẻ cùng cấp dễ làm chấn thương phế phủ, giới hạn chịu đựng của cơ thể khi hấp thụ Hồn hoàn kém xa người thường; kịch chiến cường độ cao quá một nén nhang liền thở dốc nôn máu; khi áp chế sinh hoạt thường ngày vô ngại nhưng vẫn sợ trọng thương.","Cái giá":"Khoảng dung sai thấp chạm đáy, tuyệt đối không thể đổi thương lấy thương với người khác, tiến độ săn hoàn và khổ tu thông thường đều bị thân thể yếu ớt khóa chặt.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Dùng tiên thảo tẩy tủy đỉnh cấp phối hợp bí pháp rèn thể cao giai đúc lại gân cốt, vượt qua cơn đau kịch liệt khi thoát thai hoán cốt"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Tiên Thảo Thánh Thể","Vượt Hạn Thừa Hoàn","Kiếp Lôi Đoán Cốt","Nhiên Huyết Phần Khu","Thiên Sinh Thần Lực","Đoán Thể Như Cương","Tật Phong Lược Ảnh","Thể Kiện Như Ngưu","Huyết Khí Sung Doanh","Da Thô Thịt Dày"],"Văn phong":"Một bước ba hồi thở sương thấm xương, vậy mà cứ phải giành đường sống giữa chốn Tu La."},{"Tên gọi":"Xui Xẻo Quấn Thân","Phẩm cấp":"Ách","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Trăm việc ngang nhiên sinh biến, việc tốt lắm trắc trở còn hiểm họa tất đâm sầm trúng đích","Hiệu quả":"Lên đường hay gặp mưa bão sạt lở hoặc cường đạo chặn đường, thám hiểm thường giẫm trúng bẫy cơ quan trước nhất, lúc then chốt khí vật thỉnh thoảng trục trặc, viện quân trễ một nhịp, hay bị ép gánh mớ hỗn độn hóc búa; khi áp chế chỉ còn những xui xẻo vặt vãnh.","Cái giá":"Kế hoạch kín kẽ liên tục bị biến số vô cớ phá hỏng, thời gian, Hồn lực và tài nguyên tiêu hao phần lớn vào việc dọn dẹp tai bay vạ gió.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chủ động gánh thay người khác một đại ách nạn tày trời mà không hối tiếc, hoặc được kỳ thú tường thụy ban phúc xua tan vận rủi"},"Tử kiếp":null,"Tương khắc":["Cơ Duyên Thiên Thành","Hồng Vận Tề Thiên","Tuyệt Xứ Phùng Sinh","Hồn Cốt Duyên Thâm","Linh Dược Tầm Tung","Phùng Đổ Tất Doanh"],"Văn phong":"Uống nước dắt kẽ răng còn là chuyện nhỏ, nhấc chân bước hụt mới thật sự thường tình."},{"Tên gọi":"Hồn Lực Lậu Đẩu","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Kinh mạch giữ khí không bền, thi triển kỹ năng tiêu hao Hồn lực tăng vọt rất dễ cạn kiệt","Hiệu quả":"Khi thi triển Hồn kỹ, duy trì Võ Hồn chân thân hoặc mở ra lĩnh vực, mức tiêu hao Hồn lực nhiều hơn người thường từ năm thành trở lên; ngày thường không chiến đấu cũng có thất thoát li ti khiến minh tưởng tốn công gấp bội mà hiệu quả giảm nửa; khi áp chế mức hao tổn thêm giảm xuống hai thành.","Cái giá":"Cực kỳ e ngại ác chiến giằng co và tung liên tiếp Hồn kỹ hao tổn cao, sơ sẩy tính toán liền rơi vào cảnh Hồn lực cạn kiệt mặc người xâu xé.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Ngưng tụ thành Hồn hạch vững chắc khóa chặt hoàn toàn lỗ hổng kinh mạch, hoặc tìm kỳ trân cố bản đúc lại đan điền khí hải"},"Tử kiếp":null,"Tương khắc":["Song Hạch Thiên Thành","Hồn Kỹ Tinh Vi"],"Văn phong":"Mười phần khổ tu nhập đan điền, ra tay đã rò mất nửa sông."},{"Tên gọi":"Sát Khí Ngoại Lộ","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Giữa mày toát ra khí hung sát, đi tới nơi đâu cũng dễ rước đại họa","Hiệu quả":"Hễ bước vào thành trì, tông môn hay bí cảnh, thủ vệ, cường giả chính đạo cùng Hồn thú hung hãn đều bản năng đề phòng thậm chí chủ động gây sự; địa bàn nếu xảy ra án mạng mất cắp, nhân vật chính thường bị liệt làm nghi phạm hàng đầu tra hỏi ngay tức khắc; khi áp chế hung thế tạm thu liễm.","Cái giá":"Hầu như không thể an ổn khiêm tốn ẩn tu, lời qua tiếng lại nhỏ nhặt cũng dễ biến thành ác chiến không chết không thôi, phiền phức bám theo như hình với bóng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tại nơi thanh tu thu liễm mũi nhọn giữ giới trọn trăm ngày không dính máu tanh, hoặc mượn trọng bảo quang minh chí chính rửa sạch hung sát"},"Tử kiếp":null,"Tương khắc":["Tiềm Ảnh Vô Tung","Hóa Hình Ẩn Tức","Thần Thức Động Vi","Chúng Tinh Phủng Nguyệt","Tá Hoa Hiến Phật","Trưởng Bối Thiên Ái","Hồn Thú Thân Hòa","Danh Môn Phong Phạm","Thần Uy Liễm Trần","Diện Thiện Vô Hại","Mèo Chó Thân Cận"],"Văn phong":"Đao còn chưa ra khỏi vỏ, ánh mắt cả phố đã coi ngươi là ác đồ."},{"Tên gọi":"Huyết Mạch Bài Xích","Phẩm cấp":"Ách","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết mạch trong thân cô ngạo bài ngoại, khó dung nạp Hồn hoàn khác nguồn cùng phụ trợ","Hiệu quả":"Khi hấp thụ Hồn hoàn, Hồn cốt hơi lệch thuộc tính hoặc tiếp nhận tăng phúc phụ trợ của người khác, huyết mạch chống đối kịch liệt khiến hiệu dụng giảm nửa thậm chí khí huyết trào ngược; thi triển Võ Hồn dung hợp kỹ gần như vô vọng; khi áp chế có thể miễn cưỡng nhận trị thương thông thường.","Cái giá":"Chọn hoàn chọn cốt khắt khe gấp mười lần, đoàn chiến khó hưởng trọn tăng phúc từ đồng đội phụ trợ, hầu như chỉ có thể đơn độc đối đầu trực diện cường địch.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được một gốc tiên thảo tuyệt thế điều hòa âm dương bách mạch, luyện hóa triệt để dòng cô huyết bạo liệt trong cơ thể trở nên viên dung"},"Tử kiếp":null,"Tương khắc":["Võ Hồn Thông Huyền","Hung Thú Chân Thân","Huyết Mạch Áp Chế","Nguyên Tố Thân Hòa","Huyết Mạch Ôn Thuận"],"Văn phong":"Huyết mạch thân này quá cô cao, ngoại lực đất trời thảy khó dung."},{"Tên gọi":"Tình Kiếp Phệ Tâm","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Động tình liền chiêu mời thảm biến, người chí ái tất thành tử địch lập trường hoặc trở mặt thành thù","Hiệu quả":"Một khi nhân vật chính động tình hoặc đối phương tình ý sâu dần, cục diện tất sinh tử địch lập trường, hiểu lầm huyết thù hoặc cường quyền ép chia lìa; mỗi độ tình thương phát tác tâm thần chấn động mạnh, tu vi đình trệ nhiều ngày; khi áp chế chỉ sinh xa cách chứ chưa đến mức lập tức rút đao.","Cái giá":"Mỗi một sợi ôn tình đều dễ hóa thành lưỡi dao xuyên tim, càng dốc lòng phó thác càng dễ kích nổ kịch biến khó lòng vãn hồi.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Cùng người mang tình kiếp định mệnh chung tay đạp nát tử cục đối địch và giao phó sinh tử cho nhau, hoặc nhẫn tâm chặt đứt đoạn chấp niệm hồng trần này"},"Tử kiếp":null,"Tương khắc":["Đào Hoa Chiếu Mệnh"],"Văn phong":"Ngặt nỗi nơi tình sâu đậm nhất, lại dễ thấy ánh đao nhất."},{"Tên gọi":"Tán Tài Đồng Tử","Phẩm cấp":"Ách","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Tiền bạc không tụ tay, tài sản kỳ trân vào tay tất gặp tai họa bất ngờ hao tán","Hiệu quả":"Mỗi khi túi tiền rủng rỉnh dần hoặc có được kỳ trân đáng giá, trong thời gian ngắn tất gặp chuyện hao tài bất ngờ như cần dốc tiền lớn cứu nguy, khí vật bỗng hư hỏng, bị trộm cắp hay bị cường quyền tống tiền, tuyệt khó tích cóp khoản tiền lớn; khi áp chế số tiền hao tổn giảm nửa.","Cái giá":"Quanh năm túi rỗng tiền thưa, đấu giá tranh bảo, rèn đúc cao giai cùng thu mua tài nguyên cực phẩm đâu đâu cũng trắc trở, khó dựa vào tài lực mở đường.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chủ động tán hết một khoản tiền lớn đủ mua Hồn cốt trân hiếm để tế thế cứu dân, lấy đại xả phá trừ ách nạn tán tài"},"Tử kiếp":null,"Tương khắc":["Cơ Duyên Thiên Thành","Khí Đạo Thần Tượng","Thương Hải Thông Thần","Tính Toán Tỉ Mỉ","Phùng Đổ Tất Doanh","Trả Giá Mặc Cả","Tiểu Tài Thường Lâm"],"Văn phong":"Kim Hồn Tệ vào túi còn chưa kịp ấm tay, chủ nợ cùng tai họa đã gõ cửa."},{"Tên gọi":"Tàn Khu Tảo Yêu","Phẩm cấp":"Tuyệt","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thọ nguyên tiên thiên đoạn tuyệt, sinh thần hai mươi bốn tuổi khí huyết khô cạn","Hiệu quả":"Sinh cơ tiên thiên khiếm khuyết, ngày thường tu hồn tuy không bị khóa chết nhưng cứ tăng thêm một tuổi lại thấy tinh huyết âm thầm hao mòn, hàn nhiệt bức bách; khi áp chế sự khô kiệt tạm hoãn, có thể đẩy lùi kỳ phát tác tuyệt mệnh vào ngày sinh thần vài tháng để tranh cơ hội tìm thuốc.","Cái giá":"Sinh cơ liên tục trôi ngược, trọng thương lành cực chậm lại kiêng kỵ đốt máu liều mạng, bằng không Tử kiếp sẽ ập tới sớm hơn rất nhiều.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước thời hạn luyện hóa một gốc tiên thảo tuyệt thế kéo dài tuổi thọ bổ sung căn bản, hoặc tu tới bảy hoàn dùng Võ Hồn chân thân tái tạo sinh cơ"},"Tử kiếp":{"Điều kiện":"Đúng ngày sinh thần tròn hai mươi bốn tuổi, sinh cơ sót lại cạn kiệt hoàn toàn, tâm mạch chợt đứt mà chết","Cảnh báo":["Thỉnh thoảng cảm thấy ngực tức nghẹn, sáng dậy đầu ngón tay lạnh buốt, tựa như có bệnh nặng ẩn sâu nơi tâm mạch.","Sắc mặt dần hiện vẻ trắng bệch bệnh hoạn, vận công quá sức thỉnh thoảng ho ra tia máu, ngày sinh thần càng gần hàn ý càng thấu xương.","Khoảnh khắc chuông sinh thần hai mươi bốn tuổi vang lên, Hồn lực đan điền cuộn ngược khô kiệt, tâm mạch như sợi tơ sắp đứt, chỉ còn một hơi cứu vãn sinh cơ."],"Quy tắc thời hạn":{"Loại hình":"Tuổi","Giá trị":24}},"Tương khắc":["Vạn Kiếp Bất Ma","Tuyệt Xứ Phùng Sinh","Nhiên Huyết Phần Khu","Thể Kiện Như Ngưu","Huyết Khí Sung Doanh","Tảo Tuệ Tảo Chiết"],"Văn phong":"Tuổi đôi mươi chưa tròn đã thấy sương, hai mươi bốn năm là cửa ải sinh tử."},{"Tên gọi":"Tảo Tuệ Tảo Chiết","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Sắc bén quá mức bị trời đố kỵ, ba mươi tuổi chưa bước lên Phong Hào thì Hồn hải sụp đổ","Hiệu quả":"Trước ba mươi tuổi thỉnh thoảng ngộ được linh quang phá cảnh, nhưng lại lấy bản nguyên Hồn hải thấu chi làm củi đốt, cứ qua một tuổi cơn đau nhói trong Thức hải càng sâu thêm; khi áp chế chấn động Thức hải tạm lắng, song đại hạn cận kề vẫn phải đúng kỳ bước lên đỉnh cao mới khỏi vỡ hồn.","Cái giá":"Ép nhân vật chính ngày đêm liều mạng điên cuồng tu luyện, hơi chững lại liền trơ mắt nhìn đại hạn áp sát, vĩnh viễn chẳng có lấy một khắc an nhàn.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước sinh thần ba mươi tuổi đột phá cấp chín mươi Phong Hào để ổn định Hồn hải, hoặc tự phế nửa phần tu vi tán đi mũi nhọn quá thịnh"},"Tử kiếp":{"Điều kiện":"Tròn sinh thần ba mươi tuổi vẫn chưa bước vào Phong Hào, Hồn hải đã thấu chi cạn kiệt ầm ầm nứt vỡ, thần hồn câu tán","Cảnh báo":["Đêm khuya minh tưởng thỉnh thoảng nghe thấy tiếng nứt vỡ khẽ khàng trong đầu, hôm sau tỉnh dậy thái dương giật đau âm ỉ.","Vết nứt trong Thức hải lúc ẩn lúc hiện, thôi động Hồn kỹ cao giai dễ kéo theo cơn choáng váng dữ dội cùng ù tai.","Đêm Tý sinh thần ba mươi tuổi, Hồn hải nứt toác sụp đổ như đồ sứ, Hồn lực cuồng bạo sắp làm nổ tung Thức hải đoạt mạng."],"Quy tắc thời hạn":{"Loại hình":"Tuổi","Giá trị":30}},"Tương khắc":["Đại Khí Vãn Thành","Tàn Khu Tảo Yêu"],"Văn phong":"Tuổi ba mươi chẳng thành Phong Hào, liền hóa một làn khói giữa khung trời."},{"Tên gọi":"Túc Địch Sách Mệnh","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Số mệnh trêu phải đại địch tuyệt thế, mãn hạn ba năm bị vây săn tất sát","Hiệu quả":"Ngay lúc khai cuộc đã ngấm ngầm gánh một mối huyết thù tày trời, dọc đường liên tục bị ám tiếu thần bí thăm dò cùng phục binh truy thưởng quấn lấy; khi áp chế manh mối truy tung tạm đứt, đổi lấy vài tháng thở dốc chuẩn bị chiến đấu và cơ hội tra rõ thân phận túc địch.","Cái giá":"Quanh năm sống dưới bóng ám sát của cường địch, hành tung một khi bại lộ liền có sát thủ kéo tới không dứt, một mình đi xa hung hiểm vạn phần.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước kỳ kiếp tra rõ lai lịch túc địch, chính diện phản sát đối phương hoặc mượn uy áp thế lực tuyệt đỉnh ép hắn lập thệ xóa thù"},"Tử kiếp":{"Điều kiện":"Đúng lúc khai cuộc tròn ba năm, túc địch định mệnh có thực lực vượt xa ngày trước đích thân dẫn đầu đại cục tuyệt sát vây săn lấy mạng","Cảnh báo":["Trong bóng tối thỉnh thoảng cảm thấy ánh mắt lạnh băng rình rập, chợ đen lờ mờ lan truyền lệnh truy nã ngầm nhắm vào nhân vật chính.","Tinh nhuệ dưới trướng túc địch bắt đầu liên tục chặn giết thăm dò, một phong thư đòi mạng thấm máu đã gửi tới trước cửa.","Kỳ kiếp ba năm đã mãn, túc địch đích thân hiện thân khóa chặt đường lui bốn phía, tuyệt chiêu tất sát nhắm thẳng thủ cấp nhân vật chính."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":1095}},"Tương khắc":["Vị Diện Chung Linh"],"Văn phong":"Ngoài ngàn dặm có kẻ mài đao suốt ba năm, chỉ để đợi ngươi bước tới trước mặt."},{"Tên gọi":"Huyết Trái Nan Thường","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mang trên mình nợ máu cũ cấp tông môn, mãn hạn hai năm bị tử sĩ tuyệt sát","Hiệu quả":"Xuất thân hoặc quá khứ lún sâu vào nhân quả huyết án cấp diệt môn, dọc đường nhiều lần đụng độ cựu bộ của khổ chủ cùng tử sĩ bất chấp sinh tử tập kích; khi áp chế có thể mượn dịch dung đổi tên tạm tránh tai mắt, nhưng manh mối nợ máu sớm muộn cũng cắn chặt trở lại.","Cái giá":"Thanh danh và đồng minh liên tục bị vụ án cũ liên lụy, chiến hữu bên cạnh có thể vì kiêng dè vạ lây mà lâm trận phản bội bỏ rơi.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Dâng lên trọng bảo tuyệt thế đền bù nợ máu đồng thời tự tay giết chân hung, hoặc dùng thực lực thiết huyết san phẳng đồng minh đòi nợ"},"Tử kiếp":{"Điều kiện":"Đúng ngày khai cuộc tròn hai năm, nhiều mũi tử sĩ mang theo kỳ khí oanh nổ hoặc cấm thuật hiến tế cùng chết tập kích đoạt mạng nhân vật chính","Cảnh báo":["Trên phố tình cờ gặp kẻ lạ mặt sắc mặt oán độc theo dõi, lời đồn về huyết án năm xưa bắt đầu lan truyền khắp phố phường.","Liên tiếp hai tốp tử sĩ tự bạo chặn giết, đồng minh huyết thù đã khóa chặt tòa thành nhân vật chính thường xuyên dừng chân.","Kỳ kiếp hai năm đã tới, vài tên tử sĩ ẩn trong đám đông bất ngờ kích nổ tuyệt trận tất sát, lửa dữ sát cơ khép kín bốn bề."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":730}},"Tương khắc":["Chúng Tinh Phủng Nguyệt"],"Văn phong":"Máu cũ chưa nguội, kẻ đòi nợ xưa nay chỉ cần mạng của ngươi."},{"Tên gọi":"Võ Hồn Băng Giải","Phẩm cấp":"Tuyệt","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Bản nguyên Võ Hồn ẩn giấu vết nứt chí tử, xông qua đại quan bất cứ lúc nào cũng phản phệ nổ tung thân thể","Hiệu quả":"Lõi Võ Hồn tiềm ẩn nguy cơ mất cân bằng nổ vỡ, toàn lực thôi động Võ Hồn chân thân hay tử chiến vượt cấp đều làm vết nứt ngầm sâu thêm; khi áp chế có thể mượn bí bảo tạm ổn định khe nứt, nhưng mỗi khi xung kích đại quan vẫn chấn động dữ dội.","Cái giá":"Tu vi càng áp sát đại quan cấp bảy mươi hoặc cấp chín mươi, nguy cơ Võ Hồn mất kiểm soát càng cao, sai một ly liền nổ tung thân thể mà chết.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được tiên thảo tuyệt thế cực kỳ tương hợp Võ Hồn, Hồn cốt đỉnh cấp hoặc Hồn hoàn mười vạn năm tái tạo bản nguyên Võ Hồn"},"Tử kiếp":{"Điều kiện":"Khi xung kích đại quan Võ Hồn chân thân cấp bảy mươi hoặc Phong Hào cấp chín mươi, bản nguyên Võ Hồn triệt để sụp nứt phản phệ nổ xác","Cảnh báo":["Lúc phóng thích Võ Hồn, hư ảnh thỉnh thoảng run nhẹ, Hồn lực xuất ra lúc mạnh lúc yếu tựa như ẩn chứa ngưng trệ.","Bề mặt Võ Hồn nổi lên vết nứt dày đặc li ti, khi áp sát bình cảnh đại quan kinh mạch đau rát như dao cắt.","Hơi thở cuối cùng khi xung kích đại quan, Võ Hồn ầm ầm chấn động dữ dội cuộn ngược toàn bộ Hồn lực, nhục thân sắp nổ tan rã."],"Quy tắc thời hạn":null},"Tương khắc":["Vạn Kiếp Bất Ma","Võ Hồn Thông Huyền"],"Văn phong":"Lưỡi dao sắc ngươi lấy làm chỗ dựa đang từng tấc từng tấc nứt hướng về tim ngực."},{"Tên gọi":"Thiên Kiếp Bội Chí","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn thú"],"Giới thiệu":"Đại hạn Hồn thú đến sớm lại thêm Lôi kiếp nhân đôi, độ kiếp thông thường tất hóa tro bụi","Hiệu quả":"Khi tu vi cận kề đại hạn mười vạn năm hoặc tầng mười vạn năm kế tiếp, sát ý trời đất khóa chặt quanh thân trước vài năm, mây sấm không tan; khi áp chế có thể mượn linh địa tránh kiếp trì hoãn nửa năm, song rốt cuộc khó thoát kiếp lôi cửu tiêu.","Cái giá":"Uy thế Thiên kiếp mạnh gấp đôi Hồn thú bình thường trở lên, nếu không có kỳ bảo nghịch thiên cùng cường viện hộ pháp thì độ kiếp chẳng khác nào tự tìm cái chết.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Gom đủ kỳ trân phòng ngự tránh sét cực phẩm cùng lượng lớn bản nguyên sinh mệnh, hoặc dưới sự hộ pháp của cường viện Hung thú cứng rắn vượt qua chín tầng kiếp lôi"},"Tử kiếp":{"Điều kiện":"Thiên kiếp đại hạn giáng xuống đầu, lôi đình diệt thế uy thế gấp đôi giáng liền chín tầng, toan đánh nhân vật chính hình thần câu diệt","Cảnh báo":["Trời quang vô cớ vang lên tiếng sấm trầm đục, tu vi niên hạn trong thân thỉnh thoảng dấy lên xao động khó hiểu cùng uy áp ngạt thở.","Lãnh địa trú ngụ suốt ngày mây đen đè đỉnh, tia chớp tím vờn quanh, Hồn thú xung quanh kinh hãi tháo chạy chẳng dám lại gần.","Kiếp vân cửu tiêu ầm ầm khép lại, kiếp lôi tử kim diệt thế xé toạc màn trời giáng thẳng thiên linh, chỉ chừa lại một tia sinh lộ độ kiếp."],"Quy tắc thời hạn":null},"Tương khắc":["Thụy Thú Lâm Thế","Kiếp Lôi Đoán Cốt"],"Văn phong":"Mười vạn năm một kiếp đã chín phần chết, trời còn cố ý thêm cho ngươi một tầng thiên uy."},{"Tên gọi":"Thần Vẫn Thiên Phạt","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Phạm điều kiêng kỵ của Thần giới hoặc bị vị diện cưỡng chế bài xích, trong một năm rưỡi giáng thiên phạt diệt thần","Hiệu quả":"Ven Thần vị quấn quanh ấn phạt đen kịt, mỗi lần thúc đẩy thần uy vượt mức đều chiêu mời lôi phạt thiêu đốt thần hồn, thần thức thường nghe hồi chuông cảnh báo túc sát; khi áp chế ấn phạt tạm ẩn, trong lúc đó tuyệt đối không được tùy tiện hiển lộ vĩ lực Thần giai.","Cái giá":"Hành tẩu hạ giới đâu đâu cũng bị ấn phạt kiềm chế, ưu thế Thần giai giảm sút nặng nề, vượt quy củ hoặc mãn hạn liền chiêu mời huyết lôi diệt thần.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Hiến tế một kiện Thần khí thế thân chịu tội, tự giảm Thần giai bảo mạng, hoặc lập công đức tày trời tiêu trừ ấn phạt trên Thần vị"},"Tử kiếp":{"Điều kiện":"Khai cuộc tròn năm trăm bốn mươi ngày, phán quyết của Thần giới hoặc phản phệ của vị diện bùng phát triệt để, nghiền nát Thần vị xóa sổ thần hồn","Cảnh báo":["Nơi sâu trong Thần vị hiện lên một vệt ấn nứt đen tối, thỉnh thoảng có sát ý lạnh lẽo từ nơi cao tít trong hư không quét qua.","Thần lực lưu chuyển liên tục bị xiềng xích vô hình níu kéo, khung trời lờ mờ hiện dị tượng phán quyết khóa chết chân thân.","Kỳ kiếp năm trăm bốn mươi ngày đã mãn, hư không nứt toác giáng xuống huyết lôi diệt thần, Thần vị chấn động dữ dội sắp vỡ nát hoàn toàn."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":540}},"Tương khắc":["Vị Diện Chung Linh","Chúng Niệm Quy Tông","Thần Giáng Vô Ngại","Thần Khảo Thùy Thanh","Quyền Bính Dư Vận"],"Văn phong":"Chớ bảo ngồi cao trên thần tọa là không có tử kỳ, thiên phạt giáng xuống Thần cũng hóa tro."},{"Tên gọi":"Tà Niệm Đoạt Xá","Phẩm cấp":"Tuyệt","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Trong Thức hải ẩn nấp tàn hồn hung tàn viễn cổ, mãn hạn một năm cưỡng đoạt nhục thân","Hiệu quả":"Góc tối Thức hải ẩn phục một tia tàn hồn âm độc, ngày đêm hút trộm tinh thần lực tràn ra của nhân vật chính, hễ trọng thương hôn mê hoặc tinh thần cạn kiệt liền mưu toan cướp đoạt thân xác; khi áp chế tàn hồn tạm bị phong ấn, vẫn rình cơ hội gặm lồng phá ra.","Cái giá":"Tuyệt đối không được để tinh thần lực thấu chi dẫn đến hôn mê, lại thường bị lời thì thầm tà niệm bên tai mê hoặc trượt vào con đường cực đoan giết chóc.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được bí bảo tinh thần chí dương hoặc mời cường giả tinh thần đỉnh cấp bày trận, tử chiến trong Thức hải luyện hóa triệt để tàn hồn"},"Tử kiếp":{"Điều kiện":"Khai cuộc tròn ba trăm sáu mươi lăm ngày, tàn hồn tích đủ hung uy toàn diện phản công, toan nuốt chửng thần hồn đoạt xá hoàn toàn","Cảnh báo":["Trong mơ liên tục hiện lên mảnh ký ức đẫm máu xa lạ, tỉnh dậy thỉnh thoảng cảm thấy tay chân chốc lát không nghe theo sai khiến của mình.","Lời thì thầm âm lãnh bên tai ngày đêm không dứt, lúc trọng thương mệt mỏi đáy mắt chợt lóe qua tia hung quang quỷ dị.","Kỳ kiếp một năm sắp mãn, tàn hồn xé toạc vách ngăn Thức hải hóa thành sương đen nuốt trời, ý thức bản ngã sắp bị xóa bỏ hoàn toàn."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":365}},"Tương khắc":["Linh Đài Minh Kính","Tinh Thần Hải Khoát"],"Văn phong":"Trong lớp da thịt này, từ lâu đã chẳng chỉ trú ngụ một mình linh hồn ngươi."},{"Tên gọi":"Tuyệt Mệnh Tử Khế","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thân trói buộc huyết khế cổ xưa bị cấm, trốn tránh hay bội ước liền thiêu hồn xóa sổ","Hiệu quả":"Khai cuộc đã kết tử khế với một cuộc thí luyện cực hiểm, tổ chức ẩn mật hoặc tàn ấn cổ thần, hễ có ý đồ trốn tránh hay làm trái cấm ước liền bị huyết ấn thiêu đốt tâm can; khi áp chế cơn đau rát nhẹ bớt, nhưng tuyệt đối không thể tự ý xé khế ước.","Cái giá":"Hành tung bị xiềng xích tử khế trói chặt, buộc phải từng bước thực hiện giao ước hoàn thành mục tiêu hà khắc, chùn bước hay quá hạn liền kích hoạt tuyệt sát.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chín chết một sống hoàn thành thí luyện chung cực của tử khế, hoặc trả cái giá nặng nề tìm được bí pháp cưỡng chế phản phệ hủy khế ước"},"Tử kiếp":{"Điều kiện":"Làm trái thiết luật tử khế, mưu toan bỏ trốn hoặc đến hạn chót không hoàn thành giao ước, huyết khế kích nổ thiêu rụi Hồn lực và thần hồn","Cảnh báo":["Ấn văn khế ước đỏ sẫm trước ngực lúc ẩn lúc nóng rát, tựa như có một ánh nhìn lạnh băng ngày đêm dõi sát từng lời ăn tiếng nói.","Ấn văn lan tới bên cổ bắt đầu ngấm ngầm rút cạn sinh cơ, cảnh báo thí luyện hà khắc cùng hạn chót cuối cùng đã cận kề trước mắt.","Huyết quang tử khế vút trời kích nổ, xiềng máu xuyên thấu kinh mạch xoắn giết sinh cơ, duy chỉ liều chết phá khế hoặc giữ trọn giao ước mới mong giữ mạng."],"Quy tắc thời hạn":null},"Tương khắc":["Thần Khảo Thùy Thanh"],"Văn phong":"Khoảnh khắc ký xuống cái tên bằng máu, tính mạng đã nằm gọn trong lòng bàn tay khế ước."},{"Tên gọi":"Chúng Nộ Công Địch","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhân quả rước họa cả đời đều là địch, đại thế giao hội bị chính tà hợp vây tất sát","Hiệu quả":"Bất kể bản tâm thiện ác, hễ gặp tranh đoạt di tích, tà án bùng phát hay kịch biến tranh quyền, tội vạ vu oan tất đổ dồn lên nhân vật chính, cường địch các phương ngấm ngầm liên kết quyết trừ khử cho hả dạ; khi áp chế lời đồn và lệnh truy nã tạm lắng.","Cái giá":"Chốn dung thân ngày càng thu hẹp, tứ bề thọ địch, hơi lộ sơ hở yếu mềm liền chiêu mời quần hùng liên thủ xâu xé.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Công khai vạch trần kẻ giật dây sau màn và liên tiếp trảm sát đầu sỏ vây tiễu để lập huyết uy, hoặc giả chết dịch dung triệt để vứt bỏ tên cũ"},"Tử kiếp":{"Điều kiện":"Đúng lúc phong vân trọng đại giao hội, nhiều thế lực đỉnh cấp mượn danh đại nghĩa bày ra đại trận vây tiễu tuyệt sát lấy thủ cấp","Cảnh báo":["Phố phường dần nổi lên lời đồn ác độc bôi nhọ nhân vật chính, những thế lực vốn trung lập đột ngột lạnh nhạt ngấm ngầm sát ý.","Truy nã lệnh của nhiều phương cùng treo thưởng hậu hĩnh dán khắp các thành lớn, tai mắt bốn bề đã bắt đầu phong tỏa yếu đạo ra khỏi thành.","Đêm phong vân đột biến, mấy vị cường địch Phong Hào cả chính lẫn tà đồng loạt kéo tới hợp vây, đại trận tuyệt sát dâng lên không trung chặt đứt mọi đường lui."],"Quy tắc thời hạn":null},"Tương khắc":["Thiên Mệnh Quy Tâm","Chúng Tinh Phủng Nguyệt","Danh Môn Phong Phạm"],"Văn phong":"Thiên hạ đều bảo ngươi đáng chết, vậy hãy xem đao của ai gãy trước."}]};
const GF_POOL = [{"Tên gọi":"Thư Tiến Cử Ngoại Viện Sử Lai Khắc","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Thư tiến cử của học phủ hàng đầu, dựa vào đó được miễn sơ khảo nhập học và tăng nhẹ danh vọng thế lực tương ứng; ở Thần Giới quy đổi thành thiếp tiến cử Tuần Liệp.","Điểm rơi":"Khác","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu lực với học phủ chủ lưu đương thời hoặc tổ chức Thần Giới"},{"Tên gọi":"Thiết Tinh Phi Hoàng Thạch (một túi)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Ba mươi viên ám khí thủ pháp Đường Môn đúc bằng tinh thiết, thủ pháp thuần thục có thể phá Hồn lực hộ thể và ngắt chiêu thức đang tụ lực của địch.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Vật phẩm tiêu hao, sau khi ném ra cần tự thu hồi"},{"Tên gọi":"Hàm Sa Xạ Ảnh","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Ám khí cơ quan đeo cổ tay, bất ngờ phóng ba mươi sáu cây kim mảnh ở cự ly gần, kỳ binh phòng thân cho Hồn sư sơ cấp, nạp đạn đơn giản.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Hết kim thép phải tự nạp lại, khó xuyên thủng hộ tráo Hồn lực cao giai"},{"Tên gọi":"Bạch Hổ Chủy","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Đoản chủy thủ sắc bén chất liệu cứng cáp, chém sắt cắt gỗ, thích hợp để Hồn sư sơ cấp phòng thân cận chiến và thu thập vật liệu Hồn thú.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":null},{"Tên gọi":"Bình Sữa Tụ Năng Cấp Một","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí trữ Hồn cơ bản, bên trong chứa một ít Hồn lực tinh thuần, lúc giao chiến khẩn cấp hấp thu có thể giải nguy cạn kiệt Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Dùng hết phải tự nạp lại Hồn lực; ở Đấu 1 quy đổi thành Ngọc Bội Trữ Hồn"},{"Tên gọi":"Phôi Trầm Ngân Bách Rèn","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Phôi kim loại rèn đúc nhập môn, chất liệu đều đặn đặc chắc, dùng để luyện tay nâng cao trình độ rèn đúc hoặc chế tạo linh kiện binh khí cơ bản.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":null},{"Tên gọi":"Bột Tắm Dược Hồn Sư","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Bột thuốc cố bản thường dùng trong học viện, ngâm nước ấm giúp xoa dịu ám thương do rèn luyện thể lực và cường hóa nhẹ gân cốt Hồn sư sơ cấp.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu quả rõ rệt ở bậc 1 đến bậc 2, gồm ba gói"},{"Tên gọi":"Túi Tiền Thời Đại · Tiền Lẻ","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Quy đổi theo phần hiện tại thành một trăm Kim Hồn Tệ (Đấu 1–2) hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ tương đương (Đấu 3); ở Thần Giới quy đổi thành Thần Lực Vi Trần đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Nghiêm cấm dùng lẫn tiền tệ giữa các phần; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Trà Thanh Tâm Ninh Thần (hũ)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Linh trà thảo mộc ôn nhuần, sau khi uống trong ba ngày minh tưởng ít bị tạp niệm quấy nhiễu, dịu bớt mệt mỏi tinh thần, thích hợp dùng hằng ngày ở mọi giai đoạn.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không chống được công kích tinh thần cao giai, không thể cộng dồn nhiều lớp"},{"Tên gọi":"Sổ Tay Tâm Đắc Kỹ Nghệ Cơ Bản","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Sổ tay tạp học bách công, tăng một ít tiến độ cho một mục kỹ nghệ bất kỳ trên bảng Thâm Lam; nếu không có bảng thì quy đổi thành tăng nhẹ nền tảng Nghề phụ trợ.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không phá bình cảnh Hồn hoàn hay ngưỡng cao giai của nghề nghiệp"},{"Tên gọi":"Phù Vi Quang Khí Vận","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Mang theo bên mình thì ba ngày tới có tiểu cát nhẹ hiện; nếu từ khóa Khí vận của nhân vật chính chưa đủ 9 từ khóa, có thể nhân cơ hội thêm một từ khóa tích cực bậc Trắng.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, không sửa từ khóa vận rủi"},{"Tên gọi":"Bộ Sửa Chữa Hồn Đạo Cao Giai","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Bên trong chứa sợi tinh thiết và chất hàn Hồn lực, có thể sửa chữa khẩn cấp các bộ phận không phải cốt lõi của Hồn đạo khí, Cơ giáp hoặc Đấu khải bị hư hại.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Ở Đấu 1 quy đổi thành Hộp Sửa Ám Khí Tinh Xảo, không thể sửa chữa Thần khí"},{"Tên gọi":"Tiên Linh Lộ Nhạt","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Sương trong ngưng tụ từ tiên linh khí cực mỏng, cường giả cao giai uống vào giúp nhuận dưỡng kinh mạch, xoa dịu ám thương và mệt mỏi sau đại chiến.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Chỉ dùng điều dưỡng hằng ngày, không tăng cấp bậc Hồn lực cũng không phá Thần giai"},{"Tên gọi":"Hồi Khí Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Đan hồi hồn tốc hiệu gồm ba viên; tại Đấu La sau khi uống lập tức hồi phục ba phần giới hạn Hồn lực tối đa, tiếp sức chiến đấu khẩn cấp rất tốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Uống nhiều viên trong nửa ngày dược hiệu giảm nửa, không vượt quá giới hạn Hồn lực hiện tại"},{"Tên gọi":"Túi Trữ Vật","Phẩm cấp":"Trắng","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Túi vải không gian chế thức giới tu chân; tại Đấu La tương đương Hồn đạo khí trữ vật mười mét khối, gọn nhẹ lại không hao Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không thể chứa sinh vật sống, khóa chặt theo người chống thất lạc"},{"Tên gọi":"Bách Thảo Dịch","Phẩm cấp":"Trắng","Xuất xứ":"Già Thiên","Giải thích":"Dược dịch tinh hoa thảo mộc từ Linh Khư Động Thiên; tại Đấu La dùng làm linh tễ tôi thể cấp thấp, từ từ hồi phục khí huyết và mài giũa thể phách sơ kỳ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả rất yếu, gồm hai lọ nhỏ"},{"Tên gọi":"Long Huyết (lọ nhỏ)","Phẩm cấp":"Trắng","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Dược tễ tôi thể loại rồng thời đại quái thú; tại Đấu La có thể cường kiện cơ bắp gân cốt một cách ôn hòa, giúp Hồn sư sơ cấp củng cố căn cơ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Bản pha loãng dùng một lần, không mang uy áp huyết mạch Long Thần"},{"Tên gọi":"Dương Nguyên Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Mười viên đan nguyên khí thuần dương; tại Đấu La vừa có thể uống để bổ sung Hồn lực và ôn dưỡng kinh mạch, vừa làm vật phẩm giao dịch dị bảo.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Hồn sư hệ Băng cực hàn phải luyện hóa chậm rãi để tránh xung đột nhẹ giữa băng và hỏa"},{"Tên gọi":"Ngưng Khí Đan (ba viên)","Phẩm cấp":"Trắng","Xuất xứ":"Tiên Nghịch","Giải thích":"Đan dược tụ linh sơ cấp; tại Đấu La sau khi uống trong nửa tháng tốc độ minh tưởng nạp Hồn tăng nhẹ, cực kỳ thích hợp để Hồn Sĩ và Hồn Sư đắp nền.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ hiệu nghiệm ở bậc 1 đến bậc 2, không phá bình cảnh bội số mười"},{"Tên gọi":"Đại Hoàng Đan","Phẩm cấp":"Trắng","Xuất xứ":"Tru Tiên","Giải thích":"Linh đan bồi nguyên trị thương thường dùng của Thanh Vân Môn; tại Đấu La sau khi uống giúp cầm máu ngoại thương nhanh chóng và bình ổn chấn động nội phủ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Với đứt tay chân, kỳ độc và trọng thương do Thần lực chỉ có tác dụng làm dịu"},{"Tên gọi":"Rượu Lục Nghĩ Bắc Lương","Phẩm cấp":"Trắng","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Một bầu rượu đục giang hồ nồng đượm, uống vào giúp tráng đảm đề khí, xua tan hàn ý và mệt mỏi, dùng kết giao hào kiệt cực kỳ tăng hảo cảm.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không tăng cấp bậc tương đương, chỉ nâng cao khí thế và lợi ích giao tế"},{"Tên gọi":"Chú Phù An Hồn","Phẩm cấp":"Trắng","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Phù chú bạc thuần khắc văn; tại Đấu La khi kích hoạt giúp an ủi tinh thần xao động và chấn nhiếp oán hồn âm tà, khắc chế Tà Hồn Sư cấp thấp.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tiêu hao một lần, vô hiệu trước áp chế Thần thức cao giai"},{"Tên gọi":"Tụ Linh Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Viên ngưng linh cơ bản của Linh Khê Tông; tại Đấu La giúp Hồn sư sơ cấp gom tụ Hồn lực thiên địa xung quanh, mười ngày tu luyện tiến triển vững vàng.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu lực ở bậc 1 đến bậc 2, tuyệt đối không phá bình cảnh Hồn hoàn"},{"Tên gọi":"Khí Huyết Đan (ba viên)","Phẩm cấp":"Trắng","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Viên bổ máu thường dùng của võ phu; tại Đấu La sau khi uống nhanh chóng hồi phục khí huyết và dịu bớt kiệt sức nhục thân, hệ Cường Công và Hồn thú đều dùng được.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Không bù tinh thần và Hồn lực, mỗi ngày chỉ dùng tối đa một viên"},{"Tên gọi":"Gia Cát Thần Nỏ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Nỏ cơ quan tinh xảo của Đường Môn, một lần phóng loạt mười sáu mũi tên kình lực phá giáp, Hồn sư sơ cấp cũng có thể dựa vào nó uy hiếp Hồn Tôn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Lắp sẵn bốn mươi tám mũi tên, dùng hết phải tự tìm thợ rèn chế tạo bổ sung"},{"Tên gọi":"Nhị Thập Tứ Kiều Minh Nguyệt Dạ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí dạng thắt lưng khảm hai mươi bốn viên ngọc, mỗi viên ẩn chứa không gian độc lập một mét khối, tiện cho việc phân loại cất giữ đồ vật.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Không thể chứa sinh vật sống"},{"Tên gọi":"Bí Tịch Huyền Ngọc Thủ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Tuyệt học luyện tay của Đường Môn, tu thành song chưởng bóng mượt như ngọc, chống chịu được kịch độc thông thường và tay không đỡ đòn chém từ lợi khí.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Từ Sơ học tới Nhập vi cần khổ luyện tuần tự"},{"Tên gọi":"Bộ Pháp Quỷ Ảnh Mê Tung","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Thân pháp tinh diệu của Đường Môn, bước chân hư thực khó lường, trong thực chiến tăng mạnh khả năng né tránh lướt mình và du đấu cận chiến.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":null},{"Tên gọi":"Huyền Thủy Đan","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Linh đan tẩy tủy trân tàng của Sử Lai Khắc, bài trừ tạp chất trong cơ thể và giúp Hồn sư cấp thấp tăng vững một cấp Hồn lực, đắp chắc căn cơ.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả yếu; nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng"},{"Tên gọi":"Võ Hồn Tỉnh Mạch Lộ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Linh dịch tinh thuần hóa bản nguyên Võ Hồn một cách ôn hòa, giúp Võ Hồn Phế hoặc Phổ thông cải thiện phẩm chất theo hướng tốt, tối đa đạt tới Võ Hồn Ưu tú.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2],"Giới hạn":"Không thêm mới Võ Hồn, Võ Hồn từ Ưu tú trở lên dùng chỉ củng cố căn cơ"},{"Tên gọi":"Kình Giao Nghìn Năm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Não giao của hải Hồn thú nghìn năm, hơ lửa ăn vào giúp cường kiện kinh mạch thể phách, mở rộng rõ rệt sức chịu đựng niên hạn khi hấp thu Hồn hoàn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Dược tính thiên về táo nhiệt, cần vận công hóa giải tránh khí huyết bạo động"},{"Tên gọi":"Trầm Ngân Thiên Rèn Nhất Phẩm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Vật liệu kim loại thượng đẳng thiên rèn có linh, có thể dùng để rèn phôi cốt lõi Đấu khải nhất tự hoặc vỏ chính Hồn đạo khí cao giai.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Ở Đấu 1 quy đổi thành vật liệu Tinh Ngân Bách Luyện thượng hạng, lợi cho việc rèn ám khí và trọng binh"},{"Tên gọi":"Khế Ước Vào Bạo Động Thăng Linh Đài","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Chứng thư đặc cách của Truyền Linh Tháp, miễn phí vào Thăng Linh Đài ảo mài giũa niên hạn Hồn linh; ở Đấu 1 và Đấu 2 quy đổi thành bản đồ săn thú bí cảnh.","Điểm rơi":"Khác","Khoảng cường độ":[2,3,4],"Giới hạn":"Sát thương trong Thăng Linh Đài tính theo khí huyết hình chiếu, thu hoạch là thật"},{"Tên gọi":"Tôi Luyện Niên Hạn Hồn Hoàn Trăm Năm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Quang đoàn bản nguyên Hồn thú tinh thuần, giúp tăng niên hạn cho một Hồn hoàn có sẵn của nhân vật chính thêm năm trăm năm, cường hóa uy năng Hồn kỹ của hoàn đó.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không tăng thêm số hoàn, tổng niên hạn không vượt quá giới hạn chịu đựng thể phách hiện tại"},{"Tên gọi":"Túi Tiền Thời Đại · Hậu Hĩnh","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Quy đổi theo phần hiện tại thành ba nghìn Kim Hồn Tệ (Đấu 1–2) hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ tương đương (Đấu 3); ở Thần Giới quy đổi thành Thần Tinh tinh thuần đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt tiền tệ của phần hiện tại; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Ấn Thuần Thục Thân Pháp Bách Chiến","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Tăng mạnh tiến độ cho một mục Hồn kỹ hoặc thể phách bất kỳ trên bảng Thâm Lam; nếu không có bảng thì quy đổi thành nâng độ thuần thục một bậc cho thân pháp hoặc một Hồn kỹ sẵn có.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không trực tiếp phá bình cảnh Hồn hoàn và đại tầng bậc"},{"Tên gọi":"Sổ Tay Tuần Giới Của Thần Quan","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Ghi chép kiến văn tuần du Thần Giới và bí quyết khống thần, nghiên đọc giúp tăng một ít điểm số Tinh thần lực và mở mang nhận thức về vị cách Thần chỉ.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[4,5],"Giới hạn":"Tuyệt đối không ban Thần vị hay Thần khảo, chỉ giúp ngưng luyện biển tinh thần"},{"Tên gọi":"Phôi Đáy Thần Rèn Lam Dựng Đồng","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Phôi kim loại hiếm có từ ngoại vực, thích hợp chế tạo Đấu khải và Hồn đạo khí cao giai; từ Đấu 1 đến Đấu 3 quy đổi thành khối Thâm Hải Trầm Ngân.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Phải qua rèn đúc mới thành khí, bản thân không cộng chiến lực"},{"Tên gọi":"Trúc Cơ Linh Dịch","Phẩm cấp":"Vàng","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Dược dịch tẩy tủy do Tiêu Viêm luyện chế; tại Đấu La ngâm bảy ngày giúp củng cố kinh mạch sơ cấp, tăng tốc tu luyện và nâng sức chịu đựng Hồn hoàn.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả yếu, giới hạn dùng một lần"},{"Tên gọi":"Trúc Cơ Đan","Phẩm cấp":"Vàng","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Linh đan phá cảnh; tại Đấu La giúp Hồn Sĩ đến Hồn Vương phá vỡ tiểu cảnh giới và bổ sung một đến hai cấp Hồn lực, căn cơ thêm vững chắc.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Nếu kẹt bình cảnh bội số mười thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, không vượt đại tầng bậc"},{"Tên gọi":"Nguyên Thạch (mảnh nhỏ)","Phẩm cấp":"Vàng","Xuất xứ":"Già Thiên","Giải thích":"Nguyên thạch ẩn chứa tinh khí thiên địa; tại Đấu La có thể quy đổi thành lượng tiền tệ hậu hĩnh của phần hiện tại, hoặc trực tiếp hấp thu tăng tốc hồi phục Hồn lực.","Điểm rơi":"Ví tiền","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Ở Thần Giới không đưa vào Ví tiền, chuyển vào Hành trang làm Tinh Khí Tinh"},{"Tên gọi":"Chân Huyết Hung Thú (pha loãng)","Phẩm cấp":"Vàng","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Bảo huyết thái cổ di chủng đã pha loãng; tại Đấu La dùng làm huyết dục tôi thể Hồn thú cao giai giúp cường kiện khí huyết, Hồn thú dùng cũng tráng đại huyết mạch.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Phải đun lửa nhỏ pha loãng tắm dược, tuyệt đối cấm cao giai nuốt sống tránh bạo huyết"},{"Tên gọi":"Cửu Trọng Lôi Đao (ba tầng đầu)","Phẩm cấp":"Vàng","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Ba tầng đầu đao pháp phát kình chồng lực của Cực Hạn Võ Quán; tại Đấu La là võ kỹ phát lực ám kình cận chiến, tăng bùng nổ mà không tốn thêm Hồn lực.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Uy lực chịu giới hạn bởi sức chịu đựng của nhục thân và binh khí, không thể vượt bậc chém giết bừa bãi"},{"Tên gọi":"Thái Cực Huyền Thanh Đạo (Quyển Ngọc Thanh)","Phẩm cấp":"Vàng","Xuất xứ":"Tru Tiên","Giải thích":"Quyển nội công chính thống sơ kỳ của Thanh Vân Môn; tại Đấu La dùng làm pháp minh tưởng trung chính bình hòa, ổn định vận chuyển Hồn lực và thông hiểu sơ lược ngự vật.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Chỉ gồm bốn tầng đầu Ngọc Thanh, gặp bình cảnh vẫn phải hấp thu Hồn hoàn"},{"Tên gọi":"Tú Đông Xuân Lôi (song đao)","Phẩm cấp":"Vàng","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Danh đao Bắc Lương một thanh nhẹ nhàng một thanh trầm trọng; tại Đấu La tương đương binh khí tinh lương bậc thiên rèn, sắc bén và cực kỳ dễ dẫn truyền Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Thuộc hàng danh đao phàm binh, không kèm sẵn Hồn kỹ"},{"Tên gọi":"Trâm Cài Mặt Trời","Phẩm cấp":"Vàng","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Trâm cài chim mặt trời màu vàng sẫm; tại Đấu La khi đeo tỏa ra hơi ấm quang minh, khắc chế âm độc của Tà Võ Hồn và hộ trì biển tinh thần thanh minh.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Người sở hữu Tà Võ Hồn hoặc Võ Hồn hắc ám đeo vào sẽ chịu hạn chế đau rát thiêu đốt"},{"Tên gọi":"Tử Khí Ngự Đỉnh Công","Phẩm cấp":"Vàng","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Công pháp thổ nạp của Hương Vân Sơn; tại Đấu La dẫn tử khí thiên địa mở rộng nội tình kinh mạch, chăm chỉ tu luyện lâu dài tăng nhẹ tốc độ hồi phục Hồn lực.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Kiến hiệu tuần tự, không trực tiếp phá bình cảnh Hồn hoàn"},{"Tên gọi":"Vọng Khí Thuật (quyển sơ giai)","Phẩm cấp":"Vàng","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Pháp môn quan khí của thuật sĩ Khâm Thiên Giám; tại Đấu La có thể xem sắc mặt phân biệt thật giả, thu liễm khí cơ và phán đoán sơ bộ cường nhược Hồn lực cùng hung cát của mục tiêu.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không thể nhìn thấu kẻ cao hơn bản thân một đại tầng bậc hoặc bị Thần thức che giấu"},{"Tên gọi":"Long Tu Châm (Bản Tinh Phát Kim)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ba cây kỳ châm phát kim mảnh như sợi tóc, gặp Hồn lực liền cuộn tròn xoắn vào cơ thể, là kỳ môn ám khí cực khó đề phòng của Đường Môn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Vật phẩm tiêu hao một lần, khó xuyên thủng Hồn lực hộ thể của Phong Hào Đấu La"},{"Tên gọi":"Như Ý Bách Bảo Nang","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí trữ vật bảo quản thực vật đỉnh cấp, bên trong không gian rộng rãi, có thể cất giữ tiên thảo kỳ dược mà dược tính không thất thoát mảy may.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chứa được thảo mộc kỳ trân và khí vật, không thể chứa Hồn thú sống và người"},{"Tên gọi":"Ám Khí Bách Giải Toàn Quyển","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tổng cương về cơ quan ám khí và thủ pháp của Đường Môn, nghiên tập giúp tăng mạnh trình độ chế tạo ám khí và thiết kế cơ quan Hồn đạo.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chế tạo ám khí cao giai vẫn phải chuẩn bị đủ vật liệu kim loại tương ứng"},{"Tên gọi":"Huyền Thiên Công (thiên Nội Môn)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Nội công cốt lõi của Đường Môn, Hồn lực tinh thuần miên trường, hồi phục tăng tốc và kinh mạch rộng rãi dẻo dai, mang lại lợi ích lâu dài cho việc tu luyện ở mọi tầng bậc.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Kẹt bình cảnh bội số mười vẫn phải hấp thu Hồn hoàn trước mới có thể thăng tiếp"},{"Tên gọi":"Tử Cực Ma Đồng (cảnh giới Giới Tử)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Pháp môn đồng thuật của Đường Môn, tăng mạnh điểm số Tinh thần lực, nhìn thấu sơ hở tinh vi và kèm theo công kích chấn nhiếp tinh thần cơ bản.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Phải chăm chỉ hấp thu tử khí phương đông mỗi sáng, không vượt giới hạn tinh thần của phần hiện tại"},{"Tên gọi":"Bát Biện Tiên Lan","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ôn hòa ở Băng Hỏa Lưỡng Nghi Nhãn, cố bản bồi nguyên trừ tạp chất, giúp hiệu suất minh tưởng tu luyện của nhân vật chính trong nửa năm sau tăng lên rõ rệt.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Dược tính phát huy từ từ, không trực tiếp phá vỡ bình cảnh Hồn hoàn"},{"Tên gọi":"Cửu Phẩm Tử Chi","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Linh chi bậc dược vương ở Băng Hỏa Lưỡng Nghi Nhãn, cố bản bồi nguyên, sau khi uống trực tiếp tăng hai đến ba cấp Hồn lực và tư dưỡng khí huyết.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) trước chờ hấp thu Hồn hoàn rồi giải phóng, từ cấp 60 trở lên hiệu quả giảm dần"},{"Tên gọi":"Thăng Hồn Đan","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Linh đan phá giai trân hiếm của Sử Lai Khắc, luyện chế riêng cho Hồn sư trung giai, sau khi uống Hồn lực tinh thuần ngưng thực và tăng vững một cấp.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[2,3],"Giới hạn":"Hồn Tôn đến Hồn Vương hiệu quả tốt; nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng"},{"Tên gọi":"Vô Địch Hộ Tráo (cấp sáu)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí phòng ngự cấp sáu, kích hoạt trong ba hơi thở có thể cứng rắn chống đỡ toàn lực một kích của cấp Hồn Đế đến Hồn Thánh, bảo vật thoát hiểm nơi tuyệt cảnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Thời gian nạp năng lượng mất ba ngày, không thể cứng đỡ sát chiêu từ Phong Hào Đấu La trở lên"},{"Tên gọi":"Loạn Phi Phong Chùy Pháp","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tuyệt kỹ mượn lực chồng kích của Hạo Thiên Tông, vung chùy liên hoàn mượn thế tăng phúc lực đạo từng tầng một, cực thích hợp với Võ Hồn hệ sức mạnh và trọng binh cường công.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4],"Giới hạn":"Liên kích bị gián đoạn phải tụ thế lại từ đầu, tiêu hao khí huyết khá lớn"},{"Tên gọi":"Ấn Khế Ước Hồn Linh Nghìn Năm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Khế ấn linh thức Hồn thú nghìn năm ôn hòa, từ cuối Đấu 2 trở đi có thể dung hợp thành Hồn linh thay hoàn; ở Đấu 1 quy đổi thành Hồn hoàn nghìn năm tự nguyện.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[1,2,3],"Giới hạn":"Phải đợi Hồn lực chạm bình cảnh mới được hấp thu, không vượt giới hạn tối đa 9 hoàn phổ thông"},{"Tên gọi":"Tôi Luyện Niên Hạn Hồn Hoàn Vạn Năm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tinh hoa Hồn linh ngưng tụ, giúp tăng niên hạn cho một Hồn hoàn có sẵn của nhân vật chính thêm ba nghìn năm, tăng cường rõ rệt uy năng Hồn kỹ của hoàn đó.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Không tăng thêm số hoàn, sau khi nâng không vượt quá giới hạn chịu đựng nhục thân"},{"Tên gọi":"Cốt Phù Thông Hành Long Cốc","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Cốt phù chứa tàn tức cổ long, có thể mở ra cơ duyên tầm bảo vùng ngoại vi Long Cốc và tăng nhẹ độ thân thiện của Long tộc; ở Đấu 1/2 quy đổi thành phù dẫn đường hải đảo.","Điểm rơi":"Khác","Khoảng cường độ":[3,4,5],"Giới hạn":"Chỉ làm tín vật nhập cảnh và cơ duyên, không trực tiếp cộng chiến lực"},{"Tên gọi":"Dẫn Từ Khóa Cơ Duyên (Tím)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Khí cơ âm thầm dẫn dắt, ban cho nhân vật chính một từ khóa Khí vận tích cực bậc Tím, giúp những tao ngộ về sau thêm phần trợ lực.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, nếu đầy chỉ thay thế vận tốt chứ không đè vận rủi"},{"Tên gọi":"Huyền Trọng Xích","Phẩm cấp":"Tím","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Trọng xích đá địa linh; tại Đấu La mang nặng giúp rèn giũa thể phách và mài giũa khống chế Hồn lực, tháo bỏ áp chế thì bùng nổ cận chiến tăng mạnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Nặng hơn ngàn cân, sơ cấp phải lượng sức mà đeo tránh tổn thương gân cốt"},{"Tên gọi":"Đại Diễn Quyết (thiên đầu)","Phẩm cấp":"Tím","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Hai tầng đầu kỳ công luyện thần; tại Đấu La giúp tăng mạnh điểm số Tinh thần lực và phân tâm đa dụng, cực có lợi cho việc điều khiển nhiều Hồn đạo khí.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Tu tập khá hao tâm thần, mức tăng Tinh thần lực vẫn chịu giới hạn trần của phần hiện tại"},{"Tên gọi":"Nguyên Thiên Thư (tàn thiên)","Phẩm cấp":"Tím","Xuất xứ":"Già Thiên","Giải thích":"Tàn quyển bí lục tầm nguyên khán mạch; tại Đấu La hóa thành tuyệt học tìm mỏ thám bảo và nhận biết địa thế, giúp tìm kiếm tiên thảo, khoáng mạch và di tàng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Thiên về thăm dò tìm kiếm kỳ trân, không trực tiếp cung cấp uy năng chiến đấu chính diện"},{"Tên gọi":"Đả Thần Thạch (mảnh vỡ)","Phẩm cấp":"Tím","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Mảnh vỡ kỳ thạch; tại Đấu La ném ra mang kỳ hiệu phá giáp chấn hồn lại thông hiểu trận văn suy diễn, có thể kiêm dùng làm ám khí và đá phụ trợ khắc trận.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Mảnh vỡ không phải Thập Hung sống, uy lực công phạt bị giới hạn trần theo cấp bậc tương đương của người giữ"},{"Tên gọi":"Độn Thiên Thoa","Phẩm cấp":"Tím","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Phi thoa tổ hợp bằng niệm lực; tại Đấu La dùng làm Hồn đạo khí tinh thần cao giai, dựa vào Tinh thần lực điều khiển kiêm luôn phi hành, đâm xuyên và hộ thuẫn.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Cần Tinh thần lực cảnh giới Linh Thông trở lên để điều khiển, uy lực bị giới hạn trần theo bậc hiện tại"},{"Tên gọi":"Thiên Lân Cổ Kích","Phẩm cấp":"Tím","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Cổ kích nặng nề từ cổ mộ mang theo kích thế thiên lân; tại Đấu La là trọng binh khí cường công cao giai, vung đánh mang sát khí vảy rồng và mũi nhọn phá giáp.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Uy lực bị giới hạn trần theo Hồn lực và thể phách người cầm, không vượt đại tầng bậc"},{"Tên gọi":"Pháp Quán Tưởng Ma Bàn Tinh Thần","Phẩm cấp":"Tím","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Pháp môn ngưng cối xay trong thức hải rèn giũa niệm lực; tại Đấu La làm tinh thuần điểm số biển tinh thần và tăng rõ rệt khả năng kháng mê hoặc tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Mỗi ngày tĩnh tu giới hạn một nén nhang, kỵ vắt kiệt quá độ làm tổn thương thức hải"},{"Tên gọi":"Thương Tâm Hoa","Phẩm cấp":"Tím","Xuất xứ":"Tru Tiên","Giải thích":"Bí bảo hoa ngọc trắng muốt; tại Đấu La tung cánh hoa đầy trời làm mê loạn tâm thần kiêm ẩn kịch độc, dùng làm Hồn đạo khí hệ khống chế và độc cao giai.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Uy năng bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, không phá được miễn dịch tinh thần cực cao"},{"Tên gọi":"Kiếm Quyết Lưỡng Tụ Thanh Xà","Phẩm cấp":"Tím","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Chiêu kiếm trứ danh của Kiếm Thần; tại Đấu La hóa thành tự sáng tuyệt kỹ kiếm khí sắc bén, hai tay áo ánh xanh cuộn trào, cực giỏi tập kích cự ly trung cận.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4],"Giới hạn":"Khí Võ Hồn hoặc người tu kiếm đạo càng hợp, tiêu hao Hồn lực tính theo Hồn kỹ đồng giai"},{"Tên gọi":"Chú Phù Dương Viêm","Phẩm cấp":"Tím","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Ba tấm chú phù Liệt Dương đúc từ hoàng kim; tại Đấu La thôi động bùng phát quang diễm thần thánh rực lửa, chuyên khắc Tà Võ Hồn hắc ám và vong linh.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Gồm ba tấm vật phẩm tiêu hao, uy lực tối đa ngang sát chiêu cường công cùng bậc"},{"Tên gọi":"Hàn Môn Dưỡng Niệm Quyết","Phẩm cấp":"Tím","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Bí pháp lấy hàn ngưng niệm; tại Đấu La tăng mạnh điểm số Tinh thần lực và cường hóa khống trường băng hàn, người tu hệ Băng làm một công đôi việc.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4],"Giới hạn":"Người tu hệ Hỏa khi tu tập phải tiến hành chậm rãi tránh băng hỏa xung kích"},{"Tên gọi":"Mảnh Địa Thư (gương đơn)","Phẩm cấp":"Tím","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Gương ngọc nhỏ; tại Đấu La dùng làm Hồn đạo khí trữ vật tiện dụng năm mươi mét khối, lại có thể khắc ghi thư tín gửi một chiều truyền tin cho thân hữu.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chỉ gồm trữ vật và nhắn tin cự ly ngắn, không kèm sẵn chức năng nhóm chat xuyên thời không"},{"Tên gọi":"Bạo Vũ Lê Hoa Châm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Đứng thứ hai trong ám khí cơ quan Đường Môn, bên trong lắp hai mươi bảy cây kim Thâm Hải Trầm Ngân, bất ngờ phóng ra uy thế đủ trọng thương Hồn Thánh thậm chí Phong Hào.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Một hộp cơ quan chứa hai mươi bảy kim, bắn hết phải tìm Thần Tượng chế lại kim bạc"},{"Tên gọi":"Kê Quan Phượng Hoàng Quỳ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm thuần dương ở Băng Hỏa Lưỡng Nghi Nhãn, giúp Võ Hồn hệ Hỏa hoặc loài chim loại bỏ tạp chất tà hỏa, tinh thuần bản nguyên và thăng cấp phẩm chất Võ Hồn.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa chứ không thêm Võ Hồn thứ tư, tối đa đạt Thần cấp"},{"Tên gọi":"Thủy Tiên Ngọc Cơ Cốt","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ở Băng Hỏa Lưỡng Nghi Nhãn, nhuận gân bổ xương, khí tức thông suốt, sau khi ăn Hồn lực trực tiếp tăng tiến và cải thiện rõ rệt tốc độ tu luyện cùng thể phách về sau.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, tuyệt đối không phá trần của phần hiện tại"},{"Tên gọi":"U Hương Khỉ La Tiên Phẩm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Dược vương trong hàng tiên phẩm, mang theo bên mình khắc được bách độc thế gian và trung hòa sương độc, hộ tâm thần khỏi độc chướng xâm thực, chí bảo kháng độc trong quần chiến.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chỉ khắc kỳ độc chướng khí, không chống được áp chế Hồn lực và Thần lực thuần túy"},{"Tên gọi":"Lam Ngân Lĩnh Vực (Hạt Giống Thảo Mộc)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hình thái sơ khai của Lĩnh vực thiên phú thân hòa thực vật, nơi thảo mộc sum suê thì cảm nhận và hồi lưu Hồn lực tăng vọt, có thể tiến hóa dần theo thực lực.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[2,3,4],"Giới hạn":"Thuộc Lĩnh vực phổ thông, chịu ảnh hưởng của môi trường và không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Hồn Cốt Chân Trái Truy Phong Cấp Tốc Tiền Hành","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt chân trái hệ Phong vạn năm, ban cho kỹ năng đạp không cực tốc và bùng nổ tàn ảnh, nâng cao mạnh mẽ khả năng truy đuổi chạy trốn của Mẫn Công và né tránh vượt cấp.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4],"Giới hạn":"Nếu vị trí chân trái đã có thì quy đổi thành tăng năm nghìn năm niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Đầu Trí Tuệ Ngưng Tụ Tinh Thần","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt đầu năm vạn năm hiếm có, tăng mạnh điểm số Tinh thần lực và kèm theo kỹ năng Hồn cốt tia sáng tinh thần khống chế mạnh, mở màn quần chiến cực mạnh.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu vị trí đầu đã có thì quy đổi thành tăng mạnh điểm số Tinh thần lực hoặc cất vào Hành trang"},{"Tên gọi":"Hồng Trần Tí Hựu (Hồn đạo khí hộ thân)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Thiết bị kích hoạt hộ thân đỉnh cao của Minh Đức Đường, gặp sát chiêu trí mạng tự động mở ra hộ tráo cao giai đỡ giùm một kiếp, đổi lấy cơ hội thoát hiểm.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[3,4,5],"Giới hạn":"Sau khi kích hoạt phải hồi chiêu bảy ngày, không thể cứng rắn chống đỡ thần uy vượt đại tầng bậc"},{"Tên gọi":"Bản Đồ Cốt Lõi Cơ Giáp Cấp Hắc","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Toàn đồ thiết kế và chế tạo Siêu cấp Cơ giáp, tăng mạnh trình độ thiết kế chế tạo; ở Đấu 1/2 quy đổi thành bản đồ chiến xa Hồn đạo cỡ lớn cao giai.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[3,4,5],"Giới hạn":"Điều khiển Cơ giáp cấp Hắc cần Hồn Đế và Tinh thần lực Linh Hải Cảnh trở lên"},{"Tên gọi":"Hoàng Kim Long Thể (Huyết Mạch Sơ Giai)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Thôi động khí huyết hóa vảy vàng hộ thể tăng lực, cường công chống đòn ngắn hạn sánh ngang cự thú đồng giai, Hồn thú nhận được cũng tráng đại uy áp huyết mạch.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[2,3,4],"Giới hạn":"Tiêu hao khí huyết chứ không hao Hồn lực, uy năng bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Tủy Tôi Luyện Hồn Hoàn Mười Vạn Năm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tủy bản nguyên Hồn thú mười vạn năm tinh thuần, giúp tăng niên hạn cho một Hồn hoàn cao giai thêm một vạn năm nghìn năm, có thể giúp bước vào hoàn đỏ mười vạn năm.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[3,4,5],"Giới hạn":"Không tăng thêm số hoàn, tổng niên hạn không vượt quá sức chịu đựng nhục thân hiện tại của nhân vật chính"},{"Tên gọi":"Hộp Thiên Dưỡng Tinh Thạch","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tinh thạch thiên dưỡng hiếm có ẩn chứa sinh cơ dồi dào, quy đổi theo phần hiện tại thành khoản tiền tệ thời đại khổng lồ (Kim Hồn Tệ ở Đấu 1–2 hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ ở Đấu 3); ở Thần Giới quy đổi thành Thần Tinh độ thuần cao đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt tiền tệ của phần hiện tại; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Dẫn Thí Luyện Hải Thần Chi Quang","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Mượn uy áp bậc thang Hải Thần Chi Quang tôi thể ngộ đạo mười ngày, đắp chắc mạnh mẽ căn cơ Hồn lực và tăng kháng áp tinh thần, khai mở tiềm năng vững vàng.","Điểm rơi":"Khác","Khoảng cường độ":[3,4,5],"Giới hạn":"Chỉ mượn uy áp bậc thang để mài giũa, tuyệt đối không trực tiếp ban Thần khảo hay Thần vị"},{"Tên gọi":"Tinh Thạch Ngộ Đạo Phá Cảnh Thâm Lam","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Một mục không kẹt bình cảnh bất kỳ trên bảng Thâm Lam trực tiếp tiến lên một tầng; nếu không có bảng thì quy đổi thành một môn công pháp cốt lõi hoặc Hồn kỹ tự sáng nhảy vọt lên Tinh thông.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt bình cảnh Hồn hoàn, không thể vượt hoàn ép tăng cấp bậc Hồn lực"},{"Tên gọi":"Phù Áp Chế Vận Rủi","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Khiến một từ khóa vận rủi đang có hiệu lực của nhân vật chính chuyển sang trạng thái bị áp chế để dịu bớt phản phệ; nếu không có vận rủi thì tặng một từ khóa tích cực bậc Đỏ.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không thể xóa thẳng tử kiếp tuyệt mệnh, đồng thời không vượt quá giới hạn tối đa 9 từ khóa và 2 Thải"},{"Tên gọi":"Bồ Đề Hóa Thể Tiên","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Linh dịch lục phẩm hiếm có trên đời; tại Đấu La có thể tẩy trừ kỳ độc bá đạo, gột rửa thân thể và giúp xung kích tiểu cảnh giới cao giai, căn cơ không chút tì vết.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) trước chờ hấp thu Hồn hoàn, tuyệt đối không vượt đại tầng bậc"},{"Tên gọi":"Phong Lôi Sí","Phẩm cấp":"Đỏ","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Bí bảo độn tốc phong lôi; tại Đấu La tương đương Hồn đạo khí phi hành phong lôi cao giai, truy địch cực tốc và độn thoát nơi tuyệt cảnh vô song.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Tốc độ độn hành bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, không phá không vượt đại tầng bậc"},{"Tên gọi":"Bồ Đề Tử","Phẩm cấp":"Đỏ","Xuất xứ":"Già Thiên","Giải thích":"Phật bảo ngộ đạo nơi cổ tự; tại Đấu La mang sát người bế quan có thể tăng mạnh điểm số Tinh thần lực, và đẩy nhanh cực đại tốc độ lĩnh ngộ Lĩnh vực cùng kỹ năng tự sáng.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[3,4,5],"Giới hạn":"Giúp ngộ đạo chứ không cộng thẳng cấp bậc Hồn lực, chịu ràng buộc bởi giới hạn tinh thần của phần hiện tại"},{"Tên gọi":"Huyết Lạc Tinh (một viên)","Phẩm cấp":"Đỏ","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Kỳ tinh của thế giới Huyết Lạc; tại Đấu La nén đau đớn luyện hóa có thể cường hóa mạnh mẽ gien nhục thân và độ thân hòa không gian, nội tình chiến lực tăng vọt.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[3,4,5],"Giới hạn":"Dung hợp cực đau đớn và cả đời tối đa dung hợp ba viên, tuân thủ nghiêm ngặt mức trần của phần hiện tại"},{"Tên gọi":"Đại Hoang Tù Thiên Chỉ (quyển Tứ Chỉ)","Phẩm cấp":"Đỏ","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Võ học tạo hóa của Đại Hoang Cổ Tông; tại Đấu La hóa thành tuyệt kỹ tự sáng bốn tầng tiến dần, uy thế chỉ ấn trấn áp có thể phá phòng ngự đồng giai.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Tầng cao tiêu hao cực lớn Hồn lực, uy năng bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Cảm Ngộ Linh Thức Cực Cảnh","Phẩm cấp":"Đỏ","Xuất xứ":"Tiên Nghịch","Giải thích":"Một tia duệ ý hủy diệt cực cảnh; tại Đấu La khiến công kích tinh thần và độ xuyên thấu công phạt trong ba trận thực chiến tăng vọt, đồng giai cực khó chống đỡ.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Giới hạn ba trận kịch chiến, quá cứng dễ gãy và không thể vượt cấp chém giết Thần chỉ"},{"Tên gọi":"Thiên Gia Thần Kiếm","Phẩm cấp":"Đỏ","Xuất xứ":"Tru Tiên","Giải thích":"Linh kiếm chính đạo cửu thiên; tại Đấu La tương đương khí binh cao giai hệ Quang Lôi thần thánh, kiếm khí hạo nhiên chuyên khắc Tà Võ Hồn và âm sát.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Người tu Tà Võ Hồn khó lòng điều khiển, uy năng bị giới hạn trần theo phân khúc của người cầm"},{"Tên gọi":"Đại Hoàng Đình (quán đỉnh ba tầng)","Phẩm cấp":"Đỏ","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Nội lực đạo môn hạo nhiên của Võ Đương; tại Đấu La hóa thành Hồn lực tinh thuần giúp thăng tiểu cảnh giới và mở rộng kinh mạch, dư âm miên trường hộ thân.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[2,3,4],"Giới hạn":"Nếu kẹt bình cảnh bội số mười thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, tuyệt đối không vượt đại tầng bậc"},{"Tên gọi":"Vương Miện Trăng Đỏ Thẫm","Phẩm cấp":"Đỏ","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Kỳ sức đỏ thẫm; tại Đấu La khi kích hoạt có thể triển khai Lĩnh vực Trăng Tròn Đỏ Thẫm, tăng phúc mạnh mẽ độn tốc, tự hồi phục và ổn định thức hải chống điên loạn.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[3,4,5],"Giới hạn":"Thuộc Lĩnh vực cao giai phổ thông, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Ô Vĩnh Dạ","Phẩm cấp":"Đỏ","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Linh tán ánh đen hộ thể; tại Đấu La bung ra tạo thành kết giới phòng hộ phạm vi lớn và hấp thu xung kích năng lượng, phòng ngự quần chiến cực tốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Cường độ phòng ngự bị giới hạn trần theo Hồn lực người cầm, không đỡ được thần kích vượt đại tầng bậc"},{"Tên gọi":"Thiên Địa Nhất Đao Trảm (thiên Đao Ý)","Phẩm cấp":"Đỏ","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Đao pháp võ phu ẩn chứa đạo vận tiến không lùi; tại Đấu La hóa thành tuyệt kỹ tự sáng bùng nổ cao, tụ thế một đao cực giỏi phá phòng chém trận.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Sau khi vung ra khí huyết và Hồn lực tiêu hao đột ngột, uy lực bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Vọng Xuyên Thu Thủy Lộ","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ở Băng Hỏa Lưỡng Nghi Nhãn, trợ tu đồng thuật và tăng vọt điểm số Tinh thần lực, nhìn thấu ẩn thân cùng sơ hở ảo ảnh, chí bảo hệ tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Phải tĩnh tâm minh tưởng ba ngày để luyện hóa, không vượt giới hạn Tinh thần lực tối đa của phần hiện tại"},{"Tên gọi":"Kỳ Nhung Thông Thiên Cúc","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm trung tính ở Băng Hỏa Lưỡng Nghi Nhãn, ăn vào khí vận tứ chi huyết thông bát mạch, luyện thành thể phách kim cương bất hoại, sức chịu đựng Hồn hoàn tăng mạnh.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không phá bình cảnh Hồn hoàn, mức tăng thể phách bị giới hạn trần hợp lý theo phân khúc hiện tại"},{"Tên gọi":"Khỉ La Uất Kim Hương","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm hoa quý ở Băng Hỏa Lưỡng Nghi Nhãn, dẫn linh khí thiên địa giúp Khí Võ Hồn hoặc Thực Vật Võ Hồn tiến hóa lương tính thăng phẩm, phá vỡ hạn chế tiên thiên.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư, tối đa đạt Thần cấp"},{"Tên gọi":"Bí Tuyền Băng Hỏa Luyện Kim Thân","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Mượn Liệt Hỏa Hạnh Kiều Sơ và Bát Giác Huyền Băng Thảo điều hòa tuyền lực tôi thể, đạt được song kháng băng hỏa cùng nội tình nhục thân cường hoành.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Phải nghiến răng cùng lúc chống chịu dược lực băng hỏa, tuân thủ nghiêm ngặt giới hạn trần phân khúc hiện tại"},{"Tên gọi":"Bát Chu Mâu (Ngoại Phụ Cốt dạng ấu thái)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Ngoại phụ Hồn cốt cực kỳ hiếm có có thể trưởng thành, mang mũi nhọn kịch độc và tiềm chất thôn phệ, tiến hóa dần theo cấp bậc Hồn lực của nhân vật chính.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu vị trí Ngoại phụ đã có thì quy đổi thành tôi luyện Ngoại phụ cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Phật Nộ Đường Liên (một đóa)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Đỉnh cao ám khí cơ quan Đường Môn, một đóa bùng nổ uy năng đủ trọng thương thậm chí tiêu diệt Phong Hào Đấu La, sức răn đe chiến lược cực mạnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Tiêu hao một lần, không thể xuyên thủng đại tầng bậc của Thần chỉ mang Thần vị"},{"Tên gọi":"Đại Tu Di Chùy Bí Truyền","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bí pháp chí cao của Hạo Thiên Tông, nổ tung Hồn hoàn hóa thành bùng nổ thuần lực, đổi lấy uy năng vượt cấp cực lớn trong thời gian ngắn để phá địch nơi tuyệt cảnh.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Nổ hoàn xong lập tức rơi vào trạng thái cạn kiệt Hồn lực và trọng hư, không vượt đại tầng bậc"},{"Tên gọi":"Sát Thần Lĩnh Vực (Tàn Ấn)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Ngưng tụ sát khí chí liệt của Sát Lục Chi Đô, triển khai giúp suy yếu thuộc tính đối thủ và tăng phúc sát thế bản thân, có thể tiến hóa qua những trận huyết chiến thực tế.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[3,4,5],"Giới hạn":"Thuộc Lĩnh vực thiên phú phổ thông, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Hồn Cốt Chân Phải Lam Ngân Hoàng","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt chân phải hệ Sinh Mệnh mười vạn năm, kèm song kỹ năng Lăng Không Phi Hành và Xuân Phong Xuy Hựu Sinh tự hồi phục đứt chi siêu mạnh, tiếp sức đứng đầu đồng giai.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu vị trí chân phải đã có thì quy đổi thành tăng mạnh niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Tay Trái Thái Thản Cự Viên","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt tay trái hệ Sức Mạnh mười vạn năm, kèm song tuyệt kỹ Thái Thản Thương Khung Phá và Trọng Lực Nê Chiểu, khống trường lẫn cường công đều có bùng nổ kinh hoàng.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[4,5],"Giới hạn":"Nếu vị trí tay trái đã có thì quy đổi thành tăng ba vạn năm niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Bàn Tay Phải Ám Kim Khủng Trảo Hùng","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt tay phải cường công hiếm có trên đời, kèm tuyệt kỹ xé rách Ám Kim Khủng Trảo, sắc bén vô song có thể phá giáp cứng và có tiềm năng trưởng thành.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu vị trí tay phải đã có thì quy đổi thành nâng niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Sinh Linh Thủ Vọng Chi Nhận (Dao Khắc)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Thần đao lừng danh trên bảng khắc đao, hóa thành từ Phệ Linh Khắc Đao dung hợp Sinh Linh Chi Kim, tăng mạnh tỷ lệ thành công khắc lõi Hồn đạo và pháp trận Đấu khải lại mang theo sinh cơ.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Không có phản phệ phệ linh, giai vị thành khí vẫn bị giới hạn trần theo phân khúc hiện tại của nhân vật chính"},{"Tên gọi":"Cực Trí Huyền Băng Tủy","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hàn tủy hóa thành từ Băng Cực Thần Tinh Cực Bắc, có thể khiến Võ Hồn hệ Băng sinh ra thuộc tính Cực Trí Chi Băng, có sự áp chế mạnh mẽ đối với băng hỏa thông thường.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư, không phải hệ Băng thì chuyển vào Hành trang"},{"Tên gọi":"Càn Khôn Tạo Hóa Đan","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên đan vô thượng luyện từ dược linh băng hỏa, giúp Phong Hào Đấu La tăng mạnh Hồn lực và đắp chắc nội tình cực hạn, tẩy trừ ám tật cao giai.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[4,5],"Giới hạn":"Ở Đấu 1 đến Đấu 3 phàm gian chạm trần phàm nhân cấp 99, tuyệt đối không trực tiếp thành thần"},{"Tên gọi":"Sổ Tay Thần Tượng Thiên Rèn Và Búa Trầm Ngân","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bí điển rèn đúc và bảo chùy ẩn chứa áo nghĩa dẫn lôi ban mệnh, tăng mạnh trình độ rèn đúc, giúp từ Tông Tượng từng bước xung kích cảnh giới Thần Tượng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[3,4,5],"Giới hạn":"Thành tựu Thần Tượng Thiên Rèn vẫn cần Hồn lực và Tinh thần lực bản thân đạt chuẩn"},{"Tên gọi":"Thẻ Thăng Bậc Vận Tốt","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Giúp một từ khóa Khí vận tích cực bậc Đỏ trở xuống của nhân vật chính trực tiếp thăng cấp một bậc; nếu không có từ khóa nào để nâng thì đổi thành tặng cơ duyên bậc Kim.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, không thay đổi từ khóa vận rủi"},{"Tên gọi":"Tinh Thạch Ngộ Đạo Vạn Pháp Thông Minh","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Chọn tùy ý hai mục kỹ nghệ hoặc Hồn kỹ không kẹt bình cảnh trên bảng Thâm Lam thăng thẳng một tầng; nếu không có bảng thì quy đổi thành nhảy vọt độ thuần thục cho hai môn công pháp.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt bình cảnh Hồn hoàn, không thể vượt hoàn ép cộng cấp bậc Hồn lực"},{"Tên gọi":"Côn Bằng Bảo Thuật (tàn văn)","Phẩm cấp":"Kim","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Tàn thiên bảo thuật cực tốc âm dương của Thập Hung; tại Đấu La hóa thành bí năng bùng nổ song cực cương nhu và độn tốc, thân thú hóa thành kỹ năng bản mệnh.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[3,4,5],"Giới hạn":"Uy năng bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, nghiêm cấm vượt đại tầng bậc"},{"Tên gọi":"Liễu Thần Pháp (chồi non)","Phẩm cấp":"Kim","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Tàn vận Liễu Thần Pháp ẩn chứa sinh cơ khô vinh; tại Đấu La hóa thành hình thái sơ khai của Lĩnh vực trị liệu kiêm trói buộc địch, trưởng thành theo cảnh giới nhân vật chính.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Thuộc Lĩnh vực phổ thông dạng trưởng thành, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Ma Vân Đằng (cây non)","Phẩm cấp":"Kim","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Dây leo non sinh mệnh thực vật vũ trụ; tại Đấu La nhỏ máu nhận chủ làm linh thực cộng sinh hộ thể, được bồi dưỡng bằng linh tài sẽ trưởng thành dần.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Cả đời nhận một chủ duy nhất, chiến lực vĩnh viễn không vượt quá phân khúc hiện tại của nhân vật chính"},{"Tên gọi":"Cổ Thần Quyết (thiên Luyện Thể Nhất Tinh)","Phẩm cấp":"Kim","Xuất xứ":"Tiên Nghịch","Giải thích":"Công pháp luyện thể chính thống của Cổ Thần; tại Đấu La giữa trán ngưng tụ ngôi sao tôi luyện khí huyết nhục thân và khả năng tự hồi phục, tăng mạnh sức chịu đựng vượt hoàn.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Chỉ gồm thiên tinh điểm sơ kỳ, tu tập cần lượng khổng lồ linh tài khí huyết cung dưỡng"},{"Tên gọi":"Xạ Thần Xa (trạng thái Phong Linh)","Phẩm cấp":"Kim","Xuất xứ":"Tiên Nghịch","Giải thích":"Cổ chiến xa phong ấn thú hồn Lôi Thú; tại Đấu La có thể bắn ra lôi kích tương đương đạn pháo Hồn đạo định trang cấp chín, lay động Phong Hào Đấu La.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Mỗi lần bắn phải nạp năng lượng ba mươi ngày, không xuyên thủng đại tầng bậc Thần Vương"},{"Tên gọi":"Huyền Hỏa Giám","Phẩm cấp":"Kim","Xuất xứ":"Tru Tiên","Giải thích":"Cổ kính vạn hỏa chi tổ của Phần Hương Cốc; tại Đấu La tăng phúc mạnh mẽ Hồn kỹ hệ Hỏa và chống ngự cực hàn, có thể dẫn Hỏa Long thuần dương phá trận.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Uy lực bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, tuyệt đối không ban Thần vị"},{"Tên gọi":"Kiếm Ý Nhất Kiếm Khai Thiên Môn","Phẩm cấp":"Kim","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Phong tồn một tia kiếm ý tuyệt đỉnh của Lục Địa Thần Tiên; tại Đấu La lúc nguy cấp có thể mượn thế chém ra một kiếm kinh thiên, phá trận xoay chuyển chiến cục.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[4,5],"Giới hạn":"Sát chiêu dùng một lần, uy lực tối đa ngang đại tầng bậc hiện tại, không chém Thần Vương"},{"Tên gọi":"Thái Bình Đao (trạng thái phong ấn)","Phẩm cấp":"Kim","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Thần binh phá pháp do Giám Chính tặng; tại Đấu La mũi nhọn có thể chém nát Lĩnh vực đồng giai và trói buộc Hồn kỹ, giải phong dần theo cảnh giới.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Trạng thái phong ấn chỉ phá quy tắc đồng bậc, tuyệt đối không vượt đại tầng bậc chém thần"},{"Tên gọi":"Tương Tư Đoạn Trường Hồng","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Vua của các loài tiên phẩm, phải thành tâm nhỏ máu nhận chủ, mang theo bên mình hộ tâm mạch tránh kỳ ách, che giấu khí tức Hồn thú và giúp thoát thai hoán cốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tâm niệm không thành thì hoa rụng từ chối nhận chủ; giới hạn trần theo bậc, không trực tiếp phá bình cảnh"},{"Tên gọi":"Sinh Linh Chi Kim (khối bản nguyên)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Bản nguyên kim loại sinh mệnh hiếm có trên đời, tráng đại biển tinh thần và tư dưỡng sinh cơ miên trường, luyện hóa hấp thu dần theo cảnh giới nhân vật chính.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Giải phóng công dụng dần theo phân khúc hiện tại, tuyệt đối không vượt quá đại tầng bậc của phần hiện tại"},{"Tên gọi":"Hạt Giống Tự Nhiên (Chồi Vĩnh Hằng Chi Thụ)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Hạt giống non sinh mệnh của Vĩnh Hằng Chi Thụ, nhuận dưỡng khí huyết Hồn hạch và thân hòa năng lượng sinh mệnh thiên địa, Hồn sư nhân loại lẫn Hồn thú đều dùng tốt.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Bản nguyên dạng trưởng thành, bị giới hạn trần theo phần hiện tại và tuyệt đối không ban Thần vị"},{"Tên gọi":"Hãn Hải Càn Khôn Tráo (đã nhận chủ)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Mang theo hiệu quả ẩn thân, phòng hộ và Càn Khôn Định Thần, bên trong ẩn chứa ánh sáng thân hòa Hải Thần, hộ thân khống địch nơi nguy cấp đều thuộc hàng tuyệt phẩm.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Giới hạn trần theo phân khúc hiện tại, chỉ dùng dẫn đường thân hòa tuyệt đối không trực tiếp ban Thần vị"},{"Tên gọi":"Hoàng Kim Long Thương (Cửu Trọng Phong Ấn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Thần thương bản nguyên Kim Long Vương, đâm trúng địch có thể thôn phệ năng lượng phản bổ khí huyết người cầm, giải phong từng tầng theo cấp bậc tương đương của nhân vật chính.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Trạng thái phong ấn bị giới hạn trần theo bậc hiện tại, tuyệt đối không vượt đại tầng bậc thôn phệ Thần chỉ"},{"Tên gọi":"Hồn Cốt Thân Mình Băng Bích Đế Hoàng Hạt","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt thân mình Cực Trí Chi Băng do Hung thú Cực Bắc để lại, kèm song tuyệt kỹ và tăng mạnh kháng áp hệ Băng, đỉnh cao của trân bảo thân mình.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu vị trí thân mình đã có thì quy đổi thành nâng niên hạn cho cốt thân mình cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Hoàn Thần Ban (Chí Tôn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Ngưng kết ra Hồn hoàn chạm nóc phù hợp nhất dựa theo cực hạn thể phách người hấp thu, bỏ qua giới hạn niên hạn săn giết và chắc chắn phối kèm Hồn kỹ cực phẩm.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[3,4,5],"Giới hạn":"Phải chạm bình cảnh Hồn hoàn bội số mười mới được hấp thu, không vượt giới hạn tối đa 9 hoàn phổ thông, chưa thành thần tuyệt đối không ban Hồn hoàn Thần cấp"},{"Tên gọi":"Tàn Lân Hạt Nhân Long Thần","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Ẩn chứa uy áp bản nguyên Long Thần, giúp Võ Hồn loài rồng hoặc đỉnh cấp tiến hóa lương tính thăng phẩm; cơ duyên Thần Vương bậc 5 có thể dẫn dắt tiến hóa Siêu Thần.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư; từ bậc 4 trở xuống tối đa đạt Thần cấp"},{"Tên gọi":"Hạt Nhân Cực Băng Thiên Vực (tàn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Lĩnh vực hàn băng ngưng tụ từ mảnh vỡ Băng Thần Chi Tâm, triển khai đóng băng áp chế cường địch đồng giai và tăng phúc cực đại uy năng thuộc tính Băng.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[4,5],"Giới hạn":"Giới hạn trần theo phân khúc hiện tại, bậc 4 thuộc Lĩnh vực tuyệt đỉnh phàm gian không ban Thần vị"},{"Tên gọi":"Sổ Tay Song Hồn Hạch Âm Dương Hỗ Bổ","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Bí điển ngưng kết Song Hồn Hạch chí cao, tu thành khiến Hồn lực sinh sôi bất tận, nội tình chiến lực tăng vọt, sánh ngang căn cơ cực hạn tuyệt đỉnh.","Điểm rơi":"Công pháp","Khoảng cường độ":[4,5],"Giới hạn":"Phải từ Phong Hào Đấu La trở lên mới bắt đầu tu được, tuyệt đối không tự dưng phá cấp 100 thành thần"},{"Tên gọi":"Tàn Ngân Kiếm Ý Tam Giới Thẩm Phán","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Phong tồn một tia kiếm vận do quyền trượng Ngũ Đại Thần Vương hợp đúc, lúc nguy cấp có thể hóa thành sát chiêu phá trận tuyệt thế, quét sạch cường địch đồng giai.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[4,5],"Giới hạn":"Chỉ được kích hoạt một lần, uy lực tối đa ngang đại tầng bậc hiện tại không ban Thần vị"},{"Tên gọi":"Kim Giản Nghịch Mệnh Đổi Vận","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Giúp một từ khóa vận tốt bậc Kim của nhân vật chính thăng lên bậc Thải, hoặc áp chế mạnh một từ khóa vận rủi; nếu đã đủ 2 Thải thì đổi thành tặng cơ duyên bậc Kim.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, tử kiếp tuyệt mệnh vẫn phải tự trả giá để hóa giải"},{"Tên gọi":"Phần Quyết","Phẩm cấp":"Thải","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Kỳ công dạng trưởng thành; tại Đấu La giai đoạn đầu chỉ tăng nhẹ Hồn lực hệ Hỏa, thôn phệ kỳ trân hệ Hỏa có thể tiến hóa từng bậc, tiềm năng vô tận.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Phải tuần tự thôn luyện kỳ trân hệ Hỏa, tuân thủ nghiêm ngặt giới hạn phần hiện tại và bình cảnh Hồn hoàn"},{"Tên gọi":"Chưởng Thiên Bình","Phẩm cấp":"Thải","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Chiếc bình nhỏ thần bí ngưng tụ ánh trăng sinh ra dịch lục; tại Đấu La có thể thúc chín tiên thảo linh dược, giải quyết cực lớn nỗi lo khan hiếm kỳ trân.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuổi dược được thúc đẩy bị giới hạn trần theo phân khúc hiện tại, tuyệt đối không thúc ra thần dược vượt bậc"},{"Tên gọi":"Cửu Bí · Giả Tự Bí (tàn ấn)","Phẩm cấp":"Thải","Xuất xứ":"Già Thiên","Giải thích":"Cổ bí trị thương cực tận; tại Đấu La tiêu hao Hồn lực có thể hồi phục cực nhanh trọng thương gãy xương, lĩnh ngộ dần áo nghĩa theo cảnh giới nhân vật chính.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Hồi phục trọng thương cực kỳ hao Hồn lực, không thể khiến người đã chết sống lại hay vượt đại tầng bậc"},{"Tên gọi":"Nguyên Thủy Chân Giải (thiên Thần Dẫn)","Phẩm cấp":"Thải","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Thiên đầu phù văn vạn pháp; tại Đấu La giúp nhiều mục lĩnh ngộ và kỹ nghệ trên bảng Thâm Lam cùng lúc tăng tiến; nếu không có bảng thì quy đổi thành tăng mạnh khả năng thấu hiểu công pháp.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chỉ gồm thiên đầu Thần Dẫn, không phá bình cảnh Hồn hoàn và không ban Thần vị"},{"Tên gọi":"Thạch Phù Thần Bí (Tổ Thạch)","Phẩm cấp":"Thải","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Bên trong ẩn chứa tĩnh thất diễn võ và năng lực tinh thuần linh dịch; tại Đấu La giúp suy diễn Hồn kỹ, tư dưỡng thức hải và giải phong dần dần.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chỉ làm vật phụ trợ diễn võ và tinh thuần, tuân thủ nghiêm ngặt trần đại tầng bậc của phần hiện tại"},{"Tên gọi":"Thiên Nghịch Châu (Ngũ Hành Sơ Phong)","Phẩm cấp":"Thải","Xuất xứ":"Tiên Nghịch","Giải thích":"Bí bảo tụ linh khí ngũ hành và tĩnh thất bế quan; tại Đấu La ở bậc thấp giúp tinh thuần Hồn lực và điều chỉnh nhẹ nhịp độ tu luyện, giải phong theo cảnh giới.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tốc độ dòng thời gian và uy năng bị giới hạn trần theo phân khúc, tuyệt đối không phá bình cảnh thành thần"},{"Tên gọi":"Mảnh Vỡ Sương Xám Nguyên Bảo","Phẩm cấp":"Thải","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Ấn ký che chở quỷ dị của Linh Giới; tại Đấu La ngăn cách kẻ địch bên ngoài dòm ngó, chống lại xâm thực tinh thần và ổn định biển tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Cường độ che chở giải phong theo cảnh giới Tinh thần lực, không dính dáng đến Thần vị và công phạt"},{"Tên gọi":"Nồi Quy Văn","Phẩm cấp":"Thải","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Chiếc nồi đen luyện linh kỳ dị; tại Đấu La có thể luyện linh nâng chất từng lần cho binh khí, Hồn đạo khí hoặc bộ phận Đấu khải, diệu dụng vô cùng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Số lần luyện linh và giới hạn thành khí bị giới hạn trần nghiêm ngặt theo phân khúc hiện tại của nhân vật chính"}];

/* Đấu La Bàn Tay Vàng · Khung quy tắc dùng chung (trích đồng bộ từ Đấu La ZOD v1.5) */

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const entriesOf = (o) => (isObj(o) ? Object.entries(o) : []);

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
    .replace(/\s*(?:cấp|điểm|%|％)$/iu, '').replace(/(?<=\d)\s*năm$/iu, '').replace(/\s+năm$/iu, (m, off, str) => (/(?:^|\s)(?:linh|lẻ)$/iu.test(str.slice(0, off)) ? m : '')).replace(/^(?:khoảng|gần|hơn|xấp xỉ|ước chừng)\s+/iu, '');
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
    "Giải thích": 'Mỗi ngày giới ngoại trôi qua bổ sung một vé miễn phí (tính đủ cả nhảy thời gian), làm nhiệm vụ nhận thêm. Sáu phẩm cấp ra đồ, 20 lượt bảo hiểm bậc Đỏ, 100 lượt bảo hiểm bậc Kim; bậc Thải không bảo hiểm, sau 120 lượt chưa ra Thải thì mỗi lượt tăng 0.25% tỷ lệ Thải.',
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
const GF_REWARD_SOURCES = Object.freeze(['Điểm danh', 'Quay thưởng', 'Cộng điểm', 'Nhiệm vụ', 'Lì xì', 'Đánh thuê', 'Suy diễn']);
const GF_SOURCE_ALIAS = Object.freeze({
  '签到': 'Điểm danh', '抽奖': 'Quay thưởng', '加点': 'Cộng điểm', '任务': 'Nhiệm vụ',
  '红包': 'Lì xì', '代打': 'Đánh thuê', '推演': 'Suy diễn',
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
    "Tên gọi": K.str('Phần thưởng chưa rõ', 60),
    "Phẩm cấp": K.pickNull(GF_REWARD_TIERS, null, ALIAS['Phẩm cấp khí vận']),
    "Nguồn gốc": K.pick(GF_REWARD_SOURCES, 'Nhiệm vụ', GF_SOURCE_ALIAS),
    "Xuất xứ": K.str('Đấu La', 40),
    "Giải thích": K.str('', 320),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
    "Trạng thái": K.pick(['Chờ nhập sổ', 'Đã nhập sổ'], 'Chờ nhập sổ', { '待入账': 'Chờ nhập sổ', '已入账': 'Đã nhập sổ' }),
    "Từ khóa": K.pre((v) => (gfIsPlainObj(v) ? normalizeLuckRaw(v) : undefined), luckObj.optional()).catch(undefined),
  }).transform((r) => {
    if (!r['Từ khóa']) { const o = { ...r }; delete o['Từ khóa']; return o; }
    return r;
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
    "Tên gọi": K.str('', 60),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
  });
  return {
    "Loại hình": z.literal(gfType).catch(gfType),
    "Khí vận tri tình": K.bool(seesLuck),
    "Nhắc nhở": K.str('', 320),
    "Khẩu vị": toneSchema,
    "Nhiệm vụ": K.list(taskSchema, 8),
    "Chờ nhập sổ": K.list(gfRewardSchema(z, K), 20),
    "Nhật ký nhập sổ": K.headList(logSchema, 12),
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
  const eq = h['Cấp bậc tương đương'];
  if (eq && typeof eq === 'object') {
    if (Number.isFinite(eq['Trạng thái thường'])) return eq['Trạng thái thường'];
    if (Number.isFinite(eq['Hiện tại'])) return eq['Hiện tại'];
  }
  return Number.isFinite(h['Cấp bậc Hồn lực']) ? h['Cấp bậc Hồn lực'] : 1;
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

function gfPushPending(G, reward, part) {
  const item = { ...reward, "Điểm rơi": gfFixDropTarget(reward['Điểm rơi'] || 'Khác', part), "Trạng thái": 'Chờ nhập sổ' };
  const list = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];
  list.push(item);
  G['Chờ nhập sổ'] = list.slice(-20);
  return item;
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
      log.unshift({ "Tên gọi": fixed['Tên gọi'], "Điểm rơi": fixed['Điểm rơi'], "Ngày tháng": fixed['Ngày tháng'] || todayStr });
    } else {
      pending.push(fixed);
    }
  }
  G['Chờ nhập sổ'] = pending.slice(-20);
  G['Nhật ký nhập sổ'] = log.slice(0, 12);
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

function gfRollPoolReward({ pool, luckLib: lib, stat, gfType, tier, source, rand = Math.random, luckChance = 0.1 }) {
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
  const picked = cand.length ? cand[Math.floor(rand() * cand.length)] : null;
  const highTier = GF_TIER_UP.indexOf(tier) >= GF_TIER_UP.indexOf('Tím');
  if (highTier && (!picked || picked['Điểm rơi'] !== 'Khí vận') && rand() < luckChance) {
    const lr = gfPickLuckReward(lib, stat, tier, source, today, rand);
    if (lr) return lr;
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
  return {
    "Tên gọi": picked['Tên gọi'],
    "Phẩm cấp": picked['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": picked['Xuất xứ'] || 'Đấu La',
    "Giải thích": picked['Giải thích'] || '',
    "Điểm rơi": gfFixDropTarget(picked['Điểm rơi'] || 'Hành trang', part),
    "Ngày tháng": today,
    "Trạng thái": 'Chờ nhập sổ',
  };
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
  const eqObj = h['Cấp bậc tương đương'];
  const eq = eqObj && typeof eqObj === 'object' ? (eqObj['Hiện tại'] ?? eqObj['Trạng thái thường'] ?? h['Cấp bậc Hồn lực']) : h['Cấp bậc Hồn lực'];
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
    eq != null ? `Cấp bậc tương đương: ${eq}` : '',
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


/* Bàn tay vàng · Quay Thưởng (cấu trúc, chốt chặn mỗi lượt, quay đơn / quay 10)
 * Xác suất: Trắng 42%, Vàng 31%, Tím 20%, Đỏ 4.75%, Kim 2%, Thải 0.25%
 * Bảo hiểm: 20 lượt bảo đảm Đỏ trở lên, 100 lượt bảo đảm Kim trở lên, chưa ra Thải đủ 120 lượt trở đi mỗi lượt tăng tỷ lệ Thải +0.25%
 */
const GACHA_BASE_ODDS = Object.freeze([
  ['Trắng', 42], ['Vàng', 31], ['Tím', 20], ['Đỏ', 4.75], ['Kim', 2], ['Thải', 0.25],
]);

function gachaOddsTable(noRainbowCount) {
  const bonus = noRainbowCount >= 120 ? (noRainbowCount - 119) * 0.25 : 0;
  const rb = Math.min(100, Number((0.25 + bonus).toFixed(4)));
  let cut = Number((rb - 0.25).toFixed(4));
  // Phần tăng của Thải trừ lần lượt từ Trắng → Vàng → Tím → Đỏ → Kim để tổng luôn bằng 100
  const base = [['Trắng', 42], ['Vàng', 31], ['Tím', 20], ['Đỏ', 4.75], ['Kim', 2]];
  for (let i = 0; i < base.length && cut > 0; i += 1) {
    const take = Math.min(base[i][1], cut);
    base[i][1] = Number((base[i][1] - take).toFixed(4));
    cut = Number((cut - take).toFixed(4));
  }
  return [['Thải', rb], ...base.reverse()];
}

function gachaDraw(stat, n, rand = Math.random) {
  const count = Math.round(Number(n));
  if (count !== 1 && count !== 10) return { ok: false, why: 'Chỉ hỗ trợ quay đơn (1) hoặc quay 10 lần (10)' };
  const G = stat && stat['Bàn tay vàng'];
  const C = G && G['Quay thưởng'];
  if (!C || typeof C !== 'object') return { ok: false, why: 'Không tìm thấy dữ liệu Quay Thưởng' };
  if (C['Vé'] < count) return { ok: false, why: `Không đủ vé quay (còn ${C['Vé']} vé)` };
  const part = (stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
  const today = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
  const up = (t) => GF_TIER_UP.indexOf(t);

  C['Vé'] -= count;
  const out = [];
  const pool = typeof GF_POOL !== 'undefined' ? GF_POOL : [];
  const luckLib = typeof LUCK_LIB !== 'undefined' ? (typeof getLuckLib === 'function' ? getLuckLib(LUCK_LIB) : LUCK_LIB) : null;
  for (let i = 0; i < count; i += 1) {
    let tier = gfRollTable(gachaOddsTable(C['Chưa ra Thải']), rand);
    if (C['Còn đến bảo hiểm Kim'] <= 1 && up(tier) < up('Kim')) tier = 'Kim';
    else if (C['Còn đến bảo hiểm Đỏ'] <= 1 && up(tier) < up('Đỏ')) tier = 'Đỏ';

    C['Còn đến bảo hiểm Đỏ'] = up(tier) >= up('Đỏ') ? 20 : Math.max(1, C['Còn đến bảo hiểm Đỏ'] - 1);
    C['Còn đến bảo hiểm Kim'] = up(tier) >= up('Kim') ? 100 : Math.max(1, C['Còn đến bảo hiểm Kim'] - 1);
    C['Chưa ra Thải'] = tier === 'Thải' ? 0 : C['Chưa ra Thải'] + 1;
    C['Tích lũy'] += 1;

    const reward = gfRollPoolReward({ pool, luckLib, stat, gfType: 'Quay Thưởng', tier, source: 'Quay thưởng', rand });
    gfPushPending(G, reward, part);
    C['Gần đây'] = [{ "Tên gọi": reward['Tên gọi'], "Phẩm cấp": tier, "Ngày tháng": today }, ...(Array.isArray(C['Gần đây']) ? C['Gần đây'] : [])].slice(0, 10);
    out.push(reward);
  }
  return { ok: true, out };
}

const GF_DEF = (() => {
  const TIER_ALIAS = { '白': 'Trắng', '黄': 'Vàng', '紫': 'Tím', '红': 'Đỏ', '金': 'Kim', '彩': 'Thải' };

  function schema(z, K, tones) {
    const recShape = {
      "Tên gọi": K.str('', 80),
      "Phẩm cấp": K.pick(GF_REWARD_TIERS, 'Trắng', TIER_ALIAS),
      "Ngày tháng": K.str('', 60),
    };
    const gachaShape = K.pre((v) => (gfIsPlainObj(v) ? v : {}), z.object({
      "Vé": K.int(1, 0, 999),
      "Lần miễn phí trước": K.strNull(null, 60),
      "Tích lũy": K.int(0, 0, 999999),
      "Còn đến bảo hiểm Đỏ": K.int(20, 0, 20),
      "Còn đến bảo hiểm Kim": K.int(100, 0, 100),
      "Chưa ra Thải": K.int(0, 0, 999999),
      "Gần đây": K.headList(recShape, 10),
    }));
    return gfBlockSchema(z, 'Quay Thưởng', { "Quay thưởng": gachaShape }, null, tones);
  }

  function onUpdated(after, before) {
    const G = after && after['Bàn tay vàng'];
    if (!G || normGfId(G['Loại hình']) !== 'Quay Thưởng' || !G['Quay thưởng']) return;
    const prevC = before && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === 'Quay Thưởng' && gfIsPlainObj(before['Bàn tay vàng']['Quay thưởng'])
      ? before['Bàn tay vàng']['Quay thưởng'] : null;
    // Chống AI sửa bậy trường do kịch bản quản lý (Vé cho phép AI cộng trừ theo thưởng/phạt nhiệm vụ)
    if (prevC) {
      G['Quay thưởng']['Lần miễn phí trước'] = prevC['Lần miễn phí trước'];
      G['Quay thưởng']['Tích lũy'] = prevC['Tích lũy'];
      G['Quay thưởng']['Còn đến bảo hiểm Đỏ'] = prevC['Còn đến bảo hiểm Đỏ'];
      G['Quay thưởng']['Còn đến bảo hiểm Kim'] = prevC['Còn đến bảo hiểm Kim'];
      G['Quay thưởng']['Chưa ra Thải'] = prevC['Chưa ra Thải'];
      G['Quay thưởng']['Gần đây'] = JSON.parse(JSON.stringify(prevC['Gần đây'] || []));
    }
    const today = (after['Thời không'] && after['Thời không']['Ngày giới ngoại']) || '';
    const todayKey = dateKey(today);
    if (todayKey == null) return;
    const lastKey = dateKey(G['Quay thưởng']['Lần miễn phí trước']);
    if (lastKey == null) {
      G['Quay thưởng']['Lần miễn phí trước'] = today;
    } else {
      const days = dayNo(todayKey) - dayNo(lastKey);
      if (days > 0) {
        G['Quay thưởng']['Vé'] = Math.min(999, G['Quay thưởng']['Vé'] + days);
        G['Quay thưởng']['Lần miễn phí trước'] = today;
      }
    }
  }

  function act(action, payload, stat) {
    if (action === 'Quay thưởng' || action === '抽奖') {
      return gachaDraw(stat, payload && payload.n, payload && typeof payload.rand === 'function' ? payload.rand : Math.random);
    }
    return { ok: false, why: `Quay Thưởng không hỗ trợ thao tác: ${action}` };
  }

  return { schema, onUpdated, act };
})();


const GF_PAGE = "function DLGF_SHARED(GF, INFO, BRIDGE) {\n  const esc = (s) => String(s == null ? '' : s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n  const TIER = ['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng'];\n  const TIER_CN_MAP = { '彩': 'Thải', '金': 'Kim', '红': 'Đỏ', '紫': 'Tím', '黄': 'Vàng', '白': 'Trắng' };\n  const SYS_KEY = {\n    'Mô Phỏng Tương Lai': 'sim', 'Thâm Lam Cộng Điểm': 'pts', 'Chư Thiên Đánh Thuê': 'hero',\n    'Điểm Danh Check-in': 'sign', 'Quay Thưởng': 'gacha', 'Nhóm Chat Xuyên Thời Đại': 'chat',\n  };\n  const GF_CN_ALIAS = {\n    '未来模拟器': 'Mô Phỏng Tương Lai',\n    '深蓝加点': 'Thâm Lam Cộng Điểm',\n    '诸天代打': 'Chư Thiên Đánh Thuê',\n    '签到打卡': 'Điểm Danh Check-in',\n    '抽奖': 'Quay Thưởng',\n    '跨时代聊天群': 'Nhóm Chat Xuyên Thời Đại',\n    '无金手指': 'Không có Bàn tay vàng',\n  };\n  const normGfId = (g) => {\n    if (typeof g !== 'string') return '';\n    const t = g.trim();\n    return GF_CN_ALIAS[t] || t;\n  };\n  function parseViDate(text) {\n    const raw = String(text == null ? '' : text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();\n    const mCn = raw.replace(/\\s+/g, '').replace(/^斗罗历/u, '').match(/^(前)?(\\d{1,9})年(\\d{1,2})月(\\d{1,2})日$/u);\n    if (mCn) return { bc: !!mCn[1], y: +mCn[2], m: +mCn[3], d: +mCn[4] };\n    const s = raw.replace(/\\s+/g, ' ').toLowerCase();\n    if (!/^(?:đấu la lịch\\s*)?(?:trước|ngày|tháng|năm|\\d)/u.test(s)) return null;\n    const bc = /trước/u.test(s);\n    let m;\n    if ((m = s.match(/ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[3], m: +m[2], d: +m[1] };\n    if ((m = s.match(/tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[2], m: +m[1], d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*tháng\\s*(\\d{1,2})\\s*ngày\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[3], d: +m[2] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*ngày/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng/u))) return { bc, y: +m[1], m: +m[2], d: null };\n    if ((m = s.match(/(\\d{1,9})\\s*năm/u))) return { bc, y: +m[1], m: null, d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})/u))) return { bc, y: +m[1], m: null, d: null };\n    return null;\n  }\n  function dateKey(text) {\n    if (typeof text === 'number' && Number.isFinite(text)) return Math.trunc(text);\n    if (typeof text !== 'string') return null;\n    const p = parseViDate(text);\n    if (!p) return null;\n    const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;\n    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;\n    return y * 10000 + mo * 100 + d;\n  }\n  function splitKey(k) {\n    const y = Math.floor(k / 10000), md = k - y * 10000;\n    return [y, Math.floor(md / 100), md % 100];\n  }\n  function dayNo(k) {\n    const [y0, m, d] = splitKey(k);\n    const y = y0 - (m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;\n    const doy = Math.floor((153 * ((m + 9) % 12) + 2) / 5) + d - 1;\n    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;\n  }\n  function normalizeGfToneList(list, info) {\n    if (!Array.isArray(list)) return [];\n    const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';\n    const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || 'Ký chủ';\n    return list\n      .filter((p) => p && typeof p === 'object')\n      .map((p) => {\n        const preset = String(p['Thiết lập'] || p['预设'] || p['Tên gọi'] || p['名称'] || p['名'] || '').trim();\n        if (!preset) return null;\n        const selfName = String(p['Tự xưng'] || p['自称'] || p['Tên gọi'] || p['名字'] || defName).trim();\n        const callName = String(p['Xưng hô'] || p['称呼'] || defCall).trim();\n        const desc = String(p['Mô tả'] || p['描述'] || p['述'] || '').trim();\n        return { ...p, \"Thiết lập\": preset, \"Tự xưng\": selfName, \"Tên gọi\": selfName, \"Xưng hô\": callName, \"Mô tả\": desc };\n      })\n      .filter(Boolean);\n  }\n  const gfOf = (st) => (st && st['Bàn tay vàng'] && typeof st['Bàn tay vàng'] === 'object' ? st['Bàn tay vàng'] : null);\n  const mine = (st) => { const g = gfOf(st); return !!g && normGfId(g['Loại hình']) === GF; };\n\n  function dayNoText(s) {\n    const k = dateKey(s);\n    return k == null ? null : dayNo(k);\n  }\n  const daysTo = (from, to) => { const a = dayNoText(from), b = dayNoText(to); return a == null || b == null ? null : b - a; };\n  const short = (s) => { const k = dateKey(s); if (k == null) return '—'; const [, m, d] = splitKey(k); return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}`; };\n  const year = (s) => { const k = dateKey(s); if (k == null) return '—'; const [y] = splitKey(k); return y < 0 ? 'Tr.' + -y : String(y); };\n  const tierIn = (text) => {\n    const m = /(?:bậc|phẩm)\\s+(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\b|(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\s*(?:giai|bậc)|([彩金红紫黄白])阶/iu.exec(String(text || ''));\n    if (!m) return null;\n    const raw = m[1] || m[2] || m[3];\n    if (TIER_CN_MAP[raw]) return TIER_CN_MAP[raw];\n    return TIER.find((t) => t.toLowerCase() === raw.toLowerCase()) || raw;\n  };\n\n  function motionOf(kit) {\n    const raw = (kit && kit.motion) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset.dlMotion) || 'full';\n    if (raw === 'off') return 'off';\n    try { if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'; } catch (_) { /* ignore */ }\n    return raw === 'reduced' || raw === 'lite' ? 'lite' : 'full';\n  }\n  const still = (kit) => motionOf(kit) !== 'full';\n\n  function frag(html) {\n    const t = document.createElement('template');\n    t.innerHTML = String(html || '').trim();\n    return t.content.firstElementChild;\n  }\n\n  function typeIn(el, text, kit, speed = 26) {\n    if (!el) return;\n    if (el._typing) { clearInterval(el._typing); el._typing = null; }\n    const s = String(text || '');\n    if (still(kit)) { el.innerHTML = `<q>${esc(s)}</q>`; return; }\n    let i = 0;\n    const q = document.createElement('q');\n    const cur = document.createElement('i');\n    cur.className = 'cur';\n    el.replaceChildren(q, cur);\n    el._typing = setInterval(() => {\n      if (!el.isConnected) { clearInterval(el._typing); el._typing = null; return; }\n      i += 1;\n      q.textContent = s.slice(0, i);\n      if (i >= s.length) {\n        clearInterval(el._typing); el._typing = null;\n        setTimeout(() => { if (cur.isConnected) cur.remove(); }, 1600);\n      }\n    }, speed);\n  }\n\n  function roll(el, to, kit, ms = 700) {\n    if (!el) return;\n    let tn = [...el.childNodes].find((n) => n.nodeType === 3);\n    if (!tn) tn = el.insertBefore(document.createTextNode(''), el.firstChild);\n    const from = Number(el.dataset.v != null ? el.dataset.v : parseFloat(tn.textContent)) || 0;\n    el.dataset.v = String(to);\n    if (still(kit) || from === to) { tn.textContent = String(to); return; }\n    const t0 = performance.now();\n    const step = () => {\n      if (!el.isConnected) return;\n      const p = Math.min(1, (performance.now() - t0) / ms);\n      tn.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));\n      if (p < 1) setTimeout(step, 16);\n    };\n    step();\n  }\n\n  function burst(host, x, y, colors, kit, n = 18, spread = 90) {\n    if (still(kit) || !host || !host.isConnected) return;\n    const cols = colors && colors.length ? colors : ['#fff'];\n    for (let i = 0; i < n; i += 1) {\n      const s = document.createElement('i');\n      s.className = 'jp-spark';\n      s.style.left = x + 'px';\n      s.style.top = y + 'px';\n      s.style.setProperty('--c', cols[i % cols.length]);\n      host.appendChild(s);\n      const a = Math.random() * Math.PI * 2;\n      const r = spread * (0.4 + Math.random() * 0.8);\n      if (s.animate) {\n        s.animate([\n          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },\n          { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },\n        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => s.remove();\n      } else {\n        setTimeout(() => s.remove(), 400);\n      }\n    }\n  }\n\n  function toast(root, msg) {\n    if (!root) return;\n    root.querySelectorAll('.jp-toast').forEach((t) => t.remove());\n    const t = document.createElement('div');\n    t.className = 'jp-toast';\n    t.setAttribute('role', 'status');\n    t.textContent = String(msg || '');\n    root.appendChild(t);\n    setTimeout(() => { if (t.isConnected) t.remove(); }, 2700);\n  }\n\n  const disabled = (kit) => (BRIDGE && typeof BRIDGE.disabled === 'function' ? BRIDGE.disabled(kit) : '');\n  const act = (action, payload, opts) => (BRIDGE && typeof BRIDGE.act === 'function'\n    ? BRIDGE.act(action, payload, opts)\n    : Promise.resolve({ ok: false, why: 'Cầu ghi Bàn tay vàng chưa sẵn sàng' }));\n  const syncBar = () => { if (BRIDGE && typeof BRIDGE.syncBar === 'function') BRIDGE.syncBar(); };\n\n  function lockBanner(reason) {\n    return reason ? `<div class=\"jp-lock\" role=\"note\">${esc(reason)}</div>` : '';\n  }\n\n  function caveat(extra) {\n    const text = extra || 'Thao tác trên bảng sẽ ghi vào tầng AI mới nhất; khi tạo lại hoặc lướt sang phương án khác ở tầng đó, các thao tác điểm danh, quay thưởng, cộng điểm đã làm ở tầng này sẽ hoàn tác cùng lúc.';\n    return `<p class=\"jp-caveat\">${esc(text)}</p>`;\n  }\n\n  function head(G, o, kit) {\n    const tone = (G && G['Khẩu vị']) || {};\n    const lock = disabled(kit);\n    const nameStr = tone['Tên gọi'] || o['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';\n    const presetStr = tone['Thiết lập'] ? ' · ' + esc(tone['Thiết lập']) : ' · Tự đặt khẩu vị';\n    return `<header class=\"jp-hd\">\n      <div class=\"jp-mark\" aria-hidden=\"true\">${o.mark || ''}</div>\n      <div class=\"jp-nm\"><b>${esc(nameStr)}</b><span>${esc(G['Loại hình'])}${presetStr}</span><button type=\"button\" class=\"jp-tone-btn\" data-tone-toggle ${lock ? 'disabled' : ''}>Đổi khẩu vị</button></div>\n      <div class=\"jp-hs\">${(o.stats || []).map((s) => `<div><b data-k=\"${esc(s.k)}\">${esc(s.v)}${s.u ? `<small>${esc(s.u)}</small>` : ''}</b><span>${esc(s.label)}</span></div>`).join('')}</div>\n      <p class=\"jp-say\" aria-live=\"polite\"></p>\n    </header><div class=\"jp-tone\" data-part=\"tone\" hidden></div>`;\n  }\n\n  function bindToneEditor(root, G, kit) {\n    const btn = root.querySelector('[data-tone-toggle]');\n    const box = root.querySelector('[data-part=\"tone\"]');\n    if (!btn || !box) return;\n    const customPresets = INFO && (INFO['Khẩu vị thiết lập'] || INFO['口吻预设']);\n    const isChat = G['Loại hình'] === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';\n    const rawPresets = Array.isArray(customPresets)\n      ? customPresets\n      : ((BRIDGE && BRIDGE.tones && (isChat ? (BRIDGE.tones['Bot Quản Nhóm'] || BRIDGE.tones['群主机器人']) : (BRIDGE.tones['Hệ thống'] || BRIDGE.tones['系统']))) || []);\n    const presets = normalizeGfToneList(rawPresets, INFO);\n    let open = false;\n    function renderBox() {\n      if (!open) { box.hidden = true; box.replaceChildren(); return; }\n      const tone = G['Khẩu vị'] || {};\n      box.hidden = false;\n      box.innerHTML = `<div class=\"jp-tone-in\">\n        <div class=\"jp-tone-row\">\n          <label><span>${isChat ? 'Tên bot' : 'Tên hệ thống'}</span><input type=\"text\" data-tk=\"Tên gọi\" maxlength=\"40\" value=\"${esc(tone['Tên gọi'] || '')}\"></label>\n          <label><span>Xưng hô ${isChat ? 'bạn nhóm' : 'với bạn'}</span><input type=\"text\" data-tk=\"Xưng hô\" maxlength=\"40\" value=\"${esc(tone['Xưng hô'] || '')}\"></label>\n        </div>\n        ${presets.length ? `<div class=\"jp-tone-pre\">${presets.map((p, i) => `<button type=\"button\" data-tp=\"${i}\" aria-pressed=\"${String(tone['Thiết lập'] === p['Thiết lập'])}\">${esc(p['Thiết lập'])}</button>`).join('')}</div>` : ''}\n        <label class=\"jp-tone-desc\"><span>Tính cách & giọng điệu</span><textarea data-tk=\"Mô tả\" maxlength=\"300\" rows=\"2\">${esc(tone['Mô tả'] || '')}</textarea></label>\n        <div class=\"jp-tone-acts\">\n          <button type=\"button\" class=\"jp-btn\" data-tone-cancel>Hủy</button>\n          <button type=\"button\" class=\"jp-btn pri\" data-tone-save>Lưu khẩu vị</button>\n        </div>\n      </div>`;\n      let curPreset = tone['Thiết lập'] || null;\n      const nmIn = box.querySelector('[data-tk=\"Tên gọi\"]');\n      const callIn = box.querySelector('[data-tk=\"Xưng hô\"]');\n      const descIn = box.querySelector('[data-tk=\"Mô tả\"]');\n      box.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => {\n        const p = presets[Number(b.dataset.tp)];\n        if (!p) return;\n        curPreset = p['Thiết lập'];\n        nmIn.value = (isChat ? p['Tên gọi'] : (p['Tự xưng'] || p['Tên gọi'])) || nmIn.value;\n        callIn.value = p['Xưng hô'] || callIn.value;\n        descIn.value = p['Mô tả'] || '';\n        box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));\n      }));\n      descIn.addEventListener('input', () => {\n        curPreset = null;\n        box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', 'false'));\n      });\n      box.querySelector('[data-tone-cancel]').addEventListener('click', () => { open = false; renderBox(); });\n      box.querySelector('[data-tone-save]').addEventListener('click', async () => {\n        const r = await act('Đổi khẩu vị', { \"Tên gọi\": nmIn.value, \"Xưng hô\": callIn.value, \"Thiết lập\": curPreset, \"Mô tả\": descIn.value });\n        if (!r.ok) { toast(root, r.why || 'Chưa lưu được'); return; }\n        open = false;\n        toast(root, 'Đã cập nhật khẩu vị, có hiệu lực từ lượt chính văn tiếp theo');\n      });\n    }\n    btn.addEventListener('click', () => {\n      if (btn.disabled) return;\n      open = !open;\n      renderBox();\n    });\n  }\n\n  function tasks(G, S) {\n    const list = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];\n    const on = list.filter((t) => t['Trạng thái'] === 'Đang tiến hành').length;\n    const today = S && S['Thời không'] && S['Thời không']['Ngày giới ngoại'];\n    const sysName = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Hệ thống';\n    return `<section class=\"jp-sec\" data-part=\"tasks\"><h5 class=\"jp-st\">Nhiệm vụ<em>Đang tiến hành ${on}/3</em></h5>\n      ${list.length ? `<div class=\"jp-tks\">${list.map((t) => {\n        const isUnlimited = !t['Thời hạn'] || t['Thời hạn'] === 'Không hạn' || t['Thời hạn'] === '不限';\n        const d = isUnlimited ? null : daysTo(today, t['Thời hạn']);\n        const due = isUnlimited ? 'Không hạn' : d == null ? short(t['Thời hạn']) : d < 0 ? 'Đã quá hạn' : d === 0 ? 'Hết hạn hôm nay' : `Còn ${d} ngày`;\n        const tier = tierIn(t['Phần thưởng']);\n        return `<article class=\"jp-tk\" data-c=\"${esc(t['Hạng mục'])}\" data-s=\"${esc(t['Trạng thái'])}\">\n          <span class=\"jp-tk-k\">${esc(t['Hạng mục'])}</span>\n          <div class=\"jp-tk-b\">\n            <div class=\"jp-tk-t\"><b>${esc(t['Tiêu đề'])}</b>${t['Trạng thái'] === 'Đang tiến hành' ? `<time data-k=\"${d != null && d <= 1 ? 'soon' : ''}\">${esc(due)}</time>` : ''}</div>\n            <p class=\"jp-tk-c\">${esc(t['Nội dung'])}</p>\n            <div class=\"jp-tk-f\"><span class=\"g\"${tier ? ` data-tier=\"${tier}\" style=\"color:var(--c1)\"` : ''}>${esc(t['Phần thưởng'])}</span>${t['Thất bại'] && t['Thất bại'] !== 'Không' && t['Thất bại'] !== '无' ? `<span class=\"l\">${esc(t['Thất bại'])}</span>` : ''}</div>\n          </div>\n          ${t['Trạng thái'] !== 'Đang tiến hành' ? `<span class=\"jp-tk-stamp\">${t['Trạng thái'] === 'Đã hoàn thành' ? 'Xong' : 'Hỏng'}</span>` : ''}\n        </article>`;\n      }).join('')}</div>` : `<p class=\"jp-none\">${esc(sysName)} chưa giao nhiệm vụ.</p>`}\n    </section>`;\n  }\n\n  function rewardCard(r, cls = '') {\n    const cross = r['Xuất xứ'] && r['Xuất xứ'] !== 'Đấu La';\n    return `<article class=\"jp-rw ${cls}\"${r['Phẩm cấp'] ? ` data-tier=\"${esc(r['Phẩm cấp'])}\"` : ''}>\n      <div class=\"jp-rw-h\">${r['Phẩm cấp'] ? `<span class=\"jp-rw-t\">${esc(r['Phẩm cấp'])}</span>` : ''}<b>${esc(r['Tên gọi'])}</b>${cross ? `<span class=\"jp-rw-x\">Xuyên giới · ${esc(r['Xuất xứ'])}</span>` : ''}</div>\n      ${r['Giải thích'] ? `<p>${esc(r['Giải thích'])}</p>` : ''}\n      <div class=\"jp-rw-f\"><span class=\"to\">${esc(r['Điểm rơi'] || 'Khác')}</span><span>${esc(r['Nguồn gốc'] || '')} · ${short(r['Ngày tháng'])}</span>${r['Trạng thái'] === 'Chờ nhập sổ' ? '<span class=\"wait\">Chờ nhập sổ chính văn</span>' : ''}</div>\n    </article>`;\n  }\n\n  function ledger(G, freshCount = 0) {\n    const list = (Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : []).filter((r) => r['Trạng thái'] === 'Chờ nhập sổ').slice().reverse();\n    const log = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'] : [];\n    return `<section class=\"jp-sec\" data-part=\"ledger\"><h5 class=\"jp-st\">Chờ nhập sổ<em>${list.length} mục · Sẽ vào sổ ở lượt chính văn tiếp theo</em></h5>\n      ${list.length ? `<div class=\"jp-lg\">${list.map((r, i) => rewardCard(r, i < freshCount ? 'new' : '')).join('')}</div>` : '<p class=\"jp-none\">Không có phần thưởng đang chờ nhập sổ.</p>'}\n      ${log.length ? `<ol class=\"jp-log\">${log.slice(0, 4).map((x) => `<li><b>${esc(x['Tên gọi'])}</b><span>→ ${esc(x['Điểm rơi'])}</span><time>${short(x['Ngày tháng'])}</time></li>`).join('')}</ol>` : ''}\n    </section>`;\n  }\n\n  function swap(root, part, html) {\n    const old = root.querySelector(`[data-part=\"${part}\"]`);\n    const nu = frag(html);\n    if (old && nu) old.replaceWith(nu);\n    return nu;\n  }\n\n  function dockMark(sys, iconPath, inner, k, title, kit, tab) {\n    const el = frag(`<button type=\"button\" class=\"jp-dk\" data-sys=\"${esc(sys)}\" data-k=\"${esc(k || '')}\" title=\"${esc(title || '')}\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"square\" aria-hidden=\"true\">${iconPath}</svg>${inner}</button>`);\n    if (kit && typeof kit.open === 'function' && tab) el.addEventListener('click', () => kit.open(tab));\n    return el;\n  }\n\n  const BLOCK_META_KEYS = new Set(['Hạng mục', 'Tiêu đề', 'Nhân vật', 'Xuất xứ', 'Giai đoạn', '类别', '标题', '人物', '出处', '阶段']);\n  function parseBlock(inner) {\n    const lines = String(inner == null ? '' : inner).replace(/^\\n+|\\n+$/gu, '').split('\\n');\n    const meta = {};\n    let i = 0;\n    for (; i < lines.length; i += 1) {\n      const m = /^[\\t ]*([^｜|\\r\\n]{1,24}?)[\\t ]*[｜|][\\t ]*(.*)$/u.exec(lines[i]);\n      if (!m || !BLOCK_META_KEYS.has(m[1].trim())) break;\n      meta[m[1].trim()] = m[2].trim();\n    }\n    return { meta, body: lines.slice(i).join('\\n').trim() };\n  }\n\n  const systemBlock = {\n    render(seg, kit) {\n      const { meta, body } = parseBlock(seg.inner);\n      const st = kit && kit.env && kit.env.stat;\n      const G = (st && st['Bàn tay vàng']) || { \"Loại hình\": GF, \"Khẩu vị\": { \"Tên gọi\": INFO['Tên mặc định'] } };\n      const key = (INFO && INFO.key) || SYS_KEY[normGfId(G['Loại hình'])] || 'sim';\n      const tone = G['Khẩu vị'] || {};\n      const cat = meta['Hạng mục'] || meta['类别'] || 'Nhắc nhở';\n      const title = meta['Tiêu đề'] || meta['标题'];\n      const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n      const attrs = {\n        class: 'sx qt-sx' + (t != null ? ' in' : ''),\n        'data-sys': key,\n        'data-cat': cat,\n        style: t != null ? { '--gf-t': `-${t.toFixed(2)}s` } : null,\n      };\n      const lines = body ? body.split('\\n').filter((l) => l.trim()) : [];\n      return kit.h('section', attrs,\n        kit.h('div', { class: 'sx-hd' },\n          kit.h('span', { class: 'sx-ding', text: key === 'chat' ? 'Thông báo nhóm' : 'Đinh' }),\n          kit.h('span', { class: 'sx-nm', text: tone['Tên gọi'] || G['Loại hình'] || 'Hệ thống' }),\n          kit.h('span', { class: 'sx-k', text: cat })),\n        title ? kit.h('h5', { class: 'qt-sx-t', text: title }) : null,\n        lines.map((l) => kit.h('p', { class: 'sx-line' }, kit.sub ? kit.sub(l) : l)));\n    },\n  };\n\n  const extraSysColor = INFO && INFO.key && !SYS_KEY[GF] && Array.isArray(INFO['Màu'])\n    ? `:is(.jp,.jp-dk,.sx)[data-sys=\"${String(INFO.key).replace(/[^a-z0-9-]/g, '')}\"]{--s1:${INFO['Màu'][0] || '#5FE3F0'};--s2:${INFO['Màu'][1] || '#04141c'};--sg:color-mix(in srgb,${INFO['Màu'][0] || '#5FE3F0'} 45%,transparent);--s3:${INFO['Màu'][2] || '#FFD36B'}}`\n    : '';\n\n  const CSS = `\n@property --qa{syntax:'<angle>';inherits:false;initial-value:0deg}\n@keyframes qyHue{to{--qa:360deg}}\n@keyframes qyShine{0%{background-position:130% 0}55%,100%{background-position:-130% 0}}\n@keyframes sxBlink{50%{opacity:0}}\n@keyframes sxIn{from{opacity:0;transform:translateY(8px)}}\n@keyframes sxScan{to{top:110%}}\n@keyframes sxGlitch{0%{opacity:0;clip-path:inset(40% 0 52% 0);transform:translateX(-6px)}20%{opacity:1;clip-path:inset(10% 0 70% 0);transform:translateX(5px)}40%{clip-path:inset(60% 0 10% 0);transform:translateX(-3px)}60%{clip-path:inset(0 0 30% 0)}80%,100%{clip-path:inset(0);transform:none}}\n@keyframes sxFlowY{to{background-position:0 14px}}\n@keyframes sxRoll{from{transform:translateY(70%);opacity:0}}\n@keyframes sxTurn{to{transform:rotate(405deg)}}\n@keyframes sxStamp{0%{transform:rotate(-10deg) scale(2.4);opacity:0}60%{transform:rotate(-10deg) scale(.92);opacity:1}100%{transform:rotate(-10deg) scale(1)}}\n@keyframes sxSweep{40%,100%{transform:translateX(100%)}}\n@keyframes jpRise{from{opacity:0;transform:translateY(10px)}}\n@keyframes jpPulse{50%{opacity:.2}}\n@keyframes jpDrop{0%{opacity:0;transform:translateY(-16px) scale(1.04);filter:brightness(2.2)}60%{opacity:1}100%{filter:none}}\n@keyframes jpToast{0%{opacity:0;transform:translate(-50%,10px)}12%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}\n@keyframes jpSpin{to{transform:rotate(360deg)}}\n\n:is(.jp,.jp-dk,.sx)[data-sys=\"sim\"]{--s1:#5FE3F0;--s2:#04141c;--sg:rgba(95,227,240,.45);--s3:#FF4D6A}\n:is(.jp,.jp-dk,.sx)[data-sys=\"pts\"]{--s1:#4C9BFF;--s2:#030b1c;--sg:rgba(76,155,255,.45);--s3:#9FF3FF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"hero\"]{--s1:#B994FF;--s2:#0b0718;--sg:rgba(185,148,255,.45);--s3:#FFD36B}\n:is(.jp,.jp-dk,.sx)[data-sys=\"sign\"]{--s1:#E6B562;--s2:#140c04;--sg:rgba(230,181,98,.45);--s3:#FFF0C2}\n:is(.jp,.jp-dk,.sx)[data-sys=\"gacha\"]{--s1:#FFB341;--s2:#0d0a12;--sg:rgba(255,179,65,.42);--s3:#D96BFF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"chat\"]{--s1:#7CF5C8;--s2:#061412;--sg:rgba(124,245,200,.4);--s3:#D8C39A}\n${extraSysColor}\n\n#dl-root .jp :is([data-tier=\"Trắng\"],[data-tier=\"白\"]){--c1:#F4F1EA;--c2:#A9A291;--cg:rgba(244,241,234,.28)}\n#dl-root .jp :is([data-tier=\"Vàng\"],[data-tier=\"黄\"]){--c1:#F2D46B;--c2:#C08A17;--cg:rgba(242,212,107,.36)}\n#dl-root .jp :is([data-tier=\"Tím\"],[data-tier=\"紫\"]){--c1:#C3A2F2;--c2:#4E2585;--cg:rgba(176,138,224,.44)}\n#dl-root .jp :is([data-tier=\"Đỏ\"],[data-tier=\"红\"]){--c1:#F0565E;--c2:#7A111B;--cg:rgba(224,71,79,.5)}\n#dl-root .jp :is([data-tier=\"Kim\"],[data-tier=\"金\"]){--c1:#F6D877;--c2:#B8891F;--cg:rgba(240,207,106,.55)}\n#dl-root .jp :is([data-tier=\"Thải\"],[data-tier=\"彩\"]){--c1:#FFE45C;--c2:#6C7BFF;--cg:rgba(255,228,92,.45)}\n#dl-root .jp :is([data-tier=\"Ách\"],[data-tier=\"厄\"]){--c1:#A49FB1;--c2:#0A090D;--cg:rgba(0,0,0,.9)}\n#dl-root .jp :is([data-tier=\"Tuyệt\"],[data-tier=\"绝\"]){--c1:#E0263B;--c2:#060509;--cg:rgba(150,10,26,.6)}\n\n#dl-root .jp{--tx:#E8ECF2;--tx2:#A9B0BF;--tx3:#687084;--ln:color-mix(in srgb,var(--s1) 16%,transparent);--ln2:color-mix(in srgb,var(--s1) 32%,transparent);--ok:#7BE0A6;--bad:#FF7A86;--warn:#FFC15A;--serif:\"Playfair Display\",\"Noto Serif\",Georgia,serif;--sans:\"Be Vietnam Pro\",\"Inter\",system-ui,-apple-system,sans-serif;--mono:\"JetBrains Mono\",\"Cascadia Mono\",Consolas,ui-monospace,monospace;--ease:cubic-bezier(.2,.7,.2,1);--snap:cubic-bezier(.7,0,.2,1);container:jp/inline-size;position:relative;isolation:isolate;min-height:100%;color:var(--tx);background:var(--s2);font:13.5px/1.65 var(--sans);overflow-x:clip;border:1px solid var(--ln)}\n#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after{box-sizing:border-box}\n#dl-root .jp button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}\n#dl-root .jp :focus-visible{outline:1px solid var(--s1);outline-offset:2px}\n#dl-root .jp p{margin:0}#dl-root .jp h4,#dl-root .jp h5{margin:0}\n#dl-root .jp-in>*{animation:jpRise .55s var(--ease) both;animation-delay:calc(var(--i,0) * 60ms)}\n\n#dl-root .jp-lock{padding:8px 16px;font:600 12px/1.5 var(--sans);color:var(--warn);background:rgba(255,193,90,.09);border-bottom:1px solid rgba(255,193,90,.28)}\n#dl-root .jp-caveat{padding:10px 20px 14px;font:11.5px/1.55 var(--sans);color:var(--tx3);border-top:1px solid var(--ln)}\n\n#dl-root .jp-hd{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:18px 20px 16px;border-bottom:1px solid var(--ln);overflow:hidden}\n#dl-root .jp-hd::before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 140% at 0% 0%,color-mix(in srgb,var(--s1) 18%,transparent),transparent 60%)}\n#dl-root .jp-mark{grid-row:span 2;width:54px;height:54px;color:var(--s1);filter:drop-shadow(0 0 10px var(--sg))}\n#dl-root .jp-mark svg{width:100%;height:100%;overflow:visible}\n#dl-root .jp-nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;min-width:0}\n#dl-root .jp-nm b{font:900 22px/1.1 var(--serif);letter-spacing:.08em;color:#fff;text-shadow:0 0 18px var(--sg)}\n#dl-root .jp-nm span{font:600 10.5px/1 var(--mono);letter-spacing:.12em;color:color-mix(in srgb,var(--s1) 75%,#fff)}\n#dl-root .jp .jp-tone-btn{padding:2px 8px;font:600 11px/1.5 var(--sans);color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 8%,transparent)}\n#dl-root .jp .jp-tone-btn:hover:not([disabled]){border-color:var(--s1)}\n#dl-root .jp .jp-tone-btn[disabled]{opacity:.38;cursor:not-allowed}\n#dl-root .jp-say{grid-column:2/4;min-height:1.65em;color:var(--tx2);font-size:13px}\n#dl-root .jp-say q{quotes:\"\\u201c\" \"\\u201d\";color:var(--tx)}\n#dl-root .jp-say .cur{display:inline-block;width:.45em;height:1em;margin-left:2px;vertical-align:-.12em;background:var(--s1);animation:sxBlink 1s steps(1) infinite}\n#dl-root .jp-hs{grid-row:1;grid-column:3;display:flex;gap:18px}\n#dl-root .jp-hs div{text-align:right}\n#dl-root .jp-hs b{display:block;font:700 22px/1 var(--mono);color:var(--s1);text-shadow:0 0 12px var(--sg);font-variant-numeric:tabular-nums}\n#dl-root .jp-hs b small{font-size:12px;color:var(--tx3);margin-left:2px}\n#dl-root .jp-hs span{font:600 10px/1.9 var(--mono);letter-spacing:.12em;color:var(--tx3)}\n\n#dl-root .jp-tone{padding:12px 20px 14px;background:rgba(0,0,0,.32);border-bottom:1px solid var(--ln)}\n#dl-root .jp-tone-in{display:flex;flex-direction:column;gap:10px}\n#dl-root .jp-tone-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#dl-root .jp-tone label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--tx2)}\n#dl-root .jp-tone input,#dl-root .jp-tone textarea{width:100%;padding:7px 10px;font:13px/1.5 var(--sans);color:var(--tx);background:#05060a;border:1px solid var(--ln2);outline:none;border-radius:0}\n#dl-root .jp-tone input:focus,#dl-root .jp-tone textarea:focus{border-color:var(--s1)}\n#dl-root .jp-tone-pre{display:flex;flex-wrap:wrap;gap:6px}\n#dl-root .jp .jp-tone-pre button{padding:4px 10px;font:600 12px/1.4 var(--serif);color:var(--tx2);border:1px solid var(--ln2);background:rgba(255,255,255,.02)}\n#dl-root .jp .jp-tone-pre button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1);border-color:var(--s1)}\n#dl-root .jp-tone-acts{display:flex;justify-content:flex-end;gap:8px}\n#dl-root .jp .jp-tone-acts .jp-btn{min-height:34px;padding:0 14px;font-size:12px}\n\n#dl-root .jp-sec{position:relative;padding:16px 20px}\n#dl-root .jp-sec+.jp-sec{border-top:1px solid var(--ln)}\n#dl-root .jp-st{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:700 11px/1 var(--mono);letter-spacing:.18em;color:color-mix(in srgb,var(--s1) 80%,#fff)}\n#dl-root .jp-st::before{content:\"\";width:14px;height:2px;background:var(--s1);box-shadow:0 0 6px var(--s1)}\n#dl-root .jp-st::after{content:\"\";flex:1;height:1px;background:linear-gradient(90deg,var(--ln2),transparent)}\n#dl-root .jp-st em{order:2;font-style:normal;font-weight:500;letter-spacing:.08em;color:var(--tx3)}\n#dl-root .jp-none{color:var(--tx3);font-size:12.5px}\n\n#dl-root .jp .jp-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 18px;font:700 13px/1 var(--serif);letter-spacing:.12em;color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 6%,transparent);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);transition:background .25s,border-color .25s,color .25s,transform .15s}\n#dl-root .jp .jp-btn:hover:not([disabled]){border-color:var(--s1);background:color-mix(in srgb,var(--s1) 14%,transparent)}\n#dl-root .jp .jp-btn:active:not([disabled]){transform:translateY(1px)}\n#dl-root .jp .jp-btn.pri{color:var(--s2);background:linear-gradient(100deg,color-mix(in srgb,var(--s1) 80%,#fff),var(--s1));border-color:transparent;box-shadow:0 0 18px var(--sg)}\n#dl-root .jp .jp-btn[disabled]{opacity:.38;cursor:not-allowed;filter:saturate(.3)}\n#dl-root .jp .jp-btn svg{width:15px;height:15px}\n#dl-root .jp .jp-seg{display:inline-flex;border:1px solid var(--ln2)}\n#dl-root .jp .jp-seg button{padding:7px 14px;font:600 12px/1 var(--serif);letter-spacing:.1em;color:var(--tx2);transition:background .25s,color .25s}\n#dl-root .jp .jp-seg button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1)}\n#dl-root .jp-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;font:600 11px/1.5 var(--mono);letter-spacing:.06em;color:var(--tx2);border:1px solid var(--ln2)}\n#dl-root .jp-chip[data-tier]{color:var(--c1);border-color:color-mix(in srgb,var(--c1) 45%,transparent);background:color-mix(in srgb,var(--c1) 8%,transparent)}\n\n#dl-root .jp-tks{display:grid;gap:8px}\n#dl-root .jp-tk{--kc:var(--tx3);position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);background:rgba(255,255,255,.025);border:1px solid var(--ln);overflow:hidden;transition:border-color .3s,background .3s}\n#dl-root .jp-tk:is([data-c=\"Chính tuyến\"],[data-c=\"主线\"]){--kc:var(--s1)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]){--kc:#FF9A3D}\n#dl-root .jp-tk:hover{border-color:var(--ln2);background:rgba(255,255,255,.04)}\n#dl-root .jp-tk-k{display:grid;place-items:center;writing-mode:vertical-rl;font:800 10.5px/1 var(--serif);letter-spacing:.12em;color:var(--s2);background:var(--kc)}\n#dl-root .jp-tk:is([data-c=\"Thường nhật\"],[data-c=\"日常\"]) .jp-tk-k{color:var(--tx2);background:rgba(255,255,255,.06)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]) .jp-tk-k{background:repeating-linear-gradient(-45deg,#FF9A3D 0 6px,#E07A1C 6px 12px)}\n#dl-root .jp-tk-b{padding:9px 12px 10px;min-width:0}\n#dl-root .jp-tk-t{display:flex;align-items:baseline;gap:10px}\n#dl-root .jp-tk-t b{font:700 14px/1.4 var(--serif);letter-spacing:.04em}\n#dl-root .jp-tk-t time{margin-left:auto;flex:none;font:600 11px/1 var(--mono);color:var(--tx3)}\n#dl-root .jp-tk-t time[data-k=\"soon\"]{color:var(--warn)}\n#dl-root .jp-tk-c{margin-top:3px;color:var(--tx2);font-size:12.5px}\n#dl-root .jp-tk-f{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:7px;font-size:11.5px;color:var(--tx3)}\n#dl-root .jp-tk-f .g{color:var(--tx)}#dl-root .jp-tk-f .g::before{content:\"Thưởng \";color:var(--kc);font-family:var(--mono)}\n#dl-root .jp-tk-f .l::before{content:\"Phạt \";color:var(--bad);font-family:var(--mono)}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"],[data-s=\"Đã thất bại\"],[data-s=\"已失败\"]){opacity:.55}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ok) 70%,transparent)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:var(--bad)}\n#dl-root .jp-tk-stamp{position:absolute;right:12px;bottom:6px;padding:1px 6px;font:900 13px/1.3 var(--serif);letter-spacing:.15em;border:2px solid;transform:rotate(-8deg);opacity:.9}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-stamp{color:var(--ok)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-stamp{color:var(--bad)}\n\n#dl-root .jp-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}\n#dl-root .jp-rw{position:relative;padding:10px 12px 10px 15px;border:1px solid color-mix(in srgb,var(--c1,#888) 30%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c1,#888) 13%,transparent),transparent 70%),rgba(0,0,0,.25);overflow:hidden}\n#dl-root .jp-rw::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c1,#888);box-shadow:0 0 10px var(--c1,#888)}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::before{background:linear-gradient(180deg,#FF5A5F,#FFE45C,#5FD88A,#3FC1F0,#D96BFF)}\n#dl-root .jp-rw:is([data-tier=\"Kim\"],[data-tier=\"金\"])::after,#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::after{content:\"\";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,240,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:qyShine 4.4s var(--ease) infinite;pointer-events:none}\n#dl-root .jp-rw-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n#dl-root .jp-rw-h b{font:700 14.5px/1.35 var(--serif);color:#fff}\n#dl-root .jp-rw-t{flex:none;padding:1px 5px;font:800 10.5px/1.4 var(--mono);color:#0b0c10;background:var(--c1,#888)}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"]) .jp-rw-t{background:linear-gradient(90deg,#FF5A5F,#FFE45C,#3FC1F0,#D96BFF)}\n#dl-root .jp-rw-x{margin-left:auto;flex:none;padding:1px 6px;font:700 10.5px/1.4 var(--mono);letter-spacing:.06em;color:var(--s3);border:1px solid color-mix(in srgb,var(--s3) 55%,transparent);text-shadow:0 0 6px var(--s3)}\n#dl-root .jp-rw p{margin-top:4px;color:var(--tx2);font-size:12px}\n#dl-root .jp-rw-f{display:flex;align-items:center;gap:10px;margin-top:7px;font:600 10.5px/1 var(--mono);color:var(--tx3);letter-spacing:.05em;flex-wrap:wrap}\n#dl-root .jp-rw-f .to{color:var(--tx)}#dl-root .jp-rw-f .to::before{content:\"→ \";color:var(--c1,#888)}\n#dl-root .jp-rw-f .wait{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:var(--warn)}\n#dl-root .jp-rw-f .wait::before{content:\"\";width:5px;height:5px;background:var(--warn);animation:jpPulse 1.4s ease-in-out infinite}\n#dl-root .jp-rw.new{animation:jpDrop .7s var(--snap) both}\n#dl-root .jp-log{display:grid;gap:2px;margin-top:10px;padding:0;margin-bottom:0;font-size:12px;color:var(--tx3)}\n#dl-root .jp-log li{display:flex;gap:10px;list-style:none}\n#dl-root .jp-log b{font-weight:500;color:var(--tx2)}#dl-root .jp-log time{margin-left:auto;font-family:var(--mono)}\n\n#dl-root .jp-toast{position:absolute;left:50%;bottom:14px;z-index:30;max-width:calc(100% - 32px);padding:9px 16px;font:600 13px/1.4 var(--serif);letter-spacing:.04em;color:var(--s2);background:var(--s1);box-shadow:0 0 24px var(--sg);transform:translateX(-50%);animation:jpToast 2.6s var(--ease) both;pointer-events:none}\n#dl-root .jp-spark{position:absolute;z-index:25;width:4px;height:4px;background:var(--c,#fff);box-shadow:0 0 6px var(--c,#fff);pointer-events:none}\n\n#dl-root .jp-dk{display:inline-flex;align-items:center;gap:5px;padding:2px 6px;font:700 12px/1 ui-monospace,Consolas,monospace;color:var(--s1);font-variant-numeric:tabular-nums;background:transparent;border:0;cursor:pointer;white-space:nowrap}\n#dl-root .jp-dk svg{width:15px;height:15px;flex:none;filter:drop-shadow(0 0 4px var(--sg))}\n#dl-root .jp-dk small{font-weight:500;color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"dim\"]{color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"hot\"] svg{animation:jpPulse 1.6s ease-in-out infinite}\n#dl-root .jp-dk .dot{width:6px;height:6px;background:var(--s3);box-shadow:0 0 6px var(--s3)}\n\n[data-dlp-theme] .sx{position:relative;max-width:560px;margin:16px auto;padding:14px 18px 16px;font:14.5px/1.75 var(--dlp-sans,system-ui,sans-serif);color:#E8ECF2;background:var(--s2);border:1px solid color-mix(in srgb,var(--s1) 45%,transparent);isolation:isolate;overflow:hidden;--dlp-on:#E8ECF2;--dlp-on2:#A9B0BF}\n[data-dlp-theme] .sx-hd{display:flex;align-items:center;gap:10px;margin-bottom:8px}\n[data-dlp-theme] .sx-ding{font:900 15px/1 var(--dlp-serif,serif);letter-spacing:.18em;color:var(--s1)}\n[data-dlp-theme] .sx-nm{font:700 13px/1 var(--dlp-serif,serif);letter-spacing:.12em;color:#fff}\n[data-dlp-theme] .sx-k{margin-left:auto;padding:4px 8px;font:600 11px/1 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--s2);background:var(--s1)}\n[data-dlp-theme] .qt-sx-t{margin:0 0 4px;font:800 15px/1.4 var(--dlp-serif,serif);letter-spacing:.06em;color:#fff}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Cảnh báo\"],[data-cat=\"警告\"]) .sx-k{background:#FF7A86!important;color:#1a0508!important}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Nhiệm vụ thất bại\"],[data-cat=\"任务失败\"]) .sx-k{background:#6f7689!important;color:#fff!important}\n[data-dlp-theme] .sx-line{margin:4px 0 0;min-height:1.5em}\n[data-dlp-theme] .sx.in{animation:sxIn .7s var(--gf-t,0s) cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"sim\"]{background:linear-gradient(180deg,rgba(8,40,52,.9),rgba(3,16,22,.94)),var(--s2);border-color:rgba(95,227,240,.55);box-shadow:0 0 24px rgba(95,227,240,.16),inset 0 0 30px rgba(95,227,240,.08)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::before{content:\"\";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,rgba(95,227,240,.06) 0 1px,transparent 1px 3px)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::after{content:\"\";position:absolute;left:0;right:0;top:-30%;height:30%;background:linear-gradient(180deg,transparent,rgba(95,227,240,.14),transparent);animation:sxScan 3.2s linear infinite;pointer-events:none}\n[data-dlp-theme] .sx[data-sys=\"sim\"] .sx-nm::before{content:\"◇ \";color:var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"sim\"].in{animation:sxGlitch .6s var(--gf-t,0s) steps(6) both}\n[data-dlp-theme] .sx[data-sys=\"pts\"]{padding-left:26px;background:linear-gradient(100deg,rgba(10,36,84,.95),rgba(3,11,28,.96));border-color:rgba(76,155,255,.5);font-family:ui-monospace,Consolas,monospace;font-size:13.5px}\n[data-dlp-theme] .sx[data-sys=\"pts\"]::before{content:\"\";position:absolute;left:9px;top:12px;bottom:12px;width:4px;background:repeating-linear-gradient(180deg,var(--s1) 0 3px,transparent 3px 7px);opacity:.7;animation:sxFlowY 1.2s linear infinite}\n[data-dlp-theme] .sx[data-sys=\"pts\"] .sx-ding{font-family:ui-monospace,Consolas,monospace;letter-spacing:.08em}\n[data-dlp-theme] .sx[data-sys=\"hero\"]{background:radial-gradient(60% 90% at 85% 0%,rgba(185,148,255,.28),transparent 70%),radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1px 1px at 70% 60%,#fff6,transparent),radial-gradient(1px 1px at 40% 80%,#fff7,transparent),linear-gradient(180deg,#120b26,#07040f);border:1px solid rgba(255,211,107,.45);border-top:2px solid var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-ding{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-k{background:linear-gradient(90deg,var(--s3),var(--s1))}\n[data-dlp-theme] .sx[data-sys=\"hero\"]::after{content:\"\";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border:1px solid rgba(255,211,107,.25);transform:rotate(45deg);box-shadow:0 0 0 10px rgba(185,148,255,.06),0 0 0 22px rgba(185,148,255,.04);animation:sxTurn 18s linear infinite;z-index:-1}\n[data-dlp-theme] .sx[data-sys=\"sign\"]{background:linear-gradient(135deg,rgba(230,181,98,.10),transparent 40%),linear-gradient(180deg,#24160a,#130b04);border:1px solid #8a6328;box-shadow:inset 0 0 0 3px #130b04,inset 0 0 0 4px rgba(230,181,98,.5)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-ding,[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-nm{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-k{color:#2a1808;background:linear-gradient(180deg,#F4D28E,#B9852F)}\n[data-dlp-theme] .sx[data-sys=\"sign\"]::after{content:\"KÝ\";position:absolute;right:14px;bottom:10px;z-index:-1;display:grid;place-items:center;width:46px;height:46px;font:900 20px/1 var(--dlp-serif,serif);color:rgba(230,181,98,.22);border:2px solid rgba(230,181,98,.22);transform:rotate(-10deg)}\n[data-dlp-theme] .sx[data-sys=\"sign\"].in::after{animation:sxStamp .7s .25s cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]{padding-top:18px;background:linear-gradient(180deg,#1a1222,#0b0810);border-color:rgba(255,179,65,.4)}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#F4F1EA 0 16.6%,#F2D46B 0 33.3%,#C3A2F2 0 50%,#F0565E 0 66.6%,#F6D877 0 83.3%,transparent 0),conic-gradient(from var(--qa,0deg),#FF5A5F,#FFE45C,#3FC1F0,#D96BFF,#FF5A5F);animation:qyHue 4s linear infinite}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,transparent 35%,rgba(255,236,190,.12),transparent 65%);transform:translateX(-100%);animation:sxSweep 3.4s cubic-bezier(.2,.7,.2,1) infinite}\n[data-dlp-theme] .sx[data-sys=\"chat\"]{background:linear-gradient(180deg,#0c201d,#061210);border-color:rgba(124,245,200,.4);border-left:3px solid var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"chat\"] .sx-ding{font-size:13px;letter-spacing:.08em}\n\n@container jp (max-width:560px){\n  #dl-root .jp-hd{grid-template-columns:auto minmax(0,1fr);padding:14px 16px 12px}\n  #dl-root .jp-hs{grid-column:1/-1;grid-row:auto;justify-content:flex-start;gap:22px;padding-top:6px}\n  #dl-root .jp-hs div{text-align:left}\n  #dl-root .jp-say{grid-column:1/-1}\n  #dl-root .jp-mark{width:44px;height:44px;grid-row:span 1}\n  #dl-root .jp-nm b{font-size:19px}\n  #dl-root .jp-sec{padding:14px 16px}\n  #dl-root .jp-lg{grid-template-columns:1fr}\n  #dl-root .jp-st{flex-wrap:wrap;row-gap:5px;white-space:nowrap}\n  #dl-root .jp-st em{order:3;flex:1 0 100%;padding-left:24px;font-size:10px;letter-spacing:.06em;white-space:normal}\n  #dl-root .jp-tone-row{grid-template-columns:1fr}\n}\n#dl-root[data-motion=\"off\"] .jp *,#dl-root[data-motion=\"off\"] .jp *::before,#dl-root[data-motion=\"off\"] .jp *::after,#dl-root[data-motion=\"off\"] .jp-dk svg,[data-dlp-motion=\"off\"] .sx,[data-dlp-motion=\"off\"] .sx *,[data-dlp-motion=\"off\"] .sx::before,[data-dlp-motion=\"off\"] .sx::after{animation:none!important;transition:none!important}\n#dl-root[data-motion=\"reduced\"] .jp-rw::after,#dl-root[data-motion=\"reduced\"] .jp-say .cur,#dl-root[data-motion=\"reduced\"] .jp-dk[data-k=\"hot\"] svg,[data-dlp-motion=\"reduced\"] .sx::before,[data-dlp-motion=\"reduced\"] .sx::after{animation:none!important}\n@media (prefers-reduced-motion:reduce){#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after,#dl-root .jp-dk svg,[data-dlp-theme] .sx,[data-dlp-theme] .sx *,[data-dlp-theme] .sx::before,[data-dlp-theme] .sx::after{animation:none!important;transition:none!important}}\n`;\n  return {\n    GF, INFO, BRIDGE, CSS, TIER, esc, gfOf, mine, dayNo: dayNoText, daysTo, short, year, tierIn,\n    motionOf, still, frag, typeIn, roll, burst, toast, disabled, act, syncBar,\n    lockBanner, caveat, head, bindToneEditor, tasks, rewardCard, ledger, swap, dockMark,\n    parseBlock, systemBlock,\n  };\n}\n\n\nfunction DLGF_PAGE_5(GF, INFO, BRIDGE, U) {\n  const ODDS = [['Trắng', 42], ['Vàng', 31], ['Tím', 20], ['Đỏ', 4.75], ['Kim', 2], ['Thải', 0.25]];\n  const TIER_ALIAS = { '白': 'Trắng', '黄': 'Vàng', '紫': 'Tím', '红': 'Đỏ', '金': 'Kim', '彩': 'Thải' };\n  const TC = { 'Trắng': '#F4F1EA', 'Vàng': '#F2D46B', 'Tím': '#C3A2F2', 'Đỏ': '#F0565E', 'Kim': '#F6D877', 'Thải': '#FFE45C' };\n  const RANK = ['Trắng', 'Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải'];\n  const normTier = (t) => TIER_ALIAS[t] || t || 'Trắng';\n\n  const iconPath = '<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 3.5V12l6 6\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/>';\n  const mark = `<svg viewBox=\"-30 -30 60 60\" fill=\"none\" stroke-width=\"3\">\n    <g class=\"ga-mk\">${ODDS.map(([t], i) => `<path d=\"M0 -24 A24 24 0 0 1 ${(24 * Math.sin(Math.PI / 3)).toFixed(1)} ${(-24 * Math.cos(Math.PI / 3)).toFixed(1)}\" stroke=\"${TC[t]}\" transform=\"rotate(${i * 60})\"/>`).join('')}</g>\n    <path d=\"M0-30v10\" stroke=\"currentColor\" stroke-width=\"2\"/><circle r=\"5\" fill=\"currentColor\"/>\n  </svg>`;\n\n  const P = (r, a) => [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];\n  function arc(r, a0, a1) {\n    const [x0, y0] = P(r, a0), [x1, y1] = P(r, a1);\n    return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`;\n  }\n\n  let lastDraw = null;\n\n  function altar(C, lock) {\n    let a = 0;\n    const segs = ODDS.map(([t, p]) => {\n      const da = Math.max(p, 1.6) / 100 * Math.PI * 2;\n      const s = `<path class=\"sg\" data-tier=\"${t}\" d=\"${arc(92, a + 0.01, a + da - 0.01)}\" style=\"stroke:${TC[t]}\"/>`;\n      a += da;\n      return s;\n    }).join('');\n    const toRed = Number(C['Còn đến bảo hiểm Đỏ'] != null ? C['Còn đến bảo hiểm Đỏ'] : 20);\n    const toGold = Number(C['Còn đến bảo hiểm Kim'] != null ? C['Còn đến bảo hiểm Kim'] : 100);\n    const noRb = Number(C['Chưa ra Thải'] || 0);\n    const tk = Number(C['Vé'] || 0);\n    const cum = Number(C['Tích lũy'] || 0);\n    const red = Math.max(0, Math.min(1, (20 - toRed) / 20));\n    const gold = Math.max(0, Math.min(1, (100 - toGold) / 100));\n    const ringR = 66, ringG = 76;\n    const bonus = noRb >= 120 ? (noRb - 119) * 0.25 : 0;\n    const rbPct = Math.min(100, 0.25 + bonus).toFixed(2);\n    return `<section class=\"jp-sec ga-top\" data-part=\"altar\">\n      <div class=\"ga-wheel\">\n        <svg viewBox=\"-110 -110 220 220\" aria-hidden=\"true\">\n          <g class=\"ga-seg\">${segs}</g>\n          <circle r=\"${ringG}\" class=\"tr\"/><path class=\"pg gold\" d=\"${arc(ringG, 0, Math.max(0.001, gold) * Math.PI * 2 - 0.0001)}\"/>\n          <circle r=\"${ringR}\" class=\"tr\"/><path class=\"pg red\" d=\"${arc(ringR, 0, Math.max(0.001, red) * Math.PI * 2 - 0.0001)}\"/>\n          <g class=\"ga-tick\">${Array.from({ length: 60 }, (_, i) => `<path d=\"M0-${i % 5 ? 52 : 50}V-55\" transform=\"rotate(${i * 6})\"/>`).join('')}</g>\n        </svg>\n        <div class=\"ga-core\"><b data-k=\"tk\">${tk}</b><span>vé quay</span></div>\n      </div>\n      <div class=\"ga-side\">\n        <div class=\"ga-pity\" data-c=\"red\"><i></i><b>${toRed}</b><span>lượt nữa chắc chắn ra bậc Đỏ</span><em style=\"--p:${(red * 100).toFixed(0)}%\"></em></div>\n        <div class=\"ga-pity\" data-c=\"gold\"><i></i><b>${toGold}</b><span>lượt nữa chắc chắn ra bậc Kim</span><em style=\"--p:${(gold * 100).toFixed(0)}%\"></em></div>\n        <div class=\"ga-pity\" data-c=\"rb\"><i></i><b>${noRb}</b><span>lượt chưa ra Thải · Tỷ lệ Thải ${rbPct}%${noRb < 120 ? ' (tăng từ lượt 120)' : ''}</span></div>\n        <div class=\"ga-go\">\n          <button type=\"button\" class=\"jp-btn\" data-n=\"1\" ${lock || tk < 1 ? 'disabled' : ''}>Quay đơn<small>1 vé</small></button>\n          <button type=\"button\" class=\"jp-btn pri\" data-n=\"10\" ${lock || tk < 10 ? 'disabled' : ''}>Quay 10 lần<small>10 vé</small></button>\n        </div>\n        <p class=\"ga-free\">Mỗi ngày giới ngoại trôi qua tự bù 1 vé miễn phí (tính đủ cả nhảy thời gian) · Tổng cộng ${cum} lượt</p>\n      </div>\n    </section>`;\n  }\n\n  function cardsHtml(out, flipped) {\n    return out.map((x, i) => {\n      const tier = normTier(x['Phẩm cấp'] || x['品阶']);\n      const name = x['Tên gọi'] || x['名称'] || '';\n      const src = x['Xuất xứ'] || x['出处'] || 'Đấu La';\n      const drop = x['Điểm rơi'] || x['落点'] || '';\n      const cross = src && src !== 'Đấu La' && src !== '斗罗';\n      const isLuck = drop === 'Khí vận' || drop === '气运';\n      return `<div class=\"ga-card${flipped ? ' flip' : ''}\" data-tier=\"${U.esc(tier)}\" style=\"--i:${i};--tc:${TC[tier] || '#F4F1EA'}\"><div class=\"in\">\n        <div class=\"b\" aria-hidden=\"true\"><i></i></div>\n        <div class=\"f\"><span class=\"t\">${U.esc(tier)}</span><b>${U.esc(name)}</b>${cross ? `<em>Xuyên giới · ${U.esc(src)}</em>` : ''}${isLuck ? '<em class=\"qy\">Từ khóa Khí vận</em>' : ''}</div>\n      </div></div>`;\n    }).join('');\n  }\n\n  function stageHtml(C) {\n    const hit = lastDraw && lastDraw.total === C['Tích lũy'] ? lastDraw : null;\n    if (!hit) {\n      return '<section class=\"jp-sec ga-stage\" data-part=\"stage\" hidden><div class=\"ga-pillars\"></div><div class=\"ga-cards\"></div><p class=\"ga-sum\"></p></section>';\n    }\n    return `<section class=\"jp-sec ga-stage done\" data-part=\"stage\" data-best=\"${U.esc(hit.best)}\" data-n=\"${hit.n}\">\n      <div class=\"ga-pillars\"></div>\n      <div class=\"ga-cards\">${cardsHtml(hit.out, true)}</div>\n      <p class=\"ga-sum\">Lần này: ${U.esc(hit.tally)} · Đã đưa vào Chờ nhập sổ</p>\n    </section>`;\n  }\n\n  function odds() {\n    return `<section class=\"jp-sec ga-odds\"><details><summary class=\"jp-st\">Xác suất & bảo hiểm<em>Nhấn để mở</em></summary>\n      <ul class=\"ga-od\">${ODDS.slice().reverse().map(([t, p]) => `<li data-tier=\"${t}\"><i></i><b>Bậc ${t}</b><span>${p}%</span><em style=\"--w:${(Math.max(p, 0.8) / 42 * 100).toFixed(1)}%\"></em></li>`).join('')}</ul>\n      <p class=\"jp-none\">20 lượt chưa ra Đỏ trở lên thì lượt thứ 20 chắc chắn ra Đỏ; 100 lượt chưa ra Kim trở lên thì lượt thứ 100 chắc chắn ra Kim; bậc Thải không bảo hiểm cứng, nhưng sau 120 lượt chưa ra Thải mỗi lượt tăng +0.25% tỷ lệ Thải. Khi quay trúng bậc Tím trở lên có 10% biến thành từ khóa Khí vận đồng phẩm cấp.</p>\n    </details></section>`;\n  }\n\n  function recent(C) {\n    const list = Array.isArray(C['Gần đây']) ? C['Gần đây'] : [];\n    return `<section class=\"jp-sec\" data-part=\"recent\"><h5 class=\"jp-st\">Kết quả gần đây<em>Tối đa 10 mục</em></h5>\n      ${list.length ? `<ol class=\"ga-rc\">${list.map((r) => {\n        const tier = normTier(r['Phẩm cấp'] || r['品阶']);\n        return `<li data-tier=\"${U.esc(tier)}\"><i></i><b>${U.esc(r['Tên gọi'] || r['名称'])}</b><time>${U.short(r['Ngày tháng'] || r['日期'])}</time></li>`;\n      }).join('')}</ol>` : '<p class=\"jp-none\">Chưa quay lần nào.</p>'}</section>`;\n  }\n\n  function say(G) {\n    const C = G['Quay thưởng'] || {};\n    const c = (G['Khẩu vị'] && G['Khẩu vị']['Xưng hô']) || 'Ký chủ';\n    const toRed = Number(C['Còn đến bảo hiểm Đỏ'] != null ? C['Còn đến bảo hiểm Đỏ'] : 20);\n    if (toRed <= 3) return `${c}, còn tối đa ${toRed} lượt nữa chắc chắn ra bậc Đỏ.`;\n    return `${c} hiện có ${C['Vé'] || 0} vé quay thưởng, chọn quay đơn hay quay 10 lần?`;\n  }\n\n  let busy = false;\n  async function draw(el, S, kit, n) {\n    if (busy) return;\n    const lock = U.disabled(kit);\n    if (lock) { U.toast(el, lock); return; }\n    busy = true;\n    const btns = [...el.querySelectorAll('.ga-go [data-n]')];\n    btns.forEach((b) => { b.disabled = true; });\n    try {\n      const r = await U.act('Quay thưởng', { n }, { deferRefresh: true });\n      if (!r || !r.ok) {\n        U.toast(el, (r && r.why) || 'Quay thưởng thất bại');\n        busy = false;\n        const tkNow = S['Bàn tay vàng']['Quay thưởng']['Vé'] || 0;\n        btns.forEach((b) => { b.disabled = tkNow < Number(b.dataset.n); });\n        return;\n      }\n      const nextG = r.stat['Bàn tay vàng'];\n      const out = r.out || [];\n      const best = out.reduce((m, x) => {\n        const xt = normTier(x['Phẩm cấp'] || x['品阶']);\n        return RANK.indexOf(xt) > RANK.indexOf(m) ? xt : m;\n      }, 'Trắng');\n      const tally = RANK.slice().reverse()\n        .map((t) => [t, out.filter((x) => normTier(x['Phẩm cấp'] || x['品阶']) === t).length])\n        .filter(([, k]) => k)\n        .map(([t, k]) => `${t}×${k}`).join('  ');\n      lastDraw = { total: nextG['Quay thưởng']['Tích lũy'], n, best, out, tally };\n\n      if (U.still(kit)) {\n        busy = false;\n        U.syncBar();\n        return;\n      }\n\n      const st = el.querySelector('.ga-stage');\n      st.hidden = false;\n      st.dataset.best = best;\n      st.dataset.n = String(n);\n      st.classList.remove('go', 'done');\n      void st.offsetWidth;\n      const pil = st.querySelector('.ga-pillars');\n      const cards = st.querySelector('.ga-cards');\n      pil.innerHTML = out.map((x, i) => {\n        const xt = normTier(x['Phẩm cấp'] || x['品阶']);\n        return `<i data-tier=\"${U.esc(xt)}\" style=\"--i:${i};--tc:${TC[xt] || '#F4F1EA'}\"></i>`;\n      }).join('');\n      cards.innerHTML = cardsHtml(out, false);\n      st.querySelector('.ga-sum').textContent = '';\n      if (st.scrollIntoView) st.scrollIntoView({ block: 'nearest', behavior: 'smooth' });\n      const step = n > 1 ? 180 : 0;\n      const lead = 760;\n      st.classList.add('go');\n      out.forEach((x, i) => setTimeout(() => {\n        if (!el.isConnected) return;\n        const c = cards.children[i];\n        if (!c) return;\n        c.classList.add('flip');\n        const xt = normTier(x['Phẩm cấp'] || x['品阶']);\n        if (RANK.indexOf(xt) >= 4) {\n          const hRect = el.getBoundingClientRect(), bRect = c.getBoundingClientRect();\n          U.burst(el, bRect.left - hRect.left + bRect.width / 2, bRect.top - hRect.top + bRect.height / 2,\n            xt === 'Thải' ? ['#FF5A5F', '#FFE45C', '#3FC1F0', '#D96BFF', '#5FD88A'] : ['#F6D877', '#FFF1B8', '#fff'], kit, 26, 110);\n          el.classList.remove('ga-flash');\n          void el.offsetWidth;\n          el.classList.add('ga-flash');\n        }\n      }, lead + i * step));\n      setTimeout(() => {\n        busy = false;\n        if (el.isConnected) {\n          st.querySelector('.ga-sum').textContent = `Lần này: ${tally} · Đã đưa vào Chờ nhập sổ`;\n          U.swap(el, 'altar', altar(nextG['Quay thưởng'], U.disabled(kit)));\n          U.swap(el, 'recent', recent(nextG['Quay thưởng']));\n          U.swap(el, 'ledger', U.ledger(nextG, out.length));\n          U.roll(el.querySelector('[data-k=\"tk2\"]'), nextG['Quay thưởng']['Vé'] || 0, kit);\n          const call = (nextG['Khẩu vị'] && nextG['Khẩu vị']['Xưng hô']) || 'Ký chủ';\n          U.typeIn(el.querySelector('.jp-say'), RANK.indexOf(best) >= 4 ? `${call}, nổ bậc ${best} rồi! Đã đưa vào Chờ nhập sổ.` : RANK.indexOf(best) >= 3 ? `Hồng quang lóe sáng, ${call} vận khí rất tốt.` : 'Kết quả đã ghi vào Chờ nhập sổ, lượt sau sẽ rực rỡ hơn.', kit);\n        }\n        U.syncBar();\n      }, lead + Math.max(0, out.length - 1) * step + 620);\n    } catch (e) {\n      busy = false;\n      U.toast(el, 'Quay thưởng gặp lỗi: ' + ((e && e.message) || e));\n    }\n  }\n\n  function page(S, kit) {\n    const G = U.gfOf(S), C = G && G['Quay thưởng'];\n    if (!G || !C) return U.frag('<div class=\"jp\" data-sys=\"gacha\"><p class=\"jp-none\">Tầng hiện tại không có dữ liệu Quay Thưởng.</p></div>');\n    const lock = U.disabled(kit);\n    const m = U.motionOf(kit);\n    const el = U.frag(`<div class=\"jp jp-in\" data-sys=\"gacha\" data-motion=\"${m}\">\n      <div class=\"ga-bg\" aria-hidden=\"true\"></div>\n      ${U.lockBanner(lock)}\n      ${U.head(G, { mark, stats: [{ k: 'tk2', v: C['Vé'] || 0, u: 'vé', label: 'Vé quay' }] }, kit)}\n      ${altar(C, lock)}\n      ${stageHtml(C)}\n      ${odds()}\n      ${recent(C)}\n      ${U.tasks(G, S)}\n      ${U.ledger(G)}\n      ${U.caveat()}\n    </div>`);\n    [...el.children].forEach((c, i) => c.style.setProperty('--i', String(i)));\n    U.bindToneEditor(el, G, kit);\n    el.addEventListener('click', (e) => {\n      const b = e.target.closest('.ga-go [data-n]');\n      if (b && !b.disabled) draw(el, S, kit, Number(b.dataset.n));\n    });\n    setTimeout(() => U.typeIn(el.querySelector('.jp-say'), say(G), kit), 160);\n    return el;\n  }\n\n  function dock(S, kit) {\n    const G = U.gfOf(S);\n    const C = G && G['Quay thưởng'];\n    if (!C) return null;\n    const tk = C['Vé'] || 0;\n    return U.dockMark('gacha', iconPath, `${tk}<small> vé</small>`, tk ? '' : 'dim',\n      `Quay Thưởng · ${tk} vé · Bảo hiểm Đỏ còn ${C['Còn đến bảo hiểm Đỏ']} · Bảo hiểm Kim còn ${C['Còn đến bảo hiểm Kim']}`, kit, INFO['Thẻ tab']);\n  }\n\n  const pageCss = `\n#dl-root .jp[data-sys=\"gacha\"]{background:radial-gradient(60% 45% at 50% 0%,rgba(255,179,65,.13),transparent 65%),radial-gradient(50% 40% at 100% 60%,rgba(217,107,255,.08),transparent 70%),linear-gradient(180deg,#120c1a,#07050b)}\n#dl-root .ga-bg{position:absolute;left:0;right:0;top:0;height:3px;z-index:2;background:linear-gradient(90deg,#F4F1EA 0 16.6%,#F2D46B 0 33.3%,#C3A2F2 0 50%,#F0565E 0 66.6%,#F6D877 0 83.3%,transparent 0),conic-gradient(from var(--qa,0deg),#FF5A5F,#FFE45C,#3FC1F0,#D96BFF,#FF5A5F);animation:qyHue 4s linear infinite}\n#dl-root .ga-mk{transform-origin:0 0;animation:jpSpin 10s linear infinite}\n#dl-root .ga-top{display:grid;grid-template-columns:240px minmax(0,1fr);gap:24px;align-items:center}\n#dl-root .ga-wheel{position:relative;aspect-ratio:1}\n#dl-root .ga-wheel svg{width:100%;height:100%;overflow:visible}\n#dl-root .ga-seg{transform-origin:0 0;animation:jpSpin 40s linear infinite}\n#dl-root .ga-seg .sg{fill:none;stroke-width:9;filter:drop-shadow(0 0 4px currentColor)}\n#dl-root .ga-seg .sg:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){stroke:#fff!important;animation:gaRb 2s linear infinite}\n@keyframes gaRb{0%{stroke:#FF5A5F}33%{stroke:#FFE45C}66%{stroke:#3FC1F0}100%{stroke:#D96BFF}}\n#dl-root .ga-wheel .tr{fill:none;stroke:rgba(255,255,255,.06);stroke-width:6}\n#dl-root .ga-wheel .pg{fill:none;stroke-width:6;stroke-linecap:butt}\n#dl-root .ga-wheel .pg.red{stroke:#F0565E;filter:drop-shadow(0 0 6px #F0565E);animation:gaCharge 1.8s ease-in-out infinite}\n#dl-root .ga-wheel .pg.gold{stroke:#F6D877;filter:drop-shadow(0 0 6px #F6D877);animation:gaCharge 2.4s ease-in-out infinite}\n@keyframes gaCharge{50%{filter:drop-shadow(0 0 12px currentColor) brightness(1.4)}}\n#dl-root .ga-tick{stroke:rgba(255,179,65,.4);stroke-width:1}\n#dl-root .ga-core{position:absolute;inset:0;display:grid;place-content:center;text-align:center}\n#dl-root .ga-core b{font:800 44px/1 var(--mono);color:#fff;text-shadow:0 0 20px rgba(255,179,65,.7)}\n#dl-root .ga-core span{font:600 11px/1.8 var(--mono);letter-spacing:.16em;color:#FFB341}\n#dl-root .ga-pity{position:relative;display:grid;grid-template-columns:12px auto minmax(0,1fr);gap:10px;align-items:baseline;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05)}\n#dl-root .ga-pity i{width:10px;height:10px;align-self:center;border-radius:50%;border:2px solid}\n#dl-root .ga-pity[data-c=\"red\"] i{border-color:#F0565E;box-shadow:0 0 8px #F0565E}\n#dl-root .ga-pity[data-c=\"gold\"] i{border-color:#F6D877;box-shadow:0 0 8px #F6D877}\n#dl-root .ga-pity[data-c=\"rb\"] i{border-color:#fff;animation:gaRbB 2s linear infinite}\n@keyframes gaRbB{0%{border-color:#FF5A5F}33%{border-color:#FFE45C}66%{border-color:#3FC1F0}100%{border-color:#D96BFF}}\n#dl-root .ga-pity b{font:800 22px/1 var(--mono);color:#fff}\n#dl-root .ga-pity span{font-size:12px;color:var(--tx2)}\n#dl-root .ga-pity em{position:absolute;left:0;bottom:-1px;height:1px;width:var(--p);background:currentColor}\n#dl-root .ga-pity[data-c=\"red\"] em{color:#F0565E}#dl-root .ga-pity[data-c=\"gold\"] em{color:#F6D877}\n#dl-root .ga-go{display:flex;gap:10px;margin-top:14px}\n#dl-root .jp .ga-go .jp-btn{min-height:50px;padding:6px 24px;font-size:14px;flex-direction:column;gap:3px}\n#dl-root .jp .ga-go .jp-btn small{font:600 10px/1 var(--mono);letter-spacing:.08em;opacity:.75}\n#dl-root .jp .ga-go .jp-btn.pri{background:linear-gradient(100deg,#FFD27A,#FFB341 50%,#FF8A3D);color:#1a0d02;box-shadow:0 0 22px rgba(255,179,65,.5)}\n#dl-root .ga-free{margin-top:8px;font:500 11px/1.4 var(--mono);color:var(--tx3)}\n#dl-root .ga-stage{position:relative;min-height:190px;overflow:hidden;background:radial-gradient(70% 90% at 50% 100%,rgba(255,179,65,.12),transparent 70%)}\n#dl-root .ga-stage:is([data-best=\"Kim\"],[data-best=\"金\"]){background:radial-gradient(70% 90% at 50% 100%,rgba(246,216,119,.28),transparent 70%)}\n#dl-root .ga-stage:is([data-best=\"Thải\"],[data-best=\"彩\"]){background:radial-gradient(70% 90% at 50% 100%,rgba(108,123,255,.3),transparent 70%)}\n#dl-root .ga-pillars{position:absolute;left:20px;right:20px;bottom:0;top:0;display:flex;justify-content:center;gap:4%;pointer-events:none}\n#dl-root .ga-pillars i{flex:0 1 26px;height:100%;background:linear-gradient(0deg,var(--tc),color-mix(in srgb,var(--tc) 30%,transparent) 50%,transparent);filter:blur(5px);opacity:0;transform-origin:50% 100%;transform:scaleY(0)}\n#dl-root .ga-pillars i:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){background:linear-gradient(0deg,#FF5A5F,#FFE45C 25%,#3FC1F0 50%,#D96BFF 75%,transparent)}\n#dl-root .ga-stage.go .ga-pillars i{animation:gaPillar 1.6s calc(var(--i) * 60ms) cubic-bezier(.2,.7,.2,1) forwards}\n@keyframes gaPillar{0%{opacity:0;transform:scaleY(0)}40%{opacity:1;transform:scaleY(1)}100%{opacity:.18;transform:scaleY(1)}}\n#dl-root .ga-pillars i:is([data-tier=\"Trắng\"],[data-tier=\"Vàng\"],[data-tier=\"白\"],[data-tier=\"黄\"]){flex-basis:14px}\n#dl-root .ga-cards{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;perspective:900px}\n#dl-root .ga-stage[data-n=\"1\"] .ga-cards{grid-template-columns:minmax(0,220px);justify-content:center}\n#dl-root .ga-card{height:122px}\n#dl-root .ga-card .in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.2,.7,.2,1)}\n#dl-root .ga-card.flip .in{transform:rotateY(180deg)}\n#dl-root .ga-card .b,#dl-root .ga-card .f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#dl-root .ga-card .b{display:grid;place-items:center;background:repeating-linear-gradient(45deg,#2a1a08 0 6px,#1a1006 6px 12px);border:1px solid rgba(255,179,65,.45)}\n#dl-root .ga-card .b i{width:28px;height:28px;border:2px solid #FFB341;transform:rotate(45deg);box-shadow:0 0 10px rgba(255,179,65,.6)}\n#dl-root .ga-card .f{transform:rotateY(180deg);display:flex;flex-direction:column;justify-content:flex-end;gap:3px;padding:10px;border:1px solid color-mix(in srgb,var(--tc) 55%,transparent);background:linear-gradient(0deg,color-mix(in srgb,var(--tc) 30%,#0b0810),#0b0810 85%);overflow:hidden}\n#dl-root .ga-card .f::before{content:\"\";position:absolute;left:0;right:0;top:0;height:3px;background:var(--tc);box-shadow:0 0 12px var(--tc)}\n#dl-root .ga-card:is([data-tier=\"Thải\"],[data-tier=\"彩\"]) .f::before{background:linear-gradient(90deg,#FF5A5F,#FFE45C,#5FD88A,#3FC1F0,#D96BFF)}\n#dl-root .ga-card:is([data-tier=\"Kim\"],[data-tier=\"Thải\"],[data-tier=\"金\"],[data-tier=\"彩\"]) .f::after{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,241,184,.35) 50%,transparent 60%);background-size:250% 100%;animation:qyShine 2.4s cubic-bezier(.2,.7,.2,1) infinite}\n#dl-root .ga-card .t{position:absolute;right:8px;top:8px;font:900 12px/1 var(--serif);letter-spacing:.04em;text-transform:uppercase;color:var(--tc);text-shadow:0 0 10px var(--tc)}\n#dl-root .ga-card .f b{position:relative;font:700 12.5px/1.3 var(--serif);color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#dl-root .ga-card .f em{position:relative;font:600 10px/1.3 var(--mono);font-style:normal;color:#D96BFF}\n#dl-root .ga-card .f em.qy{color:#E9D9A6}\n#dl-root .ga-sum{margin-top:12px;text-align:center;font:600 12.5px/1.4 var(--mono);color:#FFB341;letter-spacing:.04em;min-height:1.4em}\n#dl-root .jp.ga-flash::after{content:\"\";position:absolute;inset:0;z-index:40;background:radial-gradient(circle,rgba(255,240,200,.5),transparent 70%);pointer-events:none;animation:gaFlash .6s ease-out forwards}\n@keyframes gaFlash{from{opacity:1}to{opacity:0}}\n#dl-root .ga-odds summary{cursor:pointer;list-style:none}#dl-root .ga-odds summary::-webkit-details-marker{display:none}\n#dl-root .ga-od{display:grid;gap:4px;margin:0 0 10px;padding:0;list-style:none}\n#dl-root .ga-od li{display:grid;grid-template-columns:10px 76px 50px minmax(0,1fr);gap:10px;align-items:center;font-size:12px}\n#dl-root .ga-od li i{width:8px;height:8px;background:var(--c1);transform:rotate(45deg)}\n#dl-root .ga-od li b{color:var(--c1);font-family:var(--serif)}#dl-root .ga-od li span{font-family:var(--mono);color:var(--tx2)}\n#dl-root .ga-od li em{height:4px;width:var(--w);background:var(--c1);box-shadow:0 0 6px var(--c1)}\n#dl-root .ga-rc{display:grid;gap:3px;margin:0;padding:0;list-style:none}\n#dl-root .ga-rc li{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:10px;align-items:center;font-size:12.5px}\n#dl-root .ga-rc i{width:8px;height:8px;background:var(--c1);transform:rotate(45deg);box-shadow:0 0 6px var(--c1)}\n#dl-root .ga-rc b{font-weight:500;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#dl-root .ga-rc time{font:500 11px var(--mono);color:var(--tx3)}\n@container jp (max-width:560px){\n  #dl-root .ga-top{grid-template-columns:150px minmax(0,1fr);gap:14px}\n  #dl-root .ga-core b{font-size:30px}\n  #dl-root .ga-pity span{font-size:11px}\n  #dl-root .ga-go{grid-column:1/-1}#dl-root .jp .ga-go .jp-btn{flex:1}\n  #dl-root .ga-cards{grid-template-columns:repeat(2,minmax(0,1fr))}\n  #dl-root .ga-card{height:92px}\n}\n@container jp (max-width:400px){#dl-root .ga-top{grid-template-columns:1fr}#dl-root .ga-wheel{max-width:200px;margin:0 auto;width:100%}}\n#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-seg,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-bg,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-mk,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-wheel .pg,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-pity[data-c=\"rb\"] i,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .ga-card .f::after{animation:none!important}\n`;\n\n  return {\n    css: U.CSS + pageCss,\n    blocks: { 'system': U.systemBlock, 'hệ_thống': U.systemBlock, '\\u7cfb\\u7edf': U.systemBlock },\n    bar: { tab: INFO['Thẻ tab'], iconPath, when: U.mine, page, dock },\n  };\n}\n\n\nreturn DLGF_PAGE_5(GF, INFO, BRIDGE, DLGF_SHARED(GF, INFO, BRIDGE));";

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
  try { window.registerVariableSchema = undefined; } catch (_) { /* chỉ ảnh hưởng trình quản lý biến */ }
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
  refresh();
}
$(() => {
  try {
    start();
    window.addEventListener('pagehide', destroy, { once: true });
  } catch (e) { console.error(`[${NAME}] Khởi chạy thất bại`, e); }
});
// DL-VN-REMOTE-END
