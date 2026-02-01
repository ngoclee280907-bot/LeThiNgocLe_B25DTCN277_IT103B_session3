let successCount = 0;
let failCount = 0;

while (true) {
    let request = prompt("Có yêu cầu gia hạn mới không? (có/không)");

    if (request === null || request.toLowerCase() === "không") {
        break;
    }

    if (request.toLowerCase() === "có") {
        let borrowerName = prompt("Nhập tên bạn đọc:");
        let bookTitle = prompt("Nhập tên sách:");

        let currentDaysInput = prompt("Nhập số ngày đã mượn hiện tại:");
        let currentDays = parseInt(currentDaysInput);
        while (isNaN(currentDays) || currentDays < 1) {
            currentDaysInput = prompt("Số ngày không hợp lệ. Vui lòng nhập lại (>= 1):");
            if (currentDaysInput === null) break;
            currentDays = parseInt(currentDaysInput);
        }

        let extensionDaysInput = prompt("Nhập số ngày muốn gia hạn thêm:");
        let extensionDays = parseInt(extensionDaysInput);
        while (isNaN(extensionDays) || extensionDays < 1) {
            extensionDaysInput = prompt("Số ngày không hợp lệ. Vui lòng nhập lại (>= 1):");
            if (extensionDaysInput === null) break;
            extensionDays = parseInt(extensionDaysInput);
        }

        console.log(`Bạn đọc: ${borrowerName} | Sách: ${bookTitle}`);

        if (currentDays + extensionDays > 60) {
            console.log("Kết quả: Không được gia hạn");
            console.log("Thông báo: Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            failCount++;
        } else if (currentDays > 45) {
            console.log("Kết quả: Không được gia hạn");
            console.log("Thông báo: Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            failCount++;
        } else {
            console.log("Kết quả: Gia hạn thành công");
            console.log("Thông báo: Gia hạn thành công");
            successCount++;
        }
    }
}

console.log("------------------------------");
console.log("THỐNG KÊ CA LÀM VIỆC:");
console.log("Số lần gia hạn thành công:", successCount);
console.log("Số lần gia hạn không thành công:", failCount);
