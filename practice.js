let loginAttempts = 0;
let isAuthenticated = false;

while (loginAttempts < 3) {
    let password = prompt("Vui lòng nhập mật khẩu hệ thống:");
    if (password === "admin123") {
        console.log("Đăng nhập thành công");
        isAuthenticated = true;
        break;
    } else {
        loginAttempts++;
        alert(`Sai mật khẩu! Bạn còn ${3 - loginAttempts} lần thử.`);
    }
}

if (!isAuthenticated) {
    console.log("Hệ thống bị khóa");
} else {
    while (true) {
        let menuChoice = prompt(
            "CHỌN CHỨC NĂNG:\n" +
            "1. Nhập lô sách mới\n" +
            "2. Vẽ sơ đồ kệ sách\n" +
            "3. Thoát"
        );

        if (menuChoice === "1") {
            let bookQuantity = parseInt(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
            let totalValue = 0;

            for (let i = 1; i <= bookQuantity; i++) {
                let price = parseFloat(prompt(`Nhập giá tiền cuốn sách thứ ${i}:`));

                if (isNaN(price) || price <= 0) {
                    console.log(`Lỗi: Giá tiền cuốn thứ ${i} không hợp lệ, đã bỏ qua.`);
                    continue;
                }

                totalValue += price;
            }
            console.log(`Tổng giá trị nhập kho đợt này là: ${totalValue}`);

        } else if (menuChoice === "2") {
            
            for (let zone = 1; zone <= 3; zone++) {
                for (let shelf = 1; shelf <= 5; shelf++) {
                    if (zone === 2 && shelf === 3) {
                        console.log(`Khu vực ${zone} - Kệ ${shelf} (Đang sửa chữa)`);
                        continue;
                    }
                    console.log(`Khu vực ${zone} - Kệ ${shelf}`);
                }
            }

        } else if (menuChoice === "3" || menuChoice === null) {
            console.log("Hẹn gặp lại!");
            break;
        } else {
            alert("Lựa chọn không hợp lệ, vui lòng chọn lại!");
        }
    }
}