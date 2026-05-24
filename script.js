// جافا سكريبت خاص بملف الرئيسي

document.addEventListener('DOMContentLoaded', () => {
    // 1. تأثير الظهور التدريجي للمحتوى
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transition = 'opacity 1.5s ease-in-out';
    
    setTimeout(() => {
        content.style.opacity = '1';
    }, 200);

    // 2. تأثير الكتابة الآلي للنص
    const textElement = document.querySelector('.content p');
    const text = textElement.innerHTML;
    textElement.innerHTML = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            textElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // سرعة الكتابة
        }
    }
    
    setTimeout(typeWriter, 1000); // يبدأ الكتابة بعد ثانية من التحميل

    // 3. إضافة تأثير عند الضغط على الأزرار
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
});

// javascrip about us:

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    // 1. تأثير الظهور التدريجي للكروت (واحد تلو الآخر)
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 * index); // تأخير زمني بين كل كرت وآخر
    });

    // 2. تأثير الـ Tilt (التحريك عند مرور الماوس)
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
});

// javascript page-2:

document.addEventListener('DOMContentLoaded', () => {
    // 1. تغيير لون الهيدر عند التمرير (Scroll Effect)
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(20, 27, 83, 0.95)'; // لون داكن شفاف
            header.style.height = '60px';
        } else {
            header.style.backgroundColor = 'gray';
            header.style.height = '70px';
        }
    });

    // 2. استبدال الـ alert برسائل تظهر داخل الصفحة (Toast Logic)
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.removeAttribute('onclick'); // إزالة الـ alert القديم
        link.addEventListener('click', (e) => {
            const message = e.target.innerText;
            showNotification(`مرحباً بك! أنت تتوجه الآن إلى: ${message}`);
        });
    });

    function showNotification(msg) {
        const toast = document.createElement('div');
        toast.innerText = msg;
        toast.style.cssText = `
            position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
            background: #61f7ff; color: #141b53; padding: 10px 20px;
            border-radius: 50px; z-index: 1000; font-weight: bold;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.5s;
        `;
        document.body.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500); }, 3000);
    }

    // 3. عداد الأرقام (اختياري - يعطي انطباع بالضخامة)
    // يمكن تفعيله إذا أضفت أرقاماً مثل "عدد الطلاب" أو "عدد الكورسات"
});

// javascript loing:

// 1. وظيفة إظهار وإخفاء كلمة المرور
function togglePassword() {
    const passwordField = document.getElementById('passwordField');
    const eyeIcon = document.querySelector('.eye-icon');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.innerText = '🔒'; 
    } else {
        passwordField.type = 'password';
    }
}

// 2. التحقق من البيانات قبل الانتقال (Cybersecurity Hint)
document.getElementById('linker').addEventListener('click', function(e) {
    const email = document.querySelector('input[type="email"]').value;
    const pass = document.getElementById('passwordField').value;

    if (email === "" || pass === "") {
        e.preventDefault(); // منع الانتقال
        alert("الرجاء إدخال البيانات كاملة");
    } else {
        // يمكنك هنا إضافة منطق التحقق البسيط
        console.log("جاري تسجيل الدخول لـ: " + email);
    }
});

// javascript data-ai:

// كود للتعامل مع القوائم المنسدلة في الجوال
document.querySelectorAll('.dropdown').forEach(dropdown => {
    dropdown.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const content = this.querySelector('.dropdown-content');
            // إغلاق أي قائمة أخرى مفتوحة
            document.querySelectorAll('.dropdown-content').forEach(other => {
                if (other !== content) other.style.display = 'none';
            });
            // تبديل حالة القائمة الحالية
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        }
    });
});

// javascript game-ap:

// غلق القوائم المنسدلة عند النقر خارجها
window.onclick = function(event) {
  if (!event.target.matches('.link-btn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.style.display === 'block') {
        openDropdown.style.display = 'none';
      }
    }
  }
}

// javascript java-c:

document.addEventListener('DOMContentLoaded', () => {
    // 1. معالجة القوائم المنسدلة عند النقر (خاصة للجوال)
    const buttons = document.querySelectorAll('.btn, .link-btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // منع الانتقال إذا كان الزر داخل رابط أو يسبب تحديث للصفحة
            e.stopPropagation();

            // العثور على القائمة المنسدلة التابعة لهذا الزر
            const dropdownContent = this.nextElementSibling;

            // إغلاق أي قائمة أخرى مفتوحة
            document.querySelectorAll('.dropdown-content').forEach(content => {
                if (content !== dropdownContent) {
                    content.style.display = 'none';
                }
            });

            // تبديل حالة القائمة الحالية (إظهار/إخفاء)
            if (dropdownContent.style.display === 'block') {
                dropdownContent.style.display = 'none';
            } else {
                dropdownContent.style.display = 'block';
            }
        });
    });

    // 2. إغلاق القوائم المنسدلة عند النقر في أي مكان آخر في الصفحة
    window.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-content').forEach(content => {
            content.style.display = 'none';
        });
    });

    // 3. إضافة تأثير ظهور تدريجي (Animation) عند تحميل الصفحة
    const sections = document.querySelectorAll('.section, .head-main');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.5s ease-out';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});

// javascript web:

document.addEventListener('DOMContentLoaded', () => {
    // تحديد أزرار صفحة الويب فقط
    const webButtons = document.querySelectorAll('.btn-link');

    webButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // منع إغلاق القائمة عند النقر على الزر نفسه
            e.stopPropagation();

            // الوصول للقائمة المنسدلة الخاصة بهذا الزر
            const dropdown = this.nextElementSibling;

            // إغلاق أي قائمة منسدلة أخرى مفتوحة في صفحة الويب
            document.querySelectorAll('.dropdown-content').forEach(content => {
                if (content !== dropdown) {
                    content.style.display = 'none';
                }
            });

            // تبديل الحالة بين إظهار وإخفاء
            if (dropdown.style.display === 'block') {
                dropdown.style.display = 'none';
            } else {
                dropdown.style.display = 'block';
            }
        });
    });

    // إغلاق القوائم عند النقر في أي مكان خارجها
    window.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-content').forEach(content => {
            content.style.display = 'none';
        });
    });
});