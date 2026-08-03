// import type { 
//   User, 
//   Match, 
//   Prediction, 
//   SerieAStanding, 
//   WeeklyResult, 
//   SpecialBet 
// } from '@/types';

// import { supabase } from '@/lib/supabase';


// // PROFILO UTENTE & CLASSIFICHE

// export const createUserProfile = async (userData: Partial<User>): Promise<User> => {
//   throw new Error('Non ancora implementato: createUserProfile');
// };

// export const updateUserCredentials = async (): Promise<void> => {
//   // Questa sarà gestita principalmente tramite Supabase Auth
//   throw new Error('Non ancora implementato: updateUserCredentials');
// };

// export const updateUserProfile = async (userId: string, updates: Partial<User>): Promise<User> => {
//   throw new Error('Non ancora implementato: updateUserProfile');
// };

// export const fetchGlobalLeaderboard = async (): Promise<User[]> => {
//   throw new Error('Non ancora implementato: fetchGlobalLeaderboard');
// };

// export const fetchTop5 = async (): Promise<User[]> => {
//   throw new Error('Non ancora implementato: fetchTop5');
// };

// export const fetchSerieAStandings = async (): Promise<SerieAStanding[]> => {
//   throw new Error('Non ancora implementato: fetchSerieAStandings');
// };


// // 2. PRONOSTICI & PARTITE SETTIMANALI

// export const fetchWeeklyMatches = async (matchDay: number): Promise<Match[]> => {
//   throw new Error('Non ancora implementato: fetchWeeklyMatches');
// };

// export const submitWeeklyPredictions = async (predictions: Partial<Prediction>[]): Promise<void> => {
//   throw new Error('Non ancora implementato: submitWeeklyPredictions');
// };

// export const fetchUserPredictions = async (userId: string, matchDay: number): Promise<Prediction[]> => {
//   throw new Error('Non ancora implementato: fetchUserPredictions');
// };


// // 3. CONSULTAZIONE PUNTEGGI

// export const fetchWeeklyReceipt = async (userId: string, matchDay: number): Promise<WeeklyResult> => {
//   throw new Error('Non ancora implementato: fetchWeeklyReceipt');
// };

// export const fetchUserPointsHistory = async (userId: string): Promise<WeeklyResult[]> => {
//   throw new Error('Non ancora implementato: fetchUserPointsHistory');
// };

// export const fetchUserSummary = async (userId: string): Promise<{ total_points: number, rank_position: number | null }> => {
//   throw new Error('Non ancora implementato: fetchUserSummary');
// };


// // 4. SCOMMESSE SPECIALI A LUNGO TERMINE

// export const submitSpecialBets = async (bets: Partial<SpecialBet>[]): Promise<void> => {
//   throw new Error('Non ancora implementato: submitSpecialBets');
// };

// export const fetchSpecialBets = async (userId: string, phase: number): Promise<SpecialBet[]> => {
//   throw new Error('Non ancora implementato: fetchSpecialBets');
// };


// // 5. SALA VAR - AREA ADMIN

// export const toggleJolly = async (matchId: string, isJolly: boolean): Promise<void> => {
//   throw new Error('Non ancora implementato: toggleJolly');
// };

// export const fetchMissingPredictions = async (matchDay: number): Promise<User[]> => {
//   throw new Error('Non ancora implementato: fetchMissingPredictions');
// };

// export const exportAllData = async (): Promise<Blob> => {
//   // Ritornerà un file binario/CSV
//   throw new Error('Non ancora implementato: exportAllData');
// };

// export const applyTruthTableResults = async (): Promise<void> => {
//   // Questa richiamerà una RPC (Remote Procedure Call) su Supabase
//   throw new Error('Non ancora implementato: applyTruthTableResults');
// };