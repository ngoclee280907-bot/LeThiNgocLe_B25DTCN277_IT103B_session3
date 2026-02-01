let input = prompt("Hôm nay có bao nhiêu lượt trả sách?");

if (input !== null && input !== "") {
    let totalReturns = parseInt(input);

    while (isNaN(totalReturns) || totalReturns <= 0) {
        input = prompt("Vui lòng nhập một số nguyên dương:");
        if (input === null) break;
        totalReturns = parseInt(input);
    }

    if (input !== null) {
        let totalCount = 0;
        let lateCount = 0;

        for (let i = 1; i <= totalReturns; i++) {
            console.log(`--- Lượt trả thứ ${i} ---`);

            let borrowerName = prompt(`Nhập tên người trả (Lượt ${i}):`);
            if (borrowerName === null) break;

            let bookTitle = prompt(`Nhập tên sách (Lượt ${i}):`);
            if (bookTitle === null) break;

            let dayInput = prompt(`Nhập số ngày đã mượn thực tế:`);
            if (dayInput === null) break;
            let actualDays = parseInt(dayInput);

            while (isNaN(actualDays) || actualDays < 1) {
                dayInput = prompt(`Số ngày không hợp lệ (phải >= 1). Nhập lại:`);
                if (dayInput === null) break;
                actualDays = parseInt(dayInput);
            }

            if (dayInput === null) break;

            console.log("Người trả:", borrowerName);
            console.log("Tên sách:", bookTitle);
            console.log("Số ngày mượn:", actualDays);

            if (actualDays <= 14) {
                console.log("Tình trạng: Trả đúng hạn");
            } else if (actualDays >= 15 && actualDays <= 21) {
                console.log("Tình trạng: Trả muộn nhẹ");
                console.log("Xử lý: Phạt nhắc nhở");
                lateCount++;
            } else {
                console.log("Tình trạng: Quá hạn nghiêm trọng");
                console.log("Xử lý: Cần ghi biên bản phạt");
                lateCount++;
            }

            totalCount++;
        }

        console.log("------------------------------");
        console.log("THỐNG KÊ CHUNG:");
        console.log("Tổng số lượt trả sách:", totalCount);
        console.log("Số lượt trả muộn (≥ 15 ngày):", lateCount);
    }
}