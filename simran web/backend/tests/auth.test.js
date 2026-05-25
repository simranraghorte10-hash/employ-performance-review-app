const request = require('supertest');
const app = require('../src/app');
const User = require('../src/v1/models/User');

describe('Auth API', () => {
  describe('POST /api/v1/auth/register', () => {
    it('should register a new user and return a JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({
          employeeId: 'EMP001',
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123',
          department: 'Engineering',
          designation: 'Software Engineer'
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('token');
      expect(typeof res.body.token).toBe('string');
    });

    it('should not register user with existing email', async () => {
      // First create a user
      await request(app)
        .post('/api/v1/auth/register')
        .send({
          employeeId: 'EMP002',
          name: 'Test User 2',
          email: 'test2@example.com',
          password: 'password123',
          department: 'Engineering',
          designation: 'Software Engineer'
        });

      // Try to create again with same email
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({
          employeeId: 'EMP003',
          name: 'Test User 3',
          email: 'test2@example.com',
          password: 'password123',
          department: 'Engineering',
          designation: 'Software Engineer'
        });

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('success', false);
      expect(res.body).toHaveProperty('error', 'Duplicate field value entered');
    });
  });

  describe('POST /api/v1/auth/login', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/v1/auth/register')
        .send({
          employeeId: 'EMP004',
          name: 'Test User 4',
          email: 'test4@example.com',
          password: 'password123',
          department: 'Engineering',
          designation: 'Software Engineer'
        });
    });

    it('should login an existing user and return a JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test4@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('token');
    });

    it('should not login with incorrect password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test4@example.com',
          password: 'wrongpassword'
        });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('success', false);
      expect(res.body.error).toEqual('Invalid credentials');
    });
  });
});
