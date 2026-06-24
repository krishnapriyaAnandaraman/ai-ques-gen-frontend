import React, { useState } from 'react';

import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Box,
} from '@mui/material';

function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState<any[]>([]);

  const generateQuestions = async () => {
    setLoading(true);

    // fake delay
    setTimeout(() => {
      const data = [
        {
          hrsQuesId: '1',
          hrsQuesText:
            'Explain the difference between React state and props.',
          hrsExpAns:
            'State is mutable and managed inside component while props are passed from parent component.',
        },
        {
          hrsQuesId: '2',
          hrsQuesText:
            'What is useEffect used for in React?',
          hrsExpAns:
            'useEffect is used for side effects like API calls, subscriptions and DOM updates.',
        },
        {
          hrsQuesId: '3',
          hrsQuesText:
            'How does Node.js support asynchronous programming?',
          hrsExpAns:
            'Node.js uses an event loop and non-blocking I/O model.',
        },
      ];

      setQuestions(data);
      setLoading(false);
    }, 1500);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography
        variant="h3"
        gutterBottom
        sx={{ fontWeight: 'bold' }}
      >
        AI Interview Questions Generator
      </Typography>

      <Typography variant="body1" sx={{ mb: 3 }}>
        Paste the job description and generate interview questions.
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={8}
        label="Paste Job Description"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <Button
        variant="contained"
        size="large"
        sx={{ mt: 3 }}
        onClick={generateQuestions}
      >
        Generate Questions
      </Button>

      {loading && (
        <Box sx={{ mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      <Box sx={{ mt: 4 }}>
        {questions.map((q, index) => (
          <Card
            key={q.hrsQuesId}
            sx={{
              mb: 3,
              borderRadius: 3,
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ fontWeight: 'bold' }}
              >
                Question {index + 1}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                {q.hrsQuesText}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  fontWeight: 'bold',
                  color: '#1976d2',
                }}
              >
                Expected Answer:
              </Typography>

              <Typography>
                {q.hrsExpAns}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export default App;