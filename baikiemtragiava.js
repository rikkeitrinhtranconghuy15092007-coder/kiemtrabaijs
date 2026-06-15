// ====================== CÂU 1 ======================
console.log("=== CÂU 1 ===");

/*
Nhận định: Sai
Lý do: Biến i khai báo bằng var có phạm vi function scope (toàn cục trong hàm). 
setTimeout là bất đồng bộ nên khi các callback chạy, i đã = 3.
*/

for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 100);
}

// ====================== CÂU 2 ======================
console.log("\n=== CÂU 2 ===");

/*
Nhận định: Sai
Lý do: .map() luôn trả về mảng có độ dài bằng mảng gốc. 
Nếu dùng if bên trong map sẽ sinh ra undefined.
*/

const users = [
    { id: 1, role: 'admin', active: true },
    { id: 2, role: 'user', active: false },
    { id: 3, role: 'admin', active: true }
];

const adminIds = users
    .filter(user => user.role === 'admin' && user.active)
    .map(user => user.id);

console.log("Mảng ID Admin:", adminIds); // [1, 3]

// ====================== CÂU 3 ======================
console.log("\n=== CÂU 3 ===");

/*
Nhận định: Sai
Lý do: Spread Operator (...) chỉ thực hiện Shallow Copy.
Với mảng/object lồng nhau chỉ copy reference.
*/

const state = { 
    user: 'Admin', 
    privileges: ['read', 'write'] 
};

const newState = {
    ...state,
    privileges: [...state.privileges, 'delete']  // Deep copy mảng privileges
};

console.log("newState:", newState);
console.log("state.privileges (không bị mutate):", state.privileges);

// ====================== CÂU 5 ======================
console.log("\n=== CÂU 5 ===");

/*
Nhận định Yêu cầu 1: Sai
Lý do: Default parameter chỉ kích hoạt khi tham số là undefined hoặc không truyền.
Truyền null vẫn được coi là giá trị hợp lệ.
*/

function createOrderMessage(user, status = "pending", ...items) {
    // Xử lý trường hợp null hoặc undefined
    const currentStatus = (status == null) ? "pending" : status;

    if (items.length > 0) {
        return `Khách hàng ${user} có đơn hàng ${currentStatus} gồm các món: ${items.join(', ')}.`;
    }
    
    return `Khách hàng ${user} có đơn hàng ${currentStatus} nhưng giỏ hàng trống.`;
}

// Test
console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột"));
console.log(createOrderMessage("Lan", "completed"));
console.log(createOrderMessage("Hải", null, "Bàn phím cơ"));