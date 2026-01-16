export default class Staff {
    constructor(username, name, email, password, date, salary, role, worktime) {
        this.username = username;
        this.name = name;
        this.email = email;
        this.password = password;
        this.date = date;
        this.salary = salary;
        this.role = role;
        this.worktime = worktime;
    }

    totalSalary() {
        if (this.role === "Sếp") {
            this.total = this.salary * 3;
        } else if (this.role === "Trưởng phòng") {
            this.total = this.salary * 2;
        } else {
            this.total = this.salary;
        }
    }

    rankingStaff() {
        if (this.worktime >= 192) {
            this.ranking = "Nhân viên xuất sắc";
        } else if (this.worktime >= 176 && this.worktime <= 192) {
            this.ranking = "Nhân viên giỏi";
        } else if (this.worktime >= 160 && this.worktime <= 176) {
            this.ranking = "Nhân viên khá";
        } else {
            this.ranking = "Nhân viên trung bình";
        }
    }

}