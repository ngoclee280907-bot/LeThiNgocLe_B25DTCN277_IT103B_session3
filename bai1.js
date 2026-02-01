let totalInput = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

while (isNaN(totalInput) || totalInput <= 0) {
    totalInput = parseInt(prompt("Vui lòng nhập một số nguyên dương:"));
}

let count = 0;

for (let i = 1; i <= totalInput; i++) {
    console.log(`--- Lượt mượn thứ ${i} ---`);
    
    let borrowerName = prompt(`Nhập tên người mượn (Lượt ${i}):`);
    let bookTitle = prompt(`Nhập tên sách (Lượt ${i}):`);
    let duration = parseInt(prompt(`Nhập số ngày mượn (1-30):`));

    while (isNaN(duration) || duration < 1 || duration > 30) {
        duration = parseInt(prompt(`Số ngày không hợp lệ. Vui lòng nhập lại (1-30):`));
    }

    if (duration > 14) {
        console.log("Người mượn:", borrowerName);
        console.log("Sách:", bookTitle);
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Người mượn:", borrowerName);
        console.log("Sách:", bookTitle);
        console.log("Mượn thành công");
    }
    
    count++;
}

console.log("------------------------------");
console.log("Tổng số lượt mượn trong ngày:", count);