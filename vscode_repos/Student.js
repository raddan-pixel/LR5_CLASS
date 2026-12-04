export default class Student {
  #name;
  #age;
  #isBudget;

  constructor(name, age, isBudget) {
    this.#name = name;
    this.#age = age;
    this.#isBudget = isBudget;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('name должен быть непустой строкой');
    }
    this.#name = value;
  }

  get age() { return this.#age; }
  set age(value) {
    if (typeof value !== 'number' || value <= 0) {
      throw new Error('age должен быть положительным числом');
    }
    this.#age = value;
  }

  get isBudget() { return this.#isBudget; }
  set isBudget(value) {
    if (typeof value !== 'boolean') {
      throw new Error('isBudget должен быть boolean');
    }
    this.#isBudget = value;
  }

  show() {
    console.log(
      `Student: name=${this.#name}, age=${this.#age}, isBudget=${this.#isBudget}`
    );
  }

  delete() {
    this.#name = null;
    this.#age = null;
    this.#isBudget = null;
    Object.keys(this).forEach((key) => delete this[key]);
    console.log('Экземпляр Student удалён (поля обнулены)');
  }

  copy() {
    return this;
  }
  static clone(instance) {
    return new Student(instance.name, instance.age, instance.isBudget);
  }
  #expel() {
    this.#isBudget = false;
    console.log(`${this.#name} отчислен(а). Теперь учится платно.`);
  }
  expel() {
    this.#expel();
  }
}