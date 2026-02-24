function Book() {
	this.name = 'foo'; // Свойство экземпляра
}

// Перезапись прототипа
Book.prototype = {
	getName: function () {
		return this.name;
	},
};

var book = new Book(); // book.__proto__ === Book.prototype (новый)

// Добавление метода в тот же объект прототипа
Book.prototype.getUpperName = function () {
	return this.getName().toUpperCase();
};

console.log(book.getUpperName()); // book находит getUpperName в своем прототипе
// Вывод:
// "FOO"
// Новый метод на прототипе доступен экземпляру и возвращает имя в верхнем регистре.
