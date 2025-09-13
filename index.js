function hienThiThongTin(ten, tuoi) {
    console.log(`Tên: ${ten}, Tuổi: ${tuoi}`);
}

hienThiThongTin("Hân", 22);
// Hàm hiển thị tên và tuổi
function hienThiThongTin(ten, tuoi) {
    console.log(`Tên: ${ten}, Tuổi: ${tuoi}`);
}

// Hàm tính tuổi từ năm sinh
function tinhTuoi(namSinh) {
    const namHienTai = new Date().getFullYear();
    return namHienTai - namSinh;
}

// Sử dụng readline-sync để nhập dữ liệu
const readlineSync = require('readline-sync');

const ten = readlineSync.question("Nhập tên: ");
const namSinh = readlineSync.questionInt("Nhập năm sinh: ");

const tuoi = tinhTuoi(namSinh);
hienThiThongTin(ten, tuoi);













