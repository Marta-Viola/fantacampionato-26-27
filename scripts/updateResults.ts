import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';

if (fs.existsSync('.env.local')) {
    dotenv.config({ path: '.env.local' });
} else {
    dotenv.config();
}

// --- TIPI SPECIFICI PER L'API DI FOOTBALL-DATA ---
interface MatchScore {
    home: number | null;
    away: number | null;
}

interface ApiMatch {
    id: number;
    status: string;
    score: {
        fullTime: MatchScore;
    };
}

interface MatchesResponse {
    matches: ApiMatch[];
}

function mapApiStatusToDbStatus(apiStatus: string): string {
    switch (apiStatus) {
        case 'LIVE':
        case 'IN_PLAY':
        case 'PAUSED':
            return 'live';
        case 'FINISHED':
            return 'finished';
        case 'POSTPONED':
        case 'SUSPENDED':
        case 'CANCELLED':
            return 'postponed';
        case 'SCHEDULED':
        default:
            return 'scheduled';
    }
}
// -------------------------------------------------

// inizializzazione supabase con service role (bypass RLS)
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const footballApiKey = process.env.VITE_API_FOOTBALL_KEY;

if (!supabaseUrl || !supabaseServiceKey || !footballApiKey) {
    throw new Error("Credenziali mancanti nel file .env (Supabase o Football Data API)");
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// funzioni helper per calcolare le date dinamicamente (YYYY-MM-DD)
function getDateString(daysOffset: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);
    return date.toISOString().split('T')[0];
}

async function updateResults() {
    console.log("🔄 Avvio sincronizzazione risultati...");

    try {
        // cerchiamo le partite da 3 giorni da a 3 giorni nel futuro
        const dateFrom = getDateString(-3);
        const dateTo = getDateString(3);

        console.log(`📡 Recupero partite dal ${dateFrom} al ${dateTo}...`);

        const response = await fetch(
            `https://api.football-data.org/v4/competitions/SA/matches?dateFrom=${dateFrom}&dateTo=${dateTo}`,
            {
                headers: {
                    'X-Auth-Token': footballApiKey as string,
                },
            }
        );

        if (!response.ok) {
            throw new Error(`Errore API: ${response.status} ${response.statusText}`);
        }

        const data: MatchesResponse = await response.json();

        // filtriamo
        const matchesToUpdate = data.matches.filter(m =>
            ['FINISHED', 'IN_PLAY', 'PAUSED', 'POSTPONED', 'SUSPENDED', 'CANCELLED'].includes(m.status)
        );

        console.log(`Trovate ${matchesToUpdate.length} partite da aggiornare/monitorare.`);

        for (const match of matchesToUpdate) {
            const homeScore = match.score.fullTime.home;
            const awayScore = match.score.fullTime.away;

            const dbStatus = mapApiStatusToDbStatus(match.status);

            const { error } = await supabase
                .from('matches')
                .update({
                    home_score: homeScore,
                    away_score: awayScore,
                    status: dbStatus
                })
                .eq('api_fixture_id', match.id);

            if (error) {
                console.error(`❌ Errore aggiornamento partita ID API ${match.id}:`, error.message);
            } else {
                console.log(`✅ Partita aggiornata (API ID ${match.id}): ${homeScore ?? '-'} - ${awayScore ?? '-'} [${dbStatus}]`);
            }
        }

        console.log("🎉 Sincronizzazione completata con successo!");

    } catch (error) {
        console.error("❌ Errore critico durante lo script:", error);
    }
}

// Esecuzione
updateResults();

// DRY RUN
// async function testUpdateResults() {
//     console.log("🛠️ Avvio TEST sincronizzazione risultati...");

//     try {
//         const TARGET_API_FIXTURE_ID = 558629;

//         const mockMatchesToUpdate = [
//             {
//                 id: TARGET_API_FIXTURE_ID,
//                 status: 'FINISHED',
//                 score: {
//                     fullTime: {
//                         home: 2,
//                         away: 1
//                     }
//                 }
//             }
//         ];

//         console.log(`Trovate ${mockMatchesToUpdate.length} partite (MOCK) da aggiornare.`);

//         for (const match of mockMatchesToUpdate) {
//             const homeScore = match.score.fullTime.home;
//             const awayScore = match.score.fullTime.away;
//             const dbStatus = mapApiStatusToDbStatus(match.status);

//             const { error } = await supabase
//                 .from('matches')
//                 .update({
//                     home_score: homeScore,
//                     away_score: awayScore,
//                     status: dbStatus
//                 })
//                 .eq('api_fixture_id', match.id);

//             if (error) {
//                 console.error(`❌ Erorre aggiornamento partita ID API ${match.id}:`, error.message);
//             } else {
//                 console.log(`✅ Partita aggiornata nel DB (API ID ${match.id}): ${homeScore} - ${awayScore} [${dbStatus}]`);
//             }
//         }

//         console.log("🎉 Test completato!");

//     } catch (error) {
//         console.error("❌ Errore critico durante lo script:", error);
//     }
// }

// testUpdateResults();