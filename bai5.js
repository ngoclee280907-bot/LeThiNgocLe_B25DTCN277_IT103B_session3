let totalProcessed = 0;
let successCount = 0;
let deniedCount = 0;
let pendingCount = 0;

while (true) {
    let request = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

    if (request === null || request.toLowerCase() === "không") {
        break;
    }

    if (request.toLowerCase() === "có") {
        let borrowerName = prompt("Nhập tên bạn đọc:");
        if (borrowerName === null) break;

        let bookCode = prompt("Nhập mã sách muốn đặt trước:");
        if (bookCode === null) break;

        let bookTitle = prompt("Nhập tên sách:");
        if (bookTitle === null) break;

        let waitInput = prompt("Số ngày dự kiến chờ (≥ 1):");
        let waitingDays = parseInt(waitInput);
        while (isNaN(waitingDays) || waitingDays < 1) {
            waitInput = prompt("Số ngày không hợp lệ. Nhập lại (≥ 1):");
            if (waitInput === null) break;
            waitingDays = parseInt(waitInput);
        }
        if (waitInput === null) break;

        let priorityInput = prompt("Mức độ ưu tiên:\n1 - Sinh viên\n2 - Giảng viên/NCS\n3 - Nhân viên/Đặc cách");
        let priority = parseInt(priorityInput);
        while (isNaN(priority) || priority < 1 || priority > 3) {
            priorityInput = prompt("Chỉ nhập 1, 2 hoặc 3. Nhập lại:");
            if (priorityInput === null) break;
            priority = parseInt(priorityInput);
        }
        if (priorityInput === null) break;

        console.log(`Yêu cầu: ${borrowerName} | Mã sách: ${bookCode}`);

        if (waitingDays > 45) {
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            deniedCount++;
        } else if (priority === 3) {
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            successCount++;
        } else if (priority === 2 && waitingDays <= 30) {
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            successCount++;
        } else if (priority === 1 && waitingDays <= 21) {
            console.log("Đặt trước thành công");
            successCount++;
        } else {
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            pendingCount++;
        }

        totalProcessed++;
    }
}

console.log("------------------------------");
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log(`Tổng số yêu cầu đã xử lý: ${totalProcessed}`);
console.log(`Số yêu cầu được đặt trước thành công: ${successCount}`);
console.log(`Số yêu cầu bị từ chối: ${deniedCount}`);
console.log(`Số yêu cầu chờ xét duyệt: ${pendingCount}`);