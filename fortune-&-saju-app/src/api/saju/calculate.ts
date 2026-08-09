import { Request, Response } from 'express';
import { calculateSaju } from '../../saju/calculateSaju';
import { BirthInfo } from '../../types/saju';

// In-memory calculation cache
const sajuCalculationCache = new Map<string, any>();

export function handleSajuCalculate(req: Request, res: Response) {
  try {
    const birthInfo: BirthInfo = req.body;

    if (!birthInfo || !birthInfo.date) {
      return res.status(400).json({
        success: false,
        error: '생년월일(date) 정보가 필요합니다.'
      });
    }

    const result = calculateSaju(birthInfo);

    // Check if cached
    if (sajuCalculationCache.has(result.calculationHash)) {
      return res.json({
        success: true,
        calculationVersion: result.calculationVersion,
        cached: true,
        saju: sajuCalculationCache.get(result.calculationHash)
      });
    }

    sajuCalculationCache.set(result.calculationHash, result);

    return res.json({
      success: true,
      calculationVersion: result.calculationVersion,
      cached: false,
      saju: result
    });
  } catch (error: any) {
    console.error('Saju Calculation Error:', error);
    return res.status(400).json({
      success: false,
      error: error.message || '사주 계산 중 오류가 발생했습니다.'
    });
  }
}
