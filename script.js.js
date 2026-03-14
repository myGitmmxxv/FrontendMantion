// ตั้งค่า URL ของ API (เปลี่ยนเป็น URL จริงของคุณภายหลัง)
const API_BASE_URL = 'https://your-api-domain.com/api/v1';

// 1. ดึงข้อมูลหน้า Hero (Landing)
async function fetchLandingData() {
    try {
        const response = await fetch(`${API_BASE_URL}/landing`);
        const data = await response.json();

        // นำข้อมูลจาก API ไปใส่ใน HTML
        document.getElementById('hero-title').innerText = data.title;
        document.getElementById('hero-desc').innerText = data.description;
        // หาก API มีรูปภาพมาให้ด้วย:
        // document.querySelector('.hero-section').style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${data.image_url})`;
        
    } catch (error) {
        console.error('Error fetching landing data:', error);
    }
}

// 2. ดึงข้อมูลห้องพัก (Rooms) และทำ Loop สร้าง Card
async function fetchRoomsData() {
    try {
        const response = await fetch(`${API_BASE_URL}/rooms`);
        const rooms = await response.json();

        const gridContainer = document.getElementById('rooms');
        
        // ล้างข้อมูลเก่าออกก่อน (ถ้ามี)
        gridContainer.innerHTML = '';

        // วนลูปสร้างการ์ดจากข้อมูลที่ได้มา
        rooms.forEach(room => {
            const card = `
                <div class="room-card">
                    <div class="image-container">
                        <img src="${room.image_url}" alt="${room.name}">
                        <span class="price-tag">฿${room.price.toLocaleString()} / คืน</span>
                    </div>
                    <div class="content">
                        <h3>${room.name}</h3>
                        <div class="amenities">
                            ${room.amenities.map(item => `<span>${item}</span>`).join('')}
                        </div>
                        <button class="btn-select" onclick="goToBooking('${room.id}')">เลือกห้องนี้</button>
                    </div>
                </div>
            `;
            gridContainer.innerHTML += card;
        });

    } catch (error) {
        console.error('Error fetching rooms:', error);
        document.getElementById('rooms').innerHTML = '<p>ขออภัย ไม่สามารถดึงข้อมูลห้องพักได้ในขณะนี้</p>';
    }
}

// ฟังก์ชันจำลองการไปหน้าจอง
function goToBooking(roomId) {
    console.log('เลือกรหัสห้องพัก:', roomId);
    window.location.href = '#booking-section'; // หรือเปลี่ยนไปหน้า Booking
}

// เรียกใช้งานเมื่อหน้าเว็บโหลดเสร็จ
window.onload = () => {
    fetchLandingData();
    fetchRoomsData();
};

// ดึง Element ของ Form มาจัดการ
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // ป้องกันหน้าเว็บ Refresh

    // รวบรวมข้อมูลจาก Input
    const bookingData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value
    };

    const messageDiv = document.getElementById('form-message');
    messageDiv.innerText = 'กำลังส่งข้อมูล...';

    try {
        // จำลองการส่งข้อมูลไปหา Backend (POST)
        // const response = await fetch(`${API_BASE_URL}/booking`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(bookingData)
        // });

        // จำลองความสำเร็จเพื่อทดสอบ UI
        setTimeout(() => {
            messageDiv.style.color = '#4CAF50';
            messageDiv.innerText = 'จองเรียบร้อยแล้ว! เราจะติดต่อคุณกลับโดยเร็วที่สุด';
            bookingForm.reset(); // ล้างฟอร์ม
        }, 1500);

    } catch (error) {
        messageDiv.style.color = '#FF5252';
        messageDiv.innerText = 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง';
    }
});

// ในไฟล์ script.js
bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const bookingData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value
    };

    // ดูข้อมูลใน Console ของ Browser (กด F12 -> tab Console)
    console.log('กำลังจะส่งข้อมูลนี้ไปที่ API:', JSON.stringify(bookingData, null, 2));
    
    // ... ต่อด้วยคำสั่ง fetch
});