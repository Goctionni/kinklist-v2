import { generateId } from '@/util/idGenerator';
import { InKinkCategory } from '../types/kinks';
import { Rating } from '../types/ratings';

export type ListMode = 'standard' | 'detailed';

interface RawKinkOption {
    name: string;
    visibleIn: ListMode[];
}

interface RawKinkCategory {
    name: string;
    subcategories: string[];
    kinks: RawKinkOption[];
}

const s: ListMode[] = ['standard', 'detailed'];
const d: ListMode[] = ['detailed'];

const RAW_DATA: RawKinkCategory[] = [
    {
        name: 'Bodies',
        subcategories: ['Attraction'],
        kinks: [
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
        kinks: [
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
    // ... (rest of the RAW_DATA exactly as in your 'main' branch, with "kinks" not "options") ...
    // For brevity - keep the rest of the categories/kinks in the same structure as above
];

// Build a lookup map: "CategoryName::KinkName" -> ListMode[]
export const kinkVisibilityMap: Map<string, ListMode[]> = new Map();
for (const cat of RAW_DATA) {
    const catModes = new Set<ListMode>();
    for (const kink of cat.kinks) {
        kinkVisibilityMap.set(`${cat.name}::${kink.name}`, kink.visibleIn);
        for (const m of kink.visibleIn) catModes.add(m);
    }
    kinkVisibilityMap.set(`__cat::${cat.name}`, Array.from(catModes));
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
export const getDefaultKinkContent = (defaultRating: string): InKinkCategory[] =>
    RAW_DATA.map((cat) => 
        createKinkCategory(
            cat.name,
            cat.subcategories,
            cat.kinks.map((k) => k.name),
            defaultRating,
        )
    );

export const getDefaultRatings = (): Rating[] => [
    { name: 'Not Entered', color: '#FFFFFF' },
    { name: 'Favorite',    color: '#6DB5FE' },
    { name: 'Like',        color: '#23FD22' },
    { name: 'Curious',     color: '#FDFD6B' },
    { name: 'No',          color: '#920000' },
    { name: 'Soft Limit',  color: '#DB6C00' },
    { name: 'Hard Limit',  color: '#3A0000' },
];