const langToggle = document.getElementById('langToggle');
const profileImg = document.getElementById('profileImg');
let currentLang = 'en';

langToggle.addEventListener('click', () => {
  if (currentLang === 'en') {
    switchToArabic();
  } else {
    switchToEnglish();
  }
});

profileImg.addEventListener('click', () => {
  profileImg.classList.toggle('enlarged');
});

function switchToArabic() {
  document.documentElement.lang = 'ar';
  langToggle.textContent = 'EN';
  document.getElementById('aboutTitle').textContent = 'نبذة عني';
  document.getElementById('aboutText').textContent = 'أنا يوسف خاطر، طالب في السنة الرابعة بكلية علوم الحاسب، وطموحي أكون Cloud & DevOps Engineer. بحب أشتغل على الأتمتة والحوسبة السحابية وتطوير الأنظمة الذكية.';
  document.getElementById('skillsTitle').textContent = 'المهارات';
  document.getElementById('skillsText').textContent = 'لينكس / أوبونتو • دوكر • كوبرنيتس • AWS (قيد التعلم) • Git و GitHub • CI/CD';
  document.getElementById('projectsTitle').textContent = 'المشروعات';
  document.getElementById('projectDesc').textContent = 'أول مشروع ويب أعمله باستخدام HTML وCSS وJavaScript — هذا البورتفوليو.';
  document.getElementById('contactTitle').textContent = 'تواصل معي';
  document.body.style.direction = 'rtl';
  currentLang = 'ar';
}

function switchToEnglish() {
  document.documentElement.lang = 'en';
  langToggle.textContent = 'AR';
  document.getElementById('aboutTitle').textContent = 'About Me';
  document.getElementById('aboutText').textContent = "I'm Youssef Khater, a 4th-year Computer Science student and aspiring Cloud & DevOps Engineer. I’m passionate about automation, cloud computing, and building efficient systems.";
  document.getElementById('skillsTitle').textContent = 'Skills';
  document.getElementById('skillsText').textContent = 'Linux / Ubuntu • Docker • Kubernetes • AWS (learning) • Git & GitHub • CI/CD';
  document.getElementById('projectsTitle').textContent = 'Projects';
  document.getElementById('projectDesc').textContent = 'My first web project built with HTML, CSS, and JavaScript — this portfolio.';
  document.getElementById('contactTitle').textContent = 'Contact';
  document.body.style.direction = 'ltr';
  currentLang = 'en';
}
