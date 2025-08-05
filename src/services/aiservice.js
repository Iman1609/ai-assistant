import { GoogleGenerativeAI } from '@google/generative-ai';

export async function generateAIImage(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-preview-image-generation',
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const parts = response.candidates[0].content.parts;
    const imagePart = parts.find(part => part.inlineData && part.inlineData.mimeType.startsWith('image/'));

    if (!imagePart) {
      throw new Error('No image generated');
    }

    const imageBase64 = imagePart.inlineData.data;
    const mimeType = imagePart.inlineData.mimeType;
    return `data:${mimeType};base64,${imageBase64}`;
  } catch (error) {
    console.error('Error generating AI image:', error);
    return null;
  }
}

export async function getAICaption(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating AI caption:', error);
    return 'Failed to generate caption. Please try again!';
  }
}