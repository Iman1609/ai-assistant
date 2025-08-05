import { useState } from 'react';
import { generateAIImage } from '../services/aiService';
import { motion } from 'framer-motion';

function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt!');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const generatedImage = await generateAIImage(prompt);
      if (generatedImage) {
        setImageUrl(generatedImage);
      } else {
        setError('Failed to generate image. Please try again!');
      }
    } catch (error) {
      console.error('Image Generation Error:', error.message);
      setError(`Failed to generate image: ${error.message}`);
    }

    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="image-generator-container"
    >
      <h2 className="sparkly-title">Generate Image</h2>
      {error && <p className="error-message">{error}</p>}
      <div className="input-container">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter image prompt..."
          className="sparkly-input"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          className="sparkly-button"
          disabled={isLoading}
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </div>
      {imageUrl && (
        <div className="image-result">
          <img src={imageUrl} alt="Generated" className="generated-image" />
          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = imageUrl;
              link.download = 'sparkly-image.png';
              link.click();
            }}
            className="sparkly-button mt-4"
          >
            Download
          </button>
        </div>
      )}
    </motion.div>
  );
}

export default ImageGenerator;