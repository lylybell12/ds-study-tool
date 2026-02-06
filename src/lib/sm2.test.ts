import { describe, it, expect } from 'vitest';
import { createInitialSM2State, calculateSM2, isDue, isMastered, isLearning } from './sm2';

describe('SM-2 Algorithm', () => {
  it('creates initial state with today as next review', () => {
    const state = createInitialSM2State();
    const today = new Date().toISOString().split('T')[0];
    expect(state.repetitions).toBe(0);
    expect(state.easinessFactor).toBe(2.5);
    expect(state.interval).toBe(0);
    expect(state.nextReviewDate).toBe(today);
    expect(state.lastReviewDate).toBeNull();
  });

  it('resets on quality=1 (Again)', () => {
    const state = createInitialSM2State();
    const after = calculateSM2(state, 1);
    expect(after.repetitions).toBe(0);
    expect(after.interval).toBe(0);
  });

  it('advances to interval=1 after first Good rating', () => {
    const state = createInitialSM2State();
    const after = calculateSM2(state, 4);
    expect(after.repetitions).toBe(1);
    expect(after.interval).toBe(1);
  });

  it('advances to interval=6 after second Good rating', () => {
    const state = createInitialSM2State();
    const after1 = calculateSM2(state, 4);
    const after2 = calculateSM2(after1, 4);
    expect(after2.repetitions).toBe(2);
    expect(after2.interval).toBe(6);
  });

  it('uses easiness factor after third review', () => {
    const state = createInitialSM2State();
    const after1 = calculateSM2(state, 4);
    const after2 = calculateSM2(after1, 4);
    const after3 = calculateSM2(after2, 4);
    expect(after3.repetitions).toBe(3);
    expect(after3.interval).toBeGreaterThan(6);
  });

  it('increases easiness factor with Easy rating', () => {
    const state = createInitialSM2State();
    const after = calculateSM2(state, 5);
    expect(after.easinessFactor).toBeGreaterThan(2.5);
  });

  it('decreases easiness factor with Hard rating', () => {
    const state = createInitialSM2State();
    const after = calculateSM2(state, 3);
    expect(after.easinessFactor).toBeLessThan(2.5);
  });

  it('never drops easiness factor below 1.3', () => {
    let state = createInitialSM2State();
    // Repeatedly rate "Again" to try to push EF down
    for (let i = 0; i < 10; i++) {
      state = calculateSM2(state, 1);
    }
    expect(state.easinessFactor).toBeGreaterThanOrEqual(1.3);
  });

  it('isDue returns true for new cards', () => {
    const state = createInitialSM2State();
    expect(isDue(state)).toBe(true);
  });

  it('isDue returns false for future cards', () => {
    const state = createInitialSM2State();
    const after = calculateSM2(state, 5);
    // After an Easy rating, next review should be in the future
    expect(isDue(after)).toBe(false);
  });

  it('isMastered requires 3+ reps and EF >= 2.0', () => {
    let state = createInitialSM2State();
    expect(isMastered(state)).toBe(false);
    state = calculateSM2(state, 4);
    state = calculateSM2(state, 4);
    expect(isMastered(state)).toBe(false);
    state = calculateSM2(state, 4);
    expect(isMastered(state)).toBe(true);
  });

  it('isLearning is true for partially reviewed cards', () => {
    const state = createInitialSM2State();
    expect(isLearning(state)).toBe(false);
    const after = calculateSM2(state, 4);
    expect(isLearning(after)).toBe(true);
  });
});
