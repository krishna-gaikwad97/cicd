import sendHelloWorld from './hello.js';
import { jest } from '@jest/globals';   // <-- REQUIRED for ESM

test('checks hello cicd', () => {
  const req = {};  // mock request
  const res = {
    send: jest.fn()  // mock send()
  };

  sendHelloWorld(req, res);

  expect(res.send).toHaveBeenCalledWith("hello krishna");
});
