
import React, { useState } from 'react';
import { Input, Button, Card, Typography, message, Spin } from 'antd';
import axios from 'axios';
import 'antd/dist/reset.css';

const { Title, Paragraph } = Typography;

function App() {

  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {

    if (!youtubeUrl) {
      message.error('Please enter YouTube URL');
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        'http://localhost:8080/api/summarize',
        {
          youtubeUrl: youtubeUrl
        }
      );

      setSummary(response.data.summary);

    } catch (error) {

      console.error(error);
      message.error('Backend not connected yet');

    } finally {

      setLoading(false);

    }
  };

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: 'auto',
        padding: '40px'
      }}
    >

      <Title>
        AI YouTube Lecture Summarizer
      </Title>

      <Input
        size="large"
        placeholder="Paste YouTube Lecture URL"
        value={youtubeUrl}
        onChange={(e) => setYoutubeUrl(e.target.value)}
      />

      <Button
        type="primary"
        size="large"
        style={{ marginTop: '20px' }}
        onClick={generateSummary}
      >
        Generate Summary
      </Button>

      {loading && (
        <div style={{ marginTop: '30px' }}>
          <Spin size="large" />
        </div>
      )}

      {summary && (
        <Card style={{ marginTop: '30px' }}>

          <Title level={3}>
            Lecture Summary
          </Title>

          <Paragraph>
            {summary}
          </Paragraph>

        </Card>
      )}

    </div>
  );
}

export default App;