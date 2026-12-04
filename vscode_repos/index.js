import GraduateStudent from './GraduateStudent.js';

const students = [
  new GraduateStudent('Иван Иванов', 22, true, 'Искусственный интеллект'),
  new GraduateStudent('Мария Петрова', 24, false, 'Квантовые вычисления'),
];

console.log('Все студенты');
students.forEach((s) => s.show());

console.log('\nПроверка работы сеттера');
students[0].name = 'Иван Сидоров';
students[1].thesisTopic = 'Машинное обучение';
students.forEach((s) => s.show());

console.log('\nПроверка статического clone');
const clone = GraduateStudent.clone(students[0]);
console.log('clone === students[0] ?', clone === students[0]);
clone.show();

console.log('\nПроверка copy (ссылка на экземпляр)');
const ref = students[0].copy();
console.log('ref === students[0] ?', ref === students[0]);

console.log('\nПроверка delete');
students[1].delete();
students[1].show();