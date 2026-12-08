/* Mira Infused — productiebundel (iconen + Woonverband + ICPC-autofill). Auto-geinjecteerd in WebView2. */
/* 1) ICPC-tabel (NHG 24 v10) */
/* Mira Infused - ICPC-tabel (NHG-Tabel 24 ICPC v10, april 2022, (c) NHG).
 * Leaf-codes met .00; basiscodes met subtypes weggelaten. Bron: Inkijkexemplaar.
 * NB: het inkijkexemplaar (ook v12) bevat GEEN trefwoorden/thesaurus, alleen titels.
 * Daarom een eigen, handmatig gevalideerde lekensynoniemen-overlay (SYN) hieronder
 * (156 codes / ~400 termen), plus PRIM: curatieve "woord -> beste code" zodat de
 * meest voor de hand liggende episode bovenaan komt (bv. hypertensie -> K86, niet K87).
 * Scores: letterlijk (code/titel) >= 70, PRIM-canoniek = 90, synoniem <= 64.
 * Te vervangen zodra het officiele NHG-trefwoordenbestand beschikbaar is. */
(function(){"use strict";var ICPC=[
{code:"A01.00",titel:"Gegeneraliseerde pijn"},
{code:"A01.01",titel:"Chronische pijn"},
{code:"A02.00",titel:"Koude rillingen"},
{code:"A03.00",titel:"Koorts",syn:["koorts"]},
{code:"A04.00",titel:"Moeheid/zwakte"},
{code:"A04.01",titel:"Chronisch vermoeidheidssyndroom"},
{code:"A05.00",titel:"Algehele achteruitgang"},
{code:"A06.00",titel:"Flauwvallen/syncope"},
{code:"A07.00",titel:"Coma"},
{code:"A08.00",titel:"Zwelling [ex. K07]"},
{code:"A09.00",titel:"Transpiratieproblemen"},
{code:"A09.01",titel:"Nachtzweten"},
{code:"A09.02",titel:"Gelokaliseerd overmatig zweten"},
{code:"A10.00",titel:"Bloeding"},
{code:"A12.00",titel:"Allergie/allergische reactie"},
{code:"A12.01",titel:"Anafylactische shock"},
{code:"A12.02",titel:"Angioneurotisch/Quinckes oedeem"},
{code:"A13.00",titel:"Bezorgdheid over (bij)werking geneesmiddel"},
{code:"A14.00",titel:"Koliek bij zuigeling"},
{code:"A15.00",titel:"Overmatig huilende zuigeling"},
{code:"A16.00",titel:"Prikkelbare/drukke zuigeling"},
{code:"A17.00",titel:"Algemene symptomen/klachten zuigeling"},
{code:"A20.00",titel:"Gesprek levenseinde/behandelwensen"},
{code:"A25.00",titel:"Angst voor de dood"},
{code:"A26.00",titel:"Angst voor kanker"},
{code:"A27.00",titel:"Angst voor andere ziekte"},
{code:"A28.00",titel:"Functiebeperking/handicap"},
{code:"A29.00",titel:"Andere algemene symptomen/klachten"},
{code:"A29.01",titel:"Hart- en vaatziekten in familie-anamnese"},
{code:"A29.02",titel:"Mammacarcinoom in familie-anamnese"},
{code:"A29.03",titel:"Ovariumcarcinoom in familie-anamnese"},
{code:"A29.04",titel:"Coloncarcinoom in familie-anamnese"},
{code:"A29.05",titel:"Diabetes in familie-anamnese"},
{code:"A29.06",titel:"Hypercholesterolemie in familie-anamnese"},
{code:"A29.07",titel:"DES-gebruik moeder"},
{code:"A44.00",titel:"Immunisatie/preventieve medicatie algemeen"},
{code:"A49.00",titel:"Andere preventieve verrichting"},
{code:"A49.01",titel:"Ouderenzorg"},
{code:"A49.02",titel:"Polyfarmacie-Medicatiebeoordeling"},
{code:"A50.00",titel:"Medicatie/recept/injectie algemeen"},
{code:"A69.00",titel:"Andere reden voor contact"},
{code:"A69.01",titel:"Palliatieve zorg"},
{code:"A69.02",titel:"Integrale complexe zorg"},
{code:"A70.00",titel:"Gegeneraliseerde tuberculose [ex. R70]"},
{code:"A71.00",titel:"Mazelen"},
{code:"A72.00",titel:"Waterpokken"},
{code:"A73.00",titel:"Malaria"},
{code:"A74.00",titel:"Rode hond"},
{code:"A75.00",titel:"Mononucleosis infectiosa"},
{code:"A76.00",titel:"Andere virusziekte met exantheem"},
{code:"A76.01",titel:"Exanthema subitum/zesde ziekte"},
{code:"A76.02",titel:"Erythema infectiosum/vijfde ziekte"},
{code:"A76.03",titel:"Hand-voet-mondziekte"},
{code:"A77.00",titel:"Andere virusziekte(n)"},
{code:"A78.00",titel:"Andere infectieziekte(n)"},
{code:"A78.05",titel:"Borreliose/Lyme"},
{code:"A79.00",titel:"Maligniteit met onbekende primaire lokalisatie"},
{code:"A80.00",titel:"Trauma/letsel"},
{code:"A81.00",titel:"Multiple traumata/inwendig letsels"},
{code:"A82.00",titel:"Laat gevolg van letsel"},
{code:"A84.00",titel:"Geneesmiddelintoxicatie"},
{code:"A85.00",titel:"Geneesmiddelbijwerking"},
{code:"A85.01",titel:"Allergie voor geneesmiddel"},
{code:"A85.02",titel:"Spotting bij gebruik hormonale anticonceptie"},
{code:"A86.00",titel:"Intoxicatie andere chemische stof"},
{code:"A87.00",titel:"Complicatie(s) medische behandeling"},
{code:"A87.01",titel:"Leven met stoma"},
{code:"A87.02",titel:"Status na transplantatie"},
{code:"A88.00",titel:"Schadelijk gevolg fysische factor [ex. H85]"},
{code:"A88.01",titel:"Perniones"},
{code:"A88.02",titel:"Zonnesteek"},
{code:"A88.03",titel:"Reisziekte"},
{code:"A89.00",titel:"Aanwezigheid/gevolg prothese"},
{code:"A89.01",titel:"Aanwezigheid pacemaker/interne defibrillator"},
{code:"A90.00",titel:"Multiple aangeboren afwijkingen"},
{code:"A90.01",titel:"Syndroom van Down"},
{code:"A91.00",titel:"Afwijkende uitslag(en) onderzoek"},
{code:"A91.05",titel:"Gestoorde glucosetolerantie"},
{code:"A91.06",titel:"Subklinische hypothyreoïdie"},
{code:"A91.07",titel:"Subklinische hyperthyreoïdie"},
{code:"A92.00",titel:"Toxoplasmose"},
{code:"A93.00",titel:"Dysmatuur/prematuur/immatuur levendgeborene"},
{code:"A94.00",titel:"Perinatale morbiditeit"},
{code:"A95.00",titel:"Perinatale mortaliteit"},
{code:"A95.01",titel:"Doodgeboorte"},
{code:"A95.02",titel:"Overlijden pasgeborene"},
{code:"A96.00",titel:"Dood/overlijden [ex. A95]"},
{code:"A96.01",titel:"Natuurlijke dood"},
{code:"A96.02",titel:"Onnatuurlijke dood"},
{code:"A97.00",titel:"Geen ziekte"},
{code:"A97.01",titel:"Preventief onderzoek/consult"},
{code:"A97.02",titel:"Kinderwens"},
{code:"A99.00",titel:"Andere gegeneraliseerde/niet gespecificeerde ziekte(n)"},
{code:"A99.01",titel:"Dragerschap met risico voor eigen persoon"},
{code:"A99.02",titel:"Dragerschap met risico voor nageslacht/omgeving"},
{code:"B02.00",titel:"Vergrote lymfeklier(en)"},
{code:"B03.00",titel:"Andere symptomen/klachten lymfeklieren"},
{code:"B04.00",titel:"Symptomen/klachten bloed/bloedvormende organen"},
{code:"B25.00",titel:"Angst voor AIDS"},
{code:"B26.00",titel:"Angst voor kanker bloed/lymfestelsel"},
{code:"B27.00",titel:"Angst voor andere ziekte bloed/lymfestelsel"},
{code:"B28.00",titel:"Functiebeperking/handicap bloed/lymfestelsel"},
{code:"B29.00",titel:"Andere symptomen/klachten bloed/lymfestelsel"},
{code:"B70.00",titel:"Acute lymphadenitis"},
{code:"B71.00",titel:"Chronische/niet-gespecificeerde lymphadenitis"},
{code:"B72.00",titel:"Ziekte van Hodgkin"},
{code:"B72.01",titel:"Ziekte van Hodgkin"},
{code:"B72.02",titel:"Non-Hodgkin lymfoom"},
{code:"B73.00",titel:"Leukemie"},
{code:"B74.00",titel:"Andere maligniteit bloed/lymfestelsel"},
{code:"B74.01",titel:"Multipel myeloom"},
{code:"B75.00",titel:"Benigne/niet-gespecificeerd neoplasma bloed/lymfestelsel"},
{code:"B76.00",titel:"Miltruptuur"},
{code:"B77.00",titel:"Ander letsel bloed/lymfestelsel"},
{code:"B78.00",titel:"Erfelijke hemolytische anemie"},
{code:"B78.01",titel:"Thalassemie"},
{code:"B78.02",titel:"Sikkelcelanemie"},
{code:"B78.03",titel:"Anemie door G6PD-deficiëntie"},
{code:"B79.00",titel:"Andere aangeboren afwijking bloed/lymfestel"},
{code:"B80.00",titel:"IJzergebreksanemie"},
{code:"B81.00",titel:"Pernicieuze/foliumzuurdeficiëntie-anemie"},
{code:"B81.01",titel:"Foliumzuurdeficiëntie-anemie"},
{code:"B81.02",titel:"Vitamine B12-deficiëntie-anemie"},
{code:"B82.00",titel:"Andere/niet-gespecificeerde anemie"},
{code:"B83.00",titel:"Purpura/stollingsstoornis/afwijkende trombocyten"},
{code:"B83.01",titel:"Hemofilie A/B"},
{code:"B83.02",titel:"Idiopathische trombocytopenische purpura (ITP)"},
{code:"B83.06",titel:"Verhoogde stollingsneiging"},
{code:"B84.00",titel:"Afwijking leukocyten"},
{code:"B85.00",titel:"Onverklaarde afwijking bloedonderzoek"},
{code:"B86.00",titel:"Andere hematologische afwijking(en)"},
{code:"B86.01",titel:"Verhoogde BSE"},
{code:"B87.00",titel:"Splenomegalie"},
{code:"B90.00",titel:"HIV-infectie (AIDS/ARC)"},
{code:"B90.01",titel:"Seropositief zonder symptomen"},
{code:"B90.02",titel:"AIDS/ARC"},
{code:"B99.00",titel:"Andere ziekte(n) bloed/lymfestelsel/milt"},
{code:"B99.01",titel:"Lymfoedeem"},
{code:"B99.02",titel:"Sarcoïdose"},
{code:"D01.00",titel:"Gegeneraliseerde buikpijn/buikkrampen"},
{code:"D02.00",titel:"Maagpijn"},
{code:"D03.00",titel:"Zuurbranden"},
{code:"D04.00",titel:"Pijn anus/rectum"},
{code:"D05.00",titel:"Perianale jeuk"},
{code:"D06.00",titel:"Andere gelokaliseerde buikpijn"},
{code:"D08.00",titel:"Flatulentie/meteorisme/boeren"},
{code:"D09.00",titel:"Misselijkheid"},
{code:"D10.00",titel:"Braken"},
{code:"D11.00",titel:"Diarree"},
{code:"D12.00",titel:"Obstipatie"},
{code:"D13.00",titel:"Geelzucht"},
{code:"D14.00",titel:"Haematemesis"},
{code:"D15.00",titel:"Melaena"},
{code:"D16.00",titel:"Rectaal bloedverlies"},
{code:"D17.00",titel:"Incontinentie voor ontlasting"},
{code:"D18.00",titel:"Verandering ontlasting/defecatiepatroon"},
{code:"D19.00",titel:"Symptomen/klachten tanden/tandvlees"},
{code:"D20.00",titel:"Symptomen/klachten mond/tong/lippen/speekselklieren"},
{code:"D21.00",titel:"Slikproblemen"},
{code:"D22.00",titel:"Wormen/andere parasieten"},
{code:"D22.01",titel:"Enterobiasis"},
{code:"D22.02",titel:"Ascariasis"},
{code:"D22.03",titel:"Taeniasis"},
{code:"D24.00",titel:"Zwelling in de buik"},
{code:"D25.00",titel:"Verandering omvang/uitzetting buik"},
{code:"D26.00",titel:"Angst voor kanker spijsverteringsorganen"},
{code:"D27.00",titel:"Angst voor andere ziekte spijsverteringsorganen"},
{code:"D28.00",titel:"Functiebeperking/handicap spijsverteringsorganen"},
{code:"D29.00",titel:"Andere symptomen/klachten spijsverteringsorganen"},
{code:"D29.01",titel:"Ascites"},
{code:"D70.00",titel:"Infectieuze diarree, dysenterie"},
{code:"D70.01",titel:"Salmonella-darminfectie"},
{code:"D70.02",titel:"Shigella-/Yersinia-/Campylobacter-darminfectie"},
{code:"D70.03",titel:"Giardiasis"},
{code:"D70.04",titel:"Amoebiasis"},
{code:"D71.00",titel:"Bof"},
{code:"D72.00",titel:"Virus hepatitis"},
{code:"D72.01",titel:"Acute hepatitis A"},
{code:"D72.02",titel:"Acute hepatitis B"},
{code:"D72.03",titel:"Acute hepatitis C"},
{code:"D72.04",titel:"Drager hepatitis B/chronische hepatitis B"},
{code:"D72.05",titel:"Drager hepatitis C/chronische hepatitis C"},
{code:"D73.00",titel:"Veronderstelde gastro-intestinale infectie",syn:["buikgriep", "gastro-enteritis"]},
{code:"D74.00",titel:"Maligniteit maag"},
{code:"D75.00",titel:"Maligniteit colon/rectum"},
{code:"D76.00",titel:"Maligniteit pancreas"},
{code:"D77.00",titel:"Andere/niet-gespecif.maligniteit spijsverteringsorganen"},
{code:"D77.01",titel:"Maligniteit oesofagus"},
{code:"D77.02",titel:"Maligniteit speekselklieren"},
{code:"D77.03",titel:"Maligniteit lip/mond/tong"},
{code:"D77.04",titel:"Maligniteit lever/galblaas/galwegen"},
{code:"D78.00",titel:"Benigne neoplasma spijsverteringsorganen"},
{code:"D78.01",titel:"Familiaire polyposis coli"},
{code:"D79.00",titel:"Corpus alienum via mond/anus"},
{code:"D80.00",titel:"Ander letsel spijsverteringsorganen"},
{code:"D81.00",titel:"Aangeboren afwijking(en) spijsverteringsorganen"},
{code:"D81.01",titel:"Sluitingsdefect lip/kaak/verhemelte"},
{code:"D81.02",titel:"Te kort tongriempje"},
{code:"D81.03",titel:"Pylorusstenose"},
{code:"D81.04",titel:"Meckel's divertikel"},
{code:"D82.00",titel:"Ziekte tanden/tandvlees"},
{code:"D82.01",titel:"Gingivitis"},
{code:"D82.02",titel:"Temporomandibulair gewrichtsprobleem"},
{code:"D83.00",titel:"Ziekte mond/tong/lippen/speekselklieren"},
{code:"D83.01",titel:"Sialoadenitis/sialolithiasis"},
{code:"D83.02",titel:"Aften"},
{code:"D83.03",titel:"Perleche/cheilitis angularis"},
{code:"D84.00",titel:"Ziekte oesofagus"},
{code:"D84.01",titel:"Divertikel oesofagus"},
{code:"D84.02",titel:"Oesofagale reflux zonder oesofagitis"},
{code:"D84.03",titel:"Oesofagale reflux met oesofagitis"},
{code:"D84.05",titel:"Oesofagusstenose"},
{code:"D84.06",titel:"Barrett oesofagus"},
{code:"D85.00",titel:"Ulcus duodeni"},
{code:"D86.00",titel:"Ander ulcus pepticum"},
{code:"D86.01",titel:"Ulcus ventriculi"},
{code:"D87.00",titel:"Stoornis maagfunctie"},
{code:"D87.01",titel:"Gastritis/duodenitis"},
{code:"D87.02",titel:"Dyspepsie/indigestie",syn:["maagklachten", "dyspepsie"]},
{code:"D88.00",titel:"Appendicitis"},
{code:"D89.00",titel:"Hernia inguinalis"},
{code:"D90.00",titel:"Hernia diafragmatica/hiatus"},
{code:"D91.00",titel:"Andere hernia abdominalis"},
{code:"D91.01",titel:"Hernia femoralis"},
{code:"D91.02",titel:"Hernia umbilicalis"},
{code:"D91.03",titel:"Hernia cicatricalis"},
{code:"D92.00",titel:"Diverticulose/diverticulitis"},
{code:"D93.00",titel:"Prikkelbare darm syndroom"},
{code:"D94.00",titel:"Colitis ulcerosa/chronische enteritis (regionalis)"},
{code:"D94.01",titel:"Colitis ulcerosa"},
{code:"D94.02",titel:"Ziekte van Crohn"},
{code:"D95.00",titel:"Fissura ani/perianaal abces"},
{code:"D95.01",titel:"Fissura ani"},
{code:"D95.02",titel:"Fistula ani"},
{code:"D95.03",titel:"Perianaal abces"},
{code:"D96.00",titel:"Hepatomegalie"},
{code:"D97.00",titel:"Cirrose/andere leverziekte"},
{code:"D97.04",titel:"Cirrose"},
{code:"D97.05",titel:"Leversteatose"},
{code:"D98.00",titel:"Cholecystitis/cholelithiasis"},
{code:"D98.01",titel:"Cholecystitis"},
{code:"D98.02",titel:"Cholangitis"},
{code:"D98.03",titel:"Cholelithiasis zonder -itis"},
{code:"D99.00",titel:"Andere ziekte(n) spijsverteringsorganen"},
{code:"D99.01",titel:"Niet-gespecificeerde ileus"},
{code:"D99.02",titel:"Invaginatie"},
{code:"D99.03",titel:"Peritonitis"},
{code:"D99.04",titel:"Pancreatitis"},
{code:"D99.05",titel:"Darmadhesies"},
{code:"D99.06",titel:"Coeliakie"},
{code:"D99.07",titel:"Koemelkallergie"},
{code:"F01.00",titel:"Pijn oog"},
{code:"F02.00",titel:"Rood oog"},
{code:"F03.00",titel:"Afscheiding uit oog"},
{code:"F03.01",titel:"Tranende ogen"},
{code:"F04.00",titel:"Mouches volantes/flitsen/flikkeringen"},
{code:"F05.00",titel:"Andere visussymptomen/-klachten [ex. F94]"},
{code:"F13.00",titel:"Afwijkend gevoel aan oog"},
{code:"F14.00",titel:"Afwijkende oogbewegingen"},
{code:"F15.00",titel:"Afwijkend aspect oog"},
{code:"F16.00",titel:"Symptomen/klachten oogleden"},
{code:"F17.00",titel:"Symptomen/klachten van bril"},
{code:"F18.00",titel:"Symptomen/klachten van contactlens"},
{code:"F27.00",titel:"Angst voor ziekte oog"},
{code:"F28.00",titel:"Functiebeperking/handicap oog/adnexen"},
{code:"F29.00",titel:"Andere symptomen/klachten oog/adnexen"},
{code:"F70.00",titel:"Infectieuze conjunctivitis"},
{code:"F70.01",titel:"Bacteriële conjunctivitis"},
{code:"F70.02",titel:"Virale conjunctivitis"},
{code:"F71.00",titel:"Allergische/niet-gespecificeerde conjunctivitis"},
{code:"F71.01",titel:"Allergische conjunctivitis"},
{code:"F72.00",titel:"Blepharitis/hordeolum/chalazion"},
{code:"F72.01",titel:"Blepharitis"},
{code:"F72.02",titel:"Hordeolum"},
{code:"F72.03",titel:"Chalazion"},
{code:"F73.00",titel:"Andere infectie/ontsteking oog/adnexen [ex. F85,F86]"},
{code:"F73.01",titel:"Dacryocystitis"},
{code:"F73.02",titel:"Keratitis (incl herpes zonder ulcus)"},
{code:"F73.03",titel:"Iridocyclitis"},
{code:"F74.00",titel:"Neoplasma oog/adnexen"},
{code:"F74.01",titel:"Maligniteit oog/adnexen"},
{code:"F74.02",titel:"Benigne neoplasma oog/adnexen"},
{code:"F75.00",titel:"Kneuzing/bloeding oog/adnexen"},
{code:"F75.01",titel:"Subconjunctivale bloeding"},
{code:"F75.02",titel:"Blauw oog"},
{code:"F76.00",titel:"Corpus alienum oog"},
{code:"F79.00",titel:"Ander letsel oog/adnexen"},
{code:"F79.01",titel:"Lasogen/sneeuwblindheid"},
{code:"F79.02",titel:"Cornea-erosie"},
{code:"F80.00",titel:"Stenose traankanaal zuigeling"},
{code:"F81.00",titel:"Andere aangeboren afwijking(en) oog/adnexen"},
{code:"F82.00",titel:"Netvliesloslating"},
{code:"F83.00",titel:"Retinopathie"},
{code:"F83.01",titel:"Diabetische retinopathie"},
{code:"F83.02",titel:"Hypertensieve retinopathie"},
{code:"F84.00",titel:"Maculadegeneratie"},
{code:"F85.00",titel:"Ulcus corneae"},
{code:"F85.01",titel:"Keratitis dendritica"},
{code:"F86.00",titel:"Trachoom"},
{code:"F91.00",titel:"Refractie afwijking(en)"},
{code:"F91.01",titel:"Presbyopie"},
{code:"F91.02",titel:"Hypermetropie"},
{code:"F91.03",titel:"Myopie"},
{code:"F91.04",titel:"Astigmatisme"},
{code:"F92.00",titel:"Cataract/staar"},
{code:"F92.01",titel:"Seniel cataract"},
{code:"F93.00",titel:"Glaucoom/verhoogde oogdruk"},
{code:"F93.01",titel:"Verhoogde oogdruk zonder (bekend) glaucoom"},
{code:"F93.02",titel:"Primair gesloten kamerhoek glaucoom/acuut glaucoom"},
{code:"F93.03",titel:"Primair open kamerhoek glaucoom/glaucoma simplex"},
{code:"F93.04",titel:"Secundair glaucoom"},
{code:"F94.00",titel:"Blindheid (elke graad/vorm)"},
{code:"F95.00",titel:"Strabismus/scheelzien"},
{code:"F99.00",titel:"Andere ziekte(n) oog/adnexen"},
{code:"F99.01",titel:"Xanthelasma(ta) palpebrae"},
{code:"F99.02",titel:"Blepharochalasis"},
{code:"F99.03",titel:"Entropion/ectropion"},
{code:"F99.04",titel:"Pterygium"},
{code:"F99.05",titel:"Scleritis/episcleritis"},
{code:"F99.06",titel:"Insufficiënte traanfilm"},
{code:"F99.07",titel:"Achtersteglasvochtmembraanloslating"},
{code:"H01.00",titel:"Oorpijn"},
{code:"H02.00",titel:"Gehoorklachten [ex. H84,H85,H86]"},
{code:"H03.00",titel:"Oorsuizen/tinnitus"},
{code:"H04.00",titel:"Afscheiding uit oor"},
{code:"H05.00",titel:"Bloed in/uit oor"},
{code:"H13.00",titel:"Verstopt gevoel oor"},
{code:"H15.00",titel:"Ontevreden/bezorgd over aspect oor"},
{code:"H15.01",titel:"Flapoor/afstaand oor"},
{code:"H27.00",titel:"Angst voor ziekte oor"},
{code:"H28.00",titel:"Functiebeperking/handicap oor"},
{code:"H29.00",titel:"Andere symptomen/klachten oor"},
{code:"H70.00",titel:"Otitis externa"},
{code:"H71.00",titel:"Otitis media acuta/myringitis"},
{code:"H72.00",titel:"Otitis media met effusie"},
{code:"H73.00",titel:"Tubair catarre/tubastenose"},
{code:"H74.00",titel:"Chronische otitis media/andere infectie oor"},
{code:"H74.01",titel:"Chronische otitis media"},
{code:"H74.02",titel:"Mastoïditis"},
{code:"H74.03",titel:"Cholesteatoom"},
{code:"H75.00",titel:"Neoplasma oor"},
{code:"H75.01",titel:"Maligniteit oor"},
{code:"H75.02",titel:"Benigne neoplasma oor"},
{code:"H76.00",titel:"Corpus alienum in oor"},
{code:"H77.00",titel:"Perforatie trommelvlies [ex. H71]"},
{code:"H78.00",titel:"Oppervlakkig letsel oor"},
{code:"H79.00",titel:"Ander letsel oor"},
{code:"H80.00",titel:"Aangeboren afwijking(en) oor"},
{code:"H81.00",titel:"Overmatig cerumen"},
{code:"H82.00",titel:"Vertigosyndroom/labyrinthitis [ex. N17]"},
{code:"H82.01",titel:"Ziekte/syndroom van Menière"},
{code:"H82.02",titel:"Labyrinthitis/vestibulitis"},
{code:"H82.03",titel:"Benigne paroxysmale positie duizeligheid"},
{code:"H83.00",titel:"Otosclerose"},
{code:"H84.00",titel:"Presbyacusis"},
{code:"H85.00",titel:"Akoestisch letsel/lawaaidoofheid"},
{code:"H86.00",titel:"Doofheid/slechthorendheid"},
{code:"H99.00",titel:"Andere ziekte(n) oor"},
{code:"K01.00",titel:"Pijn toegeschreven aan hart"},
{code:"K02.00",titel:"Druk/beklemming toegeschreven aan hart [ex. R02]"},
{code:"K03.00",titel:"Andere pijn toegeschreven aan hartvaatstelsel"},
{code:"K04.00",titel:"Hartkloppingen/bewust van hartslag"},
{code:"K05.00",titel:"Andere afwijkende/onregelmatige hartslag"},
{code:"K06.00",titel:"Opgezette aderen"},
{code:"K07.00",titel:"Gezwollen enkels/enkeloedeem"},
{code:"K24.00",titel:"Angst voor hartaanval"},
{code:"K25.00",titel:"Angst voor hoge bloeddruk"},
{code:"K27.00",titel:"Angst voor andere ziekte hartvaatstelsel"},
{code:"K28.00",titel:"Functiebeperking/handicap hartvaatstelsel"},
{code:"K29.00",titel:"Andere symptomen/klachten hartvaatstelsel"},
{code:"K29.01",titel:"Cyanose"},
{code:"K29.02",titel:"Koude extremiteiten/acra"},
{code:"K49.00",titel:"Andere preventieve verrichting"},
{code:"K49.01",titel:"CVRM"},
{code:"K70.00",titel:"Infectieziekte hartvaatstelsel"},
{code:"K71.00",titel:"Acuut reuma/reumatische hartziekte"},
{code:"K71.01",titel:"Acuut reuma zonder hartziekte"},
{code:"K71.02",titel:"Acuut reuma met hartziekte"},
{code:"K72.00",titel:"Neoplasma hartvaatstelsel"},
{code:"K72.01",titel:"Maligniteit hartvaatstelsel"},
{code:"K72.02",titel:"Benigne neoplasma hartvaatstelsel"},
{code:"K73.00",titel:"Aangeboren afwijking(en) hartvaatstelsel"},
{code:"K73.01",titel:"Atriumseptumdefect (ASD)"},
{code:"K73.02",titel:"Ventrikelseptumdefect (VSD)"},
{code:"K74.00",titel:"Angina pectoris"},
{code:"K74.01",titel:"Instabiele angina pectoris"},
{code:"K74.02",titel:"Stabiele angina pectoris"},
{code:"K75.00",titel:"Acuut myocardinfarct"},
{code:"K76.00",titel:"Andere/chronische ischemische hartziekte"},
{code:"K76.01",titel:"Coronairsclerose"},
{code:"K76.02",titel:"Vroeger myocardinfarct (> 4 wkn geleden)"},
{code:"K77.00",titel:"Decompensatio cordis"},
{code:"K77.01",titel:"Acute decompensatio cordis/astma cardiale"},
{code:"K77.03",titel:"Hartfalen met behouden linkerventrikelejectiefractie"},
{code:"K77.04",titel:"Hartfalen met matige of verminderde linkerventrikelejectiefractie"},
{code:"K78.00",titel:"Boezemfibrilleren/-fladderen",syn:["boezemfibrilleren", "atriumfibrilleren"]},
{code:"K79.00",titel:"Paroxysmale tachycardie"},
{code:"K79.01",titel:"Supraventriculaire tachycardie"},
{code:"K79.02",titel:"Ventriculaire tachycardie"},
{code:"K80.00",titel:"Ectopische slagen/extrasystolen"},
{code:"K80.01",titel:"Supraventriculaire extrasystolen"},
{code:"K80.02",titel:"Ventriculaire extrasystolen"},
{code:"K80.03",titel:"Sick sinus syndroom"},
{code:"K81.00",titel:"Hartgeruis"},
{code:"K82.00",titel:"Cor pulmonale"},
{code:"K83.00",titel:"Niet-reumatische klepaandoening"},
{code:"K83.01",titel:"Aortastenose"},
{code:"K83.02",titel:"Mitralisinsufficiëntie"},
{code:"K84.00",titel:"Andere hartziekte(n)"},
{code:"K84.01",titel:"WPW-syndroom"},
{code:"K84.02",titel:"Atrioventriculair blok"},
{code:"K84.03",titel:"Cardiomyopathie"},
{code:"K84.07",titel:"Lang QT interval syndroom (LQTS)"},
{code:"K85.00",titel:"Verhoogde bloeddruk [ex. K86,K87]"},
{code:"K86.00",titel:"Essentiële hypertensie zonder orgaanbeschadiging",syn:["hoge bloeddruk", "hypertensie", "bloeddruk"]},
{code:"K87.00",titel:"Hypertensie met orgaanbeschadiging/secundaire hypertensie"},
{code:"K88.00",titel:"Orthostatische hypotensie"},
{code:"K89.00",titel:"Passagère cerebrale ischemie/TIA"},
{code:"K90.00",titel:"Cerebrovasculair accident (CVA)"},
{code:"K90.01",titel:"Subarachnoïdale bloeding"},
{code:"K90.02",titel:"Intracerebrale bloeding"},
{code:"K90.03",titel:"Cerebraal infarct"},
{code:"K91.00",titel:"Atherosclerose [ex. K76,K90]"},
{code:"K92.00",titel:"Andere ziekte(n) perifere arteriën"},
{code:"K92.01",titel:"Claudicatio intermittens"},
{code:"K92.02",titel:"Syndroom van Raynaud"},
{code:"K92.03",titel:"Ziekte van Buerger"},
{code:"K93.00",titel:"Longembolie/longinfarct"},
{code:"K94.00",titel:"Thrombophlebitis/flebotrombose"},
{code:"K94.01",titel:"Diepe veneuze trombose benen"},
{code:"K94.02",titel:"Oppervlakkige thrombophlebitis"},
{code:"K95.00",titel:"Varices benen [ex. S97]"},
{code:"K96.00",titel:"Hemorroïden"},
{code:"K99.00",titel:"Andere ziekte(n) hartvaatstelsel"},
{code:"K99.01",titel:"Aneurysma aorta"},
{code:"K99.02",titel:"Slokdarmvarices"},
{code:"K99.03",titel:"Varicocele"},
{code:"K99.04",titel:"Chronisch veneuze insufficiëntie"},
{code:"K99.05",titel:"Arteriitis temporalis met/zonder polymyalgia rheumatica"},
{code:"K99.06",titel:"Perifere diabetische angiopathie"},
{code:"L01.00",titel:"Nek symptomen/klachten [ex. N01]"},
{code:"L02.00",titel:"Rug symptomen/klachten"},
{code:"L03.00",titel:"Lage-rugpijn zonder uitstraling [ex. L86]"},
{code:"L04.00",titel:"Borstkas symptomen/klachten"},
{code:"L05.00",titel:"Flank symptomen/klachten"},
{code:"L06.00",titel:"Oksel symptomen/klachten"},
{code:"L07.00",titel:"Kaak(gewricht) symptomen/klachten"},
{code:"L08.00",titel:"Schouder symptomen/klachten"},
{code:"L09.00",titel:"Arm symptomen/klachten"},
{code:"L10.00",titel:"Elleboog symptomen/klachten"},
{code:"L11.00",titel:"Pols symptomen/klachten"},
{code:"L12.00",titel:"Hand/vinger symptomen/klachten"},
{code:"L13.00",titel:"Heup symptomen/klachten"},
{code:"L14.00",titel:"Been/dijbeen symptomen/klachten"},
{code:"L15.00",titel:"Knie symptomen/klachten"},
{code:"L16.00",titel:"Enkel symptomen/klachten"},
{code:"L17.00",titel:"Voet/teen symptomen/klachten"},
{code:"L17.01",titel:"Metatarsalgie"},
{code:"L18.00",titel:"Spierpijn"},
{code:"L18.01",titel:"Fibromyalgie"},
{code:"L19.00",titel:"Symptomen meerdere/niet-gespecificeerde spieren"},
{code:"L20.00",titel:"Symptomen meerdere/niet-gespecificeerde gewrichten"},
{code:"L26.00",titel:"Angst voor kanker bewegingsapparaat"},
{code:"L27.00",titel:"Angst voor andere ziekte bewegingsapparaat"},
{code:"L28.00",titel:"Functiebeperking/handicap bewegingsapparaat"},
{code:"L29.00",titel:"Andere/meerdere symptomen/klachten bewegingsapparaat"},
{code:"L49.00",titel:"Andere preventieve verrichting"},
{code:"L49.01",titel:"Fractuurpreventie"},
{code:"L70.00",titel:"Infectieziekte bewegingsapparaat"},
{code:"L70.01",titel:"Osteomyelitis"},
{code:"L70.02",titel:"Septische arthritis"},
{code:"L71.00",titel:"Neoplasma bewegingsapparaat"},
{code:"L71.01",titel:"Maligniteit bewegingsapparaat"},
{code:"L71.02",titel:"Benigne neoplasma bewegingsapparaat"},
{code:"L72.00",titel:"Fractuur radius/ulna"},
{code:"L73.00",titel:"Fractuur tibia/fibula"},
{code:"L74.00",titel:"Fractuur hand/voet"},
{code:"L74.01",titel:"Fractuur ossa phalanges hand"},
{code:"L74.02",titel:"Fractuur ossa phalanges voet"},
{code:"L75.00",titel:"Fractuur femur"},
{code:"L75.01",titel:"Fractuur collum femoris"},
{code:"L76.00",titel:"Andere fractuur"},
{code:"L76.01",titel:"Fractuur schedel"},
{code:"L76.02",titel:"Fractuur neus"},
{code:"L76.03",titel:"Fractuur clavicula"},
{code:"L76.04",titel:"Fractuur humerus"},
{code:"L76.05",titel:"Fractuur rib"},
{code:"L76.06",titel:"Fractuur wervelkolom"},
{code:"L76.07",titel:"Fractuur bekken"},
{code:"L76.08",titel:"Fractuur patella"},
{code:"L77.00",titel:"Verstuiking/distorsie enkel"},
{code:"L78.00",titel:"Verstuiking/distorsie knie"},
{code:"L79.00",titel:"Andere verstuiking/distorsie"},
{code:"L79.01",titel:"Whiplashtrauma cervicale wervelkolom"},
{code:"L80.00",titel:"Luxatie/subluxatie"},
{code:"L80.01",titel:"(Sub)luxatie schouder"},
{code:"L80.02",titel:"(Sub)luxatie kaakgewricht"},
{code:"L80.03",titel:"(Sub)luxatie vinger"},
{code:"L80.04",titel:"(Sub)luxatie acromio-claviculair gewricht"},
{code:"L80.05",titel:"(Sub)luxatie radiuskop/zondagsarmpje"},
{code:"L81.00",titel:"Ander letsel bewegingsapparaat"},
{code:"L81.01",titel:"Coup de fouet/zweepslag"},
{code:"L81.02",titel:"Ribcontusie"},
{code:"L82.00",titel:"Aangeboren afwijking(en) bewegingsapparaat"},
{code:"L82.01",titel:"Aangeboren heupluxatie/heupdysplasie"},
{code:"L82.02",titel:"Spina bifida occulta"},
{code:"L82.03",titel:"Halsrib"},
{code:"L82.04",titel:"Klompvoet"},
{code:"L83.00",titel:"Syndroom cervicale wervelkolom"},
{code:"L83.01",titel:"Hernia cervicalis"},
{code:"L84.00",titel:"Artrose/spondylose wervelkolom"},
{code:"L84.01",titel:"Artrose/spondylose"},
{code:"L84.02",titel:"Spondylolyse/-listhesis"},
{code:"L85.00",titel:"Verworven afwijking(en) wervelkolom"},
{code:"L85.01",titel:"Scoliose"},
{code:"L86.00",titel:"Lage-rugpijn met uitstraling"},
{code:"L86.01",titel:"HNP (thoracaal/lumbaal)"},
{code:"L87.00",titel:"Ganglion gewricht/pees"},
{code:"L88.00",titel:"Reumatoïde artritis/verwante aandoening(en)"},
{code:"L88.01",titel:"Reumatoïde artritis"},
{code:"L88.02",titel:"Morbus Bechterew (spondylitis ankylopoetica)"},
{code:"L89.00",titel:"Coxartrose",syn:["artrose heup"]},
{code:"L90.00",titel:"Gonartrose",syn:["artrose knie"]},
{code:"L91.00",titel:"Andere artrose/verwante aandoening(en)"},
{code:"L92.00",titel:"Schoudersyndroom/PHS"},
{code:"L93.00",titel:"Epicondylitis lateralis"},
{code:"L94.00",titel:"Osgood-Schlatter/andere osteochondropathie"},
{code:"L94.01",titel:"Osteochondritis dissecans"},
{code:"L94.02",titel:"Ziekte van Osgood-Schlatter"},
{code:"L94.03",titel:"Epifysiolyse femurkop"},
{code:"L94.04",titel:"Ziekte van Legg-Calvé-Perthes"},
{code:"L95.00",titel:"Osteoporose"},
{code:"L95.01",titel:"Osteopenie"},
{code:"L95.02",titel:"Osteoporose"},
{code:"L96.00",titel:"Acuut letsel meniscus/kniebanden"},
{code:"L96.01",titel:"Meniscusscheur (lat./med.)"},
{code:"L96.02",titel:"Letsel lig. cruciata (anterior/posterior)"},
{code:"L96.03",titel:"Letsel collaterale kniebanden"},
{code:"L96.04",titel:"Gecombineerd letsel menisci/lig.cruciata/collaterale/kapsel"},
{code:"L97.00",titel:"Chronisch inwendig trauma knie"},
{code:"L97.01",titel:"Oud meniscusletsel"},
{code:"L97.02",titel:"Niet-traumatische meniscusafwijking"},
{code:"L97.03",titel:"Instabiele knie"},
{code:"L97.04",titel:"Corpus liberum knie"},
{code:"L98.00",titel:"Verworven afwijking(en) extremiteiten"},
{code:"L98.01",titel:"Mallet-vinger"},
{code:"L98.02",titel:"Pes planus"},
{code:"L98.03",titel:"Hallux valgus"},
{code:"L98.04",titel:"Hamerteen"},
{code:"L98.05",titel:"Beenlengteverschil"},
{code:"L99.00",titel:"Andere ziekte(n) bewegingsapparaat"},
{code:"L99.01",titel:"Bursitis [ex. L92]"},
{code:"L99.02",titel:"Tendovaginitis/tendinitis"},
{code:"L99.03",titel:"Contractuur van Dupuytren"},
{code:"L99.04",titel:"Trigger finger"},
{code:"L99.05",titel:"Epicondylitis medialis"},
{code:"L99.06",titel:"Syndroom van Tietze"},
{code:"L99.07",titel:"Retropatellaire chondropathie /patellofemoraal syndroom"},
{code:"L99.08",titel:"Hielspoor/fasciitis plantaris"},
{code:"L99.09",titel:"Hyperlaxiteit"},
{code:"L99.10",titel:"Corpus liberum gewricht [ex. L97]"},
{code:"L99.11",titel:"Pseudartrose"},
{code:"L99.12",titel:"Polymyalgia reumatica"},
{code:"L99.13",titel:"Artritis psoriatica"},
{code:"N01.00",titel:"Hoofdpijn [ex. N02,N89,R09]"},
{code:"N01.01",titel:"Geneesmiddel geïnduceerde hoofdpijn"},
{code:"N02.00",titel:"Spanningshoofdpijn"},
{code:"N03.00",titel:"Aangezichtspijn"},
{code:"N04.00",titel:"Restless legs"},
{code:"N05.00",titel:"Tintelen vingers/voeten/tenen"},
{code:"N06.00",titel:"Andere sensibiliteitsstoornis/onwillekeurige bewegingen"},
{code:"N06.01",titel:"Onwillekeurige bewegingen"},
{code:"N07.00",titel:"Convulsies/stuipen (inclusief koorts-)"},
{code:"N07.01",titel:"Koortsstuipen"},
{code:"N16.00",titel:"Andere afwijking(en) reuk/smaak"},
{code:"N17.00",titel:"Vertigo/duizeligheid [ex. H82]"},
{code:"N17.01",titel:"Draaiduizeligheid"},
{code:"N17.02",titel:"Licht in het hoofd"},
{code:"N18.00",titel:"Verlamming/krachtverlies [ex. A04]"},
{code:"N19.00",titel:"Spraak-/fonatiestoornis"},
{code:"N26.00",titel:"Angst voor kanker zenuwstelsel"},
{code:"N27.00",titel:"Angst voor andere ziekte zenuwstelsel"},
{code:"N28.00",titel:"Functiebeperking/handicap zenuwstelsel"},
{code:"N29.00",titel:"Andere symptomen/klachten zenuwstelsel"},
{code:"N70.00",titel:"Poliomyelitis/andere enterovirus infectie"},
{code:"N70.01",titel:"Poliomyelitis acuta"},
{code:"N70.02",titel:"Slow-virus infectie zenuwstelsel"},
{code:"N71.00",titel:"Meningitis/encephalitis"},
{code:"N71.01",titel:"Bacteriële meningitis"},
{code:"N71.02",titel:"Virale meningitis"},
{code:"N71.03",titel:"Encephalitis"},
{code:"N71.04",titel:"Myelitis"},
{code:"N72.00",titel:"Tetanus"},
{code:"N73.00",titel:"Andere infectieziekte(n) zenuwstelsel"},
{code:"N74.00",titel:"Maligniteit zenuwstelsel"},
{code:"N75.00",titel:"Benigne neoplasma zenuwstelsel"},
{code:"N76.00",titel:"Niet-gespecificeerd neoplasma zenuwstelsel"},
{code:"N79.00",titel:"Hersenschudding/hoofdtrauma"},
{code:"N80.00",titel:"Ander letsel hoofd [ex. L76]"},
{code:"N80.01",titel:"Posttraumatisch epiduraal hematoom"},
{code:"N80.02",titel:"Posttraumatisch subduraal hematoom"},
{code:"N80.03",titel:"Posttraumatisch intracerebraal hematoom"},
{code:"N80.04",titel:"Contusio cerebri"},
{code:"N81.00",titel:"Ander letsel zenuwstelsel"},
{code:"N85.00",titel:"Aangeboren afwijking(en) zenuwstelsel"},
{code:"N85.01",titel:"Spina bifida"},
{code:"N85.02",titel:"Hydrocephalus"},
{code:"N86.00",titel:"Multiple sclerose"},
{code:"N87.00",titel:"Parkinsonisme, ziekte van Parkinson"},
{code:"N87.01",titel:"Ziekte van Parkinson"},
{code:"N88.00",titel:"Epilepsie (alle vormen)"},
{code:"N89.00",titel:"Migraine",syn:["migraine"]},
{code:"N90.00",titel:"Cluster headache"},
{code:"N91.00",titel:"Facialis parese/Bell's palsy"},
{code:"N92.00",titel:"Trigeminus neuralgie"},
{code:"N93.00",titel:"Carpale tunnelsyndroom"},
{code:"N94.00",titel:"Andere perifere neuritis/neuropathie"},
{code:"N94.01",titel:"Syndroom van Guillain-Barré"},
{code:"N94.02",titel:"Diabetische neuropathie"},
{code:"N94.03",titel:"Thoracic outlet syndroom"},
{code:"N94.04",titel:"Meralgia paresthetica"},
{code:"N94.05",titel:"Peroneusparalyse"},
{code:"N94.06",titel:"Metatarsalgie van Morton"},
{code:"N94.07",titel:"Fantoompijn"},
{code:"N99.00",titel:"Andere ziekte(n) zenuwstelsel"},
{code:"N99.01",titel:"ALS"},
{code:"N99.02",titel:"Myasthenia gravis"},
{code:"N99.03",titel:"Spierziekte"},
{code:"N99.04",titel:"Cerebrale parese"},
{code:"P01.00",titel:"Angstig/nerveus/gespannen gevoel"},
{code:"P02.00",titel:"Crisis/voorbijgaande stressreactie"},
{code:"P02.01",titel:"Post-traumatische stressstoornis"},
{code:"P03.00",titel:"Down/depressief gevoel"},
{code:"P04.00",titel:"Prikkelbaar/boos gevoel/gedrag"},
{code:"P05.00",titel:"Zich oud voelen/gedragen"},
{code:"P06.00",titel:"Slapeloosheid/andere slaapstoornis"},
{code:"P06.01",titel:"Slaapapnoesyndroom"},
{code:"P07.00",titel:"Libido verlies/vermindering"},
{code:"P08.00",titel:"Seksuele bevrediging verlies/vermindering"},
{code:"P08.01",titel:"Erectiele disfunctie"},
{code:"P08.02",titel:"Vaginisme"},
{code:"P08.03",titel:"Ejaculatio praecox"},
{code:"P09.00",titel:"Bezorgdheid over seksuele voorkeur"},
{code:"P09.01",titel:"Genderincongruentie"},
{code:"P10.00",titel:"Stamelen/stotteren/tics"},
{code:"P10.01",titel:"Stamelen/stotteren"},
{code:"P10.02",titel:"Tics/stereotypie"},
{code:"P11.00",titel:"Eetprobleem(en) bij kind"},
{code:"P12.00",titel:"Enuresis [ex. U04]"},
{code:"P13.00",titel:"Encopresis"},
{code:"P15.00",titel:"Chronisch alcoholmisbruik"},
{code:"P15.01",titel:"Alcoholisme"},
{code:"P15.02",titel:"Delirium tremens"},
{code:"P15.03",titel:"Syndroom van Wernicke-Korsakoff"},
{code:"P15.05",titel:"Problematisch alcoholgebruik"},
{code:"P15.06",titel:"Binge drinken"},
{code:"P16.00",titel:"Acuut alcohol misbruik/intoxicatie"},
{code:"P17.00",titel:"Tabaksmisbruik"},
{code:"P18.00",titel:"Geneesmiddelmisbruik"},
{code:"P19.00",titel:"Drugsmisbruik"},
{code:"P19.01",titel:"Misbruik/verslaving soft drugs"},
{code:"P19.02",titel:"Misbruik/verslaving hard drugs"},
{code:"P20.00",titel:"Geheugen-/concentratie-/oriëntatiestoornissen"},
{code:"P21.00",titel:"Aandachtsdeficiëntie-/hyperactiviteitsstoornis"},
{code:"P22.00",titel:"Andere zorgen gedrag kind"},
{code:"P23.00",titel:"Andere zorgen gedrag adolescent"},
{code:"P24.00",titel:"Specifiek leerprobleem"},
{code:"P24.01",titel:"Dyslexie"},
{code:"P24.02",titel:"Specifieke taal-/spraakontwikkelingsstoornis"},
{code:"P24.03",titel:"Motorische ontwikkelingsstoornis"},
{code:"P25.00",titel:"Levensfaseprobleem volwassene"},
{code:"P27.00",titel:"Angst voor psychische ziekte"},
{code:"P28.00",titel:"Functiebeperking/handicap psychische ziekte"},
{code:"P29.00",titel:"Andere psychische symptomen/klachten"},
{code:"P70.00",titel:"Dementie"},
{code:"P70.01",titel:"Ziekte van Alzheimer"},
{code:"P70.02",titel:"Vasculaire dementie"},
{code:"P71.00",titel:"Andere organische psychose(n)"},
{code:"P71.04",titel:"Delier [ex.P15.02]"},
{code:"P72.00",titel:"Schizofrenie"},
{code:"P73.00",titel:"Affectieve psychose"},
{code:"P73.02",titel:"Bipolaire stoornis"},
{code:"P74.00",titel:"Angststoornis/angsttoestand"},
{code:"P74.01",titel:"Paniekaanvallen/stoornis"},
{code:"P74.02",titel:"Gegeneraliseerde angststoornis"},
{code:"P75.00",titel:"Somatisatiestoornis"},
{code:"P76.00",titel:"Depressie"},
{code:"P76.01",titel:"Post-partum depressie"},
{code:"P76.02",titel:"Dysthymie"},
{code:"P77.00",titel:"Suïcidepoging"},
{code:"P77.01",titel:"Suïcidepoging"},
{code:"P77.02",titel:"Suïcide"},
{code:"P78.00",titel:"Overspanning"},
{code:"P79.00",titel:"Andere neurose"},
{code:"P79.01",titel:"Fobie"},
{code:"P79.02",titel:"Dwangneurose"},
{code:"P80.00",titel:"Persoonlijkheids-/karakterstoornis"},
{code:"P80.01",titel:"Borderline persoonlijkheidsstoornis"},
{code:"P80.02",titel:"Gokverslaving"},
{code:"P85.00",titel:"Mentale retardatie/intellectuele achterstand"},
{code:"P98.00",titel:"Andere/niet gespecificeerde psychose(n)"},
{code:"P99.00",titel:"Andere psychische stoornissen"},
{code:"P99.01",titel:"Autisme/autisme spectrum"},
{code:"P99.02",titel:"Aanpassingsstoornis"},
{code:"R01.00",titel:"Pijn toegeschreven aan luchtwegen [ex. R09]"},
{code:"R02.00",titel:"Dyspnoe/benauwdheid toegeschreven aan luchtwegen [ex. K02]"},
{code:"R03.00",titel:"Piepende ademhaling"},
{code:"R04.00",titel:"Andere problemen ademhaling"},
{code:"R04.01",titel:"Snurken"},
{code:"R05.00",titel:"Hoesten"},
{code:"R06.00",titel:"Epistaxis/neusbloeding"},
{code:"R07.00",titel:"Niezen/neusverstopping/loopneus"},
{code:"R08.00",titel:"Andere symptomen/klachten neus"},
{code:"R09.00",titel:"Symptomen/klachten sinussen (inclusief pijn)"},
{code:"R21.00",titel:"Symptomen/klachten keel"},
{code:"R21.01",titel:"Keelpijn"},
{code:"R22.00",titel:"Symptomen/klachten tonsillen"},
{code:"R23.00",titel:"Symptomen/klachten stem"},
{code:"R24.00",titel:"Haemoptoë"},
{code:"R25.00",titel:"Abnormaal sputum/slijm"},
{code:"R26.00",titel:"Angst voor kanker luchtwegen"},
{code:"R27.00",titel:"Angst voor andere ziekte luchtwegen"},
{code:"R28.00",titel:"Functiebeperking/handicap luchtwegen"},
{code:"R29.00",titel:"Andere symptomen/klachten luchtwegen"},
{code:"R29.01",titel:"Hikken"},
{code:"R29.02",titel:"Prikkelbare luchtwegen"},
{code:"R44.00",titel:"Immunisatie/preventieve medicatie ademhalingswegen"},
{code:"R70.00",titel:"Tuberculose luchtwegen [ex. A70]"},
{code:"R71.00",titel:"Kinkhoest"},
{code:"R72.00",titel:"Streptokokken-angina/roodvonk"},
{code:"R72.01",titel:"Streptokokken-angina"},
{code:"R72.02",titel:"Roodvonk"},
{code:"R73.00",titel:"Furunkel/abces neus"},
{code:"R74.00",titel:"Acute infectie bovenste luchtwegen"},
{code:"R74.01",titel:"Gewone verkoudheid"},
{code:"R74.02",titel:"Acute pharyngitis"},
{code:"R75.00",titel:"Acute/chronische rinosinusitis"},
{code:"R75.01",titel:"Acute rinosinusitis"},
{code:"R75.02",titel:"Chronische rinosinusitis"},
{code:"R76.00",titel:"Acute tonsillitis/peritonsillair abces"},
{code:"R76.01",titel:"Acute tonsillitis"},
{code:"R76.02",titel:"Peritonsillair abces"},
{code:"R77.00",titel:"Acute laryngitis/tracheïtis"},
{code:"R77.01",titel:"Laryngitis subglottica/pseudocroup"},
{code:"R77.02",titel:"Acute epiglottitis"},
{code:"R78.00",titel:"Acute bronchitis/bronchiolitis",syn:["bronchitis"]},
{code:"R80.00",titel:"Influenza [ex. R81]",syn:["griep", "influenza"]},
{code:"R81.00",titel:"Pneumonie"},
{code:"R81.01",titel:"Legionella pneumonie"},
{code:"R82.00",titel:"Pleuritis alle vormen [ex. R70]"},
{code:"R83.00",titel:"Andere infectie(s) luchtwegen"},
{code:"R83.01",titel:"Difterie"},
{code:"R83.03",titel:"Sars-CoV-2 (COVID-19)"},
{code:"R83.04",titel:"Langdurige COVID-19"},
{code:"R84.00",titel:"Maligniteit bronchus/long"},
{code:"R85.00",titel:"Andere maligniteit luchtwegen"},
{code:"R86.00",titel:"Benigne neoplasma luchtwegen"},
{code:"R87.00",titel:"Corpus alienum neus/larynx/bronchiën"},
{code:"R88.00",titel:"Ander letsel luchtwegen"},
{code:"R89.00",titel:"Aangeboren afwijking(en) luchtwegen"},
{code:"R90.00",titel:"Hypertrofie/chronische infectie tonsillen/adenoïd"},
{code:"R91.00",titel:"Chronische bronchitis/bronchiëctasieën"},
{code:"R91.01",titel:"Chronische bronchitis"},
{code:"R91.02",titel:"Bronchiëctasieën"},
{code:"R93.00",titel:"Pleuravocht"},
{code:"R95.00",titel:"Emfyseem/COPD",syn:["copd"]},
{code:"R96.00",titel:"Astma"},
{code:"R96.02",titel:"Allergisch astma"},
{code:"R97.00",titel:"Hooikoorts/allergische rinitis",syn:["hooikoorts"]},
{code:"R98.00",titel:"Hyperventilatie"},
{code:"R99.00",titel:"Andere ziekte(n) luchtwegen"},
{code:"R99.01",titel:"Neusseptumdeviatie"},
{code:"R99.02",titel:"Neuspoliep"},
{code:"R99.03",titel:"Stembandpoliep/stembandknobbeltjes [ex. R86]"},
{code:"R99.04",titel:"Pneumothorax"},
{code:"R99.05",titel:"Aspiratiepneumonie"},
{code:"R99.06",titel:"Pneumoconiose"},
{code:"S01.00",titel:"Pijn/gevoeligheid huid"},
{code:"S02.00",titel:"Pruritus/jeuk [ex. D05,X16]"},
{code:"S03.00",titel:"Wratten"},
{code:"S04.00",titel:"Lokale zwelling/papel/knobbel huid/subcutis"},
{code:"S05.00",titel:"Multiple zwellingen/papels/knobbels huid/subcutis"},
{code:"S06.00",titel:"Lokale roodheid/erytheem huid"},
{code:"S07.00",titel:"Gegeneraliseerde roodheid/erytheem huid"},
{code:"S08.00",titel:"Andere verandering(en) in kleur huid"},
{code:"S09.00",titel:"Lokale infectie vinger/teen/paronychia"},
{code:"S09.01",titel:"Paronychia"},
{code:"S09.02",titel:"Panaritium"},
{code:"S10.00",titel:"Furunkel/karbunkel/cellulitis lokaal"},
{code:"S10.01",titel:"Furunkel/karbunkel"},
{code:"S10.02",titel:"Furunculose"},
{code:"S10.03",titel:"Cellulitis [ex. S09]"},
{code:"S11.00",titel:"Andere lokale infectie(s) huid/subcutis"},
{code:"S11.01",titel:"Folliculitis"},
{code:"S12.00",titel:"Beet/steek insect"},
{code:"S12.01",titel:"Tekenbeet"},
{code:"S13.00",titel:"Beet mens/dier"},
{code:"S14.00",titel:"Brandwond/verbranding huid (elke graad)"},
{code:"S15.00",titel:"Corpus alienum huid/subcutis"},
{code:"S16.00",titel:"Buil/kneuzing/contusie intacte huid"},
{code:"S16.01",titel:"Subunguaal hematoom"},
{code:"S17.00",titel:"Schaafwond/schram/blaar"},
{code:"S18.00",titel:"Scheurwond/snijwond"},
{code:"S19.00",titel:"Ander letsel van de huid/subcutis"},
{code:"S19.01",titel:"Nagelluxatie"},
{code:"S20.00",titel:"Likdoorn(s)/eeltknobbel(s)"},
{code:"S21.00",titel:"Andere symptomen/klachten aspect huid"},
{code:"S21.01",titel:"Droge huid/schilferen"},
{code:"S21.02",titel:"Lichenificatie/induratie"},
{code:"S22.00",titel:"Symptomen/klachten nagels"},
{code:"S23.00",titel:"Haaruitval/alopecia"},
{code:"S23.01",titel:"Alopecia areata"},
{code:"S23.02",titel:"Alopecia androgenetica"},
{code:"S24.00",titel:"Andere symptomen/klachten haar"},
{code:"S24.01",titel:"Hirsutisme"},
{code:"S24.02",titel:"Verandering haarkleur"},
{code:"S26.00",titel:"Angst voor kanker huid/subcutis"},
{code:"S27.00",titel:"Angst voor andere ziekte huid/subcutis"},
{code:"S28.00",titel:"Functiebeperking/handicap huid/subcutis"},
{code:"S29.00",titel:"Andere symptomen/klachten huid/subcutis"},
{code:"S70.00",titel:"Herpes zoster"},
{code:"S70.01",titel:"Herpes zoster"},
{code:"S70.02",titel:"Post-herpetische neuralgie"},
{code:"S71.00",titel:"Herpes simplex [ex. F85,X90,Y72]"},
{code:"S71.01",titel:"Herpes labialis"},
{code:"S72.00",titel:"Scabies/andere aandoening door mijten"},
{code:"S72.01",titel:"Scabies"},
{code:"S73.00",titel:"Pediculosis/andere huidinfestatie"},
{code:"S73.01",titel:"Pediculosis capitis"},
{code:"S73.02",titel:"Pediculosis pubis"},
{code:"S74.00",titel:"Dermatomycose(n)"},
{code:"S74.01",titel:"Tinea pedis"},
{code:"S74.02",titel:"Onychomycose"},
{code:"S74.03",titel:"Pityriasis versicolor"},
{code:"S75.00",titel:"Moniliasis/candidiasis [ex. X72,Y75]"},
{code:"S75.01",titel:"Candidiasis mond/spruw"},
{code:"S75.02",titel:"Candidiasis nagels/nagelriemen"},
{code:"S75.03",titel:"Intertrigo/luiercandidiasis"},
{code:"S76.00",titel:"Andere infectie huid/subcutis"},
{code:"S76.01",titel:"Erysipelas"},
{code:"S76.02",titel:"Erythrasma"},
{code:"S77.00",titel:"Maligniteit huid/subcutis"},
{code:"S77.01",titel:"Basaalcelcarcinoom"},
{code:"S77.02",titel:"Spinocellulair/plaveiselcelcarcinoom"},
{code:"S77.03",titel:"Maligne melanoom"},
{code:"S77.04",titel:"Kaposi-sarcoom"},
{code:"S78.00",titel:"Lipoom"},
{code:"S79.00",titel:"Ander benigne neoplasma huid/subcutis"},
{code:"S79.01",titel:"Dermatofibroom"},
{code:"S80.00",titel:"Ander/niet-gespecificeerd neoplasma huid/subcutis"},
{code:"S80.01",titel:"Dysplastische naevus"},
{code:"S81.00",titel:"Hemangioom/lymfangioom"},
{code:"S82.00",titel:"Naevus/moedervlek"},
{code:"S83.00",titel:"Andere aangeboren afwijking(en) huid/subcutis"},
{code:"S83.01",titel:"Naevus flammeus"},
{code:"S83.02",titel:"Aardbeinaevus"},
{code:"S84.00",titel:"Impetigo/impetiginisatie"},
{code:"S85.00",titel:"Pilonidaal cyste/fistel"},
{code:"S86.00",titel:"Seborroïsch eczeem/roos"},
{code:"S86.01",titel:"Hoofdroos"},
{code:"S86.02",titel:"Berg"},
{code:"S87.00",titel:"Constitutioneel eczeem"},
{code:"S88.00",titel:"Contact eczeem/ander eczeem"},
{code:"S88.01",titel:"Contacteczeem"},
{code:"S88.02",titel:"Dyshidrotisch eczeem"},
{code:"S88.03",titel:"Dermatitis bij lokale toediening geneesmiddel"},
{code:"S88.04",titel:"Zonneallergie/fotodermatose"},
{code:"S89.00",titel:"Luiereczeem"},
{code:"S90.00",titel:"Pityriasis rosea"},
{code:"S91.00",titel:"Psoriasis",syn:["psoriasis"]},
{code:"S92.00",titel:"Ziekte(n) zweetklieren"},
{code:"S92.01",titel:"Anhidrosis/dyshidrosis"},
{code:"S92.02",titel:"Hidradenitis"},
{code:"S93.00",titel:"Atheroomcyste/epitheelcyste"},
{code:"S93.01",titel:"Atheroomcyste"},
{code:"S93.02",titel:"Epitheelcyste"},
{code:"S94.00",titel:"Unguis incarnatus/andere nagelaandoening"},
{code:"S94.01",titel:"Unguis incarnatus"},
{code:"S94.02",titel:"Onychogryposis"},
{code:"S95.00",titel:"Mollusca contagiosa"},
{code:"S96.00",titel:"Acne"},
{code:"S96.01",titel:"Acne vulgaris"},
{code:"S96.02",titel:"Acne conglobata"},
{code:"S97.00",titel:"Ulcus cruris/decubitus/chronisch ulcus"},
{code:"S97.01",titel:"Ulcus cruris"},
{code:"S97.02",titel:"Decubitus"},
{code:"S97.03",titel:"Diabetisch voetulcus"},
{code:"S98.00",titel:"Urticaria"},
{code:"S99.00",titel:"Andere ziekte(n) huid/subcutis"},
{code:"S99.01",titel:"Granuloma pyogenicum/teleangiectaticum"},
{code:"S99.02",titel:"Verruca seborroica"},
{code:"S99.03",titel:"Rosacea"},
{code:"S99.04",titel:"Vitiligo"},
{code:"S99.05",titel:"Discoïde lupus erythematodes"},
{code:"S99.06",titel:"Lichen planus"},
{code:"S99.07",titel:"Striae"},
{code:"S99.08",titel:"Erythema nodosum"},
{code:"S99.09",titel:"Keloïd"},
{code:"S99.10",titel:"Keratoacanthoom"},
{code:"S99.11",titel:"Actinische keratose"},
{code:"S99.12",titel:"Lichen sclerosus"},
{code:"T01.00",titel:"Overmatige dorst"},
{code:"T02.00",titel:"Overmatige eetlust"},
{code:"T03.00",titel:"Verminderde eetlust"},
{code:"T04.00",titel:"Voedingsprobleem zuigeling/kind [ex. P11]"},
{code:"T05.00",titel:"Voedingsprobleem volwassene [ex. T06]"},
{code:"T06.00",titel:"Anorexia nervosa/boulimie"},
{code:"T06.01",titel:"Anorexia nervosa"},
{code:"T06.02",titel:"Boulimie"},
{code:"T07.00",titel:"Gewichtstoename"},
{code:"T08.00",titel:"Gewichtsverlies"},
{code:"T10.00",titel:"Achterblijven verwachte fysiologische ontwikkeling"},
{code:"T11.00",titel:"Dehydratie"},
{code:"T15.00",titel:"Knobbel/zwelling schildklier"},
{code:"T26.00",titel:"Angst voor kanker endocriene klieren"},
{code:"T27.00",titel:"Angst andere ziekte endocriene klieren/metabolisme/voeding"},
{code:"T28.00",titel:"Funct.beperking/handicap endocr. klieren/metabolisme/voeding"},
{code:"T29.00",titel:"And. sympt./klacht. endocr. klieren/metabolisme/voeding"},
{code:"T70.00",titel:"Infectie endocriene klier(en)"},
{code:"T71.00",titel:"Maligniteit schildklier"},
{code:"T72.00",titel:"Benigne neoplasma schildklier"},
{code:"T73.00",titel:"Ander/niet-gespecificeerd neoplasma endocriene klieren"},
{code:"T78.00",titel:"Persisterende ductus thyreoglossus/cyste"},
{code:"T80.00",titel:"Andere aangeboren afwijking endocriene klieren/metabolisme"},
{code:"T81.00",titel:"Struma/noduli [ex. T85,T86]"},
{code:"T82.00",titel:"Obesitas"},
{code:"T83.00",titel:"Overgewicht"},
{code:"T85.00",titel:"Hyperthyreoïdie/thyreotoxicose",syn:["snelle schildklier"]},
{code:"T86.00",titel:"Hypothyreoïdie/myxoedeem",syn:["trage schildklier"]},
{code:"T87.00",titel:"Hypoglykemie"},
{code:"T88.00",titel:"Renale glucosurie"},
{code:"T90.00",titel:"Diabetes mellitus"},
{code:"T90.01",titel:"Diabetes mellitus type 1",syn:["diabetes type 1"]},
{code:"T90.02",titel:"Diabetes mellitus type 2",syn:["suikerziekte", "diabetes type 2", "suiker"]},
{code:"T91.00",titel:"Vitamine-/voedingsdeficiëntie(s)"},
{code:"T91.01",titel:"Vitaminedeficiëntie"},
{code:"T92.00",titel:"Jicht",syn:["jicht"]},
{code:"T93.00",titel:"Vetstofwisselingsstoornis(sen)"},
{code:"T93.01",titel:"Hypercholesterolemie"},
{code:"T93.02",titel:"Hypertriglyceridemie"},
{code:"T93.03",titel:"Gemengde hyperlipidemie"},
{code:"T93.04",titel:"Familiaire hypercholesterolemie/lipidemie"},
{code:"T99.00",titel:"Andere ziekte(n) endocriene klieren/metabolisme/voeding"},
{code:"T99.01",titel:"Immuundeficiëntie"},
{code:"T99.02",titel:"Thyreoïditis"},
{code:"T99.03",titel:"Lactose-intolerantie"},
{code:"T99.04",titel:"Hyperhomocysteïnemie"},
{code:"T99.05",titel:"Pubertas praecox"},
{code:"T99.06",titel:"Polycysteus ovariumsyndroom"},
{code:"T99.07",titel:"Premature menopauze"},
{code:"T99.08",titel:"Syndroom van Cushing"},
{code:"T99.10",titel:"Cystic fibrosis"},
{code:"T99.11",titel:"Porfyrie"},
{code:"T99.12",titel:"Bijnierschorsinsufficiëntie"},
{code:"T99.13",titel:"Adrenogenitaal syndroom"},
{code:"U01.00",titel:"Pijnlijke mictie"},
{code:"U02.00",titel:"Frequente mictie/aandrang"},
{code:"U04.00",titel:"Urine-incontinentie [ex. P12]"},
{code:"U04.01",titel:"Stress-incontinentie"},
{code:"U04.02",titel:"Urge-incontinentie"},
{code:"U04.03",titel:"Gemengde incontinentie"},
{code:"U05.00",titel:"Ander mictieprobleem"},
{code:"U05.01",titel:"Oligurie/anurie"},
{code:"U05.02",titel:"Urineretentie"},
{code:"U06.00",titel:"Hematurie"},
{code:"U07.00",titel:"Andere symptomen/klachten urine"},
{code:"U13.00",titel:"Andere symptomen/klachten blaas"},
{code:"U14.00",titel:"Symptomen/klachten nieren"},
{code:"U14.01",titel:"Nierkoliek"},
{code:"U26.00",titel:"Angst voor kanker urinewegen"},
{code:"U27.00",titel:"Angst voor andere ziekte urinewegen"},
{code:"U28.00",titel:"Functiebeperking/handicap urinewegen"},
{code:"U29.00",titel:"Andere symptomen/klachten urinewegen"},
{code:"U70.00",titel:"Acute pyelonephritis/pyelitis"},
{code:"U71.00",titel:"Cystitis/urineweginfectie"},
{code:"U71.01",titel:"Cystitis",syn:["blaasontsteking", "cystitis"]},
{code:"U71.02",titel:"Urineweginfectie neg [ex. venerisch]",syn:["urineweginfectie", "uwi", "cystitis", "blaasontsteking", "branderig plassen", "pisbranden"]},
{code:"U72.00",titel:"Niet specifieke urethritis [ex. X99,Y99]"},
{code:"U75.00",titel:"Maligniteit nier"},
{code:"U76.00",titel:"Maligniteit blaas"},
{code:"U77.00",titel:"Andere maligniteit urinewegen"},
{code:"U78.00",titel:"Benigne neoplasma urinewegen"},
{code:"U78.01",titel:"Poliep blaas"},
{code:"U79.00",titel:"Niet-gespecificeerd neoplasma urinewegen"},
{code:"U80.00",titel:"Letsel urinewegen"},
{code:"U80.01",titel:"Subcapsulair nierhematoom/niercontusie"},
{code:"U80.02",titel:"Corpus alienum urinewegen"},
{code:"U85.00",titel:"Aangeboren afwijking(en) urinewegen"},
{code:"U85.01",titel:"Polycystische nieren"},
{code:"U88.00",titel:"Glomerulonephritis/nefrose"},
{code:"U90.00",titel:"Orthostatische proteïnurie"},
{code:"U95.00",titel:"Urolithiasis (alle vormen/lokalisaties)"},
{code:"U98.00",titel:"Afwijkende uitslag urine-onderzoek"},
{code:"U98.02",titel:"Glucosurie"},
{code:"U98.03",titel:"Albuminurie"},
{code:"U99.00",titel:"Andere ziekte(n) urinewegen"},
{code:"U99.01",titel:"Nierfunctiestoornis/nierinsufficiëntie"},
{code:"U99.02",titel:"Schrompelnier/nierhypoplasie eci"},
{code:"U99.03",titel:"Obstructieve en reflux-uropathie/hydronefrose"},
{code:"U99.04",titel:"Urethrastrictuur"},
{code:"W01.00",titel:"Vraag bestaan zwangerschap [ex. W02]"},
{code:"W02.00",titel:"Angst zwanger te zijn"},
{code:"W03.00",titel:"Bloedverlies tijdens zwangerschap"},
{code:"W03.01",titel:"Bloedverlies eerste trimester"},
{code:"W03.02",titel:"Bloedverlies tweede/derde trimester"},
{code:"W05.00",titel:"Misselijkheid/braken in zwangerschap"},
{code:"W05.01",titel:"Hyperemesis gravidarum"},
{code:"W10.00",titel:"Morning after pil/postcoïtale anticonceptie"},
{code:"W10.01",titel:"Morning after pil"},
{code:"W10.02",titel:"Morning after spiraal"},
{code:"W11.00",titel:"Anticonceptie: orale anticonceptie"},
{code:"W12.00",titel:"Anticonceptie: IUD"},
{code:"W13.00",titel:"Sterilisatie vrouw"},
{code:"W14.00",titel:"Andere anticonceptie vrouw"},
{code:"W15.00",titel:"Sub-/infertiliteit vrouw"},
{code:"W17.00",titel:"Hevig bloedverlies post-partum"},
{code:"W18.00",titel:"Andere klachten post-partum/kraambed"},
{code:"W18.01",titel:"Riekende/overvloedige lochia"},
{code:"W19.00",titel:"Symptomen/klachten borstvoeding"},
{code:"W20.00",titel:"Andere symptomen/klachten borsten zwangerschap/kraambed"},
{code:"W27.00",titel:"Angst voor complicaties zwangerschap/bevalling"},
{code:"W28.00",titel:"Functiebeperking/handicap ten gevolge van zwangerschap"},
{code:"W28.01",titel:"Bekkeninstabiliteit"},
{code:"W29.00",titel:"And. sympt./klacht. zwangersch./beval./kraamb./anticonceptie"},
{code:"W29.01",titel:"Minder leven voelen"},
{code:"W29.02",titel:"Bezorgd/ontevreden over uiterlijk tijdens zwangerschap"},
{code:"W70.00",titel:"Puerperale infectie/sepsis"},
{code:"W70.01",titel:"Endometritis puerperalis"},
{code:"W70.02",titel:"Geïnfecteerde perineumwond"},
{code:"W71.00",titel:"Andere infectie(s) zwangerschap/kraambed [ex. W70]"},
{code:"W72.00",titel:"Maligniteit in verband met zwangerschap"},
{code:"W73.00",titel:"Benigne neoplasma in verband met zwangerschap"},
{code:"W75.00",titel:"Zwangerschap complicerende letsels"},
{code:"W76.00",titel:"Zwangerschap complicerende aangeboren afwijking moeder"},
{code:"W77.00",titel:"Zwangerschap complicerende niet-obstetrische factor"},
{code:"W77.01",titel:"Varices in zwangerschap"},
{code:"W77.02",titel:"Hemorroïden in zwangerschap"},
{code:"W77.03",titel:"Diep veneuze trombose in zwangerschap"},
{code:"W78.00",titel:"Zwangerschap: bevestigd"},
{code:"W79.00",titel:"Ongewenste zwangerschap: bevestigd"},
{code:"W80.00",titel:"Ectopische zwangerschap"},
{code:"W81.00",titel:"Toxicose/(pre-)eclampsie"},
{code:"W81.01",titel:"Pre-existente hypertensie in zwangerschap"},
{code:"W81.02",titel:"Toxicose/preëclampsie"},
{code:"W81.03",titel:"HELLP-syndroom"},
{code:"W82.00",titel:"Spontane abortus"},
{code:"W83.00",titel:"Abortus provocatus"},
{code:"W84.00",titel:"Zwangerschap met verhoogd risico"},
{code:"W84.01",titel:"Urogenitale infectie in zwangerschap"},
{code:"W84.02",titel:"Zwangerschapsdiabetes"},
{code:"W84.03",titel:"Preëxistente diabetes in zwangerschap"},
{code:"W84.04",titel:"Groeivertraging/afwijkende groei foetus"},
{code:"W84.05",titel:"Disproportie"},
{code:"W84.06",titel:"Cervixinsufficiëntie"},
{code:"W84.07",titel:"Liggingsafwijking foetus"},
{code:"W84.08",titel:"Bloedgroep-/rhesusantagonisme"},
{code:"W90.00",titel:"Normale bevalling levendgeborene"},
{code:"W91.00",titel:"Normale bevalling doodgeborene"},
{code:"W92.00",titel:"Gecompliceerde bevalling levendgeborene"},
{code:"W92.01",titel:"Sectio caesarea"},
{code:"W92.02",titel:"Vacuümextractie"},
{code:"W92.03",titel:"Forcipale extractie"},
{code:"W93.00",titel:"Gecompliceerde bevalling doodgeborene"},
{code:"W94.00",titel:"Mastitis puerperalis"},
{code:"W95.00",titel:"Andere aandoening borsten kraambed"},
{code:"W95.01",titel:"Lactatiestoornissen"},
{code:"W95.02",titel:"Tepelkloven"},
{code:"W96.00",titel:"Andere complicatie(s) kraambed"},
{code:"W96.01",titel:"Vertraagde involutie uterus"},
{code:"W96.02",titel:"Dehiscentie episiotomie/obstetrische wond"},
{code:"W99.00",titel:"And. ziekte(n) ivm zwangersch./beval./kraamb./anticonceptie"},
{code:"W99.01",titel:"Valse weeën"},
{code:"W99.02",titel:"Serotiniteit"},
{code:"W99.03",titel:"Trombose kraambed"},
{code:"W99.04",titel:"Hemorroïden kraambed"},
{code:"X01.00",titel:"Pijn geslachtsorganen vrouw"},
{code:"X02.00",titel:"Pijnlijke menstruatie"},
{code:"X03.00",titel:"Intermenstruele pijn"},
{code:"X04.00",titel:"Pijnlijke coïtus vrouw"},
{code:"X05.00",titel:"Amenorroe/hypomenorroe/oligomenorroe"},
{code:"X05.01",titel:"Amenorroe"},
{code:"X05.02",titel:"Hypomenorroe/oligomenorroe"},
{code:"X06.00",titel:"Menorragie"},
{code:"X07.00",titel:"Onregelmatige/frequente menstruatie"},
{code:"X07.01",titel:"Polymenorroe"},
{code:"X07.02",titel:"Onregelmatige menstruatie"},
{code:"X08.00",titel:"Intermenstrueel bloedverlies"},
{code:"X08.01",titel:"Ovulatiebloeding"},
{code:"X09.00",titel:"Premenstruele symptomen/klachten"},
{code:"X10.00",titel:"Uitstel van de menstruatie"},
{code:"X11.00",titel:"Climacteriële symptomen/klachten"},
{code:"X11.01",titel:"Opvliegingen"},
{code:"X11.02",titel:"Atrofische vaginitis"},
{code:"X12.00",titel:"Postmenopauzaal bloedverlies"},
{code:"X13.00",titel:"Bloedverlies na coïtus"},
{code:"X14.00",titel:"Vaginale afscheiding [ex. X08]"},
{code:"X15.00",titel:"Andere symptomen/klachten vagina"},
{code:"X16.00",titel:"Symptomen/klachten vulva"},
{code:"X17.00",titel:"Symptomen/klachten kleine bekken"},
{code:"X18.00",titel:"Pijn in de borsten vrouw"},
{code:"X19.00",titel:"Knobbel/zwelling borst(en) vrouw"},
{code:"X20.00",titel:"Symptomen/klachten tepel vrouw"},
{code:"X20.01",titel:"Tepeluitvloed"},
{code:"X21.00",titel:"Andere symptomen/klachten borsten vrouw"},
{code:"X23.00",titel:"Angst voor geslachtsziekte vrouw"},
{code:"X24.00",titel:"Angst voor seksueel disfunctioneren vrouw"},
{code:"X25.00",titel:"Angst voor kanker geslachtsorganen vrouw"},
{code:"X26.00",titel:"Angst voor borstkanker vrouw"},
{code:"X27.00",titel:"Angst voor andere ziekte geslachtsorganen/borsten vrouw"},
{code:"X28.00",titel:"Functiebeperking/handicap geslachtsorganen vrouw"},
{code:"X29.00",titel:"Andere symptomen/klachten geslachtsorganen vrouw"},
{code:"X29.01",titel:"Ontevreden/bezorgd over uiterlijk borsten"},
{code:"X49.00",titel:"Bevolkingsonderzoek Baarmoederhalskanker"},
{code:"X70.00",titel:"Lues vrouw [ex. A90]"},
{code:"X71.00",titel:"Gonorroe vrouw"},
{code:"X72.00",titel:"Candidiasis urogenitale vrouw"},
{code:"X73.00",titel:"Trichomonas urogenitale vrouw"},
{code:"X74.00",titel:"Ontsteking kleine bekken/PID"},
{code:"X74.01",titel:"PID door Chlamydia"},
{code:"X75.00",titel:"Maligniteit cervix uteri"},
{code:"X76.00",titel:"Maligniteit borst vrouw"},
{code:"X76.01",titel:"Adenocarcinoom mamma vrouw"},
{code:"X77.00",titel:"Andere maligniteit geslachtsorganen vrouw"},
{code:"X77.01",titel:"Endometriumcarcinoom"},
{code:"X77.02",titel:"Maligniteit ovarium"},
{code:"X78.00",titel:"Benigne neoplasma uterus/cervix uteri"},
{code:"X78.01",titel:"Myoma uteri"},
{code:"X79.00",titel:"Benigne neoplasma borsten vrouw [ex. X88]"},
{code:"X80.00",titel:"Ander benigne neoplasma geslachtsorganen vrouw"},
{code:"X81.00",titel:"Ander/niet-gespecificeerd neoplasma geslachtsorganen vrouw"},
{code:"X82.00",titel:"Letsel geslachtsorganen vrouw"},
{code:"X82.01",titel:"Corpus alienum geslachtsorganen vrouw"},
{code:"X82.02",titel:"Genitale verminking vrouw"},
{code:"X83.00",titel:"Aangeboren afwijking(en) geslachtsorganen vrouw"},
{code:"X83.01",titel:"Hymen imperforata"},
{code:"X84.00",titel:"Vaginitis/vulvitis nao"},
{code:"X84.01",titel:"Vaginitis door Chlamydia"},
{code:"X84.02",titel:"Bacteriële vaginose"},
{code:"X85.00",titel:"Cervicitis/andere ziekte cervix"},
{code:"X85.01",titel:"Cervicitis door Chlamydia"},
{code:"X85.02",titel:"Cervixerosie/ectopie"},
{code:"X85.03",titel:"Cervixpoliep"},
{code:"X86.00",titel:"Afwijkende cervixuitstrijk"},
{code:"X87.00",titel:"Prolaps vagina/uterus"},
{code:"X87.01",titel:"Cystokèle/rectokèle"},
{code:"X87.02",titel:"Uterovaginale prolaps"},
{code:"X88.00",titel:"Fibroadenoom/polycystische afwijking borsten"},
{code:"X89.00",titel:"Premenstrueel spanningssyndroom"},
{code:"X90.00",titel:"Herpes genitalis vrouw"},
{code:"X91.00",titel:"Condylomata acuminata vrouw"},
{code:"X99.00",titel:"Andere ziekte(n) geslachtsorganen/borsten vrouw"},
{code:"X99.01",titel:"Bartholinitis"},
{code:"X99.02",titel:"Endometriose"},
{code:"X99.03",titel:"Ovariumcyste"},
{code:"X99.04",titel:"Mastitis [ex. W94]"},
{code:"X99.05",titel:"Habituele abortus"},
{code:"X99.06",titel:"Lymphogranuloma venereum"},
{code:"Y01.00",titel:"Pijn in penis"},
{code:"Y02.00",titel:"Pijn testis/scrotum"},
{code:"Y03.00",titel:"Afscheiding penis/urethra"},
{code:"Y04.00",titel:"Andere symptomen/klachten penis"},
{code:"Y05.00",titel:"Symptomen/klachten scrotum/testis"},
{code:"Y05.01",titel:"Zwelling testis"},
{code:"Y06.00",titel:"Symptomen/klachten prostaat"},
{code:"Y07.00",titel:"Symptomen/klachten potentie [ex. P07,P08]"},
{code:"Y08.00",titel:"Ander seksueel probleem man [ex. P07,P08]"},
{code:"Y10.00",titel:"Sub-/infertiliteit man"},
{code:"Y13.00",titel:"Sterilisatie man"},
{code:"Y14.00",titel:"Andere anticonceptie man"},
{code:"Y14.01",titel:"Condoom"},
{code:"Y16.00",titel:"Symptomen/klachten borsten man"},
{code:"Y24.00",titel:"Angst voor seksueel disfunctioneren man"},
{code:"Y25.00",titel:"Angst voor geslachtsziekte man"},
{code:"Y26.00",titel:"Angst voor kanker geslachtsorganen man"},
{code:"Y27.00",titel:"Angst andere ziekte geslachtsorganen/borsten man"},
{code:"Y28.00",titel:"Functiebeperking/handicap geslachtsorganen man"},
{code:"Y29.00",titel:"Andere symptomen/klachten geslachtsorganen man"},
{code:"Y29.01",titel:"Gynaecomastie"},
{code:"Y70.00",titel:"Lues man [ex. A90]"},
{code:"Y71.00",titel:"Gonorroe man"},
{code:"Y72.00",titel:"Herpes genitalis man"},
{code:"Y73.00",titel:"Prostatitis/vesiculitis seminalis"},
{code:"Y74.00",titel:"Orchitis/epididymitis"},
{code:"Y74.01",titel:"Orchitis"},
{code:"Y74.02",titel:"Epididymitis"},
{code:"Y75.00",titel:"Balanitis"},
{code:"Y75.01",titel:"Candida balanitis"},
{code:"Y76.00",titel:"Condylomata acuminata man"},
{code:"Y77.00",titel:"Maligniteit prostaat"},
{code:"Y78.00",titel:"Andere maligniteit geslachtsorganen/borsten man"},
{code:"Y78.01",titel:"Maligniteit penis"},
{code:"Y78.02",titel:"Maligniteit testis"},
{code:"Y78.03",titel:"Maligniteit borst"},
{code:"Y79.00",titel:"Benigne neoplasma geslachtsorganen/borsten man"},
{code:"Y80.00",titel:"Letsel geslachtsorganen man"},
{code:"Y80.01",titel:"Corpus alienum geslachtsorganen man"},
{code:"Y81.00",titel:"Phimosis/slurf-preputium"},
{code:"Y82.00",titel:"Hypospadie"},
{code:"Y83.00",titel:"Cryptorchisme/niet ingedaalde testis"},
{code:"Y84.00",titel:"Andere aangeboren afwijking(en) geslachtsorganen/borsten man"},
{code:"Y84.01",titel:"Retractiele testis"},
{code:"Y85.00",titel:"Benigne prostaathypertrofie",syn:["prostaat", "vergrote prostaat"]},
{code:"Y86.00",titel:"Hydrokèle"},
{code:"Y99.00",titel:"Andere ziekte(n) geslachtsorganen/borsten man"},
{code:"Y99.01",titel:"Torsio testis"},
{code:"Y99.02",titel:"Spermatokèle"},
{code:"Y99.03",titel:"Chlamydia-infectie man"},
{code:"Z01.00",titel:"Armoede/financieel probleem"},
{code:"Z02.00",titel:"Probleem met voedsel/water"},
{code:"Z03.00",titel:"Probleem huisvesting/buurt"},
{code:"Z03.01",titel:"Inadequate behuizing"},
{code:"Z03.02",titel:"Dakloos"},
{code:"Z03.03",titel:"Burenruzie/lawaaioverlast"},
{code:"Z04.00",titel:"Probleem met sociale/culturele achtergrond"},
{code:"Z04.01",titel:"Discriminatie ras/religie/sekse"},
{code:"Z04.02",titel:"Probleem door illegaal verblijf"},
{code:"Z04.03",titel:"Eenzaamheid"},
{code:"Z04.04",titel:"Probleem met pensionering"},
{code:"Z04.05",titel:"Empty nest syndrome"},
{code:"Z05.00",titel:"Probleem met werksituatie"},
{code:"Z05.01",titel:"Dreigend ontslag"},
{code:"Z05.02",titel:"Arbeidsconflict/probleem met collega's"},
{code:"Z05.03",titel:"Hoge werkdruk"},
{code:"Z05.04",titel:"Blootstelling aan lawaai op werk"},
{code:"Z05.05",titel:"Blootstelling aan toxische stoffen op werk"},
{code:"Z06.00",titel:"Probleem met werkloosheid"},
{code:"Z07.00",titel:"Probleem met opleiding"},
{code:"Z07.01",titel:"Analfabetisme"},
{code:"Z07.02",titel:"Achterblijven/blijven zitten op school"},
{code:"Z07.03",titel:"Gezakt voor examen"},
{code:"Z08.00",titel:"Probleem met sociale verzekering/welzijnszorg"},
{code:"Z08.01",titel:"Probleem met ziektewet/WAO"},
{code:"Z08.02",titel:"Probleem met bijstand"},
{code:"Z09.00",titel:"Probleem met justitie/politie"},
{code:"Z09.01",titel:"Gevangenschap/gevangenisstraf"},
{code:"Z09.02",titel:"Probleem met voogdijschap/alimentatie"},
{code:"Z10.00",titel:"Probleem toegankelijkheid/beschikbaarheid gezondheidszorg"},
{code:"Z10.01",titel:"Wachten op behandeling"},
{code:"Z10.02",titel:"Wachten op plaats verzorgings-/verpleeghuis"},
{code:"Z11.00",titel:"Probleem met ziek zijn"},
{code:"Z12.00",titel:"Relatieprobleem met partner"},
{code:"Z12.01",titel:"Scheiding van partner"},
{code:"Z12.02",titel:"Mishandeling/seksueel misbruik door partner"},
{code:"Z13.00",titel:"Probleem met gedrag van partner"},
{code:"Z13.01",titel:"Probleem met verslaving van partner"},
{code:"Z13.02",titel:"Probleem met agressie van partner"},
{code:"Z13.03",titel:"Probleem met ontrouw van partner"},
{code:"Z14.00",titel:"Probleem met ziekte van partner"},
{code:"Z15.00",titel:"Verlies/overlijden van partner"},
{code:"Z16.00",titel:"Relatieprobleem met kind"},
{code:"Z16.01",titel:"Mishandeling/seksueel misbruik van kind"},
{code:"Z16.02",titel:"Verwaarlozing van kind"},
{code:"Z16.03",titel:"Opvoeding van kind buiten gezinsverband"},
{code:"Z18.00",titel:"Probleem met ziekte van kind"},
{code:"Z19.00",titel:"Verlies/overlijden van kind"},
{code:"Z20.00",titel:"Relatieprobleem met ouders/familie"},
{code:"Z21.00",titel:"Probleem met gedrag van ouders/familie"},
{code:"Z21.01",titel:"Probleem met verslaving van ouders/familie"},
{code:"Z21.02",titel:"Probleem met agressie van ouders/familie"},
{code:"Z22.00",titel:"Probleem met ziekte van ouders/familie"},
{code:"Z23.00",titel:"Verlies/overlijden van ouders/familie"},
{code:"Z24.00",titel:"Relatieprobleem met vrienden"},
{code:"Z25.00",titel:"Probleem ten gevolge van geweld"},
{code:"Z25.01",titel:"Probleem ten gevolge van aanranding/verkrachting"},
{code:"Z27.00",titel:"Angst een sociaal probleem te hebben"},
{code:"Z28.00",titel:"Sociale functiebeperking/handicap"},
{code:"Z29.00",titel:"Ander sociaal probleem"},
{code:"Z29.01",titel:"Burn-out"},
{code:"Z29.02",titel:"Gebrek aan vrije tijd/ontspanning"},
{code:"Z29.03",titel:"Afhankelijkheid van anderen"}
];

var SYN={"K74.00":["acs","acuut coronair syndroom","angina pectoris","hartkramp","pijn op de borst bij inspanning"],"K75.00":["acs","acuut coronair syndroom","hartinfarct","hartaanval","infarct","myocardinfarct"],"K76.00":["acs","acuut coronair syndroom"],"U85.00":["blaasextrofie"],"A04.00":["moe","moeheid","vermoeid","vermoeidheid","futloos"],"R74.00":["verkouden","verkoudheid","snotteren","loopneus","snot","blwi","bovensteluchtweginfectie","bovenste luchtweginfectie","acute infectie bovenste luchtwegen"],"R21.00":["keelpijn","zere keel"],"R05.00":["hoesten","hoest","kuchen","blijven hoesten"],"R02.00":["benauwd","benauwdheid","kortademig","kortademigheid","ademnood"],"R03.00":["piepende ademhaling","piepen op de borst"],"H01.00":["oorpijn","pijn aan oor"],"H03.00":["oorsuizen","tinnitus","piep in oor"],"N01.00":["hoofdpijn","pijn in hoofd"],"N17.00":["duizelig","duizeligheid","draaierig","licht in het hoofd"],"H82.03":["bppd","bppv","benigne paroxysmale positieduizeligheid","positieduizeligheid"],"L03.00":["rugpijn","lage rugpijn","rugklachten","pijn onderrug","spit","lumbago"],"L01.00":["nekpijn","nekklachten","stijve nek"],"L15.00":["kniepijn","knieklachten","pijn aan knie"],"L08.00":["schouderpijn","schouderklachten"],"L77.00":["verzwikte enkel","verstuikte enkel","enkel verzwikt","verzwikt","gezwikt"],"K04.00":["hartkloppingen","bonzend hart","snel hart","overslag"],"D01.00":["buikpijn","pijn in buik","buikkramp"],"D02.00":["maagpijn","pijn maagstreek"],"D09.00":["misselijk","misselijkheid"],"D10.00":["braken","overgeven","spugen"],"D11.00":["diarree","dunne ontlasting","buikloop"],"D12.00":["verstopping","obstipatie","harde ontlasting"],"D87.02":["zuurbranden","brandend maagzuur","zure oprispingen"],"K96.00":["aambeien","hemorroiden"],"S02.00":["jeuk","jeukende huid"],"S07.00":["huiduitslag","uitslag op huid","rode plekken"],"S88.00":["eczeem","constitutioneel eczeem"],"S03.00":["wrat","wratten","verruca","waterwratten"],"S96.00":["acne","puistjes","jeugdpuistjes"],"S23.00":["kaalheid","kaal","haaruitval","alopecia","haarverlies"],"S23.01":["pleksgewijze kaalheid","alopecia areata"],"S23.02":["mannelijke kaalheid","kalende kruin"],"P76.00":["somber","depressief","neerslachtig","depressie"],"P01.00":["angstig","gespannen","nerveus"],"P74.00":["angststoornis","paniek","paniekaanval","paniekstoornis"],"P78.00":["overspannen","burn-out","surmenage","opgebrand","stress"],"P06.00":["slapeloosheid","slecht slapen","niet kunnen slapen","insomnie","slaapprobleem"],"P06.01":["osas","slaapapneu","slaapapnoe","slaapapnoesyndroom","apneu","obstructief slaapapneusyndroom","obstructieve slaapapneu"],"T83.00":["overgewicht","te zwaar"],"T82.00":["obesitas","ernstig overgewicht"],"T93.00":["hoog cholesterol","cholesterol","verhoogd cholesterol"],"F02.00":["rood oog","rode ogen","ontstoken oog"],"X02.00":["menstruatiepijn","menstruatieklachten","ongesteldheidspijn"],"X11.00":["opvliegers","overgangsklachten","overgang"],"Y07.00":["impotentie","erectiestoornis","erectieprobleem"],"L04.00":["pijn ribbenkast","borstkaspijn","pijn borstkas"],"K01.00":["hartpijn","pijn bij het hart"],"K86.00":["hoge bloeddruk","hypertensie","bloeddruk","verhoogde bloeddruk"],"K87.00":["hypertensie met schade","secundaire hypertensie"],"K85.00":["verhoogde bloeddruk","hoge bloeddruk","hypertensie"],"T90.00":["suikerziekte","suiker","diabetes"],"T90.01":["suikerziekte","suiker type 1"],"T90.02":["suikerziekte","suiker","ouderdomssuiker"],"T86.00":["trage schildklier","langzame schildklier","te langzame schildklier","hypothyreoidie"],"T85.00":["snelle schildklier","drukke schildklier","te snelle schildklier","hyperthyreoidie"],"T81.00":["schildkliervergroting","krop"],"R96.00":["astma","benauwdheidsaanvallen"],"R96.02":["allergisch astma"],"R95.00":["copd","emfyseem","rokerslong"],"R81.00":["longontsteking","pneumonie"],"R78.00":["bronchitis","acute bronchitis"],"R91.00":["chronische bronchitis"],"R76.00":["amandelontsteking","keelamandelen","ontstoken amandelen","tonsillitis"],"R75.00":["sinusitis","bijholteontsteking","voorhoofdsholteontsteking","neusbijholteontsteking"],"R97.00":["hooikoorts","allergische neus","pollenallergie"],"R77.00":["keelontsteking met hese stem","ontstoken strottenhoofd"],"R07.00":["verstopte neus","snotneus","niezen","loopneus"],"R06.00":["bloedneus","neusbloeding"],"R04.01":["snurken"],"H71.00":["oorontsteking","middenoorontsteking","ontstoken oor"],"H70.00":["oorontsteking","loopoor","zwemmersoor"],"H81.00":["oorsmeer","oorsmeerprop","verstopt oor door smeer"],"K90.00":["beroerte","herseninfarct","hersenberoerte","cva"],"K89.00":["tia","mini-beroerte"],"K78.00":["boezemfibrilleren","atriumfibrilleren","hartritmestoornis","onregelmatige hartslag"],"K77.00":["hartfalen","vocht vasthouden door hart"],"K95.00":["spataderen","spatader"],"K94.00":["trombose","aderontsteking"],"K94.01":["trombosebeen","trombose been"],"A06.00":["flauwvallen","wegraking","collaps","syncope","wegvallen"],"D86.01":["maagzweer"],"D85.00":["zweer twaalfvingerige darm"],"D84.02":["reflux","zure reflux","terugvloeien maagzuur"],"D93.00":["prikkelbare darm","spastische darm","pds","prikkelbaredarmsyndroom"],"D98.00":["galstenen","galsteen","galsteenkoliek","galblaasontsteking"],"D99.06":["coeliakie","glutenallergie","glutenintolerantie"],"D99.07":["koemelkallergie"],"D83.02":["aften","mondzweertjes","zweertje in mond"],"D89.00":["liesbreuk"],"D91.02":["navelbreuk"],"U71.00":["blaasontsteking","urineweginfectie","cystitis","branderig plassen","uwi"],"U95.00":["niersteen","nierstenen","niersteenkoliek","nierkoliek"],"Y85.00":["vergrote prostaat","prostaatvergroting"],"L86.00":["ischias","uitstralende rugpijn","uitstralende pijn been"],"L86.01":["hernia in de rug","rughernia","hnp"],"L84.00":["artrose rug","slijtage wervelkolom"],"L89.00":["heupartrose","versleten heup","slijtage heup"],"L90.00":["knieartrose","versleten knie","slijtage knie"],"L88.00":["reuma","reumatoide artritis","gewrichtsreuma"],"L92.00":["schouderklachten"],"L93.00":["tennisarm","tenniselleboog"],"L99.05":["golferselleboog","golfersarm"],"L99.01":["slijmbeursontsteking","slijmbeurs"],"L99.02":["peesontsteking","peesschedeontsteking"],"L99.08":["hielspoor"],"L18.00":["spierpijn","spierklachten"],"L18.01":["fibromyalgie","weke delen reuma"],"L99.12":["polymyalgia","spierreuma"],"L78.00":["verzwikte knie","verdraaide knie"],"L81.01":["zweepslag","coup de fouet"],"T92.00":["jicht","jichtaanval"],"S70.00":["gordelroos"],"S71.01":["koortslip","koortsuitslag lip"],"S98.00":["netelroos","galbulten","urticaria"],"S76.01":["wondroos","belroos","erysipelas"],"S84.00":["krentenbaard","impetigo"],"S72.00":["schurft","scabies"],"S74.01":["voetschimmel","zwemmerseczeem","voeteczeem schimmel"],"S74.02":["kalknagel","schimmelnagel","nagelschimmel"],"S09.00":["fijt","omloop","ontstoken nagelriem"],"S10.00":["steenpuist","negenoog"],"S12.01":["tekenbeet","beet van teek"],"A78.05":["lyme","ziekte van lyme","beet met rode kring"],"S91.00":["psoriasis","schilferende huid"],"S86.00":["roos","schilfers hoofdhuid"],"S86.01":["hoofdroos"],"S99.03":["rosacea","couperose"],"S14.00":["brandwond","verbranding"],"S18.00":["snijwond","scheurwond","diepe wond"],"S20.00":["likdoorn","eeltknobbel"],"S82.00":["moedervlek"],"S75.01":["spruw","witte plekjes mond"],"A88.01":["winterhanden","wintertenen","winterteen"],"A72.00":["waterpokken"],"F92.00":["staar","grauwe staar"],"F93.00":["glaucoom","groene staar","verhoogde oogdruk"],"F72.02":["strontje"],"F72.03":["gerstekorrel"],"F03.01":["tranende ogen","tranend oog"],"N89.00":["migraine"],"N02.00":["spanningshoofdpijn"],"N88.00":["epilepsie","toevallen"],"N87.00":["parkinson","ziekte van parkinson"],"P70.00":["dementie","vergeetachtigheid"],"P70.01":["alzheimer"],"P21.00":["adhd","add","druk kind","aandachtsstoornis"],"P20.00":["concentratieproblemen","vergeetachtig","geheugenproblemen"],"P03.00":["somberheid","down gevoel"],"B82.00":["bloedarmoede","anemie"],"B80.00":["ijzertekort","ijzergebrek","ijzergebreksbloedarmoede"],"B81.02":["vitamine b12 tekort","b12 tekort"],"A12.00":["allergische reactie","allergie"],"A03.00":["koorts","verhoging"]};
var PRIM={"hypertensie":"K86.00","hoge bloeddruk":"K86.00","bloeddruk":"K86.00","suikerziekte":"T90.00","diabetes":"T90.00","astma":"R96.00","copd":"R95.00","emfyseem":"R95.00","reuma":"L88.00","oorontsteking":"H71.00","middenoorontsteking":"H71.00","blaasontsteking":"U71.00","urineweginfectie":"U71.00","uwi":"U71.00","longontsteking":"R81.00","pneumonie":"R81.00","amandelontsteking":"R76.00","tonsillitis":"R76.00","sinusitis":"R75.00","bijholteontsteking":"R75.00","voorhoofdsholteontsteking":"R75.00","gordelroos":"S70.00","koortslip":"S71.01","netelroos":"S98.00","galbulten":"S98.00","spataderen":"K95.00","trombose":"K94.00","wondroos":"S76.01","belroos":"S76.01","krentenbaard":"S84.00","schurft":"S72.00","voetschimmel":"S74.01","zwemmerseczeem":"S74.01","kalknagel":"S74.02","schimmelnagel":"S74.02","nagelschimmel":"S74.02","strontje":"F72.02","staar":"F92.00","glaucoom":"F93.00","groene staar":"F93.00","beroerte":"K90.00","tia":"K89.00","hartinfarct":"K75.00","hartaanval":"K75.00","hartfalen":"K77.00","boezemfibrilleren":"K78.00","atriumfibrilleren":"K78.00","hartritmestoornis":"K78.00","adhd":"P21.00","dementie":"P70.00","alzheimer":"P70.01","parkinson":"N87.00","epilepsie":"N88.00","migraine":"N89.00","ischias":"L86.00","tennisarm":"L93.00","golferselleboog":"L99.05","slijmbeursontsteking":"L99.01","peesontsteking":"L99.02","hielspoor":"L99.08","jicht":"T92.00","fibromyalgie":"L18.01","spierpijn":"L18.00","galstenen":"D98.00","galsteen":"D98.00","niersteen":"U95.00","nierstenen":"U95.00","maagzweer":"D86.01","reflux":"D84.02","prikkelbare darm":"D93.00","coeliakie":"D99.06","bloedarmoede":"B82.00","ijzertekort":"B80.00","winterhanden":"A88.01","wintertenen":"A88.01","lyme":"A78.05","waterpokken":"A72.00","flauwvallen":"A06.00","snurken":"R04.01","hooikoorts":"R97.00","koorts":"A03.00","vergrote prostaat":"Y85.00","prostaatcarcinoom":"Y77.00","mammacarcinoom":"X76.00","borstkanker":"X76.00","mammaca":"X76.00","coloncarcinoom":"D75.00","darmkanker":"D75.00","baarmoederhalskanker":"X75.00","ovariumcarcinoom":"X77.02","eierstokkanker":"X77.02","longkanker":"R84.00","longcarcinoom":"R84.00","melanoom":"S77.03","leukemie":"B73.00"};
/* Klinische synoniemen (2026-11-20): formele/vaktermen (carcinoom, kanker, afkortingen,
 * eponiemen) -> de ICPC-maligniteit-/diagnosecode. Nagekeken; korte dubbelzinnige afkortingen
 * (mm, mi, af, dm, ra, all) bewust weggelaten om ruis/misclassificatie te voorkomen. */
var SYNX={
"S12.00":["insekt","insectenbeet","insektenbeet","muggenbeet","wespensteek","bijensteek","steek insect"],
"B99.02":["sarcoïdosis","sarcoidose","ziekte van besnier-boeck-schaumann"],
"W99.02":["serotinitas","overdragenheid","overtijd","serotiene zwangerschap"],
"Y77.00":["prostaatcarcinoom","prostaatkanker","prostaatca"],
"X76.00":["mammacarcinoom","borstkanker","mammaca"],
"R84.00":["longcarcinoom","longkanker","bronchuscarcinoom","nsclc","sclc"],
"D75.00":["coloncarcinoom","darmkanker","dikkedarmkanker","rectumcarcinoom","endeldarmkanker","colorectaal carcinoom","crc"],
"D74.00":["maagcarcinoom","maagkanker"],
"D76.00":["pancreascarcinoom","alvleesklierkanker","pancreaskanker"],
"D77.01":["slokdarmkanker","oesofaguscarcinoom","slokdarmcarcinoom"],
"D77.03":["tongcarcinoom","tongkanker","mondkanker","lipcarcinoom"],
"D77.04":["leverkanker","levercarcinoom","hepatocellulair carcinoom","hcc","galblaascarcinoom","cholangiocarcinoom"],
"U75.00":["nierkanker","niercelcarcinoom","niercarcinoom","rcc"],
"U76.00":["blaaskanker","blaascarcinoom","urotheelcarcinoom"],
"T71.00":["schildklierkanker","schildkliercarcinoom"],
"X75.00":["cervixcarcinoom","baarmoederhalskanker"],
"X77.01":["baarmoederkanker","baarmoederlichaamskanker","corpuscarcinoom"],
"X77.02":["ovariumcarcinoom","eierstokkanker","ovariumkanker"],
"Y78.02":["testiscarcinoom","zaadbalkanker","teelbalkanker","kiemceltumor","testikel","testikels"],
"Y78.01":["peniscarcinoom","peniskanker"],
"Y02.00":["testikel","testikels"],
"Y05.00":["testikel","testikels"],
"Y05.01":["testikel","testikels"],
"Y83.00":["testikel","testikels"],
"Y84.01":["testikel","testikels"],
"Y99.01":["testikel","testikels"],
"S77.03":["melanoom"],
"S77.01":["basalioom","bcc"],
"S77.02":["plaveiselcelcarcinoom","scc"],
"S77.00":["huidkanker"],
"B73.00":["bloedkanker","aml","cml","cll"],
"B72.02":["non-hodgkin","nhl","lymfeklierkanker","lymfoom"],
"B72.00":["hodgkin","ziekte van hodgkin","hodgkinlymfoom"],
"B74.01":["ziekte van kahler","plasmacelmyeloom"],
"N74.00":["glioom","glioblastoom","astrocytoom","hersenkanker"],
"A79.00":["uitzaaiingen","metastasen","uitzaaiing"],
"P77.02":["suïcidaliteit","suïcidaal","suïcidale gedachten","zelfmoord","zelfmoordgedachten"],
"P77.00":["zelfmoordpoging","tentamen suicidii"],
"K75.00":["myocardinfarct","acuut myocardinfarct"],
"K77.00":["decompensatio cordis","hartdecompensatie","decompensatie"],
"K90.00":["cva","cerebrovasculair accident"],
"T90.00":["diabetes mellitus"],
"P70.01":["ziekte van alzheimer","morbus alzheimer"]
};
/* Lekensynoniemen-uitbreiding (2026-12-08): extra veelgetypte leken-/vaktermen voor
 * reeds bestaande ICPC-codes. Alleen onmiskenbare termen; korte dubbelzinnige
 * afkortingen bewust weggelaten. Wordt samengevoegd via maps=[SYN,SYNX,SYN3]. */
var SYN3={
"L91.00":["heupartrose","knieartrose","artrose heup","artrose knie","versleten heup","versleten knie","slijtage heup","slijtage knie","gewrichtsslijtage"],
"D92.00":["divertikels","divertikel","divertikulitis","uitstulpingen darm"],
"D94.02":["ziekte van crohn","crohn","morbus crohn"],
"D94.01":["colitis ulcerosa","chronische darmontsteking"],
"D05.00":["anale jeuk","jeukende anus","jeuk rond de anus"],
"D95.01":["kloofje anus","anale kloof","scheurtje anus","fissuur anus"],
"D22.00":["aarsmaden","wormen","maden","oxyuren","spoelwormen"],
"D84.03":["refluxoesofagitis","slokdarmontsteking door maagzuur","reflux met ontsteking"],
"H82.01":["ziekte van meniere","meniere","syndroom van meniere"],
"L79.01":["whiplash","whiplashtrauma","zweepslagletsel nek"],
"L83.01":["nekhernia","hernia in de nek","cervicale hernia"],
"L87.00":["ganglion","peesganglion","overbeen","peescyste"],
"L95.00":["osteoporose","botontkalking","broze botten","botverlies"],
"L96.01":["meniscusscheur","gescheurde meniscus","meniscus","meniscusletsel"],
"L98.03":["hallux valgus","knobbel grote teen","scheve grote teen"],
"L98.04":["hamerteen","klauwteen","kromme teen"],
"N93.00":["carpaal tunnel syndroom","carpaletunnelsyndroom","cts","beklemde polszenuw"],
"N04.00":["rusteloze benen","restless legs","onrustige benen"],
"N79.00":["hersenschudding","commotio","commotio cerebri"],
"N91.00":["aangezichtsverlamming","bell","bellse parese","facialisparese","halfzijdige gezichtsverlamming"],
"N92.00":["aangezichtspijn","trigeminusneuralgie","zenuwpijn in het gezicht"],
"N17.01":["draaiduizeligheid","draaierig","alsof alles draait"],
"S94.01":["ingegroeide teennagel","ingroeiende nagel","ingegroeide nagel"],
"S97.01":["open been","beenzweer","ulcus cruris"],
"S97.03":["diabetische voet","diabetisch voetulcus","suikervoet","voetwond bij suiker"],
"S93.01":["atheroomcyste","talgkliercyste","vetcyste","grutterszak"],
"S78.00":["lipoom","vetbult","vetknobbel","vetbobbel"],
"S99.02":["ouderdomswrat","seborroische wrat","verruca seborroica"],
"S99.11":["actinische keratose","zonlichtbeschadiging huid","zonnevlek ruw"],
"S99.04":["vitiligo","witte vlekken op de huid","pigmentverlies"],
"S88.01":["contacteczeem","contactallergie van de huid"],
"S88.04":["zonneallergie","zonne-eczeem","fotodermatose","zonne-uitslag"],
"S90.00":["pityriasis rosea","roos van gibert"],
"S92.02":["hidradenitis","acne inversa","ontstoken zweetklieren"],
"S21.01":["droge huid","schilferende huid","xerosis"],
"S85.00":["pilonidale cyste","haarnestcyste","sinus pilonidalis","stuitfistel"],
"S70.02":["postherpetische neuralgie","zenuwpijn na gordelroos"],
"F70.00":["bindvliesontsteking","conjunctivitis","ontstoken bindvlies"],
"F84.00":["maculadegeneratie","leeftijdsgebonden maculadegeneratie"],
"K92.01":["etalagebenen","claudicatio","claudicatio intermittens","etalageziekte"],
"L92.00":["frozen shoulder","bevroren schouder","phs"],
"L99.03":["dupuytren","ziekte van dupuytren","kromtrekkende vingers"],
"L99.07":["patellofemoraal syndroom","voorste kniepijn","pijn achter de knieschijf"],
"L99.06":["syndroom van tietze","tietze","pijnlijke ribaanhechting"],
"L99.04":["trigger finger","hokkende vinger","springvinger"],
"L99.02":["peesschedeontsteking","de quervain","tendovaginitis"],
"L88.02":["ziekte van bechterew","bechterew","spondylitis ankylopoetica"],
"L17.01":["metatarsalgie","pijn in de voorvoet"],
"N05.00":["tintelende vingers","tintelingen","slapende handen","doof gevoel vingers"],
"A75.00":["ziekte van pfeiffer","pfeiffer","klierkoorts","mononucleosis"],
"R83.03":["covid","corona","coronavirus","covid-19","sars-cov-2"],
"R83.04":["long covid","langdurige covid","post-covid"],
"A76.03":["hand-voet-mondziekte","handvoetmondziekte"],
"P02.01":["ptss","posttraumatische stressstoornis","posttraumatische stress"],
"P79.02":["dwang","dwangstoornis","dwangneurose","ocd","obsessieve compulsieve stoornis"],
"P99.01":["autisme","autismespectrumstoornis","ass","asperger"],
"T06.00":["eetstoornis","boulimie","boulimia nervosa","vreetbuien"],
"T06.01":["anorexia","anorexia nervosa","magerzucht"],
"P15.01":["alcoholisme","alcoholverslaving","drankprobleem"],
"Y73.00":["prostaatontsteking","prostatitis"],
"Y74.02":["bijbalontsteking","epididymitis"],
"Y99.01":["zaadbaltorsie","torsio testis","gedraaide zaadbal","gedraaide testikel"],
"W10.00":["morning-afterpil","morning after pil","noodpil","morgen-na-pil"],
"L74.02":["gebroken teen","teen gebroken","teenbreuk"],
"R99.02":["neuspoliep","poliep in de neus"],
"R99.01":["scheef neustussenschot","neusschotverkromming","septumdeviatie"]
};
// diacritics weghalen (ï->i, ë->e, é->e ...) zodat zoeken zonder puntjes ook werkt
function fold(s){s=String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();/* medische spellingvarianten canoniek maken (Grieks/Latijn <-> NL fonetisch): faryngitis==pharyngitis, trombose==thrombose, rinitis==rhinitis, anemie==anaemie, kyste==cyste, enz. */s=s.replace(/sch/g,"\u0001").replace(/ch/g,"\u0002");s=s.replace(/ph/g,"f").replace(/rh/g,"r").replace(/th/g,"t").replace(/ae/g,"e").replace(/y/g,"i").replace(/c/g,"k").replace(/kk/g,"k");s=s.replace(/\u0002/g,"ch").replace(/\u0001/g,"sch");return s;}
var PRIMF={};for(var _pk in PRIM)PRIMF[fold(_pk)]=PRIM[_pk];
/* STEM: concept-stam die als deelstring in een SAMENGESTELDE zoekterm mag voorkomen (bv. achillespeestendinopathie bevat "tendin" -> Tendovaginitis/tendinitis). Uitbreidbaar. */
var STEM={"tendin":"L99.02"};var STEMF={};for(var _sk in STEM)STEMF[fold(_sk)]=STEM[_sk];
(function(){var byc={},maps=[SYN,SYNX,SYN3];for(var i=0;i<ICPC.length;i++)byc[ICPC[i].code]=ICPC[i];for(var m=0;m<maps.length;m++)for(var c in maps[m]){var it=byc[c];if(it)it.syn=(it.syn||[]).concat(maps[m][c]);}for(var j=0;j<ICPC.length;j++){var x=ICPC[j];x.tf=fold(x.titel.toLowerCase());x.sf=(x.syn||[]).map(fold);}})();
window.MiraICPC={list:ICPC,
 search:function(q,max){q=fold((q||"").trim().toLowerCase());if(q.length<1)return[];max=max||8;var stemCode="";for(var _k in STEMF){if(q.indexOf(_k)>=0){stemCode=STEMF[_k];break;}}var toks=q.split(/\s+/).filter(function(t){return t.length>0;}),multi=toks.length>1,qesc=q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),qre=new RegExp("(^|[^a-zà-ÿ])"+qesc+"([^a-zà-ÿ]|$)");var o=[];for(var i=0;i<ICPC.length;i++){var it=ICPC[i],sc=0,code=it.code.toLowerCase(),tit=it.tf;if(code===q)sc=100;else if(code.indexOf(q)===0)sc=92;else if(tit===q)sc=86;else if(tit.indexOf(q)===0)sc=80;else if(qre.test(tit))sc=76;else if(tit.indexOf(q)!==-1)sc=58;if(sc===0&&!multi&&it.sf){for(var s=0;s<it.sf.length;s++){var sy=it.sf[s];if(sy===q)sc=Math.max(sc,64);else if(sy.indexOf(q)===0)sc=Math.max(sc,60);else if(sy.indexOf(q)!==-1)sc=Math.max(sc,50);}}if(sc===0&&multi){var allT=true;for(var t=0;t<toks.length;t++){if(tit.indexOf(toks[t])===-1){allT=false;break;}}if(allT)sc=68;else{var hay=tit+" "+(it.sf?it.sf.join(" "):"");var allH=true;for(var u=0;u<toks.length;u++){if(hay.indexOf(toks[u])===-1){allH=false;break;}}if(allH)sc=62;}}if(stemCode&&it.code===stemCode)sc=Math.max(sc,78);if(sc>0&&PRIMF[q]===it.code)sc=90;if(sc>0)o.push({it:it,sc:sc});}o.sort(function(a,b){return b.sc-a.sc||a.it.code.localeCompare(b.it.code);});return o.slice(0,max).map(function(x){return x.it;});},
 byCode:function(code){code=(code||"").trim().toUpperCase();for(var i=0;i<ICPC.length;i++)if(ICPC[i].code===code)return ICPC[i];return null;}};})();
/* 2) menu-iconen */
/* Mira Infused - dossiermenu-iconen  (Healthicons, CC0/MIT)
   Werkt als WebView2-injectie EN in de demo. Matcht menu-items op zichtbare tekst.
   Pas SELECTORS aan op de echte DOM (af te lezen via WebView2 DevTools). */
(function(){
  var ICONS = {"allergie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMxIDI1LjczMVY5YTIgMiAwIDEgMC00IDB2MTRoLTJWNmEyIDIgMCAxIDAtNCAwdjE3aC0yVjlhMiAyIDAgMSAwLTQgMHYxNi4xMTFoLTJWMTVhMiAyIDAgMSAwLTQgMHYxN2MwIDYuNjI3IDUuMzczIDEyIDEyIDEyaDEuNDIyYTEyIDEyIDAgMCAwIDEwLjU1My02LjI4N2w2LjkzOC0xMi44MTZhMi41NTIgMi41NTIgMCAwIDAtNC4zNi0yLjY0MkwzMi44MyAyNi4yOWMtLjU1Mi44MTctMS44MjkuNDI3LTEuODI5LS41Nm0tMTIuOTc3IDQuMjUyYTEgMSAwIDEgMC0uMDAyLTJhMSAxIDAgMCAwIC4wMDIgMm01IC45OTZhMSAxIDAgMSAwIDAtMmExIDEgMCAwIDAgMCAybS0xLjk5NyAzLjAwMmExIDEgMCAxIDEtMiAuMDAyYTEgMSAwIDAgMSAyLS4wMDJtNC0uMDAzYTEgMSAwIDEgMC0uMDAxLTJhMSAxIDAgMCAwIC4wMDEgMm0zLjAwMyAyLjk5N2ExIDEgMCAxIDEtMiAuMDAyYTEgMSAwIDAgMSAyLS4wMDJtLjk5Ni00YTEgMSAwIDEgMC0uMDAxLTJhMSAxIDAgMCAwIC4wMDEgMm0tNS45OTYgNS4wMDRhMSAxIDAgMSAxLTIgLjAwMmExIDEgMCAwIDEgMi0uMDAybS02IC4wMDVhMSAxIDAgMSAwLS4wMDEtMmExIDEgMCAwIDAgLjAwMSAybS0xLjAwNC00Ljk5OWExIDEgMCAxIDEtMiAuMDAyYTEgMSAwIDAgMSAyLS4wMDIiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==", "contactmomenten": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0yMS45MzUgMTAuNzIzYTQuMDAxIDQuMDAxIDAgMSAxLTcuODYtMS40OTRjMS41MjUuOTI2IDIuODU0IDEuNDQ4IDQuMjM5IDEuNjM4YzEuMTc2LjE2IDIuMzQuMDc0IDMuNjItLjE0NG0tNi45ODgtMy4zMDZhNC4wMDIgNC4wMDIgMCAwIDEgNi44NDUgMS4zMDFjLTEuMjYyLjIyNS0yLjI1MS4yOTgtMy4yMDYuMTY3Yy0xLjA4LS4xNDgtMi4xOTItLjU2OC0zLjY0LTEuNDY4TTE0LjUgMTVjLTIuNzM2IDAtNC45MDIgMS42Ny02LjI5MSAzLjY5QzYuODEgMjAuNzI3IDYgMjMuMzY4IDYgMjUuOTczYzAgMS4zOTEuNjQ1IDMuMDA1IDEuMSA0LjAyQTI1IDI1IDAgMCAwIDggMzEuNzlWNDBhMiAyIDAgMSAwIDQgMFYyOC41NDRjLjI5Mi0yLjQwOC45NzgtNC41OSAxLjc2My02LjM3NGwuNjU3IDIuNTU3YTIgMiAwIDAgMCAxLjkzNyAxLjUwMkgyMS41YTIgMiAwIDEgMCAwLTRoLTMuNTkybC0xLjQ3LTUuNzI3QTIgMiAwIDAgMCAxNC41IDE1TTM3IDE4YTQgNCAwIDEgMCAwLThhNCA0IDAgMCAwIDAgOCIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMxLjIyMiAxOC4wNDVhMiAyIDAgMCAxIDIuMjQ1IDEuMTM1bDIuNjQ4IDUuODg3SDQwYTIgMiAwIDEgMSAwIDRoLTUuMTc5YTIgMiAwIDAgMS0xLjgyNC0xLjE4TDMxLjU2MyAyNC43Yy0uNDU3Ljg0Mi0uNzU4IDEuNjE3LS45NDkgMi40MjJjLS4yLjg0NC0uMjg4IDEuNzY1LS4yNzIgMi44ODdjLjMyMy4xMzUuNjgxLjI3IDEuMDY0LjQwMmMuODg0LjMwNCAxLjc5My41NTggMi41MzYuNzU3bC4zNy4wOTloLjAwMWwuNTg3LjE1OGE5IDkgMCAwIDEgLjM3Ny4xMTFsLjAwOS4wMDNjLjA2MS4wMi4zMjguMTAzLjU3NS4yNTRjLjMyMi4xOTUuNTQ2LjQ2My41OTIuNTE3bC4wMDYuMDA3Yy4wOTMuMTEuMTg2LjIzLjI3LjM0NWMuMTczLjIzMS4zNzcuNTI2LjU5MS44NDVjLjQzNC42NDQuOTYzIDEuNDY3IDEuNDcxIDIuMjY4YTI3NSAyNzUgMCAwIDEgMS44MTcgMi45MDdsLjE2OC4yNzJMMzkuMDcgNDBsMS43MDUtMS4wNDdhMiAyIDAgMCAxLTMuNDEgMi4wOTNsLS4xNjItLjI2NWEzMDAgMzAwIDAgMCAwLTEuNzktMi44NjVBMTAzIDEwMyAwIDAgMCAzNCAzNS43MzlxLS4yMDEtLjMtLjM1LS41MWwtLjMzNC0uMDg5bC0uNDExLS4xMWE0MyA0MyAwIDAgMS0yLjgwMy0uODM4TDMwIDM0LjE1NlY0MmgtMnYtN0gxN3Y3aC0yVjMyaDExLjAzM2E0IDQgMCAwIDEtLjI1Ny0uMjg0Yy0uMzk3LS40ODItLjc3Ni0xLjE3Ni0uNzc2LTIuMDVjMC00LjcwMiAxLjI2OC03LjYyMSAyLjgxMy05LjM5NmE3LjYgNy42IDAgMCAxIDIuMTczLTEuNzQ4Yy4zMTMtLjE2NS41ODctLjI3Ny43OTktLjM1YTQgNCAwIDAgMSAuNDA2LS4xMmwuMDE2LS4wMDRsLjAwOC0uMDAyaC4wMDNzLjAwNC0uMDAxLjQyNSAxLjk1NHptMi44NjcgMTcuMzFsLS4wMzQtLjAxMXptLS42NjMtLjQzbC0uMDEtLjAxMnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0yMy41IDEyYy44MjggMCAxLjUtMS4xMiAxLjUtMi41UzI0LjMyOCA3IDIzLjUgN1MyMiA4LjEyIDIyIDkuNXMuNjcyIDIuNSAxLjUgMi41Ii8+PC9nPjwvc3ZnPg==", "correspondentie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEwIDd2MzBhMyAzIDAgMCAwIDMgM2gxM3YtMy41MzVhNCA0IDAgMSAxIDQgMFY0MGg1YTMgMyAwIDAgMCAzLTNWN2EzIDMgMCAwIDAtMy0zSDEzYTMgMyAwIDAgMC0zIDNtMTggMjhhMiAyIDAgMSAwIDAtNGEyIDIgMCAwIDAgMCA0TTE4IDExYTEgMSAwIDAgMSAxLTFoMTBhMSAxIDAgMSAxIDAgMkgxOWExIDEgMCAwIDEtMS0xbS0zIDVhMSAxIDAgMSAwIDAgMmgxOGExIDEgMCAxIDAgMC0yem0tMSA1YTEgMSAwIDAgMSAxLTFoMThhMSAxIDAgMSAxIDAgMkgxNWExIDEgMCAwIDEtMS0xbTEgM2ExIDEgMCAxIDAgMCAyaDE4YTEgMSAwIDEgMCAwLTJ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMjYgNDR2LTRoNHY0bC0yLTEuNXoiLz48L2c+PC9zdmc+", "diagnostiek": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTkgNmEzIDMgMCAwIDAtMyAzdjMwYTMgMyAwIDAgMCAzIDNoMzBhMyAzIDAgMCAwIDMtM1Y5YTMgMyAwIDAgMC0zLTN6bTI3IDVjMCAyLjY4OS0xLjcxOCA0LjE1OC00IDUuNjc5Yy0xLjI1Ny0uODM4LTIuMzQzLTEuNjYtMy4wNjUtMi42NzlIMzNhMSAxIDAgMSAwIDAtMmgtNC45MTRBNS42IDUuNiAwIDAgMSAyOCAxMWgtMmMwIDMuNDExIDIuMDc3IDUuMzgxIDQuMTg4IDYuODY1Yy0uODMxLjU1OC0xLjY1NyAxLjE2My0yLjMzOCAxLjg1NkMyNi43NzggMjAuODEgMjYgMjIuMTc0IDI2IDI0cy43NzggMy4xOSAxLjg1IDQuMjhjLjY4MS42OTIgMS41MDcgMS4yOTcgMi4zMzggMS44NTVDMjguMDc4IDMxLjYxOSAyNiAzMy41ODkgMjYgMzdoMmMwLTIuNjg5IDEuNzE4LTQuMTU4IDQtNS42NzhjMS4yNTcuODM3IDIuMzQzIDEuNjU5IDMuMDY1IDIuNjc4SDMxYTEgMSAwIDEgMCAwIDJoNC45MTRxLjA4NS40Ny4wODYgMWgyYzAtMy40MTEtMi4wNzctNS4zODEtNC4xODgtNi44NjVjLjgzMS0uNTU4IDEuNjU3LTEuMTYzIDIuMzM4LTEuODU2QzM3LjIyMiAyNy4xOSAzOCAyNS44MjYgMzggMjRzLS43NzgtMy4xOS0xLjg1LTQuMjhjLS42ODEtLjY5Mi0xLjUwNy0xLjI5Ny0yLjMzOC0xLjg1NUMzNS45MjIgMTYuMzgxIDM4IDE0LjQxMSAzOCAxMXptLTYuNiAxMGMuNzA0LS42ODIgMS41OTYtMS4yOCAyLjYtMS45MzNjMS4wMDQuNjUzIDEuODk3IDEuMjUxIDIuNiAxLjkzM3ptLTEuMjcyIDJRMjggMjMuNDY0IDI4IDI0cS4wMDEuNTM2LjEyOCAxaDcuNzQ0cS4xMjctLjQ2NC4xMjgtMXEtLjAwMS0uNTM2LS4xMjgtMXpNMzIgMjguOTMzYy0xLjAwNC0uNjUzLTEuODk2LTEuMjUxLTIuNi0xLjkzM2g1LjJjLS43MDMuNjgyLTEuNTk2IDEuMjgtMi42IDEuOTMzTTEzIDE3YTEgMSAwIDAgMSAxLTFoN2ExIDEgMCAwIDEgMSAxdjJhMSAxIDAgMCAxLTEgMWgtMXY0LjA0OGw0LjIzMSA2Ljg1YzEuNjQ2IDIuNjY1LS4yNyA2LjEwMi0zLjQwMyA2LjEwMmgtNi42NTZjLTMuMTMyIDAtNS4wNS0zLjQzNy0zLjQwMy02LjEwMkwxNSAyNC4wNDhWMjBoLTFhMSAxIDAgMCAxLTEtMXoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==", "documenten": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE2IDVoMTNsOSA5djIzYTIgMiAwIDAgMS0yIDJIMTZhMiAyIDAgMCAxLTItMlY3YTIgMiAwIDAgMSAyLTJtMTkgOWwtNi02djVhMSAxIDAgMCAwIDEgMXptLTIuMjkzIDcuMjkzYTEgMSAwIDAgMSAwIDEuNDE0TDI0IDMxLjQxNGwtNC43MDctNC43MDdhMSAxIDAgMCAxIDEuNDE0LTEuNDE0TDI0IDI4LjU4Nmw3LjI5My03LjI5M2ExIDEgMCAwIDEgMS40MTQgMCIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEyIDExaC0ydjI3YTUgNSAwIDAgMCA1IDVoMTl2LTJIMTVhMyAzIDAgMCAxLTMtM3oiLz48L2c+PC9zdmc+", "episodes": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGQ9Ik0xMiAxMGEyIDIgMCAxIDAtMS43MzItM0gxMGEzIDMgMCAwIDAtMyAzdjljLS41NTIgMC0xLjAwNS40NDktLjk1NS45OTlBMTEgMTEgMCAwIDAgMTQgMjkuNTgzVjMyYzAgMS4zMDYuODM1IDIuNDE4IDIgMi44M2E3LjI1IDcuMjUgMCAwIDAgMTQuNS0uMDh2LTRhMy43NSAzLjc1IDAgMSAxIDcuNSAwdjIuNDJhMy4wMDEgMy4wMDEgMCAxIDAgMiAwdi0yLjQyYTUuNzUgNS43NSAwIDAgMC0xMS41IDB2NGE1LjI1IDUuMjUgMCAwIDEtMTAuNS4wOEEzIDMgMCAwIDAgMjAgMzJ2LTIuNDE3YTExIDExIDAgMCAwIDcuOTU1LTkuNTg0Yy4wNS0uNTUtLjQwMy0uOTk5LS45NTUtLjk5OXYtOWEzIDMgMCAwIDAtMy0zaC0uMjY4QTIgMiAwIDAgMCAyMCA4YTIgMiAwIDAgMCAzLjczMiAxSDI0YTEgMSAwIDAgMSAxIDF2OWguMjFjLS41NTMgMC0uOTkzLjQ1LTEuMDcuOTk3YTcuMjEgNy4yMSAwIDAgMS0xNC4yOCAwQzkuNzgzIDE5LjQ1IDkuMzQzIDE5IDguNzkgMTlIOXYtOWExIDEgMCAwIDEgMS0xaC4yNjhBMiAyIDAgMCAwIDEyIDEwIi8+PC9zdmc+", "hart": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGQ9Ik05IDE5LjAzNUM5IDEzLjMwOSAxMi44MTIgOCAxOC4wMzEgOGMzLjYyMiAwIDYuMzEgMi4zODIgNy45NjkgNS43NjFDMjcuNjU5IDEwLjM4MiAzMC4zNDcgOCAzMy45NjkgOEMzOS4xODkgOCA0MyAxMy4zMSA0MyAxOS4wMzVDNDMgMzEuMjg5IDI2IDQwIDI2IDQwcy0xMS40NTEtNS41MTMtMTUuNTU3LTE0LjU1NmgxMC4xNDJsMS42MTItMi44NjVsMS44ODMgNi41OWw0LjQxLTUuNjY5SDM0di0yaC02LjQ5bC0yLjU5IDMuMzNsLTIuMTE3LTcuNDA5bC0zLjM4OCA2LjAyM0g5LjY4cS4zMiAxLjAyOC43NjMgMkg2di0yaDMuNjhhMTQuOCAxNC44IDAgMCAxLS42OC00LjQxIi8+PC9zdmc+", "journaal": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTI2IDZhMSAxIDAgMCAxIDEgMXYzYTEgMSAwIDEgMCAyIDBWOGgxYTMgMyAwIDAgMSAzIDN2MjRhMyAzIDAgMCAxLTMgM0gxM2EzIDMgMCAwIDEtMy0zVjExYTMgMyAwIDAgMSAzLTNoMlY3YTEgMSAwIDEgMSAyIDB2M2ExIDEgMCAxIDAgMiAwVjhoNlY3YTEgMSAwIDAgMSAxLTFNMTUgMThhMSAxIDAgMSAwIDAgMmgxM2ExIDEgMCAxIDAgMC0yem0tMSA2YTEgMSAwIDAgMSAxLTFoN2ExIDEgMCAxIDEgMCAyaC03YTEgMSAwIDAgMS0xLTFtMSA0YTEgMSAwIDEgMCAwIDJoMTFhMSAxIDAgMSAwIDAtMnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMyA0MmE3IDcgMCAwIDEtNy03VjEwaDJ2MjVhNSA1IDAgMCAwIDUgNWgxN3Yyem0yMy0yOWEzIDMgMCAxIDEgNiAwdjNoLTZ6bTAgMjBWMThoNnYxNWwtMyA0eiIvPjwvZz48L3N2Zz4=", "ketenzorg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGQ9Ik0yNCAxMi4wNDJBNi4wNCA2LjA0IDAgMCAwIDE3Ljk1OCA2aC01LjkxNmE2LjA0MiA2LjA0MiAwIDEgMCAwIDEyLjA4M0gxMy4yVjIxUzI0IDE5LjU0MiAyNCAxMi4wNDJNMTguNSAyOGMwIDIuMjEtMS43OSA0LTQgNHMtNC0xLjc5LTQtNHMxLjc5LTQgNC00czQgMS43OSA0IDRtLTQgNkMxMS42NjMgMzQgNiAzNS40MyA2IDM4LjI2N1Y0MmgxN3YtMy43MzNDMjMgMzUuNDI5IDE3LjMzNyAzNCAxNC41IDM0bTE5LTJjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTRzLTQgMS43OS00IDRzMS43OSA0IDQgNG0wIDJjLTIuODM3IDAtOC41IDEuNDMtOC41IDQuMjY3VjQyaDE3di0zLjczM0M0MiAzNS40MjkgMzYuMzM3IDM0IDMzLjUgMzRNMzIuMDQyIDdBNi4wNCA2LjA0IDAgMCAwIDI2IDEzLjA0MmMwIDcuNSA5LjYgOC45NTggOS42IDguOTU4di0yLjkxN2guMzU4YTYuMDQyIDYuMDQyIDAgMSAwIDAtMTIuMDgzeiIvPjwvc3ZnPg==", "lab": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNyAyYTEgMSAwIDAgMCAwIDJoLjV2MTQuNWE0LjUgNC41IDAgMCAwIDkgMFY0aC41YTEgMSAwIDAgMCAwLTJ6bTEuNyAyLjJ2OC4zaDYuNlY0LjJ6Ii8+PC9zdmc+", "medicatie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQyIDE0YTggOCAwIDEgMS0xNiAwYTggOCAwIDAgMSAxNiAwbS0zLjcxOC45ODVhMSAxIDAgMCAxLTEuMTk4Ljc1bC02LjYxNi0xLjUyYTEgMSAwIDAgMSAuNDQ4LTEuOTVsNi42MTYgMS41MjFhMSAxIDAgMCAxIC43NSAxLjE5OSIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE2Ljc3OCA5LjI0NWMtLjY0Ny0xLjUzMi0yLjgxMy0xLjY4Ni0zLjY4Mi0uMjYzTDYuMjkyIDIwLjExNWMtLjc4NSAxLjI4NC4wOTIgMi45MjQgMS42MjMgMy4wMzNsMTEuODY2Ljg0NmMxLjUzLjExIDIuNjQ0LTEuMzg4IDIuMDYtMi43N3oiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zNS4zODUgMzYuMzZhNiA2IDAgMCAwLTUuMDcxLTEwLjg3NmwtMTAuODc2IDUuMDdhNiA2IDAgMSAwIDUuMDcxIDEwLjg3N3ptLTUuNDQyLjMzbDQuNTk3LTIuMTQzYTQgNCAwIDAgMC0zLjM4MS03LjI1bC00LjU5NyAyLjE0M3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=", "meetwaarden": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik02IDE4LjcyNEM2IDEyLjY0MSAxMC4wMzYgNyAxNS41NjMgN2MzLjgzNSAwIDYuNjggMi41MyA4LjQzNyA2LjEyMUMyNS43NTYgOS41MzEgMjguNjAyIDcgMzIuNDM4IDdDMzcuOTY1IDcgNDIgMTIuNjQyIDQyIDE4LjcyNGExNC41IDE0LjUgMCAwIDEtLjM1IDMuMTU1QTEwLjQ4IDEwLjQ4IDAgMCAwIDMzLjUgMThDMjcuNzAxIDE4IDIzIDIyLjcwMSAyMyAyOC41YTEwLjUgMTAuNSAwIDAgMCA1LjkxMiA5LjQ0N0MyNi4xMjMgMzkuOTA4IDI0IDQxIDI0IDQxUzYgMzIuMzA0IDYgMTguNzI0Ii8+PHBhdGggZD0iTTM2IDI5YTIgMiAwIDEgMS0zLjk3LS4zNDhsLTIuNDItMi40MmwxLjQxNS0xLjQxNGwyLjI5OSAyLjNRMzMuNjQzIDI3IDM0IDI3YTIgMiAwIDAgMSAyIDIiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00MiAyOC41YTguNSA4LjUgMCAxIDEtMTcgMGE4LjUgOC41IDAgMCAxIDE3IDBtLTIgMGE2LjUgNi41IDAgMSAxLTEzIDBhNi41IDYuNSAwIDAgMSAxMyAwIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+", "probleemlijst": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTYgOWEzIDMgMCAwIDEgMy0zaDMwYTMgMyAwIDAgMSAzIDN2MzBhMyAzIDAgMCAxLTMgM0g5YTMgMyAwIDAgMS0zLTN6bTEzIDNoLTNhMiAyIDAgMCAwLTIgMnYyMmEyIDIgMCAwIDAgMiAyaDE2YTIgMiAwIDAgMCAyLTJWMTRhMiAyIDAgMCAwLTItMmgtM2EyIDIgMCAwIDAtMi0yaC02YTIgMiAwIDAgMC0yIDJtMy4wNjQgMjIuNjQ5TDI0LjU1NyAyOEgyMWExIDEgMCAwIDEgMC0yaDEwLjMwMWExIDEgMCAxIDEgMCAyaC0yLjg1OGwyLjQ5MyA2LjY0OWExIDEgMCAxIDEtMS44NzIuNzAybC0xLjI1OS0zLjM1NWgtMi42MWwtMS4yNTkgMy4zNTVhMSAxIDAgMSAxLTEuODcyLS43MDJNMTcgMTkuMjRoMTR2LTJIMTd6bTUgNC4xNmgtNXYtMmg1em00LjUgMS42YTIgMiAwIDEgMCAwLTRhMiAyIDAgMCAwIDAgNE0yMSAxMmg2djJoLTZ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=", "vaccinaties": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxwYXRoIGZpbGw9IiMxMjNhNWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTYuODE4IDEyLjg2NEExLjE1NyAxLjE1NyAwIDEgMCA4LjQ1NSAxNC41bC44MTgtLjgxOWw0LjA5IDQuMDlsLTMuMjcyIDMuMjc0YTEuMTU3IDEuMTU3IDAgMCAwIDEuNjM2IDEuNjM2bDEuNjM2LTEuNjM2TDE2LjMxOCAyNEg4LjM3NGMtLjYzIDAtMS4yMzMuMjUzLTEuNjc5LjcwM0EyLjQgMi40IDAgMCAwIDYgMjYuNHYzLjU5OGExMi4zNSAxMi4zNSAwIDAgMCAyLjY2IDcuNjlBMTIuMTIgMTIuMTIgMCAwIDAgMTUuNSA0MmExMi4xMiAxMi4xMiAwIDAgMCA2Ljg0LTQuMzFhMTIuMyAxMi4zIDAgMCAwIDIuNDIyLTUuMjQ2bDIuNTEgMi41MWE1Ljc5IDUuNzkgMCAwIDAgNi4yMDYgMS4yOTdsMS4xNTggMS4xNTlhMi4zMSAyLjMxIDAgMCAwIDIuMjM2LjU5OWwyLjY3MyAyLjY3M2ExLjE1NyAxLjE1NyAwIDEgMCAxLjYzNy0xLjYzN2wtMi42NzQtMi42NzNhMi4zMSAyLjMxIDAgMCAwLS42LTIuMjM1bC0xLjE1OC0xLjE1OWE1LjggNS44IDAgMCAwIC4zNTItMi44NWE1Ljc2IDUuNzYgMCAwIDAtMS42NDctMy4zNTVsLTEzLjkxLTEzLjkxbDEuNjM3LTEuNjM3YTEuMTU3IDEuMTU3IDAgMCAwLTEuNjM3LTEuNjM2bC0zLjI3MiAzLjI3M2wtNC4wOS00LjA5bC44MTctLjgxOGExLjE1NyAxLjE1NyAwIDAgMC0xLjYzNi0xLjYzN3pNMjYuNTQ3IDMxLjRsNS4zNTMtNS4zNTNsLTExLjc3LTExLjc3bC01LjM1MyA1LjM1NEwxOS4xNDcgMjRoMy40NzljLjYzIDAgMS4yMzMuMjUzIDEuNjc4LjcwM2MuNDQ2LjQ1LjY5NiAxLjA2LjY5NiAxLjY5N3YzLjQ1NHptLTkuNjg5LTE3LjEyM2wtNC4wOS00LjA5bC0yLjA4IDIuMDhsNC4wOSA0LjA5em0xOC44MTMgMjAuNDVhNiA2IDAgMCAxLS40NDUuNDQ0bC44MjQuODI0YS4zMTQuMzE0IDAgMSAwIC40NDUtLjQ0NHptLTIuMTM1LTcuMDQ0bC41MDQuNTA0YTMuNzcgMy43NyAwIDAgMSAxLjA5NSAzLjAwOGEzLjggMy44IDAgMCAxLS4yNDcgMS4wNTRsLTIuMTQgMi4xMzlhMy43OSAzLjc5IDAgMCAxLTQuMDYxLS44NDdsLS41MDQtLjUwNHpNMTcgMjlhMSAxIDAgMSAwLTIgMHYyaC0yYTEgMSAwIDEgMCAwIDJoMnYyYTEgMSAwIDAgMCAyIDB2LTJoMmExIDEgMCAwIDAgMC0yaC0yeiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+", "verrichtingen": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxnIGZpbGw9IiMxMjNhNWUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNNi44MTggMTMuMzY0QTEuMTU3IDEuMTU3IDAgMCAwIDguNDU1IDE1bC44MTgtLjgxOGw0LjA5IDQuMDlsLTMuMjcyIDMuMjczYTEuMTU3IDEuMTU3IDAgMSAwIDEuNjM2IDEuNjM2bDEuNjM2LTEuNjM2bDEzLjkxIDEzLjkxYTUuNzkgNS43OSAwIDAgMCA2LjIwNCAxLjI5NmwxLjE2IDEuMTU5YTIuMzEgMi4zMSAwIDAgMCAyLjIzNS41OTlsMi42NzMgMi42NzNhMS4xNTcgMS4xNTcgMCAxIDAgMS42MzctMS42MzZsLTIuNjc0LTIuNjc0YTIuMzEgMi4zMSAwIDAgMC0uNi0yLjIzNWwtMS4xNTgtMS4xNTlhNS43OSA1Ljc5IDAgMCAwLTEuMjk1LTYuMjA1bC0xMy45MS0xMy45MWwxLjYzNy0xLjYzNmExLjE1NyAxLjE1NyAwIDEgMC0xLjYzNy0xLjYzN2wtMy4yNzIgMy4yNzNsLTQuMDktNC4wOWwuODE3LS44MThhMS4xNTcgMS4xNTcgMCAxIDAtMS42MzYtMS42Mzd6bTEwLjA0IDEuNDEzbC00LjA5LTQuMDlsLTIuMDggMi4wOGw0LjA5IDQuMDl6bTMuMjczIDBsLTUuMzU0IDUuMzU0bDQuNDA2IDQuNDA2bDUuMzU0LTUuMzUzem0uNjg5IDExLjM5N2wyLjQ1NCAyLjQ1NGwxLjYzNyAxLjYzN2wxLjYzNiAxLjYzNmwxLjYzNiAxLjYzNmwuNTA0LjUwNGEzLjc5IDMuNzkgMCAwIDAgNC4wNjIuODQ3bDIuMTM5LTIuMTM5YTMuNzkgMy43OSAwIDAgMC0uODQ4LTQuMDYybC03Ljg2Ny03Ljg2N3ptMTUuNzAyIDkuOTA5bC0uMDI3LS4wMzJsLS44MjQtLjgyNGE2IDYgMCAwIDEtLjQ0NS40NDRsLjgyNC44MjVxLjAxNS4wMTUuMDMyLjAyN2ExLjE2IDEuMTYgMCAwIDEgLjQ0LS40NCIvPjxwYXRoIGQ9Ik02LjgxOCAxMy4zNjRBMS4xNTcgMS4xNTcgMCAxIDAgOC40NTUgMTVsLjgxOC0uODE5bDQuMDkgNC4wOWwtMy4yNzIgMy4yNzRhMS4xNTcgMS4xNTcgMCAxIDAgMS42MzYgMS42MzZsMS42MzYtMS42MzZsMy45MjMgMy45MjNxLjI3OC4yNzcuNTgxLjUwOWwtLjAzNi4wMzZsNC4wMyA0LjAzbDMuMjcyLTMuMjc0YTEuMTU3IDEuMTU3IDAgMSAxIDEuNjM2IDEuNjM3bC0zLjI3MiAzLjI3M2wxLjYzNiAxLjYzNmwzLjI3My0zLjI3M2ExLjE1NyAxLjE1NyAwIDEgMSAxLjYzNiAxLjYzNmwtMy4yNzMgMy4yNzNsLjUwNC41MDRhNS43OSA1Ljc5IDAgMCAwIDYuMjA1IDEuMjk2bDEuMTU4IDEuMTU5YTIuMzEgMi4zMSAwIDAgMCAyLjIzNi41OTlsMi42NzMgMi42NzNhMS4xNTcgMS4xNTcgMCAwIDAgMS42MzctMS42MzdsLTIuNjc0LTIuNjczYTIuMzEgMi4zMSAwIDAgMC0uNi0yLjIzNWwtMS4xNTgtMS4xNTlhNS43OSA1Ljc5IDAgMCAwLTEuMjk2LTYuMjA1bC05LjQ0MS05LjQ0MmwtLjAzNi4wMzZhNiA2IDAgMCAwLS41MS0uNTgxbC0zLjkyMi0zLjkyM2wxLjYzNy0xLjYzN2ExLjE1NyAxLjE1NyAwIDEgMC0xLjYzNy0xLjYzNmwtMy4yNzIgMy4yNzNsLTQuMDktNC4wOWwuODE3LS44MThhMS4xNTcgMS4xNTcgMCAxIDAtMS42MzYtMS42Mzd6bTEwLjA0IDEuNDEzbC00LjA5LTQuMDlsLTIuMDggMi4wOGw0LjA5IDQuMDl6bTMuMjczIDBsMy45MjIgMy45MjNhNCA0IDAgMCAxIC40OS42bC01LjI0MiA1LjI0M2E0IDQgMCAwIDEtLjYwMS0uNDlsLTMuOTIzLTMuOTIyeiIvPjwvZz48L3N2Zz4="};
  // extra iconen voor de echte dossier-labels (Healthicons, CC0/MIT; fill #123a5e)
  Object.assign(ICONS, {"globe":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMS4zOSAzOS41MjVBMTkuOTIgMTkuOTIgMCAwIDAgMjQgNDRjMTEuMDQ2IDAgMjAtOC45NTQgMjAtMjBTMzUuMDQ2IDQgMjQgNFM0IDEyLjk1NCA0IDI0YTE5Ljk1IDE5Ljk1IDAgMCAwIDYuMzgyIDE0LjY0OGwuMy40MjhhMSAxIDAgMCAwIC40NzMuMzYzek00MiAyNC4xMzRhMSAxIDAgMCAwLS41LS4xMzRoLTcuODM0YTIuNzYgMi43NiAwIDAgMC0xLjcxMy41OTVhMi44IDIuOCAwIDAgMC0uOTgzIDEuNTI2di4wMDNsLS44ODkgMy42MTRhMi44NCAyLjg0IDAgMCAwIC41MDMgMi4zOTdhMi43NiAyLjc2IDAgMCAwIDIuMTkzIDEuMDg0aC40MzlsLjk4OCA1LjYxMUMzMS4zMDQgNDAuODMgMjcuNzkgNDIgMjQgNDJhMTcuOSAxNy45IDAgMCAxLTEwLjEwNC0zLjEwMmwxLjUzLTguNTg1aDEuMDA3YTMuNTUgMy41NSAwIDAgMCAyLjgxMi0xLjM3OGEzLjU5IDMuNTkgMCAwIDAgLjY1LTMuMDY3bC0xLjI4My01LjE2M2wtLjAwMS0uMDAzYTMuNTggMy41OCAwIDAgMC0xLjI2Ny0xLjk0OEEzLjU1IDMuNTUgMCAwIDAgMTUuMTQ5IDE4SDcuMDI0QzkuNDk1IDExLjAwOSAxNi4xNjMgNiAyNCA2YzEuMzQ0IDAgMi42NTQuMTQ3IDMuOTE1LjQyN2wtLjQzMyAxLjQxN2gtLjE5YTIuMjkzIDIuMjkzIDAgMCAwLTIuMjI0IDIuODQ0cS4wMjQuMDk3LjA2Ny4xODdsMi42MSA1LjUwNUEyLjI5IDIuMjkgMCAwIDAgMjkuOTM5IDE4aDExLjAzN0ExOCAxOCAwIDAgMSA0MiAyNHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==","note":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNiA2YTEgMSAwIDAgMSAxIDF2M2ExIDEgMCAxIDAgMiAwVjhoMWEzIDMgMCAwIDEgMyAzdjI0YTMgMyAwIDAgMS0zIDNIMTNhMyAzIDAgMCAxLTMtM1YxMWEzIDMgMCAwIDEgMy0zaDJWN2ExIDEgMCAxIDEgMiAwdjNhMSAxIDAgMSAwIDIgMFY4aDZWN2ExIDEgMCAwIDEgMS0xTTE1IDE4YTEgMSAwIDEgMCAwIDJoMTNhMSAxIDAgMSAwIDAtMnptLTEgNmExIDEgMCAwIDEgMS0xaDdhMSAxIDAgMSAxIDAgMmgtN2ExIDEgMCAwIDEtMS0xbTEgNGExIDEgMCAxIDAgMCAyaDExYTEgMSAwIDEgMCAwLTJ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTMgNDJhNyA3IDAgMCAxLTctN1YxMGgydjI1YTUgNSAwIDAgMCA1IDVoMTd2MnptMjMtMjlhMyAzIDAgMSAxIDYgMHYzaC02em0wIDIwVjE4aDZ2MTVsLTMgNHoiLz48L2c+PC9zdmc+","alert":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMy4xIDYuODQ5YTEgMSAwIDAgMSAxLjggMGwxNi40IDMzLjcxNEExIDEgMCAwIDEgNDAuNDAzIDQySDcuNTk5YTEgMSAwIDAgMS0uOS0xLjQzN3pNMjIgMjBhMiAyIDAgMSAxIDQgMHYxMGEyIDIgMCAxIDEtNCAwem0xLjk2NyAxNGExLjk2NiAxLjk2NiAwIDAgMCAwIDMuOTMzaC4wNjdhMS45NjYgMS45NjYgMCAxIDAgMC0zLjkzM3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==","person":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNNiAzNmMwLTQuOTY1IDExLjk5My04IDE4LThjNi4wMDggMCAxOCAzLjAzNSAxOCA4djZINnoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNCAyNmM1LjUyMyAwIDEwLTQuNDc3IDEwLTEwUzI5LjUyMyA2IDI0IDZzLTEwIDQuNDc3LTEwIDEwczQuNDc3IDEwIDEwIDEwIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+","nawetiket":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMCA3djMwYTMgMyAwIDAgMCAzIDNoMTN2LTMuNTM1YTQgNCAwIDEgMSA0IDBWNDBoNWEzIDMgMCAwIDAgMy0zVjdhMyAzIDAgMCAwLTMtM0gxM2EzIDMgMCAwIDAtMyAzbTE4IDI4YTIgMiAwIDEgMCAwLTRhMiAyIDAgMCAwIDAgNE0xOCAxMWExIDEgMCAwIDEgMS0xaDEwYTEgMSAwIDEgMSAwIDJIMTlhMSAxIDAgMCAxLTEtMW0tMyA1YTEgMSAwIDEgMCAwIDJoMThhMSAxIDAgMSAwIDAtMnptLTEgNWExIDEgMCAwIDEgMS0xaDE4YTEgMSAwIDEgMSAwIDJIMTVhMSAxIDAgMCAxLTEtMW0xIDNhMSAxIDAgMSAwIDAgMmgxOGExIDEgMCAxIDAgMC0yeiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTI2IDQ0di00aDR2NGwtMi0xLjV6Ii8+PC9nPjwvc3ZnPg==","label":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0xOSA4SDVjLTEuNjYgMC0zIDEuMzQtMyAzdjZoNHY0aDEydi00aDR2LTZjMC0xLjY2LTEuMzQtMy0zLTN6bS0zIDExSDh2LTVoOHY1em0zLTdjLS41NSAwLTEtLjQ1LTEtMXMuNDUtMSAxLTEgMSAuNDUgMSAxLS40NSAxLTEgMXptLTEtOUg2djRoMTJWM3oiLz48L3N2Zz4=","book":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDEwYTUgNSAwIDAgMSA1LTVoMjRhMSAxIDAgMCAxIDEgMXYzMGExIDEgMCAwIDEtMSAxSDE0YTMgMyAwIDAgMC0zIDN2MWgyN3YySDEwYTEgMSAwIDAgMS0xLTF6bTE0IDE2di01aC01di0yaDV2LTVoMnY1aDV2MmgtNXY1eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+","stop":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNMzAgMjUuMTRWMTIuNWExLjUgMS41IDAgMSAwLTMgMFYyM2gtMlY5LjVhMS41IDEuNSAwIDEgMC0zIDBWMjNoLTJWMTIuNWExLjUgMS41IDAgMSAwLTMgMFYyNWgtMnYtOC41YTEuNSAxLjUgMCAxIDAtMyAwdjEzLjIzOEMxMiAzNS40MDUgMTYuNTk1IDQwIDIyLjI2MyA0MGMzLjc5NCAwIDcuMjc5LTIuMDk0IDkuMDYtNS40NDRsNS45MDctMTEuMTA3YTEuODEyIDEuODEyIDAgMCAwLTMuMTg0LTEuNzMxbC0yLjE3MiAzLjkwOWMtLjUuOTAyLTEuODc0LjU0Ni0xLjg3NC0uNDg2Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjQgNGMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHMtOC45NTQgMjAtMjAgMjBTNCAzNS4wNDYgNCAyNFMxMi45NTQgNCAyNCA0bTE4LjA5NSAyMGMwLTkuOTk0LTguMTAxLTE4LjA5NS0xOC4wOTUtMTguMDk1UzUuOTA1IDE0LjAwNiA1LjkwNSAyNFMxNC4wMDYgNDIuMDk1IDI0IDQyLjA5NVM0Mi4wOTUgMzMuOTk0IDQyLjA5NSAyNCIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg==","samenvatting":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik02IDlhMyAzIDAgMCAxIDMtM2gzMGEzIDMgMCAwIDEgMyAzdjMwYTMgMyAwIDAgMS0zIDNIOWEzIDMgMCAwIDEtMy0zem0xMyAzaC0zYTIgMiAwIDAgMC0yIDJ2MjJhMiAyIDAgMCAwIDIgMmgxNmEyIDIgMCAwIDAgMi0yVjE0YTIgMiAwIDAgMC0yLTJoLTNhMiAyIDAgMCAwLTItMmgtNmEyIDIgMCAwIDAtMiAybTMuMDY0IDIyLjY0OUwyNC41NTcgMjhIMjFhMSAxIDAgMCAxIDAtMmgxMC4zMDFhMSAxIDAgMSAxIDAgMmgtMi44NThsMi40OTMgNi42NDlhMSAxIDAgMSAxLTEuODcyLjcwMmwtMS4yNTktMy4zNTVoLTIuNjFsLTEuMjU5IDMuMzU1YTEgMSAwIDEgMS0xLjg3Mi0uNzAyTTE3IDE5LjI0aDE0di0ySDE3em01IDQuMTZoLTV2LTJoNXptNC41IDEuNmEyIDIgMCAxIDAgMC00YTIgMiAwIDAgMCAwIDRNMjEgMTJoNnYyaC02eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+","longen":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNMTYuNTQyIDExLjk5MWM1Ljg1LjAwNSA1LjMxMiA3Ljk2MiA1LjMxIDExLjE0NWMtLjAwNCA0LjA2Mi45OTMgMTIuMjYxLTIuMTQgMTUuMzgyYy0zLjE5NCAzLjE4LTkuNTc3IDQuNzY3LTEyLjc2NiAyLjExMnMyLjE1LTI4LjY0NSA5LjU5Ni0yOC42MzltMTQuOTQxLjAxMmMtNS44NS0uMDA1LTUuMzI1IDcuOTUzLTUuMzI4IDExLjEzNmMtLjAwMyA0LjA2My0xLjAxNCAxMi4yNiAyLjExNSAxNS4zODZjMy4xODggMy4xODYgOS41NjkgNC43ODIgMTIuNzYyIDIuMTMzcy0yLjEwNC0yOC42NDktOS41NS0yOC42NTUiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMy4wMTggNmgybC0uMDEyIDE0LjQ5NGMtLjAwMiAyLjEwMS0uOTM5IDMuMzA1LTEuOTk5IDMuOTIzYTQuMyA0LjMgMCAwIDEtMS45NzYuNTcyaC0uMDI2di0yaC0uMDFIMjFxLjAxNCAwIC4wNTEtLjAwNGEyLjMgMi4zIDAgMCAwIC45NS0uMjk3Yy40NC0uMjU1IDEuMDAzLS43OTkgMS4wMDUtMi4xOTZ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNS4wMTggNmgtMmwtLjAxMiAxNC40OTJjLS4wMDIgMi4xMDEuOTMyIDMuMzA3IDEuOTkxIDMuOTI3YTQuMyA0LjMgMCAwIDAgMS45NzUuNTc0SDI3bC4wMDItMWMwLTEgLjAwMi0xIC4wMDItMWguMDA5aC0uMDA1bC0uMDUxLS4wMDNhMi4zIDIuMyAwIDAgMS0uOTQ5LS4yOThjLS40NC0uMjU3LTEuMDAzLS44MDEtMS4wMDEtMi4xOTh6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+","folder":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNC43MTIgMTAuNTU1TDI3LjE1NCAxNUgzOWEzIDMgMCAwIDEgMyAzdjE4YTMgMyAwIDAgMS0zIDNIOWEzIDMgMCAwIDEtMy0zVjEyYTMgMyAwIDAgMSAzLTNoMTMuMDgzYTMgMyAwIDAgMSAyLjYyOSAxLjU1NU04IDEyYTEgMSAwIDAgMSAxLTFoMTMuMDgzYTEgMSAwIDAgMSAuODc2LjUxOEwyNC44NzIgMTVIOHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==","beleid":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zOSAxM2EzIDMgMCAwIDAtMyAzdjJoNnYtMmEzIDMgMCAwIDAtMy0zbTMgN2gtNnYxNi41bDMgNC41bDMtNC41ek02IDl2MzBhMyAzIDAgMCAwIDMgM2gyMmEzIDMgMCAwIDAgMy0zVjlhMyAzIDAgMCAwLTMtM0g5YTMgMyAwIDAgMC0zIDNtMTQgNmExIDEgMCAwIDEgMS0xaDhhMSAxIDAgMSAxIDAgMmgtOGExIDEgMCAwIDEtMS0xbTEgM2ExIDEgMCAxIDAgMCAyaDhhMSAxIDAgMSAwIDAtMnptLTEgMTBhMSAxIDAgMCAxIDEtMWg4YTEgMSAwIDEgMSAwIDJoLThhMSAxIDAgMCAxLTEtMW0xIDNhMSAxIDAgMSAwIDAgMmg4YTEgMSAwIDEgMCAwLTJ6bS05LTN2M2gzdi0zem0tMS0yaDVhMSAxIDAgMCAxIDEgMXY1YTEgMSAwIDAgMS0xIDFoLTVhMSAxIDAgMCAxLTEtMXYtNWExIDEgMCAwIDEgMS0xbTYuNzA3LTEwLjI5M2ExIDEgMCAwIDAtMS40MTQtMS40MTRMMTMgMTcuNTg2bC0xLjI5My0xLjI5M2ExIDEgMCAwIDAtMS40MTQgMS40MTRMMTMgMjAuNDE0eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+","familie":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBkPSJNMTcgMjRjMy44NjcgMCA3LTMuMTMzIDctN3MtMy4xMzMtNy03LTdzLTcgMy4xMzMtNyA3czMuMTMzIDcgNyA3bTIyLTMuNWMwIDMuMDM5LTIuNDYxIDUuNS01LjUgNS41YTUuNSA1LjUgMCAwIDEtNS41LTUuNWMwLTMuMDM5IDIuNDYxLTUuNSA1LjUtNS41czUuNSAyLjQ2MSA1LjUgNS41TTE3IDI2YzIuNzM0IDAgNy4xODMuODUxIDEwLjEwMSAyLjU0NUMyOC4yOTMgMjkuNzU4IDI5IDMxLjA4MSAyOSAzMi40VjM4SDR2LTUuNmMwLTQuMjU2IDguNjYxLTYuNCAxMy02LjRtMjcgMTJIMzF2LTUuNmMwLTEuNDE2LS41MTEtMi43Mi0xLjMyNC0zLjg4M2MxLjU0MS0uMzQ0IDMuMDU4LS41MTcgNC4yMTctLjUxN0MzNy42MiAyOCA0NCAyOS43ODcgNDQgMzMuMzMzeiIvPjwvc3ZnPg==","info":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNCA0NGMxMS4wNDYgMCAyMC04Ljk1NCAyMC0yMFMzNS4wNDYgNCAyNCA0UzQgMTIuOTU0IDQgMjRzOC45NTQgMjAgMjAgMjBtMy0yOC41YTMuNSAzLjUgMCAxIDEtNyAwYTMuNSAzLjUgMCAwIDEgNyAwbS0xLjg3OSA2LjM0NEEyIDIgMCAwIDEgMjYgMjMuNXY3Ljc2NGwxLjg5NC0uOTQ3bDEuNzkgMy41NzdsLTQuNzkgMi4zOTVBMiAyIDAgMCAxIDIyIDM0LjV2LTguMDQ2bC0xLjYxNC42NDZsLTEuNDg2LTMuNzE0bDQuMzU3LTEuNzQzYTIgMiAwIDAgMSAxLjg2NC4yIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=","home":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNMjQuNTA3IDEwLjEzOGExIDEgMCAwIDAtMS4wMTQgMEw1LjYzMSAyMC42NDVsMS4wMTQgMS43MjRMMjQgMTIuMTZsMTcuMzU1IDEwLjIxbDEuMDE0LTEuNzI0TDM2IDE2LjlWMTJhMSAxIDAgMCAwLTEtMWgtM2ExIDEgMCAwIDAtMSAxdjEuOTU3eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0ibTI0IDE0bC0xNCA4djE0SDVhMSAxIDAgMSAwIDAgMmgzNmExIDEgMCAxIDAgMC0yaC0zVjIyem00IDIyVjI1aDZ2MTF6bS0zLTExSDE0djZoMTF6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"});
  // iconen voor aandoeningen / basisgegevens / medicatie-tab
  Object.assign(ICONS, {"mental":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zOS43MTUgMjUuMzY2Yy0uODc5LTEuODItLjg1Ni0zLjM2LS44My01LjEwN2MuMDA3LS40OTUuMDE1LTEuMDA3LjAwMi0xLjU0N2ExMS44MyAxMS44MyAwIDAgMC0yLjIxMS02LjU3M2ExNC40IDE0LjQgMCAwIDAtNS43NzktNC4yMUEyMi43IDIyLjcgMCAwIDAgMjEuNjk1IDZjLTQuMTYzIDAtOC4xNTUgMS41NzQtMTEuMDk4IDQuMzc2UzYgMTYuOTc4IDYgMjAuOTRjMCA0Ljc2NyAyLjgxNCA4LjQ0NCA2LjQ2NyAxMS4xNzR2Ni40NDljMS4wMzYgMi4xMDggNC45NDYgMy42MDMgNy4yMyAzLjQyMmM0Ljg1MSAwIDUuNzA3LTIuNzE2IDUuNzA3LTIuNzE2di0xLjQyM3MxMi44NDEgNC4yMTIgMTIuODQxLTUuODhjMCAwIDMuMzgyLS41MTYgMy43MjQtMi4zOXMtMi4yNTQtNC4yMS0yLjI1NC00LjIxTTM0IDI1LjVhMS41IDEuNSAwIDEgMS0zIDBhMS41IDEuNSAwIDAgMSAzIDBNMjIuODQgMTIuMjFjMS4yNjMtLjM3MyAyLjY5Ny0uMjk1IDMuOTguNjEzYzEuMzI3LjkzNSAyLjEyIDIuNDk1IDIuMTc2IDQuMTA1Yy4wODggMi41MTgtMS4yNiA0LjY1MS0yLjg0NSA2LjM4NWMtMS4yMjkgMS4zNDMtMi43MTMgMi41NjItMy45OCAzLjYwMmMtLjM2NC4yOTgtLjcwOS41ODEtMS4wMjUuODQ5bC0uNjUxLjU1bC0uNjQ3LS41NTZjLS4zNDgtLjI5OS0uNzM0LS42MTgtMS4xNC0uOTU1Yy0xLjIzNC0xLjAyLTIuNjYzLTIuMjAzLTMuODQ5LTMuNDk0Yy0xLjU4Ni0xLjcyOC0yLjkzNy0zLjg1My0yLjg1NS02LjM3OHYtLjAwMmMuMDU1LTEuNjEuODUtMy4xNzIgMi4xNzgtNC4xMDdjMS4yODEtLjkwMyAyLjcxNC0uOTgxIDMuOTc3LS42MDljLjM2NC4xMDguNzE3LjMzNyAxLjA1My42MWMuMjczLjIyLjUzNS40NzEuNzgzLjcwOGMuMTc1LjE2OC4zNDQuMzMuNTA1LjQ2OWMuMTYtLjE0LjMyOS0uMzAxLjUwNS0uNDdjLjI0Ny0uMjM2LjUwOC0uNDg2Ljc4LS43MDdjLjMzNy0uMjc0LjY5LS41MDUgMS4wNTUtLjYxMyIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+","diabetes":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNNDMgMjkuMTQzYzAgMS42LTEuMzIgMi44NTctMyAyLjg1N3MtMy0xLjI1Ny0zLTIuODU3UzQwIDI0IDQwIDI0czMgMy42NTcgMyA1LjE0MyIvPjxwYXRoIGQ9Ik0yNC4xNTMgMTcuNzgzaDE3LjcxOWEyLjEyOCAyLjEyOCAwIDAgMSAwIDQuMjU2aC0uMDA0Yy4wODYtLjE2Ny4xMzMtLjM0OS4xMzMtLjUzOWMwLS44MjgtLjg5Ni0xLjUtMi4wMDEtMS40OThjLTEuMTA1IDAtMiAuNjczLTEuOTk5IDEuNTAxYzAgLjE5LjA0Ny4zNy4xMzIuNTM3SDI1LjExMXYxLjA2NEgzMmEyIDIgMCAwIDEgMiAydi4yNTZhMiAyIDAgMCAxLTIgMmgtNi44ODl2MS4wNjRoNS43NzhhMiAyIDAgMCAxIDIgMnYuMjU2YTIgMiAwIDAgMS0yIDJoLTh2MS4wNjRIMjdhMiAyIDAgMCAxIDIgMlYzNmEyIDIgMCAwIDEtMiAySDE1LjQ1NkM5LjEzIDM4IDQgMzIuODcxIDQgMjYuNTQ0YzAtNC42NTUgMi44MTYtOC44NDcgNy4xMjUtMTAuNjA2bDEyLjg4Ny01LjI2MmEyLjMwOCAyLjMwOCAwIDAgMSAxLjgzMiA0LjIzNmwtMi4xMDcuOTYyYy0uOTc3LjQ0Ni0uNjU5IDEuOTEuNDE2IDEuOTEiLz48L2c+PC9zdmc+","stomach":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNMzAuNDggMTAuMTMzaC0xLjYzOGMtLjcxMyAwLTEuMzk3LjI3OC0xLjg5OC43NzFjLTEuMTEyIDEuMDk1LTIuOTU1IDEuMDEzLTMuOTYtLjE3NmwtLjM3Ni0uNDQ1YTMuMDYgMy4wNiAwIDAgMS0uNzI3LTEuOTZMMjEuODc1IDdoLTQuNzg0djIuMDAyYzAgMS42NjQuNDUyIDMuMyAxLjMxIDQuNzRsLjA1My4wOWE5IDkgMCAwIDAgMi4wNzggMi4zOWwyLjM1OCAxLjkwMWMxLjg3NyAxLjUxNCAyLjQ0IDQuMDggMS4zNiA2LjIwNWE1LjIzIDUuMjMgMCAwIDEtMy4yNDEgMi42NDZsLS41MzYuMTUzYTYuOCA2LjggMCAwIDEtMi40NTIuMjNjLTIuOTYyLS4yNjYtNS43NzYgMS4zOTMtNi44NzUgNC4wNzhsLS41MzUgMS4zMDZBOC4yIDguMiAwIDAgMCAxMCAzNS44NDJWNDFoNC43NzN2LTUuNDI3YzAtLjg2LjMzNy0xLjY4Ny45NDQtMi4zMTRhMy41NSAzLjU1IDAgMCAxIDQuMTA2LS43bDIuMDE5Ljk5NGMuOTEuNDQ4IDEuOTE3LjY4MiAyLjkzOC42ODJoMy40MTZjMS40MDIgMCAyLjc5MS0uMjYgNC4wOTMtLjc2NGExMC45NiAxMC45NiAwIDAgMCA1LjQtNC40ODJsLjYyLTEuMDEyQTExLjQ0IDExLjQ0IDAgMCAwIDQwIDIyYzAtMS45Ni0uNTA3LTMuODg5LTEuNDc0LTUuNjA4bC0uOTg0LTEuNzQ5YTguNzUgOC43NSAwIDAgMC0yLjU1LTIuODNsLS42MTctLjQ0YTYuNyA2LjcgMCAwIDAtMy44OTUtMS4yNCIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE2LjA3NiA2aDYuODMzYy4wMDYgMS4xMzYtLjMwMyAyLjcuNDk0IDMuNjQzYzEuNzQ4IDIuMDcgNC42NTYtLjUxNSA3LjA2NS0uNTE1YzQuMzMgMCA3LjAwNiAzLjM1MyA4LjkyOSA2Ljc3NGMyLjE5NSAzLjkwMyAyLjEwMiA4Ljc4NC0uMjM1IDEyLjYwNGMtMS42IDIuNjE2LTMuNTc3IDQuNzY4LTYuNTE0IDUuOTA3Yy00LjM1MyAxLjY4OC05LjIxMyAxLjA1Mi0xMy4yNzEtLjk0NmMtMS41NDktLjc2Mi0zLjU1LjMxOC0zLjU1IDIuMDg3VjQySDl2LTYuMTc4YTkuMiA5LjIgMCAwIDEgLjY4Ny0zLjQ4NGMyLjE0My01LjI0IDUuNjM2LTQuODE0IDEwLjUxMS02LjIwNWMzLjE3OC0uOTA2IDUuMDY5LTQuNzYzIDIuMDQ3LTcuMmMtMS43NC0xLjQwMy0zLjU1NC0yLjY5My00LjcxOC00LjY0OWMtMS41NDQtMi41OTMtMS40NTEtNS4zODctMS40NTEtOC4yODQiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=","joints":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOSA0YTEgMSAwIDAgMSAxIDF2OC4zNDNhNCA0IDAgMCAxLTEuMTcyIDIuODI5bC0uNTAzLjUwM2EzLjI4NyAzLjI4NyAwIDAgMCAzLjc5NCA1LjI2NWwuMjQzLS4xMmEzLjY2IDMuNjYgMCAwIDEgMy4yNzYgMGwuMjQzLjEyYTMuMjg3IDMuMjg3IDAgMCAwIDMuNzk0LTUuMjY1bC0uNTAzLS41MDNBNCA0IDAgMCAxIDI4IDEzLjM0M1Y1YTEgMSAwIDEgMSAyIDB2Mi4wMjRDMzYuOTkxIDkuNDk1IDQyIDE2LjE2MyA0MiAyNHMtNS4wMDkgMTQuNTA1LTEyIDE2Ljk3NlY0M2ExIDEgMCAxIDEtMiAwdi04LjM0M2E0IDQgMCAwIDEgMS4xNzItMi44MjlsLjUwMy0uNTAzYTMuMjg3IDMuMjg3IDAgMCAwLTMuNzk0LTUuMjY1bC0uMjQzLjEyYTMuNjYgMy42NiAwIDAgMS0zLjI3NiAwbC0uMjQzLS4xMmEzLjI4NyAzLjI4NyAwIDAgMC0zLjc5NCA1LjI2NWwuNTAzLjUwM0E0IDQgMCAwIDEgMjAgMzQuNjU3VjQzYTEgMSAwIDEgMS0yIDB2LTIuMDI0QzExLjAwOSAzOC41MDUgNiAzMS44MzcgNiAyNFMxMS4wMDkgOS40OTUgMTggNy4wMjRWNWExIDEgMCAwIDEgMS0xIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=","pregnant":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnID48cGF0aCBkPSJNMjkgOGE0IDQgMCAxIDEtOCAwYTQgNCAwIDAgMSA4IDAiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMS42NTEgMjcuNDdhMiAyIDAgMCAxLS44MjctLjM1MmwtNS41LTRhMiAyIDAgMCAxLS41MTEtMi42OTJMMTYuNSAyMS41bC0xLjY4Ny0xLjA3NGwuMDAxLS4wMDJsLjAwMy0uMDA0bC4wMS0uMDE1bC4wMzItLjA1MWEzNCAzNCAwIDAgMSAuNTU5LS44NGMuMzY1LS41MzYuODc0LTEuMjU4IDEuNDM3LTEuOTg3Yy41NTQtLjcxNyAxLjIwMy0xLjQ5NiAxLjg0OC0yLjExM2MuMzIxLS4zMDcuNjktLjYyMSAxLjA4Ny0uODdjLjM1NS0uMjI0Ljk2Mi0uNTQ0IDEuNzEtLjU0NGgyYTIgMiAwIDAgMSAxLjE3Ni4zODNMMjMuNSAxNmwxLjE3Ny0xLjYxN2guMDAxbC4wMDIuMDAybC4wMDYuMDA0bC4wMTcuMDEzbC4wNTguMDQzbC4yMDIuMTU0Yy4xNy4xMzEuNDExLjMyMi43MDQuNTY0YTMzIDMzIDAgMCAxIDIuMjQ3IDIuMDQ4YzEuNyAxLjcgMy43OTUgNC4xNzcgNC45NDMgNy4wNDZjLjY2NSAxLjY2Mi42ODEgMy4yMi4xNDggNC41OTNjLS41MTMgMS4zMTktMS40NTIgMi4yNTUtMi4zMjkgMi44OTJjLS44OC42NDEtMS44MDcgMS4wNi0yLjQ4NCAxLjMxNmMtLjI4Mi4xMDctLjUzLjE4OS0uNzMuMjVMMjYgNDF2MWEyIDIgMCAxIDEtNCAwdi0xYzAtNS44NTUtLjAwMy05LjY1Ny0uMzQ5LTEzLjUzbS0uNjU4LTUuMTc1YTEwNSAxMDUgMCAwIDAtLjUxNC0yLjg5OXEtLjIyOC4yNzgtLjQ1OS41NzdjLS4yNzYuMzU3LS41NC43MTUtLjc3NyAxLjA0OXoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=","coins":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTM3Ljk3MyAyNy45NzVBMTIuOTQgMTIuOTQgMCAwIDAgNDAgMjFjMC03LjE4LTUuODItMTMtMTMtMTNjLTIuNTY3IDAtNC45Ni43NDQtNi45NzUgMi4wMjdhMTcgMTcgMCAwIDAtMy45NTQuNjk4QTE0Ljk2IDE0Ljk2IDAgMCAxIDI3IDZjOC4yODQgMCAxNSA2LjcxNiAxNSAxNWExNC45NiAxNC45NiAwIDAgMS00LjcyNSAxMC45MjljLjM4MS0xLjI2My42Mi0yLjU4Ny42OTctMy45NTQiLz48cGF0aCBkPSJNMzkuOTMzIDI4LjYwM2ExNSAxNSAwIDAgMS0yLjY1OCAzLjMyNmMuMzgxLTEuMjYzLjYyLTIuNTg3LjY5Ny0zLjk1NEExMi45NCAxMi45NCAwIDAgMCA0MCAyMWMwLTcuMTgtNS44Mi0xMy0xMy0xM2MtMi41NjcgMC00Ljk2Ljc0NC02Ljk3NSAyLjAyN2ExNyAxNyAwIDAgMC0zLjk1NC42OThhMTUgMTUgMCAwIDEgMy4zMjYtMi42NThBMTQuOTMgMTQuOTMgMCAwIDEgMjcgNmM4LjI4NCAwIDE1IDYuNzE2IDE1IDE1cTAgLjIyNi0uMDA3LjQ1MWExNC45IDE0LjkgMCAwIDEtMi4wNiA3LjE1MiIvPjxwYXRoIGQ9Ik0zNiAyN2MwIDguMjg0LTYuNzE2IDE1LTE1IDE1UzYgMzUuMjg0IDYgMjdzNi43MTYtMTUgMTUtMTVzMTUgNi43MTYgMTUgMTVtLTE2LTVhMiAyIDAgMSAwIDAgNHptMi0ydi0xaC0ydjFhNCA0IDAgMCAwIDAgOHY0Yy0uODcgMC0xLjYxMS0uNTU1LTEuODg3LTEuMzMzYTEgMSAwIDEgMC0xLjg4NS42NjZBNCA0IDAgMCAwIDIwIDM0djFoMnYtMWE0IDQgMCAwIDAgMC04di00Yy44NyAwIDEuNjExLjU1NSAxLjg4NyAxLjMzM2ExIDEgMCAxIDAgMS44ODUtLjY2NkE0IDQgMCAwIDAgMjIgMjBtMCA4djRhMiAyIDAgMSAwIDAtNCIvPjwvZz48L3N2Zz4=","fingerprint":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMCAxOGMwLTcuNzMyIDYuMjY4LTE0IDE0LTE0czE0IDYuMjY4IDE0IDE0djEyYzAgNy43MzItNi4yNjggMTQtMTQgMTRzLTE0LTYuMjY4LTE0LTE0em0xNCAwYTEgMSAwIDAgMSAxIDF2OS43ODdjMCAyLjI1OC41NDggMy43NjYgMS40NjggNC43MTNjLjkxNC45NDIgMi4zNiAxLjUgNC41MzIgMS41YTEgMSAwIDEgMSAwIDJjLTIuNDk1IDAtNC41NDktLjY0NS01Ljk2OC0yLjEwN0MyMy42MiAzMy40MzcgMjMgMzEuMzM4IDIzIDI4Ljc4N1YxOWExIDEgMCAwIDEgMS0xbTAtOWMtNC45ODYgMC0xMCAzLjc2NS0xMCA5LjIzNXYxMi41NDljMCAxLjI0NS4xODQgMi41My41NzUgMy42NjRjLjM4NyAxLjEyIDEuMDEgMi4xODIgMS45NTYgMi44NTJhMSAxIDAgMSAwIDEuMTU3LTEuNjMxYy0uNDgtLjM0LS45MTEtLjk3NC0xLjIyMy0xLjg3NGMtLjMwNi0uODg4LS40NjUtMS45NDgtLjQ2NS0zLjAxMlYxOC4yMzZDMTYgMTQuMTIzIDE5Ljg0NyAxMSAyNCAxMXM4IDMuMTIzIDggNy4yMzV2MTAuMzA5YzAgLjY2MS0uMTM0IDEuMTcxLS4zMzQgMS40ODJjLS4xNjUuMjU4LS4zODMuNDA3LS43NzUuNDA3Yy0uNDE3IDAtLjczMi0uMTc0LS45NjgtLjQ4Yy0uMjUxLS4zMjUtLjQyMy0uODItLjQyMy0xLjQxdi05LjMwNmE1LjY4IDUuNjggMCAwIDAtMS42MDItMy45NjRBNS40NCA1LjQ0IDAgMCAwIDI0IDEzLjYyYTUuNDQgNS40NCAwIDAgMC0zLjg5OCAxLjY1NGE1LjY4IDUuNjggMCAwIDAtMS42MDIgMy45NjR2MTEuNjE2YzAgMy4zOTMgMS43NTggNi43IDUuNjU3IDguMDlhMSAxIDAgMCAwIC42Ny0xLjg4NWMtMi45OTEtMS4wNjUtNC4zMjctMy41MzQtNC4zMjctNi4yMDVWMTkuMjM3YTMuNjggMy42OCAwIDAgMSAxLjAzNC0yLjU2OEEzLjQ0IDMuNDQgMCAwIDEgMjQgMTUuNjJjLjkyIDAgMS44MDcuMzc0IDIuNDY2IDEuMDVhMy42OCAzLjY4IDAgMCAxIDEuMDM0IDIuNTY4djkuMzA3YzAgLjk1MS4yNzMgMS45Ljg0MiAyLjYzNGEzLjE2IDMuMTYgMCAwIDAgMi41NDkgMS4yNTVjMS4xMDggMCAxLjk0NS0uNTI1IDIuNDU5LTEuMzI3Yy40OC0uNzUuNjUtMS42ODQuNjUtMi41NjJ2LTEwLjMxQzM0IDEyLjc2NSAyOC45ODYgOSAyNCA5IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=","chart":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoICBkPSJNMTQuNzkgMjYuNzQ2TDggMzUuMzQ3VjQwaDM0djJIN2ExIDEgMCAwIDEtMS0xVjdoMnYyNS4xMmw1LjMzLTYuNzUxQTMgMyAwIDEgMSAxOSAyMy45NDZsNi42MzMgMi4yMWEyLjk5NSAyLjk5NSAwIDAgMSAzLjQxLS45N2w2LjM3OC03LjY1M2EzIDMgMCAxIDEgMS41MzYgMS4yOGwtNi4zNzggNy42NTRBMyAzIDAgMSAxIDI1IDI4LjA1NGwtNi42MzMtMi4yMWEyLjk5NSAyLjk5NSAwIDAgMS0zLjU3Ny45MDIiLz48L3N2Zz4=","check":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxnICBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTQ0IDI0YzAgMTEuMDQ2LTguOTU0IDIwLTIwIDIwUzQgMzUuMDQ2IDQgMjRTMTIuOTU0IDQgMjQgNHMyMCA4Ljk1NCAyMCAyMG0tMzEgMGExIDEgMCAwIDEgMS0xaDl2LTlhMSAxIDAgMSAxIDIgMHY5aDlhMSAxIDAgMSAxIDAgMmgtOXY5YTEgMSAwIDEgMS0yIDB2LTloLTlhMSAxIDAgMCAxLTEtMSIvPjxwYXRoIGQ9Ik0yNCA0MmM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4UzMzLjk0MSA2IDI0IDZTNiAxNC4wNTkgNiAyNHM4LjA1OSAxOCAxOCAxOE0xMSAyNGEzIDMgMCAwIDEgMy0zaDd2LTdhMyAzIDAgMSAxIDYgMHY3aDdhMyAzIDAgMSAxIDAgNmgtN3Y3YTMgMyAwIDEgMS02IDB2LTdoLTdhMyAzIDAgMCAxLTMtM20zLTFhMSAxIDAgMSAwIDAgMmg5djlhMSAxIDAgMSAwIDIgMHYtOWg5YTEgMSAwIDEgMCAwLTJoLTl2LTlhMSAxIDAgMSAwLTIgMHY5em0xMCAyMWMxMS4wNDYgMCAyMC04Ljk1NCAyMC0yMFMzNS4wNDYgNCAyNCA0UzQgMTIuOTU0IDQgMjRzOC45NTQgMjAgMjAgMjAiLz48L2c+PC9zdmc+"});
  var RULES = [
    // aandoeningen / contra-indicaties
    ["astma","longen"], ["copd","longen"], ["emfyseem","longen"],
    ["depress","mental"], ["angststoornis","mental"], ["epileps","mental"], ["dementie","mental"], ["psych","mental"],
    ["diabetes","diabetes"], ["suikerziekte","diabetes"],
    ["hypertensie","hart"], ["hartfalen","hart"], ["atriumfib","hart"], ["boezemfib","hart"], ["angina","hart"], ["infarct","hart"], ["ischemisch","hart"],
    ["jicht","joints"], ["artrose","joints"], ["artritis","joints"], ["reuma","joints"], ["osteoporose","joints"],
    ["kinderwens","pregnant"], ["zwanger","pregnant"], ["anticonceptie","pregnant"],
    ["reflux","stomach"], ["ulcus","stomach"], ["maag","stomach"], ["gastritis","stomach"], ["gastro","stomach"],
    // basisgegevens
    ["financ","coins"], ["betaalt","coins"], ["betaling","coins"], ["kosten","coins"], ["debiteur","coins"],
    ["bsn","fingerprint"], ["identificat","fingerprint"], ["legitimat","fingerprint"], ["identiteit","fingerprint"],
    ["toestemming","check"], ["controle cov","check"], ["controle ion","check"], ["controle","check"], ["consent","check"], ["akkoord","check"],
    ["diversen","note"], ["overig","note"],
    ["ozis","globe"], ["lsp","globe"], ["uitwissel","globe"], ["edifact","globe"],
    // medicatie-tabblad
    ["grafische histor","chart"], ["grafiek","chart"], ["grafische","chart"],
    ["gebruiksprofiel","medicatie"], ["bijwerking","alert"],
    // overige labels
    ["prostaat","probleemlijst"], ["hyperplasie","probleemlijst"],
    ["alertoverzicht","alert"], ["alert","alert"], ["formule","medicatie"],
    // specifieke echte dossier-labels (volgorde: specifiek vóór generiek)
    ["recepthistorie","medicatie"], ["woonverband","home"], ["behandelgrenzen","stop"],
    ["samenvatting","samenvatting"], ["beleid","beleid"], ["doel","beleid"],
    ["familie","familie"], ["anamnese","familie"], ["basisgegevens","info"],
    ["naw etiket","label"], ["etiket","label"], ["naw","person"],
    ["nhgdoc","book"], ["nhg","book"],
    ["contra-indicatie","alert"], ["contraindicatie","alert"], ["intolerantie","allergie"],
    ["portal","globe"], ["memo","note"], ["bericht","correspondentie"],
    ["bekijken uitslag","lab"], ["longen","longen"], ["bloed","longen"], ["ecg","hart"],
    ["dossier","folder"],
    // generiek (bestaand)
    ["deelcontact", "journaal"], ["journaal", "journaal"], ["contactmomenten", "contactmomenten"], ["contact", "contactmomenten"], ["episode", "episodes"], ["probleem", "probleemlijst"], ["medicatie", "medicatie"], ["recept", "medicatie"], ["meetwaarde", "meetwaarden"], ["meting", "meetwaarden"], ["tensie", "hart"], ["labuitslag", "lab"], ["uitslag", "lab"], ["lab", "lab"], ["diagnos", "diagnostiek"], ["correspond", "correspondentie"], ["brieven", "correspondentie"], ["brief", "correspondentie"], ["verrichting", "verrichtingen"], ["vaccinat", "vaccinaties"], ["document", "documenten"], ["bijlage", "documenten"], ["ketenzorg", "ketenzorg"], ["protocol", "ketenzorg"], ["allerg", "allergie"], ["cardio", "hart"], ["hart", "hart"]
  ];
  // Selectors afgestemd op de ECHTE Mira-navbar (Angular) + de demo. Union: alle worden gedecoreerd.
  var SELECTORS = [
    '.cgm-navbar .submenu-list li',  // echte Mira: menu-items (leaf <li>)
    '.cgm-navbar .submenu',          // echte Mira: sectiekoppen (met leeg i.material-icons slot)
    '[data-mira-menu] a',            // demo: menu-items
    '.dossier-menu a'                // demo: fallback
  ];
  // --- Geneesmiddel-iconen per groep (overgenomen uit Bricks Infused; Health Icons, CC0; fill #123a5e) ---
  var MED_ICONS = {"eye":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNi42OTQ5NyAyMi4xODgzQzguNTczOTEgMjAuMDYxMyAxMS40MjU1IDE3LjYyNDYgMTUuMDg2IDE1Ljk2NjFDMTMuMTY3OCAxOC4wOTMyIDEyIDIwLjkxMDIgMTIgMjRDMTIgMjcuMDg5OCAxMy4xNjc4IDI5LjkwNjggMTUuMDg2IDMyLjAzMzlDMTEuNDI1NSAzMC4zNzU0IDguNTczOTEgMjcuOTM4NyA2LjY5NDk3IDI1LjgxMTdDNS43NjgzNCAyNC43NjI4IDUuNzY4MzQgMjMuMjM3MiA2LjY5NDk3IDIyLjE4ODNaTTUuMTk2MDUgMjAuODY0MkM4LjYwMzk2IDE3LjAwNjMgMTUuMDgxMyAxMi4wOTI3IDIzLjgyMTggMTIuMDAxM0MyMy44ODExIDEyLjAwMDQgMjMuOTQwNSAxMiAyNCAxMkwyNC4wMjkxIDEyTDI0LjA2OTcgMTJDMzIuOTM1NiAxMiAzOS41MDMyIDE2Ljk3IDQyLjk0MzMgMjAuODY0MkM0NC41MzggMjIuNjY5NSA0NC41MzggMjUuMzMwNSA0Mi45NDMzIDI3LjEzNThDMzkuNTAzMiAzMS4wMyAzMi45MzU2IDM2IDI0LjA2OTcgMzZMMjQuMDI5MSAzNkwyNCAzNkMyMy45NDA1IDM2IDIzLjg4MTEgMzUuOTk5NiAyMy44MjE4IDM1Ljk5ODdDMTUuMDgxMyAzNS45MDczIDguNjAzOTYgMzAuOTkzNyA1LjE5NjA2IDI3LjEzNThDMy42MDEzMiAyNS4zMzA1IDMuNjAxMzEgMjIuNjY5NSA1LjE5NjA1IDIwLjg2NDJaTTI0LjAyODQgMTRDMjMuOTY3NyAxNC4wMDAyIDIzLjkwNzEgMTQuMDAwNSAyMy44NDY2IDE0LjAwMTJDMTguMzk0NSAxNC4wODMxIDE0IDE4LjUyODQgMTQgMjRDMTQgMjkuNDcxNiAxOC4zOTQ1IDMzLjkxNjkgMjMuODQ2NiAzMy45OTg4QzIzLjkwNzEgMzMuOTk5NSAyMy45Njc3IDMzLjk5OTggMjQuMDI4NCAzNEMyOS41MzgyIDMzLjk4NDcgMzQgMjkuNTEzNCAzNCAyNEMzNCAxOC40ODY2IDI5LjUzODIgMTQuMDE1MyAyNC4wMjg0IDE0Wk0zNiAyNEMzNiAyNy4xNDA5IDM0Ljc5MzMgMjkuOTk5OSAzMi44MTgyIDMyLjEzODhDMzYuNTkxOCAzMC40Nzk0IDM5LjUyNTQgMjcuOTg0IDQxLjQ0NDMgMjUuODExN0M0Mi4zNzEgMjQuNzYyOCA0Mi4zNzEgMjMuMjM3MiA0MS40NDQzIDIyLjE4ODNDMzkuNTI1NCAyMC4wMTYgMzYuNTkxOCAxNy41MjA2IDMyLjgxODIgMTUuODYxMkMzNC43OTMzIDE4LjAwMDEgMzYgMjAuODU5MSAzNiAyNFpNMjQuMDY5NiAzMEMyNy4zODMzIDMwIDMwLjA2OTYgMjcuMzEzNyAzMC4wNjk2IDI0QzMwLjA2OTYgMjMuMDczNyAyOS44NTk3IDIyLjE5NjUgMjkuNDg0OSAyMS40MTMyQzI5LjEyMjkgMjEuNzc1NyAyOC42MjI1IDIyIDI4LjA2OTcgMjJDMjYuOTY1MSAyMiAyNi4wNjk3IDIxLjEwNDYgMjYuMDY5NyAyMEMyNi4wNjk3IDE5LjQ0NzIgMjYuMjk0IDE4Ljk0NjggMjYuNjU2NSAxOC41ODQ4QzI1Ljg3MzIgMTguMjA5OSAyNC45OTU5IDE4IDI0LjA2OTYgMThDMjAuNzU1OSAxOCAxOC4wNjk2IDIwLjY4NjMgMTguMDY5NiAyNEMxOC4wNjk2IDI3LjMxMzcgMjAuNzU1OSAzMCAyNC4wNjk2IDMwWiIvPjwvc3ZnPg==","ear":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTIuMTUzOCAxOEMxMi4xNTM4IDExLjkyNDkgMTcuNDU3NSA3IDIzLjk5OTkgN0MzMC41NDIzIDcgMzUuODQ1OSAxMS45MjQ5IDM1Ljg0NTkgMThDMzUuODQ1OSAyMS44MDY5IDMzLjc2NDIgMjUuMTYyNyAzMC41OTUyIDI3LjEzOUMyNy45MDcxIDI4LjgxNTMgMjUuMDc2OCAzMS40NTM5IDI1LjA3NjggMzQuOTExM1YzNUMyNS4wNzY4IDM4LjMxMzcgMjIuMTgzOSA0MSAxOC42MTUzIDQxQzE1LjA0NjcgNDEgMTIuMTUzOCAzOC4zMTM3IDEyLjE1MzggMzVWMzNIMTBWMzVDMTAgMzkuNDE4MyAxMy44NTcyIDQzIDE4LjYxNTMgNDNDMjMuMzczNCA0MyAyNy4yMzA2IDM5LjQxODMgMjcuMjMwNiAzNVYzNC45MTEzQzI3LjIzMDYgMzIuNTA3NSAyOS4yNDQgMzAuMzkwOCAzMS43OTYgMjguNzk5M0MzNS41MzUzIDI2LjQ2NzQgMzcuOTk5OCAyMi41MDEyIDM3Ljk5OTggMThDMzcuOTk5OCAxMC44MjAzIDMxLjczMTggNSAyMy45OTk5IDVDMTYuMjY4IDUgMTAgMTAuODIwMyAxMCAxOEgxMi4xNTM4Wk0yMyAxNEMyMS4wNTIzIDE0IDE5LjQ3MiAxNS4zMTQ2IDE5LjA4ODggMTcuMDE5NUwxOS4xMTY2IDE3LjAyMDlDMTkuOTMwMSAxNy4wNjIxIDIxLjAzNDYgMTcuMTc3OSAyMi4xNTQ4IDE3LjQ4NDRDMjMuMjY2MiAxNy43ODg0IDI0LjQ2NjcgMTguMjk5OSAyNS40MDE3IDE5LjE4MDlDMjYuMzY2NSAyMC4wODk5IDI3IDIxLjM0OTggMjcgMjMuMDA3NkMyNyAyMy4wMzc5IDI2Ljk5ODYgMjMuMDY4MSAyNi45OTU5IDIzLjA5ODJDMjYuODQ5NSAyNC43MDcyIDI2LjQ1NTUgMjUuOTM3NyAyNS44NTkxIDI2Ljg2MDJDMjUuMjUzNSAyNy43OTcgMjQuNDcyOSAyOC4zNjMyIDIzLjY1NzEgMjguNjg0MUMyMi44NTkzIDI4Ljk5ODEgMjIuMDU4OSAyOS4wNjU4IDIxLjQwODEgMjkuMDY1OEMyMS4wODA5IDI5LjA2NTggMjAuNzc5IDI5LjA0ODQgMjAuNTMwNCAyOS4wMzI2TDIwLjQzMTUgMjkuMDI2MkMyMC4zMTIxIDI5LjAxODUgMjAuMjE0NSAyOS4wMTIyIDIwLjEzMTYgMjkuMDA4MkMyMC4xMTk0IDI5LjAyOTIgMjAuMTA1NSAyOS4wNTQ2IDIwLjA4OTggMjkuMDg1QzE5Ljk4ODcgMjkuMjgxOCAxOS45MTI0IDI5LjQ4OTEgMTkuODEzMSAyOS43NTkxQzE5Ljc0OTIgMjkuOTMzIDE5LjY3NTYgMzAuMTMzIDE5LjU3OTcgMzAuMzcyOUMxOS4zNjk4IDMwLjg5NzkgMTkuMDY4OCAzMS41NTA4IDE4LjU2MjUgMzIuMDcyMkMxOC4wMTkxIDMyLjYzMTcgMTcuMjc4OCAzMyAxNi4zMTEzIDMzQzE1LjQ3MzQgMzMgMTQuNzc5IDMyLjgwNzYgMTQuMjM0NSAzMi40MzUxQzEzLjY4NzUgMzIuMDYxMSAxMy4zNzQ0IDMxLjU2MiAxMy4yMDM1IDMxLjA5NDRDMTMuMDM2MyAzMC42MzcyIDEzIDMwLjE5OTYgMTMgMjkuODkyNEMxMyAyOS43MzUzIDEzLjAwOTUgMjkuNjAyNiAxMy4wMTk3IDI5LjUwNTZDMTMuMDI0OCAyOS40NTY4IDEzLjAzMDEgMjkuNDE2MyAxMy4wMzQ2IDI5LjM4NTVDMTMuMDM2OSAyOS4zNyAxMy4wMzg5IDI5LjM1NyAxMy4wNDA3IDI5LjM0NjRMMTMuMDQzIDI5LjMzMjRMMTMuMDQ0IDI5LjMyNjlMMTMuMDQ0NCAyOS4zMjQ1TDEzLjA0NDYgMjkuMzIzNEMxMy4wNDQ3IDI5LjMyMjggMTMuMDQ0OCAyOS4zMjIzIDE0LjAyODUgMjkuNTAyMUMxNS4wMTIyIDI5LjY4MTkgMTUuMDEyMyAyOS42ODE0IDE1LjAxMjQgMjkuNjgwOUwxNS4wMTI5IDI5LjY3ODJMMTUuMDEzNCAyOS42NzU0TDE1LjAxMzkgMjkuNjcyMkMxNS4wMTM5IDI5LjY3MjcgMTUuMDEzNiAyOS42NzQyIDE1LjAxMzQgMjkuNjc1NEMxNS4wMTI2IDI5LjY4MTIgMTUuMDEwOSAyOS42OTM4IDE1LjAwODkgMjkuNzEzM0MxNS4wMDQ3IDI5Ljc1MjggMTUgMjkuODE1MyAxNSAyOS44OTI0QzE1IDMwLjA1MzYgMTUuMDIwNyAzMC4yNDA0IDE1LjA4MTkgMzAuNDA3N0MxNS4xMzkyIDMwLjU2NDYgMTUuMjI1NiAzMC42OSAxNS4zNjM1IDMwLjc4NDNDMTUuNTAzNyAzMC44ODAyIDE1Ljc3OTYgMzEgMTYuMzExMyAzMUMxNi43MTM1IDMxIDE2Ljk0MzQgMzAuODY4NyAxNy4xMjc2IDMwLjY3ODlDMTcuMzQ5IDMwLjQ1MDkgMTcuNTMzIDMwLjEwNDYgMTcuNzIyNiAyOS42MzA0QzE3Ljc2ODYgMjkuNTE1NCAxNy44MiAyOS4zNzczIDE3Ljg3NTIgMjkuMjI4OUMxOC4wMDU1IDI4Ljg3ODIgMTguMTU3MyAyOC40Njk4IDE4LjMxMTEgMjguMTcwN0MxOC4zNDQ2IDI4LjEwNTQgMTguMzg0MSAyOC4wMzMzIDE4LjQzMDIgMjcuOTU3OEMxOC45ODcxIDI2LjUzNSAxOS44NDc2IDI0LjA0MjcgMTkuNSAyM0MxOS4yNjc0IDIyLjMwMjEgMTguODE4MyAyMS42MDQzIDE4LjQwNDUgMjEuMDU3NEMxNy44OTk5IDIwLjYzNDYgMTcuNTE1OCAyMC4yMjc0IDE3LjI4NCAxOS43Mzg4QzE2Ljk5NzcgMTkuMTM1MyAxNi45OTg4IDE4LjUwNDIgMTYuOTk5OSAxNy45MjQzTDE3IDE3LjgyMDlDMTcgMTQuNTcyIDE5LjcyMSAxMiAyMyAxMkMyNi4yNzkgMTIgMjkgMTQuNTcyIDI5IDE3LjgyMDlIMjdDMjcgMTUuNzQ0NyAyNS4yNDM4IDE0IDIzIDE0Wk0yMC4xOTIzIDI4LjkxOTJDMjAuMTkyMyAyOC45MTk3IDIwLjE4OTMgMjguOTIzNSAyMC4xODMyIDI4LjkyOTJDMjAuMTg5MiAyOC45MjE2IDIwLjE5MjMgMjguOTE4OCAyMC4xOTIzIDI4LjkxOTJaIi8+PC9zdmc+","blood-drop":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjQgNEwyMy4zMDk4IDQuNjYwMjFMMjMuMzA2MSA0LjY2MzhMMjMuMjk3MyA0LjY3MjI3TDIzLjI2NDggNC43MDM2NkMyMy4yMzY3IDQuNzMwOTUgMjMuMTk1NiA0Ljc3MDkgMjMuMTQyNiA0LjgyMzAzQzIzLjAzNjYgNC45MjcyOCAyMi44ODI2IDUuMDgwMjkgMjIuNjg3NCA1LjI3ODI3QzIyLjI5NyA1LjY3NDE3IDIxLjc0MTcgNi4yNTAyOSAyMS4wNzYzIDYuOTc2MzJDMTkuNzQ2NSA4LjQyNzIzIDE3Ljk3MTkgMTAuNDgyNiAxNi4xOTUxIDEyLjg5OTVDMTIuNjgxNSAxNy42Nzg4IDkgMjQuMDgwOSA5IDMwLjA4MDFDOSAzNy44NDUgMTUuNzk2IDQ0IDI0IDQ0QzMyLjIwNCA0NCAzOSAzNy44NDUgMzkgMzAuMDgwMUMzOSAyNC4wODA5IDM1LjMxODUgMTcuNjc4OCAzMS44MDQ5IDEyLjg5OTVDMzAuMDI4MSAxMC40ODI2IDI4LjI1MzUgOC40MjcyMyAyNi45MjM3IDYuOTc2MzJDMjYuMjU4MyA2LjI1MDI5IDI1LjcwMyA1LjY3NDE3IDI1LjMxMjYgNS4yNzgyN0MyNS4xMTc0IDUuMDgwMjkgMjQuOTYzNCA0LjkyNzI4IDI0Ljg1NzQgNC44MjMwM0MyNC44MDQ0IDQuNzcwOSAyNC43NjM0IDQuNzMwOTUgMjQuNzM1MiA0LjcwMzY2TDI0LjcwMjcgNC42NzIyN0wyNC42OTM5IDQuNjYzOEwyNC42OTAyIDQuNjYwMjFMMjQgNFpNMTUuNDY0OSAzMS4zOTg1QzE1LjI5NDMgMzAuODcxNiAxNC43MzAxIDMwLjU4MzMgMTQuMjA0OSAzMC43NTQ1QzEzLjY3OTYgMzAuOTI1NyAxMy4zOTIyIDMxLjQ5MTUgMTMuNTYyOCAzMi4wMTgzQzE0LjMxMzMgMzQuMzM0OSAxNS43NzU3IDM2LjM1MzYgMTcuNzQwNCAzNy43ODUzQzE5LjcwNTIgMzkuMjE3IDIyLjA3MTQgMzkuOTg4MiAyNC41IDM5Ljk4ODJDMjUuMDUyMyAzOS45ODgyIDI1LjUgMzkuNTM5MSAyNS41IDM4Ljk4NTJDMjUuNSAzOC40MzEzIDI1LjA1MjMgMzcuOTgyMiAyNC41IDM3Ljk4MjJDMjIuNDkzOCAzNy45ODIyIDIwLjUzOTEgMzcuMzQ1MiAxOC45MTYgMzYuMTYyNUMxNy4yOTMgMzQuOTc5OCAxNi4wODQ5IDMzLjMxMjEgMTUuNDY0OSAzMS4zOTg1WiIvPjwvc3ZnPg==","joints":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTkgNEMxOS41NTIzIDQgMjAgNC40NDc3MiAyMCA1TDIwIDEzLjM0MzJDMjAgMTQuNDA0IDE5LjU3ODYgMTUuNDIxNCAxOC44Mjg0IDE2LjE3MTZMMTguMzI0NiAxNi42NzU1QzE3LjA0MDcgMTcuOTU5MyAxNy4wNDA3IDIwLjA0MDggMTguMzI0NiAyMS4zMjQ2QzE5LjMyNTEgMjIuMzI1MSAyMC44NTM3IDIyLjU3MzIgMjIuMTE5MyAyMS45NDA0TDIyLjM2MTcgMjEuODE5MkMyMy4zOTMgMjEuMzAzNSAyNC42MDcgMjEuMzAzNSAyNS42MzgzIDIxLjgxOTJMMjUuODgwNyAyMS45NDA0QzI3LjE0NjMgMjIuNTczMiAyOC42NzQ5IDIyLjMyNTEgMjkuNjc1NCAyMS4zMjQ2QzMwLjk1OTMgMjAuMDQwOCAzMC45NTkzIDE3Ljk1OTMgMjkuNjc1NCAxNi42NzU1TDI5LjE3MTYgMTYuMTcxNkMyOC40MjE0IDE1LjQyMTQgMjggMTQuNDA0IDI4IDEzLjM0MzJMMjggNUMyOCA0LjQ0NzcyIDI4LjQ0NzcgNCAyOSA0QzI5LjU1MjMgNCAzMCA0LjQ0NzcyIDMwIDVWNy4wMjQyNUMzNi45OTEyIDkuNDk1MjcgNDIgMTYuMTYyNyA0MiAyNEM0MiAzMS44MzczIDM2Ljk5MTIgMzguNTA0OCAzMCA0MC45NzU4VjQzQzMwIDQzLjU1MjMgMjkuNTUyMyA0NCAyOSA0NEMyOC40NDc3IDQ0IDI4IDQzLjU1MjMgMjggNDNMMjggMzQuNjU2OUMyOCAzMy41OTYgMjguNDIxNCAzMi41Nzg2IDI5LjE3MTYgMzEuODI4NEwyOS42NzU0IDMxLjMyNDZDMzAuOTU5MyAzMC4wNDA4IDMwLjk1OTMgMjcuOTU5MyAyOS42NzU0IDI2LjY3NTVDMjguNjc0OSAyNS42NzQ5IDI3LjE0NjMgMjUuNDI2OCAyNS44ODA3IDI2LjA1OTdMMjUuNjM4MyAyNi4xODA5QzI0LjYwNyAyNi42OTY1IDIzLjM5MyAyNi42OTY1IDIyLjM2MTcgMjYuMTgwOUwyMi4xMTkzIDI2LjA1OTdDMjAuODUzNyAyNS40MjY4IDE5LjMyNTEgMjUuNjc0OSAxOC4zMjQ2IDI2LjY3NTVDMTcuMDQwNyAyNy45NTkzIDE3LjA0MDcgMzAuMDQwNyAxOC4zMjQ2IDMxLjMyNDZMMTguODI4NCAzMS44Mjg0QzE5LjU3ODYgMzIuNTc4NiAyMCAzMy41OTYgMjAgMzQuNjU2OUwyMCA0M0MyMCA0My41NTIzIDE5LjU1MjMgNDQgMTkgNDRDMTguNDQ3NyA0NCAxOCA0My41NTIzIDE4IDQzVjQwLjk3NThDMTEuMDA4OCAzOC41MDQ4IDYgMzEuODM3MyA2IDI0QzYgMTYuMTYyNyAxMS4wMDg4IDkuNDk1MjcgMTggNy4wMjQyNVY1QzE4IDQuNDQ3NzIgMTguNDQ3NyA0IDE5IDRaIi8+PC9zdmc+","diabetes":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik00Mi45ODIyIDI4Ljk0MTlDNDIuOTgzNSAzMC41NDE5IDQxLjY2NDYgMzEuODAwMSAzOS45ODQ2IDMxLjgwMTVDMzguMzA0NiAzMS44MDI5IDM2Ljk4MzUgMzAuNTQ2OCAzNi45ODIyIDI4Ljk0NjhDMzYuOTgwOSAyNy4zNDY4IDM5Ljk3OCAyMy44MDE1IDM5Ljk3OCAyMy44MDE1QzM5Ljk3OCAyMy44MDE1IDQyLjk4MSAyNy40NTYyIDQyLjk4MjIgMjguOTQxOVoiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNC4xMjU2IDE3LjU5NzlMNDEuODQ0NyAxNy41ODM0QzQzLjAyIDE3LjU4MjQgNDMuOTczNiAxOC41MzQ0IDQzLjk3NDUgMTkuNzA5N0M0My45NzU1IDIwLjg4NSA0My4wMjM1IDIxLjgzODYgNDEuODQ4MiAyMS44Mzk2TDQxLjg0MzEgMjEuODM5NkM0MS45MjkgMjEuNjcyMSA0MS45NzYgMjEuNDkwMiA0MS45NzU4IDIxLjNDNDEuOTc1MiAyMC40NzE2IDQxLjA3OTIgMTkuODAwOCAzOS45NzQ2IDE5LjgwMTdDMzguODcgMTkuODAyNiAzNy45NzUyIDIwLjQ3NDkgMzcuOTc1OCAyMS4zMDMzQzM3Ljk3NiAyMS40OTM1IDM4LjAyMzMgMjEuNjc1MyAzOC4xMDk1IDIxLjg0MjZMMjUuMDg3NCAyMS44NTMzTDI1LjA4ODMgMjIuOTE3M0wzMS45NzcyIDIyLjkxMTdDMzMuMDgxNyAyMi45MTA4IDMzLjk3NzkgMjMuODA1NSAzMy45Nzg4IDI0LjkxTDMzLjk3OSAyNS4xNjYyQzMzLjk3OTkgMjYuMjcwOCAzMy4wODUyIDI3LjE2NjkgMzEuOTgwNiAyNy4xNjc4TDI1LjA5MTggMjcuMTczNUwyNS4wOTI2IDI4LjIzNzVMMzAuODcwNCAyOC4yMzI4QzMxLjk3NSAyOC4yMzE5IDMyLjg3MTEgMjkuMTI2NiAzMi44NzIgMzAuMjMxMkwzMi44NzIzIDMwLjQ4NzNDMzIuODczMiAzMS41OTE5IDMxLjk3ODUgMzIuNDg4IDMwLjg3MzkgMzIuNDg5TDIyLjg3MzkgMzIuNDk1NUwyMi44NzQ4IDMzLjU1OTVMMjYuOTg1OSAzMy41NTYyQzI4LjA5MDQgMzMuNTU1MyAyOC45ODY2IDM0LjQ1IDI4Ljk4NzUgMzUuNTU0NUwyOC45ODc3IDM1LjgxMDdDMjguOTg4NiAzNi45MTUzIDI4LjA5MzkgMzcuODExNCAyNi45ODk0IDM3LjgxMjNMMTkuNTQ0OSAzNy44MTg0TDE1LjQ0NTYgMzcuODIxOEM5LjExODQ4IDM3LjgyNyAzLjk4NTE3IDMyLjcwMjEgMy45Nzk5OCAyNi4zNzVDMy45NzYxNyAyMS43MjA0IDYuNzg4OTQgMTcuNTI2MiAxMS4wOTY3IDE1Ljc2MzFMMjMuOTc5NCAxMC40OTAzQzI0Ljk1MyAxMC4wOTE4IDI2LjA3MjkgMTAuNDAyMSAyNi43MDI2IDExLjI0NDlDMjcuNTgyOSAxMi40MjMxIDI3LjE1MTQgMTQuMTEzIDI1LjgxNDEgMTQuNzI1MUwyMy43MDg3IDE1LjY4ODZDMjIuNzMxNiAxNi4xMzU3IDIzLjA1MTEgMTcuNTk4OCAyNC4xMjU2IDE3LjU5NzlaIi8+PC9zdmc+","blood-pressure":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik02IDE4LjcyNDFDNiAxMi42NDA5IDEwLjAzNTkgNyAxNS41NjI1IDdDMTkuMzk3NiA3IDIyLjI0MzQgOS41MzA4OCAyNCAxMy4xMjExQzI1Ljc1NjUgOS41MzExMSAyOC42MDIyIDcgMzIuNDM3NSA3QzM3Ljk2NDcgNyA0MiAxMi42NDE5IDQyIDE4LjcyNDFDNDIgMTkuODAyNyA0MS44NzY1IDIwLjg1NTQgNDEuNjQ5OSAyMS44NzkxQzM5LjcyNDcgMTkuNTEyMiAzNi43ODg5IDE4IDMzLjUgMThDMjcuNzAxIDE4IDIzIDIyLjcwMSAyMyAyOC41QzIzIDMyLjY1MzcgMjUuNDExOCAzNi4yNDQgMjguOTExNSAzNy45NDdDMjYuMTIzNCAzOS45MDgyIDI0IDQxIDI0IDQxQzI0IDQxIDYgMzIuMzA0NSA2IDE4LjcyNDFaIi8+IDxwYXRoIGQ9Ik0zNiAyOUMzNiAzMC4xMDQ2IDM1LjEwNDYgMzEgMzQgMzFDMzIuODk1NCAzMSAzMiAzMC4xMDQ2IDMyIDI5QzMyIDI4Ljg4MTIgMzIuMDEwNCAyOC43NjQ5IDMyLjAzMDIgMjguNjUxOEwyOS42MTA4IDI2LjIzMjRMMzEuMDI1MSAyNC44MTgyTDMzLjMyNCAyNy4xMTcxQzMzLjUzNTEgMjcuMDQxMyAzMy43NjI3IDI3IDM0IDI3QzM1LjEwNDYgMjcgMzYgMjcuODk1NCAzNiAyOVoiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00MiAyOC41QzQyIDMzLjE5NDQgMzguMTk0NCAzNyAzMy41IDM3QzI4LjgwNTYgMzcgMjUgMzMuMTk0NCAyNSAyOC41QzI1IDIzLjgwNTYgMjguODA1NiAyMCAzMy41IDIwQzM4LjE5NDQgMjAgNDIgMjMuODA1NiA0MiAyOC41Wk00MCAyOC41QzQwIDMyLjA4OTkgMzcuMDg5OSAzNSAzMy41IDM1QzI5LjkxMDEgMzUgMjcgMzIuMDg5OSAyNyAyOC41QzI3IDI0LjkxMDEgMjkuOTEwMSAyMiAzMy41IDIyQzM3LjA4OTkgMjIgNDAgMjQuOTEwMSA0MCAyOC41WiIvPjwvc3ZnPg==","heart-organ":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0yMC4wMDAzIDZIMjQuMDAwM1Y4LjY0MzgzQzI1LjI3MjYgOC41NjYzNSAyNi41MDU4IDguNjQwNDMgMjcuNjEzOSA4Ljg3NDM1QzIyLjkxMzUgMTAuNzI0NCAyMC43NTA5IDE1LjQ3ODggMjAuMzk2OCAxNi4yNTc0TDIwLjM3NSAxNi4zMDUxQzE5LjIyNjQgMTYuMTMwNyAxNy45ODIgMTUuOTg1NyAxNi44MDQ1IDE1Ljk5NjVDMTUuNTkxMSAxNi4wOTk5IDE0LjQxMzggMTYuMjc5MiAxMi40NzQ5IDE3LjM3MTNDMTIuMjAxNSAxNy41NjQ1IDExLjgzMjkgMTcuODgxNCAxMS4zMzIgMTguMzY0NkMxMS4yOTU2IDE4LjMzODQgMTEuMjU2NiAxOC4zMTQxIDExLjIwNTYgMTguMjgyMkMxMS4xNjQ4IDE4LjI1NjcgMTEuMTE2MSAxOC4yMjY0IDExLjA1NDkgMTguMTg2NEMxMC43NzggMTguMDA1NSAxMC4zNzM3IDE3Ljc2MDcgOS44ODA3IDE3LjUxNjJDOC44NjUxMiAxNy4wMTIzIDcuNjE5MzMgMTYuNTgyNiA2LjM5ODQ0IDE2LjU4MjZWMTIuNzA0M0M4LjUwOTQ5IDEyLjcwNDMgMTAuNDA3NSAxMy40MjEgMTEuNzAyNyAxNC4wNjM2QzEyLjE1MiAxNC4yODY1IDEyLjU0NjMgMTQuNTA5MyAxMi44NzI2IDE0LjcwNzNDMTMuMTYxMyAxNC4wOTExIDEzLjU0MjIgMTMuNTE4IDEzLjk5NzYgMTIuOTg5NkwxMS44MDEgOS41NDI3MkwxNS4zMjIgNy4yNTYxOEwxNy4zNDg1IDEwLjQzNjNDMTguMTgzMSAxMC4wMDU5IDE5LjA3ODMgOS42NDg3NiAyMC4wMDAzIDkuMzY4MDhWNloiLz4gPHBhdGggZD0iTTMwLjc1NjcgMTQuNjkxQzI5LjI5OSAxNS4zNjY3IDI4LjAzNzIgMTYuNDc3NCAyNi44OTk2IDE4LjYxNTRDMjYuODk5NiAxOC42MTU0IDI0LjM3NTcgMTcuNDYxMiAyMi4zMjgxIDE2Ljg2MTNDMjMuODk5NiAxMy42NzUzIDI1LjcyODMgMTEuODgyNyAyOC40MjUgMTAuNjMyN0MzMS4wMzM2IDkuNDIzNTMgMzQuMTQ1NiA5LjExMzkyIDM3Ljg0MjUgOS4yNDE2N0wzNy42Njc1IDE0LjAwMDFDMzQuMjU2NCAxMy44ODIyIDMyLjMwMjQgMTMuOTc0NSAzMC43NTY3IDE0LjY5MVoiLz4gPHBhdGggZD0iTTEzLjI4MSAxOS4yMTk1QzYuMDE4MzMgMjUuNjk3NSAxNi4zOTM1IDQxLjg5MjUgMjQuNjkzOCA0MS44OTI1QzMyLjk5NCA0MS44OTI1IDQ0LjQyMzIgMjUuNzExOSAzNi4xMDY2IDE4LjI5NDFDMzUuOTE0NyAxOC4xMjI5IDM1Ljc0NjcgMTcuOTY4OSAzNS41OTA3IDE3LjgyNTlDMzQuOTAzMyAxNy4xOTU2IDM0LjQ0NTggMTYuNzc2MiAzMy4xNzc0IDE2LjAyMkMzMC42MjUxIDE2LjAyMiAyOS4wODcgMTguNTc1MSAyOC4zODY4IDIwLjEzMDVDMjguMzUxMiAyMC4yMDk1IDI4LjMwNzMgMjAuMjgzMiAyOC4yNTY1IDIwLjM1MDhMMjYuNjQyMyAyNC44NDE0TDI2LjA2MDYgMjYuOTI5NkMyNS45OTkyIDI3LjE1MDEgMjYuMDE1MiAyNy4zODQ5IDI2LjEwNjEgMjcuNTk1TDI2Ljc4NTUgMjkuMTY1MkwzMC4zMDM1IDI4Ljc1NjlMMzAuNTM0MSAzMC43NDM1TDI3LjIyNTQgMzEuMTI3NkwyNy40NDA0IDM0LjI3OTRMMjUuNDQ1MSAzNC40MTU1TDI1LjE3NjggMzAuNDgzN0wyNC4yNzA2IDI4LjM4OTJDMjMuOTk3OSAyNy43NTkgMjMuOTQ5NyAyNy4wNTQzIDI0LjEzMzkgMjYuMzkyOUwyNC4xNTEzIDI2LjMzMDVMMjIuMTE3MyAyNy4yNTAzTDIwLjc4NzQgMzAuNjEyMUwxOC45Mjc2IDI5Ljg3NjRMMTkuOTgwOSAyNy4yMTRMMTYuNzcwNCAyNi40NTc2TDE3LjIyOSAyNC41MTA5TDIxLjIzNDUgMjUuNDU0NkwyNC44OTEgMjMuODAwOUwyNi4xMjA2IDIwLjM4MDRDMjIuOTUyNiAxOC44OTIgMTYuNDQ2OSAxNi4zOTU2IDEzLjI4MSAxOS4yMTk1WiIvPjwvc3ZnPg==","blood-vessel":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTcuOTk5NiA2VjI1LjM3OThMMTUuMDc0MyAyMy4zNkwxNS4xNjYgMjMuMzQ5OUwxNC4yMDA1IDE0LjU5MzFMMTIuMjEyNSAxNC44MTIzTDEyLjk5NjggMjEuOTI1NUw2LjM3OTk4IDE3LjM1NjdMNC44NzMwNSAyMy4zODQ0TDkuMjkyOTIgMjYuODczNkw1LjIzODA2IDI3Ljg5NTJMNS43MjY2NSAyOS44MzQ2TDExLjI3MzUgMjguNDM3MUwxNy42MjIxIDMzLjQ0ODlMMTcuNjI4MyAzMy40NTM3QzE3Ljg2MDcgMzMuNjMxMyAxNy45OTk2IDMzLjkxMDUgMTcuOTk5NiAzNC4yMDk1VjQySDI3Ljk5OTZWMjcuMTEzNUMyNy45OTk2IDI2Ljc3ODMgMjguMTg5NiAyNi40NTUgMjguNTE5IDI2LjI4NDFMMzMuNjcgMjMuNjExMkw0MS4yNjMyIDI1LjQ1ODJMNDEuNzM2IDIzLjUxNDhMMzYuMjk3OCAyMi4xOTJMNDIuMjc3NyAxOC45NDM3TDQwLjAwOTQgMTMuNjUxTDMyLjQzMzMgMTcuMjQ3OUwzMy40NzYyIDEyLjUxMjRMMzEuNTIzIDEyLjA4MjJMMzAuMTQzIDE4LjM0ODFMMjcuOTk5NiAxOS40Mjk1VjZIMTcuOTk5NlpNMjMuMjI2NSA4Ljg0OTUxQzIzLjUxNzkgOS4zMTg2OCAyMy4zNzM4IDkuOTM1MjIgMjIuOTA0NiAxMC4yMjY2QzIyLjQzNTQgMTAuNTE4IDIxLjgxODkgMTAuMzczOCAyMS41Mjc1IDkuOTA0NjdDMjEuMjM2MSA5LjQzNTUgMjEuMzgwMyA4LjgxODk2IDIxLjg0OTQgOC41Mjc1OUMyMi4zMTg2IDguMjM2MjEgMjIuOTM1MiA4LjM4MDM0IDIzLjIyNjUgOC44NDk1MVpNMjQuOTA0NiAxNC4yMjY2QzI1LjM3MzggMTMuOTM1MiAyNS41MTc5IDEzLjMxODcgMjUuMjI2NSAxMi44NDk1QzI0LjkzNTIgMTIuMzgwMyAyNC4zMTg2IDEyLjIzNjIgMjMuODQ5NCAxMi41Mjc2QzIzLjM4MDMgMTIuODE5IDIzLjIzNjEgMTMuNDM1NSAyMy41Mjc1IDEzLjkwNDdDMjMuODE4OSAxNC4zNzM4IDI0LjQzNTQgMTQuNTE4IDI0LjkwNDYgMTQuMjI2NlpNMjIuOTA0NiAyMy4yMjY2QzIzLjM3MzggMjIuOTM1MiAyMy41MTc5IDIyLjMxODcgMjMuMjI2NSAyMS44NDk1QzIyLjkzNTIgMjEuMzgwMyAyMi4zMTg2IDIxLjIzNjIgMjEuODQ5NCAyMS41Mjc2QzIxLjM4MDMgMjEuODE5IDIxLjIzNjEgMjIuNDM1NSAyMS41Mjc1IDIyLjkwNDdDMjEuODE4OSAyMy4zNzM4IDIyLjQzNTQgMjMuNTE4IDIyLjkwNDYgMjMuMjI2NlpNMjQuMjI2NSAyOC44NDk1QzI0LjUxNzkgMjkuMzE4NyAyNC4zNzM4IDI5LjkzNTIgMjMuOTA0NiAzMC4yMjY2QzIzLjQzNTQgMzAuNTE4IDIyLjgxODkgMzAuMzczOCAyMi41Mjc1IDI5LjkwNDdDMjIuMjM2MSAyOS40MzU1IDIyLjM4MDMgMjguODE5IDIyLjg0OTQgMjguNTI3NkMyMy4zMTg2IDI4LjIzNjIgMjMuOTM1MiAyOC4zODAzIDI0LjIyNjUgMjguODQ5NVpNMjIuOTA0NiAzOS4yMjY2QzIzLjM3MzggMzguOTM1MiAyMy41MTc5IDM4LjMxODcgMjMuMjI2NSAzNy44NDk1QzIyLjkzNTIgMzcuMzgwMyAyMi4zMTg2IDM3LjIzNjIgMjEuODQ5NCAzNy41Mjc2QzIxLjM4MDMgMzcuODE5IDIxLjIzNjEgMzguNDM1NSAyMS41Mjc1IDM4LjkwNDdDMjEuODE4OSAzOS4zNzM4IDIyLjQzNTQgMzkuNTE4IDIyLjkwNDYgMzkuMjI2NloiLz48L3N2Zz4=","thyroid":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjEuNTg0MyAxMC4wODc0TDIxLjU3ODIgMTAuMDkyOEMyMS41NzQgMTAuMDE5NCAyMS41Njk4IDkuOTQxNjMgMjEuNTY1NCA5Ljg1OTA1TDIxLjU1NyA5LjcwMTQxQzIxLjUyMSA5LjA0MDU4IDIxLjQ2NTQgOC4wNDA2IDIxLjA1OTEgNy4yNTA1MUMyMC44Mzg1IDYuODIxNCAyMC40OTYyIDYuNDEyMDggMTkuOTc1NyA2LjE1MzI5QzE5LjQ2MTMgNS44OTc0NyAxOC44NzI5IDUuODM4NTQgMTguMjQ1IDUuOTI1QzE3LjY4ODMgNi4wMDE2NiAxNy4xOTQ1IDYuMjI1ODkgMTYuODA0NyA2LjYwMzQ4QzE2LjQyMjYgNi45NzM2MiAxNi4xOTU3IDcuNDM3MjYgMTYuMDcwOSA3LjkxMDY0QzE1LjgyODUgOC44MjkzIDE1LjkzMTQgOS45MjY5NSAxNi4xODE4IDEwLjk4MzdDMTYuNjg4MSAxMy4xMTk5IDE3LjkxOTQgMTUuNTg0MSAxOS4zMDM5IDE3LjI2MDNDMTkuODM2NiAxNy45MDUyIDIwLjAwMDEgMTguODc3IDIwLjAwMDEgMTkuMjk1NkwyMC4wMDAxIDIxLjVMMjIuMDAwMSAyMlYyMC42ODVDMjIuODgyNyAyMC4zNTcgMjMuNDc4OSAyMC4yMDcgMjQuMDM4IDIwLjE5NTVDMjQuNTc5OSAyMC4xODQ0IDI1LjE1ODQgMjAuMzAzNSAyNi4wMDAxIDIwLjY1MTNWMjJMMjguMDAwMSAyMS41TDI4LjAwMDEgMTkuMjk1NkMyOC4wMDAxIDE4Ljg3NyAyOC4xNjM2IDE3LjkwNTIgMjguNjk2MyAxNy4yNjAzQzMwLjA3MTUgMTUuNTk1MyAzMS4zNjQyIDEzLjE0MjIgMzEuOTM1OCAxMS4wMTIzQzMyLjIxNzkgOS45NjEwMiAzMi4zNTkyIDguODYzODMgMzIuMTQ3NCA3Ljk0MTg0QzMyLjAzODEgNy40NjU2MiAzMS44MjQzIDYuOTkzMjggMzEuNDQ1MyA2LjYxNDQ3QzMxLjA1ODMgNi4yMjc1OSAzMC41NjIxIDYuMDAxNzggMzAuMDA0NSA1LjkyNUMyOS4zNzY3IDUuODM4NTQgMjguNzg4MyA1Ljg5NzQ3IDI4LjI3MzggNi4xNTMyOUMyNy43NTM0IDYuNDEyMDggMjcuNDExMSA2LjgyMTQgMjcuMTkwNCA3LjI1MDUxQzI2Ljc4NDIgOC4wNDA2IDI2LjcyODYgOS4wNDA1OCAyNi42OTI2IDkuNzAxNDFMMjYuNjg0MSA5Ljg1OTAzQzI2LjY3OTggOS45NDE2MiAyNi42NzU2IDEwLjAxOTQgMjYuNjcxNCAxMC4wOTI4TDI2LjY2NTMgMTAuMDg3NEMyNi4xODc5IDkuNjYyMTIgMjUuNTU2MSA5LjUxNzI5IDI1LjEzMDIgOS40NTQ4OEMyNC44MDQxIDkuNDA3MSAyNC40ODczIDkuMzkzNzcgMjQuMjQ5NSA5LjM5MDA2VjkuMzg4NjRMMjQuMjM2OSA5LjM4ODY0QzI0LjIwMzYgOS4zODg2MyAyNC4xNjYxIDkuMzg4NjMgMjQuMTI0OCA5LjM4ODgzQzI0LjA4MzUgOS4zODg2MyAyNC4wNDU5IDkuMzg4NjMgMjQuMDEyNiA5LjM4ODY0TDI0LjAwMDEgOS4zODg2NFY5LjM5MDA2QzIzLjc2MjMgOS4zOTM3NyAyMy40NDU0IDkuNDA3MSAyMy4xMTkzIDkuNDU0ODhDMjIuNjkzNSA5LjUxNzI5IDIyLjA2MTcgOS42NjIxMiAyMS41ODQzIDEwLjA4NzRaTTIyLjkxNDcgMTEuNTgwN0MyMi45MTUzIDExLjU4MDIgMjIuOTIzNiAxMS41NzM0IDIyLjk0MzYgMTEuNTYyNEMyMi45NTc5IDExLjU1NDQgMjIuOTc2NiAxMS41NDUzIDIzIDExLjUzNTVWMTZIMjVWMTEuNDYyQzI1LjA3ODIgMTEuNDc4NSAyNS4xNDY2IDExLjQ5NzQgMjUuMjA0NCAxMS41MThDMjUuMjUwMiAxMS41MzQ1IDI1LjI4MzQgMTEuNTQ5OSAyNS4zMDYgMTEuNTYyNEMyNS4zMjYgMTEuNTczNSAyNS4zMzQ0IDExLjU4MDMgMjUuMzM1IDExLjU4MDlDMjUuNzU4MyAxMS45NTc5IDI2LjE4OCAxMi4yNzU5IDI2LjYxOTIgMTIuNDIwMUMyNi44NTA5IDEyLjQ5NzcgMjcuMTQ1OSAxMi41NDY2IDI3LjQ2MzQgMTIuNDY5MUMyNy43OTgyIDEyLjM4NzQgMjguMDQ3OSAxMi4xOTIyIDI4LjIxNjQgMTEuOTczMkMyOC41MDE0IDExLjYwMjkgMjguNTc4IDExLjEzMDcgMjguNjE0MiAxMC44NDcxQzI4LjY0OTkgMTAuNTY3MyAyOC42NjY4IDEwLjI0NDggMjguNjgyMSA5Ljk1MjIzTDI4LjY4OTYgOS44MTAxM0MyOC43MzAyIDkuMDYzOTUgMjguNzkxNyA4LjUxMDExIDI4Ljk2OTEgOC4xNjUwMUMyOS4wNDAzIDguMDI2NTMgMjkuMTA2NCA3Ljk3MjkxIDI5LjE2NDQgNy45NDQxQzI5LjIyODMgNy45MTIzMiAyOS4zODgxIDcuODU4OTkgMjkuNzMxNyA3LjkwNjNDMjkuOTEyNiA3LjkzMTIxIDI5Ljk5IDcuOTg3NjIgMzAuMDMxNCA4LjAyODk0QzMwLjA4MDggOC4wNzgzMyAzMC4xNTAxIDguMTgwMTcgMzAuMTk4MiA4LjM4OTU4QzMwLjMwMTQgOC44Mzg4NiAzMC4yNTUxIDkuNTU4NjggMzAuMDA0MiAxMC40OTM5QzI5LjUwOTYgMTIuMzM2OCAyOC4zNTM5IDE0LjUzNDMgMjcuMTU0MyAxNS45ODY3QzI2LjQ4NDYgMTYuNzk3NCAyNi4xODMgMTcuNzkxOCAyNi4wNjUyIDE4LjU0MDNDMjUuMzUwOSAxOC4zMDIxIDI0LjY4NjcgMTguMTgxOCAyMy45OTY5IDE4LjE5NTlDMjMuMzE2NSAxOC4yMDk5IDIyLjY1MzQgMTguMzU1IDIxLjk0MjEgMTguNTg2QzIxLjgyOTQgMTcuODMyNiAyMS41MjkzIDE2LjgxNCAyMC44NDU5IDE1Ljk4NjdDMTkuNjU1NiAxNC41NDU1IDE4LjU2MzIgMTIuMzU5MSAxOC4xMjc5IDEwLjUyMjVDMTcuOTA3NiA5LjU5Mjc2IDE3Ljg4NTMgOC44NzMzOCAxOC4wMDQ3IDguNDIwNzhDMTguMDYwNyA4LjIwODU0IDE4LjEzNjQgOC4wOTc5OSAxOC4xOTYzIDguMDM5OTNDMTguMjQ4NiA3Ljk4OTMyIDE4LjMzNjEgNy45MzEzMyAxOC41MTc5IDcuOTA2M0MxOC44NjE0IDcuODU4OTkgMTkuMDIxMyA3LjkxMjMyIDE5LjA4NTIgNy45NDQxQzE5LjE0MzIgNy45NzI5MSAxOS4yMDkzIDguMDI2NTMgMTkuMjgwNSA4LjE2NTAxQzE5LjQ1NzkgOC41MTAxMSAxOS41MTkzIDkuMDYzOTUgMTkuNTU5OSA5LjgxMDEzTDE5LjU2NzUgOS45NTIxOEMxOS41ODI4IDEwLjI0NDcgMTkuNTk5NyAxMC41NjczIDE5LjYzNTQgMTAuODQ3MUMxOS42NzE1IDExLjEzMDcgMTkuNzQ4MiAxMS42MDI5IDIwLjAzMzEgMTEuOTczMkMyMC4yMDE3IDEyLjE5MjIgMjAuNDUxNCAxMi4zODc0IDIwLjc4NjIgMTIuNDY5MUMyMS4xMDM3IDEyLjU0NjYgMjEuMzk4NyAxMi40OTc3IDIxLjYzMDQgMTIuNDIwMUMyMi4wNjE2IDEyLjI3NTkgMjIuNDkxNCAxMS45NTc4IDIyLjkxNDcgMTEuNTgwN1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNi4wMDAxIDM1LjMxNDlDMjUuMTE3NCAzNS42NDMgMjQuNTIxMiAzNS43OTMgMjMuOTYyIDM1LjgwNDVDMjMuNDIwMiAzNS44MTU2IDIyLjg0MTcgMzUuNjk2NSAyMi4wMDAxIDM1LjM0ODhWMzMuNjY2N0wyMC4wMDAxIDM1LjgzMzRMMjAuMDAwMSAzOEMyMC4wMDAxIDQwLjIwOTEgMjEuNzkwOSA0MiAyNCA0MkMyNi4yMDkxIDQyIDI3Ljk5OTkgNDAuMjA5MiAyOCAzOC4wMDAxTDI4LjAwMDEgMzUuODMzM0wyNi4wMDAxIDMzLjY2NjdMMjYuMDAwMSAzNS4zMTQ5Wk0yNCA0MEMyMi44OTU1IDQwIDIyLjAwMDEgMzkuMTA0NiAyMiAzOC4wMDAxTDIyLjAwMDEgMzcuNDgxMUMyMi42ODk3IDM3LjcwNTIgMjMuMzM0NCAzNy44MTc4IDI0LjAwMzEgMzcuODA0MUMyNC42NjUxIDM3Ljc5MDUgMjUuMzEwNiAzNy42NTI4IDI2LjAwMDEgMzcuNDMyNlYzOEMyNi4wMDAxIDM5LjEwNDYgMjUuMTA0NiA0MCAyNCA0MFoiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMi4zNjE2IDExLjQ1NjRDMTMuMzUzMSAxMi4wODI1IDE0LjE2ODkgMTMuMjE5MSAxNC43NzM3IDE0LjcyNUMxNC45Mjc1IDE1LjEwNzkgMTUuMDc3OCAxNS41MjA3IDE1LjIzNTIgMTUuOTUyNUMxNS43NTM3IDE3LjM3NjEgMTYuMzQ4IDE5LjAwNzcgMTcuMzkyNCAyMC40Njc2QzE4LjY4NjQgMjIuMjc2NCAyMC42MzYyIDIzLjczODEgMjQgMjMuNzM4MUMyNy4zNjM4IDIzLjczODEgMjkuMzEzNiAyMi4yNzY0IDMwLjYwNzYgMjAuNDY3NkMzMS42NTIgMTkuMDA3NyAzMi4yNDYzIDE3LjM3NjEgMzIuNzY0OCAxNS45NTI2QzMyLjkyMjIgMTUuNTIwNyAzMy4wNzI1IDE1LjEwNzkgMzMuMjI2MyAxNC43MjVDMzMuODMxMSAxMy4yMTkxIDM0LjY0NjkgMTIuMDgyNSAzNS42Mzg0IDExLjQ1NjRDMzYuNjgzNCAxMC43OTY1IDM3Ljg2NjMgMTAuNzUwMSAzOC45MTg5IDExLjM1NThDMzkuOTEwMyAxMS45MjYyIDQwLjY3MiAxMy4wMDUyIDQxLjE4MzUgMTQuMzc3NUM0MS43MDEyIDE1Ljc2NjQgNDIgMTcuNTQ5MyA0MiAxOS42ODE5VjI5Ljg2OTFDNDIgMzAuNzE4MiA0MS44MzU5IDMyLjY4NDUgNDAuODgzIDM0LjQ3NzFDMzkuODkzMiAzNi4zMzg5IDM4LjA0NSAzOC4wMDAyIDM0Ljg0NjIgMzguMDAwMkMzMy4yNTEgMzguMDAwMiAzMi4wNjAxIDM3LjU0OTQgMzEuMDkzNiAzNi44NDlDMzAuMjI4OSAzNi4yMjI1IDI5LjU2NzkgMzUuNDA3MSAyOC45OTQzIDM0LjY5OTRMMjguODc4IDM0LjU1NjFDMjguMjQ4NCAzMy43ODE3IDI3LjY5MDEgMzMuMTI3NSAyNi45NjA4IDMyLjY0NTZDMjYuMjYxMSAzMi4xODMzIDI1LjM1NCAzMS44NTA0IDI0IDMxLjg1MDRDMjIuNjQ2IDMxLjg1MDQgMjEuNzM4OSAzMi4xODMzIDIxLjAzOTIgMzIuNjQ1NkMyMC4zMDk5IDMzLjEyNzUgMTkuNzUxNiAzMy43ODE3IDE5LjEyMiAzNC41NTYxTDE5LjAwNTcgMzQuNjk5NUMxOC40MzIxIDM1LjQwNzEgMTcuNzcxMSAzNi4yMjI1IDE2LjkwNjQgMzYuODQ5QzE1LjkzOTkgMzcuNTQ5NCAxNC43NDkgMzguMDAwMiAxMy4xNTM4IDM4LjAwMDJDOS45NTQ5OSAzOC4wMDAyIDguMTA2NzUgMzYuMzM4OSA3LjExNzAzIDM0LjQ3NzFDNi4xNjQwOSAzMi42ODQ1IDYgMzAuNzE4MiA2IDI5Ljg2OTFWMTkuNjgxOUM2IDE3LjU0OTMgNi4yOTg3NyAxNS43NjY0IDYuODE2NDcgMTQuMzc3NUM3LjMyNzk4IDEzLjAwNTIgOC4wODk3MyAxMS45MjYyIDkuMDgxMDkgMTEuMzU1OEMxMC4xMzM3IDEwLjc1MDEgMTEuMzE2NiAxMC43OTY1IDEyLjM2MTYgMTEuNDU2NFpNMTIgMThDMTIgMTguNTUyMyAxMS41NTIzIDE5IDExIDE5QzEwLjQ0NzcgMTkgMTAgMTguNTUyMyAxMCAxOEMxMCAxNy40NDc3IDEwLjQ0NzcgMTcgMTEgMTdDMTEuNTUyMyAxNyAxMiAxNy40NDc3IDEyIDE4Wk0xMyAyM0MxMy41NTIzIDIzIDE0IDIyLjU1MjMgMTQgMjJDMTQgMjEuNDQ3NyAxMy41NTIzIDIxIDEzIDIxQzEyLjQ0NzcgMjEgMTIgMjEuNDQ3NyAxMiAyMkMxMiAyMi41NTIzIDEyLjQ0NzcgMjMgMTMgMjNaTTEyIDI2QzEyIDI2LjU1MjMgMTEuNTUyMyAyNyAxMSAyN0MxMC40NDc3IDI3IDEwIDI2LjU1MjMgMTAgMjZDMTAgMjUuNDQ3NyAxMC40NDc3IDI1IDExIDI1QzExLjU1MjMgMjUgMTIgMjUuNDQ3NyAxMiAyNlpNMTYgMzJDMTYuNTUyMyAzMiAxNyAzMS41NTIzIDE3IDMxQzE3IDMwLjQ0NzcgMTYuNTUyMyAzMCAxNiAzMEMxNS40NDc3IDMwIDE1IDMwLjQ0NzcgMTUgMzFDMTUgMzEuNTUyMyAxNS40NDc3IDMyIDE2IDMyWk0xMyAzMUMxMyAzMS41NTIzIDEyLjU1MjMgMzIgMTIgMzJDMTEuNDQ3NyAzMiAxMSAzMS41NTIzIDExIDMxQzExIDMwLjQ0NzcgMTEuNDQ3NyAzMCAxMiAzMEMxMi41NTIzIDMwIDEzIDMwLjQ0NzcgMTMgMzFaTTE2IDI4QzE2LjU1MjMgMjggMTcgMjcuNTUyMyAxNyAyN0MxNyAyNi40NDc3IDE2LjU1MjMgMjYgMTYgMjZDMTUuNDQ3NyAyNiAxNSAyNi40NDc3IDE1IDI3QzE1IDI3LjU1MjMgMTUuNDQ3NyAyOCAxNiAyOFpNMjEgMjhDMjEgMjguNTUyMyAyMC41NTIzIDI5IDIwIDI5QzE5LjQ0NzcgMjkgMTkgMjguNTUyMyAxOSAyOEMxOSAyNy40NDc3IDE5LjQ0NzcgMjcgMjAgMjdDMjAuNTUyMyAyNyAyMSAyNy40NDc3IDIxIDI4Wk0zNyAxOUMzNi40NDc3IDE5IDM2IDE4LjU1MjMgMzYgMThDMzYgMTcuNDQ3NyAzNi40NDc3IDE3IDM3IDE3QzM3LjU1MjMgMTcgMzggMTcuNDQ3NyAzOCAxOEMzOCAxOC41NTIzIDM3LjU1MjMgMTkgMzcgMTlaTTM0IDIyQzM0IDIyLjU1MjMgMzQuNDQ3NyAyMyAzNSAyM0MzNS41NTIzIDIzIDM2IDIyLjU1MjMgMzYgMjJDMzYgMjEuNDQ3NyAzNS41NTIzIDIxIDM1IDIxQzM0LjQ0NzcgMjEgMzQgMjEuNDQ3NyAzNCAyMlpNMzcgMjdDMzYuNDQ3NyAyNyAzNiAyNi41NTIzIDM2IDI2QzM2IDI1LjQ0NzcgMzYuNDQ3NyAyNSAzNyAyNUMzNy41NTIzIDI1IDM4IDI1LjQ0NzcgMzggMjZDMzggMjYuNTUyMyAzNy41NTIzIDI3IDM3IDI3Wk0zMSAzMUMzMSAzMS41NTIzIDMxLjQ0NzcgMzIgMzIgMzJDMzIuNTUyMyAzMiAzMyAzMS41NTIzIDMzIDMxQzMzIDMwLjQ0NzcgMzIuNTUyMyAzMCAzMiAzMEMzMS40NDc3IDMwIDMxIDMwLjQ0NzcgMzEgMzFaTTM2IDMyQzM1LjQ0NzcgMzIgMzUgMzEuNTUyMyAzNSAzMUMzNSAzMC40NDc3IDM1LjQ0NzcgMzAgMzYgMzBDMzYuNTUyMyAzMCAzNyAzMC40NDc3IDM3IDMxQzM3IDMxLjU1MjMgMzYuNTUyMyAzMiAzNiAzMlpNMzEgMjdDMzEgMjcuNTUyMyAzMS40NDc3IDI4IDMyIDI4QzMyLjU1MjMgMjggMzMgMjcuNTUyMyAzMyAyN0MzMyAyNi40NDc3IDMyLjU1MjMgMjYgMzIgMjZDMzEuNDQ3NyAyNiAzMSAyNi40NDc3IDMxIDI3Wk0yOCAyOUMyNy40NDc3IDI5IDI3IDI4LjU1MjMgMjcgMjhDMjcgMjcuNDQ3NyAyNy40NDc3IDI3IDI4IDI3QzI4LjU1MjMgMjcgMjkgMjcuNDQ3NyAyOSAyOEMyOSAyOC41NTIzIDI4LjU1MjMgMjkgMjggMjlaTTI1IDI4QzI1IDI4LjU1MjMgMjQuNTUyMyAyOSAyNCAyOUMyMy40NDc3IDI5IDIzIDI4LjU1MjMgMjMgMjhDMjMgMjcuNDQ3NyAyMy40NDc3IDI3IDI0IDI3QzI0LjU1MjMgMjcgMjUgMjcuNDQ3NyAyNSAyOFoiLz48L3N2Zz4=","mental-health":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMzkuNzE0NiAyNS4zNjU4QzM4LjgzNjIgMjMuNTQ1NCAzOC44NTkgMjIuMDA2MyAzOC44ODQ4IDIwLjI1ODdDMzguODkyMSAxOS43NjM3IDM4Ljg5OTcgMTkuMjUxOSAzOC44ODcxIDE4LjcxMjRDMzguODI4NiAxNi4zNjQ1IDM4LjA2MDggMTQuMDgyMyAzNi42NzU2IDEyLjEzODlDMzUuMTU4NiAxMC4yODg5IDMzLjE2OTMgOC44Mzk0MSAzMC44OTcxIDcuOTI4NkMyOC4wMTQgNi42NTQ4MSAyNC44NzMxIDUuOTk2NTggMjEuNjk0NSA2LjAwMDAxQzE3LjUzMiA2LjAwMDAxIDEzLjU0MDEgNy41NzQwMiAxMC41OTY4IDEwLjM3NThDNy42NTM1MiAxMy4xNzc1IDYgMTYuOTc3NSA2IDIwLjkzOTdDNiAyNS43MDY5IDguODE0MjEgMjkuMzg0NSAxMi40NjY3IDMyLjExNDRWMzguNTYyNkMxMy41MDMxIDQwLjY3MDkgMTcuNDEyOCA0Mi4xNjYxIDE5LjY5NyA0MS45ODUyQzI0LjU0OCA0MS45ODUyIDI1LjQwNDEgMzkuMjY4OSAyNS40MDQxIDM5LjI2ODlWMzcuODQ1OEMyNS40MDQxIDM3Ljg0NTggMzguMjQ1IDQyLjA1NzYgMzguMjQ1IDMxLjk2NjVDMzguMjQ1IDMxLjk2NjUgNDEuNjI2NSAzMS40NTA0IDQxLjk2ODkgMjkuNTc2MUM0Mi4zMTEzIDI3LjcwMTkgMzkuNzE0NiAyNS4zNjU4IDM5LjcxNDYgMjUuMzY1OFpNMzQgMjUuNUMzNCAyNi4zMjg0IDMzLjMyODQgMjcgMzIuNSAyN0MzMS42NzE2IDI3IDMxIDI2LjMyODQgMzEgMjUuNUMzMSAyNC42NzE2IDMxLjY3MTYgMjQgMzIuNSAyNEMzMy4zMjg0IDI0IDM0IDI0LjY3MTYgMzQgMjUuNVpNMjIuODM5OSAxMi4yMTA1QzI0LjEwMjcgMTEuODM2OCAyNS41MzcgMTEuOTE1MSAyNi44MTkxIDEyLjgyMjhDMjguMTQ2NyAxMy43NTc3IDI4Ljk0MDcgMTUuMzE4MiAyOC45OTYgMTYuOTI4NUMyOS4wODM5IDE5LjQ0NjQgMjcuNzM2NSAyMS41Nzk0IDI2LjE1MDcgMjMuMzEzMUMyNC45MjIxIDI0LjY1NjIgMjMuNDM3NSAyNS44NzQ3IDIyLjE3MDQgMjYuOTE0NkMyMS44MDczIDI3LjIxMjcgMjEuNDYyIDI3LjQ5NjEgMjEuMTQ1NyAyNy43NjM1TDIwLjQ5NDggMjguMzE0TDE5Ljg0ODMgMjcuNzU4NEMxOS40OTk4IDI3LjQ1OSAxOS4xMTQyIDI3LjE0IDE4LjcwNzMgMjYuODAzM0MxNy40NzQxIDI1Ljc4MzEgMTYuMDQ0NSAyNC42MDA0IDE0Ljg1OSAyMy4zMDlDMTMuMjcyNSAyMS41ODA5IDExLjkyMTcgMTkuNDU2IDEyLjAwMzUgMTYuOTMxTDEyLjAwMzYgMTYuOTI5M0MxMi4wNTg2IDE1LjMxODMgMTIuODUzNSAxMy43NTY4IDE0LjE4MTggMTIuODIxOUMxNS40NjM0IDExLjkxOTEgMTYuODk2NSAxMS44NDA4IDE4LjE1ODggMTIuMjEzMUMxOC41MjMyIDEyLjMyMDYgMTguODc1OCAxMi41NDk3IDE5LjIxMTcgMTIuODIyM0MxOS40ODQ3IDEzLjA0MzkgMTkuNzQ2NyAxMy4yOTQzIDE5Ljk5NDggMTMuNTMxNUMyMC4xNzAzIDEzLjY5OTIgMjAuMzM4OSAxMy44NjAzIDIwLjQ5OTUgMTRDMjAuNjYwMyAxMy44NjAxIDIwLjgyODkgMTMuNjk4NyAyMS4wMDQ1IDEzLjUzMDZDMjEuMjUxOCAxMy4yOTM5IDIxLjUxMjkgMTMuMDQzOSAyMS43ODUxIDEyLjgyMjVDMjIuMTIxNSAxMi41NDg3IDIyLjQ3NDggMTIuMzE4NSAyMi44Mzk5IDEyLjIxMDVaIi8+PC9zdmc+","nose":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0zMC45MTUgNi40MDM0NEMzMS4xMzc4IDUuODk4MSAzMC45MDg4IDUuMzA3ODEgMzAuNDAzNSA1LjA4NUMyOS44OTgxIDQuODYyMTkgMjkuMzA3OCA1LjA5MTIzIDI5LjA4NSA1LjU5NjU3TDI5LjA4MTIgNS42MDUyMkwyOS4wNjgxIDUuNjM0NjhDMjkuMDU2MyA1LjY2MTEzIDI5LjAzODQgNS43MDEwOSAyOS4wMTQ2IDUuNzUzODFDMjguOTY3IDUuODU5MjUgMjguODk1NyA2LjAxNTczIDI4LjgwMjIgNi4yMTczNEMyOC42MTUzIDYuNjIwNjEgMjguMzM5NyA3LjIwNDE2IDI3Ljk4NyA3LjkyMDg2QzI3LjI4MTIgOS4zNTUwOSAyNi4yNjg3IDExLjMxODIgMjUuMDQyMSAxMy40MzQ2QzIyLjU2MjUgMTcuNzEzIDE5LjMwMDggMjIuNDUxIDE2LjAwOTEgMjQuODI0QzExLjY2NDcgMjcuOTQyMSAxMC4zNTk1IDMxLjc3NTkgMTEuMjc0MSAzNC45ODU1QzEyLjE3MDMgMzguMTMwNSAxNS4xMzkgNDAuMzcyNiAxOC42NDM3IDQwLjM3MjZIMjEuODcyNkMyMy4zMjM3IDQwLjM3MjYgMjQuNSA0MS41NDg5IDI0LjUgNDNIMjYuNUMyNi41IDQwLjQ0NDMgMjQuNDI4MiAzOC4zNzI2IDIxLjg3MjYgMzguMzcyNkgyMS4yOTY5QzIxLjUyMTUgMzguMDM2NyAyMS44Nzk1IDM3LjcwNzggMjIuNDIyNyAzNy40NTQ1QzIzLjQxNzIgMzYuOTkwNyAyNS4xMDI5IDM2Ljc1NSAyNy43NzM5IDM3LjM3NDlDMjguMzExOSAzNy40OTk4IDI4Ljg0OTMgMzcuMTY0OSAyOC45NzQxIDM2LjYyNjlDMjkuMDk5IDM2LjA4ODkgMjguNzY0MSAzNS41NTE1IDI4LjIyNjEgMzUuNDI2N0MyNS4yOTcyIDM0Ljc0NjkgMjMuMTE2MiAzNC45MjQ0IDIxLjU3NzQgMzUuNjQxOUMyMC4yMTk2IDM2LjI3NTEgMTkuNDIxNyAzNy4zMDYgMTkuMTE1NiAzOC4zNzI2SDE4LjY0MzdDMTUuOTk2OSAzOC4zNzI2IDEzLjgzOTMgMzYuNjg5MyAxMy4xOTc2IDM0LjQzNzRDMTIuNTc0MyAzMi4yNTAyIDEzLjMxOTQgMjkuMjE1OSAxNy4xNzYyIDI2LjQ0ODFMMTcuMTc3OSAyNi40NDY5QzIwLjg0NzggMjMuODAxNiAyNC4yODkzIDE4LjcyMjIgMjYuNzcyNSAxNC40Mzc1QzI4LjAyNzQgMTIuMjcyMiAyOS4wNjEzIDEwLjI2NzMgMjkuNzgxNSA4LjgwMzk3QzMwLjE0MTcgOC4wNzE4NSAzMC40MjQgNy40NzQyIDMwLjYxNjggNy4wNTg0OEMzMC43MTMxIDYuODUwNTkgMzAuNzg3MSA2LjY4ODExIDMwLjgzNzMgNi41NzY5OEMzMC44NjI0IDYuNTIxNDIgMzAuODgxNiA2LjQ3ODY4IDMwLjg5NDYgNi40NDk1MUwzMC45MDk1IDYuNDE2MDJMMzAuOTE0NSA2LjQwNDZMMzAuOTE1IDYuNDAzNDRDMzAuOTE1MSA2LjQwMzIxIDMwLjkxNSA2LjQwMzQ0IDMwIDYuMDAwMDFMMzAuOTE1IDYuNDAzNDRaIi8+IDxwYXRoIGQ9Ik0zNS43NTU3IDM0Ljk5MUMzNS4yMzY3IDM3LjA4MTUgMzMuOTM5MiAzOC45Njk4IDMyLjUyODkgMzkuODQ4N0wzMS40NzExIDM4LjE1MTNDMzIuMzUzMSAzNy42MDE3IDMzLjM5MzggMzYuMjA0MyAzMy44MTQ3IDM0LjUwOTFDMzQuMjIzNiAzMi44NjE4IDM0LjAxMDEgMzEuMTAxIDMyLjY1NSAyOS42OTM2TDM0LjA5NTggMjguMzA2NEMzNi4wNDE3IDMwLjMyNzYgMzYuMjg2NiAzMi44NTI2IDM1Ljc1NTcgMzQuOTkxWiIvPjwvc3ZnPg==","allergies":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMzEgMjUuNzMxMVY5QzMxIDcuODk1NDMgMzAuMTA0NiA3IDI5IDdDMjcuODk1NCA3IDI3IDcuODk1NDMgMjcgOVYyM0gyNVY2QzI1IDQuODk1NDMgMjQuMTA0NiA0IDIzIDRDMjEuODk1NCA0IDIxIDQuODk1NDMgMjEgNlYyM0gxOVY5QzE5IDcuODk1NDMgMTguMTA0NiA3IDE3IDdDMTUuODk1NCA3IDE1IDcuODk1NDMgMTUgOVYyNS4xMTExSDEzVjE1QzEzIDEzLjg5NTQgMTIuMTA0NiAxMyAxMSAxM0M5Ljg5NTQzIDEzIDkgMTMuODk1NCA5IDE1VjMyQzkgMzguNjI3NCAxNC4zNzI2IDQ0IDIxIDQ0SDIyLjQyMjFDMjYuODI3MSA0NCAzMC44Nzc5IDQxLjU4NjYgMzIuOTc1IDM3LjcxMjhMMzkuOTEyNyAyNC44OTczQzQwLjUzMTcgMjMuNzUzOSA0MC4xOTIxIDIyLjMyNzggMzkuMTI0MSAyMS41ODYyQzM3Ljk1NTYgMjAuNzc0NyAzNi4zNDkxIDIxLjA3NTQgMzUuNTUzMiAyMi4yNTQ2TDMyLjgyODggMjYuMjkwNkMzMi4yNzcgMjcuMTA4MiAzMSAyNi43MTc2IDMxIDI1LjczMTFaTTE4LjAyMjkgMjkuOTgzNUMxOC41NzUyIDI5Ljk4MzEgMTkuMDIyNSAyOS41MzUgMTkuMDIyMSAyOC45ODI3QzE5LjAyMTYgMjguNDMwNCAxOC41NzM1IDI3Ljk4MzEgMTguMDIxMiAyNy45ODM1QzE3LjQ2OSAyNy45ODQgMTcuMDIxNiAyOC40MzIxIDE3LjAyMjEgMjguOTg0NEMxNy4wMjI1IDI5LjUzNjYgMTcuNDcwNiAyOS45ODQgMTguMDIyOSAyOS45ODM1Wk0yMy4wMjM3IDMwLjk3OTRDMjMuNTc2IDMwLjk3OSAyNC4wMjMzIDMwLjUzMDkgMjQuMDIyOSAyOS45Nzg2QzI0LjAyMjQgMjkuNDI2MyAyMy41NzQzIDI4Ljk3OSAyMy4wMjIxIDI4Ljk3OTRDMjIuNDY5OCAyOC45Nzk5IDIyLjAyMjQgMjkuNDI4IDIyLjAyMjkgMjkuOTgwM0MyMi4wMjMzIDMwLjUzMjUgMjIuNDcxNCAzMC45Nzk5IDIzLjAyMzcgMzAuOTc5NFpNMjEuMDI2MiAzMy45ODExQzIxLjAyNjYgMzQuNTMzNCAyMC41NzkzIDM0Ljk4MTQgMjAuMDI3IDM0Ljk4MTlDMTkuNDc0NyAzNC45ODI0IDE5LjAyNjYgMzQuNTM1IDE5LjAyNjIgMzMuOTgyN0MxOS4wMjU3IDMzLjQzMDQgMTkuNDczIDMyLjk4MjQgMjAuMDI1MyAzMi45ODE5QzIwLjU3NzYgMzIuOTgxNCAyMS4wMjU3IDMzLjQyODggMjEuMDI2MiAzMy45ODExWk0yNS4wMjYyIDMzLjk3NzhDMjUuNTc4NCAzMy45Nzc0IDI2LjAyNTggMzMuNTI5MyAyNi4wMjUzIDMyLjk3N0MyNi4wMjQ5IDMyLjQyNDcgMjUuNTc2OCAzMS45Nzc0IDI1LjAyNDUgMzEuOTc3OEMyNC40NzIyIDMxLjk3ODMgMjQuMDI0OSAzMi40MjYzIDI0LjAyNTMgMzIuOTc4NkMyNC4wMjU4IDMzLjUzMDkgMjQuNDczOSAzMy45NzgzIDI1LjAyNjIgMzMuOTc3OFpNMjguMDI4NiAzNi45NzUzQzI4LjAyOTEgMzcuNTI3NiAyNy41ODE3IDM3Ljk3NTcgMjcuMDI5NCAzNy45NzYyQzI2LjQ3NzEgMzcuOTc2NiAyNi4wMjkxIDM3LjUyOTMgMjYuMDI4NiAzNi45NzdDMjYuMDI4MiAzNi40MjQ3IDI2LjQ3NTUgMzUuOTc2NiAyNy4wMjc4IDM1Ljk3NjJDMjcuNTgwMSAzNS45NzU3IDI4LjAyODIgMzYuNDIzMSAyOC4wMjg2IDM2Ljk3NTNaTTI5LjAyNTMgMzIuOTc0NUMyOS41Nzc2IDMyLjk3NDEgMzAuMDI1IDMyLjUyNiAzMC4wMjQ1IDMxLjk3MzdDMzAuMDI0MSAzMS40MjE0IDI5LjU3NiAzMC45NzQxIDI5LjAyMzcgMzAuOTc0NUMyOC40NzE0IDMwLjk3NSAyOC4wMjQxIDMxLjQyMzEgMjguMDI0NSAzMS45NzUzQzI4LjAyNSAzMi41Mjc2IDI4LjQ3MyAzMi45NzUgMjkuMDI1MyAzMi45NzQ1Wk0yMy4wMjk0IDM3Ljk3OTRDMjMuMDI5OSAzOC41MzE3IDIyLjU4MjUgMzguOTc5OCAyMi4wMzAyIDM4Ljk4MDNDMjEuNDc4IDM4Ljk4MDcgMjEuMDI5OSAzOC41MzM0IDIxLjAyOTQgMzcuOTgxMUMyMS4wMjkgMzcuNDI4OCAyMS40NzYzIDM2Ljk4MDcgMjIuMDI4NiAzNi45ODAzQzIyLjU4MDkgMzYuOTc5OCAyMy4wMjkgMzcuNDI3MiAyMy4wMjk0IDM3Ljk3OTRaTTE3LjAyOTQgMzcuOTg0NEMxNy41ODE3IDM3Ljk4MzkgMTguMDI5MSAzNy41MzU4IDE4LjAyODYgMzYuOTgzNUMxOC4wMjgyIDM2LjQzMTMgMTcuNTgwMSAzNS45ODM5IDE3LjAyNzggMzUuOTg0NEMxNi40NzU1IDM1Ljk4NDggMTYuMDI4MiAzNi40MzI5IDE2LjAyODYgMzYuOTg1MkMxNi4wMjkxIDM3LjUzNzUgMTYuNDc3MSAzNy45ODQ4IDE3LjAyOTQgMzcuOTg0NFpNMTYuMDI1MyAzMi45ODUyQzE2LjAyNTggMzMuNTM3NSAxNS41Nzg0IDMzLjk4NTUgMTUuMDI2MiAzMy45ODZDMTQuNDczOSAzMy45ODY0IDE0LjAyNTggMzMuNTM5MSAxNC4wMjUzIDMyLjk4NjhDMTQuMDI0OSAzMi40MzQ1IDE0LjQ3MjIgMzEuOTg2NCAxNS4wMjQ1IDMxLjk4NkMxNS41NzY4IDMxLjk4NTUgMTYuMDI0OSAzMi40MzI5IDE2LjAyNTMgMzIuOTg1MloiLz48L3N2Zz4=","lungs":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0xNi41NDIgMTEuOTkxQzIyLjM5MjEgMTEuOTk1OCAyMS44NTM2IDE5Ljk1MjcgMjEuODUxMSAyMy4xMzU3QzIxLjg0NzggMjcuMTk4IDIyLjg0NTEgMzUuMzk3MiAxOS43MTEyIDM4LjUxODFDMTYuNTE3NyA0MS42OTg0IDEwLjEzNDYgNDMuMjg0NiA2Ljk0NTg3IDQwLjYyOTZDMy43NTcxMyAzNy45NzQ1IDkuMDk2NjMgMTEuOTg0OSAxNi41NDIgMTEuOTkxWiIvPiA8cGF0aCBkPSJNMzEuNDgyNiAxMi4wMDMzQzI1LjYzMjYgMTEuOTk4NSAyNi4xNTggMTkuOTU2MyAyNi4xNTU0IDIzLjEzOTJDMjYuMTUyIDI3LjIwMTYgMjUuMTQxMyAzNS4zOTkxIDI4LjI3IDM4LjUyNTJDMzEuNDU4MyA0MS43MTA3IDM3LjgzODggNDMuMzA3NCA0MS4wMzE5IDQwLjY1NzZDNDQuMjI0OSAzOC4wMDc3IDM4LjkyOCAxMi4wMDk0IDMxLjQ4MjYgMTIuMDAzM1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMy4wMTc1IDUuOTk5MjdDMjMuMDE3NSA1Ljk5OTI3IDIzLjAxNzUgNS45OTkxNSAyNC4wMTc1IDUuOTk5OTdDMjUuMDE3NSA2LjAwMDc5IDI1LjAxNzUgNi4wMDA5MSAyNS4wMTc1IDYuMDAwOTFMMjUuMDA1NiAyMC40OTM4QzI1LjAwMzkgMjIuNTk1MSAyNC4wNjc1IDIzLjc5OTUgMjMuMDA3NCAyNC40MTY5QzIyLjUxIDI0LjcwNjYgMjIuMDIxNSAyNC44NDcgMjEuNjYzNCAyNC45MTYzQzIxLjQ4MjQgMjQuOTUxNCAyMS4zMjg5IDI0Ljk2OTQgMjEuMjE1OSAyNC45Nzg3QzIxLjE1OTIgMjQuOTgzNCAyMS4xMTIzIDI0Ljk4NTkgMjEuMDc2NSAyNC45ODczQzIxLjA1ODcgMjQuOTg4IDIxLjA0MzYgMjQuOTg4NCAyMS4wMzE0IDI0Ljk4ODZMMjEuMDE1NCAyNC45ODg4TDIxLjAwOTEgMjQuOTg4OEwyMS4wMDUyIDI0Ljk4ODhDMjEuMDA1MiAyNC45ODg4IDIxLjAwNCAyNC45ODg4IDIxLjAwNDggMjMuOTg4OEMyMS4wMDU2IDIyLjk4ODggMjEuMDA0NSAyMi45ODg4IDIxLjAwNDUgMjIuOTg4OEgyMS4wMDM1TDIxLjAwMTYgMjIuOTg4OUwyMC45OTg2IDIyLjk4ODlMMjAuOTk1NCAyMi45ODg5QzIwLjk5NTQgMjIuOTg4OSAyMC45OTc2IDIyLjk4ODkgMjEuMDAwNCAyMi45ODg3QzIxLjAwODYgMjIuOTg4NCAyMS4wMjYxIDIyLjk4NzYgMjEuMDUxNCAyMi45ODU1QzIxLjEwMjQgMjIuOTgxMyAyMS4xODMxIDIyLjk3MjIgMjEuMjgzMiAyMi45NTI4QzIxLjQ4NzIgMjIuOTEzMyAyMS43NDg0IDIyLjgzNTcgMjIuMDAwOSAyMi42ODg2QzIyLjQ0MDQgMjIuNDMyNyAyMy4wMDQ0IDIxLjg4OTIgMjMuMDA1NiAyMC40OTIyTDIzLjAxNzUgNS45OTkyN1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNS4wMTc1IDYuMDAwOTFDMjUuMDE3NSA2LjAwMDkxIDI1LjAxNzUgNi4wMDA3OSAyNC4wMTc1IDUuOTk5OTdDMjMuMDE3NSA1Ljk5OTE1IDIzLjAxNzUgNS45OTkyNyAyMy4wMTc1IDUuOTk5MjdMMjMuMDA1NiAyMC40OTIyQzIzLjAwMzkgMjIuNTkzNSAyMy45MzgyIDIzLjc5OTQgMjQuOTk3NCAyNC40MTg1QzI1LjQ5NDMgMjQuNzA5IDI1Ljk4MjUgMjQuODUwMiAyNi4zNDA1IDI0LjkyMDFDMjYuNTIxNSAyNC45NTU1IDI2LjY3NSAyNC45NzM4IDI2Ljc4NzkgMjQuOTgzM0MyNi44NDQ2IDI0Ljk4OCAyNi44OTE2IDI0Ljk5MDYgMjYuOTI3MyAyNC45OTIxQzI2Ljk0NTIgMjQuOTkyOCAyNi45NjAzIDI0Ljk5MzIgMjYuOTcyNCAyNC45OTM0TDI2Ljk4ODQgMjQuOTkzN0wyNi45OTQ3IDI0Ljk5MzdMMjYuOTk3NCAyNC45OTM3TDI2Ljk5ODYgMjQuOTkzN0MyNi45OTg2IDI0Ljk5MzcgMjYuOTk5OCAyNC45OTM3IDI3LjAwMDYgMjMuOTkzN0MyNy4wMDE0IDIyLjk5MzcgMjcuMDAyNiAyMi45OTM3IDI3LjAwMjYgMjIuOTkzN0wyNy4wMDM2IDIyLjk5MzdMMjcuMDA1NSAyMi45OTM3TDI3LjAwODUgMjIuOTkzOEwyNy4wMTE3IDIyLjk5MzhDMjcuMDExNyAyMi45OTM4IDI3LjAxMDcgMjIuOTkzOCAyNy4wMDY2IDIyLjk5MzZDMjYuOTk4NCAyMi45OTMzIDI2Ljk4MSAyMi45OTI0IDI2Ljk1NTcgMjIuOTkwM0MyNi45MDQ3IDIyLjk4NiAyNi44MjQgMjIuOTc2OCAyNi43MjQgMjIuOTU3MkMyNi41MiAyMi45MTc0IDI2LjI1ODkgMjIuODM5MyAyNi4wMDY3IDIyLjY5MTlDMjUuNTY3NiAyMi40MzUyIDI1LjAwNDQgMjEuODkwOCAyNS4wMDU2IDIwLjQ5MzhMMjUuMDE3NSA2LjAwMDkxWiIvPjwvc3ZnPg==","stomach":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0zMC40Nzk5IDEwLjEzMzNIMjguODQyM0MyOC4xMjg5IDEwLjEzMzMgMjcuNDQ1MiAxMC40MTEgMjYuOTQ0MSAxMC45MDQyQzI1LjgzMjEgMTEuOTk4OSAyMy45ODg5IDExLjkxNjkgMjIuOTg0NSAxMC43MjgyTDIyLjYwOCAxMC4yODI2QzIyLjE0MTIgOS43MzAxNiAyMS44ODQ1IDkuMDM4NCAyMS44ODEyIDguMzIzNzJMMjEuODc1IDdIMTcuMDkwOVY5LjAwMTY5QzE3LjA5MDkgMTAuNjY2MyAxNy41NDI2IDEyLjMwMTQgMTguNDAwNSAxMy43NDI0TDE4LjQ1MzggMTMuODMxOEMxOC45OTU0IDE0Ljc0MTYgMTkuNjk4OSAxNS41NTA4IDIwLjUzMTUgMTYuMjIyMUwyMi44OSAxOC4xMjM1QzI0Ljc2NjggMTkuNjM2NiAyNS4zMjk1IDIyLjIwMzEgMjQuMjUwMyAyNC4zMjc3QzIzLjU5ODMgMjUuNjExNCAyMi40MjI3IDI2LjU3MTIgMjEuMDA4OCAyNi45NzQ0TDIwLjQ3MjggMjcuMTI3MkMxOS42Nzk5IDI3LjM1MzMgMTguODQzOSAyNy40MzA4IDE4LjAyMTEgMjcuMzU2OUMxNS4wNTkgMjcuMDkwNyAxMi4yNDUyIDI4Ljc0OTUgMTEuMTQ2MSAzMS40MzQ4TDEwLjYxMTUgMzIuNzQwOEMxMC4yMDc1IDMzLjcyNzggMTAgMzQuNzgwMiAxMCAzNS44NDIzVjQxSDE0Ljc3MjdWMzUuNTczM0MxNC43NzI3IDM0LjcxMzQgMTUuMTEwMiAzMy44ODU5IDE1LjcxNjUgMzMuMjU5M0MxNi43NzM3IDMyLjE2NjUgMTguNDQ2IDMxLjg4MTQgMTkuODIzMSAzMi41NTkyTDIxLjg0MiAzMy41NTI5QzIyLjc1MjcgMzQuMDAxMSAyMy43NTkzIDM0LjIzNDcgMjQuNzgwMiAzNC4yMzQ3SDI4LjE5NjFDMjkuNTk4IDM0LjIzNDcgMzAuOTg3MSAzMy45NzU0IDMyLjI4OTIgMzMuNDcwN0MzNC41NDgyIDMyLjU5NTIgMzYuNDQ2NSAzMS4wMTk3IDM3LjY4OTYgMjguOTg4OUwzOC4zMDg4IDI3Ljk3NzNDMzkuNDE1NyAyNi4xNjg4IDQwIDI0LjEwMzggNDAgMjEuOTk5OEM0MCAyMC4wMzk5IDM5LjQ5MyAxOC4xMTE0IDM4LjUyNTYgMTYuMzkxNUwzNy41NDIxIDE0LjY0MzFDMzYuOTE1NiAxMy41Mjk0IDM2LjA0NSAxMi41NjMgMzQuOTkxNyAxMS44MTIyTDM0LjM3NDkgMTEuMzcyNkMzMy4yNDU0IDEwLjU2NzQgMzEuODgwOSAxMC4xMzMzIDMwLjQ3OTkgMTAuMTMzM1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNi4wNzU3IDZIMjIuOTA5MkMyMi45MTQ1IDcuMTM2NDMgMjIuNjA1OSA4LjY5OTY1IDIzLjQwMjkgOS42NDMzNkMyNS4xNTEzIDExLjcxMzUgMjguMDU4NiA5LjEyODAyIDMwLjQ2ODIgOS4xMjgwMkMzNC43OTg2IDkuMTI4MDIgMzcuNDczOCAxMi40ODA5IDM5LjM5NyAxNS45MDE2QzQxLjU5MTYgMTkuODA0OSA0MS40OTkgMjQuNjg1NSAzOS4xNjE2IDI4LjUwNkMzNy41NjEyIDMxLjEyMTggMzUuNTg1MyAzMy4yNzQzIDMyLjY0NzkgMzQuNDEzNEMyOC4yOTUxIDM2LjEwMTMgMjMuNDM0OCAzNS40NjUxIDE5LjM3NjkgMzMuNDY2OUMxNy44Mjg1IDMyLjcwNDUgMTUuODI3IDMzLjc4NSAxNS44MjcgMzUuNTUzOVY0Mkg5VjM1LjgyMjRDOSAzNC42Mjg1IDkuMjMzMTcgMzMuNDQ2IDkuNjg2NTUgMzIuMzM3OEMxMS44MzAzIDI3LjA5ODIgMTUuMzIyOCAyNy41MjM5IDIwLjE5ODQgMjYuMTMzMUMyMy4zNzU2IDI1LjIyNjggMjUuMjY2NSAyMS4zNjk5IDIyLjI0NTEgMTguOTMyOUMyMC41MDU5IDE3LjUzIDE4LjY5MDkgMTYuMjQwMiAxNy41MjY4IDE0LjI4NDJDMTUuOTgzNCAxMS42OTA2IDE2LjA3NTcgOC44OTczMyAxNi4wNzU3IDZaIi8+PC9zdmc+","colon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0yNy4yNTAxIDZDMjguMzQxNSA2IDI5LjM1NDMgNi4zMzY2MSAzMC4xOTA0IDYuOTExNjdDMjkuOTUzOSA3LjI4MjI4IDI5Ljc0NzcgNy42ODgwMiAyOS41NzE0IDguMTI4NzFDMjkuMzY2MyA4LjY0MTUgMjkuNjE1NyA5LjIyMzQ3IDMwLjEyODUgOS40Mjg1N0MzMC42NDEzIDkuNjMzNjggMzEuMjIzMyA5LjM4NDI1IDMxLjQyODQgOC44NzE0NkMzMS44NTQyIDcuODA2ODggMzIuNDYyNCA3LjEyMTYyIDMzLjI0MDEgNi42ODQyQzMzLjk4MzMgNi4yNjYyMSAzNC45NTM5IDYuMDM0MSAzNi4yMTEgNi4wMDM2NEMzOS40MjcgNi4xMTQ3OSA0MiA4Ljc1NjkyIDQyIDEyQzQyIDEzLjUzNjcgNDEuNDIyMyAxNC45Mzg1IDQwLjQ3MjIgMTZDNDEuNDIyMyAxNy4wNjE1IDQyIDE4LjQ2MzMgNDIgMjBDNDIgMjEuOTg1OCA0MS4wMzUzIDIzLjc0NjMgMzkuNTQ4OSAyNC44Mzg0QzQxLjAyMDYgMjUuNzU1NCA0MiAyNy4zODg0IDQyIDI5LjI1MDFDNDIgMzIuMTE4OSAzOS42NzQ0IDM0LjQ0NDYgMzYuODA1NiAzNC40NDQ2QzM1LjAzMTQgMzQuNDQ0NiAzMy40NjQ5IDMzLjU1NTEgMzIuNTI3OCAzMi4xOTc3QzMyLjE2NjggMzIuNzIwNyAzMS43MTIzIDMzLjE3NDIgMzEuMTg4NSAzMy41MzQyQzMwLjQxMTUgMzUuMTI1NCAzMC4wNDkyIDM2LjM5OTMgMzAgMzguMTMxN1Y0MkgyNlYzNy4zMkMyNS44ODE5IDM1Ljc3NTIgMjUuNDAwNiAzNC41MDk2IDI0LjQ1MjIgMzIuNzkzOUMyMy41ODU5IDMxLjg2NTggMjMuMDU1NyAzMC42MTk5IDIzLjA1NTcgMjkuMjUwMUMyMy4wNTU3IDI2LjM4MTMgMjUuMzgxMyAyNC4wNTU3IDI4LjI1MDEgMjQuMDU1N0MyOS4wMjQ3IDI0LjA1NTcgMjkuNzU5OCAyNC4yMjUyIDMwLjQyMDEgMjQuNTI5M0MzMC44OTI2IDI0Ljc5NDUgMzEuMjM5NyAyNS4wNjI4IDMxLjUxMDEgMjUuMzYwMkMzMS45Njg5IDI1Ljg2NDkgMzIuMjg5NCAyNi41NDU5IDMyLjUxOTQgMjcuNjk2MUMzMi42Mjc3IDI4LjIzNzcgMzMuMTU0NSAyOC41ODg5IDMzLjY5NjEgMjguNDgwNkMzNC4yMzc3IDI4LjM3MjMgMzQuNTg4OSAyNy44NDU1IDM0LjQ4MDYgMjcuMzAzOUMzNC4yMTA2IDI1Ljk1NDIgMzMuNzgxMSAyNC44ODUxIDMyLjk4OTkgMjQuMDE0OEMzMi4zMzQ5IDIzLjI5NDMgMzEuNDkxNiAyMi43NzcxIDMwLjQ2NTYgMjIuMzIxNEMzMC4xNjU3IDIxLjYwNzQgMzAgMjAuODIzIDMwIDIwQzMwIDE4LjQ2MzMgMzAuNTc3NyAxNy4wNjE1IDMxLjUyNzggMTZDMzEuMjUwNyAxNS42OTA1IDMxLjAwNTQgMTUuMzUyIDMwLjc5NjcgMTQuOTg5N0MyOS44Njg0IDE1Ljg1NzYgMjguNjIxMyAxNi4zODg5IDI3LjI1MDEgMTYuMzg4OUMyNS40OTMzIDE2LjM4ODkgMjMuOTQwMiAxNS41MTY3IDIzLjAwMDEgMTQuMTgxOEMyMi4wNiAxNS41MTY3IDIwLjUwNjkgMTYuMzg4OSAxOC43NTAxIDE2LjM4ODlDMTcuMjYxNiAxNi4zODg5IDE1LjkxOTMgMTUuNzYyOCAxNC45NzIzIDE0Ljc1OTZDMTQuNzIxNiAxNS4wMjUxIDE0LjQ0MzMgMTUuMjY0MiAxNC4xNDE5IDE1LjQ3MjNDMTUuNDk5NCAxNi40MDkzIDE2LjM4ODkgMTcuOTc1OCAxNi4zODg5IDE5Ljc1MDFDMTYuMzg4OSAyMC44MDYzIDE2LjA3MzcgMjEuNzg4OCAxNS41MzIzIDIyLjYwODhDMTQuNTA0MyAyMS44OTE4IDEzLjM1NjUgMjEuNSAxMi4wMDAxIDIxLjVDMTEuNDQ3OCAyMS41IDExLjAwMDEgMjEuOTQ3NyAxMS4wMDAxIDIyLjVDMTEuMDAwMSAyMy4wNTIzIDExLjQ0NzggMjMuNSAxMi4wMDAxIDIzLjVDMTMuMTY2MiAyMy41IDE0LjE1MDMgMjMuOTA5MSAxNS4xNTM2IDI0Ljg4NzJDMTUuOTI0IDI1Ljc5MzQgMTYuMzg4OSAyNi45Njc1IDE2LjM4ODkgMjguMjUwMUMxNi4zODg5IDMwLjA4NTUgMTUuNDM3IDMxLjY5ODUgMTQgMzIuNjIyNVYzNS41QzE0IDM2LjMyODQgMTMuMzI4NCAzNyAxMi41IDM3QzExLjY3MTYgMzcgMTEgMzYuMzI4NCAxMSAzNS41VjMzLjQ0MUM4LjIyMTI5IDMzLjMzODcgNi4wMDAwMyAzMS4wNTM4IDYuMDAwMDMgMjguMjUwMUM2LjAwMDAzIDI2LjQ5MzMgNi44NzIxNyAyNC45NDAyIDguMjA3MTIgMjQuMDAwMUM2Ljg3MjE3IDIzLjA2IDYuMDAwMDMgMjEuNTA2OSA2LjAwMDAzIDE5Ljc1MDFDNi4wMDAwMyAxNy45NzU4IDYuODg5NTggMTYuNDA5NCA4LjI0NzAyIDE1LjQ3MjNDNi44ODk1NiAxNC41MzUyIDYgMTIuOTY4NyA2IDExLjE5NDRDNiA4LjMyNTYzIDguMzI1NjMgNiAxMS4xOTQ0IDZDMTIuNjgyOSA2IDE0LjAyNTIgNi42MjYwOSAxNC45NzIzIDcuNjI5MjhDMTUuOTE5MyA2LjYyNjA5IDE3LjI2MTYgNiAxOC43NTAxIDZDMjAuNTA2OSA2IDIyLjA2IDYuODcyMTUgMjMuMDAwMSA4LjIwNzA5QzIzLjk0MDIgNi44NzIxNSAyNS40OTMzIDYgMjcuMjUwMSA2WiIvPjwvc3ZnPg==","male":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMzAuNSA3QzMwLjUgNi40NDc3MiAzMC45NDc3IDYgMzEuNSA2SDQyVjE2LjVDNDIgMTcuMDUyMyA0MS41NTIzIDE3LjUgNDEgMTcuNUM0MC40NDc3IDE3LjUgNDAgMTcuMDUyMyA0MCAxNi41VjkuNDE0MjRMMzEuNDM1OSAxNy45NzgzQzMzLjY1NTcgMjAuNTI1NyAzNSAyMy44NTU4IDM1IDI3LjVDMzUgMzUuNTA4MSAyOC41MDgxIDQyIDIwLjUgNDJDMTIuNDkxOSA0MiA2IDM1LjUwODEgNiAyNy41QzYgMTkuNDkxOSAxMi40OTE5IDEzIDIwLjUgMTNDMjQuMTQ0MiAxMyAyNy40NzQ0IDE0LjM0NDMgMzAuMDIxNyAxNi41NjQxTDM4LjU4NTggOEgzMS41QzMwLjk0NzcgOCAzMC41IDcuNTUyMjggMzAuNSA3Wk0yMC41IDQwQzI3LjQwMzYgNDAgMzMgMzQuNDAzNiAzMyAyNy41QzMzIDIwLjU5NjQgMjcuNDAzNiAxNSAyMC41IDE1QzEzLjU5NjQgMTUgOCAyMC41OTY0IDggMjcuNUM4IDM0LjQwMzYgMTMuNTk2NCA0MCAyMC41IDQwWiIvPjwvc3ZnPg==","female":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMzggMThDMzggMjUuMzk1OCAzMi4yNjUzIDMxLjQ1MjEgMjUgMzEuOTY0OFYzN0gzMEMzMC41NTIzIDM3IDMxIDM3LjQ0NzcgMzEgMzhDMzEgMzguNTUyMyAzMC41NTIzIDM5IDMwIDM5SDI1VjQzQzI1IDQzLjU1MjMgMjQuNTUyMyA0NCAyNCA0NEMyMy40NDc3IDQ0IDIzIDQzLjU1MjMgMjMgNDNWMzlIMThDMTcuNDQ3NyAzOSAxNyAzOC41NTIzIDE3IDM4QzE3IDM3LjQ0NzcgMTcuNDQ3NyAzNyAxOCAzN0gyM1YzMS45NjQ4QzE1LjczNDcgMzEuNDUyMSAxMCAyNS4zOTU4IDEwIDE4QzEwIDEwLjI2OCAxNi4yNjggNCAyNCA0QzMxLjczMiA0IDM4IDEwLjI2OCAzOCAxOFpNMjQgMzBDMzAuNjI3NCAzMCAzNiAyNC42Mjc0IDM2IDE4QzM2IDExLjM3MjYgMzAuNjI3NCA2IDI0IDZDMTcuMzcyNiA2IDEyIDExLjM3MjYgMTIgMThDMTIgMjQuNjI3NCAxNy4zNzI2IDMwIDI0IDMwWiIvPjwvc3ZnPg==","bone":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0xNy4wMjg2IDYuMDAwMjhDMTkuNTE1NCA1Ljk3MjQ1IDIxLjUzOSA3Ljk5NTg2IDIxLjUxMSAxMC40ODI3TDIxLjQ5NzMgMTEuNzI4OEMyMS40ODYzIDEyLjcxNjMgMjEuODczNCAxMy42NjcxIDIyLjU3MTYgMTQuMzY1NUwzMy4zNjE2IDI1LjE1NTZDMzQuMDk1OCAyNS44ODk1IDM1LjA4ODIgMjYuMzA3MSAzNi4xMjYzIDI2LjMxODZMMzcuNTE4OCAyNi4zMzQzQzM5Ljk5NDcgMjYuMzYxNiA0MS45NzMzIDI4LjM5OTEgNDIuMDAwMyAzMC44NDk5QzQyLjAyNjUgMzMuMjM4OCA0MC4xNTk0IDM1LjI3NTcgMzcuNzQ4MyAzNS4zODhDMzYuNDcwNiAzNS40NDc1IDM1LjQ0NzcgMzYuNDY5NyAzNS4zODggMzcuNzQ3NEMzNS4yNzU4IDQwLjE1ODYgMzMuMjM4OSA0Mi4wMjY1IDMwLjg0OTkgNDIuMDAwM0MyOC4zOTkyIDQxLjk3MzIgMjYuMzYxNiAzOS45OTQ2IDI2LjMzNDMgMzcuNTE4OEwyNi4zMTg2IDM2LjEyNjNDMjYuMzA3MiAzNS4wODc5IDI1Ljg4OTcgMzQuMDk0OSAyNS4xNTU2IDMzLjM2MDZMMTQuMzY2NSAyMi41NzE2QzEzLjY2ODEgMjEuODczMiAxMi43MTczIDIxLjQ4NTMgMTEuNzI5OCAyMS40OTY0TDEwLjQ4MjcgMjEuNTExQzcuOTk1OTIgMjEuNTM5IDUuOTcyNTUgMTkuNTE1MyA2LjAwMDI4IDE3LjAyODZDNi4wMjY0MyAxNC43MDEyIDcuODQ4NjcgMTIuNzg5NiAxMC4xNzIyIDEyLjY1MjZMMTAuMjU4MSAxMi42NDc3QzExLjU0NDkgMTIuNTcyIDEyLjU3MTYgMTEuNTQ1OCAxMi42NDc3IDEwLjI1OTFMMTIuNjUyNiAxMC4xNzIyQzEyLjc4OTQgNy44NDg1NSAxNC43MDExIDYuMDI2NSAxNy4wMjg2IDYuMDAwMjhaIi8+PC9zdmc+","blood-cells":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0yNS4wMDAxIDE0LjMzMzNDMjUuMDAwMSAxNC43ODc0IDI0LjYyOTkgMTUuNDQxIDIzLjQ4NTkgMTYuMDQwMkMyMi4zODkyIDE2LjYxNDcgMjAuODA0OSAxNyAxOS4wMDAxIDE3QzE3LjE5NTQgMTcgMTUuNjExIDE2LjYxNDcgMTQuNTE0NCAxNi4wNDAyQzEzLjM3MDMgMTUuNDQxIDEzLjAwMDEgMTQuNzg3NCAxMy4wMDAxIDE0LjMzMzNDMTMuMDAwMSAxMy45MzY3IDEzLjI3NCAxMy4zOTExIDE0LjEzNTggMTIuODQ0NUwxMy4wNjQ1IDExLjE1NTVDMTEuOTI3MyAxMS44NzY5IDExLjAwMDEgMTIuOTU3MSAxMS4wMDAxIDE0LjMzMzNDMTEuMDAwMSAxNS45MDQzIDEyLjE5NjkgMTcuMDg0MSAxMy41ODY0IDE3LjgxMTlDMTUuMDIzMiAxOC41NjQ1IDE2LjkzODkgMTkgMTkuMDAwMSAxOUMyMS4wNjEzIDE5IDIyLjk3NyAxOC41NjQ1IDI0LjQxMzkgMTcuODExOUMyNS44MDMzIDE3LjA4NDEgMjcuMDAwMSAxNS45MDQzIDI3LjAwMDEgMTQuMzMzM0MyNy4wMDAxIDEyLjk1NzEgMjYuMDczIDExLjg3NjkgMjQuOTM1NyAxMS4xNTU1TDIzLjg2NDUgMTIuODQ0NUMyNC43MjYzIDEzLjM5MTEgMjUuMDAwMSAxMy45MzY3IDI1LjAwMDEgMTQuMzMzM1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik02LjAwMDEyIDE1LjVDNi4wMDAxMiAxOC40NzU5IDcuODcyNTIgMjEuMTMyMSAxMC44MDM0IDIyLjg3NEM2LjMyOTA0IDI1LjUzNTUgNC4yOTE2MSAzMC4zOTA4IDYuMjUxODEgMzMuNzg2QzguMjMzMjMgMzcuMjE3OSAxMy41NDkgMzcuODU4NCAxOC4xMjQ5IDM1LjIxNjVDMjIuNTU4NiAzMi42NTY2IDI0LjY3MDkgMjcuOTU0NSAyMi45OTU1IDI0LjU0MjlDMjguMjIwNCAyMy4zMTEgMzIuMDAwMSAxOS43MjgxIDMyLjAwMDEgMTUuNUMzMi4wMDAxIDEwLjI1MzMgMjYuMTc5OCA2IDE5LjAwMDEgNkMxMS44MjA0IDYgNi4wMDAxMiAxMC4yNTMzIDYuMDAwMTIgMTUuNVpNMjcuMDEyNSAyMC42MDI3QzI4Ljk4OTEgMTkuMTU4MiAzMC4wMDAxIDE3LjMzMDEgMzAuMDAwMSAxNS41QzMwLjAwMDEgMTMuNjY5OSAyOC45ODkxIDExLjg0MTggMjcuMDEyNSAxMC4zOTczQzI1LjAzNzMgOC45NTM4OCAyMi4yMTEgOCAxOS4wMDAxIDhDMTUuNzg5MiA4IDEyLjk2MjkgOC45NTM4OCAxMC45ODc4IDEwLjM5NzNDOS4wMTExIDExLjg0MTggOC4wMDAxMiAxMy42Njk5IDguMDAwMTIgMTUuNUM4LjAwMDEyIDE3LjMzMDEgOS4wMTExIDE5LjE1ODIgMTAuOTg3OCAyMC42MDI3QzEyLjk2MjkgMjIuMDQ2MSAxNS43ODkyIDIzIDE5LjAwMDEgMjNDMjIuMjExIDIzIDI1LjAzNzMgMjIuMDQ2MSAyNy4wMTI1IDIwLjYwMjdaTTE2LjU2NTggMjQuODMzN0MxNy4yNzk1IDI0LjkzMjUgMTguMDEzOCAyNC45ODg3IDE4Ljc2MzYgMjQuOTk4NEMxOC45NjEyIDI1LjE4NDEgMTkuMTM1OSAyNS40MDA1IDE5LjI4MDIgMjUuNjUwNEMxOS45MjM5IDI2Ljc2NTQgMTkuNjg5NyAyOC4wNTk1IDE5LjExMjYgMjkuMTE5M0MxOC41MjU4IDMwLjE5NjggMTcuNTA5OSAzMS4yMDI3IDE2LjIzMzEgMzEuOTM5OUMxNC45NTYzIDMyLjY3NyAxMy41NzczIDMzLjA1MzkgMTIuMzUwNyAzMy4wMjMzQzExLjE0NDMgMzIuOTkzMiA5LjkwNjQ1IDMyLjU0ODkgOS4yNjI3MyAzMS40MzRDOC43MDAyNSAzMC40NTk3IDguODA5OTIgMjkuMzQwMSA5LjIyODQ3IDI4LjM3NzVMMTEuMDYyNiAyOS4xNzVDMTAuODAzNSAyOS43NzA4IDEwLjg1MDYgMzAuMTg0MiAxMC45OTQ4IDMwLjQzNEMxMS4xNTgzIDMwLjcxNzIgMTEuNTc4NyAzMS4wMDM0IDEyLjQwMDYgMzEuMDIzOUMxMy4yMDI0IDMxLjA0MzkgMTQuMjIxOSAzMC43OTE2IDE1LjIzMzEgMzAuMjA3OEMxNi4yNDQzIDI5LjYyNCAxNi45NzI1IDI4Ljg2NzIgMTcuMzU2MSAyOC4xNjI4QzE3Ljc0OTMgMjcuNDQwOCAxNy43MTE2IDI2LjkzMzYgMTcuNTQ4MSAyNi42NTA0QzE3LjQwMzkgMjYuNDAwNiAxNy4wNjk1IDI2LjE1MzIgMTYuNDIzOSAyNi4wNzk2TDE2LjU2NTggMjQuODMzN1oiLz4gPHBhdGggZD0iTTM1LjgzNTUgMjQuNzY0NEMzOC4yMzA1IDI1LjQwNjEgNDAuNTYyMiAyNC40NzAyIDQxLjA0MzUgMjIuNjczOUM0MS41MjQ4IDIwLjg3NzcgMzkuOTczNCAxOC45MDEzIDM3LjU3ODQgMTguMjU5NkMzNS4xODM1IDE3LjYxNzkgMzIuODUxOCAxOC41NTM4IDMyLjM3MDUgMjAuMzVDMzEuODg5MiAyMi4xNDYzIDMzLjQ0MDUgMjQuMTIyNiAzNS44MzU1IDI0Ljc2NDRaIi8+IDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNDIuMjQ1MiAzNi40NTdDNDEuMTczOSA0MC40NTUyIDM1Ljk4MzggNDIuNTM4NSAzMC42NTI4IDQxLjExQzI1LjMyMTggMzkuNjgxNiAyMS44Njg3IDM1LjI4MjQgMjIuOTQgMzEuMjg0MkMyNC4wMTEzIDI3LjI4NiAyOS4yMDE0IDI1LjIwMjcgMzQuNTMyNCAyNi42MzExQzM5Ljg2MzQgMjguMDU5NiA0My4zMTY1IDMyLjQ1ODggNDIuMjQ1MiAzNi40NTdaTTM1LjMwNzMgMzUuMzc1NEMzNi4xMzkzIDM1LjEzMDEgMzYuNTAyNyAzNC43MTk2IDM2LjU5NjYgMzQuMzY5QzM2LjY3OTQgMzQuMDYgMzYuNjA3NyAzMy42MTYgMzYuMTc5NyAzMy4wNzc4TDM3Ljc0NDkgMzEuODMyOEMzOC40MjE5IDMyLjY4MzkgMzguODI3OCAzMy43Njk2IDM4LjUyODUgMzQuODg2NkMzOC4xODYgMzYuMTY0OSAzNy4wNzM5IDM2LjkzOTYgMzUuODczIDM3LjI5MzhDMzQuNjUyOCAzNy42NTM1IDMzLjE2OCAzNy42NDY3IDMxLjY4NzIgMzcuMjQ5OUMzMC4yMDYzIDM2Ljg1MzEgMjguOTE3IDM2LjExNjYgMjguMDQwMiAzNS4xOTVDMjcuMTc3MyAzNC4yODc5IDI2LjYwMTUgMzMuMDYwOSAyNi45NDQgMzEuNzgyNkMyNy4yNDMzIDMwLjY2NTYgMjguMTM3NyAyOS45MjgzIDI5LjE0OTUgMjkuNTI5N0wyOS44ODI2IDMxLjM5MDVDMjkuMjQyOCAzMS42NDI1IDI4Ljk1ODcgMzEuOTkxMiAyOC44NzU5IDMyLjMwMDJDMjguNzgxOSAzMi42NTA4IDI4Ljg5MTQgMzMuMTg4MSAyOS40ODkzIDMzLjgxNjVDMzAuMDczMiAzNC40MzAzIDMxLjAyMDIgMzUuMDAwNyAzMi4yMDQ4IDM1LjMxODFDMzMuMzg5NCAzNS42MzU1IDM0LjQ5NDcgMzUuNjE1IDM1LjMwNzMgMzUuMzc1NFoiLz48L3N2Zz4=","fruits":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOS42MTQzNyAxNi42MzAyQzExLjE3MDEgMTUuMDIxNyAxMi43MjU4IDE0LjQ4NTYgMTQuODAwMSAxNS41NTc4QzE2LjY2OCAxNi41MjM0IDE3LjY5NDkgMTYuNjE5NSAxOC42MzgxIDE2LjYyOTFDMTkuNjIwNiAxNi42MTk1IDIwLjY5MDEgMTYuNTIzNCAyMi42MzU4IDE1LjU1NzhDMjQuNzk2MyAxNC40ODU2IDI2LjQxNjggMTUuMDIxNyAyOC4wMzcyIDE2LjYzMDJDMjkuOTQ2OCAxOC41MjU3IDMwLjUzNzUgMjAuNDk5MiAzMC43MzggMjEuOTkxM0MzMC43NjE1IDIyLjExMDYgMzAuNzgyMyAyMi4yMzAzIDMwLjgwMDYgMjIuMzUwNEMyOS4zNDQ0IDIyLjc3NDEgMjguMjgwMyAyNC4xMTg1IDI4LjI4MDMgMjUuNzExNEMyOC4yODAzIDI2Ljk0NzcgMjguOTIxMyAyOC4wMzQzIDI5Ljg4OSAyOC42NTdDMjkuODYzMSAyOC43MjQ4IDI5LjgzNjggMjguNzkyNCAyOS44MTAxIDI4Ljg1OThDMjkuMjM3NiAyOC40NTE2IDI4LjUzNyAyOC4yMTE0IDI3Ljc4MDMgMjguMjExNEMyNS44NDczIDI4LjIxMTQgMjQuMjgwMyAyOS43Nzg0IDI0LjI4MDMgMzEuNzExNEMyNC4yODAzIDMzLjExMTYgMjUuMTAyNSAzNC4zMTk4IDI2LjI5MDUgMzQuODc5NEMyNi4xOTUgMzQuOTk3IDI2LjEwMjUgMzUuMTA3OCAyNi4wMTM0IDM1LjIxMTRDMjUuMTc4IDM2LjA3OTUgMjQuMjI4NCAzNi42MzY5IDIzLjE5ODMgMzYuNDY2NUMxOS45NTc0IDM1LjkzMDQgMTkuNDE3MyAzNS45MzA0IDE4Ljg3NzEgMzUuOTMwNEwxOC40MDg2IDM1LjkzMDRDMTcuODkgMzUuOTMwNCAxNy4zNzE0IDM1LjkzMDQgMTQuMjYgMzYuNDY2NUMxMS43NzA5IDM2Ljg5NTQgOS43NzA4OSAzMi43MTM3IDguNzc3ODQgMzAuNTcxM0M3LjIxODc3IDI3LjIwNzggNi45MDY2OCAyMy43NzE5IDcuMDIxNDcgMjEuOTkxM0M3LjIxMzkyIDIwLjQ5OTIgNy43ODEwMiAxOC41MjU3IDkuNjE0MzcgMTYuNjMwMloiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zNy44NDU0IDE4LjA4OTdDMzguOTY4NyAxOC40OTI5IDM5Ljg4NTkgMTkuMzI1OCA0MC4zOTUxIDIwLjQwNTJDNDAuOTA0MyAyMS40ODQ2IDQwLjk2MzkgMjIuNzIyIDQwLjU2MDcgMjMuODQ1M0M0MC41MjkgMjMuOTMzOCA0MC40ODYgMjQuMDE1MSA0MC40MzQxIDI0LjA4ODFDNDAuNjc3OCAyNC4yOTc3IDQwLjg5OSAyNC41MzMzIDQxLjA5MzUgMjQuNzkxM0M0MS40NTc1IDI1LjI3NDMgNDEuNzIwNSAyNS44MjU3IDQxLjg2NjYgMjYuNDEyNkM0Mi4wMTI4IDI2Ljk5OTUgNDIuMDM5MSAyNy42MDk5IDQxLjk0NDEgMjguMjA3MkM0MS44NDkgMjguODA0NSA0MS42MzQ1IDI5LjM3NjUgNDEuMzEzNCAyOS44ODkxQzQxLjAzMjcgMzAuMzM3MiA0MC42NzU1IDMwLjczMTkgNDAuMjU4NiAzMS4wNTUzQzQwLjI3MjkgMzEuMjAxNiA0MC4yODAzIDMxLjM0OTkgNDAuMjgwMyAzMS41QzQwLjI4MDMgMzIuMjc0NyA0MC4wODQ1IDMzLjAwMzYgMzkuNzM5OCAzMy42NDAxQzQwLjEyNzcgMzMuODUgNDAuNDgzOCAzNC4xMTY0IDQwLjc5NTkgMzQuNDMxNkM0MS4yNjk5IDM0LjkxMDIgNDEuNjMwMyAzNS40ODkgNDEuODUwNyAzNi4xMjU1QzQyLjA3MTEgMzYuNzYyIDQyLjE0NTggMzcuNDM5OCA0Mi4wNjkzIDM4LjEwOUM0MS45OTI4IDM4Ljc3ODIgNDEuNzY3MSAzOS40MjE2IDQxLjQwODggMzkuOTkxOUM0MS4wNTA1IDQwLjU2MjMgNDAuNTY4NyA0MS4wNDQ5IDM5Ljk5OSA0MS40MDQyQzM5LjQyOTMgNDEuNzYzNSAzOC43ODYyIDQxLjk5MDMgMzguMTE3MiA0Mi4wNjhDMzcuNDQ4MSA0Mi4xNDU2IDM2Ljc3MDIgNDIuMDcyMSAzNi4xMzMzIDQxLjg1MjhDMzUuNTgwMiA0MS42NjIzIDM1LjA3MDMgNDEuMzY2MSAzNC42MzE3IDQwLjk4MTVDMzMuODU1NCA0MS42MTggMzIuODYyNCA0MiAzMS43ODAzIDQyQzI5LjI5NSA0MiAyNy4yODAzIDM5Ljk4NTMgMjcuMjgwMyAzNy41QzI3LjI4MDMgMzYuOTcxNyAyNy4zNzEzIDM2LjQ2NDYgMjcuNTM4NiAzNS45OTM2QzI1LjE2NTcgMzUuODY4IDIzLjI4MDMgMzMuOTA0MiAyMy4yODAzIDMxLjVDMjMuMjgwMyAyOS4wOTU4IDI1LjE2NTcgMjcuMTMyIDI3LjUzODYgMjcuMDA2NEMyNy4zNzEzIDI2LjUzNTQgMjcuMjgwMyAyNi4wMjgzIDI3LjI4MDMgMjUuNUMyNy4yODAzIDIzLjAxNDcgMjkuMjk1IDIxIDMxLjc4MDMgMjFDMzEuODY3NSAyMSAzMS45NTQxIDIxLjAwMjUgMzIuMDQgMjEuMDA3NEMzMi4wNDkzIDIwLjkzOTcgMzIuMDY1OCAyMC44NzE5IDMyLjA4OTggMjAuODA1QzMyLjQ5MyAxOS42ODE3IDMzLjMyNTggMTguNzY0NiAzNC40MDUyIDE4LjI1NTRDMzUuNDg0NiAxNy43NDYxIDM2LjcyMjEgMTcuNjg2NiAzNy44NDU0IDE4LjA4OTdaTTM1Ljg2MjIgMzkuMzk2N0MzNi4xMjQ2IDM5LjY1IDM2LjQzOTQgMzkuODQyOSAzNi43ODQ1IDM5Ljk2MTdDMzcuMTM4MyA0MC4wODM2IDM3LjUxNDkgNDAuMTI0NCAzNy44ODY2IDQwLjA4MTNDMzguMjU4MyA0MC4wMzgyIDM4LjYxNTYgMzkuOTEyMSAzOC45MzIxIDM5LjcxMjVDMzkuMjQ4NiAzOS41MTI5IDM5LjUxNjIgMzkuMjQ0OCAzOS43MTUzIDM4LjkyOEMzOS45MTQ0IDM4LjYxMTEgNDAuMDM5OCAzOC4yNTM2IDQwLjA4MjMgMzcuODgxOUM0MC4xMjQ4IDM3LjUxMDEgNDAuMDgzMiAzNy4xMzM1IDM5Ljk2MDggMzYuNzc5OUMzOS44Mzg0IDM2LjQyNjMgMzkuNjM4MSAzNi4xMDQ3IDM5LjM3NDggMzUuODM4OUMzOS4xMTE1IDM1LjU3MyAzOC43OTE5IDM1LjM2OTYgMzguNDM5NSAzNS4yNDM3QzM4LjQwNTEgMzUuMjMxNCAzOC4zNzE4IDM1LjIxNzQgMzguMzM5NiAzNS4yMDE4QzM3LjY3NDkgMzUuNjYyMiAzNi44ODAzIDM1Ljk0ODIgMzYuMDIxOSAzNS45OTM2QzM2LjE4OTIgMzYuNDY0NiAzNi4yODAzIDM2Ljk3MTcgMzYuMjgwMyAzNy41QzM2LjI4MDMgMzguMTc3NyAzNi4xMzA1IDM4LjgyMDMgMzUuODYyMiAzOS4zOTY3Wk0zNi4wMjE5IDI3LjAwNjRDMzcuNDc1MSAyNy4wODMzIDM4Ljc0NTMgMjcuODQ5NSAzOS41MTE4IDI4Ljk4NDFDMzkuNTQ5MyAyOC45MzMzIDM5LjU4NDkgMjguODgxIDM5LjYxODYgMjguODI3M0MzOS43OTcgMjguNTQyNSAzOS45MTYxIDI4LjIyNDcgMzkuOTY4OSAyNy44OTI5QzQwLjAyMTcgMjcuNTYxIDQwLjAwNzEgMjcuMjIyIDM5LjkyNTkgMjYuODk1OUMzOS44NDQ3IDI2LjU2OTggMzkuNjk4NiAyNi4yNjM1IDM5LjQ5NjQgMjUuOTk1MkMzOS4yOTQxIDI1LjcyNjkgMzkuMDM5OCAyNS41MDIxIDM4Ljc0ODcgMjUuMzM0MkMzOC40NTc2IDI1LjE2NjQgMzguMTM1NyAyNS4wNTg5IDM3LjgwMjIgMjUuMDE4M0MzNy40Njg2IDI0Ljk3NzcgMzcuMTMwMyAyNS4wMDQ4IDM2LjgwNzQgMjUuMDk3OEMzNi42MjIxIDI1LjE1MTMgMzYuNDQ0MSAyNS4yMjU4IDM2LjI3NjcgMjUuMzE5N0MzNi4yNzkxIDI1LjM3OTUgMzYuMjgwMyAyNS40Mzk2IDM2LjI4MDMgMjUuNUMzNi4yODAzIDI2LjAyODMgMzYuMTg5MiAyNi41MzU0IDM2LjAyMTkgMjcuMDA2NFpNMzUuNzM5MiAyMy4zNTg4QzM1LjkwNjQgMjMuMjg3NyAzNi4wNzgxIDIzLjIyNjcgMzYuMjUzNCAyMy4xNzYxQzM2LjgzNDUgMjMuMDA4NiAzNy40NDM1IDIyLjk1OTkgMzguMDQzOSAyMy4wMzNDMzguMjYgMjMuMDU5MyAzOC40NzM0IDIzLjEwMTIgMzguNjgyNCAyMy4xNTgxQzM4LjkwMTggMjIuNTM3MiAzOC44Njc0IDIxLjg1NDUgMzguNTg2MyAyMS4yNTg1QzM4LjMwMzQgMjAuNjU4OSAzNy43OTM4IDIwLjE5NjEgMzcuMTY5OCAxOS45NzIyQzM2LjU0NTcgMTkuNzQ4MiAzNS44NTgyIDE5Ljc4MTMgMzUuMjU4NiAyMC4wNjQyQzM0LjY1ODkgMjAuMzQ3MSAzNC4xOTYyIDIwLjg1NjYgMzMuOTcyMiAyMS40ODA3QzMzLjk2MzQgMjEuNTA1MyAzMy45NTM3IDIxLjUyOTQgMzMuOTQzMSAyMS41NTI5QzM0LjcwMTUgMjEuOTY5MyAzNS4zMjY4IDIyLjU5NzkgMzUuNzM5MiAyMy4zNTg4Wk0zMS43ODAzIDIzQzMwLjM5OTYgMjMgMjkuMjgwMyAyNC4xMTkzIDI5LjI4MDMgMjUuNUMyOS4yODAzIDI2Ljg4MDcgMzAuMzk5NiAyOCAzMS43ODAzIDI4QzMzLjE2MSAyOCAzNC4yODAzIDI2Ljg4MDcgMzQuMjgwMyAyNS41QzM0LjI4MDMgMjQuMTE5MyAzMy4xNjEgMjMgMzEuNzgwMyAyM1pNMjcuNzgwMyAyOUMyNi4zOTk2IDI5IDI1LjI4MDMgMzAuMTE5MyAyNS4yODAzIDMxLjVDMjUuMjgwMyAzMi44ODA3IDI2LjM5OTYgMzQgMjcuNzgwMyAzNEMyOS4xNjEgMzQgMzAuMjgwMyAzMi44ODA3IDMwLjI4MDMgMzEuNUMzMC4yODAzIDMwLjExOTMgMjkuMTYxIDI5IDI3Ljc4MDMgMjlaTTMzLjI4MDMgMzEuNUMzMy4yODAzIDMwLjExOTMgMzQuMzk5NiAyOSAzNS43ODAzIDI5QzM3LjE2MSAyOSAzOC4yODAzIDMwLjExOTMgMzguMjgwMyAzMS41QzM4LjI4MDMgMzIuODgwNyAzNy4xNjEgMzQgMzUuNzgwMyAzNEMzNC4zOTk2IDM0IDMzLjI4MDMgMzIuODgwNyAzMy4yODAzIDMxLjVaTTMxLjc4MDMgMzVDMzAuMzk5NiAzNSAyOS4yODAzIDM2LjExOTMgMjkuMjgwMyAzNy41QzI5LjI4MDMgMzguODgwNyAzMC4zOTk2IDQwIDMxLjc4MDMgNDBDMzMuMTYxIDQwIDM0LjI4MDMgMzguODgwNyAzNC4yODAzIDM3LjVDMzQuMjgwMyAzNi4xMTkzIDMzLjE2MSAzNSAzMS43ODAzIDM1WiIvPiA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTcuNTY1MzEgOC4wMDA5OEg4LjY5ODA5QzExLjUzNzQgOC4wMDA5OCAxNC4yMTIyIDkuMjc3NSAxNi4xNjQxIDEwLjk3MjdDMTYuODAzMSAxMS41Mjc3IDE3LjM4NjMgMTIuMTQ3NCAxNy44OCAxMi44MDQ5VjEwLjU2NkMxNy44OCAxMC4wMTM3IDE4LjMyNzcgOS41NjYwMiAxOC44OCA5LjU2NjAyQzE5LjQzMjMgOS41NjYwMiAxOS44OCAxMC4wMTM3IDE5Ljg4IDEwLjU2NlYxNy4xNjZDMTkuODggMTcuNDg0MSAxOS43MzE1IDE3Ljc2NzUgMTkuNSAxNy45NTA2VjE4LjAwMDJIMTkuNDMxN0MxOS4yNzM2IDE4LjEwNSAxOS4wODM5IDE4LjE2NiAxOC44OCAxOC4xNjZDMTguNjc1MSAxOC4xNjYgMTguNDg0NiAxOC4xMDQ0IDE4LjMyNiAxNy45OTg3QzE1Ljg4NjIgMTcuOTU1MyAxMy40MzM5IDE3LjAwNTYgMTEuNTA0MiAxNS40ODI3QzkuNTI3NTEgMTMuOTIyOCA4LjAyNzk4IDExLjcwMjQgNy43MDU4MSA5LjEyNTAxTDcuNTY1MzEgOC4wMDA5OFpNMTcuMzExMSAxNS45MTE3QzE2Ljk1NzMgMTQuODE5OCAxNi4xMTQ5IDEzLjU3OSAxNC44NTI2IDEyLjQ4MjdDMTMuNDkzNCAxMS4zMDIyIDExLjc3MjUgMTAuNDA0MyA5Ljk2OTMxIDEwLjEwN0MxMC40NTI0IDExLjU2ODUgMTEuNDQxNyAxMi44ODU3IDEyLjc0MzIgMTMuOTEyN0MxNC4wNzU3IDE0Ljk2NDMgMTUuNjg5NSAxNS42NzM0IDE3LjMxMTEgMTUuOTExN1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zNy45NjgyIDkuMTQ0MjVMMzguMTQ5NyAxMC4yNjI0QzM4LjYwNDUgMTMuMDY1IDM3Ljc3MjkgMTUuOTA5OCAzNi40MTIyIDE4LjEwOEMzNS4wNzM5IDIwLjI3MDIgMzMuMDc4NCAyMi4wMjg2IDMwLjk5NyAyMi4zNjY0TDMwLjAwOTkgMjIuNTI2NkwyOS44NDk3IDIxLjUzOTVDMjkuNDQ5NyAxOS4wNzQ5IDI5Ljk5MTYgMTYuNDMwNiAzMS4yMTQgMTQuMjMwOEMzMi40MzcxIDEyLjAyOTcgMzQuMzg4NyAxMC4xOTM5IDM2Ljg4MTIgOS40NjNMMzcuOTY4MiA5LjE0NDI1Wk0zNi4yNzQ1IDExLjg1NDZDMzQuOTA5MyAxMi41NjU1IDMzLjc2NzUgMTMuNzUzMSAzMi45NjIyIDE1LjIwMjNDMzIuMTM3NyAxNi42ODYgMzEuNjk2MyAxOC4zOTI1IDMxLjcyMDggMjAuMDMxM0MzMi43NDE4IDE5LjUwNzIgMzMuODMxNyAxOC40NzcgMzQuNzExNiAxNy4wNTU0QzM1LjY1OTIgMTUuNTI0NiAzNi4yNjk4IDEzLjY4MjEgMzYuMjc0NSAxMS44NTQ2WiIvPjwvc3ZnPg==","vaccine":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNi44MTgxOCAxMi44NjM4QzYuMzY2MzEgMTMuMzE1NiA2LjM2NjMxIDE0LjA0ODMgNi44MTgxOCAxNC41MDAxQzcuMjcwMDUgMTQuOTUyIDguMDAyNjcgMTQuOTUyIDguNDU0NTQgMTQuNTAwMUw5LjI3MzI0IDEzLjY4MTRMMTMuMzYzNiAxNy43NzE5TDEwLjA5MDkgMjEuMDQ0N0M5LjYzOTAyIDIxLjQ5NjYgOS42MzkwMiAyMi4yMjkyIDEwLjA5MDkgMjIuNjgxMUMxMC41NDI4IDIzLjEzMyAxMS4yNzU0IDIzLjEzMyAxMS43MjcyIDIyLjY4MTFMMTMuMzYzMiAyMS4wNDUxTDE2LjMxODEgMjRIOC4zNzQ0MUM3Ljc0NDY5IDI0IDcuMTQwNzYgMjQuMjUyOCA2LjY5NTQ3IDI0LjcwMjhDNi4yNTAxOSAyNS4xNTI4IDYuMDAwMDMgMjUuNzYzMiA2LjAwMDAzIDI2LjM5OTZWMjkuOTk4M0M1Ljk5Mzk1IDMyLjc5MzEgNi45MzIyNSAzNS41MDYzIDguNjU5NjUgMzcuNjg4N0MxMC4zODcxIDM5Ljg3MTIgMTIuOCA0MS4zOTIyIDE1LjQ5OTIgNDJDMTguMTk4NyA0MS4zOTI1IDIwLjYxMiAzOS44NzE3IDIyLjMzOTcgMzcuNjg5MkMyMy41NTY4IDM2LjE1MTggMjQuMzgyMiAzNC4zNTEgMjQuNzYxNyAzMi40NDM4TDI3LjI3MjcgMzQuOTU0OUMyOC45NTAyIDM2LjYzMjUgMzEuNDAxNiAzNy4wNjQ1IDMzLjQ3NzcgMzYuMjUwOUwzNC42MzYyIDM3LjQwOTVDMzUuMjQyIDM4LjAxNTMgMzYuMTAwMiAzOC4yMTUgMzYuODcyNCAzOC4wMDg2TDM5LjU0NTUgNDAuNjgxOEMzOS45OTc0IDQxLjEzMzcgNDAuNzMgNDEuMTMzNyA0MS4xODE4IDQwLjY4MThDNDEuNjMzNyA0MC4yMjk5IDQxLjYzMzcgMzkuNDk3MyA0MS4xODE4IDM5LjA0NTRMMzguNTA4MyAzNi4zNzE4QzM4LjcxNDIgMzUuNTk5OSAzOC41MTQ0IDM0Ljc0MjIgMzcuOTA4OSAzNC4xMzY3TDM2Ljc1MDQgMzIuOTc4MkMzNi45NTM4IDMyLjQ1OTEgMzcuMDc5NCAzMS45MTY2IDM3LjEyNzEgMzEuMzY4NkMzNy4xNjMgMzAuOTU1NSAzNy4xNTQ4IDMwLjUzOTIgMzcuMTAyMiAzMC4xMjc1QzM2Ljk0NTcgMjguOTAwOSAzNi4zOTY1IDI3LjcxNDggMzUuNDU0NSAyNi43NzI4TDIxLjU0NSAxMi44NjNMMjMuMTgxOCAxMS4yMjYzQzIzLjYzMzYgMTAuNzc0NCAyMy42MzM2IDEwLjA0MTggMjMuMTgxOCA5LjU4OTg5QzIyLjcyOTkgOS4xMzgwMSAyMS45OTczIDkuMTM4MDEgMjEuNTQ1NCA5LjU4OTg5TDE4LjI3MjcgMTIuODYyN0wxNC4xODIzIDguNzcyMjNMMTUgNy45NTQ1NkMxNS40NTE4IDcuNTAyNjggMTUuNDUxOCA2Ljc3MDA0IDE1IDYuMzE4MTZDMTQuNTQ4MSA1Ljg2NjI4IDEzLjgxNTUgNS44NjYyOCAxMy4zNjM2IDYuMzE4MTZMNi44MTgxOCAxMi44NjM4Wk0yNi41NDY3IDMxLjQwMDNMMzEuOSAyNi4wNDY4TDIwLjEzMDggMTQuMjc3M0wxNC43Nzc0IDE5LjYzMDhMMTkuMTQ2NSAyNEgyMi42MjU2QzIzLjI1NTMgMjQgMjMuODU5MiAyNC4yNTI4IDI0LjMwNDUgMjQuNzAyOEMyNC43NDk4IDI1LjE1MjggMjUgMjUuNzYzMiAyNSAyNi4zOTk2VjI5Ljg1MzZMMjYuNTQ2NyAzMS40MDAzWk0xNi44NTg1IDE0LjI3NjlMMTIuNzY4MSAxMC4xODY1TDEwLjY4NzQgMTIuMjY3MkwxNC43Nzc4IDE2LjM1NzZMMTYuODU4NSAxNC4yNzY5Wk0zNS42NzA3IDM0LjcyNjlDMzUuNjAxMSAzNC44MDQzIDM1LjUyOSAzNC44ODA0IDM1LjQ1NDUgMzQuOTU0OUMzNS4zNzk5IDM1LjAyOTUgMzUuMzAzOSAzNS4xMDE2IDM1LjIyNjQgMzUuMTcxMkwzNi4wNTA0IDM1Ljk5NTJDMzYuMTczMSAzNi4xMTc5IDM2LjM3MiAzNi4xMTc5IDM2LjQ5NDcgMzUuOTk1MkMzNi42MTc0IDM1Ljg3MjUgMzYuNjE3NCAzNS42NzM2IDM2LjQ5NDcgMzUuNTUwOUwzNS42NzA3IDM0LjcyNjlaTTMzLjUzNjQgMjcuNjgzMkwzNC4wNDAzIDI4LjE4NzJDMzQuNjQ1OCAyOC43OTI3IDM1LjAwMzMgMjkuNTUyMyAzNS4xMTI4IDMwLjMzOThDMzUuMTUyMiAzMC42MjM0IDM1LjE1OTUgMzAuOTEwNSAzNS4xMzQ2IDMxLjE5NTRDMzUuMTAzMiAzMS41NTQxIDM1LjAyMDkgMzEuOTA5MiAzNC44ODc2IDMyLjI0ODlMMzIuNzQ4NiAzNC4zODc5QzMxLjM4OTggMzQuOTIxMSAyOS43ODUgMzQuNjM4NyAyOC42ODY5IDMzLjU0MDZMMjguMTgzIDMzLjAzNjdMMzMuNTM2NCAyNy42ODMyWk0xNyAyOUMxNyAyOC40NDc3IDE2LjU1MjMgMjggMTYgMjhDMTUuNDQ3NyAyOCAxNSAyOC40NDc3IDE1IDI5VjMxSDEzQzEyLjQ0NzcgMzEgMTIgMzEuNDQ3NyAxMiAzMkMxMiAzMi41NTIyIDEyLjQ0NzcgMzMgMTMgMzNIMTVWMzVDMTUgMzUuNTUyMiAxNS40NDc3IDM2IDE2IDM2QzE2LjU1MjMgMzYgMTcgMzUuNTUyMiAxNyAzNVYzM0gxOUMxOS41NTIzIDMzIDIwIDMyLjU1MjIgMjAgMzJDMjAgMzEuNDQ3NyAxOS41NTIzIDMxIDE5IDMxSDE3VjI5WiIvPjwvc3ZnPg==","headache":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGQ9Ik0xMy4zNjY4IDQuMjI2MDdDMTMuNzk0MiAzLjg3NjM1IDE0LjQyNDIgMy45MzkzNSAxNC43NzQgNC4zNjY3OUwxOC43NzQgOS4yNTU2OEMxOS4wMTg2IDkuNTU0NzMgMTkuMDY5MSA5Ljk2Nzk4IDE4LjkwMzcgMTAuMzE3MUMxOC43MzgyIDEwLjY2NjMgMTguMzg2NCAxMC44ODg5IDE4IDEwLjg4ODlIMTYuNDEyOEwxNy43Njc0IDEyLjMxMDFDMTguMTQ4NCAxMi43MDk5IDE4LjEzMzIgMTMuMzQyOSAxNy43MzM0IDEzLjcyMzlDMTcuMzMzNiAxNC4xMDQ5IDE2LjcwMDYgMTQuMDg5NyAxNi4zMTk2IDEzLjY5TDEzLjM1NDQgMTAuNTc4OEMxMy4wNzg0IDEwLjI4OTIgMTMuMDAxNSA5Ljg2Mjk1IDEzLjE1OSA5LjQ5NTE3QzEzLjMxNjYgOS4xMjc0IDEzLjY3ODIgOC44ODg5MiAxNC4wNzgzIDguODg4OTJIMTUuODg5OEwxMy4yMjYxIDUuNjMzMjdDMTIuODc2MyA1LjIwNTgyIDEyLjkzOTMgNC41NzU4IDEzLjM2NjggNC4yMjYwN1oiLz4gPHBhdGggZD0iTTI0IDIzQzI2LjIwOTEgMjMgMjggMjEuMjA5MiAyOCAxOUMyOCAxNi43OTA5IDI2LjIwOTEgMTUgMjQgMTVDMjEuNzkwOSAxNSAyMCAxNi43OTA5IDIwIDE5QzIwIDIxLjIwOTIgMjEuNzkwOSAyMyAyNCAyM1oiLz4gPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMCAyOC4zNDg3QzMwLjM3NTcgMjguNDI2NyAzMC43Nzk1IDI4LjUwOTUgMzEuMTgyMiAyOC41ODkyQzMxLjkyNTcgMjguNzM2NSAzMi43MDI4IDI4Ljg4MTIgMzMuMzA3NyAyOC45NjcxQzMzLjU5NjkgMjkuMDA4MiAzMy45MTg1IDI5LjA0NjYgMzQuMTk4MSAyOS4wNTM5QzM0LjMxNDQgMjkuMDU2OSAzNC41NjUxIDI5LjA2MDMgMzQuODQxIDI5LjAwM0MzNC45NjQ5IDI4Ljk3NzMgMzUuMjc1OSAyOC45MDQ5IDM1LjYwMiAyOC42ODQ5QzM1Ljk4NSAyOC40MjY1IDM2LjUgMjcuODY1NyAzNi41IDI3QzM2LjUgMjYuNzczNCAzNi40NTk0IDI2LjU4MjQgMzYuNDUxNiAyNi41NDU2TDM2LjQ1MDcgMjYuNTQxNEMzNi40MzU3IDI2LjQ2ODkgMzYuNDE4NiAyNi40MDA1IDM2LjQwNDUgMjYuMzQ2N0MzNi4zNzU2IDI2LjIzNjYgMzYuMzM4NSAyNi4xMDk1IDM2LjI5OTIgMjUuOTc5NUMzNi4yMTkzIDI1LjcxNTUgMzYuMTA5MSAyNS4zNzEzIDM1Ljk4MjEgMjQuOTgzOUMzNS43MjcgMjQuMjA1NiAzNS4zODkgMjMuMjA2NSAzNS4wNTM1IDIyLjIyNTZDMzQuNzE3NSAyMS4yNDMgMzQuMzgxNyAyMC4yNzE4IDM0LjEzMDEgMTkuNTQ2N0MzNC4wMDQzIDE5LjE4NDEgMzMuODk5NCAxOC44ODI3IDMzLjgyNTkgMTguNjcxOUwzMy43MTAyIDE4LjM0MDJDMzMuMzQ1NyAxNy4yOTc1IDMyLjIwNSAxNi43NDc3IDMxLjE2MjMgMTcuMTEyMkMzMC4xMTk2IDE3LjQ3NjcgMjkuNTY5OSAxOC42MTc3IDI5LjkzNDQgMTkuNjYwNEwyOS45MzQ3IDE5LjY2MTRMMzAuMDQ4NyAxOS45ODgxQzMwLjEyMTcgMjAuMTk3NSAzMC4yMjYgMjAuNDk3MiAzMC4zNTEyIDIwLjg1OEMzMC42MDE2IDIxLjU3OTkgMzAuOTM1MyAyMi41NDUgMzEuMjY4NyAyMy41MTk5QzMxLjM5MzIgMjMuODgzOCAzMS41MTcyIDI0LjI0ODEgMzEuNjM2NyAyNC42MDFDMzEuMDMzNSAyNC40Nzk0IDMwLjQ0MiAyNC4zNTQ5IDI5Ljk1OTMgMjQuMjUzM0wyOS45MjkxIDI0LjI0NjlDMjkuNjQ2IDI0LjE4NzMgMjkuMzk1NyAyNC4xMzQ3IDI5LjIxMDMgMjQuMDk3QzI5LjExODcgMjQuMDc4NCAyOS4wMzE5IDI0LjA2MTEgMjguOTYgMjQuMDQ3OUMyOC45MjUzIDI0LjA0MTUgMjguODgxMSAyNC4wMzM3IDI4LjgzNTcgMjQuMDI2OEMyOC44MTM0IDI0LjAyMzQgMjguNzc5MSAyNC4wMTg0IDI4LjczODkgMjQuMDEzOEwyOC43Mzc4IDI0LjAxMzdDMjguNzEyMiAyNC4wMTA4IDI4LjYxNzkgMjQgMjguNSAyNEMyOC4wMjI4IDI0IDI3LjY1MyAyNC4xNzkzIDI3LjYyMjIgMjQuMTk0M0wyNy42MjAzIDI0LjE5NTJDMjcuNTEzMiAyNC4yNDM3IDI3LjQyMSAyNC4yOTUgMjcuMzY5OSAyNC4zMjM5QzI3LjI5MjcgMjQuMzY3NiAyNy4xOTI0IDI0LjQyNzkgMjcuMTA5OCAyNC40Nzc1TDI3LjA0MzIgMjQuNTE3NEMyNi44Mjc4IDI0LjY0NiAyNi41NjgzIDI0Ljc5NjMgMjYuMjU4MSAyNC45NDM3QzI1LjYyOTUgMjUuMjQyNSAyNC44NTI5IDI1LjUgMjQgMjUuNUMyMy4xNDY4IDI1LjUgMjIuMzY4OSAyNS4yNDI0IDIxLjczOTYgMjQuOTQzNUMyMS40MjkzIDI0Ljc5NjEgMjEuMTY5NyAyNC42NDU5IDIwLjk1NTYgMjQuNTE3OEwyMC44ODU2IDI0LjQ3NThDMjAuODA0MyAyNC40MjY5IDIwLjcwNjQgMjQuMzY4IDIwLjYzMiAyNC4zMjU4QzIwLjU4MTkgMjQuMjk3MyAyMC40OTAyIDI0LjI0NjEgMjAuMzg0NyAyNC4xOTc4QzIwLjM2ODMgMjQuMTg5NiAxOS45ODk3IDI0IDE5LjUgMjRDMTkuMzc3MiAyNCAxOS4yNzg4IDI0LjAxMTcgMTkuMjUzMSAyNC4wMTQ4TDE5LjI1MTYgMjQuMDE1QzE5LjIxMDYgMjQuMDE5OCAxOS4xNzU4IDI0LjAyNTEgMTkuMTUzMyAyNC4wMjg3QzE5LjEwNzYgMjQuMDM1OSAxOS4wNjMzIDI0LjA0NDEgMTkuMDI4NyAyNC4wNTA2QzE4Ljk1NzEgMjQuMDY0MyAxOC44NzAzIDI0LjA4MiAxOC43NzkxIDI0LjEwMTJDMTguNjA0NSAyNC4xMzc4IDE4LjM3MSAyNC4xODgyIDE4LjEwNzEgMjQuMjQ1M0wxOC4wNjIxIDI0LjI1NTFDMTcuNTg1OSAyNC4zNTggMTYuOTk5NSAyNC40ODQ3IDE2LjM5OTQgMjQuNjA4M0MxNi41MDcyIDI0LjMwNDcgMTYuNjE4NSAyMy45OTI3IDE2LjczMDcgMjMuNjc5NUMxNy4wMTM0IDIyLjg5MDYgMTcuMzA5MSAyMi4wNzI5IDE3LjU2MDggMjEuMzc3MUwxNy41NjE3IDIxLjM3NDVDMTcuODk1OSAyMC40NTA3IDE4LjE1MjMgMTkuNzQxOSAxOC4xOTY0IDE5LjYwMjFDMTguNTI4OSAxOC41NDg4IDE3Ljk0NDYgMTcuNDI1MyAxNi44OTEzIDE3LjA5MjhDMTUuODM4IDE2Ljc2MDIgMTQuNzE0NSAxNy4zNDQ1IDE0LjM4MiAxOC4zOTc5QzE0LjM4MzkgMTguMzkxOSAxNC4zODM4IDE4LjM5MjEgMTQuMzgwNiAxOC40MDEzQzE0LjM3NjYgMTguNDEyOSAxNC4zNjc3IDE4LjQzODkgMTQuMzUxNCAxOC40ODVDMTQuMzI2OSAxOC41NTQ1IDE0LjI5MzMgMTguNjQ4NCAxNC4yNTEzIDE4Ljc2NTNDMTQuMTY3NSAxOC45OTg3IDE0LjA1NCAxOS4zMTI0IDEzLjkyMDIgMTkuNjgyM0wxMy44NjU0IDE5LjgzMzdDMTMuNjA2OCAyMC41NDgzIDEzLjI4NDIgMjEuNDM5NyAxMi45NjUxIDIyLjMzMDZDMTIuNjIzNSAyMy4yODQgMTIuMjgyNCAyNC4yNDY2IDEyLjAyNTcgMjQuOTk4M0MxMS44OTc5IDI1LjM3MjIgMTEuNzg2NCAyNS43MDc1IDExLjcwNTIgMjUuOTY4NUMxMS42NjUyIDI2LjA5NjkgMTEuNjI2NyAyNi4yMjU4IDExLjU5NjQgMjYuMzQwNkMxMS41ODE1IDI2LjM5NjkgMTEuNTYzNCAyNi40NjkyIDExLjU0NzYgMjYuNTQ2OEwxMS41NDY4IDI2LjU1MUMxMS41MzczIDI2LjU5NzUgMTEuNSAyNi43Nzk5IDExLjUgMjdDMTEuNSAyNy43NTk2IDExLjkwMzggMjguMzEgMTIuMjg4OSAyOC42MDk0QzEyLjYxMjQgMjguODYxMSAxMi45MzI2IDI4Ljk1NDQgMTMuMDczNiAyOC45OTAyQzEzLjM3MjUgMjkuMDY2IDEzLjY0NDEgMjkuMDY3NCAxMy43NjY1IDI5LjA2NjRDMTQuMDYxMSAyOS4wNjQgMTQuMzk0NSAyOS4wMjYgMTQuNjg1OSAyOC45ODU2QzE1LjI5ODMgMjguOTAwOSAxNi4wODE0IDI4Ljc1MzYgMTYuODI2MSAyOC42MDM1QzE3LjIyNiAyOC41MjI5IDE3LjYyNjcgMjguNDM5MSAxOCAyOC4zNTk3VjMyLjI2NzlDMTcuOTAxNyAzMi4zMjQ3IDE3LjgwNzggMzIuMzkwMSAxNy43MTk2IDMyLjQ2MzZMMTQuNzE5NiAzNC45NjM2QzE0LjE2NTkgMzUuNDI1IDEzLjkwMzMgMzYuMTQ4NyAxNC4wMzIyIDM2Ljg1NzhMMTUuMDMyMiA0Mi4zNTc4QzE1LjIyMzYgNDMuNDEwNCAxNi4yMDk1IDQ0LjEyNiAxNy4yNjk2IDQzLjk4MThDMTguMzI5NyA0My44Mzc1IDE5LjA4ODYgNDIuODg0NSAxOC45OTE3IDQxLjgxOUwxOC41OTU1IDM3LjQ2MUwxOC42NzA3IDM3LjQwNzNDMjIuODgyMyAzNi42MDEgMjUuMjI2MyAzNi41OTU5IDI5LjMyNTYgMzcuNDA0OEwyOS40MDQzIDM3LjQ2MUwyOS4wMDgxIDQxLjgxOUMyOC45MTEyIDQyLjg4NDUgMjkuNjcwMSA0My44Mzc1IDMwLjczMDIgNDMuOTgxOEMzMS43OTAzIDQ0LjEyNiAzMi43NzYyIDQzLjQxMDQgMzIuOTY3NiA0Mi4zNTc4TDMzLjk2NzYgMzYuODU3OEMzNC4wOTY1IDM2LjE0ODcgMzMuODM0IDM1LjQyNSAzMy4yODAyIDM0Ljk2MzZMMzAuMjgwMiAzMi40NjM2QzMwLjE5MjEgMzIuMzkwMSAzMC4wOTgzIDMyLjMyNDggMzAgMzIuMjY4VjI4LjM0ODdaTTM0LjMwMTggMjUuMDU1MkwzNC4yOTUyIDI1LjA1NUMzNC4zMTIxIDI1LjA1NDkgMzQuMzE1NCAyNS4wNTU2IDM0LjMwMTggMjUuMDU1MloiLz4gPHBhdGggZD0iTTMzLjIyNiA0LjM2Njc5QzMzLjU3NTggMy45MzkzNSAzNC4yMDU4IDMuODc2MzUgMzQuNjMzMiA0LjIyNjA3QzM1LjA2MDcgNC41NzU4IDM1LjEyMzcgNS4yMDU4MiAzNC43NzM5IDUuNjMzMjdMMzIuMTEwMiA4Ljg4ODkySDMzLjkyMTdDMzQuMzIxOCA4Ljg4ODkyIDM0LjY4MzQgOS4xMjc0IDM0Ljg0MSA5LjQ5NTE3QzM0Ljk5ODUgOS44NjI5NSAzNC45MjE2IDEwLjI4OTIgMzQuNjQ1NiAxMC41Nzg4TDMxLjY4MDQgMTMuNjlDMzEuMjk5NCAxNC4wODk3IDMwLjY2NjQgMTQuMTA0OSAzMC4yNjY2IDEzLjcyMzlDMjkuODY2OCAxMy4zNDI5IDI5Ljg1MTYgMTIuNzA5OSAzMC4yMzI2IDEyLjMxMDFMMzEuNTg3MiAxMC44ODg5SDMwQzI5LjYxMzYgMTAuODg4OSAyOS4yNjE4IDEwLjY2NjMgMjkuMDk2MyAxMC4zMTcxQzI4LjkzMDkgOS45Njc5OCAyOC45ODE0IDkuNTU0NzMgMjkuMjI2IDkuMjU1NjhMMzMuMjI2IDQuMzY2NzlaIi8+IDxwYXRoIGQ9Ik0yMy40ODc0IDQuMjEwMjZDMjQuMDE3MyAzLjk5Njc3IDI0LjYwNDYgNC4yMjU2MSAyNC43OTkyIDQuNzIxMzlMMjYuMTY3MSA4LjIwNjkyQzI2LjI5ODIgOC41NDA5OCAyNi4yMjAyIDguOTI3MjkgMjUuOTY0NiA5LjIwOTYzQzI1LjcwOSA5LjQ5MTk3IDI1LjMxODEgOS42MjM2NCAyNC45NSA5LjU1MTM4TDIzLjk5OTggOS4zNjQ4NUwyNC43NDc4IDExLjExMDJDMjQuOTU3NiAxMS41OTk2IDI0LjcwMjggMTIuMTgxIDI0LjE3ODcgMTIuNDA4N0MyMy42NTQ2IDEyLjYzNjQgMjMuMDU5NyAxMi40MjQyIDIyLjg1IDExLjkzNDhMMjEuMzQ5OSA4LjQzNDc3QzIxLjIwNjYgOC4xMDA0IDIxLjI3NyA3LjcwNjk0IDIxLjUzMiA3LjQxNzM0QzIxLjc4NyA3LjEyNzc1IDIyLjE4MzIgNi45OTEzNCAyMi41NTY0IDcuMDY0NkwyMy41NzQ5IDcuMjY0NTJMMjIuODgwMiA1LjQ5NDUxQzIyLjY4NTcgNC45OTg3MyAyMi45NTc1IDQuNDIzNzUgMjMuNDg3NCA0LjIxMDI2WiIvPjwvc3ZnPg==","neurology":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjkuNTg0NCAyMi44NzA2QzMwLjc0MzggMjIuODcwNiAzMS44NzYzIDIyLjU1NDkgMzIuODMzOCAyMS45NjQ4QzMzLjgwNiAyMi41NTM4IDM0Ljk1MzQgMjIuODYyNiAzNi4xMjQyIDIyLjg1MDNMMzkuODQzMyAyMS42Mjg2QzQwLjg5MTMgMjAuODQ4NyA0MS42MTA3IDE5Ljc2NzUgNDEuODgxMyAxOC41NjYxQzQyLjE1MTggMTcuMzY0NiA0MS45NTY5IDE2LjExNTcgNDEuMzI5MyAxNS4wMjg0QzQwLjcwMTcgMTMuOTQxMSAzOS42Nzk0IDEzLjA4MTMgMzguNDMzNiAxMi41OTMxQzM4LjE0OTEgMTEuNDI5OCAzNy40MzI2IDEwLjM4OTQgMzYuNDAyOSA5LjY0NDQzTDMyLjc3MjUgOC40OTc1MUgzMi4zNjM4QzMxLjU1NjMgNy40MzM5MSAzMC4zNDQgNi42NzUyMyAyOC45NTc0IDYuMzY1NzFMMjEuMTc0MSA1Ljk3MDdDMTkuODgwMyA2LjA2Nzc1IDE4LjY2MDMgNi41NTQ4OCAxNy43MTA1IDcuMzUzNzFDMTcuMjYxNyA3LjI1ODE5IDE2LjgwMjMgNy4yMDg2OCAxNi4zNDEyIDcuMjA2MTJDMTUuMjI0NyA3LjIwODE5IDE0LjEzMjcgNy41MDE5NCAxMy4xOTcxIDguMDUxOTFDMTIuMjYxNSA4LjYwMTg3IDExLjUyMjIgOS4zODQ1NSAxMS4wNjg1IDEwLjMwNTVMOC4xMTExNSAxMi4xOTY2QzcuMzc1MjggMTMuMDk2NiA2Ljk3OTEzIDE0LjE4NjMgNi45ODEwOCAxNS4zMDVDNi45NzM4IDE1Ljc3MjcgNy4wNDI2NiAxNi4yMzg5IDcuMTg1NDUgMTYuNjg4NkM2LjQwOTU3IDE3LjU5NzUgNS45OTIzNiAxOC43MTQzIDYuMDAwMTEgMTkuODYxN0M1Ljk5ODI2IDIxLjE5MjUgNi41NjE0MiAyMi40NzMzIDcuNTczNzUgMjMuNDQwN0M3LjY1NTQ1IDI0LjM5MzQgOC4wMjQyNCAyNS4zMDc5IDguNjQwMjIgMjYuMDg1QzkuMjU2MiAyNi44NjIyIDEwLjA5NTkgMjcuNDcyNSAxMS4wNjg1IDI3Ljg0OTlDMTIuMTg5MSAyOC40ODQxIDEzLjEzOCAyOS4zMzcgMTMuODQ1MyAzMC4zNDU4QzE0LjU1MjcgMzEuMzU0NyAxNS4wMDA1IDMyLjQ5MzkgMTUuMTU1OSAzMy42Nzk2SDE3Ljg3NDNWMjUuOTM2NEwxNS4yMzI1IDIzLjU4ODJMMTMuNDQ1MSAyNS4zNzU3QzEzLjA1NDUgMjUuNzY2MiAxMi40MjE0IDI1Ljc2NjIgMTIuMDMwOCAyNS4zNzU3QzExLjY0MDMgMjQuOTg1MiAxMS42NDAzIDI0LjM1MiAxMi4wMzA4IDIzLjk2MTVMMTQuMTE0OCAyMS44Nzc1TDEzLjQ3OTcgMTguMzg0OEwxMC42NTQ0IDE2Ljk3MjFDMTAuMTYwNCAxNi43MjUxIDkuOTYwMTggMTYuMTI0NCAxMC4yMDcyIDE1LjYzMDRDMTAuNDU0MiAxNS4xMzY1IDExLjA1NDggMTQuOTM2MiAxMS41NDg4IDE1LjE4MzJMMTQuMzE1NiAxNi41NjY2TDE3Ljc3NzMgMTQuMzYzOEwxNi43MTA3IDExLjUxOTdDMTYuNTE2OCAxMS4wMDI2IDE2Ljc3ODggMTAuNDI2MiAxNy4yOTU5IDEwLjIzMjJDMTcuODEzIDEwLjAzODMgMTguMzg5NSAxMC4zMDAzIDE4LjU4MzQgMTAuODE3NEwxOS43MjEgMTMuODUxSDIxLjExOTlMMjEuNzY5MSAxMi41NTI2TDIwLjgxODggMTAuMzM1MkMyMC42MDEzIDkuODI3NTggMjAuODM2NCA5LjIzOTcgMjEuMzQ0IDkuMDIyMTRDMjEuODUxNyA4LjgwNDU5IDIyLjQzOTYgOS4wMzk3NCAyMi42NTcxIDkuNTQ3MzdMMjMuNDgyOSAxMS40NzQyTDI2Ljc4MjYgMTIuMDc0MUMyNi44MDExIDEyLjA1NjggMjYuODIwNCAxMi4wNDAxIDI2Ljg0MDUgMTIuMDI0MUwyOC44ODYgMTAuMzg3N0MyOS4zMTczIDEwLjA0MjcgMjkuOTQ2NiAxMC4xMTI2IDMwLjI5MTYgMTAuNTQzOUMzMC42MzY2IDEwLjk3NTEgMzAuNTY2NiAxMS42MDQ0IDMwLjEzNTQgMTEuOTQ5NEwyOC42NjM3IDEzLjEyNjhMMzAuMzkyOSAxNS4zNDk5TDMxLjA3MDggMTMuOTk0MUMzMS4yNDAyIDEzLjY1NTMgMzEuNTg2NSAxMy40NDEzIDMxLjk2NTIgMTMuNDQxM0gzNC40MTk4QzM0Ljk3MjEgMTMuNDQxMyAzNS40MTk4IDEzLjg4OSAzNS40MTk4IDE0LjQ0MTNDMzUuNDE5OCAxNC45OTM2IDM0Ljk3MjEgMTUuNDQxMyAzNC40MTk4IDE1LjQ0MTNIMzIuNTgzM0wzMi4xNjQgMTYuMjc5OUwzNC4yMjc2IDE2LjczODRDMzQuMzA3NCAxNi43NTYyIDM0LjM4NDcgMTYuNzgzNiAzNC40NTc5IDE2LjgyMDJMMzYuMDk0MiAxNy42Mzg0QzM2LjU4ODIgMTcuODg1NCAzNi43ODg0IDE4LjQ4NiAzNi41NDE1IDE4Ljk4QzM2LjI5NDUgMTkuNDc0IDM1LjY5MzggMTkuNjc0MiAzNS4xOTk4IDE5LjQyNzJMMzMuNjczNiAxOC42NjQxTDMwLjExMTkgMTcuODcyNkMyOS44ODQ4IDE3LjgyMjEgMjkuNjgyMyAxNy42OTQgMjkuNTM5NSAxNy41MTA0TDI2LjkxMDQgMTQuMTMwMUwyMy42NDcxIDEzLjUzNjhDMjMuNTg1NCAxMy41OTQzIDIzLjUxNTYgMTMuNjQ0NiAyMy40Mzg1IDEzLjY4NTlMMjIuNzM3OSAxNS4wODcxVjE1Ljg5NThIMjQuMTkyNUMyNC4zNDc4IDE1Ljg5NTggMjQuNTAwOSAxNS45MzIgMjQuNjM5NyAxNi4wMDE0TDI3LjkxMjUgMTcuNjM3OEMyOC40MDY0IDE3Ljg4NDggMjguNjA2NyAxOC40ODU0IDI4LjM1OTcgMTguOTc5NEMyOC4xMTI3IDE5LjQ3MzQgMjcuNTEyIDE5LjY3MzYgMjcuMDE4IDE5LjQyNjZMMjMuOTU2NCAxNy44OTU4SDIyLjczNzlWMTkuNzYwMUMyMi43Mzc5IDIwLjMxMjQgMjIuMjkwMiAyMC43NjAxIDIxLjczNzkgMjAuNzYwMUMyMS4xODU2IDIwLjc2MDEgMjAuNzM3OSAyMC4zMTI0IDIwLjczNzkgMTkuNzYwMVYxNS44NTFIMTkuMTY1NUwxNS40Nzg0IDE4LjE5NzNMMTYuMTE0NiAyMS42OTY0TDE5LjUzODcgMjQuNzM5OUMxOS43NTIxIDI0LjkyOTcgMTkuODc0MyAyNS4yMDE3IDE5Ljg3NDMgMjUuNDg3M1YzMy42Nzk2SDIyLjc5MTVWMjguMTQ1QzIyLjc5MDEgMjcuMTYyNCAyMy4wOTM4IDI2LjE5OSAyMy42NjgyIDI1LjM2NDJDMjQuMjQyNSAyNC41Mjk1IDI1LjA2NDUgMjMuODU2NyAyNi4wNDEgMjMuNDIyMkMyNi41OTAxIDIzLjIzMjYgMjYuNzI1MiAyMi45NzczIDI2Ljg5MDcgMjIuNjY0NUMyNy4wMDEgMjIuNDU2IDI3LjEyNDkgMjIuMjIyIDI3LjM5MzcgMjEuOTY0OEMyNy42MjczIDIyLjEwODcgMjcuODA4MiAyMi4yMzY0IDI3Ljk2NTIgMjIuMzQ3QzI4LjQ1MTggMjIuNjkwMSAyOC43MDc3IDIyLjg3MDYgMjkuNTg0NCAyMi44NzA2WiIvPiA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIzIDM4LjAwMDFIMTVWMzYuMDAwMUgyM1YzOC4wMDAxWiIvPiA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIzIDQyLjAwMDFIMTVWNDAuMDAwMUgyM1Y0Mi4wMDAxWiIvPjwvc3ZnPg==","bladder":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOS43NTg0OCA4LjcwNDk5QzkuNjU4MDYgOC4yMjkyIDkuMTkyNjkgNy45MjE3IDguNzE0NTEgOC4wMTczM0M4LjIzNjE5IDguMTEzIDcuOTI0OTIgOC41NzU5NCA4LjAxNTQyIDkuMDU0MDhDOC4wODU4NCA5LjM2NjY5IDguMTg2MjYgOS42ODExNCA4LjMwOTQ0IDEwLjAwMzNDOC41MjExIDEwLjU1NjkgOC44NzI1MiAxMS4zMjA2IDkuNDM5NzMgMTIuMjAzQzEwLjI5OSAxMy41Mzk2IDExLjY0NDQgMTUuMTM0IDEzLjcyNTYgMTYuNjc3OUwxNC4yNjE5IDE3LjA3NThMMTQuMDk5OSAxNy43MjM3QzEzLjg2MzMgMTguNjY5NyAxMy42Njg3IDE5Ljg1ODYgMTMuNjY2NyAyMS4xNDYxTDEzLjY2NjYgMjEuMTY2N0MxMy42NjY2IDIxLjg3MjMgMTMuNzU3IDIyLjQ3NDQgMTMuOTE2OSAyMy4wMDM1QzEzLjk0NDMgMjMuMDAxMiAxMy45NzIgMjMuMDAwMSAxMy45OTk5IDIzLjAwMDFIMzMuOTk5OUMzNC4wMjc5IDIzLjAwMDEgMzQuMDU1NyAyMy4wMDEyIDM0LjA4MzEgMjMuMDAzNUMzNC4yNDI5IDIyLjQ3NDQgMzQuMzMzNCAyMS44NzIzIDM0LjMzMzQgMjEuMTY2N0MzNC4zMzM0IDE5Ljg3MTMgMzQuMTM4IDE4LjY3NDggMzMuOTAwMSAxNy43MjM2TDMzLjczODEgMTcuMDc1N0wzNC4yNzQ0IDE2LjY3NzlDMzYuMzU1NSAxNS4xMzM5IDM3LjcwMDkgMTMuNTM5NiAzOC41NjAxIDEyLjIwM0MzOS4yMTE1IDExLjE4OTggMzkuNzU3OSAxMC4xMjM5IDM5Ljk4MzUgOS4wNTg4M0M0MC4wNzcgOC41NzkwMSAzOS43NjUzIDguMTEzMzEgMzkuMjg1NCA4LjAxNzMzQzM4LjgwNzIgNy45MjE3IDM4LjM0MTggOC4yMjkxOSAzOC4yNDE0IDguNzA0OTlMMzguMjM4NyA4LjcxNzU1TDM4LjIzNSA4LjczMzIxTDM4LjIzNDUgOC43MzUyMkMzOC4xOTQyIDguOTAzMjMgMzcuOTMxNiA5Ljg5MzA1IDM3LjA2NDcgMTEuMjQxNkMzNi4yNDQxIDEyLjUxODEgMzQuODcwNyAxNC4xMzQ1IDMyLjU5OTkgMTUuNjg4NEwzMi4yMjIxIDE1Ljk0N0wzMS43Nzk1IDE1LjgyOTlDMjkuODMyMiAxNS4zMTQ5IDI3LjI1NjMgMTQuNzcxNSAyNC45Nzc4IDE0LjY0MDZMMjQuOTc0OCAxNC42NDA0QzI0LjY1NCAxNC42MjExIDI0LjMyODkgMTQuNjExMiAyNCAxNC42MTEyQzIzLjY3MDcgMTQuNjExMiAyMy4zNDUgMTQuNjIxMSAyMy4wMjM4IDE0LjY0MDVMMjMuMDIwOSAxNC42NDA3QzIwLjc0MjYgMTQuNzcxNyAxOC4xNjczIDE1LjMxNSAxNi4yMjA0IDE1LjgyOTlMMTUuNzc3OCAxNS45NDdMMTUuNCAxNS42ODg0QzEzLjEyOTIgMTQuMTM0NSAxMS43NTU4IDEyLjUxODEgMTAuOTM1MiAxMS4yNDE2QzEwLjQzOTkgMTAuNDcxMiAxMC4xNDIgOS44MTgyOCA5Ljk2OTk3IDkuMzY4MzhDOS45MDM0IDkuMTk0MjcgOS44MjE3OSA4Ljk3MjI1IDkuNzY0MTQgOC43MzAxOEw5Ljc2MTE1IDguNzE3NjJMOS43NTg0OCA4LjcwNDk5Wk0xMS43MTIxIDguMjc2NDZDMTEuMzc4NyA2LjczNzk5IDkuODcxNCA1Ljc0NjM1IDguMzIyMjggNi4wNTYxN0M2Ljc1Nzc3IDYuMzY5MDcgNS43NDMxNSA3Ljg5MTAxIDYuMDU2MDUgOS40NTU1Mkw2LjA1ODE5IDkuNDY2MjRMNi4wNjA1NyA5LjQ3NjlDNi4xNTc0IDkuOTExNDUgNi4yOTEzMyAxMC4zMjUyIDYuNDQxMzMgMTAuNzE3NkM2LjY5NzU5IDExLjM4NzggNy4xMDkyMyAxMi4yNzYzIDcuNzU3MzggMTMuMjg0NUM4LjY2NDMgMTQuNjk1MyAxMC4wMTczIDE2LjMxMzYgMTIuMDExNyAxNy44ODQ5QzExLjgxNDUgMTguODMzMSAxMS42Njg2IDE5Ljk0NiAxMS42NjY3IDIxLjE0MjNMMTEuNjY2NiAyMS4xNjY3QzExLjY2NjYgMjMuMDYxOCAxMi4xOTM2IDI0LjQ4OTQgMTMuMDMyMyAyNS42NzQ5QzEzLjgyOTIgMjYuODAxNCAxNC44OTQyIDI3LjY4MjcgMTUuODkwNSAyOC41MDcxTDE1LjkzOTIgMjguNTQ3NUMxNy4yNDc2IDI5LjYzMDQgMTguNTA1NyAzMC42ODA2IDE5LjQ2NjYgMzIuMjQyQzIwLjQxMzkgMzMuNzgxNCAyMS4xMTExIDM1Ljg4OTcgMjEuMTExMSAzOS4xMTEyQzIxLjExMTEgNDAuNzA2NiAyMi40MDQ1IDQyIDI0IDQyQzI1LjU5NTUgNDIgMjYuODg4OSA0MC43MDY2IDI2Ljg4ODkgMzkuMTExMUMyNi44ODg5IDM1Ljg4OTYgMjcuNTg2MSAzMy43ODE0IDI4LjUzMzQgMzIuMjQyQzI5LjQ5NDMgMzAuNjgwNiAzMC43NTIzIDI5LjYzMDQgMzIuMDYwNyAyOC41NDc1TDMyLjEwOTYgMjguNTA3MUMzMy4xMDU4IDI3LjY4MjcgMzQuMTcwOCAyNi44MDE0IDM0Ljk2NzcgMjUuNjc0OUMzNS44MDY0IDI0LjQ4OTQgMzYuMzMzNCAyMy4wNjE4IDM2LjMzMzQgMjEuMTY2N0MzNi4zMzM0IDE5Ljk2MTEgMzYuMTg2OSAxOC44Mzk0IDM1Ljk4ODMgMTcuODg0OEMzNy45ODI2IDE2LjMxMzYgMzkuMzM1NiAxNC42OTUyIDQwLjI0MjUgMTMuMjg0NUM0MC45NDc1IDEyLjE4NzggNDEuNjQzNSAxMC44ODA0IDQxLjk0MTcgOS40NjU2N0w0MS45NDM4IDkuNDU1NTJDNDIuMjU2NyA3Ljg5MTAyIDQxLjI0MjEgNi4zNjkwNyAzOS42Nzc2IDYuMDU2MTdDMzguMTI5MiA1Ljc0NjUxIDM2LjYyMjcgNi43MzY5OCAzNi4yODgzIDguMjc0MTFDMzYuMjY5MSA4LjM0ODYxIDM2LjA2NTcgOS4wOTcwOCAzNS4zODIzIDEwLjE2MDFDMzQuNzQxNiAxMS4xNTY4IDMzLjY1NTYgMTIuNDY3OCAzMS44Mzg2IDEzLjc3OTFDMjkuODg4MiAxMy4yODM0IDI3LjM4MyAxMi43NzU2IDI1LjA5NCAxMi42NDRDMjQuNzMzNSAxMi42MjIzIDI0LjM2ODYgMTIuNjExMiAyNCAxMi42MTEyQzIzLjYzMDkgMTIuNjExMiAyMy4yNjU1IDEyLjYyMjMgMjIuOTA0NSAxMi42NDQxQzIwLjYxNTkgMTIuNzc1OCAxOC4xMTEzIDEzLjI4MzYgMTYuMTYxMyAxMy43NzkyQzE0LjM0NDMgMTIuNDY3OCAxMy4yNTgyIDExLjE1NjggMTIuNjE3NSAxMC4xNjAxQzEyLjIwMzIgOS41MTU1NiAxMS45NjU1IDguOTg3MzYgMTEuODM4MSA4LjY1NDExQzExLjc3ODUgOC40OTgzNiAxMS43Mzc3IDguMzgxMDggMTEuNzEyMSA4LjI3NjQ2WiIvPjwvc3ZnPg==","bacteria":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjAuOTUyNSAxMC40NjE2QzE5LjcxMiA5LjA4MjgzIDE3Ljk2MjYgOC4xNzA5NSAxNiA4LjAyMTY1VjVIMTRWOC4xMzcyM0MxMS45MDIgOC41NDU5MSAxMC4xMTk3IDkuODM3NTMgOS4wNTU1MiAxMS42MDk2TDYuNSAxMC4xMzQyTDUuNSAxMS44NjYyTDguMjYzMjIgMTMuNDYxNkM4LjA5MTYyIDE0LjA4ODEgOCAxNC43NDc2IDggMTUuNDI4NkM4IDE3LjQ0MzcgOC4yNDI1NyAxOS40MDIxIDguNzAwMSAyMS4yNzYzTDUuNzQxMTUgMjIuMDY5MUw2LjI1ODc5IDI0LjAwMUw5LjI1MzgxIDIzLjE5ODVDMTAuMTIyNyAyNS44MDc0IDExLjQxNzMgMjguMjIxOCAxMy4wNTUgMzAuMzU5M0wxMC4yOTI5IDMzLjEyMTRMMTEuNzA3MiAzNC41MzU2TDE0LjM0MDMgMzEuOTAyNUMxNS44OTAxIDMzLjYxNjYgMTcuNjc4MyAzNS4xMTEgMTkuNjUyNSAzNi4zMzM3TDE4LjEzMzkgMzguOTYzOUwxOS44NjYgMzkuOTYzOUwyMS4zOTQ0IDM3LjMxNjZDMjQuMDIzOSAzOC42NjIgMjYuOTI3OSAzOS41NDc2IDMwIDM5Ljg2NzFWNDNIMzJWMzkuOTkzNUMzMi4xOSAzOS45OTc4IDMyLjM4MDQgNDAgMzIuNTcxNCA0MEMzNC44Njg3IDQwIDM2LjkyMjUgMzguOTU3MiAzOC4yODUxIDM3LjMxOTFMNDAuOTY0MSAzOC44NjU4TDQxLjk2NDEgMzcuMTMzOEwzOS4zNDY1IDM1LjYyMjVDMzkuNzY2MyAzNC42OTE3IDQwIDMzLjY1ODkgNDAgMzIuNTcxNEM0MCAyOS44Mzk4IDM4LjUyNTYgMjcuNDUyNSAzNi4zMjkyIDI2LjE2MkwzNy44NjYxIDIzLjVMMzYuMTM0IDIyLjVMMzQuNDY3MiAyNS4zODdDMzMuODYyIDI1LjIyNzcgMzMuMjI2NiAyNS4xNDI5IDMyLjU3MTQgMjUuMTQyOUMzMC4yNDkxIDI1LjE0MjkgMjguMTE3MSAyNC4zMjc5IDI2LjQ0NTggMjIuOTY4NUwyOC43MDcxIDIwLjcwNzJMMjcuMjkyOCAxOS4yOTNMMjUuMDMxNiAyMS41NTQyQzIzLjY3MjEgMTkuODgyOSAyMi44NTcxIDE3Ljc1MDkgMjIuODU3MSAxNS40Mjg2QzIyLjg1NzEgMTQuMjUwOCAyMi41ODMgMTMuMTM3IDIyLjA5NTEgMTIuMTQ3NUwyNC41MzU0IDkuNzA3MThMMjMuMTIxMiA4LjI5Mjk3TDIwLjk1MjUgMTAuNDYxNlpNMTUgMTVDMTQuNDQ3NyAxNSAxNCAxNS40NDc3IDE0IDE2QzE0IDE2LjU1MjMgMTQuNDQ3NyAxNyAxNSAxN0MxNS41NTIzIDE3IDE2IDE2LjU1MjMgMTYgMTZDMTYgMTUuNDQ3NyAxNS41NTIzIDE1IDE1IDE1Wk0xMiAxNkMxMiAxNC4zNDMxIDEzLjM0MzEgMTMgMTUgMTNDMTYuNjU2OSAxMyAxOCAxNC4zNDMxIDE4IDE2QzE4IDE3LjY1NjkgMTYuNjU2OSAxOSAxNSAxOUMxMy4zNDMxIDE5IDEyIDE3LjY1NjkgMTIgMTZaTTI0IDI5QzIzLjQ0NzcgMjkgMjMgMjkuNDQ3NyAyMyAzMEMyMyAzMC41NTIzIDIzLjQ0NzcgMzEgMjQgMzFDMjQuNTUyMyAzMSAyNSAzMC41NTIzIDI1IDMwQzI1IDI5LjQ0NzcgMjQuNTUyMyAyOSAyNCAyOVpNMjEgMzBDMjEgMjguMzQzMSAyMi4zNDMxIDI3IDI0IDI3QzI1LjY1NjkgMjcgMjcgMjguMzQzMSAyNyAzMEMyNyAzMS42NTY5IDI1LjY1NjkgMzMgMjQgMzNDMjIuMzQzMSAzMyAyMSAzMS42NTY5IDIxIDMwWk0xNyAyNkMxOC4xMDQ2IDI2IDE5IDI1LjEwNDYgMTkgMjRDMTkgMjIuODk1NCAxOC4xMDQ2IDIyIDE3IDIyQzE1Ljg5NTQgMjIgMTUgMjIuODk1NCAxNSAyNEMxNSAyNS4xMDQ2IDE1Ljg5NTQgMjYgMTcgMjZaTTM0IDMyQzM0IDMzLjEwNDYgMzMuMTA0NiAzNCAzMiAzNEMzMC44OTU0IDM0IDMwIDMzLjEwNDYgMzAgMzJDMzAgMzAuODk1NCAzMC44OTU0IDMwIDMyIDMwQzMzLjEwNDYgMzAgMzQgMzAuODk1NCAzNCAzMloiLz48L3N2Zz4=","nerve":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiIGZpbGw9IiMxMjNhNWUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjUuNDM3NiA4LjEyMzI0QzI1LjY2NDQgOC42MjY4IDI1LjQ0MDEgOS4yMTg4OSAyNC45MzY1IDkuNDQ1NzFDMjMuMjAwOCAxMC4yMjc1IDIxLjk5NDMgMTEuOTY4NiAyMS45ODc1IDEzLjk5MDJMMjEuOTg3NSAxNC4wMDczTDIxLjk4NzUgMTQuMDI0NUMyMS45OTY3IDE2Ljc3ODEgMjQuMjMxNyAxOS4wMDc0IDI2Ljk4NzQgMTkuMDA3NEMyOS41NjY1IDE5LjAwNzQgMzEuNjkwNiAxNy4wNTM5IDMxLjk1ODggMTQuNTQ2NUMzMi4wMTc1IDEzLjk5NzMgMzIuNTEwMyAxMy41OTk4IDMzLjA1OTUgMTMuNjU4NUMzMy42MDg2IDEzLjcxNzMgMzQuMDA2MiAxNC4yMTAxIDMzLjk0NzQgMTQuNzU5MkMzMy43ODkyIDE2LjIzODYgMzMuMTcwNSAxNy41ODAxIDMyLjIzNzQgMTguNjM3NUMzMy43Mzg2IDE4Ljk3NDkgMzUuMDU3NSAxOS43OTQ2IDM2LjAyMTUgMjAuOTIzNEMzNi4zODAxIDIxLjM0MzQgMzYuMzMwNCAyMS45NzQ2IDM1LjkxMDQgMjIuMzMzM0MzNS40OTA0IDIyLjY5MTkgMzQuODU5MiAyMi42NDIyIDM0LjUwMDYgMjIuMjIyMkMzMy41ODIgMjEuMTQ2NSAzMi4yMTkxIDIwLjQ2NzIgMzAuNjk2NCAyMC40NjcyQzI3LjkzNSAyMC40NjcyIDI1LjY5NjQgMjIuNzA1NyAyNS42OTY0IDI1LjQ2NzJDMjUuNjk2NCAyNi41MDE0IDI2LjAwOTQgMjcuNDU5NyAyNi41NDU3IDI4LjI1NkwyNi41NTI3IDI4LjI2NTFDMjYuNjE4MyAyOC4zNTEgMjYuNjY3OSAyOC40NDQyIDI2LjcwMTkgMjguNTQxQzI2LjcyNzEgMjguNjEwOSAyNi43NDQxIDI4LjY4MjYgMjYuNzUzMSAyOC43NTQ5QzI3LjA4NTcgMjguNzk3MyAyNy40MDQ1IDI4Ljk1NzcgMjcuNjQxMyAyOS4yMzExQzI3Ljg2OTQgMjkuNDk0NiAyOC4wNzU4IDI5Ljc2NDIgMjguMjYzIDMwLjAzNzdDMjguNjI1NiAzMC41NjcyIDI4LjU3ODUgMzEuMjU2MSAyOC4xOTE4IDMxLjcyOUMyOC43ODk2IDMxLjcxNjMgMjkuMzUyOSAzMi4wODcyIDI5LjU1NzMgMzIuNjgzQzI5Ljc2NzYgMzMuMjk2IDI5LjkyODUgMzMuODk1MiAzMC4wNjc1IDM0LjQzODdDMzAuMjA0NCAzNC45NzM5IDMwLjAxNTYgMzUuNTE1OSAyOS42MjU0IDM1Ljg1NTJDMzAuMDk3OCAzNS45MjI1IDMwLjUyNDcgMzYuMjI3NyAzMC43MjYgMzYuNjk4NkMzMC45MTE0IDM3LjEzMjMgMzEuMDg3NyAzNy4zNDI3IDMxLjI1MTggMzcuNDU4NkMzMS41MTU1IDM3LjY0NDggMzEuNjk2IDM3LjkwNSAzMS43ODUxIDM4LjE5MTFDMzIuMDA4NCAzNy44OTY5IDMyLjM0NjEgMzcuNjkwMSAzMi43NDE4IDM3LjY0MjZDMzIuOTU1NyAzNy42MTY5IDMzLjE5NDUgMzcuNTc2NiAzMy40NjEgMzcuNTE4NkMzMy44NjY5IDM3LjQzMDIgMzQuMjY5OSAzNy41MjYgMzQuNTgzMSAzNy43NUMzNC42ODg3IDM3LjU5ODggMzQuODM3MyAzNy40NzUxIDM1LjAyMDMgMzcuMzk5NEMzNS4xMTIgMzcuMzYxNCAzNS4yMDMzIDM3LjMyMzMgMzUuMjk0MiAzNy4yODUzQzM1LjgxMTIgMzcuMDMxIDM2LjE4OTkgMzYuNjEwNyAzNi4zNjY5IDM2LjA3NTZDMzYuNTY2IDM1LjQ3NDIgMzYuNTQ4NiAzNC42MDQ3IDM1Ljk3NDggMzMuNDkxOUMzNS43MjE3IDMzLjAwMSAzNS45MTQ0IDMyLjM5NzkgMzYuNDA1MyAzMi4xNDQ4QzM2Ljg5NjEgMzEuODkxNyAzNy40OTkzIDMyLjA4NDQgMzcuNzUyNCAzMi41NzUzQzM4LjE1OTcgMzMuMzY1MyAzOC4zOTMyIDM0LjE0MDYgMzguNDYxMyAzNC44NzY5QzM5LjA3MDUgMzQuMTUzMSAzOS43MTM3IDMzLjE3NDcgNDAuMjM5NCAzMS44ODQ5QzQwLjQ0NzggMzEuMzczNCA0MS4wMzE0IDMxLjEyNzggNDEuNTQyOSAzMS4zMzYyQzQyLjA1NDMgMzEuNTQ0NyA0Mi4yOTk5IDMyLjEyODMgNDIuMDkxNSAzMi42Mzk3QzQxLjQ2NTcgMzQuMTc1MyA0MC42ODg0IDM1LjM0OTIgMzkuOTM5MiAzNi4yMjY1QzQwLjQyNjQgMzYuMjg0MyA0MC45Mzg2IDM2LjQwNDQgNDEuNDkzMyAzNi41OTY4QzQyLjAxNSAzNi43Nzc5IDQyLjI5MTIgMzcuMzQ3NiA0Mi4xMTAyIDM3Ljg2OTRDNDEuOTI5MSAzOC4zOTEyIDQxLjM1OTQgMzguNjY3NCA0MC44Mzc2IDM4LjQ4NjNDMzkuODQzMyAzOC4xNDEzIDM5LjEzNTcgMzguMTI3OSAzOC40NDY4IDM4LjI3MDZDMzcuODA1IDM4LjQwMzYgMzcuMTczNyAzOC42Njc1IDM2LjI5MjcgMzkuMDM1OUwzNi4xMDU4IDM5LjExNEMzNi4wMTAxIDM5LjE1OTEgMzUuOTEyNiAzOS4yMDA3IDM1LjgxMzQgMzkuMjM4OUMzNS43OTM0IDM5LjI0NjYgMzUuNzczMyAzOS4yNTM2IDM1Ljc1MzEgMzkuMjZDMzUuNTQyOSAzOS4zMzg4IDM1LjMyMTggMzkuMzQyMiAzNS4xMjA0IDM5LjI4MjlDMzQuOTgyNyAzOS43NjggMzQuNTg4OSA0MC4xNjM0IDM0LjA2MTcgNDAuMjc4MkMzMy43MTk2IDQwLjM1MjcgMzMuMzkyMSA0MC40MDkxIDMzLjA3ODQgNDAuNDQ2OEMzMi4zOTEzIDQwLjUyOTIgMzEuNzYwNCA0MC4xMDM3IDMxLjU2MTkgMzkuNDY1OEMzMS4xMDQgNDAuMDY5OCAzMC4yNDYyIDQwLjIwNjEgMjkuNjIyNCAzOS43NjU1QzI4Ljg3NTIgMzkuMjM3NyAyOC40MjkgMzguNTEwNiAyOC4xMjkgMzcuODA4N0MyNy44ODE4IDM3LjIzMDIgMjguMDUwNSAzNi41Nzg1IDI4LjUwMTMgMzYuMTg3MkMyNy45NTIgMzYuMTA5MSAyNy40NzczIDM1LjcwOTQgMjcuMzMxMyAzNS4xMzg1QzI3LjE5NyAzNC42MTM2IDI3LjA1ODUgMzQuMTAyNiAyNi44ODU5IDMzLjU5OTVDMjYuNzIxNSAzMy4xMjAyIDI2LjgyOTcgMzIuNjEzMiAyNy4xMjgxIDMyLjI0NzVDMjYuNjY3OSAzMi4yNTY5IDI2LjIxMjEgMzIuMDQxNCAyNS45MzI3IDMxLjYzMzNDMjUuODAzMSAzMS40NDQxIDI1LjY2MTcgMzEuMjU5NCAyNS41MDYzIDMxLjA4QzI1LjE3MjMgMzAuNjk0NCAyNS4wODQyIDMwLjE3OTQgMjUuMjI4MiAyOS43MjY0QzI1LjExNzIgMjkuNjU2NyAyNS4wMTgxIDI5LjU2MzggMjQuOTM4NyAyOS40NDkyTDI0LjkyNzEgMjkuNDMyNEMyNC4wMTAzIDI4LjI2MTMgMjIuNTg2NiAyNy41MTE2IDIwLjk4NzQgMjcuNTExNkMxOS4zODc5IDI3LjUxMTYgMTcuOTYzOCAyOC4yNjI3IDE3LjA0ODUgMjkuNDMxNUMxNi45ODA1IDI5LjUzMDMgMTYuOTA5OSAyOS42Mjc0IDE2LjgzNyAyOS43MjI1QzE2LjMwMDUgMzAuNTE5MyAxNS45ODc0IDMxLjQ3ODkgMTUuOTg3NCAzMi41MTE2QzE1Ljk4NzQgMzMuNDY0NyAxNi4yNTMxIDM0LjM1MjcgMTYuNzE0IDM1LjEwOUMxNy4wMDE0IDM1LjU4MDYgMTYuODUyIDM2LjE5NTkgMTYuMzgwNCAzNi40ODMzQzE1LjkwODggMzYuNzcwNyAxNS4yOTM1IDM2LjYyMTMgMTUuMDA2MSAzNi4xNDk3QzE0LjM1OTYgMzUuMDg4OCAxMy45ODc0IDMzLjg0MjEgMTMuOTg3NCAzMi41MTE2QzEzLjk4NzQgMzIuMzEgMTMuOTk2IDMyLjExMDQgMTQuMDEyNyAzMS45MTMxQzEzLjE3MjcgMzIuMjY5OCAxMi4yNDg2IDMyLjQ2NzIgMTEuMjc4NSAzMi40NjcyQzEwLjc5MyAzMi40NjcyIDEwLjMxOCAzMi40MTc2IDkuODU4NjMgMzIuMzIyOUM5LjMxNzcyIDMyLjIxMTQgOC45Njk2NCAzMS42ODI0IDkuMDgxMTYgMzEuMTQxNUM5LjE5MjY5IDMwLjYwMDYgOS43MjE1OSAzMC4yNTI2IDEwLjI2MjUgMzAuMzY0MUMxMC41ODk3IDMwLjQzMTUgMTAuOTI5NCAzMC40NjcyIDExLjI3ODUgMzAuNDY3MkMxMi44NzggMzAuNDY3MiAxNC4zMDIxIDI5LjcxNjEgMTUuMjE3NCAyOC41NDczQzE1LjI4NTUgMjguNDQ4NCAxNS4zNTYgMjguMzUxMyAxNS40MjkgMjguMjU2MUMxNS45NjU0IDI3LjQ1OTQgMTYuMjc4NSAyNi40OTk5IDE2LjI3ODUgMjUuNDY3MkMxNi4yNzg1IDIyLjcwNTcgMTQuMDM5OSAyMC40NjcyIDExLjI3ODUgMjAuNDY3MkM5LjgxMDMyIDIwLjQ2NzIgOC40OTEwNiAyMS4wOTg3IDcuNTc0OTQgMjIuMTA4QzcuMjAzNzUgMjIuNTE2OSA2LjU3MTMzIDIyLjU0NzUgNi4xNjIzOCAyMi4xNzYzQzUuNzUzNDQgMjEuODA1MSA1LjcyMjgzIDIxLjE3MjcgNi4wOTQwMiAyMC43NjM4QzcuMDQzOCAxOS43MTc0IDguMzA4MDUgMTguOTU4OCA5LjczNzU0IDE4LjYzNzVDOC44MzI4NyAxNy42MTIzIDguMjIzNzEgMTYuMzIgOC4wNDMyIDE0Ljg5MzlDNy45NzM4NSAxNC4zNDYgOC4zNjE4IDEzLjg0NTYgOC45MDk3MiAxMy43NzYyQzkuNDU3NjMgMTMuNzA2OSA5Ljk1ODAyIDE0LjA5NDggMTAuMDI3NCAxNC42NDI4QzEwLjMzODkgMTcuMTAzNyAxMi40NDE2IDE5LjAwNzMgMTQuOTg3NSAxOS4wMDczQzE3Ljc0MzEgMTkuMDA3MyAxOS45NzgxIDE2Ljc3ODEgMTkuOTg3NSAxNC4wMjQ3TDE5Ljk4NzQgMTQuMDA3NEwxOS45ODc1IDEzLjk5QzE5Ljk4MDcgMTIuMDAxNyAxOC44MTM0IDEwLjI4NDcgMTcuMTIzMiA5LjQ4NDgzQzE2LjYyMzkgOS4yNDg1OSAxNi40MTA4IDguNjUyMzkgMTYuNjQ3IDguMTUzMThDMTYuODgzMiA3LjY1Mzk4IDE3LjQ3OTQgNy40NDA4IDE3Ljk3ODcgNy42NzcwNEMxOS4yMjkyIDguMjY4ODIgMjAuMjc3IDkuMjIwOTcgMjAuOTg3NSAxMC4zOTk5QzIxLjcyMDMgOS4xODM4NyAyMi44MTIxIDguMjA5MTEgMjQuMTE1MiA3LjYyMjE2QzI0LjYxODcgNy4zOTUzNCAyNS4yMTA4IDcuNjE5NjkgMjUuNDM3NiA4LjEyMzI0Wk0yMC45ODc1IDI0LjAxMDJDMjEuODE1NSAyNC4wMTAyIDIyLjQ4NjggMjMuMzM4OSAyMi40ODY4IDIyLjUxMDlDMjIuNDg2OCAyMS42ODI4IDIxLjgxNTUgMjEuMDExNiAyMC45ODc1IDIxLjAxMTZDMjAuMTU5NSAyMS4wMTE2IDE5LjQ4ODIgMjEuNjgyOCAxOS40ODgyIDIyLjUxMDlDMTkuNDg4MiAyMy4zMzg5IDIwLjE1OTUgMjQuMDEwMiAyMC45ODc1IDI0LjAxMDJaIi8+PC9zdmc+"};
  // groepen in volgorde van voorrang; eerste match wint (zelfde logica als Bricks)
  var MED_GROEPEN = [{"id":"oog","icoon":"eye","woorden":["oogdr","oog dr","oogzalf","ooggel","oogemul","oogspoel","oogsusp"],"woordenNiet":[]},{"id":"oor","icoon":"ear","woorden":["oordr","oor dr","oorzalf","oorspray","oorspoel","otosporin","otocomb","ciprodex","cerumenex"],"woordenNiet":[]},{"id":"bloedverdunner","icoon":"blood-drop","woorden":["carbasalaatcalcium","ascal","acetylsalicylzuur","clopidogrel","prasugrel","ticagrelor","dipyridamol","apixaban","rivaroxaban","edoxaban","dabigatran","eliquis","xarelto","lixiana","pradaxa","acenocoumarol","fenprocoumon","warfarine","sintrom","marcoumar","nadroparine","dalteparine","enoxaparine","tinzaparine","fraxiparine","fragmin"],"woordenNiet":[]},{"id":"nsaid","icoon":"joints","woorden":["ibuprofen","naproxen","diclofenac","aceclofenac","celecoxib","etoricoxib","meloxicam","piroxicam","indometacine","ketoprofen","dexketoprofen","nabumeton","ketorolac","arthrotec"],"woordenNiet":[]},{"id":"jicht","icoon":"joints","woorden":["allopurinol","febuxostat","colchicine","benzbromaron","probenecid","zyloric","adenuric"],"woordenNiet":[]},{"id":"antidiabetica","icoon":"diabetes","woorden":["metformine","gliclazide","glimepiride","glibenclamide","tolbutamide","sitagliptine","vildagliptine","linagliptine","saxagliptine","alogliptine","empagliflozine","dapagliflozine","canagliflozine","ertugliflozine","pioglitazon","acarbose","repaglinide","liraglutide","semaglutide","dulaglutide","exenatide","tirzepatide","mounjaro","ozempic","wegovy","rybelsus","victoza","saxenda","trulicity","byetta","bydureon","insuline","lantus","levemir","tresiba","toujeo","abasaglar","novorapid","humalog","apidra","fiasp","humuline","insulatard","novomix"],"woordenNiet":[]},{"id":"bloeddruk","icoon":"blood-pressure","woorden":["enalapril","lisinopril","perindopril","ramipril","captopril","fosinopril","quinapril","trandolapril","losartan","valsartan","irbesartan","candesartan","telmisartan","olmesartan","eprosartan","sacubitril","metoprolol","bisoprolol","atenolol","nebivolol","propranolol","carvedilol","labetalol","celiprolol","amlodipine","nifedipine","lercanidipine","barnidipine","felodipine","nitrendipine","diltiazem","verapamil","hydrochloorthiazide","chloortalidon","indapamide","furosemide","bumetanide","spironolacton","eplerenon","triamtereen","amiloride","doxazosine","moxonidine","methyldopa"],"woordenNiet":[]},{"id":"hart","icoon":"heart-organ","woorden":["nitroglyc","glyceryltrinitr","isosorbide","cedocard","nitrolingual","nitrostat","nitroderm","nitro-dur","minitran","deponit","transiderm-nitro","isordil","promocard","mononitraat","dinitraat","nicorandil","ivabradine","procoralan","ranolazine","ranexa","molsidomine","digoxine","lanoxin","flecainide","tambocor","propafenon","rytmonorm","sotalol","dronedaron","multaq"],"woordenNiet":[]},{"id":"cholesterol","icoon":"blood-vessel","woorden":["simvastatine","atorvastatine","rosuvastatine","pravastatine","fluvastatine","pitavastatine","ezetimib","evolocumab","alirocumab","inclisiran","bempedoinezuur","fenofibraat","gemfibrozil"],"woordenNiet":[]},{"id":"schildklier","icoon":"thyroid","woorden":["levothyroxine","liothyronine","thyrax","euthyrox","thiamazol","propylthiouracil"],"woordenNiet":[]},{"id":"psychofarmaca","icoon":"mental-health","woorden":["sertraline","citalopram","escitalopram","paroxetine","fluoxetine","fluvoxamine","venlafaxine","duloxetine","mirtazapine","amitriptyline","nortriptyline","clomipramine","imipramine","trazodon","bupropion","vortioxetine","agomelatine","quetiapine","olanzapine","risperidon","aripiprazol","haloperidol","clozapine","pipamperon","paliperidon","lurasidon","cariprazine","lithium"],"woordenNiet":[]},{"id":"neus","icoon":"nose","woorden":["avamys","flixonase","nasonex","rhinocort","nasacort","beconase","dymista","otrivin","nasivin","xylometazoline","oxymetazoline","neusspray","neusdruppel","neuszalf","neusgel","flutic+neus","flutic+nasaal","mometas+neus","mometas+nasaal","budeson+neus","budeson+nasaal","beclomet+neus","beclomet+nasaal","triamcin+neus","triamcin+nasaal","azelast+neus","azelast+nasaal","ipratrop+neus","ipratrop+nasaal","cromogli+neus","cromogli+nasaal"],"woordenNiet":["mupiroc","bactroban"]},{"id":"hooikoorts","icoon":"allergies","woorden":["cetirizine","levocetirizine","loratadine","desloratadine","fexofenadine","ebastine","bilastine","rupatadine","mizolastine","clemastine","azelastine","levocabastine","cromoglicinezuur","ketotifen","olopatadine","zyrtec","xyzal","aerius","telfast","allergodil","livocab","opticrom","dymista","hydrocort+creme","hydrocort+zalf","hydrocort+lotion","hydrocort+emuls","triamcin+creme","triamcin+zalf","triamcin+lotion","triamcin+emuls","clobetas+creme","clobetas+zalf","clobetas+lotion","clobetas+emuls","betameth+creme","betameth+zalf","betameth+lotion","betameth+emuls","desoxim+creme","desoxim+zalf","desoxim+lotion","desoxim+emuls","flutic+creme","flutic+zalf","flutic+lotion","flutic+emuls","mometas+creme","mometas+zalf","mometas+lotion","mometas+emuls","diflucort+creme","diflucort+zalf","diflucort+lotion","diflucort+emuls","methylpred+creme","methylpred+zalf","methylpred+lotion","methylpred+emuls","fluocin+creme","fluocin+zalf","fluocin+lotion","fluocin+emuls","prednicarb+creme","prednicarb+zalf","prednicarb+lotion","prednicarb+emuls","alclomet+creme","alclomet+zalf","alclomet+lotion","alclomet+emuls","locoid","dermovate","emovate","elocon","diprosone","betnovate","cutivate","advantan","nerisona","topicorte","synalar","fucicort","daktacort"],"woordenNiet":[]},{"id":"long","icoon":"lungs","woorden":["salbutamol","terbutaline","ipratropium","tiotropium","glycopyrronium","umeclidinium","aclidinium","formoterol","salmeterol","indacaterol","olodaterol","vilanterol","beclometason","budesonide","fluticason","ciclesonide","montelukast","roflumilast","theofylline","ventolin","airomir","atrovent","spiriva","symbicort","seretide","foster","flutiform","relvar","trelegy","trimbow","anoro","ultibro","spiolto","duaklir","serevent","oxis","pulmicort","qvar","alvesco","flixotide","bufomix","inhalat","trimbo","beclomet","formot","glycopyr","salbut","salmet","tiotrop","ipratrop","umeclid","vilant","indacat","flutic","budeson"],"woordenNiet":["neus","nasaal","msr","mga","rectaal","klysma","schuim","zalf","creme","oordruppel","oogdruppel"]},{"id":"maag","icoon":"stomach","woorden":["omeprazol","esomeprazol","pantoprazol","lansoprazol","rabeprazol","losec","nexium","pantozol","famotidine","ranitidine","cimetidine","nizatidine","sucralfaat","misoprostol","gaviscon","algeldraat","domperidon","metoclopramide"],"woordenNiet":[]},{"id":"ontlasting","icoon":"colon","woorden":["macrogol","movicolon","forlax","lactulose","lactitol","magnesiumoxide","magnesiumhydroxide","bisacodyl","dulcolax","sennosiden","senna","natriumpicosulfaat","docusaat","prucalopride","resolor","naloxegol","methylnaltrexon","linaclotide","psyllium","ispaghula","metamucil","volcolon","microlax","loperamide"],"woordenNiet":[]},{"id":"prostaat","icoon":"male","woorden":["tamsulosine","alfuzosine","silodosine","terazosine","finasteride","dutasteride","omnic","combodart","avodart"],"woordenNiet":[]},{"id":"vrouwhormoon","icoon":"female","woorden":["estradiol","oestradiol","estriol","levonorgestrel","desogestrel","etonogestrel","drospirenon","norethisteron","dydrogesteron","progesteron","medroxyprogesteron","tibolon","cyproteron","chloormadinon","nomegestrol","dienogest","gestodeen","lynestrenol","ulipristal","microgynon","yasmin","cerazette","mirena","kyleena","jaydess","implanon","nuvaring","livial","femoston","activelle","vagifem","ovestin","zoely","qlaira","depo-provera"],"woordenNiet":[]},{"id":"bot","icoon":"bone","woorden":["alendron","risedron","ibandron","zoledron","fosamax","actonel","denosumab","prolia","teriparatide","forsteo","romosozumab","evenity","raloxifeen","calcium","calci-chew","calcichew","cacit"],"woordenNiet":[]},{"id":"ijzer","icoon":"blood-cells","woorden":["ferrofumaraat","ferrogluconaat","ferrosulfaat","ferro-gradumet","ferrogradumet","ferrumfumaraat","ijzer","ferinject","venofer","monofer","carboxymaltose"],"woordenNiet":[]},{"id":"vitamine","icoon":"fruits","woorden":["vitamine","vit b","vit c","vit d","vit k","colecalc","calcifediol","alfacalcidol","thiamine","hydroxocobalamine","cyanocobalamine","cobalamine","foliumzuur","pyridoxine","riboflavine","ascorbinezuur","fytomenadion","multivit","davitamon","d-cura","divisun"],"woordenNiet":[]},{"id":"vaccin","icoon":"vaccine","woorden":["vaccin","hepatitis","influenza","griep","havrix","vaqta","engerix","hbvaxpro","twinrix","influvac","vaxigrip","fluarix","efluelda","pneumovax","prevenar","vaxneuvance","boostrix","revaxis","typhim","vivotif","ixiaro","shingrix","comirnaty","spikevax","stamaril","rabipur","verorab","gardasil","arexvy","abrysvo","menveo","nimenrix","dukoral","encepur","ticovac","qdenga"],"woordenNiet":[]},{"id":"migraine","icoon":"headache","woorden":["triptan","imigran","maxalt","zomig","relpax","naramig","almogran","frovatriptan","rimegepant","vydura","erenumab","aimovig","fremanezumab","ajovy","galcanezumab","emgality"],"woordenNiet":[]},{"id":"epilepsie","icoon":"neurology","woorden":["valpro","depakine","levetiracetam","keppra","lamotrigine","lamictal","carbamazepine","tegretol","oxcarbazepine","trileptal","fenytoine","epanutin","topiramaat","lacosamide","brivaracetam","ethosuximide","fenobarbital","perampanel","zonisamide","cenobamaat","clobazam"],"woordenNiet":[]},{"id":"blaas","icoon":"bladder","woorden":["solifenacine","vesicare","tolterodine","oxybutynine","darifenacine","fesoterodine","trospium","mirabegron","betmiga"],"woordenNiet":[]},{"id":"antibiotica","icoon":"bacteria","woorden":["penicil","amoxicil","clavulaan","feneticil","flucloxacil","benzylpenicil","fenoxymethylpenicil","azitromycine","claritromycine","erytromycine","doxycycline","minocycline","tetracycline","nitrofurantoine","fosfomycine","trimethoprim","cotrimoxazol","sulfamethoxazol","ciprofloxacine","levofloxacine","moxifloxacine","ofloxacine","clindamycine","cefalexine","cefuroxim","ceftriaxon","metronidazol","vancomycine","rifampicine","fusidinezuur","mupirocine","augmentin","furadantine","monuril"],"woordenNiet":[]},{"id":"zenuwpijn","icoon":"nerve","woorden":["pregabaline","gabapentine","lyrica","neurontin","capsaicine","qutenza","versatis"],"woordenNiet":[]}];
  function med_normalize(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  var MED_GROEPEN_NORM = MED_GROEPEN.map(function(g){return {icoon:g.icoon, woordenNorm:g.woorden.map(med_normalize), nietNorm:(g.woordenNiet||[]).map(med_normalize)};});
  function medGroepVoorNaam(naam){
    var n=med_normalize(naam);
    for(var i=0;i<MED_GROEPEN_NORM.length;i++){var g=MED_GROEPEN_NORM[i];
      var hit=g.woordenNorm.some(function(w){return w.split('+').every(function(d){return n.indexOf(d)>=0;});});
      if(hit && !g.nietNorm.some(function(w){return n.indexOf(w)>=0;})) return g;
    }
    return null;
  }
  function medIconFor(naam){var g=medGroepVoorNaam(naam);return g?MED_ICONS[g.icoon]:null;}
  function sectionNameFor(el){var grp=el.closest&&el.closest('cgm-nl-navbargroup');if(!grp)return '';var head=grp.querySelector('.submenu');return head?head.textContent.toLowerCase():'';}
  function inAllergieSection(el){var s=sectionNameFor(el);return s.indexOf('allerg')>=0||s.indexOf('intolerant')>=0;}
  function iconFor(text){
    var t=(text||'').toLowerCase();
    for(var i=0;i<RULES.length;i++){ if(t.indexOf(RULES[i][0])>=0) return ICONS[RULES[i][1]]; }
    return null;
  }
  // sectie-standaarden: leaf-items zonder eigen match krijgen het icoon van hun sectiekop
  var SECTION_DEFAULTS = [["allergie","allergie"], ["intolerantie","allergie"]];
  function sectionIconFor(el){
    var grp = el.closest && el.closest('cgm-nl-navbargroup');
    if(!grp) return null;
    var head = grp.querySelector('.submenu');
    if(!head) return null;
    var ht = head.textContent.toLowerCase();
    for(var i=0;i<SECTION_DEFAULTS.length;i++){ if(ht.indexOf(SECTION_DEFAULTS[i][0])>=0) return ICONS[SECTION_DEFAULTS[i][1]]; }
    return null;
  }
  function placeIcon(el, uri){
    var img=document.createElement('img');
    img.src=uri; img.className='mira-ico'; img.setAttribute('aria-hidden','true');
    // kop met bestaand material-icons slot → icoon in dat slot zetten (origineel bewaren);
    // anders vooraan invoegen
    var slot=el.querySelector(':scope > i.material-icons');
    if(slot){
      if(slot.getAttribute('data-mira-orig')===null) slot.setAttribute('data-mira-orig', slot.textContent);
      slot.textContent=''; slot.appendChild(img); slot.classList.add('mira-ico-slot');
    } else { el.insertBefore(img, el.firstChild); }
    el.setAttribute('data-mira-icon','1');
  }
  function removeIcon(el){
    var slot=el.querySelector(':scope > i.material-icons.mira-ico-slot');
    if(slot){
      var inner=slot.querySelector('img.mira-ico'); if(inner) inner.remove();
      slot.classList.remove('mira-ico-slot');
      var orig=slot.getAttribute('data-mira-orig'); if(orig!==null) slot.textContent=orig;   // CGM-glyph terug
    } else {
      var img=el.querySelector(':scope > img.mira-ico'); if(img) img.remove();
    }
    el.removeAttribute('data-mira-icon');
  }
  // ---------- instellingen (localStorage 'miraSettings') ----------
  // { iconMode:'none'|'headers'|'all', favAlways:bool }. Standaard = alleen favorieten.
  function readSettings(){
    var s={iconMode:'none', favAlways:true};
    try{ var raw=localStorage.getItem('miraSettings'); if(raw){ var o=JSON.parse(raw);
      if(o && typeof o==='object'){
        if(o.iconMode==='none'||o.iconMode==='headers'||o.iconMode==='all') s.iconMode=o.iconMode;
        if(typeof o.favAlways==='boolean') s.favAlways=o.favAlways;
      } } }catch(e){}
    return s;
  }
  function isHeaderEl(el){ return !!(el.matches && el.matches('.submenu')); }
  function isLeafEl(el){ return !!(el.matches && el.matches('.submenu-list li')); }
  function sectionName(el){
    var grp=el.closest && el.closest('cgm-nl-navbargroup'); if(!grp) return '';
    var head=grp.querySelector('.submenu'); return head?normLabel(head.textContent):'';
  }
  // Favoriet = in de native "Favorieten"-sectie (kop of item eronder).
  function isFavorite(el){
    if(isHeaderEl(el)) return /favoriet/.test(normLabel(el.textContent));
    if(isLeafEl(el)) return /favoriet/.test(sectionName(el));
    return false;
  }
  function wantIcon(el, st){
    var fav=isFavorite(el);
    if(isHeaderEl(el)){ if(st.iconMode==='all'||st.iconMode==='headers') return true; return st.favAlways && fav; }
    if(isLeafEl(el)){ if(st.iconMode==='all') return true; return st.favAlways && fav; }
    return false;
  }
  // hernoemingen van linkermenu-items (zelfherstellend tegen Angular-herrenders)
  function normLabel(s){return (s||'').replace(/\s+/g,' ').trim().toLowerCase();}
  var RELABELS = [
    {from:'bekijken uitslagen', to:'Lab + meetwaarden', icon:'lab'},
    {from:'berichten', to:'Brieven + uitslagen', icon:'correspondentie'},
    {from:'naw etiket eenvoudig', to:'Adresetiket', tip:'Alleen naam en adres'},
    {from:'naw etiket uitgebreid', to:'Patiëntetiket', icon:'label', tip:'Naam, adres, BSN, geboortedatum, verzekering'}
  ];
  function relabelSpecFor(text){ var t=normLabel(text); for(var i=0;i<RELABELS.length;i++){ var r=RELABELS[i]; if(t===r.from||t===normLabel(r.to)) return r; } return null; }
  function decorate(root){
    var n=0, r=root||document, st=readSettings();
    SELECTORS.forEach(function(sel){
      r.querySelectorAll(sel).forEach(function(el){
        var rel = relabelSpecFor(el.textContent);
        var want = wantIcon(el, st);
        var has = el.getAttribute('data-mira-icon');
        if(want && !has){
          var leaf = isLeafEl(el);
          var uri=null;
          if(rel && rel.icon) uri=ICONS[rel.icon];
          else {
            // geneesmiddel-allergie/intolerantie: toon het icoon van het geneesmiddel (zoals Bricks)
            if(leaf && inAllergieSection(el)) uri=medIconFor(el.textContent);
            if(!uri) uri=iconFor(el.textContent);
            if(!uri && leaf) uri=sectionIconFor(el);
          }
          if(uri){ placeIcon(el, uri); n++; }
        } else if(!want && has){
          removeIcon(el);
        }
        // hernoemen (herstelt zichzelf als Angular de tekst terugzet; icoon blijft staan)
        if(rel){
          if(normLabel(el.textContent)===rel.from && rel.from!==normLabel(rel.to)){
            Array.prototype.slice.call(el.childNodes).forEach(function(k){ if(k.nodeType===3) el.removeChild(k); });
            el.appendChild(document.createTextNode(rel.to));
          }
          if(rel.tip) el.setAttribute('title', rel.tip);
        }
      });
    });
    return n;
  }
  function injectCss(){
    if(document.getElementById('mira-ico-css')) return;
    var st=document.createElement('style'); st.id='mira-ico-css';
    st.textContent=
       '.cgm-navbar,.cgm-navbar .submenu,.cgm-navbar .submenu-list li{font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif!important}'
      +'.mira-ico{width:1.08em;height:1.08em;vertical-align:-0.18em;margin-right:.5em;flex:0 0 auto;opacity:.58;filter:grayscale(1);background:transparent!important;border:0!important;box-shadow:none!important}'
      +'.mira-ico-slot{display:inline-flex;align-items:center;justify-content:center}'
      +'.mira-ico-slot .mira-ico{width:1.02em;height:1.02em;margin:0;vertical-align:middle}';
    (document.head||document.documentElement).appendChild(st);
  }
  function run(){ injectCss(); var n=decorate(document); 
    // volg dynamisch bijgeladen menu's
    new MutationObserver(function(){decorate(document);}).observe(document.body,{childList:true,subtree:true});
    return n; }
  if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
  window.MiraInfused={decorate:decorate,iconFor:iconFor,ICONS:ICONS,medIconFor:medIconFor,medGroepVoorNaam:medGroepVoorNaam,MED_GROEPEN:MED_GROEPEN};
})();/* 2b) Brieven + gescand-snelkoppeling */
/* Mira Infused - "Documenten"-snelkoppeling in het dossier-linkermenu.
 * Voegt in de secties Favorieten en Dossier een item toe dat de bestaande
 * knop "Brief aanmaken (F6)" aanklikt (betrouwbaarder dan een synthetisch F6-event).
 * Zelfherstellend: wordt opnieuw toegevoegd als Angular het menu herrendert. */
(function () {
  "use strict";
  function norm(s) { return (s || "").replace(/\s+/g, " ").trim().toLowerCase(); }

  function findF6Button() {
    var cands = [].slice.call(document.querySelectorAll("button, .dropdown-item"))
      .filter(function (b) { return /brief aanmaken|\(f6\)/i.test(b.textContent); });
    var vis = cands.filter(function (b) { return b.offsetParent !== null; });
    return vis[0] || cands[0] || null;
  }

  function makeItem() {
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted";
    ul.setAttribute("data-mira-brieven", "1");
    var li = document.createElement("li");
    var ICONS = (window.MiraInfused && window.MiraInfused.ICONS) || {};
    if (ICONS.documenten) {
      var img = document.createElement("img");
      img.src = ICONS.documenten; img.className = "mira-ico"; img.setAttribute("aria-hidden", "true");
      li.appendChild(img);
      li.setAttribute("data-mira-icon", "1");
    }
    li.appendChild(document.createTextNode("Documenten"));
    li.style.cursor = "pointer";
    li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var b = findF6Button();
      if (b) b.click();
    });
    ul.appendChild(li);
    return ul;
  }

  function addTo(kop) {
    var groups = document.querySelectorAll("cgm-nl-navbargroup");
    for (var i = 0; i < groups.length; i++) {
      var head = groups[i].querySelector(".submenu");
      if (!head || norm(head.textContent) !== kop) continue;
      var list = groups[i].querySelector(".submenu-list");
      if (!list || list.querySelector("[data-mira-brieven]")) continue;
      var item = makeItem();
      // plaats direct vóór "Brieven & uitslagen" (Documenten hoort erboven); anders onderaan
      var ref = null, kids = [].slice.call(list.children).filter(function (c) { return c.tagName === "UL"; });
      for (var k = 0; k < kids.length; k++) {
        if (kids[k].hasAttribute("data-mira-brieven")) continue;
        var li = kids[k].querySelector("li");
        if (li && /brieven|correspond/i.test(li.textContent)) { ref = kids[k]; break; }
      }
      if (ref) ref.parentNode.insertBefore(item, ref); else list.appendChild(item);
    }
  }

  function run() { addTo("favorieten"); addTo("dossier"); }

  if (document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
  new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.MiraBrieven = { run: run, findF6Button: findF6Button };
})();
/* 3) Evaluatie->ICPC autocomplete */
/* Mira Infused — ICPC-autocomplete bij de Evaluatie (SOEP)
 * ---------------------------------------------------------
 * Typ in de Evaluatie-textarea een diagnose/term; kies uit de lijst → de officiële
 * diagnose komt in de Evaluatie EN de ICPC-code wordt in het veld ernaast gezet.
 *
 * Belangrijk: de ICPC-code wordt TEKEN-VOOR-TEKEN ingetypt met echte toetsenbord-events
 * (keydown/beforeinput/input/keyup + Enter + blur). Dat is de enige manier die het
 * Angular-model van Mira registreert (bulk-invullen valt terug → "ongeldige ICPC").
 * De codes komen uit de NHG-tabel (icpc-data.js); basiscodes met subtypes zijn weggelaten.
 *
 * Selectors afgestemd op de echte client:
 *   Evaluatie : .eval-icpc-group .evaluatie textarea
 *   ICPC-code : .eval-icpc-group .icpc input  (of input[placeholder="ICPC Code"])
 */
(function () {
  "use strict";

  var TITLE_SELECTORS = [
    ".eval-icpc-group .evaluatie textarea",  // echte Mira
    "[data-mira-episode-titel]",             // demo / expliciet veld
    ".episode-titel"
  ];

  var cfg = {
    minChars: 2,
    setEvaluatie: true,   // officiële diagnose-titel in de Evaluatie zetten bij keuze
    charDelay: 12         // ms per teken (natuurgetrouw typen)
  };

  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }

  // ICPC-exclusies, bv. "Hoofdpijn [ex. N02,N89,R09]" of "[ex. venerisch]".
  var EX_RE = /\s*\[ex\.[^\]]*\]/gi;
  // Diagnose-titel zonder de [ex. ...]-verwijzing (wat in de Evaluatie belandt).
  function cleanTitel(t) { return (t || "").replace(EX_RE, "").replace(/\s{2,}/g, " ").trim(); }
  // Zet de titel in een element met de [ex. ...]-delen lichtgrijs (voor de keuzelijst).
  function fillTitel(span, titel) {
    span.textContent = "";
    var s = titel || "", last = 0, m;
    EX_RE.lastIndex = 0;
    while ((m = EX_RE.exec(s))) {
      if (m.index > last) span.appendChild(document.createTextNode(s.slice(last, m.index)));
      var ex = document.createElement("span");
      ex.className = "mira-ac-ex";
      ex.textContent = m[0];  // incl. leidende spatie (grijze spatie is onzichtbaar)
      span.appendChild(ex);
      last = m.index + m[0].length;
    }
    if (last < s.length) span.appendChild(document.createTextNode(s.slice(last)));
  }

  // teken-voor-teken typen met echte events; commit=true voegt Enter+blur toe (nodig voor ICPC-veld)
  function typeReal(el, text, commit) {
    return new Promise(function (resolve) {
      el.focus();
      nativeSet(el, "");
      el.dispatchEvent(new Event("input", { bubbles: true }));
      var i = 0, acc = "";
      function step() {
        if (i < text.length) {
          var ch = text.charAt(i++);
          el.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: ch }));
          try { el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, inputType: "insertText", data: ch })); } catch (e) {}
          acc += ch; nativeSet(el, acc);
          el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: ch }));
          el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: ch }));
          setTimeout(step, cfg.charDelay);
        } else {
          if (commit) {
            el.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Enter", keyCode: 13, which: 13 }));
            el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "Enter", keyCode: 13, which: 13 }));
          }
          el.dispatchEvent(new Event("change", { bubbles: true }));
          if (commit) { el.dispatchEvent(new FocusEvent("blur", { bubbles: true })); try { el.blur(); } catch (e) {} }
          resolve();
        }
      }
      step();
    });
  }

  function codeFieldFor(input) {
    var sel = input.getAttribute("data-mira-icpc-target");
    if (sel) { var t = document.querySelector(sel); if (t) return t; }
    var grp = input.closest(".eval-icpc-group");
    if (grp) { var ic = grp.querySelector(".icpc input, .soep-icpc input, input[placeholder='ICPC Code']"); if (ic) return ic; }
    var scope = input.closest("[data-mira-episode],tr,.episode-row,.form-row") || input.parentElement;
    if (scope) { var c = scope.querySelector("[data-mira-icpc],.episode-icpc"); if (c) return c; }
    return null;
  }

  function injectCss() {
    if (document.getElementById("mira-ac-css")) return;
    var s = document.createElement("style");
    s.id = "mira-ac-css";
    s.textContent =
      ".mira-ac{position:absolute;z-index:99999;background:#fff;border:1px solid #c7d2df;border-radius:8px;" +
      "box-shadow:0 8px 28px rgba(16,42,67,.18);max-height:340px;overflow:auto;min-width:340px;font:13px/1.35 'Segoe UI',system-ui,sans-serif}" +
      ".mira-ac-item{display:flex;align-items:center;gap:10px;padding:8px 12px;cursor:pointer;border-bottom:1px solid #eef2f6}" +
      ".mira-ac-item:last-child{border-bottom:0}" +
      ".mira-ac-item.sel,.mira-ac-item:hover{background:#dce8f4}" +
      ".mira-ac-code{flex:0 0 auto;font-weight:700;color:#0e3a66;background:#eaf1f8;border-radius:6px;padding:2px 8px;min-width:58px;text-align:center;font-variant-numeric:tabular-nums}" +
      ".mira-ac-titel{flex:1;color:#1b2733}" +
      ".mira-ac-ex{color:#9aa7b4;font-weight:400}" +
      ".mira-ac-empty{padding:10px 12px;color:#6b7b8c}" +
      ".mira-ac-foot{padding:6px 12px;color:#8aa0b4;font-size:11px;border-top:1px solid #eef2f6;background:#fafcfe}";
    document.head.appendChild(s);
  }

  function attach(input) {
    if (input.__miraAc) return;
    input.__miraAc = true;
    input.setAttribute("autocomplete", "off");

    var box = null, items = [], idx = -1, suppress = false;

    function close() { if (box) { box.remove(); box = null; } items = []; idx = -1; }

    function place() {
      if (!box) return;
      var r = input.getBoundingClientRect();
      box.style.left = (window.scrollX + r.left) + "px";
      box.style.top = (window.scrollY + r.bottom + 2) + "px";
      box.style.minWidth = Math.max(340, r.width) + "px";
    }

    function render(list) {
      close();
      box = document.createElement("div");
      box.className = "mira-ac";
      if (!list.length) {
        box.innerHTML = '<div class="mira-ac-empty">Geen ICPC-treffer</div>';
      } else {
        list.forEach(function (it, i) {
          var row = document.createElement("div");
          row.className = "mira-ac-item" + (i === 0 ? " sel" : "");
          row.innerHTML = '<span class="mira-ac-code"></span><span class="mira-ac-titel"></span>';
          row.querySelector(".mira-ac-code").textContent = it.code;
          fillTitel(row.querySelector(".mira-ac-titel"), it.titel);
          row.addEventListener("mousedown", function (e) { e.preventDefault(); choose(it); });
          box.appendChild(row);
        });
        idx = 0;
      }
      var foot = document.createElement("div");
      foot.className = "mira-ac-foot";
      foot.textContent = "ICPC — NHG-tabel 24 (v10)";
      box.appendChild(foot);
      document.body.appendChild(box);
      items = list;
      place();
    }

    function choose(it) {
      close();
      suppress = true;                       // voorkom heropenen tijdens programmatisch typen
      var cf = codeFieldFor(input);
      var chain = Promise.resolve();
      if (cfg.setEvaluatie) chain = chain.then(function () { return typeReal(input, cleanTitel(it.titel), false); });
      if (cf) chain = chain.then(function () { return typeReal(cf, it.code, true); });
      chain.then(function () {
        suppress = false;
        input.dispatchEvent(new CustomEvent("mira:icpc", { bubbles: true, detail: it }));
      });
    }

    function update() {
      if (suppress) return;
      var q = input.value;
      if (q.trim().length < cfg.minChars) { close(); return; }
      render(window.MiraICPC.search(q, 8));
    }

    function move(d) {
      if (!box || !items.length) return;
      var rows = box.querySelectorAll(".mira-ac-item");
      if (!rows.length) return;
      rows[idx] && rows[idx].classList.remove("sel");
      idx = (idx + d + rows.length) % rows.length;
      rows[idx].classList.add("sel");
      rows[idx].scrollIntoView({ block: "nearest" });
    }

    input.addEventListener("input", update);
    input.addEventListener("focus", update);
    input.addEventListener("keydown", function (e) {
      if (!box) return;
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { if (items[idx]) { e.preventDefault(); choose(items[idx]); } }
      else if (e.key === "Escape") { close(); }
    });
    input.addEventListener("blur", function () { setTimeout(close, 150); });
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
  }

  function scan(root) { (root || document).querySelectorAll(TITLE_SELECTORS.join(",")).forEach(attach); }

  function run() {
    injectCss();
    scan(document);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { m.addedNodes && m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraEpisodeICPC = { attach: attach, scan: scan, cfg: cfg };
})();
/* 4) Woonverband-menu-item */
/* Mira Infused — Woonverband als menu-item in het dossier
 * -------------------------------------------------------
 * Woonverband is een BESTAANDE Mira-functie (medebewoners op het adres), nu alleen
 * via de agenda te openen. Dit script voegt 'Woonverband' toe als item in de dossier-
 * navbar (Angular) en opent bij klik dezelfde popup als de agenda.
 *
 * ECHTE DOM (afgelezen 2026-11-13):
 *   .cgm-navbar > cgm-nl-navbargroup > (.submenu  +  .submenu-list > ul.ng-star-inserted > li)
 *   De sectiekop staat in .submenu; elk menu-item is een <li> in een eigen <ul>.
 *
 * ECHTE AANROEP (uit decompilatie): elke WebView2-pagina heeft host-object
 *   navigationBindingAsync (NavigationProxy) met NavigateTo(pageName,dataJson) + GetNavParams().
 *   → klik doet:  const d = await bridge.GetNavParams();
 *                 await bridge.NavigateTo("MP01Woonverband.tn", d);
 *   Dat is exact wat de agenda doet (ShowPatientHousing → NavigateToModalPopup). Geen
 *   wijziging aan ondertekende assemblies.
 *
 * Nog te bevestigen op de echte client: of MP01Woonverband extra velden in data wil
 * (de agenda zet een SelectOnly-vlag) bovenop de huidige patiëntcontext.
 */
(function () {
  "use strict";

  var cfg = {
    pageName: "MP01Woonverband.tn",
    label: "Woonverband",
    sections: ["Favorieten", "Dossier"],   // secties waarin het item komt (kop-tekst, hoofdletterongevoelig)
    navbarSelector: ".cgm-navbar",
    groupSelector: "cgm-nl-navbargroup",
    headerSelector: ".submenu",
    listSelector: ".submenu-list"
  };

  function getBridge() {
    try {
      return (window.chrome && window.chrome.webview && window.chrome.webview.hostObjects &&
              window.chrome.webview.hostObjects.navigationBindingAsync) || null;
    } catch (e) { return null; }
  }

  async function openReal(bridge) {
    var data = "{}";
    try { data = await bridge.GetNavParams(); } catch (e) {}
    return await bridge.NavigateTo(cfg.pageName, data);
  }

  function openDemo() {
    if (document.querySelector(".mira-wvb-overlay")) return;
    var ov = document.createElement("div");
    ov.className = "mira-wvb-overlay";
    ov.innerHTML =
      '<div class="mira-wvb-modal">' +
      '  <div class="mira-wvb-head"><span class="ic">🏠</span> Woonverband — medebewoners op dit adres' +
      '    <button class="mira-wvb-x" title="Sluiten">&times;</button></div>' +
      '  <div class="mira-wvb-sub">Demo — in de echte client opent hier <code>MP01Woonverband.tn</code> (dezelfde popup als de agenda).</div>' +
      '  <ul class="mira-wvb-list">' +
      '    <li><b>Jansen, Jan de</b> — 01-01-1970 (M) <span class="tag">patiënt</span></li>' +
      '    <li><b>Jansen-Bakker, Marie</b> — 14-03-1972 (V) <span class="tag">partner</span></li>' +
      '    <li><b>Jansen, Tim</b> — 09-08-2008 (M) <span class="tag">kind</span></li>' +
      '  </ul>' +
      '  <div class="mira-wvb-foot">Straat 1, 1234 AB — tel. 010-1234567</div>' +
      '</div>';
    function close() { ov.remove(); }
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) close(); });
    ov.querySelector(".mira-wvb-x").addEventListener("click", close);
    document.body.appendChild(ov);
  }

  async function onClick(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var bridge = getBridge();
    if (bridge && typeof bridge.NavigateTo === "function") {
      try { await openReal(bridge); }
      catch (err) { console.error("[MiraInfused] woonverband-aanroep mislukt:", err); }
    } else {
      openDemo();
    }
  }

  function injectCss() {
    if (document.getElementById("mira-wvb-css")) return;
    var s = document.createElement("style");
    s.id = "mira-wvb-css";
    s.textContent =
      "li[data-mira-woonverband]{cursor:pointer}" +
      ".mira-wvb-overlay{position:fixed;inset:0;background:rgba(10,24,40,.38);z-index:100000;display:grid;place-items:center}" +
      ".mira-wvb-modal{width:min(460px,92vw);background:#fff;border-radius:10px;box-shadow:0 24px 70px rgba(0,0,0,.35);overflow:hidden;font:14px 'Segoe UI',system-ui,sans-serif}" +
      ".mira-wvb-head{display:flex;align-items:center;gap:8px;background:#123a5e;color:#fff;padding:12px 16px;font-weight:600}" +
      ".mira-wvb-head .mira-wvb-x{margin-left:auto;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      ".mira-wvb-sub{padding:10px 16px;color:#5b6b7b;font-size:12px;background:#f3f8fc;border-bottom:1px solid #e3ecf4}" +
      ".mira-wvb-list{list-style:none;margin:0;padding:6px 0}" +
      ".mira-wvb-list li{padding:9px 16px;border-bottom:1px solid #eef2f6}" +
      ".mira-wvb-list li:last-child{border-bottom:0}" +
      ".mira-wvb-list .tag{float:right;font-size:11px;color:#0e3a66;background:#eaf1f8;border-radius:10px;padding:1px 9px}" +
      ".mira-wvb-foot{padding:10px 16px;color:#44566a;font-size:12px;background:#fafcfe;border-top:1px solid #eef2f6}";
    document.head.appendChild(s);
  }

  // zoek de navbar-groep met de gewenste sectiekop
  function findGroup(section) {
    var navs = document.querySelectorAll(cfg.navbarSelector + " " + cfg.groupSelector);
    for (var i = 0; i < navs.length; i++) {
      var head = navs[i].querySelector(cfg.headerSelector);
      if (head && head.textContent.trim().toLowerCase().indexOf(section.toLowerCase()) !== -1) return navs[i];
    }
    return null;
  }

  function addToSection(section) {
    var group = findGroup(section);
    if (!group) return;
    if (group.querySelector("li[data-mira-woonverband]")) return;  // al in deze sectie
    var list = group.querySelector(cfg.listSelector);
    if (!list) return;
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted mira-wvb-ul";
    var li = document.createElement("li");
    li.textContent = cfg.label;
    li.setAttribute("data-mira-woonverband", "1");
    li.addEventListener("click", onClick);
    ul.appendChild(li);
    list.appendChild(ul);
  }

  function ensureItem() {
    cfg.sections.forEach(addToSection);
  }

  function run() {
    injectCss();
    ensureItem();
    // de Angular-navbar wordt herrenderd bij patiëntwissel → opnieuw invoegen
    new MutationObserver(function () { ensureItem(); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraWoonverband = { cfg: cfg, ensureItem: ensureItem, openDemo: openDemo };
})();
/* 4b) ZorgDomein-menu-item (opent Portalen + brug klikt cmdZorgDomein) */
/* Mira Infused — ZorgDomein als uitklap-menu in het dossier
 * ---------------------------------------------------------
 * Voegt 'ZorgDomein' toe aan de dossier-navbar (secties Portalen + Favorieten), met icoon.
 * Hover (zonder klik) → submenu rechts met formulier-snelkoppelingen.
 *
 * - Klik op 'ZorgDomein' zelf  → gewoon ZorgDomein openen.
 * - Klik op een formulier (Lab/Kweek/Echo/Röntgen/…) → ZorgDomein openen én de gekozen
 *   form klaarzetten op de CGM-brug (POST /zd-open). De aparte browserextensie
 *   'Zorgdomein Infused' haalt dat op (GET /zd-open) en navigeert na SSO naar het formulier.
 *
 * De keuzelijst komt uit Zorgdomein Infused (die POST't zijn links naar de brug → /zd-links);
 * zolang dat er niet is, tonen we de standaard-testkopjes hieronder. De brug dient als
 * tijdelijke opslag/relais tussen Mira (desktop) en de browserextensie — net als bij Tandem.
 * Mira zelf opent Portalen via Mira's host-object NavigateTo; de knop 'Open ZorgDomein' in dat
 * (klassieke IE-)scherm wordt door de brug aangeklikt. Geen patiëntdata verlaat de pc.
 */
(function () {
  "use strict";

  var cfg = {
    pageName: "MP03Portalen.tn",
    portalCmd: "cmdZorgDomein",
    label: "ZorgDomein",
    bridgeBase: "http://127.0.0.1:8765",
    sections: ["Portalen", "Favorieten"],
    navbarSelector: ".cgm-navbar",
    groupSelector: "cgm-nl-navbargroup",
    headerSelector: ".submenu",
    listSelector: ".submenu-list"
  };

  // ZorgDomein-icoon (eigen asset van Bart, 1:1 voor nette uitlijning), inline met
  // fill:currentColor zodat het exact de kleur van de andere menu-icoontjes aanneemt.
  var ICON = '<svg class="mira-zd-icsvg" viewBox="0 0 20.427001 20.427001" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<g transform="translate(-193.675,-118.00417)" fill="currentColor">' +
    '<path d="m 202.3331,118.00417 c -2.8231,0 -5.11183,2.28645 -5.11183,5.10718 0,2.82046 2.28873,5.10615 5.11183,5.10615 2.8231,0 5.11184,-2.28569 5.11184,-5.10615 0,-2.82046 -2.289,-5.10718 -5.11184,-5.10718 z m 0,1.12345 c 2.20186,0 3.98736,1.78372 3.98736,3.98373 0,2.20001 -1.7855,3.98322 -3.98736,3.98322 -2.20213,0 -3.98735,-1.78321 -3.98735,-3.98322 0,-2.20001 1.78522,-3.98373 3.98735,-3.98373 z m 1.99368,12.56254 c -1.86346,0 -3.37395,1.50951 -3.37395,3.37085 0,1.86134 1.51049,3.36982 3.37395,3.36982 1.86293,0 3.37344,-1.50848 3.37344,-3.36982 0,-1.86134 -1.51051,-3.37085 -3.37344,-3.37085 z m 0,1.11672 c 1.24381,0 2.25258,1.00776 2.25258,2.25051 0,1.24275 -1.00877,2.24999 -2.25258,2.24999 -1.24434,0 -2.25258,-1.00724 -2.25258,-2.24999 0,-1.24275 1.00824,-2.25051 2.25258,-2.25051 z"/>' +
    '<path d="m 207.48843,131.39447 c -1.07262,0 -1.94257,-0.86889 -1.94257,-1.94072 0,-1.07156 0.86995,-1.94046 1.94257,-1.94046 1.07262,0 1.94283,0.86863 1.94283,1.94046 0,1.07156 -0.87021,1.94072 -1.94283,1.94072 z m 0,-5.00513 c -1.69413,0 -3.06732,1.37187 -3.06732,3.06388 0,1.69227 1.37319,3.0644 3.06732,3.0644 1.69412,0 3.06731,-1.37213 3.06731,-3.06414 0,-1.69227 -1.37319,-3.06387 -3.06731,-3.06387 z"/>' +
    '</g></svg>';

  function getBridge() {
    try {
      return (window.chrome && window.chrome.webview && window.chrome.webview.hostObjects &&
              window.chrome.webview.hostObjects.navigationBindingAsync) || null;
    } catch (e) { return null; }
  }

  // ZorgDomein openen; met formId wordt die form klaargezet voor Zorgdomein Infused.
  async function launchZorgDomein(formId) {
    if (formId) {
      try {
        fetch(cfg.bridgeBase + "/zd-open", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ form: formId })
        }).catch(function () {});
      } catch (_) {}
    }
    // brug klikt 'Open ZorgDomein' zodra Portalen open is
    try { fetch(cfg.bridgeBase + "/portal?cmd=" + encodeURIComponent(cfg.portalCmd)).catch(function () {}); } catch (_) {}
    // Portalen natively openen met patiëntcontext
    var bridge = getBridge();
    if (bridge && typeof bridge.NavigateTo === "function") {
      try {
        var data = "{}";
        try { data = await bridge.GetNavParams(); } catch (_) {}
        await bridge.NavigateTo(cfg.pageName, data);
      } catch (err) { console.error("[MiraInfused] ZorgDomein NavigateTo mislukt:", err); }
    } else {
      console.log("[MiraInfused] ZorgDomein: geen host-object (demo/omgeving zonder Mira)");
    }
  }

  // ---- flyout (één gedeeld element, fixed gepositioneerd zodat de navbar het niet afknipt) ----
  var flyout = null, hideTimer = null;
  var items = [];
  var loaded = false;

  function ensureFlyout() {
    if (flyout) return flyout;
    flyout = document.createElement("div");
    flyout.className = "mira-zd-flyout";
    flyout.addEventListener("mouseenter", function () { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } });
    flyout.addEventListener("mouseleave", scheduleHide);
    document.body.appendChild(flyout);
    return flyout;
  }
  function setItems(arr) {
    items = arr; loaded = true;
    if (flyout && flyout.classList.contains("open")) renderItems();
  }
  function renderItems() {
    var f = ensureFlyout(); f.innerHTML = "";
    if (!loaded) {
      var l = document.createElement("div");
      l.className = "mira-zd-item mira-zd-note"; l.textContent = "Even laden…";
      f.appendChild(l); return;
    }
    items.forEach(function (it) {
      var row = document.createElement("div");
      row.className = "mira-zd-item" + (it.action ? " mira-zd-action" : "");
      row.textContent = it.label;
      row.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation(); hideFlyout();
        if (it.action === "ext") openExtPage(); else launchZorgDomein(it.id);
      });
      f.appendChild(row);
    });
  }
  function showFlyoutAt(li) {
    renderItems();
    loadLinks();   // bij elke hover verversen: pakt een net geinstalleerde extensie / nieuwe links mee
    var r = li.getBoundingClientRect();
    flyout.style.left = (r.right - 2) + "px";
    flyout.style.top = r.top + "px";
    flyout.classList.add("open");
  }
  function scheduleHide() { if (hideTimer) clearTimeout(hideTimer); hideTimer = setTimeout(hideFlyout, 200); }
  function hideFlyout() { if (flyout) flyout.classList.remove("open"); if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } }

  // Open de add-onpagina van de extensie via de brug (de WebView kan zelf lastig een
  // extern browservenster openen; de brug doet het met Start-Process).
  function openExtPage() {
    try { fetch(cfg.bridgeBase + "/zd-ext").catch(function () {}); } catch (_) {}
  }

  var INSTALL_ITEM  = { label: "Browserextensie 'Zorgdomein Infused' installeren…", action: "ext" };
  var ADDLINKS_ITEM = { label: "Snelkoppelingen toevoegen in Zorgdomein Infused…", action: "ext" };

  // Keuzelijst uit Zorgdomein Infused (via de brug) ophalen. Lege lijst -> een slimme actie:
  // 'extensie installeren' als die nog nooit heeft gepusht (/zd-meta ever=false), anders
  // 'snelkoppelingen toevoegen' (extensie is er wel, maar zonder links).
  function loadLinks() {
    try {
      fetch(cfg.bridgeBase + "/zd-links").then(function (r) { return r.json(); }).then(function (list) {
        if (Array.isArray(list) && list.length) {
          // Zorgdomein Infused pusht links als {name, link (ZD-pad), episodelijstNodig}.
          // id = het pad (dat posten we naar /zd-open), label = de naam.
          setItems(list.map(function (x) {
            return { id: (x.link || x.id || ""), label: (x.name || x.label || String(x)) };
          }));
        } else {
          fetch(cfg.bridgeBase + "/zd-meta").then(function (r) { return r.json(); }).then(function (m) {
            setItems([ (m && m.ever) ? ADDLINKS_ITEM : INSTALL_ITEM ]);
          }).catch(function () { setItems([ INSTALL_ITEM ]); });
        }
      }).catch(function () { setItems([ INSTALL_ITEM ]); });
    } catch (_) { loaded = true; }
  }

  function injectCss() {
    if (document.getElementById("mira-zd-css")) return;
    var s = document.createElement("style");
    s.id = "mira-zd-css";
    s.textContent =
      "li[data-mira-zorgdomein]{cursor:pointer;display:flex;align-items:center;gap:7px}" +
      "li[data-mira-zorgdomein] .mira-zd-ic{display:inline-flex;flex:0 0 auto}" +
      "li[data-mira-zorgdomein] .mira-zd-icsvg{height:16px;width:16px;display:block}" +
      "li[data-mira-zorgdomein] .mira-zd-lbl{flex:1 1 auto}" +
      "li[data-mira-zorgdomein] .mira-zd-arrow{flex:0 0 auto;opacity:.55;font-size:11px}" +
      ".mira-zd-flyout{position:fixed;display:none;z-index:100001;min-width:170px;background:#fff;" +
      "border:1px solid #d6e0ea;border-radius:8px;box-shadow:0 14px 40px rgba(10,24,40,.22);" +
      "padding:5px 0;font:13px 'Segoe UI',system-ui,sans-serif;color:#15314c}" +
      ".mira-zd-flyout.open{display:block}" +
      ".mira-zd-flyout .mira-zd-item{padding:7px 14px;cursor:pointer;white-space:nowrap}" +
      ".mira-zd-flyout .mira-zd-item:hover{background:#eaf5f3;color:#06645b}" +
      ".mira-zd-flyout .mira-zd-note{color:#7a8aa0;cursor:default}" +
      ".mira-zd-flyout .mira-zd-note:hover{background:transparent;color:#7a8aa0}" +
      ".mira-zd-flyout .mira-zd-action{color:#06645b;font-style:italic}";
    document.head.appendChild(s);
  }

  function findGroup(section) {
    var navs = document.querySelectorAll(cfg.navbarSelector + " " + cfg.groupSelector);
    for (var i = 0; i < navs.length; i++) {
      var head = navs[i].querySelector(cfg.headerSelector);
      if (head && head.textContent.trim().toLowerCase().indexOf(section.toLowerCase()) !== -1) return navs[i];
    }
    return null;
  }

  function makeLi() {
    var li = document.createElement("li");
    li.setAttribute("data-mira-zorgdomein", "1");
    li.innerHTML = '<span class="mira-zd-ic">' + ICON + '</span>' +
                   '<span class="mira-zd-lbl">' + cfg.label + '</span>' +
                   '<span class="mira-zd-arrow">▸</span>';
    li.addEventListener("mouseenter", function () {
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      showFlyoutAt(li);
    });
    li.addEventListener("mouseleave", scheduleHide);
    li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); hideFlyout(); launchZorgDomein("");
    });
    return li;
  }

  function addToSection(section) {
    var group = findGroup(section);
    if (!group) return;
    if (group.querySelector("li[data-mira-zorgdomein]")) return;  // al in deze sectie
    var list = group.querySelector(cfg.listSelector);
    if (!list) return;
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted mira-zd-ul";
    ul.appendChild(makeLi());
    list.appendChild(ul);
  }

  function ensureItem() { cfg.sections.forEach(addToSection); }

  function run() {
    injectCss();
    loadLinks();
    ensureItem();
    new MutationObserver(function () { ensureItem(); })
      .observe(document.documentElement, { childList: true, subtree: true });
    // verberg de flyout bij scrollen/klik elders
    window.addEventListener("scroll", hideFlyout, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraZorgDomein = { cfg: cfg, ensureItem: ensureItem, launch: launchZorgDomein };
})();
/* 5) Tandem-overnemen (SOEP uit de brug) */
/* Mira Infused - Fase 2: Tandem-overname-engine (zonder eigen knop).
 * Haalt het SOEP-verslag van de lokale brug (127.0.0.1:8765), toont een review-modal
 * en vult de 4 SOEP-velden (Subjectief/Objectief/Evaluatie/Plan) van het actieve deelcontact.
 * Wordt aangeroepen via window.MiraTandem.overnemen(); de UI komt later in een
 * aparte Tandem-controlbalk.
 */
(function () {
  "use strict";
  var BRIDGE = "http://127.0.0.1:8765";
  var LABELS = { S: "Subjectief", O: "Objectief", E: "Evaluatie", P: "Plan" };

  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }
  function setField(ta, text) {
    ta.focus(); nativeSet(ta, text);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    ta.dispatchEvent(new Event("change", { bubbles: true }));
    ta.blur(); ta.dispatchEvent(new Event("blur", { bubbles: true }));
  }
  function soepFields() {
    var tas = [].slice.call(document.querySelectorAll("textarea"));
    function byPh(re) { return tas.find(function (t) { return re.test(t.getAttribute("placeholder") || ""); }); }
    return { S: byPh(/klacht|hulpvraag/i), O: byPh(/observatie|bevinding/i), E: byPh(/evaluatie/i), P: byPh(/plan/i) };
  }
  function fetchSoep() { return fetch(BRIDGE + "/soep").then(function (r) { return r.json(); }); }
  function hasText(s) { return !!(s && (s.S || s.O || s.E || s.P)); }

  // Tandem toont het plan als opsomming, maar bij kopieren vallen de streepjes weg.
  // Heeft het plan meerdere regels, zet dan voor elke regel weer een "- ".
  function bulletLines(t) {
    var lines = String(t || "").replace(/\r/g, "").split("\n");
    var nonEmpty = lines.filter(function (l) { return l.trim() !== ""; });
    if (nonEmpty.length < 2) return String(t || "");
    return nonEmpty.map(function (l) { return "- " + l.trim().replace(/^[-*•]\s+/, ""); }).join("\n");
  }

  function fillSoep(soep, inc) {
    inc = inc || { S: true, O: true, E: true, P: true };
    var f = soepFields(), done = [];
    ["S", "O", "E", "P"].forEach(function (k) {
      if (!inc[k]) return;
      var ta = f[k], txt = (soep[k] || "").trim();
      if (ta && txt) {
        var cur = (ta.value || "").trim();
        setField(ta, cur ? (cur + "\n" + txt) : txt);
        done.push(k);
      }
    });
    return done;
  }

  function closeModal() { var m = document.getElementById("mira-tandem-modal"); if (m) m.remove(); }

  // Alles in een Shadow DOM zodat CGM's eigen CSS de modal niet beinvloedt
  // (anders werden labels hoofdletters/rechts uitgelijnd, zweefde het vinkje en werd de
  // Annuleren-knop wit). Per onderdeel: naam links, aanvink-toggle rechts; hele kop klikbaar.
  var MODAL_CSS =
    ":host{position:fixed !important;inset:0 !important;z-index:2147483647 !important}" +
    "*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".overlay{position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}" +
    ".box{background:#fff;max-width:640px;width:92vw;max-height:86vh;overflow:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4)}" +
    ".head{background:#123a5e;color:#eaf2fb;padding:11px 16px;border-radius:10px 10px 0 0;font-weight:600;font-size:14px;display:flex;align-items:center;gap:9px}" +
    ".head .logo{flex:none;display:block}" +
    ".body{padding:12px 16px}" +
    ".intro{color:#5a6b7b;font-size:12px;margin:0 2px 12px}" +
    ".field{margin-bottom:12px}" +
    ".fhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;cursor:pointer;user-select:none}" +
    ".fhead .name{font-weight:600;color:#123a5e;font-size:13px}" +
    ".fhead .tog{display:inline-flex;align-items:center;gap:6px;color:#5a6b7b;font-size:12px}" +
    ".fhead input{width:17px;height:17px;margin:0;cursor:pointer;accent-color:#1c5285}" +
    "textarea{display:block;width:100%;min-height:54px;border:1px solid #cdd8e3;border-radius:6px;padding:7px 9px;font:13px/1.45 system-ui,sans-serif;color:#1b2733;resize:vertical}" +
    "textarea:focus{outline:none;border-color:#1c5285;box-shadow:0 0 0 2px rgba(28,82,133,.18)}" +
    ".field.uit textarea{background:#f4f6f9;color:#8a97a5}" +
    ".foot{display:flex;justify-content:flex-end;gap:10px;margin-top:14px}" +
    ".btn{padding:8px 16px;border-radius:6px;cursor:pointer;font:13px system-ui,sans-serif;font-weight:600}" +
    ".cancel{background:#eef2f6;border:1.5px solid #9bb0c6;color:#2c4868}" +
    ".cancel:hover{background:#e0e7ef}" +
    ".ok{background:#1c5285;border:1.5px solid #1c5285;color:#fff}" +
    ".ok:hover{background:#17446e}";

  function showReviewModal(soep) {
    closeModal();
    soep = { S: (soep && soep.S) || "", O: (soep && soep.O) || "", E: (soep && soep.E) || "", P: bulletLines((soep && soep.P) || "") };
    var order = ["S", "O", "E", "P"];
    var ov = document.createElement("div");
    ov.id = "mira-tandem-modal";
    var sh = ov.attachShadow ? ov.attachShadow({ mode: "open" }) : null;
    var root = sh || ov;   // fallback zonder Shadow DOM (zou normaal niet voorkomen)
    var fields = order.map(function (k) {
      return '<div class="field" data-field="' + k + '">' +
        '<label class="fhead"><span class="name">' + LABELS[k] + '</span>' +
        '<span class="tog"><span>overnemen</span><input type="checkbox" data-k="' + k + '"></span></label>' +
        '<textarea data-k="' + k + '"></textarea></div>';
    }).join("");
    root.innerHTML = (sh ? "<style>" + MODAL_CSS + "</style>" : "") +
      '<div class="overlay"><div class="box">' +
      '<div class="head"><svg class="logo" viewBox="0 0 35.115 20.556" width="22" height="13" aria-hidden="true">' +
      '<path fill="#eaf2fb" d="M 18.328,4.83 L 14.249,18.667 C 12.883,19.349 11.378,19.702 9.851,19.7 4.41,19.7 0,15.29 0,9.851 0,4.411 4.41,0 9.851,0 c 3.607,0 6.761,1.938 8.477,4.829 z"/>' +
      '<path fill="#eaf2fb" d="m 35.115,10.536 c 0,5.525 -4.512,10.02 -10.056,10.02 -1.774,0.002 -3.516,-0.465 -5.052,-1.353 -1.484,-0.861 -2.724,-2.086 -3.603,-3.559 l -0.046,-0.076 0.901,-3.043 0.207,0.595 c 1.112,3.173 4.109,5.296 7.471,5.294 1.967,0.002 3.864,-0.729 5.321,-2.051 1.854,-1.675 2.799,-4.133 2.546,-6.619 C 32.609,7.808 31.702,6.013 30.258,4.709 28.802,3.386 26.905,2.655 24.938,2.657 23.172,2.65 21.455,3.239 20.066,4.33 L 19.567,4.719 20.489,1.606 20.568,1.567 C 21.962,0.87 23.5,0.51 25.058,0.515 c 5.545,0 10.057,4.495 10.057,10.021 z"/></svg>' +
      'Overnemen uit Tandem</div>' +
      '<div class="body"><p class="intro">Vink aan welke onderdelen je overneemt; de tekst kun je nog aanpassen.</p>' +
      fields +
      '<div class="foot"><button type="button" class="btn cancel">Annuleren</button>' +
      '<button type="button" class="btn ok">Invullen</button></div></div></div></div>';
    // waarden + vinkjes invullen en de "uit"-stijl volgen
    order.forEach(function (k) {
      var ta = root.querySelector('textarea[data-k="' + k + '"]');
      if (ta) ta.value = soep[k] || "";
      var cb = root.querySelector('input[data-k="' + k + '"]');
      var fld = root.querySelector('.field[data-field="' + k + '"]');
      if (cb) {
        cb.checked = !!(soep[k] || "").trim();
        var sync = function () { if (fld) fld.classList.toggle("uit", !cb.checked); };
        sync(); cb.addEventListener("change", sync);
      }
    });
    var overlay = root.querySelector(".overlay");
    if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
    root.querySelector(".cancel").onclick = closeModal;
    root.querySelector(".ok").onclick = function () {
      var edited = {}, included = {};
      order.forEach(function (k) {
        var ta = root.querySelector('textarea[data-k="' + k + '"]'); edited[k] = ta ? ta.value : "";
        var cb = root.querySelector('input[data-k="' + k + '"]'); included[k] = cb ? cb.checked : false;
      });
      fillSoep(edited, included);
      closeModal();
    };
    document.body.appendChild(ov);
  }

  // ---- Fase 2: Tandem "Dit verslag opsplitsen" nagebouwd in de SOEP ----
  // De injector haalt het voorstel bij de brug (GET /split) en speelt de keuze terug
  // (POST /splitaction); de service worker voert 'm in Tandem uit. Zelfde stijl als de
  // overneem-modal (Shadow DOM, zodat CGM's CSS niets vervormt).
  var SPLIT_CSS =
    ".srow{display:flex;align-items:flex-end;gap:8px;padding:9px 0;border-bottom:1px solid #e7edf3}" +
    ".srow:last-child{border-bottom:none}" +
    ".srow .col{flex:1;display:flex;flex-direction:column;gap:4px}" +
    ".srow label{color:#5a6b7b;font-size:12px}" +
    ".srow input{height:38px;border:1px solid #cdd8e3;border-radius:6px;padding:6px 9px;font:13px system-ui,sans-serif;color:#1b2733;background:#f4f6f9}" +
    ".srow input:focus{outline:none;border-color:#1c5285;box-shadow:0 0 0 2px rgba(28,82,133,.18)}" +
    ".srow .del{flex:none;width:34px;height:34px;margin-bottom:2px;border:1px solid transparent;background:transparent;border-radius:7px;cursor:pointer;color:#8a4a4a;font-size:15px;display:inline-flex;align-items:center;justify-content:center}" +
    ".srow .del:hover{background:#f6e9e9;border-color:#e6cccc}" +
    ".foot .ghost{background:#eef2f6;border:1.5px solid #9bb0c6;color:#2c4868}" +
    ".foot .ghost:hover{background:#e0e7ef}";

  function splitEsc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function postSplitAction(obj) {
    return fetch(BRIDGE + "/splitaction", { method: "POST", body: JSON.stringify(obj) }).catch(function () {});
  }
  function renderSplitModal(model) {
    closeModal();
    var items = (model && model.items ? model.items : []).map(function (it) { return { id: it.id, label: it.label || "" }; });
    if (items.length < 2) { alert("Geen opsplits-voorstel beschikbaar."); return; }
    var ov = document.createElement("div");
    ov.id = "mira-tandem-modal";
    var sh = ov.attachShadow ? ov.attachShadow({ mode: "open" }) : null;
    var root = sh || ov;

    function syncInputs() {
      [].forEach.call(root.querySelectorAll(".srow input"), function (inp) {
        var it = items.find(function (x) { return x.id === inp.getAttribute("data-id"); });
        if (it) it.label = inp.value;
      });
    }
    function draw() {
      var canDel = items.length > 2;   // net als Tandem: niet onder 2 verslagen
      var rows = items.map(function (it, i) {
        return '<div class="srow" data-id="' + splitEsc(it.id) + '">' +
          '<div class="col"><label>Verslag ' + (i + 1) + '</label>' +
          '<input type="text" maxlength="50" data-id="' + splitEsc(it.id) + '" value="' + splitEsc(it.label) + '"></div>' +
          (canDel ? '<button type="button" class="del" data-id="' + splitEsc(it.id) + '" title="Verwijderen" aria-label="Verwijderen">&#128465;</button>' : '') +
          '</div>';
      }).join("");
      root.innerHTML = (sh ? "<style>" + MODAL_CSS + SPLIT_CSS + "</style>" : "") +
        '<div class="overlay"><div class="box">' +
        '<div class="head">Verslag opsplitsen</div>' +
        '<div class="body"><p class="intro">Bekijk hoe Tandem het verslag opsplitst; pas de titels aan of verwijder een verslag, en bevestig.</p>' +
        rows +
        '<div class="foot"><button type="button" class="btn ghost" data-act="nosplit">Niet splitsen</button>' +
        '<button type="button" class="btn cancel" data-act="cancel">Annuleren</button>' +
        '<button type="button" class="btn ok" data-act="confirm">Bevestigen</button></div></div></div></div>';
      [].forEach.call(root.querySelectorAll(".srow input"), function (inp) {
        inp.addEventListener("input", function () {
          var it = items.find(function (x) { return x.id === inp.getAttribute("data-id"); });
          if (it) it.label = inp.value;
        });
      });
      [].forEach.call(root.querySelectorAll(".del"), function (b) {
        b.addEventListener("click", function () {
          syncInputs();
          var id = b.getAttribute("data-id");
          items = items.filter(function (x) { return x.id !== id; });
          draw();
        });
      });
      var overlay = root.querySelector(".overlay");
      if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
      [].forEach.call(root.querySelectorAll(".foot button"), function (b) {
        b.addEventListener("click", function () {
          var act = b.getAttribute("data-act");
          if (act === "cancel") { closeModal(); return; }
          syncInputs();
          postSplitAction({ action: act === "nosplit" ? "nosplit" : "confirm", items: items.map(function (x) { return { id: x.id, label: x.label }; }) });
          closeModal();
        });
      });
    }
    draw();
    document.body.appendChild(ov);
  }
  function showSplitModal() {
    fetch(BRIDGE + "/split").then(function (r) { return r.json(); }).then(function (model) {
      if (!model || !model.items || !model.items.length) { alert("Geen opsplits-voorstel beschikbaar.\n(Vraagt Tandem nu om het verslag op te splitsen?)"); return; }
      renderSplitModal(model);
    }).catch(function (e) { alert("Kan de Tandem-brug niet bereiken (" + (e && e.message || e) + ")."); });
  }

  function overnemen() {
    fetchSoep().then(function (soep) {
      if (!hasText(soep)) { alert("Geen Tandem-verslag beschikbaar.\nStart/rond eerst een consult af in Tandem."); return; }
      showReviewModal(soep);
    }).catch(function (e) {
      alert("Kan de Tandem-brug niet bereiken (" + (e && e.message || e) + ").\nDraait CGM Infused?");
    });
  }

  // Zelfde review-modal, maar met een reeds opgehaald SOEP-object. De snelbalk haalt het
  // verslag native bij de brug op (geen https->http mixed-content vanuit het dossier) en
  // roept dit via CDP aan: window.MiraTandem.overnemenMet(<soep>).
  function overnemenMet(soep) {
    if (!hasText(soep)) { alert("Geen Tandem-verslag beschikbaar.\nStart/rond eerst een consult af in Tandem."); return; }
    showReviewModal(soep);
  }

  // De losse "⬇ Overnemen uit Tandem"-knop in het dossier is verwijderd.
  // De overneem-logica blijft beschikbaar via window.MiraTandem, zodat een
  // toekomstige minimalistische Tandem-controlbalk (eerst een tandem-icoon,
  // daarna start/record/pauze/samenvat/overneem - zoals Bricks Infused) hem
  // kan aanroepen met window.MiraTandem.overnemen().
  window.MiraTandem = { overnemen: overnemen, overnemenMet: overnemenMet, fillSoep: fillSoep, fetchSoep: fetchSoep, soepFields: soepFields, showSplitModal: showSplitModal };
})();
/* 6) Smart phrases ($buik enz.) */
/* Mira Infused - Smart phrases: typ een trigger (bv. $buik) + spatie/enter/tab in een
 * dossier-tekstveld -> wordt vervangen door de volledige tekst.
 * Standaardfrases staan hieronder; de injector kan ze overschrijven/uitbreiden via
 * window.MIRA_PHRASES (uit smartphrases.json). Triggerteken: $.
 */
(function () {
  "use strict";

  var DEFAULTS = {
    buik: "abd soepel, normale peristaltiek, wisselende tympanie, geen abnormale weerstanden",
    cor: "S1, S2, geen souffle",
    longen: "pulm VAG zonder bijgeluiden",
    ono: "isocore pupillen, LR+/+ OCM gb, symmetrisch gelaat, sensibiliteit symmetrisch intact, barré gb, romberg gb, koorddansersgang ongestoord, hakken/tenen gb, BPR+/+ KPR+/+ APR+/+ VZR plantairflexie bdz"
  };

  function overlay(out, obj) {
    if (!obj || typeof obj !== "object") return;
    for (var k in obj) if (obj.hasOwnProperty(k) && typeof obj[k] === "string") out[String(k).toLowerCase().replace(/^\$/, "")] = obj[k];
  }
  function phrases() {
    var out = {}, k;
    for (k in DEFAULTS) if (DEFAULTS.hasOwnProperty(k)) out[k.toLowerCase()] = DEFAULTS[k];
    overlay(out, window.MIRA_PHRASES);                 // injector (smartphrases.json), fallback
    try {                                              // instellingenpaneel (localStorage) wint
      var raw = localStorage.getItem("miraSettings");
      if (raw) { var s = JSON.parse(raw); if (s && s.phrases) overlay(out, s.phrases); }
    } catch (e) {}
    return out;
  }

  // waarde zetten zodat Angular/React de wijziging oppikt
  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }

  function isTextField(el) {
    if (!el) return false;
    if (el.tagName === "TEXTAREA") return true;
    if (el.tagName === "INPUT") return /^(text|search|)$/i.test(el.type || "");
    return false;
  }

  var TRIGGER = /\$([A-Za-z0-9]+)$/;

  function onKeydown(e) {
    if (e.key !== " " && e.key !== "Enter" && e.key !== "Tab") return;
    var el = e.target;
    if (!isTextField(el)) return;
    var pos = el.selectionStart;
    if (pos == null || pos !== el.selectionEnd) return;      // alleen bij een enkele cursor
    var before = el.value.slice(0, pos);
    var m = before.match(TRIGGER);
    if (!m) return;
    var key = m[1].toLowerCase();
    var map = phrases();
    if (!map.hasOwnProperty(key)) return;                    // onbekende trigger: normaal typen
    e.preventDefault();
    var start = pos - m[0].length;
    var tail = (e.key === " ") ? " " : "";                   // spatie bewaren zodat je door kunt typen
    var repl = map[key] + tail;
    var after = el.value.slice(pos);
    nativeSet(el, el.value.slice(0, start) + repl + after);
    var caret = start + repl.length;
    try { el.setSelectionRange(caret, caret); } catch (_) {}
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  if (!window.__miraPhrasesBound) {
    document.addEventListener("keydown", onKeydown, true);   // capture: vóór de app
    window.__miraPhrasesBound = true;
  }
  window.MiraPhrases = { list: phrases, expand: function (k) { return phrases()[String(k).toLowerCase().replace(/^\$/, "")]; } };
})();
/* 7) Instellingenpaneel (window.MiraSettings.open) */
/* Mira Infused - instellingenpaneel in het dossier (Shadow DOM, CGM-CSS-vrij).
 * Geopend via window.MiraSettings.open() (de snelbalk roept dit via CDP aan als er een
 * dossier-browser open staat). Slaat op in localStorage 'miraSettings':
 *   { iconMode:'none'|'headers'|'all', favAlways:bool, phrases:{trigger:tekst} }
 * Menu-iconen worden meteen opnieuw toegepast via window.MiraInfused.decorate().
 */
(function () {
  "use strict";
  var KEY = "miraSettings";
  var BRIDGE = "http://127.0.0.1:8765";

  function readSettings() {
    var s = { iconMode: "none", favAlways: true, phrases: {} };
    try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw);
      if (o && typeof o === "object") {
        if (o.iconMode === "none" || o.iconMode === "headers" || o.iconMode === "all") s.iconMode = o.iconMode;
        if (typeof o.favAlways === "boolean") s.favAlways = o.favAlways;
        if (o.phrases && typeof o.phrases === "object") s.phrases = o.phrases;
      } } } catch (e) {}
    return s;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var CSS =
    ":host{position:fixed !important;inset:0 !important;z-index:2147483647 !important}" +
    "*{box-sizing:border-box;font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    ".overlay{position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}" +
    ".box{background:#fff;max-width:620px;width:94vw;max-height:88vh;overflow:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4)}" +
    ".head{background:#123a5e;color:#eaf2fb;padding:11px 16px;border-radius:10px 10px 0 0;font-weight:600;font-size:14px}" +
    ".body{padding:14px 16px}" +
    "h3{margin:0 0 8px;font-size:13px;color:#123a5e}" +
    ".sec{margin-bottom:18px}" +
    ".opt{display:flex;align-items:center;gap:8px;padding:4px 0;font-size:13px;color:#1b2733;cursor:pointer}" +
    ".opt input{width:16px;height:16px;margin:0;accent-color:#1c5285}" +
    ".hint{color:#5a6b7b;font-size:11px;margin:2px 0 0 24px}" +
    ".divider{height:1px;background:#e4ebf2;margin:14px 0}" +
    ".prow{display:flex;gap:8px;align-items:flex-start;margin-bottom:8px}" +
    ".prow .trig{width:92px;flex:none;font:13px 'Segoe UI';border:1px solid #cdd8e3;border-radius:6px;padding:6px 8px;color:#123a5e;font-weight:600}" +
    ".prow textarea{flex:1;min-height:40px;font:13px/1.4 'Segoe UI';border:1px solid #cdd8e3;border-radius:6px;padding:6px 8px;resize:vertical;color:#1b2733}" +
    ".prow .del{flex:none;border:1px solid #cdd8e3;background:#f6f8fb;border-radius:6px;width:30px;cursor:pointer;color:#7a2e3a;font-size:15px}" +
    ".prow .del:hover{background:#f0d7dc}" +
    "input:focus,textarea:focus{outline:none;border-color:#1c5285;box-shadow:0 0 0 2px rgba(28,82,133,.15)}" +
    ".addbtn{border:1px dashed #9bb0c6;background:#fff;color:#2c4868;border-radius:6px;padding:6px 12px;cursor:pointer;font:13px 'Segoe UI'}" +
    ".addbtn:hover{background:#eef3f8}" +
    ".foot{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}" +
    ".btn{padding:8px 16px;border-radius:6px;cursor:pointer;font:13px 'Segoe UI';font-weight:600}" +
    ".cancel{background:#eef2f6;border:1.5px solid #9bb0c6;color:#2c4868}" +
    ".cancel:hover{background:#e0e7ef}" +
    ".ok{background:#1c5285;border:1.5px solid #1c5285;color:#fff}" +
    ".ok:hover{background:#17446e}";

  function close() { var m = document.getElementById("mira-settings-modal"); if (m) m.remove(); }

  function phraseRowHtml(trig, text) {
    return '<div class="prow"><input class="trig" placeholder="$trigger" value="' + esc(trig) + '">' +
      '<textarea>' + esc(text) + '</textarea>' +
      '<button class="del" title="Verwijderen" type="button">×</button></div>';
  }

  function open() {
    close();
    var st = readSettings();
    var curPhrases = {};
    try { if (window.MiraPhrases && window.MiraPhrases.list) curPhrases = window.MiraPhrases.list(); } catch (e) {}
    if (st.phrases && Object.keys(st.phrases).length) curPhrases = st.phrases;   // eigen set wint in de editor
    var rows = Object.keys(curPhrases).map(function (k) { return phraseRowHtml(k, curPhrases[k]); }).join("");

    var ov = document.createElement("div");
    ov.id = "mira-settings-modal";
    var sh = ov.attachShadow ? ov.attachShadow({ mode: "open" }) : ov;
    function chk(v) { return st.iconMode === v ? " checked" : ""; }
    sh.innerHTML = "<style>" + CSS + "</style>" +
      '<div class="overlay"><div class="box">' +
      '<div class="head">CGM Infused - instellingen</div>' +
      '<div class="body">' +
        '<div class="sec"><h3>Menu-iconen</h3>' +
          '<label class="opt"><input type="radio" name="im" value="none"' + chk("none") + '> Alleen favorieten</label>' +
          '<div class="hint">De items in de native Favorieten-sectie.</div>' +
          '<label class="opt"><input type="radio" name="im" value="headers"' + chk("headers") + '> Alleen hoofdmenu-items (koppen)</label>' +
          '<label class="opt"><input type="radio" name="im" value="all"' + chk("all") + '> Alle items (koppen + submenu)</label>' +
          '<label class="opt" style="margin-top:8px"><input type="checkbox" id="favchk"' + (st.favAlways ? " checked" : "") + '> Favorieten altijd met icoon</label>' +
        '</div>' +
        '<div class="divider"></div>' +
        '<div class="sec"><h3>Smart phrases</h3>' +
          '<div style="color:#5a6b7b;font-size:11px;margin:0 0 8px">Typ de trigger (bijv. $buik) + spatie/enter in een dossierveld; dat wordt de tekst.</div>' +
          '<div id="plist">' + rows + '</div>' +
          '<button class="addbtn" id="padd" type="button">+ Frase toevoegen</button>' +
        '</div>' +
        '<div class="divider"></div>' +
        '<div class="sec"><h3>Dit werkstation</h3>' +
          '<label class="opt" style="gap:6px">Wie ben ik (uitloop): ' +
            '<select id="wiesel" style="height:30px;border:1px solid #cdd8e3;border-radius:6px;padding:3px 6px;font:13px \'Segoe UI\';color:#1b2733"><option value="">(laden…)</option></select></label>' +
          '<div class="hint">Voor wie jij standaard de uitloop in de balk ziet en zet.</div>' +
          '<div style="margin-top:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<button class="addbtn" id="updbtn" type="button">Controleer op updates</button>' +
            '<span id="updmsg" style="font-size:12px;color:#5a6b7b"></span></div>' +
        '</div>' +
        '<div class="foot"><button class="btn cancel" id="scancel" type="button">Annuleren</button>' +
        '<button class="btn ok" id="ssave" type="button">Opslaan</button></div>' +
      '</div></div></div>';

    var overlay = sh.querySelector(".overlay");
    if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    sh.querySelector("#padd").addEventListener("click", function () {
      var d = document.createElement("div"); d.innerHTML = phraseRowHtml("", "");
      sh.querySelector("#plist").appendChild(d.firstChild);
    });
    sh.querySelector("#plist").addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".del"); if (b) b.closest(".prow").remove();
    });
    sh.querySelector("#scancel").addEventListener("click", close);
    sh.querySelector("#ssave").addEventListener("click", function () {
      var mode = "none"; var mr = sh.querySelector('input[name="im"]:checked'); if (mr) mode = mr.value;
      var favAlways = !!sh.querySelector("#favchk").checked;
      var phrases = {};
      sh.querySelectorAll(".prow").forEach(function (row) {
        var t = (row.querySelector(".trig").value || "").trim().toLowerCase().replace(/^\$/, "");
        var v = (row.querySelector("textarea").value || "").trim();
        if (t && v) phrases[t] = v;
      });
      try { localStorage.setItem(KEY, JSON.stringify({ iconMode: mode, favAlways: favAlways, phrases: phrases })); } catch (e) {}
      try { if (window.MiraInfused && window.MiraInfused.decorate) window.MiraInfused.decorate(document); } catch (e) {}
      close();
    });

    // --- Dit werkstation: wie-ben-ik + updatecheck (via de lokale brug, net als de overige relais) ---
    var sel = sh.querySelector("#wiesel");
    if (sel) {
      fetch(BRIDGE + "/wie").then(function (r) { return r.json(); }).then(function (w) {
        if (!w || !w.personen || !w.personen.length) { sel.innerHTML = '<option value="">(geen lijst)</option>'; return; }
        sel.innerHTML = w.personen.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === w.huidig ? " selected" : "") + ">" + esc(p.label) + "</option>"; }).join("");
      }).catch(function () { sel.innerHTML = '<option value="">(balk niet bereikbaar)</option>'; });
      sel.addEventListener("change", function () {
        fetch(BRIDGE + "/wie-set", { method: "POST", body: JSON.stringify({ id: sel.value }) }).catch(function () {});
      });
    }
    var ub = sh.querySelector("#updbtn"), um = sh.querySelector("#updmsg");
    if (ub) ub.addEventListener("click", function () {
      if (um) um.textContent = "Bezig met controleren…";
      fetch(BRIDGE + "/checkupdate", { method: "POST", body: "{}" }).catch(function () { if (um) um.textContent = "Balk niet bereikbaar."; });
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        fetch(BRIDGE + "/updresult").then(function (r) { return r.json(); }).then(function (res) {
          if (res && res.state) {
            clearInterval(iv);
            if (res.state === "available") { if (um) um.textContent = "Update " + res.online + " beschikbaar — klik 'Bijwerken' in de balk."; }
            else if (res.state === "current") { if (um) um.textContent = "Je hebt de nieuwste versie (" + res.installed + ")."; }
            else { if (um) um.textContent = "Controle mislukt — probeer het later opnieuw."; }
          }
        }).catch(function () {});
        if (tries >= 20) { clearInterval(iv); if (um && /Bezig/.test(um.textContent)) um.textContent = "Geen antwoord van de balk."; }
      }, 500);
    });
    document.body.appendChild(ov);
  }

  window.MiraSettings = { open: open };
})();
