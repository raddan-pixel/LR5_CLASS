import Student from './Student.js';

export default class GraduateStudent extends Student {
  #thesisTopic;

  constructor(name, age, isBudget, thesisTopic) {
    super(name, age, isBudget);
    this.#thesisTopic = thesisTopic;
  }
  get thesisTopic() { return this.#thesisTopic; }
  set thesisTopic(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('thesisTopic должен быть непустой строкой');
    }
    this.#thesisTopic = value;
  }
  show() {
    super.show();
    console.log(`  → Тема диссертации: ${this.#thesisTopic}`);
  }
  static clone(instance) {
    return new GraduateStudent(
      instance.name,
      instance.age,
      instance.isBudget,
      instance.thesisTopic
    );
  }
}