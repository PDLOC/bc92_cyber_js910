export default class Validation {
    checkEmpty(value, divId, mess) {
        if (value === "") {
            document.getElementById(divId).innerHTML = mess;
            document.getElementById(divId).style.display = "block";
            return false;
        }

        document.getElementById(divId).innerHTML = "";
        document.getElementById(divId).style.display = "none";
        return true;
    }

    checkUsername(value, divId, mess) {
        const pattern = /^[0-9]+$/;
        if (value.match(pattern)) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkLength(value, divId, mess, min, max) {
        if (value.trim().length >= min && value.trim().length <= max) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkName(value, divId, mess) {
        const pattern = "^[a-zA-Z_ÀÁÂÃÈÉÊẾÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶ" + "ẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợ" + "ụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\\s]+$";
        if (value.match(pattern)) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkEmail(value, divId, mess) {
        const pattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (value.match(pattern)) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkPass(value, divId, mess) {
        const pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{0,}$/;
        if (value.match(pattern)) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }


    checkOption(idSelect, divId, mess) {
        const element = document.getElementById(idSelect);
        if (element.selectedIndex !== 0) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkMinMax(value, divId, mess, min, max) {
        if (value >= min && value <= max) {
            document.getElementById(divId).innerHTML = "";
            document.getElementById(divId).style.display = "none";
            return true;
        }
        document.getElementById(divId).innerHTML = mess;
        document.getElementById(divId).style.display = "block";
        return false;
    }

    checkExist(value, divId, mess, arr) {
        let isExist = false;
        for (let i = 0; i < arr.length; i++) {
            const staff = arr[i];
            if (staff.username === value) {
                isExist = true;
                break;
            }
        }
        if (isExist) {
            document.getElementById(divId).innerHTML = mess;
            document.getElementById(divId).style.display = "block";
            return false;
        }
        document.getElementById(divId).innerHTML = "";
        document.getElementById(divId).style.display = "none";
        return true;
    }

}