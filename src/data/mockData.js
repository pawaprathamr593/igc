// Mock Data Store extracted from IDIMS prototype

export const BST_INITIAL_DATA = {
  tab: 'assigned',
  page: 1,
  perPage: 10,
  query: '',
  created: [
    {
      id: 'SRC-001',
      source: 'Product Master',
      start: '2026-01-05',
      due: '2026-03-31',
      createdBy: 'Parth Lakare',
      assignee: 'Arjun Mehta',
      products: 14,
      completed: 14,
      title: 'Q1 Bulk Grain & Spices Procurement',
      status: 'Completed',
      items: [
        { id: 1, name: 'Premium Basmati Rice 1121', code: 'PRD-001', category: 'Grains', targetPrice: 85.00, status: 'Completed', clarityFile: 'basmati_spec_v2.pdf', supplier: 'AgroSource Pvt. Ltd.', supplierPrice: 82.50 },
        { id: 2, name: 'Organic Whole Wheat Sharbati', code: 'PRD-002', category: 'Grains', targetPrice: 42.00, status: 'Completed', clarityFile: 'wheat_lab_cert.pdf', supplier: 'FreshHarvest Foods', supplierPrice: 40.00 },
        { id: 3, name: 'Kashmiri Saffron Grade A1', code: 'PRD-003', category: 'Spices', targetPrice: 1850.00, status: 'Completed', clarityFile: 'saffron_iso_test.pdf', supplier: 'Himalayan Organics', supplierPrice: 1800.00 },
        { id: 4, name: 'Malabar Black Pepper 550GL', code: 'PRD-004', category: 'Spices', targetPrice: 520.00, status: 'Completed', clarityFile: 'pepper_spec_sheet.pdf', supplier: 'Coastal Spices Co.', supplierPrice: 510.00 },
        { id: 5, name: 'Organic Turmeric High Curcumin 5%', code: 'PRD-005', category: 'Spices', targetPrice: 165.00, status: 'Completed', clarityFile: 'turmeric_clarity.pdf', supplier: 'Apex Spices Ltd.', supplierPrice: 160.00 },
        { id: 6, name: 'Guntur Red Chilli S17', code: 'PRD-006', category: 'Spices', targetPrice: 210.00, status: 'Completed', clarityFile: 'chilli_moisture_report.pdf', supplier: 'Andhra Spice Hub', supplierPrice: 205.00 },
        { id: 7, name: 'Cardamom Green Bold 8mm', code: 'PRD-007', category: 'Spices', targetPrice: 2400.00, status: 'Completed', clarityFile: 'cardamom_spec.pdf', supplier: 'Kerala Spices Board', supplierPrice: 2350.00 },
        { id: 8, name: 'Cumin Seeds Unjha Special 99.5%', code: 'PRD-008', category: 'Spices', targetPrice: 310.00, status: 'Completed', clarityFile: 'cumin_purity.pdf', supplier: 'Gujarat Agro Corp', supplierPrice: 300.00 },
        { id: 9, name: 'Coriander Seeds Eagle Grade', code: 'PRD-009', category: 'Spices', targetPrice: 135.00, status: 'Completed', clarityFile: 'coriander_spec.pdf', supplier: 'Rajasthan Spices', supplierPrice: 130.00 },
        { id: 10, name: 'Mustard Seeds Micro Black', code: 'PRD-010', category: 'Seeds', targetPrice: 95.00, status: 'Completed', clarityFile: 'mustard_report.pdf', supplier: 'AgroSource Pvt. Ltd.', supplierPrice: 92.00 },
        { id: 11, name: 'Fenugreek Bold Yellow', code: 'PRD-011', category: 'Spices', targetPrice: 88.00, status: 'Completed', clarityFile: 'fenugreek_spec.pdf', supplier: 'FreshHarvest Foods', supplierPrice: 85.00 },
        { id: 12, name: 'Cloves Premium Madagascar', code: 'PRD-012', category: 'Spices', targetPrice: 780.00, status: 'Completed', clarityFile: 'cloves_grading.pdf', supplier: 'Island Spices Ltd.', supplierPrice: 760.00 },
        { id: 13, name: 'Nutmeg Whole with Mace', code: 'PRD-013', category: 'Spices', targetPrice: 620.00, status: 'Completed', clarityFile: 'nutmeg_spec.pdf', supplier: 'Kerala Spices Board', supplierPrice: 610.00 },
        { id: 14, name: 'Star Anise Autumn Crop', code: 'PRD-014', category: 'Spices', targetPrice: 490.00, status: 'Completed', clarityFile: 'staranise_cert.pdf', supplier: 'Apex Spices Ltd.', supplierPrice: 475.00 }
      ]
    },
    {
      id: 'SRC-003',
      source: 'Product Master',
      start: '2026-02-01',
      due: '2026-04-15',
      createdBy: 'Parth Lakare',
      assignee: 'Priya Sharma',
      products: 9,
      completed: 6,
      title: 'Packaging Materials Sourcing - H1',
      status: 'In Progress',
      items: [
        { id: 1, name: 'Corrugated Box 5-Ply 400x300x250', code: 'PKG-001', category: 'Packaging', targetPrice: 45.00, status: 'Completed', clarityFile: 'box_5ply_dwg.pdf', supplier: 'PackWell Industries', supplierPrice: 43.50 },
        { id: 2, name: 'HDPE Woven Sack 50kg Laminated', code: 'PKG-002', category: 'Packaging', targetPrice: 28.00, status: 'Completed', clarityFile: 'hdpe_sack_spec.pdf', supplier: 'PolyPack Ltd.', supplierPrice: 27.00 },
        { id: 3, name: 'Food Grade Pouch 1kg Zipper', code: 'PKG-003', category: 'Packaging', targetPrice: 6.50, status: 'Completed', clarityFile: 'pouch_barrier_cert.pdf', supplier: 'FlexiPack Solutions', supplierPrice: 6.20 },
        { id: 4, name: 'Printed BOPP Tape 48mm x 65m', code: 'PKG-004', category: 'Packaging', targetPrice: 38.00, status: 'Completed', clarityFile: 'bopp_print_proof.pdf', supplier: 'TapeKraft India', supplierPrice: 36.50 },
        { id: 5, name: 'Wooden Pallet Heat Treated EURO', code: 'PKG-005', category: 'Packaging', targetPrice: 650.00, status: 'Completed', clarityFile: 'pallet_ispm15.pdf', supplier: 'TimberCraft Logi', supplierPrice: 640.00 },
        { id: 6, name: 'Stretch Wrap Film 23 Micron 500mm', code: 'PKG-006', category: 'Packaging', targetPrice: 195.00, status: 'Completed', clarityFile: 'stretch_film_tds.pdf', supplier: 'FlexiPack Solutions', supplierPrice: 190.00 },
        { id: 7, name: 'Desiccant Bags 100g Silica Gel', code: 'PKG-007', category: 'Packaging', targetPrice: 12.00, status: 'Pending', clarityFile: 'silica_msds.pdf', supplier: null, supplierPrice: null },
        { id: 8, name: 'Tamper Evident Security Seals', code: 'PKG-008', category: 'Packaging', targetPrice: 8.50, status: 'Pending', clarityFile: 'seal_barcode_spec.pdf', supplier: null, supplierPrice: null },
        { id: 9, name: 'Barcode Thermal Transfer Labels 100x150', code: 'PKG-009', category: 'Packaging', targetPrice: 0.85, status: 'Pending', clarityFile: 'label_adhesive_tds.pdf', supplier: null, supplierPrice: null }
      ]
    },
    {
      id: 'SRC-005',
      source: 'Product Master',
      start: '2026-02-10',
      due: '2026-05-01',
      createdBy: 'Parth Lakare',
      assignee: 'Vikram Sengupta',
      products: 18,
      completed: 11,
      title: 'Processed Food Ingredients & Emulsifiers',
      status: 'In Progress',
      items: [
        { id: 1, name: 'Soy Lecithin Liquid Non-GMO', code: 'ING-001', category: 'Ingredients', targetPrice: 180.00, status: 'Completed', clarityFile: 'lecithin_spec.pdf', supplier: 'BioChem Ingredients', supplierPrice: 175.00 },
        { id: 2, name: 'Xanthan Gum 200 Mesh Food Grade', code: 'ING-002', category: 'Ingredients', targetPrice: 420.00, status: 'Completed', clarityFile: 'xanthan_coa.pdf', supplier: 'PureFood Chem', supplierPrice: 410.00 },
        { id: 3, name: 'Citric Acid Anhydrous USP', code: 'ING-003', category: 'Ingredients', targetPrice: 115.00, status: 'Completed', clarityFile: 'citric_acid_halal.pdf', supplier: 'PureFood Chem', supplierPrice: 110.00 },
        { id: 4, name: 'Sodium Benzoate Preservative', code: 'ING-004', category: 'Ingredients', targetPrice: 145.00, status: 'Completed', clarityFile: 'benzoate_fssai.pdf', supplier: 'BioChem Ingredients', supplierPrice: 140.00 },
        { id: 5, name: 'Liquid Glucose 84 Brix High DE', code: 'ING-005', category: 'Ingredients', targetPrice: 48.00, status: 'Completed', clarityFile: 'glucose_spec.pdf', supplier: 'Starch Agro Ltd.', supplierPrice: 46.50 },
        { id: 6, name: 'Corn Starch Food Grade Powder', code: 'ING-006', category: 'Ingredients', targetPrice: 36.00, status: 'Completed', clarityFile: 'corn_starch_coa.pdf', supplier: 'Starch Agro Ltd.', supplierPrice: 35.00 },
        { id: 7, name: 'Maltodextrin DE 15-20', code: 'ING-007', category: 'Ingredients', targetPrice: 72.00, status: 'Completed', clarityFile: 'maltodextrin_spec.pdf', supplier: 'Starch Agro Ltd.', supplierPrice: 70.00 },
        { id: 8, name: 'Cocoa Powder Alkalized 10-12%', code: 'ING-008', category: 'Ingredients', targetPrice: 340.00, status: 'Completed', clarityFile: 'cocoa_origin_cert.pdf', supplier: 'ChocoImports India', supplierPrice: 330.00 },
        { id: 9, name: 'Vanilla Extract Pure Bourbon 2-Fold', code: 'ING-009', category: 'Ingredients', targetPrice: 4800.00, status: 'Completed', clarityFile: 'vanilla_chromatography.pdf', supplier: 'FlavorCraft Labs', supplierPrice: 4700.00 },
        { id: 10, name: 'Potassium Sorbate Granular', code: 'ING-010', category: 'Ingredients', targetPrice: 310.00, status: 'Completed', clarityFile: 'sorbate_coa.pdf', supplier: 'PureFood Chem', supplierPrice: 300.00 },
        { id: 11, name: 'Ascorbic Acid Vitamin C USP', code: 'ING-011', category: 'Ingredients', targetPrice: 580.00, status: 'Completed', clarityFile: 'vitaminc_pharma.pdf', supplier: 'BioChem Ingredients', supplierPrice: 570.00 },
        { id: 12, name: 'Guar Gum Powder 5000 CPS', code: 'ING-012', category: 'Ingredients', targetPrice: 190.00, status: 'Pending', clarityFile: 'guargum_viscosity.pdf', supplier: null, supplierPrice: null },
        { id: 13, name: 'Caramel Color Class IV E150d', code: 'ING-013', category: 'Ingredients', targetPrice: 95.00, status: 'Pending', clarityFile: 'caramel_spec.pdf', supplier: null, supplierPrice: null },
        { id: 14, name: 'Dextrose Monohydrate USP', code: 'ING-014', category: 'Ingredients', targetPrice: 52.00, status: 'Pending', clarityFile: 'dextrose_coa.pdf', supplier: null, supplierPrice: null },
        { id: 15, name: 'Pectin Citrus High Methoxyl', code: 'ING-015', category: 'Ingredients', targetPrice: 1100.00, status: 'Pending', clarityFile: 'pectin_gel_strength.pdf', supplier: null, supplierPrice: null },
        { id: 16, name: 'Calcium Propionate Anti-Mould', code: 'ING-016', category: 'Ingredients', targetPrice: 130.00, status: 'Pending', clarityFile: 'calcium_prop_cert.pdf', supplier: null, supplierPrice: null },
        { id: 17, name: 'Mono Diglycerides DMG 90%', code: 'ING-017', category: 'Ingredients', targetPrice: 260.00, status: 'Pending', clarityFile: 'dmg_emulsifier_spec.pdf', supplier: null, supplierPrice: null },
        { id: 18, name: 'Modified Tapioca Starch E1442', code: 'ING-018', category: 'Ingredients', targetPrice: 85.00, status: 'Pending', clarityFile: 'tapioca_freeze_thaw.pdf', supplier: null, supplierPrice: null }
      ]
    },
    {
      id: 'SRC-007',
      source: 'Manual Entry',
      start: '2026-02-15',
      due: '2026-03-15',
      createdBy: 'Parth Lakare',
      assignee: 'Arjun Mehta',
      products: 5,
      completed: 2,
      title: 'Specialty Cold Storage Insulated Containers',
      status: 'Overdue',
      items: [
        { id: 1, name: 'PUF Insulated Ice Box 100L', code: 'MAN-001', category: 'Logistics', targetPrice: 3200.00, status: 'Completed', clarityFile: 'icebox_thermal_test.pdf', supplier: 'ThermaPack India', supplierPrice: 3100.00 },
        { id: 2, name: 'Phase Change Material PCM Pack -20C', code: 'MAN-002', category: 'Logistics', targetPrice: 180.00, status: 'Completed', clarityFile: 'pcm_datasheet.pdf', supplier: 'CoolChain Solutions', supplierPrice: 175.00 },
        { id: 3, name: 'Digital Temperature Data Logger USB', code: 'MAN-003', category: 'Logistics', targetPrice: 450.00, status: 'Pending', clarityFile: 'logger_calibration.pdf', supplier: null, supplierPrice: null },
        { id: 4, name: 'Dry Ice Pellets 9mm Insulated Drum', code: 'MAN-004', category: 'Consumables', targetPrice: 45.00, status: 'Pending', clarityFile: 'dry_ice_hazard.pdf', supplier: null, supplierPrice: null },
        { id: 5, name: 'VIP Vacuum Insulated Panel Container 50L', code: 'MAN-005', category: 'Logistics', targetPrice: 9500.00, status: 'Pending', clarityFile: 'vip_container_spec.pdf', supplier: null, supplierPrice: null }
      ]
    }
  ],
  assigned: [
    {
      id: 'SRC-002',
      source: 'Product Master',
      start: '2026-01-10',
      due: '2026-03-25',
      createdBy: 'Rohan Deshmukh',
      assignee: 'Parth Lakare',
      products: 13,
      completed: 8,
      title: 'Edible Oils & Dairy Fat Procurement Target',
      status: 'In Progress',
      items: [
        { id: 1, name: 'Refined Sunflower Oil Grade A', code: 'OIL-001', category: 'Edible Oils', targetPrice: 110.00, status: 'Completed', clarityFile: 'sunflower_ffa_test.pdf', supplier: 'Adani Wilmar Ltd.', supplierPrice: 108.50 },
        { id: 2, name: 'Cold Pressed Mustard Oil Kachi Ghani', code: 'OIL-002', category: 'Edible Oils', targetPrice: 145.00, status: 'Completed', clarityFile: 'mustard_pungency_cert.pdf', supplier: 'AgroSource Pvt. Ltd.', supplierPrice: 142.00 },
        { id: 3, name: 'Extra Virgin Olive Oil Spanish 0.2% FFA', code: 'OIL-003', category: 'Edible Oils', targetPrice: 750.00, status: 'Completed', clarityFile: 'evoo_lab_analysis.pdf', supplier: 'Mediterranean Oils', supplierPrice: 730.00 },
        { id: 4, name: 'Refined Palm Olein CP8 / CP10', code: 'OIL-004', category: 'Edible Oils', targetPrice: 88.00, status: 'Completed', clarityFile: 'palmolein_spec.pdf', supplier: 'Ruchi Soya Industries', supplierPrice: 86.00 },
        { id: 5, name: 'Anhydrous Milk Fat AMF 99.8%', code: 'FAT-001', category: 'Dairy Fat', targetPrice: 540.00, status: 'Completed', clarityFile: 'amf_dairy_cert.pdf', supplier: 'Amul Dairy Co-op', supplierPrice: 535.00 },
        { id: 6, name: 'Desi Cow Ghee Bilona Method', code: 'FAT-002', category: 'Dairy Fat', targetPrice: 680.00, status: 'Completed', clarityFile: 'ghee_rm_value_report.pdf', supplier: 'Vedic Pure Foods', supplierPrice: 670.00 },
        { id: 7, name: 'Cocoa Butter Deodorized Prime Press', code: 'FAT-003', category: 'Fats', targetPrice: 620.00, status: 'Completed', clarityFile: 'cocoa_butter_spec.pdf', supplier: 'ChocoImports India', supplierPrice: 610.00 },
        { id: 8, name: 'Interesterified Specialty Bakery Shortening', code: 'FAT-004', category: 'Fats', targetPrice: 125.00, status: 'Completed', clarityFile: 'shortening_slip_point.pdf', supplier: 'Adani Wilmar Ltd.', supplierPrice: 122.00 },
        { id: 9, name: 'Cold Pressed Sesame Oil Gingelly', code: 'OIL-005', category: 'Edible Oils', targetPrice: 220.00, status: 'Pending', clarityFile: 'sesame_purity_test.pdf', supplier: null, supplierPrice: null },
        { id: 10, name: 'Organic Coconut Oil Virgin Cold Pressed', code: 'OIL-006', category: 'Edible Oils', targetPrice: 280.00, status: 'Pending', clarityFile: 'vco_lauric_acid.pdf', supplier: null, supplierPrice: null },
        { id: 11, name: 'Rice Bran Oil Physically Refined', code: 'OIL-007', category: 'Edible Oils', targetPrice: 105.00, status: 'Pending', clarityFile: 'rbo_oryzanol_coa.pdf', supplier: null, supplierPrice: null },
        { id: 12, name: 'Hydrogenated Vegetable Oil Vanaspati', code: 'FAT-005', category: 'Fats', targetPrice: 98.00, status: 'Pending', clarityFile: 'vanaspati_trans_fat.pdf', supplier: null, supplierPrice: null },
        { id: 13, name: 'Groundnut Oil Filtered Saurashtra', code: 'OIL-008', category: 'Edible Oils', targetPrice: 165.00, status: 'Pending', clarityFile: 'groundnut_aflatoxin.pdf', supplier: null, supplierPrice: null }
      ]
    },
    {
      id: 'SRC-004',
      source: 'Product Master',
      start: '2026-01-20',
      due: '2026-04-10',
      createdBy: 'Sneha Kapoor',
      assignee: 'Parth Lakare',
      products: 8,
      completed: 8,
      title: 'Pulses & Lentils Strategic Sourcing',
      status: 'Completed',
      items: [
        { id: 1, name: 'Toor Dal Desi Unpolished A-Grade', code: 'PLS-001', category: 'Pulses', targetPrice: 130.00, status: 'Completed', clarityFile: 'toor_dal_spec.pdf', supplier: 'AgroSource Pvt. Ltd.', supplierPrice: 128.00 },
        { id: 2, name: 'Moong Dal Yellow Split Washed', code: 'PLS-002', category: 'Pulses', targetPrice: 105.00, status: 'Completed', clarityFile: 'moong_dal_report.pdf', supplier: 'FreshHarvest Foods', supplierPrice: 102.00 },
        { id: 3, name: 'Chana Dal Bold Latur Special', code: 'PLS-003', category: 'Pulses', targetPrice: 78.00, status: 'Completed', clarityFile: 'chana_dal_spec.pdf', supplier: 'Maha Agro Mandi', supplierPrice: 76.50 },
        { id: 4, name: 'Urad Dal Gota White Whole', code: 'PLS-004', category: 'Pulses', targetPrice: 115.00, status: 'Completed', clarityFile: 'urad_gota_cert.pdf', supplier: 'Coastal Spices Co.', supplierPrice: 112.00 },
        { id: 5, name: 'Kabuli Chana Dollar 12mm', code: 'PLS-005', category: 'Pulses', targetPrice: 145.00, status: 'Completed', clarityFile: 'kabuli_count_grading.pdf', supplier: 'Indore Mandi Trd.', supplierPrice: 140.00 },
        { id: 6, name: 'Masoor Dal Malka Red Split', code: 'PLS-006', category: 'Pulses', targetPrice: 82.00, status: 'Completed', clarityFile: 'masoor_grading.pdf', supplier: 'FreshHarvest Foods', supplierPrice: 80.00 },
        { id: 7, name: 'Rajma Chitra Jammu High Altitude', code: 'PLS-007', category: 'Pulses', targetPrice: 160.00, status: 'Completed', clarityFile: 'rajma_chitra_spec.pdf', supplier: 'Himalayan Organics', supplierPrice: 155.00 },
        { id: 8, name: 'Green Peas Dried Canadian 1st Grade', code: 'PLS-008', category: 'Pulses', targetPrice: 65.00, status: 'Completed', clarityFile: 'green_peas_import_co.pdf', supplier: 'Global Agro Links', supplierPrice: 63.00 }
      ]
    },
    {
      id: 'SRC-006',
      source: 'Product Master',
      start: '2026-02-05',
      due: '2026-04-30',
      createdBy: 'Rohan Deshmukh',
      assignee: 'Parth Lakare',
      products: 11,
      completed: 4,
      title: 'Beverage Concentrates & Fruit Pulp',
      status: 'In Progress',
      items: [
        { id: 1, name: 'Alphonso Mango Pulp Puree 16 Brix', code: 'BEV-001', category: 'Fruit Pulp', targetPrice: 140.00, status: 'Completed', clarityFile: 'alphonso_pulp_spec.pdf', supplier: 'Ratnagiri Agro Farm', supplierPrice: 136.00 },
        { id: 2, name: 'Totapuri Mango Concentrate 28 Brix', code: 'BEV-002', category: 'Fruit Pulp', targetPrice: 95.00, status: 'Completed', clarityFile: 'totapuri_conc_coa.pdf', supplier: 'Krishnagiri Pulps', supplierPrice: 92.00 },
        { id: 3, name: 'Guava White Puree Aseptic 9 Brix', code: 'BEV-003', category: 'Fruit Pulp', targetPrice: 78.00, status: 'Completed', clarityFile: 'guava_pulp_spec.pdf', supplier: 'Krishnagiri Pulps', supplierPrice: 75.00 },
        { id: 4, name: 'Apple Juice Concentrate Clarified 70 Brix', code: 'BEV-004', category: 'Fruit Pulp', targetPrice: 220.00, status: 'Completed', clarityFile: 'apple_conc_spec.pdf', supplier: 'Himalayan Organics', supplierPrice: 215.00 },
        { id: 5, name: 'Orange Juice Concentrate Frozen 65 Brix', code: 'BEV-005', category: 'Fruit Pulp', targetPrice: 310.00, status: 'Pending', clarityFile: 'fcoj_florida_spec.pdf', supplier: null, supplierPrice: null },
        { id: 6, name: 'Pineapple Puree Smooth 12 Brix', code: 'BEV-006', category: 'Fruit Pulp', targetPrice: 85.00, status: 'Pending', clarityFile: 'pineapple_puree.pdf', supplier: null, supplierPrice: null },
        { id: 7, name: 'Pomegranate Juice Concentrate 65 Brix', code: 'BEV-007', category: 'Fruit Pulp', targetPrice: 420.00, status: 'Pending', clarityFile: 'pom_conc_polyphenol.pdf', supplier: null, supplierPrice: null },
        { id: 8, name: 'Tomato Paste Hot Break 28-30 Brix', code: 'BEV-008', category: 'Fruit Pulp', targetPrice: 88.00, status: 'Pending', clarityFile: 'tomato_paste_lycopene.pdf', supplier: null, supplierPrice: null },
        { id: 9, name: 'Black Tea Extract Liquid Instant', code: 'BEV-009', category: 'Extracts', targetPrice: 450.00, status: 'Pending', clarityFile: 'tea_extract_caffeine.pdf', supplier: null, supplierPrice: null },
        { id: 10, name: 'Green Coffee Bean Extract 50% CGA', code: 'BEV-010', category: 'Extracts', targetPrice: 890.00, status: 'Pending', clarityFile: 'green_coffee_cga.pdf', supplier: null, supplierPrice: null },
        { id: 11, name: 'Ginger Oleoresin African Type 30% Vol', code: 'BEV-011', category: 'Extracts', targetPrice: 1650.00, status: 'Pending', clarityFile: 'ginger_oleo_spec.pdf', supplier: null, supplierPrice: null }
      ]
    }
  ]
};

export const SUPPLIERS_DATA = [
  {
    id: 1,
    code: 'SUP-001',
    name: 'AgroSource Pvt. Ltd.',
    segment: 'Agricultural Commodities',
    category: 'Grains & Spices',
    rating: 4.8,
    status: 'Active',
    verified: true,
    gstin: '27AABCA1234F1Z5',
    pan: 'AABCA1234F',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    address: 'Plot 42, Agro Industrial Estate, Hadapsar, Pune - 411028',
    phone: '+91 20 2687 4500',
    email: 'contact@agrosource.in',
    bank: {
      accountName: 'AgroSource Private Limited',
      accountNumber: '918020034567891',
      ifsc: 'HDFC0000123',
      bankName: 'HDFC Bank',
      branch: 'Hadapsar Branch, Pune'
    },
    contacts: [
      { name: 'Ramesh Patel', designation: 'Managing Director', phone: '+91 98220 11223', email: 'ramesh@agrosource.in' },
      { name: 'Sunil Rao', designation: 'Sales Head', phone: '+91 98220 44556', email: 'sunil.rao@agrosource.in' }
    ],
    kycDocs: [
      { type: 'GST Registration Certificate', number: '27AABCA1234F1Z5', status: 'Verified', date: '2025-01-10' },
      { type: 'PAN Card Copy', number: 'AABCA1234F', status: 'Verified', date: '2025-01-10' },
      { type: 'Cancelled Cheque', number: 'CHQ-882190', status: 'Verified', date: '2025-01-12' },
      { type: 'FSSAI Central License', number: '10020022001234', status: 'Verified', date: '2025-02-01' }
    ]
  },
  {
    id: 2,
    code: 'SUP-002',
    name: 'FreshHarvest Foods',
    segment: 'Perishables & Grains',
    category: 'Organic Farm Produce',
    rating: 4.6,
    status: 'Active',
    verified: true,
    gstin: '24BBBCD5678G2Z4',
    pan: 'BBBCD5678G',
    city: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    address: 'Survey No. 112, Sanand GIDC, Ahmedabad - 382110',
    phone: '+91 79 2970 8800',
    email: 'orders@freshharvest.co.in',
    bank: {
      accountName: 'FreshHarvest Foods LLP',
      accountNumber: '002405001290',
      ifsc: 'ICIC0000024',
      bankName: 'ICICI Bank',
      branch: 'Sanand Branch, Ahmedabad'
    },
    contacts: [
      { name: 'Kirit Shah', designation: 'Partner', phone: '+91 98980 33221', email: 'kirit@freshharvest.co.in' },
      { name: 'Ankita Joshi', designation: 'Operations Manager', phone: '+91 98980 77665', email: 'ankita@freshharvest.co.in' }
    ],
    kycDocs: [
      { type: 'GST Certificate', number: '24BBBCD5678G2Z4', status: 'Verified', date: '2025-02-14' },
      { type: 'FSSAI License', number: '10019021004321', status: 'Verified', date: '2025-02-14' }
    ]
  },
  {
    id: 3,
    code: 'SUP-003',
    name: 'Himalayan Organics',
    segment: 'Specialty Spices & Extracts',
    category: 'Spices',
    rating: 4.9,
    status: 'Active',
    verified: true,
    gstin: '02AAACH9988H1Z1',
    pan: 'AAACH9988H',
    city: 'Shimla',
    state: 'Himachal Pradesh',
    country: 'India',
    address: 'Mall Road Industrial Area, Shimla - 171001',
    phone: '+91 177 280 4321',
    email: 'info@himalayanorganics.in',
    bank: {
      accountName: 'Himalayan Organics Pvt Ltd',
      accountNumber: '334455667788',
      ifsc: 'SBIN0001234',
      bankName: 'State Bank of India',
      branch: 'The Mall, Shimla'
    },
    contacts: [
      { name: 'Devendra Verma', designation: 'Director', phone: '+91 94180 55443', email: 'dev@himalayanorganics.in' }
    ],
    kycDocs: [
      { type: 'GST Certificate', number: '02AAACH9988H1Z1', status: 'Verified', date: '2025-03-01' },
      { type: 'Organic NPOP Certificate', number: 'ORG-NPOP-0982', status: 'Verified', date: '2025-03-05' }
    ]
  },
  {
    id: 4,
    code: 'SUP-004',
    name: 'Adani Wilmar Ltd.',
    segment: 'Edible Oils & Fats',
    category: 'Edible Oils',
    rating: 4.9,
    status: 'Active',
    verified: true,
    gstin: '24AACCA3344J1Z8',
    pan: 'AACCA3344J',
    city: 'Mundra',
    state: 'Gujarat',
    country: 'India',
    address: 'Fortune House, Near Navrangpura Railway Crossing, Ahmedabad - 380009',
    phone: '+91 79 2645 5555',
    email: 'institutional@adaniwilmar.in',
    bank: {
      accountName: 'Adani Wilmar Limited',
      accountNumber: '100092837461',
      ifsc: 'UTIB0000005',
      bankName: 'Axis Bank',
      branch: 'Corporate Banking Branch'
    },
    contacts: [
      { name: 'Sanjay Aggarwal', designation: 'National Sales Head', phone: '+91 98250 99887', email: 'sanjay.a@adaniwilmar.in' }
    ],
    kycDocs: [
      { type: 'GST Certificate', number: '24AACCA3344J1Z8', status: 'Verified', date: '2024-11-20' },
      { type: 'ISO 22000 Certificate', number: 'ISO-22000-AWL-90', status: 'Verified', date: '2024-12-01' }
    ]
  },
  {
    id: 5,
    code: 'SUP-005',
    name: 'PackWell Industries',
    segment: 'Industrial Packaging',
    category: 'Packaging',
    rating: 4.5,
    status: 'Active',
    verified: true,
    gstin: '27AABCP8877K1Z3',
    pan: 'AABCP8877K',
    city: 'Thane',
    state: 'Maharashtra',
    country: 'India',
    address: 'Wagle Industrial Estate, Road No. 16, Thane West - 400604',
    phone: '+91 22 2582 9900',
    email: 'sales@packwell.in',
    bank: {
      accountName: 'PackWell Industries LLP',
      accountNumber: '50200019283746',
      ifsc: 'HDFC0000147',
      bankName: 'HDFC Bank',
      branch: 'Wagle Estate, Thane'
    },
    contacts: [
      { name: 'Nilesh Sawant', designation: 'Commercial Manager', phone: '+91 98200 44332', email: 'nilesh@packwell.in' }
    ],
    kycDocs: [
      { type: 'GST Certificate', number: '27AABCP8877K1Z3', status: 'Verified', date: '2025-01-25' }
    ]
  }
];

export const PRODUCTS_MASTER = [
  { id: 1, code: 'PRD-001', name: 'Premium Basmati Rice 1121', category: 'Grains', hsn: '10063020', basePrice: 82.50, gstPct: 5, status: 'Active', suppliersCount: 3, mappedSupplier: 'AgroSource Pvt. Ltd.' },
  { id: 2, code: 'PRD-002', name: 'Organic Whole Wheat Sharbati', category: 'Grains', hsn: '10019910', basePrice: 40.00, gstPct: 5, status: 'Active', suppliersCount: 2, mappedSupplier: 'FreshHarvest Foods' },
  { id: 3, code: 'PRD-003', name: 'Kashmiri Saffron Grade A1', category: 'Spices', hsn: '09102010', basePrice: 1800.00, gstPct: 5, status: 'Active', suppliersCount: 2, mappedSupplier: 'Himalayan Organics' },
  { id: 4, code: 'PRD-004', name: 'Malabar Black Pepper 550GL', category: 'Spices', hsn: '09041110', basePrice: 510.00, gstPct: 5, status: 'Active', suppliersCount: 4, mappedSupplier: 'Coastal Spices Co.' },
  { id: 5, code: 'PRD-005', name: 'Organic Turmeric High Curcumin 5%', category: 'Spices', hsn: '09103020', basePrice: 160.00, gstPct: 5, status: 'Active', suppliersCount: 3, mappedSupplier: 'Apex Spices Ltd.' },
  { id: 6, code: 'OIL-001', name: 'Refined Sunflower Oil Grade A', category: 'Edible Oils', hsn: '15121910', basePrice: 108.50, gstPct: 5, status: 'Active', suppliersCount: 3, mappedSupplier: 'Adani Wilmar Ltd.' },
  { id: 7, code: 'OIL-002', name: 'Cold Pressed Mustard Oil Kachi Ghani', category: 'Edible Oils', hsn: '15149110', basePrice: 142.00, gstPct: 5, status: 'Active', suppliersCount: 2, mappedSupplier: 'AgroSource Pvt. Ltd.' },
  { id: 8, code: 'PKG-001', name: 'Corrugated Box 5-Ply 400x300x250', category: 'Packaging', hsn: '48191010', basePrice: 43.50, gstPct: 18, status: 'Active', suppliersCount: 3, mappedSupplier: 'PackWell Industries' },
  { id: 9, code: 'PLS-001', name: 'Toor Dal Desi Unpolished A-Grade', category: 'Pulses', hsn: '07136000', basePrice: 128.00, gstPct: 5, status: 'Active', suppliersCount: 3, mappedSupplier: 'AgroSource Pvt. Ltd.' },
  { id: 10, code: 'BEV-001', name: 'Alphonso Mango Pulp Puree 16 Brix', category: 'Fruit Pulp', hsn: '20079910', basePrice: 136.00, gstPct: 12, status: 'Active', suppliersCount: 2, mappedSupplier: 'Ratnagiri Agro Farm' }
];

export const PURCHASE_ORDERS_DATA = [
  {
    id: 'PO-2026-0041',
    date: '2026-02-24',
    supplier: 'AgroSource Pvt. Ltd.',
    supplierCode: 'SUP-001',
    buyer: 'Parth Lakare',
    hasShipment: true,
    shipmentRef: 'SHP-DOM-9012',
    deliveryDate: '2026-03-10',
    currency: 'INR',
    items: [
      { name: 'Premium Basmati Rice 1121', code: 'PRD-001', hsn: '10063020', qty: 5000, unit: 'KG', rate: 82.50, discountPct: 0, gstPct: 5, amount: 412500.00 },
      { name: 'Organic Turmeric High Curcumin 5%', code: 'PRD-005', hsn: '09103020', qty: 800, unit: 'KG', rate: 160.00, discountPct: 2, gstPct: 5, amount: 125440.00 }
    ],
    subtotal: 537940.00,
    cgst: 13448.50,
    sgst: 13448.50,
    igst: 0.00,
    total: 564837.00,
    status: 'Approved',
    zohoStatus: 'Synced',
    signStatus: 'Signed'
  },
  {
    id: 'PO-2026-0042',
    date: '2026-02-26',
    supplier: 'Adani Wilmar Ltd.',
    supplierCode: 'SUP-004',
    buyer: 'Parth Lakare',
    hasShipment: true,
    shipmentRef: 'SHP-DOM-9015',
    deliveryDate: '2026-03-15',
    currency: 'INR',
    items: [
      { name: 'Refined Sunflower Oil Grade A', code: 'OIL-001', hsn: '15121910', qty: 10000, unit: 'LTR', rate: 108.50, discountPct: 0, gstPct: 5, amount: 1085000.00 }
    ],
    subtotal: 1085000.00,
    cgst: 27125.00,
    sgst: 27125.00,
    igst: 0.00,
    total: 1139250.00,
    status: 'Sent for Sign',
    zohoStatus: 'Synced',
    signStatus: 'Pending'
  },
  {
    id: 'PO-2026-0043',
    date: '2026-02-27',
    supplier: 'PackWell Industries',
    supplierCode: 'SUP-005',
    buyer: 'Priya Sharma',
    hasShipment: false,
    shipmentRef: null,
    deliveryDate: '2026-03-08',
    currency: 'INR',
    items: [
      { name: 'Corrugated Box 5-Ply 400x300x250', code: 'PKG-001', hsn: '48191010', qty: 3000, unit: 'PCS', rate: 43.50, discountPct: 0, gstPct: 18, amount: 130500.00 }
    ],
    subtotal: 130500.00,
    cgst: 11745.00,
    sgst: 11745.00,
    igst: 0.00,
    total: 153990.00,
    status: 'Draft',
    zohoStatus: 'Pending',
    signStatus: 'Draft'
  }
];

export const SUPPLIER_INVOICES_DATA = [
  {
    id: 'SPI-2026-108',
    invoiceNumber: 'INV/25-26/0921',
    supplier: 'AgroSource Pvt. Ltd.',
    poRef: 'PO-2026-0041',
    date: '2026-02-28',
    dueDate: '2026-03-30',
    hasPo: true,
    subtotal: 537940.00,
    tax: 26897.00,
    total: 564837.00,
    matchStatus: 'Matched',
    paymentStatus: 'Unpaid',
    items: [
      { name: 'Premium Basmati Rice 1121', qty: 5000, unit: 'KG', rate: 82.50, amount: 412500.00 },
      { name: 'Organic Turmeric High Curcumin 5%', qty: 800, unit: 'KG', rate: 160.00, amount: 125440.00 }
    ]
  },
  {
    id: 'SPI-2026-109',
    invoiceNumber: 'FH-INV-2026-44',
    supplier: 'FreshHarvest Foods',
    poRef: null,
    date: '2026-02-27',
    dueDate: '2026-03-29',
    hasPo: false,
    subtotal: 80000.00,
    tax: 4000.00,
    total: 84000.00,
    matchStatus: 'Discrepancy',
    paymentStatus: 'Unpaid',
    items: [
      { name: 'Organic Whole Wheat Sharbati', qty: 2000, unit: 'KG', rate: 40.00, amount: 80000.00 }
    ]
  }
];

export const DEBIT_NOTES_DATA = [
  {
    id: 'DN-2026-012',
    code: 'DN-2026-012',
    date: '2026-02-25',
    supplier: 'FreshHarvest Foods',
    invoiceRef: 'FH-INV-2026-38',
    reason: 'Short Shipment (100 KG missing)',
    amount: 4200.00,
    status: 'Approved'
  },
  {
    id: 'DN-2026-013',
    code: 'DN-2026-013',
    date: '2026-02-27',
    supplier: 'PackWell Industries',
    invoiceRef: 'PW-2026-102',
    reason: 'Damaged Corrugated Boxes (50 pcs defective)',
    amount: 2566.50,
    status: 'Pending Approval'
  }
];

export const CREDIT_NOTES_DATA = [
  {
    id: 'CN-2026-008',
    code: 'CN-2026-008',
    date: '2026-02-20',
    party: 'Coastal Spices Co.',
    invoiceRef: 'CS-INV-992',
    reason: 'Annual Volume Rebate Discount (2%)',
    amount: 15400.00,
    status: 'Settled'
  }
];

export const SHIPMENTS_DATA = [
  {
    id: 'SHP-DOM-9012',
    type: 'Domestic',
    consignee: 'IDIMS Mumbai Hub',
    origin: 'Pune Warehouse',
    destination: 'Bhiwandi Logistics Park',
    mode: 'Road / Truck 16T',
    waybill: 'WB-991823719',
    carrier: 'BlueDart Logistics',
    status: 'In Transit',
    departureDate: '2026-02-26',
    estimatedArrival: '2026-03-01',
    stages: [
      { title: 'Booking & Dispatch Order', date: '2026-02-25 10:30 AM', completed: true },
      { title: 'Origin Pickup & Inspection', date: '2026-02-26 09:00 AM', completed: true },
      { title: 'In-Transit Hub Scan', date: '2026-02-27 04:15 PM', completed: true },
      { title: 'Out for Delivery', date: '2026-03-01 08:00 AM', completed: false },
      { title: 'Destination Proof of Delivery (POD)', date: 'Expected 2026-03-01', completed: false }
    ]
  },
  {
    id: 'SHP-INTL-408',
    type: 'International',
    consignee: 'Global Food Trading LLC, Dubai',
    origin: 'Nhava Sheva Port, India',
    destination: 'Jebel Ali Port, UAE',
    mode: 'Ocean Freight / 40ft High Cube',
    waybill: 'BL-MAEU98210398',
    carrier: 'Maersk Line',
    status: 'Customs Cleared',
    departureDate: '2026-02-18',
    estimatedArrival: '2026-03-04',
    stages: [
      { title: 'Export Documentation & KYC', date: '2026-02-15', completed: true },
      { title: 'Port Gate-in & Stuffing', date: '2026-02-17', completed: true },
      { title: 'Vessel Departure (Nhava Sheva)', date: '2026-02-18', completed: true },
      { title: 'Vessel Arrival (Jebel Ali)', date: '2026-02-28', completed: true },
      { title: 'Import Customs Clearance', date: '2026-03-01', completed: true },
      { title: 'Final Delivery to Consignee Vault', date: 'Expected 2026-03-04', completed: false }
    ]
  }
];

export const EVIDENCE_VAULT_PARTIES = [
  { id: 'buyer', name: 'Buyer Entity', docsCount: 24, verifiedCount: 22, pendingCount: 2 },
  { id: 'consignee', name: 'Consignee', docsCount: 18, verifiedCount: 17, pendingCount: 1 },
  { id: 'supplier', name: 'Supplier Directory', docsCount: 42, verifiedCount: 39, pendingCount: 3 },
  { id: 'transporter', name: 'Transporters & Carriers', docsCount: 15, verifiedCount: 14, pendingCount: 1 },
  { id: 'customs', name: 'Customs & Port Authorities', docsCount: 19, verifiedCount: 19, pendingCount: 0 }
];

export const MASTER_DATA_RECORDS = [
  { id: 1, code: 'SUP-001', name: 'AgroSource Pvt. Ltd.', type: 'Supplier', status: 'Active' },
  { id: 2, code: 'SUP-002', name: 'FreshHarvest Foods', type: 'Supplier', status: 'Active' },
  { id: 3, code: 'SUP-003', name: 'Himalayan Organics', type: 'Supplier', status: 'Active' },
  { id: 4, code: 'PRD-001', name: 'Premium Basmati Rice 1121', type: 'Product', status: 'Active' },
  { id: 5, code: 'PRD-002', name: 'Organic Whole Wheat Sharbati', type: 'Product', status: 'Active' },
  { id: 6, code: 'CAT-001', name: 'Grains & Cereals', type: 'Category', status: 'Active' },
  { id: 7, code: 'CAT-002', name: 'Spices & Condiments', type: 'Category', status: 'Active' },
  { id: 8, code: 'TAX-001', name: 'GST 5% (Standard Essential)', type: 'Tax Rate', status: 'Active' },
  { id: 9, code: 'TAX-002', name: 'GST 18% (Manufactured & Packaging)', type: 'Tax Rate', status: 'Active' },
  { id: 10, code: 'LOC-001', name: 'Central Warehouse Bhiwandi WH-1', type: 'Location', status: 'Active' },
  { id: 11, code: 'TRM-001', name: 'Net 30 Days from Invoice Date', type: 'Payment Term', status: 'Active' }
];
