/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('books').del();
  
  // Inserts seed entries
  await knex('books').insert([
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      publishedYear: 1925,
      genre: 'Fiction',
      description: 'A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.',
      price: 12.99,
      pages: 180,
      isbn: '978-0-7432-7356-5',
      created_at: new Date('2024-10-15'),
      updated_at: new Date('2024-10-15')
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      publishedYear: 1960,
      genre: 'Fiction',
      description: 'A novel about racial injustice and the loss of innocence in the American South.',
      price: 14.99,
      pages: 376,
      isbn: '978-0-06-112008-4',
      created_at: new Date('2024-10-16'),
      updated_at: new Date('2024-10-16')
    },
    {
      id: 3,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      publishedYear: 2008,
      genre: 'Technology',
      description: 'A handbook of agile software craftsmanship, teaching principles for writing clean, readable code.',
      price: 34.99,
      pages: 464,
      isbn: '978-0-13-235088-4',
      created_at: new Date('2024-10-17'),
      updated_at: new Date('2024-10-17')
    },
    {
      id: 4,
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      publishedYear: 1951,
      genre: 'Fiction',
      description: 'A controversial novel following teenager Holden Caulfield as he navigates life in New York City.',
      price: 13.99,
      pages: 277,
      isbn: '978-0-316-76948-0',
      created_at: new Date('2024-10-18'),
      updated_at: new Date('2024-10-18')
    },
    {
      id: 5,
      title: 'JavaScript: The Good Parts',
      author: 'Douglas Crockford',
      publishedYear: 2008,
      genre: 'Technology',
      description: 'A guide to the elegant parts of JavaScript, helping developers write better code.',
      price: 29.99,
      pages: 176,
      isbn: '978-0-596-51774-8',
      created_at: new Date('2024-10-19'),
      updated_at: new Date('2024-10-19')
    },
    {
      id: 6,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      publishedYear: 1813,
      genre: 'Romance',
      description: 'A romantic novel that critiques the British landed gentry of the early 19th century.',
      price: 11.99,
      pages: 432,
      isbn: '978-0-14-143951-8',
      created_at: new Date('2024-10-20'),
      updated_at: new Date('2024-10-20')
    },
    {
      id: 7,
      title: 'The Pragmatic Programmer',
      author: 'David Thomas',
      publishedYear: 1999,
      genre: 'Technology',
      description: 'Essential programming principles and practices for software developers.',
      price: 39.99,
      pages: 352,
      isbn: '978-0-201-61622-4',
      created_at: new Date('2024-10-21'),
      updated_at: new Date('2024-10-21')
    },
    {
      id: 8,
      title: '1984',
      author: 'George Orwell',
      publishedYear: 1949,
      genre: 'Dystopian Fiction',
      description: 'A dystopian social science fiction novel about totalitarian control and surveillance.',
      price: 13.99,
      pages: 328,
      isbn: '978-0-452-28423-4',
      created_at: new Date('2024-10-22'),
      updated_at: new Date('2024-10-22')
    }
  ]);
};