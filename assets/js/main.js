import bootSaleMessages from "./messageboot.js";

const WEB_APP_SHEET = 'https://script.google.com/macros/s/AKfycbytEJ90leQ9eX-haAaetMbhmfWKAi-MZ3WWjtr6xo1igfDMHStO7QRNlkGcUDUuuitjOg/exec'
const form = document.getElementById('leadForm');
const toastEl = document.getElementById('savedToast');
const toast = new bootstrap.Toast(toastEl, { delay: 2600 });
let index = 0; // chỉ số hiện tại
const box = document.getElementById('boot-sale');
const errorsDisplay = document.querySelectorAll('.invalid-feedback')
const btnSubmitForm = document.getElementById('submitBtn')

form.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    let isValid = true
    const errors = {}
    errorsDisplay.forEach(error => error.classList.add('d-none'))
    const name = document.getElementById('name').value
    if(!name) {
        errors.name = 'Vui lòng nhập họ tên'
        isValid = false
    } else if(name.length < 2) {
        errors.name = 'Họ và tên phải có ít nhất 2 ký tự'
        isValid = false
    }

    const phone = document.getElementById('phone').value
    const phoneRegex = /^[0-9]{10,11}$/
    if(!phone) {
        errors.phone = 'Vui lòng nhập số điện thoại'
        isValid = false
    } else if(!phoneRegex.test(phone)) {
        errors.phone = 'Số điện thoại không hợp lệ (10-11 số)'
        isValid = false
    }

    // return
    if(!isValid) {
        for (let field in errors) {
            const print = document.getElementById(`${field}-error`)
            print.textContent = errors[field]
            print.classList.add('d-block')
            print.classList.remove('d-none')
        }
        return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('phone', phone)
    
    const data = new URLSearchParams(formData)
    btnSubmitForm.disabled = true
    btnSubmitForm.classList.add('disable')
    try {
        const response = await fetch(WEB_APP_SHEET, {method: 'POST', body: data})
        const text = await response.text()
        let json = {}; try { json = JSON.parse(text); } catch {}

        console.log(json)
        
        if(json.success) {
            form.reset()
            toastEl.classList.add('show');
            document.getElementById('toast-body-text').textContent = 'Đã nhận thông tin! Chúng tôi sẽ liên hệ sớm.'
        }  else {
            toastEl.classList.add('bg-danger','show');
            document.getElementById('toast-body-text').textContent = 'Có lỗi xảy ra! vui lòng nhập lại'
        }
        
    } catch (err) {
        toastEl.classList.add('bg-danger','show');
        document.getElementById('toast-body-text').textContent = 'Có lỗi xảy ra! vui lòng nhập lại'
    }
    finally {
        btnSubmitForm.disabled = false
        btnSubmitForm.classList.remove('disable')
    }
});

function showBootSale() {
    box.style.display = 'block';
    box.textContent = bootSaleMessages[index];
    index++;

    // Nếu hết mảng thì quay lại đầu
    if (index >= bootSaleMessages.length) index = 0;

    // Ẩn đi sau 4 giây
    setTimeout(() => {
        box.style.display = 'none';
    }, 4000);
}

setInterval(showBootSale, 6000);
setTimeout(showBootSale, 2000);