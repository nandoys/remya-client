
export interface SubCategory {
    id: string;
    label: string;
    image: string; // URL for the subcategory image
}

export interface Category {
    id: string;
    label: string;
    icon?: string; // Optional icon name
    image: string; // Main category image
    subcategories: SubCategory[];
}

export const CATEGORIES: Category[] = [
    {
        id: 'electronics',
        label: 'Électronique & High-Tech',
        image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?auto=format&fit=crop&q=80&w=300&h=200',
        subcategories: [
            { id: 'smartphones', label: 'Smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'laptops', label: 'Ordinateurs Portables', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'audio', label: 'Audio & Casques', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'cameras', label: 'Appareils Photo', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'tv', label: 'Téléviseurs & Cinéma', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=100&h=100' }
        ]
    },
    {
        id: 'fashion',
        label: 'Mode & Accessoires',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=300&h=200',
        subcategories: [
            { id: 'men', label: 'Homme', image: 'https://images.unsplash.com/photo-1488161628813-99425260147b?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'women', label: 'Femme', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'kids', label: 'Enfant', image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'shoes', label: 'Chaussures', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'watches', label: 'Montres & Bijoux', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=100&h=100' }
        ]
    },
    {
        id: 'home',
        label: 'Maison & Cuisine',
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=300&h=200',
        subcategories: [
            { id: 'furniture', label: 'Meubles', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'decoration', label: 'Décoration', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'kitchen', label: 'Cuisine', image: 'https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'bedding', label: 'Literie', image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=100&h=100' }
        ]
    },
    {
        id: 'beauty',
        label: 'Beauté & Santé',
        image: 'https://images.unsplash.com/photo-1522335789203-abd6523f435e?auto=format&fit=crop&q=80&w=300&h=200',
        subcategories: [
            { id: 'makeup', label: 'Maquillage', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'skincare', label: 'Soins de la peau', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'perfume', label: 'Parfums', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=100&h=100' }
        ]
    },
    {
        id: 'sports',
        label: 'Sports & Loisirs',
        image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=300&h=200',
        subcategories: [
            { id: 'fitness', label: 'Fitness', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'cycling', label: 'Cyclisme', image: 'https://images.unsplash.com/photo-1485965120184-e224f723d621?auto=format&fit=crop&q=80&w=100&h=100' },
            { id: 'team_sports', label: 'Sports d\'équipe', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=100&h=100' }
        ]
    }
];
