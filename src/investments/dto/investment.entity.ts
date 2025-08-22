export class Investment {
  id: string;
  name: string;
  type: string;
  value: number;
  date: Date;

  constructor(id: string, name: string, type: string, value: number, date: Date) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.value = value;
    this.date = date;
  }
}