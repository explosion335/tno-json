import supertest from 'supertest';
import express from 'express';
import jsonValidator from '../../src/routes/jsonValidator';

const app = express();
app.use(express.json());
app.use('/', jsonValidator);

describe('POST operation test', () => {
  test('should return 400 if files, schemas, or rules are missing', async () => {
    const response = await supertest(app).post('/').send({ file: 'test-file' }); 
    expect(response.status).toBe(400);
    expect(response.text).toBe('files, schemas, and rules are required.');
  });

  test('should return 400 if schemas are not an array', async () => {
    const response = await supertest(app).post('/').send({ file: 'test-file', schemas: "nothing", rules: [] });

    expect(response.status).toBe(400);
    expect(response.text).toBe('files, schemas, and rules are required.');
  });

  test('should return 200 and validation output if all fields are valid', async () => {
    const response = await supertest(app).post('/').send({
      file: JSON.stringify(null),
      schemas: [JSON.stringify(true), JSON.stringify({"$id": "https://org.testing.rug"})],
      rules: []
    });
    
    console.log(response.body);
    expect(response.status).toBe(200);
    expect(response.body).toBeDefined();
    expect(response.body.syntaxValid).toBeDefined();
    expect(response.body.schemaValid).toBeDefined();
    expect(response.body.rulesValid).toBeDefined();
  });
});