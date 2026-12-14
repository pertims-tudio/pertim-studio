# Pertim Studio — запуск
1. console.firebase.google.com → новый проект → добавить Web-приложение → ключи в `config.js`.
2. Authentication → включить Email/Password. Settings → Authorized domains → добавить `ВАШ_ЛОГИН.github.io`.
3. Firestore Database → Create → вкладка Rules → вставить `firestore.rules` → Publish.
4. emailjs.com → подключить Gmail → шаблон (To: {{to_email}}, текст с {{nickname}} и {{code}}) → ключи в `config.js`.
5. GitHub: новый репозиторий → загрузить все файлы в корень → Settings → Pages → Deploy from branch → main.
6. Админ: СНАЧАЛА зарегистрируйте на сайте pertim.studio@gmail.com (ник PertimStudio) с НОВЫМ паролем,
   перейдите по ссылке подтверждения (проверьте спам), выйдите и войдите снова.
