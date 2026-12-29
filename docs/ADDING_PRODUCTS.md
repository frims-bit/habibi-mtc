# Ajouter des catégories, marques et produits

L'ensemble du catalogue est piloté par des fichiers TypeScript typés dans `src/data/`. Vous n'avez pas besoin de modifier les composants d'interface pour enrichir le catalogue.

## 1. Ajouter une nouvelle catégorie

Ouvrez `src/data/categories.ts` et ajoutez un objet au tableau `categories` :

```ts
{
  id: "ventilateurs",
  slug: "ventilateurs",
  name: "Ventilateurs",
  shortDescription: "Ventilateurs sur pied, de table et muraux.",
  group: "electromenager", // "electromenager" | "energie" | "autres"
  iconName: "Wind",
  accent: "orange", // "royal" | "coral" | "red" | "orange"
}
```

La catégorie apparaîtra automatiquement sur la page d'accueil, dans les filtres du catalogue et dans les liens de navigation du pied de page.

## 2. Ajouter une marque partenaire

1. Déposez le logo officiel (SVG ou PNG transparent) dans `public/brands/`, par exemple `public/brands/ma-marque.svg`.
2. Ajoutez l'entrée dans `src/data/brands.ts` :

```ts
{
  id: "ma-marque",
  slug: "ma-marque",
  name: "MA MARQUE",
  logoUrl: "/brands/ma-marque.svg",
  description: "Présentation courte de la marque.",
  confirmed: true,
}
```

## 3. Ajouter un nouveau produit

1. Déposez les photos officielles du produit dans `public/products/<slug>/`.
2. Ajoutez l'objet dans `src/data/products.ts` :

```ts
{
  id: "frigo-ref-123",
  slug: "refrigerateur-neon-ref-123",
  name: "Réfrigérateur NEON REF-123",
  brandId: "neon",
  categoryId: "refrigerateurs",
  shortDescription: "Description courte affichée sur la carte produit.",
  description: "Description complète affichée sur la fiche produit.",
  specifications: [
    { label: "Référence", value: "REF-123" },
    { label: "Capacité", value: "À renseigner" },
  ],
  images: ["/products/refrigerateur-neon-ref-123/face.webp"],
  isDemo: false,
  featured: true,
  has3D: false,
  price: {
    amount: null,
    currency: "XOF",
    displayMode: "on_request", // ou "fixed" avec un montant réel
  },
  availability: "in_stock", // "in_stock" | "on_order" | "unknown"
}
```

> **Note sur les prix :** pour afficher les tarifs réels lorsque les montants sont renseignés, passez `pricingDisplayMode: "show_when_available"` dans `src/config/store.ts`.
