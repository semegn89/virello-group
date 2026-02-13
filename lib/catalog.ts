export type CategoryId = 'mixed' | 'brokerage' | 'foodBeverage' | 'motorcycle';

export interface CatalogProduct {
  sku: string;
  name: string;
  category: CategoryId;
  description?: string;
}

const mixedProducts: CatalogProduct[] = [
  { sku: 'MIX-001', name: 'General Merchandise Lot A', category: 'mixed', description: 'Assorted consumer goods batch' },
  { sku: 'MIX-002', name: 'General Merchandise Lot B', category: 'mixed' },
  { sku: 'MIX-003', name: 'Household Goods Pack', category: 'mixed' },
  { sku: 'MIX-004', name: 'Stationery & Office Bulk', category: 'mixed' },
  { sku: 'MIX-005', name: 'Textiles Mixed Lot', category: 'mixed' },
  { sku: 'MIX-006', name: 'Hardware Assortment', category: 'mixed' },
  { sku: 'MIX-007', name: 'Cleaning Supplies Bulk', category: 'mixed' },
  { sku: 'MIX-008', name: 'Mixed Retail Pack', category: 'mixed' },
  { sku: 'MIX-009', name: 'Electronics Accessories Lot', category: 'mixed' },
  { sku: 'MIX-010', name: 'Seasonal Goods Batch', category: 'mixed' },
];

const brokerageProducts: CatalogProduct[] = [
  { sku: 'BRK-001', name: 'Brokerage Lot — Consumer', category: 'brokerage' },
  { sku: 'BRK-002', name: 'Brokerage Lot — Industrial', category: 'brokerage' },
  { sku: 'BRK-003', name: 'Diverse Goods Package 1', category: 'brokerage' },
  { sku: 'BRK-004', name: 'Diverse Goods Package 2', category: 'brokerage' },
  { sku: 'BRK-005', name: 'Sourced Batch A', category: 'brokerage' },
  { sku: 'BRK-006', name: 'Sourced Batch B', category: 'brokerage' },
  { sku: 'BRK-007', name: 'Intermediation Lot 1', category: 'brokerage' },
  { sku: 'BRK-008', name: 'Intermediation Lot 2', category: 'brokerage' },
  { sku: 'BRK-009', name: 'Multi-category Pack', category: 'brokerage' },
  { sku: 'BRK-010', name: 'Custom Sourcing Package', category: 'brokerage' },
];

const foodBeverageProducts: CatalogProduct[] = [
  { sku: 'FBT-001', name: 'Beverages Batch', category: 'foodBeverage' },
  { sku: 'FBT-002', name: 'Dry Food Lot', category: 'foodBeverage' },
  { sku: 'FBT-003', name: 'Canned Goods Pack', category: 'foodBeverage' },
  { sku: 'FBT-004', name: 'Snacks & Confectionery', category: 'foodBeverage' },
  { sku: 'FBT-005', name: 'Beverage Mix Lot', category: 'foodBeverage' },
  { sku: 'FBT-006', name: 'Food Service Pack', category: 'foodBeverage' },
  { sku: 'FBT-007', name: 'Tobacco-Related Lot', category: 'foodBeverage' },
  { sku: 'FBT-008', name: 'Bulk Beverage', category: 'foodBeverage' },
  { sku: 'FBT-009', name: 'Pantry Staples Batch', category: 'foodBeverage' },
  { sku: 'FBT-010', name: 'Food & Beverage Combo', category: 'foodBeverage' },
];

const motorcycleProducts: CatalogProduct[] = [
  { sku: 'MOT-001', name: 'Motorcycle Parts Kit A', category: 'motorcycle' },
  { sku: 'MOT-002', name: 'Motorcycle Parts Kit B', category: 'motorcycle' },
  { sku: 'MOT-003', name: 'Accessories Lot', category: 'motorcycle' },
  { sku: 'MOT-004', name: 'Riding Gear Batch', category: 'motorcycle' },
  { sku: 'MOT-005', name: 'Spare Parts Pack', category: 'motorcycle' },
  { sku: 'MOT-006', name: 'Lubricants & Care', category: 'motorcycle' },
  { sku: 'MOT-007', name: 'Electrical Components', category: 'motorcycle' },
  { sku: 'MOT-008', name: 'Body & Frame Parts', category: 'motorcycle' },
  { sku: 'MOT-009', name: 'Engine Parts Lot', category: 'motorcycle' },
  { sku: 'MOT-010', name: 'Full Parts Assortment', category: 'motorcycle' },
];

export const categories: { id: CategoryId; nameKey: string }[] = [
  { id: 'mixed', nameKey: 'catalog.mixed' },
  { id: 'brokerage', nameKey: 'catalog.brokerage' },
  { id: 'foodBeverage', nameKey: 'catalog.foodBeverage' },
  { id: 'motorcycle', nameKey: 'catalog.motorcycle' },
];

export const productsByCategory: Record<CategoryId, CatalogProduct[]> = {
  mixed: mixedProducts,
  brokerage: brokerageProducts,
  foodBeverage: foodBeverageProducts,
  motorcycle: motorcycleProducts,
};

export const allProducts: CatalogProduct[] = [
  ...mixedProducts,
  ...brokerageProducts,
  ...foodBeverageProducts,
  ...motorcycleProducts,
];
