let danhSach = JSON.parse(localStorage.getItem("employees")) || [];
let editId = null;

function formatDate(date) {
    let arr = date.split("-");
    return arr[2] + "/" + arr[1] + "/" + arr[0];
}

function render(ds = danhSach) {
    let tbody = document.getElementById("tableBody");
    let badge = document.getElementById("totalBadge");
    let count = document.getElementById("listCount");

    tbody.innerHTML = "";

    if (ds.length == 0) {
        tbody.innerHTML = "<tr><td colspan='6'>Chưa có nhân viên nào.</td></tr>";
        badge.innerText = "0 nhân viên";
        count.innerText = "0 kết quả";
        return;
    }

    for (let i = 0; i < ds.length; i++) {
        tbody.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td class="td-name">${ds[i].name}</td>
            <td>${ds[i].dob}</td>
            <td class="td-email">${ds[i].email}</td>
            <td>${ds[i].address}</td>
            <td>
                <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="sua(${ds[i].id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onclick="xoa(${ds[i].id})">✕ Xóa</button>
                </div>
            </td>
        </tr>
        `;
    }

    badge.innerText = ds.length + " nhân viên";
    count.innerText = ds.length + " kết quả";
}

function validate(name, dob, email) {
    if (name == "") {
        alert("Không được để trống tên");
        return false;
    }

    if (dob == "") {
        alert("Không được để trống ngày sinh");
        return false;
    }

    if (email == "") {
        alert("Không được để trống email");
        return false;
    }

    if (!email.includes("@")) {
        alert("Email không hợp lệ");
        return false;
    }

    return true;
}

document.getElementById("btnSubmit").onclick = function () {
    let name = document.getElementById("inputName").value;
    let dobRaw = document.getElementById("inputDob").value;
    let email = document.getElementById("inputEmail").value;
    let address = document.getElementById("inputAddress").value;

    if (!validate(name, dobRaw, email)) return;

    let dob = formatDate(dobRaw);

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].email == email && danhSach[i].id != editId) {
            alert("Email bị trùng!");
            return;
        }
    }

    if (editId != null) {
     
        for (let i = 0; i < danhSach.length; i++) {
            if (danhSach[i].id == editId) {
                danhSach[i].name = name;
                danhSach[i].dob = dob;
                danhSach[i].email = email;
                danhSach[i].address = address;
            }
        }
        alert("Cập nhật thành công");
        editId = null;
    } else {
      
        let id = danhSach.length + 1;

        let nv = {
            id: id,
            name: name,
            dob: dob,
            email: email,
            address: address
        };

        danhSach.push(nv);
        alert("Thêm thành công");
    }

    localStorage.setItem("employees", JSON.stringify(danhSach));

    resetForm();
    render();
};

function sua(id) {
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].id == id) {
            document.getElementById("inputName").value = danhSach[i].name;
            let d = danhSach[i].dob.split("/");
            document.getElementById("inputDob").value =
                d[2] + "-" + d[1] + "-" + d[0];

            document.getElementById("inputEmail").value = danhSach[i].email;
            document.getElementById("inputAddress").value = danhSach[i].address;

            editId = id;
        }
    }

    document.getElementById("formTitle").innerText = "Cập nhật nhân viên";
    document.getElementById("btnSubmit").innerText = "Lưu thay đổi";
}

function xoa(id) {
    let check = confirm("Bạn có chắc muốn xóa không?");
    if (!check) return;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].id == id) {
            danhSach.splice(i, 1);
            break;
        }
    }

    localStorage.setItem("employees", JSON.stringify(danhSach));
    alert("Xóa thành công");

    render();
}

function resetForm() {
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";

    document.getElementById("formTitle").innerText = "Thêm nhân viên mới";
    document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
}
