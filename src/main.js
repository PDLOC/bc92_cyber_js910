import Staff from "./../models/Staff.js";
import StaffManager from "./../models/StaffManager.js";
import Validation from "./../models/validation.js";

const staffManager = new StaffManager();
const validation = new Validation();

const getInforStaff = (isAdd) => {
    const username = document.getElementById("tknv").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const date = document.getElementById("datepicker").value;
    const salary = document.getElementById("luongCB").value;
    const role = document.getElementById("chucvu").value;
    const time = document.getElementById("gioLam").value;

    let isValid = true;

    if (isAdd) {
        isValid &= validation.checkEmpty(username, "tbTKNV", "Vui lòng nhập tài khoản") && validation.checkUsername(username, "tbTKNV", "Vui lòng nhập ký tự số") && validation.checkLength(username, "tbTKNV", "Vui lòng nhập từ 4 đến 6 ký tự", 4, 6) && validation.checkExist(username, "tbTKNV", "Tài khoản đã tồn tại", staffManager.staffs);
    }
    isValid &= validation.checkEmpty(name, "tbTen", "Vui lòng nhập tên") && validation.checkName(name, "tbTen", "Vui lòng nhập chữ");
    isValid &= validation.checkEmpty(email, "tbEmail", "Vui lòng nhập email") && validation.checkEmail(email, "tbEmail", "Vui lòng nhập đúng định dạng Email");
    isValid &= validation.checkEmpty(password, "tbMatKhau", "Vui lòng nhập mật khẩu") && validation.checkPass(password, "tbMatKhau", "Vui lòng nhập đúng định dạng (1 ký tự số, 1 ký tự in hoa, 1 ký tự đặc biệt)") && validation.checkLength(password, "tbMatKhau", "Mật khẩu từ 6 - 10 ký tự", 6, 10);
    isValid &= validation.checkEmpty(date, "tbNgay", "Vui lòng nhập ngày");
    isValid &= validation.checkEmpty(salary, "tbLuongCB", "Vui lòng nhập lương") && validation.checkMinMax(salary, "tbLuongCB", "Vui lòng nhập khoảng lương từ 1.000.000 - 20.000.000", 1000000, 20000000);
    isValid &= validation.checkOption("chucvu", "tbChucVu", "Vui lòng chọn chức vụ");
    isValid &= validation.checkEmpty(time, "tbGiolam", "Vui lòng nhập giờ làm") && validation.checkMinMax(time, "tbGiolam", "Số giờ làm trong tháng từ 80 - 200 giờ", 80, 200);

    if (!isValid) return;

    const staff = new Staff(username, name, email, password, date, salary, role, time);
    staff.totalSalary();
    staff.rankingStaff();
    return staff;
}

const renderStaffList = (data) => {
    let content = ``;
    for (const staff of data) {
        content += /*html*/`
         <tr>
            <td>${staff.username}</td>
            <td>${staff.name}</td>
            <td>${staff.email}</td>
            <td>${staff.date}</td>
            <td>${staff.role}</td>
            <td>${staff.total}</td>
            <td>${staff.ranking}</td >
        <td>
            <button class="btn btn-info" data-toggle="modal" data-target="#myModal" onclick="handlEditStaff('${staff.username}')">Edit</button>
            <button class="btn btn-danger" onclick="handleDeleteStaff('${staff.username}')">Delete</button>
        </td>
        </tr >
    `;
    }
    document.getElementById("tableDanhSach").innerHTML = content;

}

document.getElementById("btnThem").onclick = () => {
    // reset form
    document.getElementById("tknv").disabled = false;
    document.getElementById("tknv").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("luongCB").value = "";
    document.getElementById("chucvu").selectedIndex = 0;
    document.getElementById("gioLam").value = "";
    document.getElementById("tbTKNV").innerHTML = "";

    document.getElementById("btnCapNhat").style.display = "none";
    document.getElementById("btnThemNV").style.display = "block";

}

document.getElementById("btnThemNV").onclick = function () {

    const staff = getInforStaff(true);

    if (!staff) return;

    staffManager.addStaff(staff);
    renderStaffList(staffManager.staffs);
    setLocal();

    document.getElementById("btnDong").click();
};



const handleDeleteStaff = (username) => {
    staffManager.deleteStaff(username);
    renderStaffList(staffManager.staffs);
    setLocal();
}
window.handleDeleteStaff = handleDeleteStaff;


const handlEditStaff = (username) => {
    document.getElementById("btnCapNhat").style.display = "block";
    document.getElementById("btnThemNV").style.display = "none";
    document.getElementById("tknv").disabled = true;

    const staff = staffManager.getStaffbyId(username);
    if (staff) {
        document.getElementById("tknv").value = staff.username;
        document.getElementById("name").value = staff.name;
        document.getElementById("email").value = staff.email;
        document.getElementById("password").value = staff.password;
        document.getElementById("datepicker").value = staff.date;
        document.getElementById("luongCB").value = staff.salary;
        document.getElementById("chucvu").value = staff.role;
        document.getElementById("gioLam").value = staff.worktime;
    }


}
window.handlEditStaff = handlEditStaff;

document.getElementById("btnCapNhat").onclick = () => {
    const staff = getInforStaff(false);

    staffManager.updateStaff(staff);

    renderStaffList(staffManager.staffs);

    setLocal();

    document.getElementById("btnDong").click();

}


const btnSearch = document.getElementById("btnTimNV");
btnSearch.addEventListener('click', () => {
    const search = document.getElementById("searchName").value;

    const searchStaff = staffManager.filterByRank(search);
    renderStaffList(searchStaff);
});


// Set local storage
const setLocal = () => {
    const stringify = JSON.stringify(staffManager.staffs);
    localStorage.setItem("staffs", stringify);
};

// Get local storage
const getLocal = () => {
    const data = localStorage.getItem("staffs");
    if (data) {
        const dataParse = JSON.parse(data);
        staffManager.staffs = dataParse;
        renderStaffList(staffManager.staffs);
    }
};
getLocal();















