


//Exercice 1
export class Book {

    public title: string;
    public author: string;
    public year: number;
    public pageCount: number;
  

    constructor(title: string, author: string, year: number, pageCount: number) {
      this.title = title;
      this.author = author;
      this.year = year;
      this.pageCount = pageCount;
    }

    public toString(): string {
      return `"${this.title}" (${this.year}) by ${this.author} - ${this.pageCount} pages`;
    }
  }


// Exercice 1.2
export class Book1 {
    private title: string;
    private author: string;
    private year: number;
    private pageCount: number;
  
    constructor(title: string, author: string, year: number, pageCount: number) {
      this.title = title;
      this.author = author;
      this.year = year;
      this.pageCount = pageCount;
    }
  

    public getTitle(): string {
      return this.title;
    }
  

    public setTitle(newTitle: string): void {
      this.title = newTitle;
    }
  
    public toString(): string {
      return `Titre: ${this.title}, Auteur: ${this.author}, Année: ${this.year}, Pages: ${this.pageCount}`;
    }
  }