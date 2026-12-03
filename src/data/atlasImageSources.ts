export interface AtlasImageSource {
  freshImg: string;
  simplisiaImg: string;
  sourceUrl: string;
  sourceLabel: string;
  simplisiaRef?: string;
}

/**
 * Curated botanical & simplisia image URLs and Wikimedia/Wikipedia source links
 * derived from Atlas of Indonesian Medicinal Plants — Part 1 (FHI 2nd Ed., 2017)
 * and Part 2 (Supplement II of FHI 2nd Ed., 2026).
 */
export const ATLAS_IMAGE_SOURCES: Record<number, AtlasImageSource> = {
  "1": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Foeniculum_July_2011-1a.jpg/330px-Foeniculum_July_2011-1a.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Fenouil.jpg/500px-Fenouil.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fennel",
    "sourceLabel": "Wikipedia: Fennel",
    "simplisiaRef": "Fruit & Foeniculi Vulgaris Fructus — Ref. FHI II p. 13"
  },
  "2": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Vernonia_amygdalina_06.jpg/330px-Vernonia_amygdalina_06.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Bitter_leaf_water.jpg/1280px-Bitter_leaf_water.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vernonia_amygdalina",
    "sourceLabel": "Wikipedia: Vernonia amygdalina",
    "simplisiaRef": "Leaf & Vernoniae Amygdalinae Folium — Ref. FHI II p. 17"
  },
  "3": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/%28Arya%29_Acalypha_indica_Pilangsari_2019_0.jpg/330px-%28Arya%29_Acalypha_indica_Pilangsari_2019_0.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Acalypha_indica_at_beliatore_west_bengal.jpg/500px-Acalypha_indica_at_beliatore_west_bengal.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Acalypha_indica",
    "sourceLabel": "Wikipedia: Acalypha indica",
    "simplisiaRef": "Root & Acalyphae Indicae Radix — Ref. FHI II p. 25"
  },
  "4": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Vetiver_grass.jpg/330px-Vetiver_grass.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Vetiveria_zizanoides_dsc07810.jpg/1280px-Vetiveria_zizanoides_dsc07810.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chrysopogon_zizanioides",
    "sourceLabel": "Wikipedia: Chrysopogon zizanioides",
    "simplisiaRef": "Fibrous Root & Vetiveriae Zizanioidi Radix — Ref. FHI II p. 29"
  },
  "5": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/%E5%8D%B0%E5%BA%A6%E7%B4%AB%E6%AA%80_Pterocarpus_indicus_20200807191221_09.jpg/330px-%E5%8D%B0%E5%BA%A6%E7%B4%AB%E6%AA%80_Pterocarpus_indicus_20200807191221_09.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Pterocarpus_indicus.jpg/1280px-Pterocarpus_indicus.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pterocarpus_indicus",
    "sourceLabel": "Wikipedia: Pterocarpus indicus",
    "simplisiaRef": "Stem Bark & Pterocarpi Indici Cortex — Ref. Suplemen II FHI II pp. 11–14"
  },
  "6": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gardenology.org-IMG_7115_qsbg11mar.jpg/330px-Gardenology.org-IMG_7115_qsbg11mar.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gardenology.org-IMG_7115_qsbg11mar.jpg/500px-Gardenology.org-IMG_7115_qsbg11mar.jpg",
    "sourceUrl": "https://id.wikipedia.org/wiki/Anyang-anyang",
    "sourceLabel": "Wikipedia: Anyang-anyang",
    "simplisiaRef": "Fruit & Elaeocarpi Grandiflorii Fructus — Ref. FHI II p. 21"
  },
  "7": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Tamarindus_indica_pods.JPG/330px-Tamarindus_indica_pods.JPG",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/c/c9/TamarindSeedling.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tamarind",
    "sourceLabel": "Wikipedia: Tamarind",
    "simplisiaRef": "Leaf & Tamarindi Indicae Folium — Ref. FHI II p. 36"
  },
  "8": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ageratum_conyzoides_1.jpg/330px-Ageratum_conyzoides_1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Ageratum_conizoides_in_Narshapur_forest%2C_AP_W_IMG_1100.jpg/250px-Ageratum_conizoides_in_Narshapur_forest%2C_AP_W_IMG_1100.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ageratum_conyzoides",
    "sourceLabel": "Wikipedia: Ageratum conyzoides",
    "simplisiaRef": "Aerial Herb & Agerati Conyzoidi Herba — Ref. FHI II p. 40"
  },
  "9": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Leaf_-pani_koorkka.JPG/330px-Leaf_-pani_koorkka.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Variegated_Cuban_Oregano_%28Plectranthus_amboinicus_%27Variegatus%27%29_1.jpg/1280px-Variegated_Cuban_Oregano_%28Plectranthus_amboinicus_%27Variegatus%27%29_1.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Coleus_amboinicus",
    "sourceLabel": "Wikipedia: Coleus amboinicus",
    "simplisiaRef": "Leaf & Colei Amboinici Folium — Ref. Suplemen II FHI II pp. 14–18"
  },
  "10": {
    "freshImg": "https://upload.wikimedia.org/wikipedia/commons/3/39/Allium_sativum_Woodwill_1793.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Opened_garlic_bulb_with_garlic_clove.jpg/1280px-Opened_garlic_bulb_with_garlic_clove.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Garlic",
    "sourceLabel": "Wikipedia: Garlic",
    "simplisiaRef": "Fresh Bulb & Allii Sativi Bulbus — Ref. FHI II p. 44"
  },
  "11": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Amaranthus.spinosus1web.jpg/330px-Amaranthus.spinosus1web.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Phat_phak_khom.jpg/1280px-Phat_phak_khom.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Amaranthus_spinosus",
    "sourceLabel": "Wikipedia: Amaranthus spinosus",
    "simplisiaRef": "Leaf & Amaranthi Spinosi Folium — Ref. FHI II p. 47"
  },
  "12": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Starr_060405-9141_Pluchea_indica.jpg/330px-Starr_060405-9141_Pluchea_indica.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Starr_060405-9141_Pluchea_indica.jpg/330px-Starr_060405-9141_Pluchea_indica.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pluchea_indica",
    "sourceLabel": "Wikipedia: Pluchea indica",
    "simplisiaRef": "Leaf & Plucheae Indicae Folium — Ref. FHI II p. 51"
  },
  "13": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Scurrula_parasitica-3-bsi-yercaud-salem-India.jpg/330px-Scurrula_parasitica-3-bsi-yercaud-salem-India.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Scurrula_parasitica.JPG/1280px-Scurrula_parasitica.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Scurrula",
    "sourceLabel": "Wikipedia: Scurrula",
    "simplisiaRef": "Whole Herb & Scurrulae Atropurpureae Herba — Ref. FHI II p. 55"
  },
  "14": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Banglai_Feuilles_et_Fleurs_3890.jpg/330px-Banglai_Feuilles_et_Fleurs_3890.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Banglai_Inflorescence_et_fleur_3884.jpg/250px-Banglai_Inflorescence_et_fleur_3884.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Zingiber_montanum",
    "sourceLabel": "Wikipedia: Zingiber montanum",
    "simplisiaRef": "Rhizome & Zingiberis Montani Rhizoma — Ref. FHI II p. 59"
  },
  "15": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Anredera_cordifolia_M02.jpg/330px-Anredera_cordifolia_M02.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Madeira_vine_%283372772764%29.jpg/1280px-Madeira_vine_%283372772764%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Anredera_cordifolia",
    "sourceLabel": "Wikipedia: Anredera cordifolia",
    "simplisiaRef": "Leaf & Anrederae Cordifoliae Folium — Ref. FHI II p. 68"
  },
  "16": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Jarul.jpg/330px-Jarul.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Lagerstroemia_speciosa_at_Kepong_Botanical_Garden%2C_Taman_Ehsan_%28221030%29.jpg/1280px-Lagerstroemia_speciosa_at_Kepong_Botanical_Garden%2C_Taman_Ehsan_%28221030%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lagerstroemia_speciosa",
    "sourceLabel": "Wikipedia: Lagerstroemia speciosa",
    "simplisiaRef": "Leaf & Lagerstroemiae Speciosae Folium — Ref. FHI II p. 76"
  },
  "17": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Starr_050222-4124_Physalis_angulata.jpg/330px-Starr_050222-4124_Physalis_angulata.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Ceplukan_cilatuik_Physalis_angulata_hariadhi.jpg/1280px-Ceplukan_cilatuik_Physalis_angulata_hariadhi.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Physalis_angulata",
    "sourceLabel": "Wikipedia: Physalis angulata",
    "simplisiaRef": "Aerial Herb & Physalis Minimae Herba — Ref. FHI II p. 88"
  },
  "18": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Phyll_acid_071008-0393_F_brb.jpg/330px-Phyll_acid_071008-0393_F_brb.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/PhyllanthusEmblica.jpg/500px-PhyllanthusEmblica.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Phyllanthus_acidus",
    "sourceLabel": "Wikipedia: Phyllanthus acidus",
    "simplisiaRef": "Leaf & Phyllanthi Acidi Folium — Ref. FHI II p. 92"
  },
  "19": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Acanthus_ilicifolius_fruit.jpg/330px-Acanthus_ilicifolius_fruit.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Mangroves_at_Muzhappilangad%2C_Kannur%2C_Kerala_00_%2822%29.jpg/1280px-Mangroves_at_Muzhappilangad%2C_Kannur%2C_Kerala_00_%2822%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Acanthus_ilicifolius",
    "sourceLabel": "Wikipedia: Acanthus ilicifolius",
    "simplisiaRef": "Leaf & Acanthi Ilicifolii Folium — Ref. FHI II p. 96"
  },
  "20": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Gynura_divaricata_-_Hong_Kong_Botanical_Garden_-_IMG_9576.JPG/330px-Gynura_divaricata_-_Hong_Kong_Botanical_Garden_-_IMG_9576.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Gynura_divaricata_-_Hong_Kong_Botanical_Garden_-_IMG_9576.JPG/1280px-Gynura_divaricata_-_Hong_Kong_Botanical_Garden_-_IMG_9576.JPG",
    "sourceUrl": "https://id.wikipedia.org/wiki/Daun_dewa",
    "sourceLabel": "Wikipedia: Daun dewa",
    "simplisiaRef": "Leaf & Gynurae Pseudochinae Folium — Ref. FHI II p. 110"
  },
  "21": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Eucalyptus_globulus_subsp._maidenii.jpg/330px-Eucalyptus_globulus_subsp._maidenii.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Eucalyptus_globulus_subsp._bicostata_buds.jpg/1280px-Eucalyptus_globulus_subsp._bicostata_buds.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Eucalyptus_globulus",
    "sourceLabel": "Wikipedia: Eucalyptus globulus",
    "simplisiaRef": "Leaf & Eucalypti Globuli Folium — Ref. FHI II p. 114"
  },
  "22": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Uncaria_gambir_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-275.jpg/330px-Uncaria_gambir_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-275.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Uncaria_gambir_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-275.jpg/330px-Uncaria_gambir_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-275.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Uncaria_gambir",
    "sourceLabel": "Wikipedia: Uncaria gambir",
    "simplisiaRef": "Dried Extract Cubes & Uncariae Gambiris Folii Extractum Siccum — Ref. FHI II p. 122"
  },
  "23": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Gaultheriaforrestii.jpg/330px-Gaultheriaforrestii.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Gaultheriaforrestii.jpg/330px-Gaultheriaforrestii.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gaultheria_fragrantissima",
    "sourceLabel": "Wikipedia: Gaultheria fragrantissima",
    "simplisiaRef": "Leaf & Gaultheriae Fragrantissimae Folium — Ref. FHI II p. 125"
  },
  "24": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Hyptis_suaveolens_%28Vilayti_Tulsi%29_in_Hyderabad%2C_AP_W_IMG_0117.jpg/330px-Hyptis_suaveolens_%28Vilayti_Tulsi%29_in_Hyderabad%2C_AP_W_IMG_0117.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/DoradoAzul%28HyptisSuaveolens%29EssentialOil.png/500px-DoradoAzul%28HyptisSuaveolens%29EssentialOil.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mesosphaerum_suaveolens",
    "sourceLabel": "Wikipedia: Mesosphaerum suaveolens",
    "simplisiaRef": "Leaf & Hyptidis Suaveolensis Folium — Ref. FHI II p. 128"
  },
  "25": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg/330px-Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg/330px-Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Maize",
    "sourceLabel": "Wikipedia: Maize",
    "simplisiaRef": "Corn Silk & Zeae Maydis Stigma — Ref. FHI II p. 132"
  },
  "26": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Koeh-146-no_text.jpg/330px-Koeh-146-no_text.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ginger_inflorescence.jpg/1280px-Ginger_inflorescence.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ginger",
    "sourceLabel": "Wikipedia: Ginger",
    "simplisiaRef": "Rhizome & Zingiberis Officinalis var. Rubrum Rhizoma — Ref. FHI II p. 136"
  },
  "27": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Syzygium_cumini_Bra30.png/330px-Syzygium_cumini_Bra30.png",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Jamun_Gachhi.jpg/1280px-Jamun_Gachhi.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Syzygium_cumini",
    "sourceLabel": "Wikipedia: Syzygium cumini",
    "simplisiaRef": "Stem Bark & Syzygii Cuminii Cortex — Ref. FHI II p. 142"
  },
  "28": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Psidium_guajava_fruit.jpg/330px-Psidium_guajava_fruit.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Common_guava_seedling%2C_14_months.jpg/250px-Common_guava_seedling%2C_14_months.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Psidium_guajava",
    "sourceLabel": "Wikipedia: Psidium guajava",
    "simplisiaRef": "Leaf & Psidii Guajavae Folium — Ref. FHI II p. 146"
  },
  "29": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Cashew_apples.jpg/330px-Cashew_apples.jpg",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Anacardium_occidentale_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-010.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cashew",
    "sourceLabel": "Wikipedia: Cashew",
    "simplisiaRef": "Leaf & Anacardii Occidentalis Folium — Ref. FHI II p. 150"
  },
  "30": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Ricinus_March_2010-1.jpg/330px-Ricinus_March_2010-1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ricin_commun.jpg/500px-Ricin_commun.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ricinus",
    "sourceLabel": "Wikipedia: Ricinus",
    "simplisiaRef": "Leaf & Ricini Communidis Folium — Ref. Suplemen II FHI II pp. 35–39"
  },
  "31": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Guazuma_ulmifolia_1.jpg/330px-Guazuma_ulmifolia_1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Guazuma_ulmifolia_2.jpg/500px-Guazuma_ulmifolia_2.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Guazuma_ulmifolia",
    "sourceLabel": "Wikipedia: Guazuma ulmifolia",
    "simplisiaRef": "Leaf & Guazumae Ulmifoliae Folium — Ref. FHI II p. 154"
  },
  "32": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Kassod_%28Senna_siamea%29_flowers_W_IMG_0540.jpg/330px-Kassod_%28Senna_siamea%29_flowers_W_IMG_0540.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Senna_siamea_leaves_and_flowers_05.jpg/1280px-Senna_siamea_leaves_and_flowers_05.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Senna_siamea",
    "sourceLabel": "Wikipedia: Senna siamea",
    "simplisiaRef": "Leaf & Sennae Siameae Folium — Ref. FHI II p. 166"
  },
  "33": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Elettaria_cardamomum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-057.jpg/330px-Elettaria_cardamomum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-057.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Elettaria_cardamomum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-057.jpg/330px-Elettaria_cardamomum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-057.jpg",
    "sourceUrl": "https://id.wikipedia.org/wiki/Kapulaga",
    "sourceLabel": "Wikipedia: Kapulaga",
    "simplisiaRef": "Fruit & Amomi Compacti Fructus — Ref. FHI II p. 170"
  },
  "34": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Sauropus_androgynus_at_Kadavoor.jpg/330px-Sauropus_androgynus_at_Kadavoor.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Rau_ng%C3%B3t_2.jpg/250px-Rau_ng%C3%B3t_2.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Phyllanthus_androgynus",
    "sourceLabel": "Wikipedia: Phyllanthus androgynus",
    "simplisiaRef": "Leaf & Sauropi Androgyni Folium — Ref. FHI II p. 173"
  },
  "35": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Fibraurea_tinctoria_232557342.jpg/500px-Fibraurea_tinctoria_232557342.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Fibraurea_tinctoria_232557342.jpg/500px-Fibraurea_tinctoria_232557342.jpg",
    "sourceUrl": "https://id.wikipedia.org/wiki/Kayu_kuning",
    "sourceLabel": "Wikipedia: Kayu kuning (ref. Menispermaceae)",
    "simplisiaRef": "Stem & Arcangelisiae Flavae Caulis — Ref. FHI II p. 177"
  },
  "36": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Melaleuca_leucadendron_flowers.jpg/330px-Melaleuca_leucadendron_flowers.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Melaleuca_leucadendra_01.JPG/1280px-Melaleuca_leucadendra_01.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Melaleuca_leucadendra",
    "sourceLabel": "Wikipedia: Melaleuca leucadendra",
    "simplisiaRef": "Fruit & Leaf (Melaleucae Leucadendrae Fructus & Folium) — Ref. FHI II pp. 185, 189"
  },
  "37": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Parameria_laevigata_bark.jpg/960px-Parameria_laevigata_bark.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Parameria_laevigata_bark.jpg/960px-Parameria_laevigata_bark.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Parameria_laevigata_bark.jpg",
    "sourceLabel": "Wikimedia Commons",
    "simplisiaRef": "Stem & Branch Bark & Parameriae Laevigatae Cortex — Ref. FHI II p. 193"
  },
  "38": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Etlingera_elatior2.jpg/330px-Etlingera_elatior2.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Etlingera_elatior_Torch_Ginger%2C_Luang_Phabang_%E3%83%88%E3%83%BC%E3%83%81%E3%82%B8%E3%83%B3%E3%82%B8%E3%83%A3%E3%83%BC%2C_%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%91%E3%83%90%E3%83%BC%E3%83%B3_DSCF6454.JPG/250px-Etlingera_elatior_Torch_Ginger%2C_Luang_Phabang_%E3%83%88%E3%83%BC%E3%83%81%E3%82%B8%E3%83%B3%E3%82%B8%E3%83%A3%E3%83%BC%2C_%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%91%E3%83%90%E3%83%BC%E3%83%B3_DSCF6454.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Etlingera_elatior",
    "sourceLabel": "Wikipedia: Etlingera elatior",
    "simplisiaRef": "Flower & Nicolaiae Speciosae Flos — Ref. FHI II p. 197"
  },
  "39": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/%E9%BB%91%E9%9D%A2%E5%B0%87%E8%BB%8D_Strobilanthes_crispus_-%E6%AA%B3%E5%9F%8E%E6%A4%8D%E7%89%A9%E5%9C%92_Penang_Botanic_Garden-_%289216126012%29.jpg/330px-%E9%BB%91%E9%9D%A2%E5%B0%87%E8%BB%8D_Strobilanthes_crispus_-%E6%AA%B3%E5%9F%8E%E6%A4%8D%E7%89%A9%E5%9C%92_Penang_Botanic_Garden-_%289216126012%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Pokok_pecah_beling_%28Strobilanthes_crispa%29_1.jpg/1280px-Pokok_pecah_beling_%28Strobilanthes_crispa%29_1.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Strobilanthes_crispa",
    "sourceLabel": "Wikipedia: Strobilanthes crispa",
    "simplisiaRef": "Leaf & Sericocalycis Crispi Folium — Ref. FHI II p. 201"
  },
  "40": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Rheum_officinale1.jpg/330px-Rheum_officinale1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Rheum_officinale_seeds.jpg/1280px-Rheum_officinale_seeds.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Rheum_officinale",
    "sourceLabel": "Wikipedia: Rheum officinale",
    "simplisiaRef": "Root & Rhei Officinalis Radix — Ref. FHI II p. 205"
  },
  "41": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/DrumstickFlower.jpg/330px-DrumstickFlower.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Moringa_oleifera_pods_NP.JPG/1280px-Moringa_oleifera_pods_NP.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Moringa_oleifera",
    "sourceLabel": "Wikipedia: Moringa oleifera",
    "simplisiaRef": "Leaflet & Moringae Oleiferae Folium — Ref. FHI II p. 209"
  },
  "42": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Ocimum_basilicum_8zz.jpg/330px-Ocimum_basilicum_8zz.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Ocimum_basilicum_desiccated_5145~2016_01_03.JPG/1280px-Ocimum_basilicum_desiccated_5145~2016_01_03.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Basil",
    "sourceLabel": "Wikipedia: Basil",
    "simplisiaRef": "Leaf & Ocimi Basilici f. Citrati Folium — Ref. FHI II p. 213"
  },
  "43": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Gul-Abas-4-O%27clock_plant.JPG/330px-Gul-Abas-4-O%27clock_plant.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Seed_of_mirabilis_jalapa.JPG/500px-Seed_of_mirabilis_jalapa.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mirabilis_jalapa",
    "sourceLabel": "Wikipedia: Mirabilis jalapa",
    "simplisiaRef": "Leaf & Mirabilidis Jalapae Folium — Ref. Suplemen II FHI II pp. 51–55"
  },
  "44": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Starr_020803-0119_Aleurites_moluccana.jpg/330px-Starr_020803-0119_Aleurites_moluccana.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Candlenut_fallen_fruit.jpg/1280px-Candlenut_fallen_fruit.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aleurites_moluccanus",
    "sourceLabel": "Wikipedia: Aleurites moluccanus",
    "simplisiaRef": "Seed & Aleuriti Moluccanae Semen — Ref. Suplemen II FHI II pp. 55–58"
  },
  "45": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Piper_cubeba_muda.jpg/330px-Piper_cubeba_muda.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Piper_cubeba_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-244.jpg/330px-Piper_cubeba_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-244.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Piper_cubeba",
    "sourceLabel": "Wikipedia: Piper cubeba",
    "simplisiaRef": "Fruit & Piperis Cubebae Fructus — Ref. FHI II p. 217"
  },
  "46": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Murraya_paniculata_05.jpg/330px-Murraya_paniculata_05.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Starr_061105-9627_Murraya_paniculata.jpg/500px-Starr_061105-9627_Murraya_paniculata.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Murraya_paniculata",
    "sourceLabel": "Wikipedia: Murraya paniculata",
    "simplisiaRef": "Leaf & Murrayae Paniculatae Folium — Ref. FHI II p. 222"
  },
  "47": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Galangal.web.jpg/330px-Galangal.web.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Kaempferia_galanga.jpg/1280px-Kaempferia_galanga.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kaempferia_galanga",
    "sourceLabel": "Wikipedia: Kaempferia galanga",
    "simplisiaRef": "Rhizome & Kaempferiae Galangae Rhizoma — Ref. FHI II p. 227"
  },
  "48": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Wild_Cosmos_%283013580358%29.jpg/330px-Wild_Cosmos_%283013580358%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Cosmos_caudatus_Blanco2.287-cropped.jpg/500px-Cosmos_caudatus_Blanco2.287-cropped.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cosmos_caudatus",
    "sourceLabel": "Wikipedia: Cosmos caudatus",
    "simplisiaRef": "Leaf & Shoot & Cosmosis Caudatis Folium — Ref. FHI II p. 231"
  },
  "49": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Burahol_Fruit_-_Buah_Kepel_%28Stelechocarpus_burahol%29.jpg/330px-Burahol_Fruit_-_Buah_Kepel_%28Stelechocarpus_burahol%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Burahol_Fruit_-_Buah_Kepel_%28Stelechocarpus_burahol%29.jpg/330px-Burahol_Fruit_-_Buah_Kepel_%28Stelechocarpus_burahol%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Stelechocarpus_burahol",
    "sourceLabel": "Wikipedia: Stelechocarpus burahol",
    "simplisiaRef": "Leaf & Stelechocarpi Buraholis Folium — Ref. FHI II p. 235"
  },
  "50": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Safflower.jpg/330px-Safflower.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Illustration_Carthamus_tinctorius0.jpg/1280px-Illustration_Carthamus_tinctorius0.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Safflower",
    "sourceLabel": "Wikipedia: Safflower",
    "simplisiaRef": "Flower & Carthami Tinctorii Flos — Ref. FHI II p. 239"
  },
  "51": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Terminalia_catappa_%28fruit%29.jpg/330px-Terminalia_catappa_%28fruit%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/A_Hoverfly_on_a_Desi_Badam_%28Terminalia_catappa%29_in_Hyderabad%2C_AP_W_IMG_0494.jpg/500px-A_Hoverfly_on_a_Desi_Badam_%28Terminalia_catappa%29_in_Hyderabad%2C_AP_W_IMG_0494.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Terminalia_catappa",
    "sourceLabel": "Wikipedia: Terminalia catappa",
    "simplisiaRef": "Leaf & Terminaliae Catappae Folium — Ref. Suplemen II FHI II pp. 58–62"
  },
  "52": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Chromolaena_odorata_by_Ashasathees.jpg/330px-Chromolaena_odorata_by_Ashasathees.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Chromolaena_odorata_2_by_kadavoor.JPG/1280px-Chromolaena_odorata_2_by_kadavoor.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chromolaena_odorata",
    "sourceLabel": "Wikipedia: Chromolaena odorata",
    "simplisiaRef": "Leaf & Chromolaenae Odoratae Folium — Ref. FHI II p. 246"
  },
  "53": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Starr_990611-0869_Pisonia_grandis.jpg/330px-Starr_990611-0869_Pisonia_grandis.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/YosriMengkuduSiam.jpg/1280px-YosriMengkuduSiam.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pisonia_grandis",
    "sourceLabel": "Wikipedia: Pisonia grandis",
    "simplisiaRef": "Leaf & Pisoniae Albae Folium — Ref. Suplemen II FHI II pp. 62–67"
  },
  "54": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Litseacubebaflowers.jpg/330px-Litseacubebaflowers.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Litseacubebaflowers.jpg/330px-Litseacubebaflowers.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Litsea_cubeba",
    "sourceLabel": "Wikipedia: Litsea cubeba",
    "simplisiaRef": "Stem Bark & Litseae Cubebae Cortex — Ref. FHI II p. 250"
  },
  "55": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Chrysanthemum.JPG/330px-Chrysanthemum.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Xian%27e_Changchun_Album_08.jpg/1280px-Xian%27e_Changchun_Album_08.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chrysanthemum_%C3%97_morifolium",
    "sourceLabel": "Wikipedia: Chrysanthemum × morifolium",
    "simplisiaRef": "Flower & Chrysanthemi Morifolii Flos — Ref. FHI II p. 253"
  },
  "56": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Allium_schoenoprasum_-_Bombus_lapidarius_-_Tootsi.jpg/330px-Allium_schoenoprasum_-_Bombus_lapidarius_-_Tootsi.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/386_Allium_schoenoprasum.jpg/1280px-386_Allium_schoenoprasum.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chives",
    "sourceLabel": "Wikipedia: Chives",
    "simplisiaRef": "Bulb & Allii Schoenoprasi Bulbus — Ref. FHI II p. 258"
  },
  "57": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Orthosiphon_aristatus_in_Kadavoor.jpg/330px-Orthosiphon_aristatus_in_Kadavoor.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Orthosiphon_aristatus_in_Kadavoor.jpg/330px-Orthosiphon_aristatus_in_Kadavoor.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Orthosiphon_aristatus",
    "sourceLabel": "Wikipedia: Orthosiphon aristatus",
    "simplisiaRef": "Leaf & Orthosiphonis Staminei Folium — Ref. FHI II p. 261"
  },
  "58": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Kaemp_rotun_101130-09811_tdp.jpg/330px-Kaemp_rotun_101130-09811_tdp.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Kaemp_rotun_101130-09811_tdp.jpg/330px-Kaemp_rotun_101130-09811_tdp.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kaempferia_rotunda",
    "sourceLabel": "Wikipedia: Kaempferia rotunda",
    "simplisiaRef": "Rhizome & Kaempferiae Angustifoliae Rhizoma — Ref. FHI II p. 265"
  },
  "59": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Turmeric_inflorescence.jpg/330px-Turmeric_inflorescence.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/1280px-Curcuma_longa_roots.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Turmeric",
    "sourceLabel": "Wikipedia: Turmeric",
    "simplisiaRef": "Rhizome & Curcumae Longae Rhizoma — Ref. FHI II p. 268"
  },
  "60": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Tulsi_or_Tulasi_Holy_basil.jpg/330px-Tulsi_or_Tulasi_Holy_basil.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Kraphao_mu_khai_dao.jpg/960px-Kraphao_mu_khai_dao.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ocimum_tenuiflorum",
    "sourceLabel": "Wikipedia: Ocimum tenuiflorum",
    "simplisiaRef": "Leaf & Ocimi Sancti Folium — Ref. FHI II p. 276"
  },
  "61": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Vitex_trifolia_at_Kavvaayi_%286%29.jpg/330px-Vitex_trifolia_at_Kavvaayi_%286%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Vitex_trifolia_Blanco1.226-cropped.jpg/500px-Vitex_trifolia_Blanco1.226-cropped.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vitex_trifolia",
    "sourceLabel": "Wikipedia: Vitex trifolia",
    "simplisiaRef": "Compound Leaf & Vitecis Trifoliae Folium — Ref. FHI II p. 280"
  },
  "62": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Zingiber_zerumbet_03.JPG/330px-Zingiber_zerumbet_03.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Zingiber_zerumbet_411065416.jpg/250px-Zingiber_zerumbet_411065416.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Zingiber_zerumbet",
    "sourceLabel": "Wikipedia: Zingiber zerumbet",
    "simplisiaRef": "Rhizome & Zingiberis Zerumbeti Rhizoma — Ref. FHI II p. 284"
  },
  "63": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Zingiber_zerumbet_03.JPG/330px-Zingiber_zerumbet_03.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Zingiber_zerumbet_411065416.jpg/250px-Zingiber_zerumbet_411065416.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Zingiber_zerumbet",
    "sourceLabel": "Wikipedia: Zingiber zerumbet",
    "simplisiaRef": "Rhizome & Zingiberis Aromatici Rhizoma — Ref. FHI II p. 287"
  },
  "64": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Gardenology.org-IMG_7562_qsbg11mar.jpg/330px-Gardenology.org-IMG_7562_qsbg11mar.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Maranta_galanga_Ypey51.jpg/500px-Maranta_galanga_Ypey51.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alpinia_galanga",
    "sourceLabel": "Wikipedia: Alpinia galanga",
    "simplisiaRef": "Rhizome & Alpiniae Galangae Rhizoma — Ref. FHI II p. 290"
  },
  "65": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/330px-Aloe_vera_flower_inset.png",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Aloe_Vera_houseplant.jpg/1280px-Aloe_Vera_houseplant.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aloe_vera",
    "sourceLabel": "Wikipedia: Aloe vera",
    "simplisiaRef": "Fresh Leaf, Pulp Extract & Dried Latex (Aloe Verae Folium) — Ref. FHI II p. 293"
  },
  "66": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Brucea_javanica_along_Bukit_Juru_Trail_within_Hutan_Simpanan_Kekal_Bukit_Juru_in_Kampung_Kuala_Juru%2C_SPT_District_20240915_094103.jpg/330px-Brucea_javanica_along_Bukit_Juru_Trail_within_Hutan_Simpanan_Kekal_Bukit_Juru_in_Kampung_Kuala_Juru%2C_SPT_District_20240915_094103.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Brucea_javanica_along_Bukit_Juru_Trail_within_Hutan_Simpanan_Kekal_Bukit_Juru_in_Kampung_Kuala_Juru%2C_SPT_District_20240915_094124.jpg/1280px-Brucea_javanica_along_Bukit_Juru_Trail_within_Hutan_Simpanan_Kekal_Bukit_Juru_in_Kampung_Kuala_Juru%2C_SPT_District_20240915_094124.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brucea_javanica",
    "sourceLabel": "Wikipedia: Brucea javanica",
    "simplisiaRef": "Fruit & Bruceae Javanicae Fructus — Ref. Suplemen II FHI II pp. 79–83"
  },
  "67": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Arabian_jasmin%2C_Tunisia_2010.jpg/330px-Arabian_jasmin%2C_Tunisia_2010.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Jasmine_lifecycle.jpg/1280px-Jasmine_lifecycle.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jasminum_sambac",
    "sourceLabel": "Wikipedia: Jasminum sambac",
    "simplisiaRef": "Flower & Jasmini Sambaci Flos — Ref. Suplemen II FHI II pp. 83–87"
  },
  "68": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Noni_fruit_%28Morinda_citrifolia%29.jpg/330px-Noni_fruit_%28Morinda_citrifolia%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2089Santa_Cruz_Paombong%2C_Bulacan_River_Districts_15.jpg/500px-2089Santa_Cruz_Paombong%2C_Bulacan_River_Districts_15.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Morinda_citrifolia",
    "sourceLabel": "Wikipedia: Morinda citrifolia",
    "simplisiaRef": "Fruit & Morindae Citrifoliae Fructus — Ref. FHI II p. 311"
  },
  "69": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Phyllanthus_niruri.jpg/330px-Phyllanthus_niruri.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Keezhanelli.JPG/1280px-Keezhanelli.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Phyllanthus_niruri",
    "sourceLabel": "Wikipedia: Phyllanthus niruri",
    "simplisiaRef": "Aerial Herb & Phyllanthi Niruri Herba — Ref. FHI II p. 314"
  },
  "70": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Cinamomo_%28Melia_azedarach%29_em_Bag%C3%A9%2C_RS%2C_Brasil%2C_final_de_outono%2C_frutificado_e_com_folhas_j%C3%A1_ca%C3%ADdas_-_55336704649.jpg/330px-Cinamomo_%28Melia_azedarach%29_em_Bag%C3%A9%2C_RS%2C_Brasil%2C_final_de_outono%2C_frutificado_e_com_folhas_j%C3%A1_ca%C3%ADdas_-_55336704649.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Melia_azedarach_01434.jpg/500px-Melia_azedarach_01434.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Melia_azedarach",
    "sourceLabel": "Wikipedia: Melia azedarach",
    "simplisiaRef": "Leaf & Meliae Azedarachae Folium — Ref. Suplemen II FHI II pp. 87–92"
  },
  "71": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Rosales_-_Morus_alba_-_3.jpg/330px-Rosales_-_Morus_alba_-_3.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Morus-alba.jpg/1280px-Morus-alba.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Morus_alba",
    "sourceLabel": "Wikipedia: Morus alba",
    "simplisiaRef": "Leaf & Mori Albae Folium — Ref. FHI II p. 319"
  },
  "72": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Fruit_I_IMG_9205.jpg/330px-Fruit_I_IMG_9205.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Bataria_teak_%281095214344%29.jpg/330px-Bataria_teak_%281095214344%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kleinhovia",
    "sourceLabel": "Wikipedia: Kleinhovia",
    "simplisiaRef": "Leaf & Kleinhoviae Hospitae Folium — Ref. FHI II p. 330"
  },
  "73": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Momordica_charantia_charantia_-_amantedarmanin_-_133139850.jpeg/330px-Momordica_charantia_charantia_-_amantedarmanin_-_133139850.jpeg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Momordica_charantia_Blanco2.357.png/1280px-Momordica_charantia_Blanco2.357.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Momordica_charantia",
    "sourceLabel": "Wikipedia: Momordica charantia",
    "simplisiaRef": "Seedless Fruit Flesh & Momordicae Charantiae Pericarpium — Ref. FHI II p. 334"
  },
  "74": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Euphorbia_prostrata.jpg/330px-Euphorbia_prostrata.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Euphorbia_prostrata_sl5.jpg/330px-Euphorbia_prostrata_sl5.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Euphorbia_prostrata",
    "sourceLabel": "Wikipedia: Euphorbia prostrata",
    "simplisiaRef": "Whole Herb & Euphorbiae Prostratae Herba — Ref. FHI II p. 338"
  },
  "75": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Hierba_de_la_golondrina_%28Euphorbia_hirta%29_I.jpg/330px-Hierba_de_la_golondrina_%28Euphorbia_hirta%29_I.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Euphorbia_hirta_NP.JPG/1280px-Euphorbia_hirta_NP.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Euphorbia_hirta",
    "sourceLabel": "Wikipedia: Euphorbia hirta",
    "simplisiaRef": "Aerial Herb & Euphorbiae Hirtae Herba — Ref. FHI II p. 342"
  },
  "76": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Stachytarpheta_jamaicensis_florida.jpg/330px-Stachytarpheta_jamaicensis_florida.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Parantica_aglea_at_Nayikayam_Thattu.jpg/1280px-Parantica_aglea_at_Nayikayam_Thattu.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Stachytarpheta_jamaicensis",
    "sourceLabel": "Wikipedia: Stachytarpheta jamaicensis",
    "simplisiaRef": "Leaf & Stachytarpetae Jamaicensidis Folium — Ref. Suplemen II FHI II pp. 92–96"
  },
  "77": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Centella_asiatica_%28%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%95%E0%A7%81%E0%A6%A8%E0%A6%BF%29_%283%29.jpg/330px-Centella_asiatica_%28%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%95%E0%A7%81%E0%A6%A8%E0%A6%BF%29_%283%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Nam_bai_bua_bok.JPG/1280px-Nam_bai_bua_bok.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Centella_asiatica",
    "sourceLabel": "Wikipedia: Centella asiatica",
    "simplisiaRef": "Aerial Herb & Centellae Asiaticae Herba — Ref. FHI II p. 346"
  },
  "78": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Kluay_Tani26.JPG/330px-Kluay_Tani26.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Inside_a_wild-type_banana.jpg/1280px-Inside_a_wild-type_banana.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Musa_balbisiana",
    "sourceLabel": "Wikipedia: Musa balbisiana",
    "simplisiaRef": "Unripe Fruit Flesh & Musae Balbisianae Fructus — Ref. FHI II p. 355"
  },
  "79": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Alyxia_buxifolia_Loch_Ard.jpg/330px-Alyxia_buxifolia_Loch_Ard.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Alyxia_ruscifolia_foliage_and_fruit.jpg/1280px-Alyxia_ruscifolia_foliage_and_fruit.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alyxia",
    "sourceLabel": "Wikipedia: Alyxia",
    "simplisiaRef": "Stem Bark & Alyxiae Reinwardtii Cortex — Ref. FHI II p. 359"
  },
  "80": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Alstonia_scholaris.jpg/330px-Alstonia_scholaris.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Alstoniascholaris1.png/1280px-Alstoniascholaris1.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alstonia_scholaris",
    "sourceLabel": "Wikipedia: Alstonia scholaris",
    "simplisiaRef": "Inner Bark & Alstoniae Scholaridis Cortex — Ref. FHI II p. 363"
  },
  "81": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Mimosa_pudica_in_September_month.jpg/330px-Mimosa_pudica_in_September_month.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Sensitive_plant_%2821332%29.jpg/1280px-Sensitive_plant_%2821332%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mimosa_pudica",
    "sourceLabel": "Wikipedia: Mimosa pudica",
    "simplisiaRef": "Leaf & Mimosae Pudicae Folium — Ref. Suplemen II FHI II pp. 100–104"
  },
  "82": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Roselle%2C_Hibiscus_sabdariffa%2C_2014_01.JPG/330px-Roselle%2C_Hibiscus_sabdariffa%2C_2014_01.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Roselle_%28Hibiscus_sabdariffa%29.png/500px-Roselle_%28Hibiscus_sabdariffa%29.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Roselle_(plant)",
    "sourceLabel": "Wikipedia: Roselle (plant)",
    "simplisiaRef": "Flower Calyx & Corolla & Hibisci Sabdariffae Flos — Ref. FHI II p. 366"
  },
  "83": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Oldenlandia_corymbosa_with_moss.jpg/330px-Oldenlandia_corymbosa_with_moss.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Oldenlandia_corymbosa%2C_diamond_flower.jpg/330px-Oldenlandia_corymbosa%2C_diamond_flower.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Oldenlandia_corymbosa",
    "sourceLabel": "Wikipedia: Oldenlandia corymbosa",
    "simplisiaRef": "Whole Herb & Oldenlandiae Corymbosae Herba — Ref. FHI II p. 370"
  },
  "84": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Syzy_polyan_070404-3396_sbrg.jpg/330px-Syzy_polyan_070404-3396_sbrg.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Syzy_polyan_070404-3396_sbrg.jpg/330px-Syzy_polyan_070404-3396_sbrg.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Syzygium_polyanthum",
    "sourceLabel": "Wikipedia: Syzygium polyanthum",
    "simplisiaRef": "Leaf & Syzygii Polyanthi Folium — Ref. FHI II p. 374"
  },
  "85": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Andrographis_paniculata_%28Kalpa%29_in_Narshapur_forest%2C_AP_W2_IMG_0867.jpg/330px-Andrographis_paniculata_%28Kalpa%29_in_Narshapur_forest%2C_AP_W2_IMG_0867.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Andrographis_paniculata_capsule.jpg/1280px-Andrographis_paniculata_capsule.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Andrographis_paniculata",
    "sourceLabel": "Wikipedia: Andrographis paniculata",
    "simplisiaRef": "Aerial Herb & Andrographidis Paniculatae Herba — Ref. FHI II p. 378"
  },
  "86": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Gynura_procumbens_%28Diabetes_plant%29_%281%29.jpg/330px-Gynura_procumbens_%28Diabetes_plant%29_%281%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Gynura_procumbens_%28Diabetes_plant%29_%281%29.jpg/330px-Gynura_procumbens_%28Diabetes_plant%29_%281%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gynura_procumbens",
    "sourceLabel": "Wikipedia: Gynura procumbens",
    "simplisiaRef": "Leaf & Gynurae Procumbensis Folium — Ref. FHI II p. 382"
  },
  "87": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Achyranthes_aspera_at_Kadavoor.jpg/330px-Achyranthes_aspera_at_Kadavoor.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Achyranthes_aspera_5.jpg/250px-Achyranthes_aspera_5.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Achyranthes_aspera",
    "sourceLabel": "Wikipedia: Achyranthes aspera",
    "simplisiaRef": "Root (Achyranthi Asperae Radix) & Leaf (Achyranthi Asperae Folium) — Ref. Suplemen II FHI II pp. 104–112"
  },
  "88": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Lunasia_amara.jpg/330px-Lunasia_amara.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Lunasia_amara_fruit.jpg/500px-Lunasia_amara_fruit.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lunasia",
    "sourceLabel": "Wikipedia: Lunasia",
    "simplisiaRef": "Leaf & Wood (Lunasiae Amarae Folium & Lignum) — Ref. FHI II pp. 386, 390"
  },
  "89": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Cyanthillium_cinereum_in_Kadavoor.jpg/330px-Cyanthillium_cinereum_in_Kadavoor.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cyanthillium_cinereum_-_flower.JPG/1280px-Cyanthillium_cinereum_-_flower.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cyanthillium_cinereum",
    "sourceLabel": "Wikipedia: Cyanthillium cinereum",
    "simplisiaRef": "Leaf & Cyanthillii Cinerei Folium — Ref. FHI II p. 394"
  },
  "90": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Caesalpinia_sappan1.jpg/330px-Caesalpinia_sappan1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Biancaea_sappan_leaves_flower_buds.jpg/250px-Biancaea_sappan_leaves_flower_buds.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Biancaea_sappan",
    "sourceLabel": "Wikipedia: Biancaea sappan",
    "simplisiaRef": "Wood Shavings & Caesalpiniae Sappanis Lignum — Ref. FHI II p. 398"
  },
  "91": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Ocimum_basilicum_8zz.jpg/330px-Ocimum_basilicum_8zz.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Ocimum_basilicum_desiccated_5145~2016_01_03.JPG/1280px-Ocimum_basilicum_desiccated_5145~2016_01_03.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Basil",
    "sourceLabel": "Wikipedia: Basil",
    "simplisiaRef": "Leaf & Ocimi Basilici f. Violacei Folium — Ref. FHI II p. 402"
  },
  "92": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/2023-06-22_Apium_graveolens_%28Wild_Celery%29%2C_Elswick%2C_Northumberland_4.jpg/330px-2023-06-22_Apium_graveolens_%28Wild_Celery%29%2C_Elswick%2C_Northumberland_4.jpg",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Bleekselderij_groen_%28Apium_graveolens_var._dulce_green%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Apium_graveolens",
    "sourceLabel": "Wikipedia: Apium graveolens",
    "simplisiaRef": "Leaf & Apii Graveolentis Folium — Ref. FHI II p. 406"
  },
  "93": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Blumea_balsamifera_Blanco2.403-cropped.jpg/330px-Blumea_balsamifera_Blanco2.403-cropped.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Blumea_balsamifera_Blanco2.403-cropped.jpg/330px-Blumea_balsamifera_Blanco2.403-cropped.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Blumea_balsamifera",
    "sourceLabel": "Wikipedia: Blumea balsamifera",
    "simplisiaRef": "Leaf & Blumeae Balsamiferae Folium — Ref. FHI II p. 410"
  },
  "94": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Grote_weegbree_bloeiwijze_Plantago_major_subsp._major.jpg/330px-Grote_weegbree_bloeiwijze_Plantago_major_subsp._major.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Greater_Plantain_%28Plantago_major%29_-_Sandnes%2C_Norway_2021-08-02.jpg/250px-Greater_Plantain_%28Plantago_major%29_-_Sandnes%2C_Norway_2021-08-02.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Plantago_major",
    "sourceLabel": "Wikipedia: Plantago major",
    "simplisiaRef": "Leaf & Plantaginis Majoris Folium — Ref. FHI II p. 414"
  },
  "95": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Rotheca_serrata_08.JPG/330px-Rotheca_serrata_08.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Rotheca_serrata_08.JPG/330px-Rotheca_serrata_08.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Rotheca_serrata",
    "sourceLabel": "Wikipedia: Rotheca serrata",
    "simplisiaRef": "Leaf & Clerodendri Serrati Folium — Ref. FHI II p. 418"
  },
  "96": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sambucus_chinensis_1.JPG/330px-Sambucus_chinensis_1.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/%E6%8E%A5%E9%AA%A8%E8%8D%89_Sambucus_chinensis_20210419095420_01.jpg/250px-%E6%8E%A5%E9%AA%A8%E8%8D%89_Sambucus_chinensis_20210419095420_01.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sambucus_javanica",
    "sourceLabel": "Wikipedia: Sambucus javanica",
    "simplisiaRef": "Leaf & Sambuci Javanicae Folium — Ref. FHI II p. 422"
  },
  "97": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Sindora_sp._%2814312461010%29.jpg/330px-Sindora_sp._%2814312461010%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Sindora_sp._%2814312461010%29.jpg/330px-Sindora_sp._%2814312461010%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sindora",
    "sourceLabel": "Wikipedia: Sindora",
    "simplisiaRef": "Spiny Pod & Sindorae Sumatranae Fructus — Ref. FHI II p. 426"
  },
  "98": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Gardenology.org-IMG_2892_rbgs11jan.jpg/330px-Gardenology.org-IMG_2892_rbgs11jan.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg/1280px-Lemongrass_sold_at_a_supermarket_in_the_Philippines.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cymbopogon_citratus",
    "sourceLabel": "Wikipedia: Cymbopogon citratus",
    "simplisiaRef": "Herb (Stems & Leaf Sheaths) & Cymbopogonis Citrati Herba — Ref. Suplemen II FHI II pp. 112–115"
  },
  "99": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sida_rhombifolia_-_amantedarmanin_-_129377470.jpeg/330px-Sida_rhombifolia_-_amantedarmanin_-_129377470.jpeg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Cuban_jute_%281386542260%29.jpg/1280px-Cuban_jute_%281386542260%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sida_rhombifolia",
    "sourceLabel": "Wikipedia: Sida rhombifolia",
    "simplisiaRef": "Aerial Herb & Sidae Rhombifoliae Herba — Ref. FHI II p. 432"
  },
  "100": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Woodfordia_fruticosa.jpg/330px-Woodfordia_fruticosa.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Woodfordia_fruticosa.jpg/330px-Woodfordia_fruticosa.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Woodfordia_fruticosa",
    "sourceLabel": "Wikipedia: Woodfordia fruticosa",
    "simplisiaRef": "Flower & Woodfordiae Fruticosae Flos — Ref. FHI II p. 437"
  },
  "101": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Piper_betle_plant.jpg/330px-Piper_betle_plant.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Piper_betle_plant.jpg/330px-Piper_betle_plant.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Betel",
    "sourceLabel": "Wikipedia: Betel",
    "simplisiaRef": "Leaf & Piperis Betle Folium — Ref. FHI II p. 444"
  },
  "102": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Piper_ornatum.jpg/330px-Piper_ornatum.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Piper_ornatum.jpg/330px-Piper_ornatum.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Piper_ornatum",
    "sourceLabel": "Wikipedia: Piper ornatum",
    "simplisiaRef": "Leaf & Piperis Crocati Folium — Ref. FHI II p. 449"
  },
  "103": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Annona_muricata_1.jpg/330px-Annona_muricata_1.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Soursop%2C_Annona_muricata.jpg/1280px-Soursop%2C_Annona_muricata.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Soursop",
    "sourceLabel": "Wikipedia: Soursop",
    "simplisiaRef": "Leaf & Annonae Muricatae Folium — Ref. FHI II p. 453"
  },
  "104": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Starr-110330-3699-Dracaena_angustifolia-habit-Garden_of_Eden_Keanae-Maui_%2824987337521%29.jpg/330px-Starr-110330-3699-Dracaena_angustifolia-habit-Garden_of_Eden_Keanae-Maui_%2824987337521%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Starr-110330-3699-Dracaena_angustifolia-habit-Garden_of_Eden_Keanae-Maui_%2824987337521%29.jpg/330px-Starr-110330-3699-Dracaena_angustifolia-habit-Garden_of_Eden_Keanae-Maui_%2824987337521%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dracaena_angustifolia",
    "sourceLabel": "Wikipedia: Dracaena angustifolia",
    "simplisiaRef": "Leaf & Dracaenae Angustifoliae Folium — Ref. Suplemen II FHI II pp. 115–119"
  },
  "105": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Artocarpus_altilis_%28fruit%29.jpg/330px-Artocarpus_altilis_%28fruit%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Artocarpus_altilis_%28fruit%29.jpg/330px-Artocarpus_altilis_%28fruit%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Breadfruit",
    "sourceLabel": "Wikipedia: Breadfruit",
    "simplisiaRef": "Leaf & Artocarpi Altilidis Folium — Ref. FHI II p. 457"
  },
  "106": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Toona_sureni_flower.png/330px-Toona_sureni_flower.png",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Toona_sureni_flower.png/330px-Toona_sureni_flower.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Toona_sureni",
    "sourceLabel": "Wikipedia: Toona sureni",
    "simplisiaRef": "Stem Bark & Toonae Sureni Cortex — Ref. Suplemen II FHI II pp. 119–123"
  },
  "107": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Peperomia_pellucida_%28Mindanao%2C_Philippines%29.jpg/330px-Peperomia_pellucida_%28Mindanao%2C_Philippines%29.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Peperomia_pellucida_%28Mindanao%2C_Philippines%29.jpg/330px-Peperomia_pellucida_%28Mindanao%2C_Philippines%29.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Peperomia_pellucida",
    "sourceLabel": "Wikipedia: Peperomia pellucida",
    "simplisiaRef": "Whole Herb & Peperomiae Pellucidae Herba — Ref. FHI II p. 461"
  },
  "108": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Elephantopus_scaber_in_Narshapur_forest%2C_AP_W2_IMG_0829.jpg/330px-Elephantopus_scaber_in_Narshapur_forest%2C_AP_W2_IMG_0829.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Elephantopus_scaber_in_Narshapur_forest%2C_AP_W2_IMG_0829.jpg/330px-Elephantopus_scaber_in_Narshapur_forest%2C_AP_W2_IMG_0829.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Elephantopus_scaber",
    "sourceLabel": "Wikipedia: Elephantopus scaber",
    "simplisiaRef": "Leaf & Elephantopi Scaberis Folium — Ref. FHI II p. 465"
  },
  "109": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Nutgrass_Cyperus_rotundus02.jpg/330px-Nutgrass_Cyperus_rotundus02.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Naturalis_Biodiversity_Center_-_L.1378255_-_Cyperus_rotundus_L._subsp._rotundus_-_Cyperaceae_-_Plant_type_specimen.jpeg/500px-Naturalis_Biodiversity_Center_-_L.1378255_-_Cyperus_rotundus_L._subsp._rotundus_-_Cyperaceae_-_Plant_type_specimen.jpeg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cyperus_rotundus",
    "sourceLabel": "Wikipedia: Cyperus rotundus",
    "simplisiaRef": "Rhizome & Cyperi Rotundi Rhizoma — Ref. FHI II p. 474"
  },
  "110": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg/330px-Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg/330px-Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Solanum_torvum",
    "sourceLabel": "Wikipedia: Solanum torvum",
    "simplisiaRef": "Fruit & Solani Torvi Fructus — Ref. Suplemen II FHI II pp. 123–127"
  },
  "111": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sonchus_arvensis.JPG/960px-Sonchus_arvensis.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sonchus_arvensis.JPG/960px-Sonchus_arvensis.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sonchus_arvensis",
    "sourceLabel": "Wikipedia: Sonchus arvensis",
    "simplisiaRef": "Leaf & Sonchi Arvensidis Folium — Ref. FHI II p. 477"
  },
  "112": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/500px-Curcuma_longa_roots.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/500px-Curcuma_longa_roots.jpg",
    "sourceUrl": "https://id.wikipedia.org/wiki/Temu_giring",
    "sourceLabel": "Wikipedia: Temu giring (ref. Curcuma)",
    "simplisiaRef": "Rhizome & Curcumae Heyneanae Rhizoma — Ref. FHI II p. 481"
  },
  "113": {
    "freshImg": "https://upload.wikimedia.org/wikipedia/commons/3/36/Curcuma_aeruginosa1.jpg",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/3/36/Curcuma_aeruginosa1.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Curcuma_aeruginosa",
    "sourceLabel": "Wikipedia: Curcuma aeruginosa",
    "simplisiaRef": "Rhizome & Curcumae Aeruginosae Rhizoma — Ref. FHI II p. 484"
  },
  "114": {
    "freshImg": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Temu_kunci.png",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Temu_kunci.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Boesenbergia_rotunda",
    "sourceLabel": "Wikipedia: Boesenbergia rotunda",
    "simplisiaRef": "Rhizome & Boesenbergiae Panduratae Rhizoma — Ref. FHI II p. 487"
  },
  "115": {
    "freshImg": "https://upload.wikimedia.org/wikipedia/commons/7/75/Curcuma_amada_Roscoe_1854.jpg",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/7/75/Curcuma_amada_Roscoe_1854.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Curcuma_amada",
    "sourceLabel": "Wikipedia: Curcuma amada",
    "simplisiaRef": "Rhizome & Curcumae Manggae Rhizoma — Ref. FHI II p. 492"
  },
  "116": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Curcuma_zedoaria_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-048.jpg/330px-Curcuma_zedoaria_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-048.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Curcuma_zedoaria_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-048.jpg/330px-Curcuma_zedoaria_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-048.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Curcuma_zedoaria",
    "sourceLabel": "Wikipedia: Temu putih",
    "simplisiaRef": "Rhizome & Curcumae Zedoariae Rhizoma — Ref. FHI II p. 495"
  },
  "117": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Temulawak.jpg/960px-Temulawak.jpg",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Temulawak.jpg/960px-Temulawak.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Curcuma_zanthorrhiza",
    "sourceLabel": "Wikipedia: Curcuma zanthorrhiza",
    "simplisiaRef": "Rhizome & Curcumae Xanthorrhizae Rhizoma — Ref. FHI II p. 498"
  },
  "118": {
    "freshImg": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thymus_vulgaris1.JPG",
    "simplisiaImg": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thymus_vulgaris1.JPG",
    "sourceUrl": "https://en.wikipedia.org/wiki/Thymus_vulgaris",
    "sourceLabel": "Wikipedia: Thymus vulgaris",
    "simplisiaRef": "Herb & Thymi Vulgaridis Herba — Ref. Suplemen II FHI II pp. 127–131"
  },
  "119": {
    "freshImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Graptophyllum_pictum1.JPG/330px-Graptophyllum_pictum1.JPG",
    "simplisiaImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/1227_Graptophyllum_pictum_%28L.%29_Griff._M._Hart.png/500px-1227_Graptophyllum_pictum_%28L.%29_Griff._M._Hart.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Graptophyllum_pictum",
    "sourceLabel": "Wikipedia: Graptophyllum pictum",
    "simplisiaRef": "Leaf & Graptophylli Picti Folium — Ref. FHI II p. 506"
  }
};
