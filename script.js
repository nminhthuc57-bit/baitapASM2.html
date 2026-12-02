let data = JSON.parse(localStorage.getItem("notes")) || [];

// 1. Lưu ghi chú
function save() {
    localStorage.setItem("notes", JSON.stringify(data));
}

// 2. Thêm ghi chú
function addNote() {

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title.trim() === "" || content.trim() === "") {
        alert("Vui lòng nhập đầy đủ!");
        return;
    }

    data.push({
        title: title,
        content: content
    });

    save();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    showNotes();
}

// 3. Hiển thị ghi chú
function showNotes() {

    let search = document.getElementById("search").value.toLowerCase();

    let html = "";

    data.forEach((note, index) => {

        if (note.title.toLowerCase().includes(search) ||
            note.content.toLowerCase().includes(search)) {

            html += `
            <div class="note">
                <h3>${escapeHTML(note.title)}</h3>
                <p>${escapeHTML(note.content)}</p>

                <button onclick="editNote(${index})">Sửa</button>

                <button onclick="deleteNote(${index})">Xóa</button>
            </div>
            `;
        }
    });

    document.getElementById("notes").innerHTML = html;
}

// 4. Sửa ghi chú
function editNote(index) {

    let title = prompt("Nhập tiêu đề mới:", data[index].title);

    if (title === null) return;

    let content = prompt("Nhập nội dung mới:", data[index].content);

    if (content === null) return;

    if (title.trim() === "" || content.trim() === "") {
        alert("Không được để trống!");
        return;
    }

    data[index].title = title;
    data[index].content = content;

    save();
    showNotes();
}

// 5. Xóa ghi chú
function deleteNote(index) {

    if (confirm("Bạn có chắc muốn xóa?")) {

        data.splice(index, 1);

        save();
        showNotes();
    }
}

// 6. Bảo vệ nội dung nhập vào
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 7. Chạy ứng dụng
showNotes();