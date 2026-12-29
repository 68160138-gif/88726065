function totalPrice(prices) {
    // แก้จาก const เป็น let เพราะต้องมีการเปลี่ยนค่า sum ในลูป
    let sum = 0;
    // แก้จาก i <= prices.length เป็น i < prices.length
    for (let i = 0; i < prices.length; i++) {
        // ใช้ Number() แปลงค่าเป็นตัวเลขก่อนบวก 
        sum = sum + Number(prices[i]);
    }
    return sum;
}

console.log(totalPrice([120, 80, 50]));       // ต้องได้ 250
console.log(totalPrice(["120", "80", "50"])); // ต้องได้ 250