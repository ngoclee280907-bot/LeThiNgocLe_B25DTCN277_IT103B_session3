let totalFeedback = 0;
let severeComplaintCount = 0;
let mediumComplaintCount = 0;
let lightComplaintCount = 0;
let suggestionCount = 0;
let positiveFeedbackCount = 0;

while (true) {
    let request = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

    if (request === null || request.toLowerCase() === "không") {
        break;
    }

    if (request.toLowerCase() === "có") {
        let readerName = prompt("Nhập tên bạn đọc:");
        while (readerName === null || readerName.trim() === "") {
            readerName = prompt("Tên bạn đọc không được để trống. Vui lòng nhập lại:");
        }
        if (readerName === null) break;

        let cardId = prompt("Nhập mã thẻ bạn đọc (nếu có, có thể để trống):");
        if (cardId === null) break;

        let typeInput = prompt("Loại phản hồi:\n1 - Phàn nàn / Khiếu nại\n2 - Đề xuất cải thiện\n3 - Phản hồi tích cực");
        let feedbackType = parseInt(typeInput);
        if (typeInput === null) break;

        let severity = 0;
        if (feedbackType === 1) {
            let severityInput = prompt("Mức độ nghiêm trọng:\n1 - Nhẹ\n2 - Trung bình\n3 - Nghiêm trọng");
            severity = parseInt(severityInput);
            if (severityInput === null) break;
        }

        let content = prompt("Nhập nội dung ngắn gọn:");
        if (content === null) break;

        console.log(`Bạn đọc: ${readerName} | Loại: ${feedbackType}`);

        if (feedbackType === 1 && severity === 3) {
            console.log("-> Chuyển ngay lãnh đạo xử lý - Khiếu nại nghiêm trọng");
            severeComplaintCount++;
        } else if (feedbackType === 1 && severity === 2) {
            console.log("-> Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            mediumComplaintCount++;
        } else if (feedbackType === 1 && severity === 1) {
            console.log("-> Xử lý ngay tại quầy - Khiếu nại nhẹ");
            lightComplaintCount++;
        } else if (feedbackType === 2) {
            console.log("-> Cảm ơn! Đề xuất đã được ghi nhận");
            suggestionCount++;
        } else if (feedbackType === 3) {
            console.log("-> Cảm ơn bạn đã phản hồi tích cực!");
            positiveFeedbackCount++;
        }

        totalFeedback++;
    }
}

console.log("------------------------------");
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log(`Tổng số phản hồi/khiếu nại đã xử lý: ${totalFeedback}`);
console.log(`Số khiếu nại nghiêm trọng (mức 3): ${severeComplaintCount}`);
console.log(`Số khiếu nại trung bình (mức 2): ${mediumComplaintCount}`);
console.log(`Số khiếu nại nhẹ (mức 1): ${lightComplaintCount}`);
console.log(`Số đề xuất cải thiện: ${suggestionCount}`);
console.log(`Số phản hồi tích cực: ${positiveFeedbackCount}`);