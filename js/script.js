// меню на телефоне
var menuBtn = document.getElementById('menuBtn');
var menu = document.getElementById('menu');

menuBtn.onclick = function () {
  menu.classList.toggle('open');
};

// закрываем меню после клика по пункту
var links = menu.getElementsByTagName('a');
for (var i = 0; i < links.length; i++) {
  links[i].onclick = function () {
    menu.classList.remove('open');
  };
}

// проверка формы
var form = document.getElementById('form');
var msg = document.getElementById('formMsg');

form.onsubmit = function (e) {
  e.preventDefault();

  var name = document.getElementById('name');
  var email = document.getElementById('email');
  var message = document.getElementById('message');

  name.classList.remove('error');
  email.classList.remove('error');
  message.classList.remove('error');
  msg.style.color = 'red';

  if (name.value.trim() == '') {
    name.classList.add('error');
    msg.textContent = 'Введите имя';
    return;
  }

  // email должен содержать @
  if (email.value.indexOf('@') == -1) {
    email.classList.add('error');
    msg.textContent = 'Неправильный email, нет символа @';
    return;
  }

  if (message.value.trim() == '') {
    message.classList.add('error');
    msg.textContent = 'Напишите сообщение';
    return;
  }

  msg.style.color = 'green';
  msg.textContent = 'Спасибо, сообщение отправлено!';
  form.reset();
};
