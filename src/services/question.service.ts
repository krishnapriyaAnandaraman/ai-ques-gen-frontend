import { GenerateRequest, QuestionOutput } from './question.model';

const API_URL =
  'https://205gfxigdl.execute-api.us-east-1.amazonaws.com/prod/quesgen';

export async function fetchAnalyzeDescQueAIFn(
  payload: GenerateRequest
): Promise<QuestionOutput[]> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      return [];
    }

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}