import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BooksService, Book } from '../books.service';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book.html',
  styleUrls: ['./book.css']
})
export class BookComponent implements OnInit {
  book!: Book;

  constructor(private booksService: BooksService) {}

  ngOnInit(): void {
    this.book = this.booksService.getFirstBook();
  }
}
