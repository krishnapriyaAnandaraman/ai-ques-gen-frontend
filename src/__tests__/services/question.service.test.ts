import { fetchAnalyzeDescQueAIFn } from '../../services/question.service';

const createMockResponse = (
  body: unknown,
  status = 200,
  ok = status >= 200 && status < 300
): Response => {
  const json = jest.fn().mockResolvedValue(body);

  return {
    ok,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    json,
  } as unknown as Response;
};

describe('question.service', () => {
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

  it('returns questions array', async () => {
    const mockQuestions = [
      {
        hrsQuesId: '1',
        hrsQuesText: 'What is React?',
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValue(
      createMockResponse(mockQuestions)
    );

    const result =
      await fetchAnalyzeDescQueAIFn({
        hrsJobDesc: 'React Developer',
      });

    expect(result).toEqual(mockQuestions);
  });

  it('returns empty array on fetch failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(
      new Error('Network Error')
    );

    const result =
      await fetchAnalyzeDescQueAIFn({
        hrsJobDesc: 'React Developer',
      });

    expect(result).toEqual([]);
  });
});