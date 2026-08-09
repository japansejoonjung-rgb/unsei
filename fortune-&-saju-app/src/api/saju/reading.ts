import { Request, Response } from 'express';
import { generateSajuReading, askSajuQuestion } from '../../ai/interpretation';
import { ReadingRequest } from '../../types/saju';

export async function handleSajuReading(req: Request, res: Response) {
  try {
    const body: ReadingRequest = req.body;

    if (!body || !body.sajuData || !body.readingType) {
      return res.status(400).json({
        success: false,
        error: 'sajuData 및 readingType 필드가 필요합니다.'
      });
    }

    const readingResult = await generateSajuReading(body);
    return res.json(readingResult);
  } catch (error: any) {
    console.error('Saju Reading Handler Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'AI 해석 생성 실패'
    });
  }
}

export async function handleSajuAsk(req: Request, res: Response) {
  try {
    const { sajuData, question, language } = req.body;

    if (!sajuData || !question) {
      return res.status(400).json({
        success: false,
        error: 'sajuData 및 question 필드가 필요합니다.'
      });
    }

    const answer = await askSajuQuestion(sajuData, question, language || 'ko');
    return res.json({
      success: true,
      answer
    });
  } catch (error: any) {
    console.error('Saju Ask Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || '답변 생성 실패'
    });
  }
}
