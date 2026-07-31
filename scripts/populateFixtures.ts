import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const SUPABASE_URL = process.env.VITE_SUPABASE_URL!;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const API_FOOTBALL_KEY = process.env.VITE_API_FOOTBALL_KEY!;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Mappa della sala VAR
const varSchedule: Record<number, { matches: string[], jolly: string }> = {
  1: { matches: ['Roma-Fiorentina', 'Torino-Milan', 'Bologna-Lazio'], jolly: 'Udinese-Como' },
  2: { matches: ['Cagliari-Inter', 'Atalanta-Bologna', 'Napoli-Como'], jolly: 'Lecce-Roma' },
  3: { matches: ['Roma-Atalanta', 'Juventus-Milan', 'Inter-Napoli'], jolly: 'Fiorentina-Torino' },
  4: { matches: ['Torino-Roma', 'Lazio-Milan', 'Sassuolo-Juventus'], jolly: 'Napoli-Bologna' },
  5: { matches: ['Roma-Inter', 'Fiorentina-Napoli', 'Juventus-Atalanta'], jolly: 'Parma-Genoa' },
  6: { matches: ['Sassuolo-Milan', 'Como-Roma', 'Cagliari-Juventus'], jolly: 'Genoa-Fiorentina' },
  7: { matches: ['Juventus-Lazio', 'Milan-Atalanta', 'Bologna-Inter'], jolly: 'Fiorentina-Como' },
  8: { matches: ['Udinese-Milan', 'Napoli-Roma', 'Inter-Fiorentina'], jolly: 'Cagliari-Bologna' },
  9: { matches: ['Monza-Napoli', 'Genoa-Juventus', 'Fiorentina-Atalanta'], jolly: 'Frosinone-Lecce' },
  10: { matches: ['Milan-Inter', 'Udinese-Roma', 'Juventus-Napoli'], jolly: 'Sassuolo-Fiorentina' },
  11: { matches: ['Napoli-Lazio', 'Inter-Como', 'Fiorentina-Juventus'], jolly: 'Genoa-Milan' },
  12: { matches: ['Parma-Roma', 'Bologna-Udinese', 'Atalanta-Inter'], jolly: 'Monza-Fiorentina' },
  13: { matches: ['Torino-Lazio', 'Sassuolo-Napoli', 'Como-Juventus'], jolly: 'Cagliari-Milan' },
  14: { matches: ['Lazio-Atalanta', 'Juventus-Udinese', 'Bologna-Roma'], jolly: 'Genoa-Torino' },
  15: { matches: ['Napoli-Milan', 'Lazio-Roma', 'Como-Bologna'], jolly: 'Cagliari-Venezia' },
  16: { matches: ['Roma-Juventus', 'Milan-Como', 'Atalanta-Napoli'], jolly: 'Frosinone-Lazio' },
  17: { matches: ['Parma-Napoli', 'Monza-Milan', 'Bologna-Juventus'], jolly: 'Fiorentina-Lazio' },
  18: { matches: ['Lazio-Inter', 'Juventus-Torino', 'Atalanta-Como'], jolly: 'Venezia-Roma' },
  19: { matches: ['Udinese-Napoli', 'Roma-Milan', 'Inter-Juventus'], jolly: 'Torino-Atalanta' },
  20: { matches: ['Parma-Inter', 'Napoli-Fiorentina', 'Atalanta-Roma'], jolly: 'Venezia-Frosinone' },
  21: { matches: ['Monza-Lazio', 'Como-Napoli', 'Bologna-Atalanta'], jolly: 'Fiorentina-Sassuolo' },
  22: { matches: ['Milan-Juventus', 'Atalanta-Fiorentina', 'Napoli-Inter'], jolly: 'Monza-Roma' },
  23: { matches: ['Atalanta-Lazio', 'Bologna-Milan', 'Roma-Torino'], jolly: 'Lecce-Napoli' },
  24: { matches: ['Bologna-Como', 'Inter-Milan', 'Napoli-Juventus'], jolly: 'Cagliari-Lazio' },
  25: { matches: ['Fiorentina-Inter', 'Lazio-Napoli', 'Sassuolo-Roma'], jolly: 'Juventus-Bologna' },
  26: { matches: ['Como-Milan', 'Inter-Atalanta', 'Monza-Juventus'], jolly: 'Torino-Fiorentina' },
  27: { matches: ['Juventus-Roma', 'Monza-Genoa', 'Udinese-Inter'], jolly: 'Sassuolo-Bologna' },
  28: { matches: ['Bologna-Napoli', 'Lazio-Juventus', 'Torino-Inter'], jolly: 'Venezia-Atalanta' },
  29: { matches: ['Atalanta-Milan', 'Juventus-Como', 'Parma-Lazio'], jolly: 'Fiorentina-Genoa' },
  30: { matches: ['Cagliari-Napoli', 'Genoa-Inter', 'Torino-Juventus'], jolly: 'Roma-Bologna' },
  31: { matches: ['Fiorentina-Milan', 'Inter-Roma', 'Parma-Como'], jolly: 'Cagliari-Atalanta' },
  32: { matches: ['Milan-Napoli', 'Monza-Inter', 'Roma-Lazio'], jolly: 'Venezia-Juventus' },
  33: { matches: ['Frosinone-Roma', 'Juventus-Fiorentina', 'Parma-Atalanta'], jolly: 'Inter-Bologna' },
  34: { matches: ['Atalanta-Juventus', 'Como-Inter', 'Lecce-Cagliari'], jolly: 'Milan-Lazio' },
  35: { matches: ['Fiorentina-Roma', 'Frosinone-Atalanta', 'Parma-Milan'], jolly: 'Napoli-Monza' },
  36: { matches: ['Juventus-Inter', 'Milan-Roma', 'Lecce-Fiorentina'], jolly: 'Como-Atalanta' },
  37: { matches: ['Inter-Lazio', 'Parma-Juventus', 'Frosinone-Cagliari'], jolly: 'Torino-Napoli' },
  38: { matches: ['Napoli-Atalanta', 'Sassuolo-Inter', 'Lecce-Venezia'], jolly: 'Lazio-Fiorentina' }
};

// helper per confrontare i nomi delle squadre
function isMatchMatch(apiHome: string, apiAway: string, pdfMatchString: string): boolean {
    const [pdfHome, pdfAway] = pdfMatchString.toLowerCase().split('-');

    const apiHomeLower = apiHome.toLowerCase();
    const apiAwayLower = apiAway.toLowerCase();

    // verifica se i nomi dell'API contengono la parola chiave del PDF
    return apiHomeLower.includes(pdfHome.trim()) && apiAwayLower.includes(pdfAway.trim());
}

// funzione principale
async function populateFixtures() {
    console.log("Inizio il download del calendario della Serie A...")

    try {
        const response = await fetch('http://api.football-data.org/v4/competitions/SA/matches?season=2026', {
            headers: {
                'X-Auth-Token': API_FOOTBALL_KEY
            }
        });

        if (!response.ok) throw new Error(`Errore API: ${response.status}`);

        const data = await response.json();
        const apiMatches = data.matches;

        console.log(`Trovate ${apiMatches.length} partite. Preparazione dati per Supabase...`);

        const matchesToInsert = apiMatches.map((match: any) => {
            const matchday = match.matchday;
            const homeName = match.homeTeam.name;
            const awayName = match.awayTeam.name;

            let is_sala_var = false;
            let is_jolly = false;

            // recupera la configurazione della sala VAR per questa giornata
            const varConfig = varSchedule[matchday];

            if (varConfig) {
                // controllo jolly
                if (isMatchMatch(homeName, awayName, varConfig.jolly)) {
                    is_sala_var = true;
                    is_jolly = true;
                }
                // controllo altre partite VAR
                else {
                    const isStandardVar = varConfig.matches.some(pdfMatch =>
                        isMatchMatch(homeName, awayName, pdfMatch)
                    );
                    if (isStandardVar) {
                        is_sala_var = true;
                    }
                }
            }

            return {
                api_fixture_id: match.id,
                match_day: matchday,
                home_team: match.homeTeam.shortName || homeName,
                away_team: match.awayTeam.shortName || awayName,
                status: match.status.toLowerCase(), // 'SCHEDULED' -> 'scheduled'
                match_date: match.utcDate,
                is_sala_var,
                is_jolly
            };
        });

        console.log("Salvataggio nel database in corso...");

        // Insert massivo su Supabase
        const { error } = await supabase
            .from('matches')
            .upsert(matchesToInsert, { onConflict: 'api_fixture_id' }); // upsert evita duplicati se lo lanci due volte!

        if (error) throw error;

        console.log("✅ Calendario caricato con successo!");

    } catch (error) {
        console.error("❌ Errore durante il popolamento:", error);
    }
}

populateFixtures();