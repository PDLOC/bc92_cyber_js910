export default class StaffManager {
    constructor() {
        this.staffs = [];
    }

    addStaff(data) {
        this.staffs.push(data);
    }

    //delete
    deleteStaff(username) {
        const staffIndex = this.staffs.findIndex((staffs) => staffs.username === username);
        if (staffIndex !== -1) {
            this.staffs.splice(staffIndex, 1);
        }
    }

    //find staff
    getStaffbyId(username) {
        return this.staffs.find((staff) => staff.username === username);
    }

    // update Staff
    updateStaff(data) {
        const staffIndex = this.staffs.findIndex((staff) => staff.username === data.username);
        if (staffIndex !== -1) {
            this.staffs[staffIndex] = data;
        }
    }

    filterByRank(rank) {
        if (rank === "") {
            return this.staffs;
        }

        return this.staffs.filter((staff) => staff.ranking.toLowerCase().includes(rank.toLowerCase()));
    }

}