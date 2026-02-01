let totalChecked = 0;
let missingCount = 0;
let outOfStockCount = 0;
let highStockCount = 0;
let normalStockCount = 0;

while (true) {
    let continueCheck = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

    if (continueCheck === null || continueCheck.toLowerCase() === "không") {
        break;
    }

    if (continueCheck.toLowerCase() === "có") {
        let bookCode = prompt("Nhập mã sách:");
        while (bookCode === null || bookCode.trim() === "") {
            bookCode = prompt("Mã sách không được để trống. Vui lòng nhập lại:");
        }
        if (bookCode === null) break;

        let bookTitle = prompt("Nhập tên sách:");
        if (bookTitle === null) break;

        let stockInput = prompt("Nhập số lượng thực tế:");
        let quantity = parseInt(stockInput);
        while (isNaN(quantity) || quantity < 0) {
            stockInput = prompt("Số lượng không hợp lệ (phải >= 0). Nhập lại:");
            if (stockInput === null) break;
            quantity = parseInt(stockInput);
        }
        if (stockInput === null) break;

        let statusInput = prompt("Chọn tình trạng sách:\n1 - Bình thường\n2 - Mất");
        let status = parseInt(statusInput);
        while (status !== 1 && status !== 2) {
            statusInput = prompt("Chỉ nhập 1 hoặc 2. Vui lòng chọn lại:");
            if (statusInput === null) break;
            status = parseInt(statusInput);
        }
        if (statusInput === null) break;

        console.log(`Kiểm kê: [${bookCode}] ${bookTitle} | Số lượng: ${quantity}`);

        if (status === 2) {
            console.log("Phân loại: Sách mất");
            missingCount++;
        } else if (quantity === 0) {
            console.log("Phân loại: Sách hết (vẫn còn trong hệ thống)");
            outOfStockCount++;
        } else if (quantity >= 10) {
            console.log("Phân loại: Sách tồn kho nhiều");
            highStockCount++;
        } else {
            console.log("Phân loại: Sách tồn kho bình thường");
            normalStockCount++;
        }

        totalChecked++;
    }
}

console.log("------------------------------");
console.log("BÁO CÁO KIỂM KÊ:");
console.log(`Tổng số sách đã kiểm kê: ${totalChecked} cuốn`);
console.log(`Số sách mất: ${missingCount} cuốn`);
console.log(`Số sách hết hàng: ${outOfStockCount} cuốn`);
console.log(`Số sách tồn kho nhiều: ${highStockCount} cuốn`);
console.log(`Số sách tồn kho bình thường: ${normalStockCount} cuốn`);