// UTENTI E AUTENTICAZIONE

export type UserRole = 'admin' | 'player'

export interface User {
    id: string; // UUID che arriva direttamente da Supabase Auth
    email: string;
    username: string;
    full_name: string;
    role: UserRole;
    total_points: number;
    created_at: string; // ISO 8601 string
    has_changed_nickname: boolean;
    has_changed_fullname: boolean;
}


//  PARTITE E CALENDARIO

export type MatchStatus = 'scheduled' | 'live' | 'finished' | 'postponed';

export interface Match {
    id: string;
    api_fixture_id: number;
    match_day: number;
    home_team: string;
    away_team: string;
    home_score: number | null;
    away_score: number | null;
    status: MatchStatus;
    is_jolly: boolean;
    match_date: string; // ISO 8601 string
}

// CLASSIFICA SERIE A

export interface SerieAStanding {
    team_name: string;  // primary key
    points: number;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goals_for: number;
    goals_against: number;
    updated_at: string; // ISO 8601 string
}

// PRONOSTICI (SCHEDINA)

export type PredictionResultType = 'exact' | 'scarto' | 'segno' | 'wrong' | 'pending';

export interface Prediction {
    id: string;
    user_id: string;
    match_id: string;
    home_score: number;
    away_score: number;
    points_earned: number | null;
    result_type: PredictionResultType;
}


// SCONTRINI E RISULTATI SETTIMANALI

export type ReceiptType = 'bonus' | 'malus'

export interface ReceiptItem {
    type: ReceiptType;
    reason: string;
    points: number;
}

export interface WeeklyResult {
    id: string;
    user_id: string;
    match_day: number;
    exact_count: number;
    scarto_count: number;
    segno_count: number;
    wrong_count: number;
    weekly_points: number;
    total_points_after_week: number;
    rank_position: number | null;
    receipt_details: ReceiptItem[];
}


// SCOMMESSE SPECIALI A LUNGO TERMINE

export type SpecialBetPhase = 1 | 2;

export interface SpecialBet {
    id: string;
    user_id: string;
    bet_type: string;
    prediction_value: string;   // salvato come stringa. se è un array, andrà parsato in JSON
    phase: SpecialBetPhase;
    points_earned: number | null;
    is_locked: boolean;
}