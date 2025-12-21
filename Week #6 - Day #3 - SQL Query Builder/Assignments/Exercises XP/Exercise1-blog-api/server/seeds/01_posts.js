/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('posts').del();
  
  // Inserts seed entries
  await knex('posts').insert([
    {
      id: 1,
      title: 'Getting Started with Express.js',
      content: 'Express.js is a fast, unopinionated, minimalist web framework for Node.js. It provides a robust set of features for web and mobile applications. In this post, we will explore the basics of Express.js and how to build RESTful APIs.',
      author: 'John Doe',
      created_at: new Date('2024-10-15'),
      updated_at: new Date('2024-10-15')
    },
    {
      id: 2,
      title: 'Understanding Database Migrations with Knex.js',
      content: 'Database migrations are a way to version control your database schema. Knex.js provides a powerful migration system that allows you to create, modify, and rollback database changes in a structured way.',
      author: 'Jane Smith',
      created_at: new Date('2024-10-20'),
      updated_at: new Date('2024-10-20')
    },
    {
      id: 3,
      title: 'Building RESTful APIs: Best Practices',
      content: 'REST (Representational State Transfer) is an architectural style for designing networked applications. This post covers the fundamental principles of REST and best practices for building APIs that are scalable, maintainable, and efficient.',
      author: 'Michael Johnson',
      created_at: new Date('2024-10-25'),
      updated_at: new Date('2024-10-25')
    },
    {
      id: 4,
      title: 'Error Handling in Node.js Applications',
      content: 'Proper error handling is crucial for building robust Node.js applications. This post explores different error handling patterns, middleware for Express.js, and best practices for creating user-friendly error responses.',
      author: 'Sarah Wilson',
      created_at: new Date('2024-10-30'),
      updated_at: new Date('2024-10-30')
    },
    {
      id: 5,
      title: 'Securing Your Express.js Application',
      content: 'Security should be a top priority when building web applications. This comprehensive guide covers essential security practices for Express.js applications, including authentication, authorization, data validation, and protection against common vulnerabilities.',
      author: 'David Brown',
      created_at: new Date('2024-11-01'),
      updated_at: new Date('2024-11-01')
    }
  ]);
};