import React, { useState } from 'react';
import { Input, Button, Card, Typography, message, Spin } from 'antd';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import 'antd/dist/reset.css';

const { Title, Text } = Typography;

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
      setSummary('');

      const response = await axios.post(
        'http://localhost:8080/api/summarize',
        { youtubeUrl }
      );

      setSummary(response.data.summary);

    } catch (error) {
      message.error('Backend not connected');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a, #1e293b)',
        padding: '40px',
        color: 'white'
      }}
    >

      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <Title style={{ color: 'white', marginBottom: 0 }}>
          🎥 AI YouTube Summarizer
        </Title>
        <Text style={{ color: '#94a3b8' }}>
          Turn any lecture into smart notes instantly
        </Text>
      </div>

      {/* INPUT CARD */}
      <Card
        style={{
          maxWidth: '800px',
          margin: 'auto',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
        }}
      >

        <Input
          size="large"
          placeholder="Paste YouTube video URL..."
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
        />

        <Button
          type="primary"
          size="large"
          block
          style={{
            marginTop: '15px',
            background: '#6366f1'
          }}
          onClick={generateSummary}
        >
          🚀 Generate Summary
        </Button>

      </Card>

      {/* LOADING */}
      {loading && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Spin size="large" />
          <div style={{ color: '#94a3b8', marginTop: '10px' }}>
            Generating AI summary...
          </div>
        </div>
      )}

      {/* OUTPUT */}
      {summary && (
        <Card
          style={{
            maxWidth: '800px',
            margin: '30px auto',
            borderRadius: '15px',
            background: '#ffffff',
            color: '#000',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}
        >

          <Title level={3}>
            📄 Lecture Summary
          </Title>

          <div
            style={{
              fontSize: '15px',
              lineHeight: '1.8'
            }}
          >
            <ReactMarkdown>
              {summary}
            </ReactMarkdown>
          </div>

        </Card>
      )}

    </div>
  );
}

export default App;