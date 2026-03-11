import { generateId } from '@/util/idGenerator';
import { InKinkCategory } from '../types/kinks';
import { Rating } from '../types/ratings';

export type ListMode = 'standard' | 'detailed';

// Internal raw data structure with visibility metadata
interface RawKinkOption {
    name: string;
    visibleIn: ListMode[];
}

interface RawKinkCategory {
    name: string;
    subcategories: string[];
    visibleIn: ListMode[];
    options: RawKinkOption[];
}

const s: ListMode[] = ['standard', 'detailed'];
const d: ListMode[] = ['detailed'];

const RAW_DATA: RawKinkCategory[] = [
    {
        name: 'Bodies',
        subcategories: ['Attraction'],
        visibleIn: s,
        options: [
            { name: 'Skinny', visibleIn: s },
            { name: 'Chubby', visibleIn: s },
            { name: 'Small breasts', visibleIn: s },
            { name: 'Large breasts', visibleIn: s },
            { name: 'Small cocks', visibleIn: s },
            { name: 'Large cocks', visibleIn: s },
            { name: 'Cut cocks', visibleIn: s },
            { name: 'Uncut cocks', visibleIn: s },
            { name: 'Small butts', visibleIn: s },
            { name: 'Big butts', visibleIn: s },
        ],
    },
    {
        name: 'Clothing',
        subcategories: ['Worn by Me', 'Worn by Partner'],
        visibleIn: s,
        options: [
            { name: 'Clothed sex', visibleIn: s },
            { name: 'Lingerie', visibleIn: s },
            { name: 'Stockings', visibleIn: s },
            { name: 'Corsets', visibleIn: s },
            { name: 'Leather clothing', visibleIn: s },
            { name: 'Latex / rubber clothing', visibleIn: s },
            { name: 'Spandex clothing', visibleIn: s },
            { name: 'Uniform', visibleIn: s },
            { name: 'Costume', visibleIn: s },
            { name: 'Cross-dressing', visibleIn: s },
            { name: 'Boots', visibleIn: d },
            { name: 'Masks', visibleIn: d },
            { name: 'PVC clothing', visibleIn: d },
        ],
    },
    {
        name: 'Groupings',
        subcategories: ['Scenario'],
        visibleIn: s,
        options: [
            { name: 'You and 1 male', visibleIn: s },
            { name: 'You and 1 female', visibleIn: s },
            { name: 'You and 1 trans female', visibleIn: s },
            { name: 'You and 1 trans male', visibleIn: s },
            { name: 'You and 1 male, 1 female', visibleIn: s },
            { name: 'You and 2 males', visibleIn: s },
            { name: 'You and 2 females', visibleIn: s },
            { name: 'Gangbang', visibleIn: s },
            { name: 'Orgy', visibleIn: s },
            { name: 'You and multiple males', visibleIn: d },
            { name: 'You and multiple females', visibleIn: d },
            { name: 'You and multiple males, multiple females', visibleIn: d },
        ],
    },
    {
        name: 'General',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Romance', visibleIn: s },
            { name: 'Affection', visibleIn: s },
            { name: 'Handjob', visibleIn: s },
            { name: 'Fingering', visibleIn: s },
            { name: 'Blowjob', visibleIn: s },
            { name: 'Deep throat', visibleIn: s },
            { name: 'Swallowing', visibleIn: s },
            { name: 'Facial', visibleIn: s },
            { name: 'Cunnilingus', visibleIn: s },
            { name: 'Face-sitting', visibleIn: s },
            { name: 'Edging', visibleIn: s },
            { name: 'Teasing', visibleIn: s },
            { name: 'Double penetration (vaginal)', visibleIn: s },
            { name: 'Dirty talk', visibleIn: d },
            { name: 'Kissing', visibleIn: d },
            { name: 'Mutual masturbation', visibleIn: d },
        ],
    },
    {
        name: 'Ass Play',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Anal toys', visibleIn: s },
            { name: 'Anal sex', visibleIn: s },
            { name: 'Pegging', visibleIn: s },
            { name: 'Rimming', visibleIn: s },
            { name: 'Anal training', visibleIn: s },
            { name: 'Prostate play', visibleIn: s },
            { name: 'Double penetration (anal)', visibleIn: s },
            { name: 'Anal fisting', visibleIn: s },
            { name: 'Enemas', visibleIn: d },
        ],
    },
    {
        name: 'Toys',
        subcategories: ['Used on Me', 'Used on Partner'],
        visibleIn: s,
        options: [
            { name: 'Dildos', visibleIn: s },
            { name: 'Plugs', visibleIn: s },
            { name: 'Vibrators', visibleIn: s },
            { name: 'Strap-ons', visibleIn: s },
            { name: 'Sex machines', visibleIn: s },
            { name: 'Sounding', visibleIn: s },
            { name: 'Remote toys', visibleIn: d },
            { name: 'Anal hooks', visibleIn: d },
        ],
    },
    {
        name: 'Restrictive',
        subcategories: ['Restrained', 'Restraining'],
        visibleIn: s,
        options: [
            { name: 'Gag', visibleIn: s },
            { name: 'Collar', visibleIn: s },
            { name: 'Leash', visibleIn: s },
            { name: 'Chastity', visibleIn: s },
            { name: 'Light bondage', visibleIn: s },
            { name: 'Heavy bondage', visibleIn: s },
            { name: 'Rope bondage', visibleIn: s },
            { name: 'Shibari', visibleIn: s },
            { name: 'Handcuffs', visibleIn: s },
            { name: 'Blindfolds', visibleIn: d },
            { name: 'Cuffs', visibleIn: d },
            { name: 'Spreader bars', visibleIn: d },
        ],
    },
    {
        name: 'Domination',
        subcategories: ['Dominant', 'Submissive'],
        visibleIn: s,
        options: [
            { name: 'Power exchange', visibleIn: s },
            { name: 'Total power exchange (TPE)', visibleIn: s },
            { name: 'Master / slave', visibleIn: s },
            { name: 'Owner / property', visibleIn: s },
            { name: 'DD/lg', visibleIn: s },
            { name: 'DD/lb', visibleIn: s },
            { name: 'MD/lg', visibleIn: s },
            { name: 'MD/lb', visibleIn: s },
            { name: 'Pet play', visibleIn: s },
            { name: 'Puppy play', visibleIn: s },
            { name: 'Kitten play', visibleIn: s },
            { name: 'Brat', visibleIn: s },
            { name: 'Brat tamer', visibleIn: s },
            { name: 'Discipline', visibleIn: s },
            { name: 'Begging', visibleIn: s },
            { name: 'Handler / pet', visibleIn: d },
        ],
    },
    {
        name: 'Control',
        subcategories: ['Controlling', 'Controlled'],
        visibleIn: s,
        options: [
            { name: 'Forced orgasm', visibleIn: s },
            { name: 'Orgasm control', visibleIn: s },
            { name: 'Orgasm denial', visibleIn: s },
            { name: 'Sexual deprivation', visibleIn: s },
        ],
    },
    {
        name: 'Humiliation',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Humiliation', visibleIn: s },
            { name: 'Name calling', visibleIn: s },
            { name: 'Verbal humiliation', visibleIn: s },
            { name: 'Forced feminization', visibleIn: s },
            { name: 'Forced masturbation', visibleIn: s },
            { name: 'Forced servitude', visibleIn: s },
            { name: 'Humiliation (private)', visibleIn: d },
            { name: 'Humiliation (public)', visibleIn: d },
        ],
    },
    {
        name: 'Touch & Stimulation',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Body worship', visibleIn: s },
            { name: 'Cock worship', visibleIn: s },
            { name: 'Pussy worship', visibleIn: s },
            { name: 'Ass worship', visibleIn: s },
            { name: 'Boot worship', visibleIn: s },
            { name: 'Foot worship', visibleIn: s },
            { name: 'Hair pulling', visibleIn: s },
            { name: 'Tickling', visibleIn: s },
            { name: 'Sensory play', visibleIn: s },
            { name: 'Electro stimulation', visibleIn: s },
            { name: 'Temperature play', visibleIn: s },
            { name: 'Nipple play', visibleIn: d },
        ],
    },
    {
        name: 'Pain',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Light pain', visibleIn: s },
            { name: 'Heavy pain', visibleIn: s },
            { name: 'Nipple clamps', visibleIn: s },
            { name: 'Caning', visibleIn: s },
            { name: 'Flogging', visibleIn: s },
            { name: 'Spanking', visibleIn: s },
            { name: 'Pussy spanking', visibleIn: s },
            { name: 'Paddling', visibleIn: s },
            { name: 'Whipping', visibleIn: s },
            { name: 'Riding crop', visibleIn: s },
            { name: 'Face slapping', visibleIn: s },
            { name: 'Cock & Ball Torture (CBT)', visibleIn: s },
            { name: 'Wax play', visibleIn: s },
            { name: 'Biting', visibleIn: s },
            { name: 'Scratching', visibleIn: s },
            { name: 'Clamps', visibleIn: d },
            { name: 'Breast whipping', visibleIn: d },
        ],
    },
    {
        name: 'Cum-Related',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Cum play', visibleIn: s },
            { name: 'Creampie', visibleIn: s },
            { name: 'Breeding', visibleIn: s },
            { name: 'Anal breeding', visibleIn: s },
            { name: 'Swallowing', visibleIn: s },
            { name: 'Bukkake', visibleIn: d },
        ],
    },
    {
        name: 'Fluids',
        subcategories: ['Giving', 'Receiving'],
        visibleIn: s,
        options: [
            { name: 'Spit play', visibleIn: s },
            { name: 'Lactation', visibleIn: s },
            { name: 'Blood play', visibleIn: s },
            { name: 'Watersports', visibleIn: s },
            { name: 'Scat', visibleIn: s },
            { name: 'Golden showers', visibleIn: d },
        ],
    },
    {
        name: 'Relationship / Partner Dynamics',
        subcategories: ['Role'],
        visibleIn: s,
        options: [
            { name: 'Cuckold', visibleIn: s },
            { name: 'Hotwife', visibleIn: s },
            { name: 'Bull', visibleIn: s },
            { name: 'Cumdump', visibleIn: s },
            { name: 'Sub sharing (by Dom)', visibleIn: s },
            { name: 'Sub loaning (by Dom)', visibleIn: s },
            { name: 'Sub used by others (Dom present)', visibleIn: s },
            { name: 'Hotwife sharing', visibleIn: d },
            { name: 'Sub displayed for others', visibleIn: d },
        ],
    },
    {
        name: 'Roleplay',
        subcategories: ['Participation'],
        visibleIn: s,
        options: [
            { name: 'Age play', visibleIn: s },
            { name: 'Pet play', visibleIn: s },
            { name: 'Pony play', visibleIn: s },
            { name: 'Medical scenes', visibleIn: s },
            { name: 'Free use', visibleIn: s },
            { name: 'Primal play', visibleIn: d },
            { name: 'Teacher / student', visibleIn: d },
            { name: 'Boss / employee', visibleIn: d },
        ],
    },
    {
        name: 'Surrealism',
        subcategories: ['Participation'],
        visibleIn: s,
        options: [
            { name: 'Furry', visibleIn: s },
            { name: 'Vore', visibleIn: s },
            { name: 'Tentacles', visibleIn: s },
            { name: 'Monster', visibleIn: s },
            { name: 'Alien', visibleIn: s },
            { name: 'Ghost', visibleIn: s },
            { name: 'Transformation', visibleIn: d },
        ],
    },
    {
        name: 'Exhibition',
        subcategories: ['Performer', 'Observer'],
        visibleIn: s,
        options: [
            { name: 'Exhibitionism', visibleIn: s },
            { name: 'Voyeurism', visibleIn: s },
            { name: 'Erotic photography', visibleIn: s },
            { name: 'Public play', visibleIn: s },
            { name: 'Outdoor play', visibleIn: d },
        ],
    },
    {
        name: 'Taboo',
        subcategories: ['Interest'],
        visibleIn: s,
        options: [
            { name: 'Incest', visibleIn: s },
            { name: 'Age gap', visibleIn: s },
            { name: 'Raceplay', visibleIn: s },
            { name: 'Black New World Order (BNWO)', visibleIn: s },
            { name: 'Cheating', visibleIn: s },
        ],
    },
    {
        name: 'No Consent',
        subcategories: ['Aggressor', 'Target'],
        visibleIn: s,
        options: [
            { name: 'Consensual non-consent (CNC)', visibleIn: s },
            { name: 'Somnophilia', visibleIn: s },
        ],
    },
];

// Build a lookup map: "CategoryName::KinkName" -> ListMode[]
// Export this map so App.vue can filter visibility without changing InKinkCategory type.
export const kinkVisibilityMap: Map<string, ListMode[]> = new Map();
for (const cat of RAW_DATA) {
    for (const opt of cat.options) {
        kinkVisibilityMap.set(`${cat.name}::${opt.name}`, opt.visibleIn);
    }
    // Store category-level visibility too
    kinkVisibilityMap.set(`__cat::${cat.name}`, cat.visibleIn);
}

const createKinkCategory = (name: string, subcategories: string[], kinks: string[], defaultRating: string): InKinkCategory => ({
    id: generateId(),
    name,
    subcategories,
    kinks: kinks.map((kinkname) => ({
        id: generateId(),
        name: kinkname,
        ratings: subcategories.reduce((map: Record<string, string>, subcategory: string) => ({ ...map, [subcategory]: defaultRating }), {}),
    })),
});

// getDefaultKinkContent returns ALL kinks (both standard and detailed).
// Filtering by mode is done in App.vue using kinkVisibilityMap.
export const getDefaultKinkContent = (defaultRating: string): InKinkCategory[] =>
    RAW_DATA.map((cat) =>
        createKinkCategory(
            cat.name,
            cat.subcategories,
            cat.options.map((o) => o.name),
            defaultRating,
        )
    );

export const getDefaultRatings = (): Rating[] => [
    { name: 'Not Entered', color: '#FFF' },
    { name: 'Favorite', color: '#6DB5FE' },
    { name: 'Like', color: '#23FD22' },
    { name: 'Curious', color: '#FDFD6B' },
    { name: 'No', color: '#920000' },
    { name: 'Soft Limit', color: '#DB6C00' },
    { name: 'Hard Limit', color: '#5a0000' },
];