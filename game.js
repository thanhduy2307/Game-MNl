/* THE SOCIAL EVOLUTION - GAME CORE LOGIC ENGINE */

// --- 1. GAME STATE DATABASE ---
const gameState = {
    points: 0,
    llsx_level: 1,
    qhsx_level: 1,
    conflict_index: 0,
    isStuck: false,
    instability: 0,
    consecutive_wrongs: 0,
    currentEra: 1, // 1: Mechanical Industry, 2: IT Era, 3: AI Startup
    activeTab: 'llsx',
    
    // Upgrades level tracking
    upgrades: {
        tools: 1, // starts at 1
        human: 0, // starts at 0
        resource: 0 // starts at 0
    }
};

// --- 2. CONFIGURATIONS & HISTORICAL DATABASES ---
const ERA_CONFIGS = {
    1: {
        name: "Thiết Kế & Truyền Thông (Dream vs Survival)",
        multiplier: 1,
        maxLLSX: 3,
        baseUpgradeCosts: { tools: 5, human: 12, resource: 50 },
        upgradeCostMultipliers: { tools: 1.5, human: 1.6, resource: 1.8 },
        upgradeNames: {
            tools: "Bảng vẽ đồ họa Wacom",
            human: "Họa sĩ/Designer tập sự",
            resource: "Ý tưởng phác thảo sáng tạo"
        },
        upgradeEmojis: { tools: "🎨", human: "✍️", resource: "💡" },
        upgradeEffects: {
            tools: "Tăng +1 đđ/click, +0.5 đđ/s tự động",
            human: "Tăng +1.5 đđ/s tự động mỗi cấp",
            resource: "Nhân gấp x1.2 tổng hiệu suất LLSX"
        },
        pillars: {
            ownership: "Sở hữu TLSX: Thiết bị vẽ của công ty (Bản quyền độc quyền doanh nghiệp)",
            management: "Quản lý: Sếp duyệt ý tưởng độc đoán, áp đặt, sửa thiết kế 100 lần",
            distribution: "Phân phối: Trợ cấp cộng tác viên/Intern bèo bọt, quỵt tên Portfolio"
        },
        crises: [
            {
                title: "Khủng hoảng thiết kế 100 lần & sếp áp đặt!",
                desc: "Kỹ năng vẽ minh họa và tư duy thẩm mỹ của bạn đã tiến bộ vượt trội (LLSX mới). Bạn đã sáng tạo ra các ấn phẩm truyền thông vô cùng độc đáo có thể mang lại hiệu quả truyền thông cực lớn. Tuy nhiên, sếp của agency vẫn quản lý theo lối mòn: áp đặt thẩm mỹ lỗi thời cá nhân, ép bạn sửa đi sửa lại 100 lần đến mức mất sạch nét độc đáo và tính nghệ thuật của tác phẩm (QHSX quản lý lỗi thời). Bạn rơi vào trạng thái kiệt quệ tinh thần, nghi ngờ năng lực bản thân và muốn bỏ nghề.",
                question: "Mâu thuẫn giữa tính năng động sáng tạo của người nghệ sĩ (LLSX) và sự độc đoán của bộ máy quản lý (QHSX) cần cải tổ như thế nào?",
                options: [
                    {
                        text: "A. Trao quyền chủ động sáng tạo cho designer (Creative Freedom), quản lý theo cơ chế định hướng chuyên môn thay vì áp đặt thẩm mỹ cá nhân của sếp để khơi phóng LLSX.",
                        isCorrect: true
                    },
                    {
                        text: "B. Tiếp tục sửa thiết kế thêm 200 lần nữa và tăng lương thêm 50k để xoa dịu tinh thần lập tức mà giữ nguyên cơ chế quản lý.",
                        isCorrect: false
                    },
                    {
                        text: "C. Sa thải designer cứng đầu và tuyển người không biết vẽ để dễ bề bảo sao làm vậy theo đúng gu thẩm mỹ của sếp.",
                        isCorrect: false
                    },
                    {
                        text: "D. Ban hành lệnh cấm thảo luận, bắt designer tự làm tự chịu trách nhiệm trực tiếp với khách hàng mà không cần sếp duyệt.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng bóc lột Portfolio dưới mác 'Cọ xát'!",
                desc: "Bạn tự tay sản xuất và dựng các thước phim truyền thông triệu view mang về doanh thu hàng chục triệu cho agency. Nhưng công ty cấm bạn ghi tên tác giả trong sản phẩm, cấm đưa vào Portfolio cá nhân dưới danh nghĩa 'Bảo mật thông tin và đang cho em cơ hội cọ xát cống hiến' (QHSX sở hữu chất xám độc quyền lỗi thời). Bạn nhận ra mình hoàn toàn vô danh và không có minh chứng năng lực để tìm kiếm cơ hội thăng tiến tiếp theo.",
                question: "Đâu là cải cách Quan hệ sở hữu trí tuệ đúng đắn để nuôi dưỡng động lực cống hiến và giải phóng sức lao động sáng tạo của LLSX?",
                options: [
                    {
                        text: "A. Công nhận quyền sở hữu tác giả của nhân viên, cho phép đưa sản phẩm vào Portfolio cá nhân và thưởng nóng tỷ lệ nhỏ theo hiệu quả thương mại thực tế.",
                        isCorrect: true
                    },
                    {
                        text: "B. Yêu cầu ký cam kết bảo mật thông tin vĩnh viễn, cấm tiết lộ đã từng sản xuất video đó dưới mọi hình thức, nếu vi phạm bắt phạt tiền.",
                        isCorrect: false
                    },
                    {
                        text: "C. Chuyển toàn bộ bản quyền video sang mô hình nguồn mở phi lợi nhuận để không ai được sở hữu trí tuệ.",
                        isCorrect: false
                    },
                    {
                        text: "D. Khuyên nhân viên hãy coi việc sản phẩm được khách hàng thích là phần thưởng lớn nhất của người làm nghề rồi, không cần đòi hỏi Portfolio.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng 'Không sống nổi với nghề' thiết kế!",
                desc: "Bạn dành 14 tiếng/ngày để phác thảo và chỉnh sửa hình ảnh, cống hiến hết tâm huyết cho các chiến dịch truyền thông của đối tác. Tuy nhiên, cơ chế phân phối của công ty cực kỳ bất công: lương CTV/Intern rẻ mạt chỉ đủ tiền xăng xe, không có bảo hiểm hay chế độ đãi ngộ (QHSX phân phối bất bình đẳng). Bạn chứng kiến các đàn anh tài năng lần lượt bỏ nghề đi chạy xe công nghệ hoặc bán hàng online vì áp lực sinh hoạt phí cơm áo gạo tiền.",
                question: "Xã hội và doanh nghiệp cần làm gì để giải quyết mâu thuẫn biện chứng này, tránh việc người giỏi phải rời bỏ đam mê vì không sống nổi?",
                options: [
                    {
                        text: "A. Cải cách cơ chế phân phối: Trả lương tương xứng với giá trị thặng dư họ tạo ra, có chính sách đãi ngộ cơ bản và bảo hiểm đầy đủ để bảo vệ sức lao động.",
                        isCorrect: true
                    },
                    {
                        text: "B. Tổ chức các buổi họp hô khẩu hiệu 'Hãy kiên trì vì đam mê' và khuyên họ hãy ăn mì tôm vượt khó để chứng minh lòng yêu nghề.",
                        isCorrect: false
                    },
                    {
                        text: "C. Thay đổi công cụ làm việc từ máy tính sang vẽ tay thủ công để rèn luyện sự chịu đựng gian khổ của người thiết kế.",
                        isCorrect: false
                    },
                    {
                        text: "D. Ban hành lệnh phạt tiền rất nặng nếu ai dám tự ý bỏ việc giữa chừng hoặc chuyển sang làm công việc khác.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng Thiếu quy trình & Spam câu hỏi!",
                desc: "Công ty truyền thông không có quy trình Onboarding hay tài liệu dự án cũ chuẩn mực. Bạn phải tự mò mẫm cách làm việc và nhắn tin hỏi các đàn anh đi trước. Các anh bận rộn nên cáu gắt, sếp thì phê bình bạn 'thiếu chủ động, suốt ngày làm phiền người khác' (QHSX quản lý yếu kém). Bạn cảm thấy lạc lõng, áp lực và muốn rời bỏ đam mê.",
                question: "Để giải quyết xung đột giao tiếp này và giúp LLSX trẻ nhanh chóng hòa nhập, tổ chức quản lý cần thực hiện cải tiến nào?",
                options: [
                    {
                        text: "A. Ban hành lệnh cấm thực tập sinh hỏi han nhân viên cũ trong giờ làm việc để tránh làm phiền.",
                        isCorrect: false
                    },
                    {
                        text: "B. Xây dựng Cổng tri thức nội bộ (Wiki/Documentation) bài bản, số hóa quy trình Onboarding và tính giờ công đào tạo cho Mentor dẫn dắt.",
                        isCorrect: true
                    },
                    {
                        text: "C. Tăng mức phạt tiền đối với nhân sự mới nếu họ làm sai yêu cầu để rèn luyện sự tự lập.",
                        isCorrect: false
                    },
                    {
                        text: "D. Cắt giảm thời gian thử việc xuống còn 1 tuần để đào thải nhanh những ai không thể tự biết làm mọi thứ.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng OT cống hiến không lương!",
                desc: "Sếp liên tục giao các task khẩn cấp vào cuối ngày thứ Sáu hoặc bắt họp lên ý tưởng lúc 11h đêm. Sếp bảo người mới phải biết 'hy sinh quyền lợi', 'xem công ty là nhà' và cống hiến không lương để học hỏi tích lũy kinh nghiệm (QHSX phân phối bất công). Lực lượng lao động trẻ kiệt quệ sức khỏe, hiệu suất sáng tạo tụt dốc.",
                question: "Phương án điều chỉnh Quan hệ phân phối nào dưới đây sẽ giải phóng sức lao động và khôi phục năng lực sáng tạo tốt nhất?",
                options: [
                    {
                        text: "A. Tiến hành tính tiền làm thêm giờ (OT payment) sòng phẳng theo luật lao động, hoặc bù ngày nghỉ tương xứng để tái tạo sức lao động.",
                        isCorrect: true
                    },
                    {
                        text: "B. Mua tặng mỗi nhân sự một hộp cà phê gói và bánh ngọt ăn đêm để khích lệ họ tiếp tục OT không lương vui vẻ.",
                        isCorrect: false
                    },
                    {
                        text: "C. Lắp đặt máy quét vân tay ở cửa ra vào để khóa cửa từ bên trong, ép nhân sự phải làm xong mới cho ra về.",
                        isCorrect: false
                    },
                    {
                        text: "D. Tuyên truyền tư tưởng cống hiến miễn phí trên bảng tin nội bộ hằng ngày và trừ điểm chuyên cần của những ai từ chối làm thêm.",
                        isCorrect: false
                    }
                ]
            }
        ]
    },
    2: {
        name: "Giảng Đường & Bẫy Cơm Áo (Giáo Dục & Ngôn Ngữ)",
        multiplier: 10,
        maxLLSX: 6,
        baseUpgradeCosts: { tools: 40, human: 100, resource: 400 },
        upgradeCostMultipliers: { tools: 1.5, human: 1.6, resource: 1.8 },
        upgradeNames: {
            tools: "Giáo cụ & Thiết bị dạy học số",
            human: "Giảng viên/Nhà giáo tâm huyết",
            resource: "Học liệu mở & Giáo trình chuẩn"
        },
        upgradeEmojis: { tools: "🖥️", human: "👨‍🏫", resource: "📊" },
        upgradeEffects: {
            tools: "Tăng +10 đđ/click, +5 đđ/s tự động",
            human: "Tăng +15 đđ/s tự động mỗi cấp",
            resource: "Nhân gấp x1.2 tổng hiệu suất LLSX"
        },
        pillars: {
            ownership: "Sở hữu TLSX: Bản quyền bài giảng thuộc trường học độc quyền",
            management: "Quản lý: Sổ sách hành chính dày đặc, thanh tra tiết học xơ cứng",
            distribution: "Phân phối: Lương cứng giáo viên cực thấp, cào bằng thâm niên"
        },
        crises: [
            {
                title: "Khủng hoảng 'Núi giấy tờ' bóp nghẹt bài giảng!",
                desc: "Bạn là một nhà giáo trẻ đầy năng lượng, thông thạo ngôn ngữ, muốn áp dụng các phương pháp giảng dạy tương tác số hóa hiện đại như Gamification, Kahoot (LLSX mới). Tuy nhiên, cơ chế quản lý của nhà trường vẫn bắt buộc bạn làm hàng núi hồ sơ giáo án giấy thủ công, ký duyệt 10 cấp hành chính phức tạp, thanh tra bắt bẻ khuôn mẫu (QHSX quản lý xơ cứng). Bạn mất sạch thời gian chuẩn bị chuyên môn, kiệt sức và bài học trở nên khô khan.",
                question: "Để giải phóng năng lực giảng dạy và khơi gợi sự say mê sáng tạo của người thầy, cải cách tổ chức quản lý nào là cấp thiết?",
                options: [
                    {
                        text: "A. Tinh giản tối đa hồ sơ sổ sách, số hóa quy trình quản lý hành chính học đường, trao quyền tự chủ sáng tạo phương pháp giảng dạy cho giáo viên.",
                        isCorrect: true
                    },
                    {
                        text: "B. Yêu cầu giáo viên làm thêm sổ sách điện tử song song với sổ sách giấy để đảm bảo an toàn tuyệt đối.",
                        isCorrect: false
                    },
                    {
                        text: "C. Tiếp tục siết chặt kỷ luật thanh tra, lắp camera AI giám sát từng lời nói của giáo viên trên bục giảng.",
                        isCorrect: false
                    },
                    {
                        text: "D. Cấm sử dụng các công cụ tương tác số hóa Kahoot/Slide để quay lại phương pháp đọc - chép truyền thống.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng lương cào bằng & Bỏ nghề dạy học!",
                desc: "Bạn dành cả đêm sửa bài viết ngôn ngữ cho học sinh, kèm cặp từng em yếu và đạt nhiều giải thưởng dạy tốt. Nhưng cơ chế phân phối lương của hệ thống lại cào bằng theo thâm niên lâu năm, lương cứng giáo viên trẻ cực kỳ thấp không đủ sinh hoạt phí (QHSX phân phối lỗi thời). Bạn chứng kiến những đồng nghiệp giỏi nhất phải bỏ bục giảng để đi làm phiên dịch thương mại hoặc kinh doanh chỉ để có tiền trang trải cuộc sống.",
                question: "Mâu thuẫn này phản ánh sự kìm hãm của QHSX phân phối cũ đối với LLSX thế nào? Đâu là giải pháp đúng đắn?",
                options: [
                    {
                        text: "A. Thực hiện lương thưởng theo năng lực giảng dạy thực tế (KPIs chất lượng đầu ra học sinh), tăng lương cơ bản đủ sống để giữ chân nhân tài tâm huyết.",
                        isCorrect: true
                    },
                    {
                        text: "B. Tiếp tục giữ nguyên cơ chế lương thâm niên, tăng gấp đôi số giờ lên lớp của giáo viên trẻ để họ tự tích lũy kinh nghiệm nhanh hơn.",
                        isCorrect: false
                    },
                    {
                        text: "C. Khuyên giáo viên hãy coi việc dạy học là từ thiện phi lợi nhuận và tìm cách làm thêm công việc khác ban đêm để tự nuôi thân.",
                        isCorrect: false
                    },
                    {
                        text: "D. Ban hành luật cấm giáo viên bỏ nghề, bắt buộc phải giảng dạy trọn đời theo phân công hành chính.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng độc quyền học liệu & hạn chế tri thức!",
                desc: "Bạn muốn dịch và chia sẻ các tài liệu giáo dục và ngôn ngữ tiến thế giới cho học sinh của mình học tập tốt hơn. Tuy nhiên, các nhà xuất bản độc quyền (QHSX sở hữu bản quyền tư liệu lỗi thời) đã phong tỏa tri thức sau các tường lửa trả phí đắt đỏ và đe dọa kiện bản quyền, khiến việc tiếp cận tri thức chất lượng cao của giáo viên và học sinh nghèo bị bóp nghẹt hoàn toàn.",
                question: "Đâu là cải cách Quan hệ sở hữu tư liệu giáo dục đúng đắn để giải phóng và phát triển LLSX tri thức?",
                options: [
                    {
                        text: "A. Xây dựng các cổng dữ liệu học liệu mở (Open Educational Resources) dùng chung phi tập trung, hỗ trợ chia sẻ tri thức công bằng cho cộng đồng học tập.",
                        isCorrect: true
                    },
                    {
                        text: "B. Tiếp tục thắt chặt luật bảo vệ bản quyền của các nhà xuất bản, phạt tiền hoặc kỷ luật những giáo viên tự photocopy tài liệu cho học sinh.",
                        isCorrect: false
                    },
                    {
                        text: "C. Cấm sử dụng tài liệu học tập của nước ngoài, chỉ cho phép dạy học theo đúng một cuốn sách giáo khoa duy nhất.",
                        isCorrect: false
                    },
                    {
                        text: "D. Yêu cầu học sinh tự chi trả chi phí tài liệu cực đắt đỏ và xem đó là thử thách ý chí học tập vượt khó của học trò.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng dùng tài liệu lậu & Rủi ro Pháp lý!",
                desc: "Để có tài liệu ngôn ngữ và bài tập thực hành phong phú, bạn bắt buộc phải dùng các bản sách lậu, slide chia sẻ 'lậu' từ các nguồn không chính thức do trường không cấp kinh phí mua bản quyền (QHSX sở hữu tư liệu lỗi thời). Trường học bị thanh tra bản quyền quét qua, đối mặt án phạt lớn và buộc bạn phải tự chịu trách nhiệm.",
                question: "Để bảo vệ an toàn cho TLSX giáo dục và thúc đẩy năng suất giảng dạy, cơ sở cần làm gì?",
                options: [
                    {
                        text: "A. Yêu cầu giáo viên tự bỏ tiền túi cá nhân ra mua bản quyền giáo trình nước ngoài nếu họ muốn bài học sinh động.",
                        isCorrect: false
                    },
                    {
                        text: "B. Cấp ngân sách mua bản quyền giáo trình tập trung (Enterprise licenses), coi tài liệu số chính hãng là TLSX cốt lõi cần đầu tư.",
                        isCorrect: true
                    },
                    {
                        text: "C. Chuyển sang cấm hoàn toàn giáo trình nước ngoài, quay lại dạy chay viết bảng phấn 100%.",
                        isCorrect: false
                    },
                    {
                        text: "D. Kỷ luật giáo viên sử dụng tài liệu lậu để làm gương và giữ nguyên ngân sách cũ.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng thi cử áp lực gây chia rẽ học đường!",
                desc: "Nhà trường áp đặt chỉ tiêu xếp loại thi cử theo phân phối hình chuông (Bell Curve) khắt khe cho giáo viên: luôn phải có 10% học sinh bị trượt lớp để duy trì thương hiệu nghiêm khắc. Cơ chế phân phối điểm số lỗi thời này kích động sự cạnh tranh độc hại: học sinh giấu tài liệu, chia rẽ bè phái đấu đá, triệt tiêu hoàn toàn hoạt động học nhóm cộng tác.",
                question: "Cải cách Quan hệ phân phối giáo dục nào sẽ giúp khôi phục sự cộng tác lành mạnh?",
                options: [
                    {
                        text: "A. Xóa bỏ hoàn toàn thi cử, cho điểm 10 đồng loạt cho tất cả học sinh học tập để đảm bảo sự bằng nhau tuyệt đối.",
                        isCorrect: false
                    },
                    {
                        text: "B. Chuyển đổi sang đánh giá quá trình và dự án nhóm (Project-based learning), thưởng điểm theo sự tiến bộ cá nhân kết hợp với đóng góp nhóm.",
                        isCorrect: true
                    },
                    {
                        text: "C. Tăng tỷ lệ trượt bắt buộc lên 20% để tạo áp lực sinh tồn lớn hơn nữa buộc học sinh phải cạnh tranh quyết liệt.",
                        isCorrect: false
                    },
                    {
                        text: "D. Thuê chuyên gia tâm lý về tổ chức các trò chơi tập thể cuối tuần mà giữ nguyên quy chế phân phối điểm theo đường chuông khắt khe.",
                        isCorrect: false
                    }
                ]
            }
        ]
    },
    3: {
        name: "Công Nghệ Vì Cộng Đồng (Lập Trình Phi Lợi Nhuận & AI)",
        multiplier: 100,
        maxLLSX: 9,
        baseUpgradeCosts: { tools: 300, human: 800, resource: 3000 },
        upgradeCostMultipliers: { tools: 1.5, human: 1.6, resource: 1.8 },
        upgradeNames: {
            tools: "Hạ tầng Cloud & API AI nguồn mở",
            human: "Dev phi lợi nhuận / Kỹ sư AI vì xã hội",
            resource: "Hồ dữ liệu lớn Open Data Commons"
        },
        upgradeEmojis: { tools: "🤖", human: "🧙‍♂️", resource: "🧠" },
        upgradeEffects: {
            tools: "Tăng +100 đđ/click, +50 đđ/s tự động",
            human: "Tăng +150 đđ/s tự động mỗi cấp",
            resource: "Nhân gấp x1.2 tổng hiệu suất LLSX"
        },
        pillars: {
            ownership: "Sở hữu TLSX: Độc quyền Cloud & GPU từ quỹ đầu tư mạo hiểm VC",
            management: "Quản lý: Các quỹ VC mạo hiểm áp đặt chỉ số thương mại hóa tối đa",
            distribution: "Phân phối: Thu phí người dùng nghèo cực đắt, kỹ sư không có cổ phần"
        },
        crises: [
            {
                title: "Khủng hoảng thương mại hóa ích kỷ app cộng đồng!",
                desc: "Bạn và nhóm lập trình viên phi lợi nhuận tâm huyết phát triển thành công ứng dụng AI hỗ trợ chẩn đoán bệnh sớm miễn phí cho người nghèo (LLSX tiến bộ vượt trội). Nhưng khi gọi vốn để duy trì máy chủ, các quỹ đầu tư mạo hiểm VC (QHSX quản lý & phân phối cũ) ép bạn phải đóng khóa ứng dụng, đặt mức phí đắt đỏ và tối đa hóa lợi nhuận thương mại từ người bệnh nghèo. Bạn đứng trước nguy cơ phải đóng cửa app vì thiếu kinh phí duy trì máy chủ.",
                question: "Mâu thuẫn giữa mục tiêu phục vụ xã hội của LLSX công nghệ và lòng tham lợi nhuận của QHSX tư bản cần giải quyết ra sao?",
                options: [
                    {
                        text: "A. Chuyển đổi mô hình sở hữu sang doanh nghiệp xã hội (Social Enterprise) kết hợp với các quỹ công ích cộng đồng, bảo đảm app miễn phí cho người nghèo và duy trì nguồn lực sòng phẳng cho đội ngũ phát triển.",
                        isCorrect: true
                    },
                    {
                        text: "B. Chấp nhận điều kiện của VC, tính phí thật cao đối với người bệnh nghèo để nhanh chóng giàu có và mua thêm GPU.",
                        isCorrect: false
                    },
                    {
                        text: "C. Tự động xóa sạch toàn bộ mã nguồn ứng dụng để không ai được sử dụng nữa, quay lại làm nông nghiệp thủ công.",
                        isCorrect: false
                    },
                    {
                        text: "D. Kêu gọi lập trình viên nhịn ăn, làm việc không lương 24/7 để vận hành máy chủ miễn phí mà không cần cải cách tài chính.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng độc quyền Big Tech & Tường lửa dữ liệu!",
                desc: "Các lập trình viên phi lợi nhuận cần truy cập vào kho dữ liệu tri thức lớn (Big Data) để huấn luyện các mô hình AI phát hiện thiên tai và cứu hộ lũ lụt. Tuy nhiên, các tập đoàn Big Tech lớn (QHSX sở hữu tư hữu dữ liệu độc quyền) đã phong tỏa dữ liệu nhằm độc quyền thương mại, ngăn cản hoàn toàn các sáng kiến công nghệ phi lợi nhuận cứu giúp cộng đồng.",
                question: "Sự lỗi thời của quan hệ sở hữu dữ liệu tư hữu đang cản trở LLSX thế nào? Giải pháp triệt để là gì?",
                options: [
                    {
                        text: "A. Tái cấu trúc quan hệ sở hữu: Chuyển dữ liệu cộng đồng sang dạng tài sản công cộng (Open Data Commons) do cộng đồng tự quản phi tập trung, phục vụ các nghiên cứu công ích.",
                        isCorrect: true
                    },
                    {
                        text: "B. Chấp nhận mua dữ liệu với giá đắt đỏ từ các Big Tech và chuyển chi phí này bắt các tổ chức từ thiện gánh chịu.",
                        isCorrect: false
                    },
                    {
                        text: "C. Hack vào máy chủ của các Big Tech để đánh cắp dữ liệu trái phép mà không cần thay đổi quy định sở hữu trí tuệ.",
                        isCorrect: false
                    },
                    {
                        text: "D. Cấm sử dụng dữ liệu lớn trong huấn luyện AI, buộc các mô hình AI chỉ được học từ dữ liệu sách giấy cũ viết tay.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng AI thay thế & Lập trình viên thất nghiệp!",
                desc: "Sự phát triển thần tốc của AI tự động hóa 90% công việc viết code và thiết kế (LLSX đạt đỉnh cao). Nhưng dưới QHSX tư hữu tư bản, các chủ doanh nghiệp lập tức sa thải hàng loạt lập trình viên và designer để thu lợi nhuận tối đa về tay ban giám đốc, đẩy hàng ngàn tri thức trẻ đam mê vào cảnh thất nghiệp và mất phương hướng cuộc sống.",
                question: "Lực lượng sản xuất công nghệ cực cao này đòi hỏi một Quan hệ sản xuất mới tương ứng như thế nào để phát triển hài hòa và nhân văn?",
                options: [
                    {
                        text: "A. Chuyển dịch dần sang mô hình công hữu và tự quản phối hợp điều phối AI, rút ngắn ngày làm việc của toàn xã hội còn 4 giờ, phân bổ nguồn thu do AI tạo ra qua mạng lưới an sinh xã hội toàn dân (Cổ tức AGI/UBI) để nuôi dưỡng đam mê sáng tạo.",
                        isCorrect: true
                    },
                    {
                        text: "B. Tiếp tục sa thải nhân viên, sử dụng vũ lực cảnh sát để đàn áp các cuộc biểu tình thất nghiệp của lập trình viên.",
                        isCorrect: false
                    },
                    {
                        text: "C. Ban hành lệnh cấm sử dụng AI trên cả nước, quay lại lập trình bằng giấy bút thủ công để giữ công ăn việc làm ngày 8 tiếng.",
                        isCorrect: false
                    },
                    {
                        text: "D. Khuyên lập trình viên thất nghiệp hãy tự học kỹ năng khác để cạnh tranh với AI, chấp nhận sự đào thải đào thải của thị trường tự do.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng bóc lột thuật toán tự do!",
                desc: "Startup AI tuyển hàng ngàn Freelancers gán nhãn dữ liệu toàn cầu (Gig Economy). Tuy nhiên, hệ thống quản lý dùng thuật toán AI để chấm điểm, cắt giảm thù lao vô cớ và khóa tài khoản không có quyền kháng cáo (QHSX quản lý độc đoán). Lao động tự do phẫn nộ, đình công hàng loạt làm nguồn cung dữ liệu huấn luyện AI bị đình trệ.",
                question: "Để khôi phục sự ổn định của LLSX phi tập trung này, cần thực hiện cải cách quản lý nào?",
                options: [
                    {
                        text: "A. Tuyển thêm lao động giá rẻ ở các nước nghèo hơn để thay thế những người đình công và siết chặt thuật toán giám sát.",
                        isCorrect: false
                    },
                    {
                        text: "B. Thiết lập cơ chế quản lý minh bạch (Algorithmic Transparency), cho phép đại diện lao động tham gia phản hồi kết quả và cam kết quyền kháng cáo công bằng.",
                        isCorrect: true
                    },
                    {
                        text: "C. Xóa bỏ hoàn toàn thuật toán tự động, chuyển sang thuê hàng trăm quản lý con người trực tiếp giám sát thủ công từng Freelancer.",
                        isCorrect: false
                    },
                    {
                        text: "D. Tăng gấp đôi yêu cầu KPIs gán nhãn và đe dọa báo cáo xấu tài khoản của những người tham gia đình công.",
                        isCorrect: false
                    }
                ]
            },
            {
                title: "Khủng hoảng đóng kín mã nguồn ích kỷ!",
                desc: "Startup AI của bạn phát triển nhờ sự đóng góp to lớn của cộng đồng mã nguồn mở toàn cầu (LLSX cộng đồng). Khi sản phẩm có doanh thu triệu đô, ban giám đốc quyết định đóng khóa mã nguồn, chuyển sang giấy phép thương mại độc quyền và không chia sẻ lại bất kỳ lợi ích nào (QHSX phân phối ích kỷ). Cộng đồng phẫn nộ tẩy chay, cảnh báo lỗ hổng bảo mật của bạn công khai.",
                question: "Để duy trì sức mạnh của LLSX cộng đồng và phát triển bền vững, chính sách phân phối lợi ích nào là đúng đắn?",
                options: [
                    {
                        text: "A. Thuê đội ngũ luật sư giỏi để khởi kiện tất cả những ai dám fork dự án hoặc đóng góp cho nhánh mã nguồn tự do.",
                        isCorrect: false
                    },
                    {
                        text: "B. Áp dụng mô hình 'Open Core', trích doanh thu tài trợ cho các nhà phát triển đóng góp cốt lõi (Foundation) và đóng góp ngược lại các thư viện cơ sở cho cộng đồng.",
                        isCorrect: true
                    },
                    {
                        text: "C. Phát hành một số bài viết cảm ơn cộng đồng trên mạng xã hội mà giữ nguyên 100% bản quyền thương mại khép kín.",
                        isCorrect: false
                    },
                    {
                        text: "D. Xóa bỏ hoàn toàn sản phẩm thương mại, giải thể startup để quay lại làm dự án phi lợi nhuận 100% không doanh thu.",
                        isCorrect: false
                    }
                ]
            }
        ]
    }
};

// Upgrades progression paths per era
const UPGRADE_PROGRESSION = {
    1: {
        tools: ["Bảng vẽ Wacom cũ", "Laptop đồ họa cấu hình yếu", "Dàn PC kết xuất đồ họa Xeon", "Bảng vẽ Wacom Pro chuyên nghiệp"],
        human: ["CTV vẽ minh họa tập sự", "Designer tự bơi tìm việc", "Biên kịch truyền thông tự do", "Giám đốc sáng tạo Creative Lead"],
        resource: ["Ý tưởng thiết kế nháp", "Thư viện tài nguyên Free", "Kho tài nguyên đồ họa bản quyền", "Kịch bản phim cốt lõi độc đáo"]
    },
    2: {
        tools: ["Bảng viết phấn trắng", "Slide giảng bài tương tác số", "Bảng tương tác thông minh", "Phần mềm lớp học ảo Zoom/Teams"],
        human: ["Trợ giảng tiếng Anh tập sự", "Giáo viên ngôn ngữ đứng lớp", "Giảng viên dịch thuật tâm huyết", "Chuyên gia giáo dục đầu ngành"],
        resource: ["Giáo án giấy truyền thống", "Kho bài tập thực hành mở", "Học liệu điện tử dùng chung", "Chương trình đào tạo quốc tế"]
    },
    3: {
        tools: ["Github Copilot trợ lý", "Tài khoản API OpenAI Pro", "Cụm Cloud Serverless công ích", "Cụm GPU Server chạy mô hình riêng"],
        human: ["Lập trình viên nguồn mở", "Kỹ sư Prompt chuyên nghiệp", "Nhà khoa học AI vì cộng đồng", "Giám đốc công nghệ CTO Startup"],
        resource: ["API dữ liệu mở xã hội", "Hồ dữ liệu tri thức Cloud", "Kho tri thức Vector DB cứu trợ", "Mạng lưới dữ liệu Commons tự quản"]
    }
};

// Active crisis reference
let activeCrisis = null;

// --- 3. CORE ENGINES (CALCULATIONS & STATES) ---

// Dynamic SVG Spring wave generator
function generateSpringPath(x1, x2, y) {
    const steps = 12;
    const width = x2 - x1;
    const stepWidth = width / steps;
    let path = `M ${x1} ${y}`;
    
    // Create alternating sine curve loops
    for (let i = 1; i < steps; i++) {
        let x = x1 + i * stepWidth;
        let direction = (i % 2 === 0) ? -1 : 1;
        // Damp amplitude close to spheres for realism
        let amplitude = (i === 1 || i === steps - 1) ? 8 : 22; 
        
        let yVal = y + direction * amplitude;
        path += ` Q ${x - stepWidth/2} ${yVal} ${x} ${y}`;
    }
    path += ` L ${x2} ${y}`;
    return path;
}

// Update system equations and sync dynamic variables
function updateDialecticalState() {
    const config = ERA_CONFIGS[gameState.currentEra];
    
    // Formula: Conflict = LLSX - QHSX
    gameState.conflict_index = gameState.llsx_level - gameState.qhsx_level;
    if (gameState.conflict_index < 0) gameState.conflict_index = 0; // Safeguard
    
    // check isStuck state: if Conflict_Index > 1, freeze system (since max Era LLSX is 3)
    if (gameState.conflict_index > 1) {
        if (!gameState.isStuck) {
            gameState.isStuck = true;
            triggerCrisisState();
        }
    } else {
        if (gameState.isStuck) {
            gameState.isStuck = false;
            resolveCrisisState();
        }
    }
    
    // Update SVG elements positions and color
    let x1 = 260; // default near position (Conflict = 0)
    let springColor = "hsl(140, 80%, 45%)"; // Harmonious Green
    let strokeWidth = 5;
    
    if (gameState.conflict_index === 1) {
        x1 = 170; // moderately stretched
        springColor = "hsl(40, 90%, 55%)"; // Orange-yellow
        strokeWidth = 4.2;
    } else if (gameState.conflict_index > 1) { // 2 or more
        x1 = 80; // fully stretched
        springColor = "hsl(0, 85%, 55%)"; // Flashing Red
        strokeWidth = 3.5;
    }
    
    // Apply visual positions to LLSX sphere
    const llsxNode = document.getElementById("node-llsx");
    if (llsxNode) {
        llsxNode.setAttribute("transform", `translate(${x1}, 60)`);
    }
    
    // Redraw SVG path for coiling spring
    const springPath = document.getElementById("spring-path");
    if (springPath) {
        springPath.setAttribute("d", generateSpringPath(x1 + 30, 400 - 30, 60));
        springPath.setAttribute("stroke", springColor);
        springPath.setAttribute("stroke-width", strokeWidth);
        
        // Add vibrate shake to path if stuck
        if (gameState.isStuck) {
            springPath.classList.add("smoke-cloud"); // Reuse class for slight oscillation
        } else {
            springPath.classList.remove("smoke-cloud");
        }
    }
    
    // Sync HUD status badges
    const statusBadge = document.getElementById("system-status");
    if (statusBadge) {
        if (gameState.isStuck) {
            statusBadge.innerText = "🚨 KHỦNG HOẢNG CƠ CẤU XÃ HỘI!";
            statusBadge.className = "status-badge status-conflict";
            statusBadge.style.backgroundColor = "";
            statusBadge.style.color = "";
            statusBadge.style.borderColor = "";
        } else if (gameState.conflict_index === 1) {
            statusBadge.innerText = "⚠️ MÂU THUẪN XÃ HỘI NAY XUẤT HIỆN";
            statusBadge.className = "status-badge status-conflict";
            statusBadge.style.backgroundColor = "var(--color-orange-glow)";
            statusBadge.style.color = "var(--color-orange)";
            statusBadge.style.borderColor = "hsla(35, 90%, 55%, 0.3)";
        } else {
            statusBadge.innerText = "🟢 HỆ THỐNG PHÙ HỢP HÀI HÒA";
            statusBadge.className = "status-badge status-harmony";
            statusBadge.style.backgroundColor = "";
            statusBadge.style.color = "";
            statusBadge.style.borderColor = "";
        }
    }
    
    // Activate Reform Button dynamically
    const reformBtn = document.getElementById("reform-btn");
    const reformWarning = document.getElementById("reform-btn-warning");
    if (reformBtn && reformWarning) {
        if (gameState.conflict_index > 0) {
            reformBtn.className = "reform-btn-active";
            if (gameState.isStuck) {
                reformWarning.innerText = "⚠️ Mâu thuẫn trầm trọng (> 1)! Cần cải cách khẩn cấp!";
                reformWarning.className = "reform-warning color-red";
            } else {
                reformWarning.innerText = "⚡ Mâu thuẫn xuất hiện (= 1). Có thể cải cách sớm để giữ cân bằng.";
                reformWarning.className = "reform-warning color-orange";
            }
        } else {
            reformBtn.className = "reform-btn-locked";
            reformWarning.innerText = "Hệ thống đang hài hòa, chưa cần cải cách (Mâu thuẫn = 0)";
            reformWarning.className = "reform-warning";
        }
    }
    
    // Sync text readout values
    document.getElementById("val-llsx-lvl").innerText = gameState.llsx_level;
    document.getElementById("val-qhsx-lvl").innerText = gameState.qhsx_level;
    document.getElementById("val-conflict").innerText = gameState.conflict_index;
    document.getElementById("val-conflict").className = `readout-val ${gameState.isStuck ? 'color-red' : (gameState.conflict_index > 0 ? 'color-orange' : 'color-green')}`;
    
    document.getElementById("llsx-node-lvl").innerText = `Level ${gameState.llsx_level}`;
    document.getElementById("qhsx-node-lvl").innerText = `Level ${gameState.qhsx_level}`;
    
    // Check win condition for era
    checkEraTransition();
    
    // Render button and upgrade states
    renderUI();
}

// Trigger visuals when entering a social crisis (Stuck)
function triggerCrisisState() {
    document.getElementById("game-container").classList.add("stuck-screen");
    document.getElementById("work-frozen-overlay").classList.remove("hidden");
    
    // Shake screen slightly
    document.getElementById("game-container").classList.add("shake-animation");
    setTimeout(() => {
        document.getElementById("game-container").classList.remove("shake-animation");
    }, 400);
}

// Resolve visuals when crisis ends
function resolveCrisisState() {
    document.getElementById("game-container").classList.remove("stuck-screen");
    document.getElementById("work-frozen-overlay").classList.add("hidden");
    
    // Reset instability wrongs
    gameState.consecutive_wrongs = 0;
}

// Calculate Click income
function getClickValue() {
    const config = ERA_CONFIGS[gameState.currentEra];
    // Formula: click = LLSX * Era multiplier * (1 + 0.2 * resource_lvl)
    const baseClick = gameState.llsx_level * config.multiplier;
    const resourceBonus = 1 + (gameState.upgrades.resource * 0.2);
    return Math.floor(baseClick * resourceBonus);
}

// Calculate Auto (Idle) income
function getAutoIncome() {
    if (gameState.isStuck) return 0; // Paused during crisis!
    
    const config = ERA_CONFIGS[gameState.currentEra];
    // Formula: idle = (tools_lvl * 0.5 + human_lvl * 1) * Era multiplier * (1 + 0.2 * resource_lvl)
    const baseAuto = (gameState.upgrades.tools * 0.5 + gameState.upgrades.human * 1.5) * config.multiplier;
    const resourceBonus = 1 + (gameState.upgrades.resource * 0.2);
    
    // Tech Breakthrough Advantage
    let techMultiplier = 1.0;
    if (boostTimeLeft > 0) techMultiplier = 2.0; // Double auto points too!
    
    return Math.floor(baseAuto * resourceBonus * techMultiplier);
}

// Calculate Upgrade Costs
function getUpgradeCost(type) {
    const config = ERA_CONFIGS[gameState.currentEra];
    const base = config.baseUpgradeCosts[type];
    const mult = config.upgradeCostMultipliers[type];
    const lvl = gameState.upgrades[type];
    return Math.floor(base * Math.pow(mult, lvl));
}

// --- 4. GAME INTERACTIONS ---

// --- RHYTHM SWEET-SPOT ARCADE ENGINE (AUDITION STYLE) ---
let rhythmPointer = 0; // Moves 0% to 100%
let rhythmCooldown = 0; // Lockout timer in milliseconds
let boostTimeLeft = 0; // Active tech breakthrough booster in milliseconds

// Rhythm game state variables
let rhythmSequence = []; // Required keys like ['ArrowUp', 'ArrowDown', 'ArrowLeft']
let rhythmInputIndex = 0; // Correctly typed arrow index
let rhythmCombo = 0; // Current combo counter
let rhythmMaxCombo = 0; // Max combo recorded
let beatTime = 0; // Elapsed beat time in ms
let beatDuration = 2500; // Loop duration in ms
let ratingTimeout = null; // Auto-hide rating overlay
let failSequenceTimeout = null; // Arrow flash wrong reset timeout
let keyLockoutTimer = 0; // Lockeout time in ms

const DIRECTION_KEYS = ["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"];
const ARROW_SYMBOLS = {
    "ArrowLeft": "←",
    "ArrowUp": "↑",
    "ArrowDown": "↓",
    "ArrowRight": "→"
};

// Generate dynamic arrow sequence based on LLSX level complexity
function generateNewArrowSequence() {
    // lvl 1-2: 3 arrows, lvl 3-4: 4 arrows, lvl 5-6: 5 arrows, lvl 7-8: 6 arrows, lvl 9: 7 arrows
    const arrowCount = 3 + Math.floor((gameState.llsx_level - 1) / 2);
    
    rhythmSequence = [];
    for (let i = 0; i < arrowCount; i++) {
        const randKey = DIRECTION_KEYS[Math.floor(Math.random() * DIRECTION_KEYS.length)];
        rhythmSequence.push(randKey);
    }
    rhythmInputIndex = 0;
    
    // Render sequence to DOM
    renderArrowSequence();
}

// Render active arrow icons with neon lighting
function renderArrowSequence() {
    const container = document.getElementById("arrow-sequence-container");
    if (!container) return;
    
    container.innerHTML = "";
    rhythmSequence.forEach((key, idx) => {
        const span = document.createElement("span");
        span.className = "arrow-item";
        span.innerText = ARROW_SYMBOLS[key];
        
        // Highlight correct key presses
        if (idx < rhythmInputIndex) {
            span.classList.add("arrow-active");
        }
        
        container.appendChild(span);
    });
}

// Flash wrong input red and reset sequence progress
function triggerWrongSequenceEffect() {
    const container = document.getElementById("arrow-sequence-container");
    if (!container) return;
    
    const items = container.querySelectorAll(".arrow-item");
    items.forEach(item => {
        item.classList.remove("arrow-active");
        item.classList.add("arrow-wrong");
    });
    
    if (failSequenceTimeout) clearTimeout(failSequenceTimeout);
    failSequenceTimeout = setTimeout(() => {
        rhythmInputIndex = 0;
        renderArrowSequence();
    }, 250);
}

// Intercept window arrow keydowns to prevent scrolling and handle input
window.addEventListener("keydown", (e) => {
    // If inside a popup modal, don't capture typing gameplay
    const quizModal = document.getElementById("quiz-modal");
    const gameoverModal = document.getElementById("gameover-modal");
    const victoryModal = document.getElementById("victory-modal");
    
    if (quizModal && !quizModal.classList.contains("hidden")) return;
    if (gameoverModal && !gameoverModal.classList.contains("hidden")) return;
    if (victoryModal && !victoryModal.classList.contains("hidden")) return;
    
    // Locked if stuck during social crisis
    if (gameState.isStuck) return;
    
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
        
        // Lock out during accident cooldown
        if (keyLockoutTimer > 0) return;
        
        if (DIRECTION_KEYS.includes(e.code)) {
            handleRhythmArrowPress(e.code);
        } else if (e.code === "Space") {
            handleRhythmSpacePress();
        }
    }
});

// Match typed arrow key with target index
function handleRhythmArrowPress(keyCode) {
    if (rhythmInputIndex >= rhythmSequence.length) return; // Sequence done, waiting for Space
    
    const expected = rhythmSequence[rhythmInputIndex];
    if (keyCode === expected) {
        rhythmInputIndex++;
        renderArrowSequence();
    } else {
        triggerWrongSequenceEffect();
    }
}

// Check hit accuracy when Space is pressed
function handleRhythmSpacePress() {
    // Sequence incomplete is a MISS!
    if (rhythmInputIndex < rhythmSequence.length) {
        triggerRhythmHit("MISS");
        return;
    }
    
    // Evaluate beat position (Perfect: 80-90, Great: 70-80 & 90-95, Cool: 50-70)
    if (rhythmPointer >= 80 && rhythmPointer <= 90) {
        triggerRhythmHit("PERFECT");
    } else if ((rhythmPointer >= 70 && rhythmPointer < 80) || (rhythmPointer > 90 && rhythmPointer <= 95)) {
        triggerRhythmHit("GREAT");
    } else if (rhythmPointer >= 50 && rhythmPointer < 70) {
        triggerRhythmHit("COOL");
    } else {
        triggerRhythmHit("MISS");
    }
}

// Evaluate reward score points, rating badge and combo counts
function triggerRhythmHit(rating) {
    const ratingDisplay = document.getElementById("rhythm-rating-display");
    if (ratingDisplay) {
        ratingDisplay.innerText = rating === "MISS" ? "MISS!" : `${rating}!`;
        ratingDisplay.className = `rhythm-rating-display rating-${rating.toLowerCase()}`;
        ratingDisplay.classList.remove("hidden");
        
        if (ratingTimeout) clearTimeout(ratingTimeout);
        ratingTimeout = setTimeout(() => {
            ratingDisplay.classList.add("hidden");
        }, 500);
    }
    
    if (rating === "MISS") {
        rhythmCombo = 0;
        
        // Lose 5% points penalty
        const penalty = Math.floor(gameState.points * 0.05);
        gameState.points -= penalty;
        if (gameState.points < 0) gameState.points = 0;
        
        // Cooldown freeze lockout for 1 second
        keyLockoutTimer = 1000;
        
        // Shake screen
        document.getElementById("game-container").classList.add("shake-animation");
        setTimeout(() => document.getElementById("game-container").classList.remove("shake-animation"), 300);
        
        // Float penalty
        spawnFloatingNumber(null, `-${penalty}đđ (MISS! 💥)`);
        
        renderUI();
        generateNewArrowSequence();
        return;
    }
    
    // Success Hit
    rhythmCombo++;
    if (rhythmCombo > rhythmMaxCombo) {
        rhythmMaxCombo = rhythmCombo;
    }
    
    // Combo multiplier starts at x1 (combo <= 1), and scales as 1 + 0.1 * combo
    const comboMultiplier = 1 + (rhythmCombo * 0.1);
    
    let baseMultiplier = 1.0;
    let suffix = "";
    
    if (rating === "PERFECT") {
        baseMultiplier = 5.0; // 5x Multiplier!
        suffix = " (PERFECT! 🌟)";
        boostTimeLeft = 5000; // Trigger 5s technology breakthrough double boost!
        
        // Bounce arrow board
        const board = document.getElementById("arrow-sequence-container");
        if (board) {
            board.classList.add("shake-animation");
            setTimeout(() => board.classList.remove("shake-animation"), 150);
        }
    } else if (rating === "GREAT") {
        baseMultiplier = 2.0; // 2x Multiplier
        suffix = " (GREAT! ✨)";
    } else if (rating === "COOL") {
        baseMultiplier = 1.0; // 1x Multiplier
        suffix = " (COOL! 👍)";
    }
    
    let techBoost = 1.0;
    if (boostTimeLeft > 0) {
        techBoost = 2.0; // Double everything if boosted!
    }
    
    // Final points = base click value * rating * combo * tech breakthrough
    let finalClickVal = Math.floor(getClickValue() * baseMultiplier * comboMultiplier * techBoost);
    if (finalClickVal < 1) finalClickVal = 1;
    
    gameState.points += finalClickVal;
    
    // Bounce display
    const pointsDisplay = document.getElementById("points-display");
    if (pointsDisplay) {
        pointsDisplay.classList.add("points-display-anim");
        setTimeout(() => pointsDisplay.classList.remove("points-display-anim"), 150);
    }
    
    const comboText = rhythmCombo > 1 ? ` x${comboMultiplier.toFixed(1)} Combo!` : "";
    spawnFloatingNumber(null, `+${finalClickVal}đđ ${suffix}${comboText}`);
    
    renderUI();
    generateNewArrowSequence();
}

// Floating rating text and points particle spawner on arrow sequence board
function spawnFloatingNumber(event, text) {
    const container = document.getElementById("arrow-sequence-container");
    if (!container) return;
    
    const rect = container.getBoundingClientRect();
    
    let x, y;
    if (event && event.clientX && event.clientY) {
        x = event.clientX - rect.left;
        y = event.clientY - rect.top;
    } else {
        // Spawns in the middle of the box
        x = rect.width / 2;
        y = rect.height / 2;
    }
    
    const particle = document.createElement("span");
    particle.className = "floating-number";
    particle.innerText = text;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 800);
}

// Animation loop for Audition-style rhythm beat-bar
let lastTime = 0;
function updateRhythmCycle(timestamp) {
    if (!lastTime) lastTime = timestamp;
    let delta = timestamp - lastTime;
    lastTime = timestamp;
    
    // 1. Tick lockout cooldown
    if (keyLockoutTimer > 0) {
        keyLockoutTimer -= delta;
        if (keyLockoutTimer < 0) keyLockoutTimer = 0;
    }
    
    // 2. Tick Tech Breakthrough Boost
    if (boostTimeLeft > 0) {
        boostTimeLeft -= delta;
        if (boostTimeLeft < 0) boostTimeLeft = 0;
        
        // Dynamic boost effects visually in HUD
        const display = document.getElementById("points-display");
        if (display) {
            if (boostTimeLeft > 0) {
                display.style.textShadow = "0 0 15px var(--color-green), 0 0 30px var(--color-green-glow)";
                display.style.color = "var(--color-green)";
            } else {
                display.style.textShadow = "";
                display.style.color = "";
            }
        }
        
        const incomeDisplay = document.getElementById("income-display");
        if (incomeDisplay && boostTimeLeft > 0) {
            incomeDisplay.innerText = `🔥 BÙNG NỔ X2: +${getAutoIncome()}/s tự động`;
            incomeDisplay.style.color = "var(--color-green)";
            incomeDisplay.style.textShadow = "0 0 8px var(--color-green-glow)";
        } else if (incomeDisplay) {
            incomeDisplay.innerText = `+${getAutoIncome()}/s tự động`;
            incomeDisplay.style.color = "";
            incomeDisplay.style.textShadow = "";
        }
    }
    
    // 3. Update support and lockout label descriptions
    const clickValText = document.getElementById("click-value-text");
    if (clickValText) {
        if (keyLockoutTimer > 0) {
            const secondsLeft = Math.ceil(keyLockoutTimer / 1000);
            clickValText.innerText = `💥 TAI NẠN LAO ĐỘNG! PHỤC HỒI TRONG ${secondsLeft}s...`;
            clickValText.className = "work-subtext color-red";
        } else {
            const comboMult = rhythmCombo > 1 ? ` (x${(1 + rhythmCombo * 0.1).toFixed(1)} Combo!)` : "";
            clickValText.innerText = `+${getClickValue()} đđ / hoàn thành${comboMult} ${boostTimeLeft > 0 ? "🔥 X5!" : ""}`;
            clickValText.className = boostTimeLeft > 0 ? "work-subtext color-green" : "work-subtext";
        }
    }
    
    // 4. Slide the pointer continuously in a loop
    if (!gameState.isStuck && keyLockoutTimer <= 0) {
        // Speed durations: Era 1 = 4000ms, Era 2 = 3200ms, Era 3 = 2400ms
        let baseDuration = 4000;
        if (gameState.currentEra === 2) baseDuration = 3200;
        if (gameState.currentEra === 3) baseDuration = 2400;
        beatDuration = baseDuration;
        
        beatTime += delta;
        if (beatTime >= beatDuration) {
            beatTime = 0;
            // Beat cycle end
            // If the player typed some keys but failed to hit Space, it's a MISS!
            if (rhythmInputIndex > 0) {
                triggerRhythmHit("MISS");
            } else {
                // Just generate a fresh arrow sequence
                generateNewArrowSequence();
            }
        }
        
        rhythmPointer = (beatTime / beatDuration) * 100;
        
        // Sync sliding pointer left offset
        const pointer = document.getElementById("rhythm-pointer");
        if (pointer) pointer.style.left = `${rhythmPointer}%`;
        
    } else if (gameState.isStuck) {
        // Freeze pointer in the middle when stuck in crisis
        const pointer = document.getElementById("rhythm-pointer");
        if (pointer) pointer.style.left = `50%`;
    }
    
    requestAnimationFrame(updateRhythmCycle);
}

// Mua nâng cấp LLSX
function buyUpgrade(type) {
    const cost = getUpgradeCost(type);
    if (gameState.points < cost || gameState.isStuck) return; // Insufficient or stuck
    
    gameState.points -= cost;
    gameState.upgrades[type]++;
    
    // Crucial: Upgrading any tool/human increases LLSX_level based on Era base level (3 levels per era cap)
    let eraBaseLLSX = 1;
    if (gameState.currentEra === 2) eraBaseLLSX = 3;
    if (gameState.currentEra === 3) eraBaseLLSX = 6;
    
    gameState.llsx_level = eraBaseLLSX + (gameState.upgrades.tools - 1) + gameState.upgrades.human + gameState.upgrades.resource;
    
    // Trigger dialectic engine
    updateDialecticalState();
    generateNewArrowSequence();
}

// Mở Pop-up cải cách QHSX
let lastQuizIndex = -1; // Global helper variable to prevent repeating last question
function openReformModal() {
    if (gameState.conflict_index <= 0) return; // Only allowed when contradiction exists!
    
    const config = ERA_CONFIGS[gameState.currentEra];
    
    // Pick a different question from last time randomly
    let quizIndex = Math.floor(Math.random() * config.crises.length);
    if (config.crises.length > 1) {
        while (quizIndex === lastQuizIndex) {
            quizIndex = Math.floor(Math.random() * config.crises.length);
        }
    }
    lastQuizIndex = quizIndex;
    activeCrisis = config.crises[quizIndex];
    
    document.getElementById("quiz-crisis-title").innerText = activeCrisis.title;
    document.getElementById("quiz-crisis-desc").innerText = activeCrisis.desc;
    document.getElementById("quiz-question").innerText = activeCrisis.question;
    
    // Inject options
    const optionsContainer = document.getElementById("quiz-options");
    optionsContainer.innerHTML = "";
    
    activeCrisis.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt.text;
        btn.onclick = () => selectOption(idx, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Sync instability status
    document.getElementById("modal-instability-val").innerText = `${Math.floor(gameState.instability)}%`;
    
    // Open modal window
    document.getElementById("quiz-modal").classList.remove("hidden");
}

// Trả lời câu hỏi Trắc nghiệm
function selectOption(idx, btnElement) {
    const isCorrect = activeCrisis.options[idx].isCorrect;
    
    if (isCorrect) {
        // Success! Resolve Crisis and Upgrade QHSX level to match LLSX
        // Setting QHSX to LLSX resolves the crisis instantly and restores full harmony!
        gameState.qhsx_level = gameState.llsx_level;
        gameState.instability = 0; // Clear instability
        gameState.consecutive_wrongs = 0;
        
        // Dynamic upgrade names in UI
        const config = ERA_CONFIGS[gameState.currentEra];
        if (gameState.currentEra === 1) {
            config.pillars.ownership = "Sở hữu TLSX: Thiết bị vẽ của công ty (Đảm bảo quyền tác giả & Portfolio)";
            config.pillars.management = "Quản lý: Tự chủ sáng tạo (Creative Freedom), sếp duyệt định hướng khoa học";
            config.pillars.distribution = "Phân phối: Trợ cấp cộng tác sòng phẳng + Thưởng nóng theo doanh số";
        } else if (gameState.currentEra === 2) {
            config.pillars.ownership = "Sở hữu TLSX: Học liệu mở dùng chung (Open Educational Resources) phi tập trung";
            config.pillars.management = "Quản lý: Tự chủ chuyên môn giảng dạy, số hóa giảm tải thủ tục hành chính";
            config.pillars.distribution = "Phân phối: Lương thưởng theo năng lực giảng dạy & chất lượng (KPIs/OKRs)";
        } else if (gameState.currentEra === 3) {
            config.pillars.ownership = "Sở hữu TLSX: Dữ liệu công cộng dùng chung (Open Data Commons) tự quản phi tập trung";
            config.pillars.management = "Quản lý: Công hữu tự quản phối hợp điều phối AI, làm việc 4h/ngày";
            config.pillars.distribution = "Phân phối: Cổ tức AGI/UBI toàn dân + Chia sẻ ESOP sòng phẳng cho lập trình viên";
        }
        
        // Play small visual flash
        document.getElementById("quiz-modal").classList.add("hidden");
        
        // Update gameplay
        updateDialecticalState();
        
        // Show success alert
        alert("✔️ CẢI CÁCH THÀNH CÔNG! Trình độ QHSX đã được nâng cấp tương xứng với LLSX mới. Hệ thống khôi phục hoạt động sản xuất trơn tru!");
    } else {
        // Wrong Answer Penalty
        gameState.consecutive_wrongs++;
        gameState.instability += 33.34;
        if (gameState.instability > 100) gameState.instability = 100;
        
        // Deduct points penalty (10% of current wealth)
        const penalty = Math.floor(gameState.points * 0.1);
        gameState.points -= penalty;
        
        // Visual shake wrong button
        btnElement.classList.add("wrong-shake");
        
        // Sync values
        document.getElementById("points-display").innerText = Math.floor(gameState.points);
        document.getElementById("instability-fill").style.width = `${gameState.instability}%`;
        document.getElementById("instability-text").innerText = `${Math.floor(gameState.instability)}%`;
        document.getElementById("modal-instability-val").innerText = `${Math.floor(gameState.instability)}%`;
        
        // Trigger Game Over if Instability reaches 100%
        if (gameState.instability >= 100) {
            document.getElementById("quiz-modal").classList.add("hidden");
            document.getElementById("gameover-modal").classList.remove("hidden");
        } else {
            alert("❌ ĐÁP ÁN SAI! Lựa chọn của bạn vi phạm quy luật khách quan, khiến xã hội phẫn nộ và gia tăng bất ổn. Bạn bị trừ 10% của cải làm chi phí sai lầm.");
        }
    }
}

// Check and manage transition between Eras
function checkEraTransition() {
    const config = ERA_CONFIGS[gameState.currentEra];
    
    // Era Clear condition: LLSX reaches max level, QHSX matches LLSX, and conflict is 0
    if (gameState.llsx_level >= config.maxLLSX && gameState.qhsx_level >= config.maxLLSX && !gameState.isStuck) {
        
        if (gameState.currentEra === 3) {
            // Ultimate Game Victory!
            triggerGlobalVictory();
        } else {
            // Era transition prompt
            const nextEra = gameState.currentEra + 1;
            const nextConfig = ERA_CONFIGS[nextEra];
            
            // Auto transition
            alert(`🎉 CHÚC MỪNG! Bạn đã đưa xã hội vượt qua hoàn hảo ${config.name}. Lực lượng sản xuất đạt đỉnh cao và Quan hệ sản xuất thích ứng lý tưởng. Tiến lên Màn ${nextEra}: ${nextConfig.name}!`);
            
            // Advance state
            gameState.currentEra = nextEra;
            
            // Convert current points to prestige wealth or set minimum base to continue
            gameState.points = nextConfig.baseUpgradeCosts.tools * 3; // Give them headstart points!
            
            // Set LLSX and QHSX levels for next era (3 levels per era cap)
            gameState.llsx_level = nextEra === 2 ? 3 : 6;
            gameState.qhsx_level = nextEra === 2 ? 3 : 6;
            
            // Reset upgrades level for new scale
            gameState.upgrades.tools = 1;
            gameState.upgrades.human = 0;
            gameState.upgrades.resource = 0;
            
            // Sync era graphics
            renderEraGraphics();
            
            // Sync Timeline menu
            unlockTimeline(gameState.currentEra - 1);
            
            // Update UI
            updateDialecticalState();
            generateNewArrowSequence();
        }
    }
}

// Render dynamic elements inside the 2D SVG canvas based on active era
function renderEraGraphics() {
    const container = document.getElementById("era-graphics");
    if (!container) return;
    
    container.innerHTML = ""; // Clear
    
    if (gameState.currentEra === 1) {
        // --- ERA 1: INDUSTRIAL FACTORY ---
        container.innerHTML = `
            <!-- Factory brick walls -->
            <rect x="50" y="80" width="130" height="60" fill="hsl(15, 35%, 26%)" rx="2" />
            <rect x="70" y="45" width="20" height="40" fill="hsl(15, 30%, 20%)" />
            <rect x="130" y="35" width="25" height="50" fill="hsl(15, 30%, 20%)" />
            
            <!-- Chimney tips -->
            <rect x="68" y="42" width="24" height="4" fill="hsl(0, 70%, 45%)" />
            <rect x="127" y="32" width="31" height="4" fill="hsl(0, 70%, 45%)" />
            
            <!-- Factory windows -->
            <rect x="60" y="90" width="16" height="24" fill="#f6ad55" opacity="0.8" rx="1" />
            <rect x="90" y="90" width="16" height="24" fill="#f6ad55" opacity="0.8" rx="1" />
            <rect x="120" y="90" width="16" height="24" fill="#f6ad55" opacity="0.8" rx="1" />
            <rect x="150" y="90" width="16" height="24" fill="#f6ad55" opacity="0.8" rx="1" />
            
            <!-- Dynamic smoking particles -->
            <circle class="smoke-cloud" cx="80" cy="28" r="8" fill="rgba(255,255,255,0.2)" />
            <circle class="smoke-cloud" cx="74" cy="20" r="12" fill="rgba(255,255,255,0.15)" style="animation-delay: 0.8s" />
            
            <circle class="smoke-cloud" cx="142" cy="18" r="9" fill="rgba(255,255,255,0.22)" style="animation-delay: 0.4s" />
            <circle class="smoke-cloud" cx="136" cy="10" r="14" fill="rgba(255,255,255,0.12)" style="animation-delay: 1.2s" />
            
            <!-- Large Spinning Gear -->
            <g class="spin" transform="translate(280, 85)">
                <!-- Gear Spokes -->
                <circle cx="0" cy="0" r="32" fill="none" stroke="hsl(220, 15%, 28%)" stroke-width="6" />
                <line x1="0" y1="-32" x2="0" y2="32" stroke="hsl(220, 15%, 28%)" stroke-width="6" />
                <line x1="-32" y1="0" x2="32" y2="0" stroke="hsl(220, 15%, 28%)" stroke-width="6" />
                <circle cx="0" cy="0" r="14" fill="hsl(220, 25%, 8%)" stroke="hsl(220, 15%, 28%)" stroke-width="4" />
                
                <!-- Gear Teeth -->
                <rect x="-6" y="-38" width="12" height="8" fill="hsl(220, 15%, 28%)" rx="1" />
                <rect x="-6" y="30" width="12" height="8" fill="hsl(220, 15%, 28%)" rx="1" />
                <rect x="-38" y="-6" width="8" height="12" fill="hsl(220, 15%, 28%)" rx="1" />
                <rect x="30" y="-6" width="8" height="12" fill="hsl(220, 15%, 28%)" rx="1" />
            </g>
            
            <!-- Minor Spinning Gear -->
            <g class="spin-reverse" transform="translate(330, 115)">
                <circle cx="0" cy="0" r="20" fill="none" stroke="hsl(220, 15%, 22%)" stroke-width="5" />
                <line x1="0" y1="-20" x2="0" y2="20" stroke="hsl(220, 15%, 22%)" stroke-width="5" />
                <line x1="-20" y1="0" x2="20" y2="0" stroke="hsl(220, 15%, 22%)" stroke-width="5" />
                <circle cx="0" cy="0" r="8" fill="hsl(220, 25%, 8%)" stroke="hsl(220, 15%, 22%)" stroke-width="3" />
            </g>
        `;
    } else if (gameState.currentEra === 2) {
        // --- ERA 2: IT DATA CENTER & DISPLAY ---
        container.innerHTML = `
            <!-- Server rack 1 -->
            <rect x="40" y="45" width="45" height="95" fill="#151922" stroke="hsl(220, 20%, 30%)" stroke-width="1.5" rx="3" />
            <rect x="44" y="55" width="37" height="6" fill="#090d16" />
            <rect x="44" y="70" width="37" height="6" fill="#090d16" />
            <rect x="44" y="85" width="37" height="6" fill="#090d16" />
            <rect x="44" y="100" width="37" height="6" fill="#090d16" />
            <rect x="44" y="115" width="37" height="6" fill="#090d16" />
            
            <!-- Flashing server LEDs -->
            <circle class="pulsate-node" cx="50" cy="58" r="2.5" fill="#00f2fe" />
            <circle class="pulsate-node" cx="58" cy="58" r="2.5" fill="#00ffcc" style="animation-delay: 0.5s" />
            <circle class="pulsate-node" cx="50" cy="73" r="2.5" fill="#00ffcc" style="animation-delay: 0.8s" />
            <circle class="pulsate-node" cx="50" cy="88" r="2.5" fill="#00f2fe" style="animation-delay: 0.3s" />
            <circle class="pulsate-node" cx="50" cy="103" r="2.5" fill="#00ffcc" style="animation-delay: 1.1s" />
            <circle class="pulsate-node" cx="58" cy="103" r="2.5" fill="#00f2fe" style="animation-delay: 0.6s" />
            
            <!-- Server rack 2 -->
            <rect x="95" y="45" width="45" height="95" fill="#151922" stroke="hsl(220, 20%, 30%)" stroke-width="1.5" rx="3" />
            <rect x="99" y="55" width="37" height="6" fill="#090d16" />
            <rect x="99" y="70" width="37" height="6" fill="#090d16" />
            <rect x="99" y="85" width="37" height="6" fill="#090d16" />
            <rect x="99" y="100" width="37" height="6" fill="#090d16" />
            <rect x="99" y="115" width="37" height="6" fill="#090d16" />
            
            <!-- Server 2 LEDs -->
            <circle class="pulsate-node" cx="105" cy="58" r="2.5" fill="#00ffcc" style="animation-delay: 0.4s" />
            <circle class="pulsate-node" cx="105" cy="73" r="2.5" fill="#00f2fe" style="animation-delay: 0.9s" />
            <circle class="pulsate-node" cx="113" cy="73" r="2.5" fill="#00ffcc" style="animation-delay: 0.2s" />
            <circle class="pulsate-node" cx="105" cy="88" r="2.5" fill="#00ffcc" style="animation-delay: 0.7s" />
            <circle class="pulsate-node" cx="105" cy="115" r="2.5" fill="#00f2fe" style="animation-delay: 1.3s" />
            
            <!-- PC Desktop Monitor -->
            <rect x="220" y="40" width="130" height="85" fill="#1d2432" stroke="hsl(220, 15%, 28%)" stroke-width="2.5" rx="6" />
            <rect x="225" y="45" width="120" height="70" fill="#0c1017" rx="3" />
            
            <!-- Stand -->
            <rect x="275" y="125" width="20" height="15" fill="hsl(220, 15%, 28%)" />
            <ellipse cx="285" cy="140" rx="25" ry="4" fill="hsl(220, 15%, 28%)" />
            
            <!-- Cyber Code Lines on screen -->
            <rect x="235" y="55" width="40" height="5" fill="hsl(190, 100%, 50%)" opacity="0.8" rx="1" />
            <rect x="235" y="66" width="70" height="5" fill="hsl(280, 100%, 65%)" opacity="0.8" rx="1" />
            <rect x="235" y="77" width="55" height="5" fill="hsl(140, 80%, 45%)" opacity="0.8" rx="1" />
            <rect x="250" y="88" width="60" height="5" fill="#cbd5e0" opacity="0.9" rx="1" />
            <rect x="250" y="99" width="30" height="5" fill="hsl(190, 100%, 50%)" opacity="0.8" rx="1" />
        `;
    } else if (gameState.currentEra === 3) {
        // --- ERA 3: FUTURISTIC AI CORE MATRIX ---
        container.innerHTML = `
            <!-- Orbiting data paths -->
            <ellipse cx="200" cy="70" rx="130" ry="40" fill="none" stroke="rgba(0, 242, 254, 0.08)" stroke-width="2" transform="rotate(-15, 200, 70)" />
            <ellipse cx="200" cy="70" rx="100" ry="30" fill="none" stroke="rgba(138, 43, 226, 0.08)" stroke-width="2" transform="rotate(25, 200, 70)" />
            
            <!-- Central floating AI Brain/Core -->
            <g>
                <!-- Outer glow rings -->
                <circle cx="200" cy="70" r="30" fill="none" stroke="hsl(190, 100%, 50%)" stroke-width="1.5" stroke-dasharray="6, 4" class="spin" filter="url(#glow-blue)" />
                <circle cx="200" cy="70" r="22" fill="none" stroke="hsl(280, 100%, 65%)" stroke-width="2" stroke-dasharray="12, 6" class="spin-reverse" filter="url(#glow-purple)" />
                
                <!-- Core center -->
                <circle class="pulsate-node" cx="200" cy="70" r="14" fill="url(#sky-grad)" stroke="#fff" stroke-width="1.5" style="animation-duration: 1.2s" />
            </g>
            
            <!-- Orbiting data packets -->
            <circle cx="95" cy="45" r="5" fill="hsl(190, 100%, 50%)" filter="url(#glow-blue)" class="smoke-cloud" />
            <circle cx="305" cy="95" r="5" fill="hsl(280, 100%, 65%)" filter="url(#glow-purple)" class="smoke-cloud" style="animation-delay: 1s" />
            <circle cx="120" cy="98" r="4" fill="hsl(140, 80%, 45%)" filter="url(#glow-blue)" class="smoke-cloud" style="animation-delay: 0.5s" />
            <circle cx="280" cy="40" r="4.5" fill="#fff" filter="url(#glow-purple)" class="smoke-cloud" style="animation-delay: 1.5s" />
            
            <!-- Connection nodes and network links -->
            <line x1="200" y1="70" x2="95" y2="45" stroke="rgba(0, 242, 254, 0.15)" stroke-width="1.5" />
            <line x1="200" y1="70" x2="305" y2="95" stroke="rgba(138, 43, 226, 0.15)" stroke-width="1.5" />
            <line x1="200" y1="70" x2="120" y2="98" stroke="rgba(0, 242, 254, 0.1)" stroke-width="1.5" />
            <line x1="200" y1="70" x2="280" y2="40" stroke="rgba(138, 43, 226, 0.1)" stroke-width="1.5" />
            
            <text x="200" y="125" font-family="'Montserrat', sans-serif" font-weight="900" font-size="10" fill="hsl(190, 100%, 50%)" text-anchor="middle" letter-spacing="2">MẠNG TRÍ TUỆ NHÂN TẠO</text>
        `;
    }
}

// Victory Screen celebration
function triggerGlobalVictory() {
    // Open victory overlay popup
    document.getElementById("victory-modal").classList.remove("hidden");
    
    // Spawn simple confetti / particles on victory card
    const container = document.querySelector(".fireworks-container");
    container.innerHTML = "";
    
    for (let i = 0; i < 15; i++) {
        const p = document.createElement("div");
        p.className = "firework";
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        p.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(p);
    }
}

// --- 5. INTERFACE LAYOUT CONTROLLER ---

// Tab switching controller
function switchTab(tabId) {
    gameState.activeTab = tabId;
    
    // De-activate all tabs and btns
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    
    // Activate target
    document.getElementById(`tab-btn-${tabId}`).classList.add("active");
    document.getElementById(`tab-${tabId}`).classList.add("active");
}

// Timeline Menu sync
function unlockTimeline(eraIndex) {
    const item = document.getElementById(`time-era-${eraIndex}`);
    if (item) {
        item.classList.remove("locked");
        item.classList.add("unlocked");
        
        const badge = document.getElementById(`badge-era-${eraIndex}`);
        badge.innerText = "ĐÃ VƯỢT QUA ✔️";
        badge.className = "badge badge-unlocked";
    }
}

// Re-render UI labels and costs based on active Era
function renderUI() {
    const config = ERA_CONFIGS[gameState.currentEra];
    const prog = UPGRADE_PROGRESSION[gameState.currentEra];
    
    // Global text titles
    document.getElementById("era-name").innerText = config.name;
    document.getElementById("points-display").innerText = Math.floor(gameState.points);
    document.getElementById("income-display").innerText = `+${getAutoIncome()}/s tự động`;
    
    // Era progress bar
    const progressPercent = (gameState.currentEra === 1) ? 33 : (gameState.currentEra === 2 ? 66 : 100);
    document.getElementById("era-progress-fill").style.width = `${progressPercent}%`;
    
    // Combo badge visibility
    const comboDisplay = document.getElementById("rhythm-combo-display");
    if (comboDisplay) {
        if (rhythmCombo > 1) {
            comboDisplay.innerText = `COMBO x${rhythmCombo}`;
            comboDisplay.classList.remove("hidden");
        } else {
            comboDisplay.classList.add("hidden");
        }
    }
    
    // Instability bar
    document.getElementById("instability-fill").style.width = `${gameState.instability}%`;
    document.getElementById("instability-text").innerText = `${Math.floor(gameState.instability)}%`;
    
    // Upgrade Cards
    const categories = ["tools", "human", "resource"];
    categories.forEach(cat => {
        const lvl = gameState.upgrades[cat];
        const cost = getUpgradeCost(cat);
        
        // Dynamic labels based on upgrades database
        const emoji = config.upgradeEmojis[cat];
        let name = config.upgradeNames[cat];
        
        // Progression level titles
        if (prog[cat] && prog[cat][lvl]) {
            name = prog[cat][lvl];
        } else if (prog[cat] && lvl >= prog[cat].length) {
            // Keep maximum progression title for overflow levels
            name = prog[cat][prog[cat].length - 1] + ` (${lvl - prog[cat].length + 1})`;
        }
        
        document.getElementById(`upg-${cat}-emoji`).innerText = emoji;
        document.getElementById(`upg-${cat}-name`).innerText = name;
        document.getElementById(`upg-${cat}-effect`).innerText = config.upgradeEffects[cat];
        
        document.getElementById(`upg-${cat}-cost`).innerText = cost;
        document.getElementById(`upg-${cat}-lvl`).innerText = lvl;
        
        // Disabled upgrade if stuck or insufficient points
        const btn = document.getElementById(`btn-upg-${cat}`);
        if (gameState.points < cost || gameState.isStuck) {
            btn.disabled = true;
        } else {
            btn.disabled = false;
        }
    });
    
    // QHSX Pillars
    document.getElementById("qhsx-pillar-ownership").innerText = config.pillars.ownership;
    document.getElementById("qhsx-pillar-management").innerText = config.pillars.management;
    document.getElementById("qhsx-pillar-distribution").innerText = config.pillars.distribution;
}

// Reset/restart game handler
function restartGame() {
    gameState.points = 0;
    gameState.llsx_level = 1;
    gameState.qhsx_level = 1;
    gameState.conflict_index = 0;
    gameState.isStuck = false;
    gameState.instability = 0;
    gameState.consecutive_wrongs = 0;
    gameState.currentEra = 1;
    gameState.activeTab = 'llsx';
    gameState.upgrades.tools = 1;
    gameState.upgrades.human = 0;
    gameState.upgrades.resource = 0;
    
    // Lock all timeline records
    for (let i = 1; i <= 3; i++) {
        const item = document.getElementById(`time-era-${i}`);
        if (item) {
            item.className = "timeline-item locked";
            const badge = document.getElementById(`badge-era-${i}`);
            badge.innerText = "ĐANG KHÓA";
            badge.className = "badge badge-locked";
        }
    }
    
    // Close overlays
    document.getElementById("gameover-modal").classList.add("hidden");
    document.getElementById("victory-modal").classList.add("hidden");
    document.getElementById("quiz-modal").classList.add("hidden");
    
    // Re-render
    renderEraGraphics();
    switchTab('llsx');
    updateDialecticalState();
    
    // Reset rhythm variables on restart
    rhythmCombo = 0;
    rhythmMaxCombo = 0;
    beatTime = 0;
    keyLockoutTimer = 0;
    generateNewArrowSequence();
}

// Initialize game on load
window.addEventListener("DOMContentLoaded", () => {
    // Initial draw of canvas items
    renderEraGraphics();
    
    // Sync starting dialectic levels
    updateDialecticalState();
    
    // Auto-save loop (Local Storage integration)
    loadLocalSave();
    
    // Generate dynamic arrow sequence
    generateNewArrowSequence();
    
    // Kick off Productivity Rhythm Cycle loop
    requestAnimationFrame(updateRhythmCycle);
    
    // Start Idle Income Game ticks (every 1 second)
    setInterval(() => {
        if (!gameState.isStuck) {
            const income = getAutoIncome();
            if (income > 0) {
                gameState.points += income;
                renderUI();
            }
        }
    }, 1000);
    
    // Quick auto-saver loop (every 10 seconds)
    setInterval(() => {
        saveLocalProgress();
    }, 10000);
});

// --- 6. AUTO-SAVE & DATA PERSISTENCE ---

function saveLocalProgress() {
    try {
        localStorage.setItem("social_evolution_save", JSON.stringify(gameState));
    } catch (e) {
        console.error("Auto-save failed: ", e);
    }
}

function loadLocalSave() {
    try {
        const saved = localStorage.getItem("social_evolution_save");
        if (saved) {
            const data = JSON.parse(saved);
            
            // Re-apply states
            gameState.points = data.points || 0;
            gameState.llsx_level = data.llsx_level || 1;
            gameState.qhsx_level = data.qhsx_level || 1;
            gameState.conflict_index = data.conflict_index || 0;
            gameState.isStuck = data.isStuck || false;
            gameState.instability = data.instability || 0;
            gameState.consecutive_wrongs = data.consecutive_wrongs || 0;
            gameState.currentEra = data.currentEra || 1;
            gameState.upgrades = data.upgrades || { tools: 1, human: 0, resource: 0 };
            
            // Sync Timeline menu based on current era
            for (let i = 1; i < gameState.currentEra; i++) {
                unlockTimeline(i);
            }
            
            // Re-draw era graphics and sync states
            renderEraGraphics();
            updateDialecticalState();
        }
    } catch (e) {
        console.error("Load save failed: ", e);
    }
}
