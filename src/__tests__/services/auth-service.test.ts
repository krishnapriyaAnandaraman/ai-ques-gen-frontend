import {
  loginUser,
  registerUser,
  API_ENDPOINTS,
} from '../../services/auth-service';

const createMockResponse = (
  body: unknown,
  status = 200,
  ok = status >= 200 && status < 300
): Response => {
  const json = jest.fn().mockResolvedValue(body);

  const text = jest
    .fn()
    .mockResolvedValue(
      typeof body === 'string'
        ? body
        : JSON.stringify(body)
    );

  return {
    ok,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    json,
    text,
  } as unknown as Response;
};

describe('auth-service', () => {
  let originalFetch: typeof fetch;

  beforeAll(() => {
    originalFetch = global.fetch;

    jest
      .spyOn(console, 'log')
      .mockImplementation(() => {});

    jest
      .spyOn(console, 'warn')
      .mockImplementation(() => {});

    jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
  });

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  describe('loginUser', () => {
    it('successful login returns user object', async () => {
      const mockUser = {
        email: 'test@example.com',
      };

      (global.fetch as jest.Mock).mockResolvedValue(
        createMockResponse(mockUser)
      );

      const result = await loginUser(
        'test@example.com',
        'secret123'
      );

      expect(result).toEqual(mockUser);

      expect(global.fetch).toHaveBeenCalledWith(
        API_ENDPOINTS.LOGIN,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'test@example.com',
            password: 'secret123',
          }),
        }
      );
    });

    it('unauthorized throws error', async () => {
      (global.fetch as jest.Mock).mockResolvedValue(
        createMockResponse(
          'Unauthorized',
          401,
          false
        )
      );

      await expect(
        loginUser(
          'wrong@email.com',
          'wrongpass'
        )
      ).rejects.toThrow('Unauthorized');
    });
  });

  describe('registerUser', () => {
    it('successful registration returns user object', async () => {
      const mockUser = {
        email: 'new@example.com',
      };

      (global.fetch as jest.Mock).mockResolvedValue(
        createMockResponse(
          mockUser,
          201
        )
      );

      const result = await registerUser(
        'New User',
        'new@example.com',
        'pass456'
      );

      expect(result).toEqual(mockUser);

      expect(global.fetch).toHaveBeenCalledWith(
        API_ENDPOINTS.REGISTER,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'new@example.com',
            userName: 'New User',
            password: 'pass456',
          }),
        }
      );
    });
  });
});