// "How it works" cards: short teaching notes shown beside a selected device (2D inspector and 3D bench).
// Text reviewed from the draft document "RelayLab · การ์ดหลักการทำงานอุปกรณ์".
// Every card lists the references its facts were checked against (manufacturer guides, standards
// summaries, open textbooks). Keep `sources` in step when a card's text changes.

// Reference list, shared between cards: [label, url].
const S = {
  seButtons: [
    'Schneider Electric FAQ · สีปุ่มกดตาม IEC 60204-1:2021',
    'https://www.se.com/uk/en/faqs/FA28043/',
  ],
  abbPilot: [
    'ABB Training Manual · Pilot Devices 101',
    'https://library.e.abb.com/public/3353c204b10b3c12852575d200666f58/1SXU150185X0201.pdf',
  ],
  siemensAux: [
    'Siemens SIRIUS 3RT2 manual · เลขขั้วหน้าสัมผัสช่วย (sequence/function number)',
    'https://cache.industry.siemens.com/dl/files/557/60306557/att_111612/v1/manual_contactors_3RT2_en-US.pdf',
  ],
  seContactor: [
    'Schneider Electric · Contactor types, uses and working principle',
    'https://eshop.se.com/in/blog/post/contactor-types-uses-and-working-principle.html',
  ],
  otbStarter: [
    'Basic Motor Control (BCcampus) · Magnetic motor starters',
    'https://opentextbc.ca/basicmotorcontrol/chapter/magnetic-motor-starters/',
  ],
  omronTimer: [
    'OMRON Technical Guide · Timers',
    'https://www.ia.omron.com/support/guide/19/introduction.html',
  ],
  omronTimerCls: [
    'OMRON Technical Guide · Classifications of timers (ON-delay, OFF-delay, flicker)',
    'https://www.ia.omron.com/support/guide/13/classifications.html',
  ],
  rsTimer: [
    'RS PRO datasheet · Multifunction time relay (ขั้ว 15-16-18, A1-A2)',
    'https://docs.rs-online.com/285b/A700000013708286.pdf',
  ],
  abbTimerBlock: [
    'ABB TEF4 · หน้าสัมผัสหน่วงเวลา 55-56 (NC) และ 67-68 (NO)',
    'https://library.e.abb.com/public/485c77c5d14918ebc1257a4600437251/1SBC101026M6801.pdf',
  ],
  seLRD: [
    'Schneider Electric · TeSys LRD thermal overload relay, class 10A',
    'https://www.se.com/il/en/product/LRD143/tesys-lrd-thermal-overload-relays-7-10-a-class-10a',
  ],
  seLRDset: [
    'Schneider Electric FAQ · ตั้ง Ir เท่ากระแสพิกัดบนป้ายมอเตอร์ และคลาสการทริป',
    'https://www.se.com/ie/en/faqs/FA22893/',
  ],
  abbOlr: [
    'ABB · Manual motor starter guide (เวลาทริป Class 10A ที่ 7.2 เท่า, IEC 60947-4-1)',
    'https://library.e.abb.com/public/8c72ab678c04428e84b39527cb5db90d/2CDC131060M0202_revC_Manual%20motor%20starter%20Guide_03%202021.pdf',
  ],
  siemensOlr: [
    'Siemens SIRIUS 3RU manual · หน้าสัมผัส 95-96, 97-98 และการรีเซ็ต',
    'https://support.industry.siemens.com/dl/files/164/60298164/att_893715/v4/manual_SIRIUS_overload_relay_3RU_3RB_en-US.pdf',
  ],
  abbMcb: [
    'ABB · What you need to know about MCB trip curves',
    'https://library.e.abb.com/public/b5acf03b2a1f42e3b08ed2fc27672c30/What%20you%20need%20to%20know%20about%20MCB%20trip%20curves.pdf',
  ],
  seMcb: [
    'Schneider Electric FAQ · เส้นโค้ง B, C, D ของ Acti9',
    'https://www.se.com/au/en/faqs/FA290880/',
  ],
  seMcbTime: [
    'Schneider Electric FAQ · กระแสทริป 1.13 / 1.45 × In และเวลา 1 ชั่วโมงตาม IEC 60898-1',
    'https://www.se.com/th/en/faqs/FA369327/',
  ],
  seSelectivity: [
    'Schneider Electric · Selectivity guide (ตัวที่อยู่เหนือจุดลัดติดกันตัดตัวเดียว)',
    'https://download.schneider-electric.com/doc/LVPED318033EN/LVPED318033EN.pdf',
  ],
  seStarDelta: [
    'Schneider Electric TeSys Giga guide · สตาร์–เดลตาต้องมีอินเตอร์ล็อกทั้งทางกลและทางไฟฟ้า',
    'https://www.productinfo.schneider-electric.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/English/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_0000447511.xml/$/PanGu_3ContactorStar-Delta_0000449442',
  ],
  siuMotor: [
    'Southern Illinois University · Induction motor (synchronous speed, slip)',
    'https://www.engr.siu.edu/staff2/spezia/Web332b/Lecture%20Notes/Lesson%2012a_et332b.pdf',
  ],
  isuMotor: [
    'Iowa State University EE 303 · Electric machines (rotating magnetic field)',
    'https://wzy.ece.iastate.edu/Courses/EE303/7_Electric_Machines.pdf',
  ],
  jcbMotor: [
    'J.C. Bose UST · Rotating field and reversal (swap two supply terminals)',
    'https://jcboseust.ac.in/assets/electrical/images/notes/bee_unit4_lecture1.pdf',
  ],
  bcSwitching: [
    'Basic Lighting for Electricians (BCcampus) · Three and four-way switching',
    'https://pressbooks.bccampus.ca/lightingforelectricians/chapter/three-and-four-way-switching/',
  ],
  bcSpdt: [
    'Basic Lighting for Electricians (BCcampus) · 4-way switch (4 ขั้ว, traveller)',
    'https://pressbooks.bccampus.ca/lightingforelectricians/chapter/double-pole-double-throw-dpdt-a-k-a-the-4-way-switch/',
  ],
  bcSingle: [
    'Basic Lighting for Electricians (BCcampus) · Single-pole switching (ตัดสาย L ไม่ใช่ N)',
    'https://pressbooks.bccampus.ca/basiclightingforelectricianslevel2/chapter/single-pole-switching/',
  ],
  seColours: [
    'Schneider Electric ประเทศไทย · สีสายไฟตาม มอก. 11-2553',
    'https://www.se.com/th/th/faqs/FA283236/',
  ],
  eigRcd: [
    'Electrical Installation Guide · Additional protection: high-sensitivity RCDs',
    'https://www.electrical-installation.org/enwiki/Additional_protection:_High_sensitivity_RCDs',
  ],
  omronLimit: [
    'OMRON · Technical Explanation for Limit Switches',
    'https://www.ia.omron.com/data_pdf/guide/30/limitswitch_apparatus_tg_e_3_2.pdf',
  ],
  omronD4B: [
    'OMRON D4B-N datasheet · ขั้ว 11-12 / 13-14 ตาม EN 50013 และ direct opening',
    'https://files.omron.eu/downloads/latest/datasheet/en/y106_d4b-_n_safety_limit_switch_datasheet_en.pdf',
  ],
  abbSelector: [
    'ABB · Pilot devices catalog (selector switches 2/3 position, maintained/spring return)',
    'https://library.e.abb.com/public/7fdac33a6e614d4b8d0da3f1328dc2f5/1SFC151005C0201_RevC_PilotDevices.pdf',
  ],
  otbLvr: [
    'Basic Motor Control (BCcampus) · Low-voltage release vs protection (2 สาย / 3 สาย)',
    'https://opentextbc.ca/basicmotorcontrol/chapter/lvr-lvp/',
  ],
  eigSwitching: [
    'Electrical Installation Guide · Elementary switching devices (fuse gG/aM)',
    'https://www.electrical-installation.org/enwiki/Elementary_switching_devices',
  ],
  seFuseCarrier: [
    'Schneider Electric FAQ · STI fuse carriers (ตัดตอนได้ ห้ามใช้เป็นสวิตช์; gG / aM)',
    'https://www.se.com/th/en/faqs/FA281206/',
  ],
  abbHandbook: [
    'ABB Electrical installation handbook · การตัด–ต่อสายนิวทรัล',
    'https://library.e.abb.com/public/e7db50d2e351a1e6c125704b00296284/1SDC010001D0203.pdf',
  ],
  seMpcb: [
    'Schneider Electric · Motor protection circuit-breakers (thermal-magnetic / magnetic only)',
    'https://www.se.com/be/en/product-subcategory/38342932-motor-protection-circuitbreakers/',
  ],
  seGV2: [
    'Schneider Electric · TeSys GV2ME07 (thermal-magnetic, magnetic 13 × In)',
    'https://www.se.com/mk/en/product/GV2ME07/motor-circuit-breaker-tesys-deca-3p-1-6-to-2-5a-thermal-magnetic-screw-clamp-terminals-button-control/',
  ],
  abbRcd: [
    'ABB Technical Guide · Protection against earth faults with RCDs',
    'https://library.e.abb.com/public/9f0e99de3bc740288bc41ab95667f72f/RCD%20Technical%20Guide%20EN.pdf',
  ],
  cdcGfci: [
    'CDC/NIOSH 2009-113 · เครื่องตัดไฟรั่วไม่ป้องกันเมื่อแตะ L กับ N พร้อมกัน',
    'https://www.cdc.gov/niosh/docs/2009-113/pdfs/2009-113.pdf',
  ],
  seRM17: [
    'Schneider Electric · Harmony RM17T phase control relays',
    'https://www.productinfo.schneider-electric.com/nadigest/5c51d645347bdf0001f1f280/Master/17723_MAIN%20(bookmap)_0000064354.xml/$/_17723033_Heading2_3',
  ],
  rm17Sheet: [
    'Schneider Electric · RM17TG20 product data sheet',
    'https://assets.cef.co.uk/downloads/pdg/schneider_rm17tg20_datasheet/schneider_rm17tg20_datasheet.pdf',
  ],
  aacThreePhase: [
    'All About Circuits · Three-phase power systems',
    'https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-power-systems/',
  ],
  aacYDelta: [
    'All About Circuits · Three-phase Y and delta (V_line = √3 × V_phase)',
    'https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/',
  ],
  omronPsu: [
    'OMRON Technical Guide · Power supplies (switch-mode)',
    'https://www.ia.omron.com/support/guide/22/introduction.html',
  ],
  omronSurge: [
    'OMRON FAQ · Surge countermeasures for relay coils',
    'https://components.omron.com/eu-en/faq/relays/FAQE10041',
  ],
  omronCoilSurge: [
    'OMRON · Safety precautions for relays (diode, varistor, CR)',
    'https://components.omron.com/system/files/2026-03/ds_related_pdf/K337-E1.pdf',
  ],
  ascoSolenoid: [
    'Emerson ASCO · Solenoid valve technology',
    'https://emerson.com/en-gb/automation/solenoids-pneumatics/asco/solenoid-valve-technology',
  ],
  parkerSolenoid: [
    'Parker Sporlan Bulletin 30-10 · Solenoid valves (NC / NO)',
    'https://www.parker.com/content/dam/Parker-com/Literature/Sporlan/Sporlan-pdf-files/Sporlan-pdf-030/30-10-Solenoid-Valves.pdf',
  ],
  seImpulse: [
    'Magnecraft (Schneider Electric) · Latching, sequence and impulse relays',
    'https://www.farnell.com/datasheets/709626.pdf',
  ],
  abbLatching: [
    'ABB · E290 latching relay (ปุ่มกดหลายจุด พัลส์พลิกหน้าสัมผัส)',
    'https://new.abb.com/products/en/2TAZ322000R2051',
  ],
  omronCounter: [
    'OMRON · Technical Explanation for Counters (preset, total)',
    'https://www.ia.omron.com/data_pdf/guide/11/counter_tg_e_1_1.pdf',
  ],
  omronCounterPdf: [
    'OMRON H7CC datasheet · ไม่นับระหว่างรีเซ็ต เอาต์พุตดับเมื่อรีเซ็ต',
    'https://www.ia.omron.com/data_pdf/cat/h7cc_m094-e1_2_12.pdf?id=3810',
  ],
  phoenixTB: [
    'Phoenix Contact · Terminal blocks (CLIPLINE, bridge)',
    'https://www.phoenixcontact.com/en-pc/products/terminal-blocks',
  ],
  phoenixTBKinds: [
    'Phoenix Contact · Feed-through, fuse and ground terminal blocks',
    'https://www.phoenixcontact.com/online/portal/us?urile=wcm:path:/usen/web/main/products/subcategory_pages/Screw_connection_P-15-01/db7ba1fe-06e4-4673-b3bc-35cc7888a22a',
  ],
  fluke101: [
    'Fluke · Fluke 101 data sheet (CAT III 600 V)',
    'https://media.fluke.com/f7ce60ca-d743-48c0-a8fc-b10600683bc5_original%20file.pdf',
  ],
  fluke101Man: ['Fluke 101 Users Manual', 'https://assets.fluke.com/manuals/101_____umeng0100.pdf'],
  cuiBuzzer: [
    'CUI Devices · Buzzer basics: technologies, tones and drive circuits',
    'https://www.mouser.com/catalog/additional/CUI_buzzer_basics_mouser.pdf',
  ],
  msuSingle: [
    'Michigan State University Tech Note 313 · Single-phase motor types',
    'https://www.maec.msu.edu/application/files/1116/4555/7425/Tech_Note_313_Single_Phase_Motors.pdf',
  ],
  mmaSingle: [
    'Massachusetts Maritime Academy · Single phase motors review',
    'https://weh.maritime.edu/EN-3111/images/SinglePhaseMotorReview.pdf',
  ],
  msuDC: [
    'Michigan State University Tech Note 318 · DC motors (การกลับทาง, universal motor)',
    'https://www.maec.msu.edu/application/files/2316/4555/7426/Tech_Note_318_DC_Motors.pdf',
  ],
  njitDC: [
    'NJIT Lecture 15 · DC motor principles (commutator)',
    'https://web.njit.edu/~joelsd/electronicsnew/Classnotes/Lecture%2015.pdf',
  ],
  openstaxHeat: [
    'OpenStax Physics · 19.4 Electric power (P = V²/R)',
    'https://openstax.org/books/physics/pages/19-4-electric-power',
  ],
  openstaxPower: [
    'OpenStax University Physics 2 · Electrical energy and power',
    'https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power',
  ],
  abbLiftMag: [
    'ABB DCS800 · Supply for electric lifting magnets (mains/battery)',
    'https://library.e.abb.com/public/8b7200abb602ce2cc1257dee005835eb/3ADW000430R0201%20DCS800%20Lift%20Magnet%20Supply%20e%20b.pdf',
  ],
  belimoTF: [
    'Belimo TF230-S · Spring-return damper actuator (auxiliary switch)',
    'https://www.belimo.com/mam/general-documents/datasheets/en-gb/belimo_TF230-S_datasheet_en-gb.pdf',
  ],
  omronPhoto: [
    'OMRON Technical Guide · Photoelectric sensors',
    'https://www.ia.omron.com/support/guide/43/introduction.html',
  ],
  omronPhotoTerms: [
    'OMRON · Photoelectric sensor terms (Light-ON / Dark-ON)',
    'https://www.ia.omron.com/support/guide/43/explanation_of_terms.html',
  ],
  omronProx: [
    'OMRON · Precautions for proximity sensors (อะลูมิเนียมระยะสั้นลง)',
    'https://www.ia.omron.com/product/cautions/41/safety_precautions.html',
  ],
  omronProxGuide: [
    'OMRON Technical Guide · Proximity sensors (eddy current, ทนน้ำมันและฝุ่น)',
    'https://www.ia.omron.com/support/guide/41/introduction.html',
  ],
  omronEddy: [
    'OMRON Technical Guide · Displacement sensors (โลหะเข้าใกล้ แอมพลิจูดการสั่นลดลง)',
    'https://www.ia.omron.com/support/guide/56/introduction.html',
  ],
  apgFloat: [
    'APG Sensors · Normally open vs normally closed float switch',
    'https://apgsensors.com/open-vs-closed-float-switch-configuration-guide/',
  ],
  otbSump: [
    'Basic Motor Control (BCcampus) · Sump-pump circuit',
    'https://opentextbc.ca/basicmotorcontrol/chapter/sump-pump-circuit/',
  ],
  otbFlow: [
    'BCcampus Plumbing · Describe switches (flow switch, pressure switch)',
    'https://opentextbc.ca/plumbing3f/chapter/describe-switches/',
  ],
  jciFlow: [
    'Johnson Controls · F61 flow switch installation (paddle)',
    'https://iportal2.schneider-electric.com/Contents/docs/F61%20Installation%20Instructions.pdf',
  ],
  danfossKP: [
    'Danfoss · Pressure switches and thermostats type KP (data sheet)',
    'https://assets.danfoss.com/documents/latest/162335/AI209986438809en-000602.pdf',
  ],
  danfossKP2: [
    'Danfoss · KP and KPI (cut-in, cut-out, differential, KP 44 dry-run)',
    'https://assets.danfoss.com/documents/latest/465164/AI000086439001en-001101.pdf',
  ],
  ietCU: [
    'IET · Consumer units (เมนสวิตช์เป็นตัวตัดตอน ไม่ป้องกันกระแสเกิน)',
    'https://electrical.theiet.org/media/2206/consumer-units.pdf',
  ],
  eigResidential: [
    'Electrical Installation Guide · Residential distribution board components',
    'https://www.electrical-installation.org/enwiki/Residential_electrical_installation_-_Distribution_boards_components',
  ],
  bcBallast: [
    'Basic Lighting for Electricians (BCcampus) · Pre-heat ballast',
    'https://pressbooks.bccampus.ca/basiclightingforelectricianslevel2/chapter/pre-heat-ballast/',
  ],
  hyperFluor: [
    'HyperPhysics (Georgia State Univ.) · Fluorescent lighting',
    'http://hyperphysics.phy-astr.gsu.edu/hbase/electric/lighting.html',
  ],
  lucyPhoto: [
    'Lucy Zodion · Street lighting controls technical guide (switching ratio, lux)',
    'https://www.lucyzodion.com/app/uploads/2024/08/Photocell-Tech-Tool-Kit-Updated-24.pdf',
  ],
  lutronDim: [
    'Lutron · Controlling LEDs white paper (forward / reverse phase)',
    'https://assets.lutron.com/a/documents/367-2035_led_white_paper.pdf',
  ],
  doeDim: [
    'U.S. DOE GATEWAY / PNNL-22945 · Dimming LEDs with phase-cut dimmers',
    'https://www.pnnl.gov/main/publications/external/technical_reports/pnnl-22945.pdf',
  ],
  accuKwh: [
    'Accuenergy · Kilowatt-hour (kWh) metering',
    'https://www.accuenergy.com/application-solutions/kilowatt-hour-kwh-metering/',
  ],
  eiaKwh: [
    'U.S. EIA · Measuring electricity (kW และ kWh)',
    'https://www.eia.gov/energyexplained/electricity/measuring-electricity.php',
  ],
  govukEm: [
    'GOV.UK · Fire safety risk assessment (maintained / non-maintained)',
    'https://www.gov.uk/government/publications/fire-safety-risk-assessment-sleeping-accommodation/fire-safety-risk-assessment-sleeping-accommodation-accessible',
  ],
  abbTrafo: [
    'ABB · Single-phase control, safety and isolation transformers (IEC 61558-2-2)',
    'https://library.e.abb.com/public/1bf3409aade003c5c1257a9f003800e3/2CSC446005B0202.pdf',
  ],
  eatonSTI: [
    'Eaton · Control, isolation and safety transformers (IEC/EN 61558-2-2)',
    'https://www.eaton.com/content/dam/eaton/products/industrialcontrols-drives-automation-sensors/power-supplies-and-transformers/control-power-transformers/marketing-assets/eaton-transformers-brochure-br009002en-en-us.pdf',
  ],
  seVS: [
    'Schneider Electric · Harmony K voltmeter cam switch K10F027MCH, 7 positions',
    'https://www.se.com/ww/en/product/K10F027MCH/complete-cam-switch-harmony-kvoltmeter-switch-30-x-30mm-3l-and-3ln-with-off-position-45-degree-angle-10a-for-16-or-22mm/',
  ],
  rayleighVS: [
    'Rayleigh Instruments · Voltmeter selector switch 7 positions',
    'https://www.rayleigh.com/yh-5-3-voltmeter-selector-switch-with-7-positions.html',
  ],
  seCTopen: [
    'Schneider Electric FAQ · CT shorting blocks and open-circuit hazard',
    'https://www.se.com/us/en/faqs/FA125574/',
  ],
  seCTinst: [
    'Schneider Electric FAQ · CT installation, polarity and safe handling',
    'https://www.se.com/us/en/faqs/FA219147/',
  ],
  seCTprinciple: [
    'Schneider Electric · Types and working principles of current transformers',
    'https://eshop.se.com/in/blog/post/understanding-the-types-and-working-principles-of-current-transformers.html',
  ],
  seIH: [
    'Schneider Electric · Acti9 IH 24 h mechanical time switch (ช่วงละ 15 นาที)',
    'https://www.se.com/nz/en/product/15335/acti9-ih-mechanical-time-switch-24-h-without-memory/',
  ],
  hagerTimer: [
    'Hager · Analogue timers (24 h, 15 นาที, แนะนำใช้ร่วมกับคอนแทคเตอร์)',
    'https://assets.hager.com/step-content/P/HA_70595506/Document/std.lang.all/Hager_Analogue%20Timers%20Flyer.pdf',
  ],
  wattPIR: [
    'Legrand Wattstopper · Passive infrared sensor technology',
    'https://www.legrand.us/wattstopper/tech-bulletins/passive-infrared-sensor-technology',
  ],
  levitonPIR: [
    'Leviton · PIR ceiling occupancy sensor OSC04/OSC15 (dual element, Fresnel lens)',
    'https://leviton.com/content/dam/leviton/lighting-controls/controls/product_documents/product_specification/Passive-Infrared-Ceiling-Occupancy-Sensor-OSC04-OSC15-English-Data-Sheet1.pdf',
  ],
  eigSPD: [
    'Electrical Installation Guide · The Surge Protection Device (SPD)',
    'https://www.electrical-installation.org/enwiki/The_Surge_Protection_Device_(SPD)',
  ],
  seSPD: [
    'Schneider Electric FAQ · What is an SPD and how does it work?',
    'https://www.se.com/be/en/faqs/FAQ000268561',
  ],
  abbSPD: [
    'ABB OVR · Practical guide for the protection against surges',
    'https://library.e.abb.com/public/093a6f68420f5768c1257cbe002e740e/1TXH000309C0201_OVR%20practical%20guide.pdf',
  ],
  ietTT: [
    'IET Wiring Matters · TT earthing considerations',
    'https://electrical.theiet.org/wiring-matters/years/2021/87-september-2021/tt-earthing-considerations/',
  ],
  meaEarth: [
    'การไฟฟ้านครหลวง (MEA) · วิธีติดตั้งระบบสายดินที่ถูกต้อง',
    'https://testmeaor.mea.or.th/content/detail/123/310/217',
  ],
  diwEarth: [
    'กรมโรงงานอุตสาหกรรม · คู่มือความปลอดภัยระบบไฟฟ้า หัวข้อ 2.4 การต่อลงดิน',
    'https://www.diw.go.th/safety/wp-content/uploads/2021/07/electrical_systemV.63.pdf',
  ],
  eigTN: [
    'Electrical Installation Guide · TN system, principle (fault current path)',
    'https://www.electrical-installation.org/enwiki/TN_system_-_Principle',
  ],
  eigTT: [
    'Electrical Installation Guide · Characteristics of TT, TN and IT systems',
    'https://www.electrical-installation.org/enwiki/Characteristics_of_TT,_TN_and_IT_systems',
  ],
  ietRod: [
    'IET Wiring Matters 40 · Earthing (ชนิดหลักดิน ความต้านทานจำเพาะของดิน การวัด)',
    'https://electrical.theiet.org/media/1549/earthing.pdf',
  ],
  abbEstop: [
    'ABB Training Guide No. 2 · Emergency stops (ISO 13850, IEC 60947-5-5)',
    'https://library.e.abb.com/public/e32f367d17642f29852575d20068205e/1SXU150186X0201.pdf',
  ],
  omronEstop: [
    'OMRON FAQ · Emergency stop vs general-purpose push button',
    'https://www.ia.omron.com/support/faq/answer/60/faq02455/',
  ],
  iaeiStarters: [
    'IAEI Magazine · Standard motor control circuits',
    'https://iaeimagazine.org/2012/july2012/standard-motor-control-circuits/',
  ],
  eepStarDelta: [
    'Electrical Engineering Portal · Star-delta motor starter (1/3 ของกระแสและแรงบิด)',
    'https://electrical-engineering-portal.com/star-delta-motor-starter',
  ],
  eepDahlander: [
    'Electrical Engineering Portal · Pole-changing (Dahlander) motor circuits',
    'https://electrical-engineering-portal.com/main-auxiliary-circuit-diagrams-switching-pole-changing-three-phase-motors',
  ],
  sevaDahlander: [
    'SEVA-tec · How the Dahlander connection works (Δ / YY)',
    'https://www.seva-tec.de/en/blogs/1-1-0-electric-motors-technology/1-1-11-how-does-the-dahlander-connection-work-in-a-pole-changing-motor',
  ],
  sevaTwoSpeed: [
    'SEVA-tec · Pole-changing motors (Dahlander และแบบขดลวดแยก)',
    'https://www.seva-tec.de/en/faq/detail/groupid/7/id/170',
  ],
  ltWires: [
    'LibreTexts (Kuphaldt) · Wires and connections in schematics',
    'https://workforce.libretexts.org/Bookshelves/Electronics_Technology/Electric_Circuits_V_-_References_(Kuphaldt)/09%3A_Circuit_Schematic_Symbols/9.01%3A_Wires_and_Connections',
  ],
  otbNumbering: [
    'Basic Motor Control (BCcampus) · Schematic to wiring diagram, wire numbering',
    'https://opentextbc.ca/basicmotorcontrol/chapter/schematic-to-wiring/',
  ],
};

const guides = {
  button: {
    title: 'ปุ่มกด (Push Button) NO / NC',
    what: 'สวิตช์ที่ทำงานเฉพาะตอนกด ปล่อยมือแล้วสปริงดันกลับตำแหน่งเดิม (momentary) ใช้สั่งเริ่มและหยุดในวงจรควบคุม',
    how: [
      'ปุ่ม NO (Normally Open) ปกติหน้าสัมผัสเปิด กดแล้วต่อวงจร ใช้เป็นปุ่ม START',
      'ปุ่ม NC (Normally Closed) ปกติหน้าสัมผัสปิด กดแล้วตัดวงจร ใช้เป็นปุ่ม STOP',
      'ปล่อยมือ สปริงดันหน้าสัมผัสกลับสถานะปกติทันที',
    ],
    ordered: true,
    terminals:
      'เลขขั้วมี 2 หลัก หลักหน่วยบอกชนิด: 1–2 = NC, 3–4 = NO หลักสิบเป็นลำดับชุด เช่น NO ชุดแรก 13–14 และ NC ชุดที่สอง 21–22',
    extra: [
      [
        'สีปุ่ม (IEC 60204-1:2021)',
        'START/ON ควรเป็นสีขาว (ใช้เทา ดำ หรือเขียวได้ ห้ามใช้แดง) · STOP/OFF ควรเป็นสีดำ (ใช้เทาหรือขาวได้ ห้ามใช้เขียว ใช้แดงได้แต่ไม่ควรติดใกล้ปุ่มหยุดฉุกเฉิน) · E-Stop ต้องเป็นปุ่มแดงบนพื้นเหลือง หลายตู้ในงานสอนยังใช้ START เขียว STOP แดงตามแบบเก่า',
      ],
    ],
    mistakes: ['ใช้ปุ่ม NO เป็นปุ่ม STOP ทำให้กดหยุดแล้วไม่มีผล', 'ต่อปุ่ม STOP ขนานแทนต่ออนุกรม'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด Start/Stop กด S1 ค้างไว้แล้วปล่อย สังเกตว่าหลอดยังติดอยู่เพราะอะไร',
    sources: [S.seButtons, S.abbPilot, S.siemensAux],
  },
  contactor: {
    title: 'คอนแทคเตอร์ (Contactor) · หน้าสัมผัสหลัก',
    what: 'สวิตช์ที่สั่งด้วยไฟฟ้า ใช้กระแสเล็กในวงจรควบคุมไปเปิด–ปิดกระแสใหญ่ในวงจรกำลัง เช่น มอเตอร์ รีเลย์ควบคุมทำงานแบบเดียวกันแต่มีแค่หน้าสัมผัสขนาดเล็ก',
    how: [
      'จ่ายไฟเข้าคอยล์ที่ขั้ว A1–A2 เกิดสนามแม่เหล็กในแกนเหล็ก',
      'แรงแม่เหล็กดึงแกนเหล็กเคลื่อนที่ (armature) ชนะแรงสปริง',
      'หน้าสัมผัสทุกชุดเปลี่ยนสถานะพร้อมกัน: NO ต่อ, NC ตัด',
      'ตัดไฟคอยล์ สปริงดันแกนเหล็กกลับ หน้าสัมผัสกลับสถานะปกติ',
    ],
    ordered: true,
    note: 'แบบ Contactor NC มีหน้าสัมผัสหลักปกติปิด คอยล์ได้ไฟแล้วตัดวงจร ส่วนคอยล์และหน้าสัมผัสช่วยมีการ์ดของตัวเอง ให้เลือกที่อุปกรณ์นั้นเพื่ออ่าน',
    table: [
      ['ขั้ว', 'หน้าที่'],
      ['A1–A2', 'คอยล์'],
      ['1/L1–2/T1, 3/L2–4/T2, 5/L3–6/T3', 'หน้าสัมผัสหลัก (วงจรกำลัง)'],
      ['13–14', 'หน้าสัมผัสช่วย NO (ใช้ทำวงจรค้าง)'],
      ['21–22', 'หน้าสัมผัสช่วย NC (ใช้ทำอินเตอร์ล็อก)'],
    ],
    mistakes: [
      'คิดว่าหน้าสัมผัสบนสัญลักษณ์กับคอยล์เป็นคนละอุปกรณ์ ทั้งที่ใช้ชื่อเดียวกัน (KM1) คืออยู่ในตัวเดียวกัน',
      'จ่ายไฟคอยล์ผิดแรงดัน เช่น คอยล์ 24 V DC ต่อ 230 V AC',
      'ใช้หน้าสัมผัสช่วยตัดกระแสมอเตอร์ ซึ่งพิกัดไม่พอ',
    ],
    tryIt: 'เปิดโหมด 3D ซูมที่ KM1 กดเริ่มจำลองแล้วกด S1 ดูธงสีเหลืองในช่องมองยุบลงเมื่อคอยล์ดึง',
    sources: [S.seContactor, S.otbStarter, S.siemensAux],
  },
  timer: {
    title: 'รีเลย์ตั้งเวลา (Timer) TON / TOFF / TP',
    what: 'รีเลย์ที่หน้าสัมผัสเปลี่ยนสถานะช้ากว่าสัญญาณสั่งตามเวลาที่ตั้งไว้ ใช้ในงานที่ต้องหน่วงเวลา เช่น สตาร์-เดลต้า',
    how: [
      'TON (On-delay, หน่วงเวลาเมื่อจ่ายไฟ): จ่ายไฟคอยล์แล้วเริ่มนับเวลา ครบเวลาหน้าสัมผัสจึงเปลี่ยน ตัดไฟคอยล์แล้วหน้าสัมผัสกลับทันที',
      'TOFF (Off-delay, หน่วงเวลาเมื่อตัดไฟ): จ่ายไฟคอยล์แล้วหน้าสัมผัสเปลี่ยนทันที ตัดไฟแล้วจึงเริ่มนับเวลา ครบเวลาหน้าสัมผัสจึงกลับ',
      'TP (Pulse / one-shot): สั่งแล้วหน้าสัมผัสเปลี่ยนทันทีและค้างไว้เท่ากับเวลาที่ตั้ง จากนั้นกลับเอง',
      'ถ้าตัดไฟก่อนครบเวลา TON จะเริ่มนับใหม่จากศูนย์ในครั้งถัดไป',
    ],
    terminals:
      'ไฟเลี้ยง A1–A2 · รีเลย์ตั้งเวลาแบบติดรางมักมีหน้าสัมผัสเปลี่ยนทาง 15 (COM) – 16 (NC) – 18 (NO) ส่วนสัญลักษณ์หน้าสัมผัสตั้งเวลาในโปรแกรมใช้ 55–56 (NC) และ 67–68 (NO) · เวลาหน่วงตั้งที่คอยล์ตัวเดียว หน้าสัมผัสที่ชื่อเดียวกันทุกชุดเปลี่ยนตามคอยล์',
    mistakes: [
      'สับสนระหว่าง TON กับ TOFF จึงเลือกผิดชนิดในวงจรสตาร์-เดลต้า',
      'ลืมว่าตัวตั้งเวลาต้องมีไฟเลี้ยงคอยล์ตลอดช่วงนับเวลา (TON)',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด สตาร์-เดลต้า ดูเวลาในแถบล่าง แล้วจับเวลาตั้งแต่ KM1 ดึงจนถึงตอนสลับจาก KM2 เป็น KM3',
    sources: [S.omronTimer, S.omronTimerCls, S.rsTimer, S.abbTimerBlock],
  },
  overload: {
    title: 'โอเวอร์โหลดรีเลย์ (Thermal Overload Relay)',
    what: 'อุปกรณ์ป้องกันมอเตอร์จากกระแสเกินพิกัดที่ไหลนาน ๆ ใช้คู่กับคอนแทคเตอร์ ไม่ได้ป้องกันการลัดวงจร',
    how: [
      'กระแสมอเตอร์ไหลผ่านขดลวดความร้อนรอบแผ่นไบเมทัลทั้ง 3 เฟส',
      'กระแสเกินค่าที่ตั้งไว้นานพอ ไบเมทัลร้อนและโค้งงอ (เริ่มทริปที่ราว 1.14 เท่าของค่าที่ตั้ง)',
      'ไบเมทัลดันกลไกให้หน้าสัมผัส 95–96 เปิด ตัดไฟคอยล์คอนแทคเตอร์ มอเตอร์หยุด',
      'รอให้เย็นแล้วกดรีเซ็ต (แบบมือหรือแบบอัตโนมัติตามที่ตั้งไว้)',
    ],
    ordered: true,
    terminals:
      '1/L1, 3/L2, 5/L3 เข้า และ 2/T1, 4/T2, 6/T3 ออกไปมอเตอร์ · 95–96 หน้าสัมผัส NC ต่ออนุกรมในวงจรควบคุม · 97–98 หน้าสัมผัส NO ใช้ต่อหลอดเตือน',
    extra: [
      [
        'การตั้งค่า',
        'ตั้งกระแส (Ir) เท่ากับกระแสพิกัดบนป้ายมอเตอร์ (FLC) · คลาสการทริปตาม IEC 60947-4-1 เช่น Class 10A ตัดภายใน 2–10 วินาทีเมื่อกระแสเป็น 7.2 เท่าของค่าที่ตั้ง',
      ],
    ],
    mistakes: [
      'ต่อ 97–98 (NO) แทน 95–96 (NC) ในวงจรควบคุม ทำให้มอเตอร์สตาร์ทไม่ได้',
      'ตั้งกระแสสูงกว่าพิกัดมอเตอร์ จนป้องกันไม่ได้',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด Start / Stop เริ่มจำลองแล้วกด S1 จากนั้นแตะ F2 ในวงจรกำลังเพื่อจำลองการทริป สังเกตว่า 95–96 เปิด คอนแทคเตอร์ปลด และมอเตอร์หยุด',
    sources: [S.seLRD, S.seLRDset, S.abbOlr, S.siemensOlr, S.otbStarter],
  },
  mcb: {
    title: 'เซอร์กิตเบรกเกอร์ลูกย่อย (MCB)',
    what: 'สวิตช์ตัดวงจรอัตโนมัติเมื่อกระแสเกินหรือลัดวงจร ป้องกันสายไฟไม่ให้ร้อนจนเสียหาย สับกลับใช้ใหม่ได้ไม่ต้องเปลี่ยนฟิวส์',
    how: [
      'ตัวตัดทางความร้อน (ไบเมทัล): กระแสเกินพิกัดเล็กน้อยแต่นาน ไบเมทัลโค้งแล้วปลดกลไก ตัดช้า ยิ่งเกินน้อยยิ่งใช้เวลานาน (ที่ 1.45 เท่าของพิกัด ต้องตัดภายใน 1 ชั่วโมง)',
      'ตัวตัดทางแม่เหล็ก: กระแสสูงมากจากการลัดวงจร ขดลวดดึงแกนเหล็กปลดกลไกทันที (มิลลิวินาที)',
    ],
    table: [
      ['เส้นโค้ง', 'ตัดทันทีที่', 'เหมาะกับ'],
      ['B', '3–5 × In', 'โหลดความต้านทาน แสงสว่าง เต้ารับ'],
      ['C', '5–10 × In', 'โหลดทั่วไป มอเตอร์เล็ก แอร์'],
      ['D', '10–20 × In', 'โหลดกระแสกระชากสูง เช่น หม้อแปลง'],
    ],
    note: 'ช่วงในตารางเป็นค่าตาม IEC 60898-1 ผู้ผลิตบางรายตั้งแคบกว่า เช่น Acti9 เส้นโค้ง D ตัดที่ 10–14 × In ให้ดูเอกสารของรุ่นที่ใช้',
    mistakes: [
      'เลือกขนาดเบรกเกอร์ตามโหลด โดยไม่ดูขนาดสาย เบรกเกอร์ต้องไม่เกินกระแสที่สายทนได้',
      'เข้าใจว่าเบรกเกอร์กันไฟดูด ต้องใช้ RCD/RCBO เพิ่ม',
    ],
    tryIt:
      'ในวงจรตู้ไฟบ้าน สับ Q1 ลงระหว่างจำลอง แล้วดูว่าไฟดับแค่วงจรไหน เต้ารับยังมีไฟไหม · ลองต่อ L ถึง N ผ่านสวิตช์หลังเบรกเกอร์ลูกย่อย เบรกเกอร์ตัวที่อยู่ใกล้จุดลัดที่สุดจะทริปเอง แก้จุดลัดแล้วแตะเบรกเกอร์เพื่อสับกลับ (แบบจำลองไม่คำนวณกระแส จึงถือว่าทุกจุดลัดทริปทันทีและตัดเลือกได้สมบูรณ์)',
    sources: [S.seMcbTime, S.abbMcb, S.seMcb, S.seSelectivity],
  },
  lamp: {
    title: 'หลอดไฟแสดงสถานะ (Pilot Lamp) และหลอดไส้',
    what: 'หลอดไฟแสดงสถานะบอกผู้ใช้ว่าเครื่องทำงานอยู่หรือผิดปกติ ส่วนหลอดไส้และไฟ LED เป็นโหลดแสงสว่าง',
    how: [
      'หลอดไส้: กระแสไหลผ่านไส้ทังสเตน ไส้ร้อนจนเปล่งแสง พลังงานส่วนใหญ่กลายเป็นความร้อน ไส้เย็นมีความต้านทานต่ำ จึงมีกระแสกระชากตอนเปิด',
      'ไพล็อตแลมป์ ไฟส่องงาน และไฟหมุนเตือนรุ่นใหม่ใช้ LED พร้อมวงจรขับในตัว กินไฟน้อยและอายุยาวกว่ามาก',
    ],
    terminals: 'ไพล็อตแลมป์ X1–X2 · หลอดไส้ L–N',
    table: [
      ['สี (IEC 60204-1)', 'ความหมาย'],
      ['แดง', 'ฉุกเฉิน อันตราย'],
      ['เหลือง', 'ผิดปกติ ต้องเฝ้าระวัง'],
      ['เขียว', 'ปกติ'],
      ['น้ำเงิน', 'ต้องมีผู้ปฏิบัติการ'],
      ['ขาว', 'สถานะทั่วไป'],
    ],
    mistakes: ['ต่อหลอดไฟอนุกรมกับคอยล์ แทนที่จะขนาน ทำให้ทั้งคู่ได้แรงดันไม่ครบ'],
    tryIt: 'ในโหมด 3D กด S1 แล้วดูหลอด H1 เรืองแสงพร้อมกับสายที่มีไฟเปลี่ยนสี',
    sources: [S.abbPilot, S.openstaxPower],
  },
  motor: {
    title: 'มอเตอร์เหนี่ยวนำ 3 เฟส',
    what: 'มอเตอร์ที่ใช้มากที่สุดในงานอุตสาหกรรม โครงสร้างทนทาน ไม่มีแปรงถ่าน ปั๊ม พัดลม สายพาน ปั๊มลม รอก และประตูม้วน 3 เฟสในคลังอุปกรณ์ก็ขับด้วยมอเตอร์ชนิดนี้',
    how: [
      'ขดลวดสเตเตอร์ 3 ชุดวางห่างกัน 120° เมื่อจ่ายไฟ 3 เฟสจะเกิดสนามแม่เหล็กหมุน',
      'สนามหมุนตัดผ่านโรเตอร์ เหนี่ยวนำให้เกิดกระแสและแรงบิด โรเตอร์หมุนตาม',
      'โรเตอร์หมุนช้ากว่าสนามเล็กน้อย (สลิป) เช่น มอเตอร์ 4 ขั้ว 50 Hz สนามหมุน 1,500 rpm ตัวมอเตอร์หมุนราว 1,450 rpm',
      'สลับสายเฟสคู่ใดคู่หนึ่ง สนามหมุนกลับทิศ มอเตอร์จึงกลับทางหมุน',
    ],
    ordered: true,
    formula: 'ns = 120 × f ÷ P · ns ความเร็วสนามหมุน (rpm), f ความถี่ (Hz), P จำนวนขั้ว',
    terminals:
      'ต้นขดลวด U1, V1, W1 ปลายขดลวด U2, V2, W2 ต่อแบบสตาร์ (รวมปลาย) หรือเดลต้า (ต่อเป็นวง) ตามแรงดันบนป้าย · PE ต่อโครงมอเตอร์',
    mistakes: [
      'ในวงจรกลับทางหมุน สลับทั้ง 3 เฟส ทำให้ทิศการหมุนเหมือนเดิม',
      'ไม่มีอินเตอร์ล็อก KM1 กับ KM2 ถ้าต่อพร้อมกันจะเกิดลัดวงจรระหว่างเฟส',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด Forward / Reverse ดูว่าสายเฟสคู่ไหนสลับกันที่ KM2 และลองกด S1 กับ S2 พร้อมกัน',
    sources: [S.siuMotor, S.isuMotor, S.jcbMotor],
  },
  houseSwitch: {
    title: 'สวิตช์ทางเดียว / สองทาง / สวิตช์กลาง',
    what: 'สวิตช์ติดผนังสำหรับเปิด–ปิดไฟในอาคาร เลือกชนิดตามจำนวนจุดที่ต้องการควบคุมไฟดวงเดียวกัน',
    table: [
      ['ชนิด', 'ขั้ว', 'ควบคุมจาก', 'กลไก'],
      ['ทางเดียว', '2 (L, L′)', '1 จุด', 'ต่อหรือตัดสาย L'],
      ['สองทาง', '3 (COM, 1, 2)', '2 จุด', 'ใบสวิตช์ต่อ COM กับขั้ว 1 หรือ 2 สลับกัน'],
      [
        'สวิตช์กลาง',
        '4',
        '3 จุดขึ้นไป (คั่นกลางระหว่างสวิตช์สองทาง)',
        'สลับสายเดินคู่ (traveler) ระหว่างต่อตรงกับต่อไขว้',
      ],
    ],
    note: 'วงจรสองทาง: สาย L เข้า COM ของสวิตช์ตัวแรก สายเดินคู่ 2 เส้นเชื่อมขั้ว 1 และ 2 ของทั้งสองตัว COM ของตัวที่สองไปหลอดไฟ หลอดติดเมื่อสวิตช์ทั้งสองตัว "ตรงกัน" สวิตช์สองทางและสวิตช์กลางใช้ตัดไฟเพื่อซ่อมบำรุงไม่ได้',
    mistakes: [
      'ตัดสาย N แทนสาย L ไฟดับก็จริงแต่ขั้วหลอดยังมีไฟ อันตรายตอนเปลี่ยนหลอด',
      'ต่อสายเดินคู่เข้า COM ทำให้ไฟติดได้จากสวิตช์ตัวเดียว',
    ],
    tryIt:
      'ที่หน้า Fundamentals Electrical กด Examples แล้วเปิด Two-way lighting ในโหมด 3D สลับ S1 และ S2 ทีละตัว แล้วใช้ "ตามสาย" ไล่ดูว่าไฟเดินผ่านสายเดินคู่เส้นไหน',
    sources: [S.bcSwitching, S.bcSpdt, S.bcSingle],
  },
  socket: {
    title: 'เต้ารับ 2P+E (Socket Outlet)',
    what: 'เต้ารับ 2P+E มีขั้วไฟ L ขั้วนิวทรัล N และขั้วดิน PE เต้ารับทุกจุดต้องมีสาย PE ต่อกลับไปถึงบัส PE ในตู้',
    how: [
      'L และ N เป็นทางเดินของกระแสใช้งานปกติ',
      'PE ไม่มีกระแสไหลตอนปกติ ถ้าสาย L รั่วไปโดนโครงโลหะ กระแสจะไหลผ่าน PE แทนตัวคน และทำให้เบรกเกอร์หรือ RCD ตัด',
    ],
    table: [
      ['สาย (มอก. 11-2553)', 'สี'],
      ['L (1 เฟส) / L1', 'น้ำตาล'],
      ['L2', 'ดำ'],
      ['L3', 'เทา'],
      ['N', 'ฟ้า'],
      ['PE', 'เขียวแถบเหลือง'],
    ],
    mistakes: ['ต่อ N และ PE เข้าบัสบาร์เดียวกันในตู้ย่อย ทำให้ RCD ทำงานผิดพลาด', 'สลับสาย L กับ N ที่เต้ารับ'],
    tryIt: 'ใช้ "ตามสาย" ในวงจรตู้ไฟบ้าน ไล่สาย PE จากเต้ารับกลับไปถึงแหล่งจ่าย',
    sources: [S.seColours, S.eigRcd],
  },

  // ---- Switches and protection ----
  selector: {
    title: 'สวิตช์เลือก / สวิตช์โยก (Selector, Toggle)',
    what: 'สวิตช์ที่ค้างตำแหน่งเองหลังบิดหรือโยก (maintained) ต่างจากปุ่มกดที่เด้งกลับ ใช้เลือกโหมด เช่น MAN–0–AUTO หรือเปิด–ปิดค้าง',
    how: [
      'บิดก้านไปตำแหน่งใด ลูกเบี้ยวด้านหลังจะกดชุดหน้าสัมผัสที่กำหนดไว้สำหรับตำแหน่งนั้น และค้างจนกว่าจะบิดกลับ',
      'แบบ 2 ตำแหน่ง (0–I) และแบบ 3 ตำแหน่ง (I–0–II) บางรุ่นมีตำแหน่งที่สปริงดีดกลับ',
      'สวิตช์เปลี่ยนทาง (CON / changeover) มีขั้วร่วม 1 ขั้วต่อไปทางใดทางหนึ่งจาก 2 ทาง ส่วนครอสโอเวอร์สลับการต่อตรงกับต่อไขว้',
    ],
    note: 'ปุ่ม START–STOP เป็นการควบคุมแบบ 3 สายที่ต้องมีหน้าสัมผัสค้าง ส่วนสวิตช์เลือกเป็นการควบคุมแบบ 2 สาย เมื่อไฟดับแล้วกลับมา โหลดจะทำงานต่อเองถ้าสวิตช์ยังค้างที่ ON',
    mistakes: [
      'ใช้สวิตช์ค้างสั่งมอเตอร์โดยไม่คิดเรื่องไฟกลับมาแล้วเครื่องเดินเอง',
      'อ่านตารางหน้าสัมผัสผิด ว่าตำแหน่งไหนต่อชุดไหน',
    ],
    sources: [S.abbSelector, S.otbLvr],
  },
  limit: {
    title: 'ลิมิตสวิตช์ (Limit Switch)',
    what: 'สวิตช์ตรวจตำแหน่งที่ทำงานเมื่อวัตถุเคลื่อนที่มากดก้านหรือลูกกลิ้ง เปลี่ยนการเคลื่อนที่ทางกลเป็นสัญญาณไฟฟ้า ใช้หยุดรอก ประตู หรือโต๊ะเลื่อนที่ปลายทาง',
    how: [
      'วัตถุดันก้าน (actuator) เช่น ก้านลูกกลิ้ง ก้านกด หรือก้านสปริง',
      'แรงถูกส่งผ่านกลไกภายในไปกดสวิตช์ย่อยที่อยู่ในกล่องปิดผนึก',
      'หน้าสัมผัส NC เปิด และ NO ปิด จนกว่าวัตถุจะเคลื่อนออก',
    ],
    ordered: true,
    terminals:
      'ตาม EN 50013 หน้าสัมผัส NC ใช้ 11–12 และ NO ใช้ 13–14 · แบบเปลี่ยนทางใช้ 11 เป็นขั้วร่วม 11–12 = NC, 11–14 = NO',
    extra: [
      [
        'งานความปลอดภัย',
        'ใช้หน้าสัมผัส NC แบบเปิดตัดโดยตรง (direct opening) ซึ่งกลไกบังคับให้หน้าสัมผัสแยกแม้หน้าสัมผัสจะเชื่อมติด',
      ],
    ],
    mistakes: [
      'ให้ก้านถูกกดค้างตลอดเวลาหรือกดเกินระยะ (overtravel) ทำให้สวิตช์เสียเร็ว',
      'ใช้หน้าสัมผัส NO หยุดเครื่องที่ปลายทาง ถ้าสายขาดเครื่องจะไม่หยุด',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P3 Chain Hoist Control กดปุ่ม UP ค้างไว้จนรอกถึงบนสุด แล้วดูว่าหน้าสัมผัส TOP ในตัวรอกปิดและไฟทาวเวอร์สีเขียวติด',
    sources: [S.omronLimit, S.omronD4B],
  },
  fuse: {
    title: 'ฟิวส์ (Fuse)',
    what: 'อุปกรณ์ป้องกันกระแสเกินที่ใช้ได้ครั้งเดียว ไส้ฟิวส์หลอมขาดเมื่อกระแสเกินนานพอหรือเมื่อลัดวงจร ต้องเปลี่ยนลูกใหม่',
    how: [
      'กระแสไหลผ่านไส้โลหะ เกิดความร้อนตาม I²R',
      'กระแสเกินมากเท่าไร ไส้ยิ่งหลอมเร็ว ลัดวงจรจะขาดในเสี้ยววินาที',
    ],
    table: [
      ['ชนิด (IEC 60269)', 'ใช้กับ'],
      ['gG', 'งานทั่วไป ป้องกันทั้งกระแสเกินและลัดวงจร'],
      ['aM', 'วงจรมอเตอร์ ป้องกันลัดวงจรเป็นหลัก ใช้คู่กับโอเวอร์โหลดรีเลย์'],
    ],
    mistakes: [
      'เปลี่ยนฟิวส์เป็นพิกัดใหญ่ขึ้นเพราะขาดบ่อย โดยไม่หาสาเหตุ',
      'ใช้ฟิวส์ aM ป้องกันวงจรทั่วไปที่ต้องการป้องกันกระแสเกินด้วย',
    ],
    sources: [S.eigSwitching, S.seFuseCarrier],
  },
  isolator: {
    title: 'สวิตช์ตัดตอน และฟิวส์สวิตช์ (Isolator, Fuse Switch)',
    what: 'สวิตช์ตัดตอนใช้แยกวงจรออกจากแหล่งจ่ายให้ปลอดภัยก่อนซ่อม ส่วนฟิวส์สวิตช์รวมการตัดตอนกับฟิวส์ป้องกันไว้ในตัวเดียว',
    how: [
      'ตำแหน่งเปิดมีระยะห่างหน้าสัมผัสตามมาตรฐานการแยกวงจร (isolation) และมองเห็นหรือแสดงสถานะชัดเจน',
      'สวิตช์ตัดโหลด (switch-disconnector) เปิด–ปิดขณะมีกระแสได้ แต่ตัวแยกวงจรอย่างเดียว (disconnector) ต้องเปิดตอนไม่มีโหลด',
      'กระบอกฟิวส์ป้องกันกระแสเกินและลัดวงจร เมื่อฟิวส์ขาดให้เปิดสวิตช์ก่อนเปลี่ยน',
    ],
    note: 'ขา N ในสวิตช์ 1P+N หรือ 3P+N ไม่มีฟิวส์ และควรตัดหลังเฟสต่อก่อนเฟส ฐานฟิวส์บางรุ่นทำหน้าที่ตัดตอนได้แต่ห้ามใช้เป็นสวิตช์เปิด–ปิดขณะมีโหลด',
    mistakes: ['ดึงกระบอกฟิวส์ออกขณะมีโหลด ทำให้เกิดอาร์ก', 'เชื่อว่าเปิดสวิตช์แล้วปลอดภัยโดยไม่วัดยืนยันว่าไม่มีไฟ'],
    sources: [S.eigSwitching, S.seFuseCarrier, S.abbHandbook],
  },
  mpcb: {
    title: 'มอเตอร์เบรกเกอร์ (Motor Protection Circuit Breaker)',
    what: 'เบรกเกอร์สำหรับมอเตอร์ที่รวมตัวป้องกันโหลดเกินแบบปรับค่าได้กับตัวตัดลัดวงจรไว้ในตัวเดียว ใช้เป็นสวิตช์ตัดตอนและเปิด–ปิดมอเตอร์ด้วยมือได้',
    how: [
      'ตั้งค่ากระแสความร้อนเท่ากับกระแสพิกัดมอเตอร์ ตัวตัดความร้อนทำงานคล้ายโอเวอร์โหลดรีเลย์ รวมถึงตอนเฟสหาย',
      'ตัวตัดแม่เหล็กตัดทันทีเมื่อลัดวงจร เช่นรุ่น GV2 ตั้งไว้ราว 13 เท่าของพิกัด',
      'ใช้คู่กับคอนแทคเตอร์เมื่อต้องการสั่งเปิด–ปิดจากระยะไกลหรือแบบอัตโนมัติ',
    ],
    terminals: 'เข้า 1/L1, 3/L2, 5/L3 ออก 2/T1, 4/T2, 6/T3 แบบเดียวกับคอนแทคเตอร์',
    mistakes: [
      'ตั้งค่าความร้อนตามพิกัดเบรกเกอร์แทนพิกัดมอเตอร์',
      'ใช้รุ่นแม่เหล็กอย่างเดียวโดยไม่มีโอเวอร์โหลดรีเลย์ร่วม',
    ],
    sources: [S.seMpcb, S.seGV2],
  },
  rcd: {
    title: 'เครื่องตัดไฟรั่ว (RCCB / RCD)',
    what: 'อุปกรณ์ตัดวงจรเมื่อมีกระแสรั่วลงดิน ใช้ป้องกันไฟดูดและไฟไหม้จากไฟรั่ว รุ่น RCCB ไม่มีตัวป้องกันกระแสเกินในตัว ต้องใช้คู่กับ MCB',
    how: [
      'สาย L และ N (หรือทุกเฟสและ N) ผ่านแกนหม้อแปลงกระแสวงเดียวกัน',
      'ปกติกระแสไปและกลับเท่ากัน สนามแม่เหล็กหักล้างกันหมด',
      'ถ้ามีกระแสรั่วลงดิน ผลรวมไม่เป็นศูนย์ ขดลวดตรวจจับสั่งปลดกลไก',
      'ปุ่ม T จำลองกระแสรั่วเพื่อทดสอบการทำงาน',
    ],
    ordered: true,
    extra: [
      [
        'ความไว',
        'IΔn ≤ 30 mA ใช้ป้องกันเพิ่มเติมสำหรับคน เช่น วงจรเต้ารับทั่วไป ส่วนรุ่น 100–300 mA ใช้ป้องกันไฟไหม้',
      ],
    ],
    mistakes: [
      'ต่อ N ของวงจรอื่นมาใช้ร่วม ทำให้ RCD ทริปเองตลอด',
      'คิดว่า RCD ป้องกันได้เมื่อคนแตะ L กับ N พร้อมกัน ซึ่งกระแสไม่รั่วลงดินจึงไม่ตัด',
    ],
    sources: [S.eigRcd, S.abbRcd, S.cdcGfci],
  },
  phaseRelay: {
    title: 'รีเลย์ตรวจเฟส (Phase Failure / Phase Sequence Relay)',
    what: 'รีเลย์ที่เฝ้าดูไฟ 3 เฟสของตัวเอง ถ้าเฟสหาย หรือในรุ่นที่ตรวจได้ ลำดับเฟสสลับหรือแรงดันไม่สมดุล จะปล่อยหน้าสัมผัสเอาต์พุตเพื่อหยุดมอเตอร์',
    how: [
      'ต่อ L1, L2, L3 เข้ารีเลย์ ตัวรีเลย์ใช้ไฟชุดนี้เป็นไฟเลี้ยงไปด้วย',
      'ไฟปกติตามเงื่อนไขที่รุ่นนั้นตรวจ รีเลย์เอาต์พุตดึงค้าง ไฟ LED แสดงสถานะ',
      'เกิดความผิดปกติ รีเลย์เอาต์พุตปล่อย หน้าสัมผัสที่ต่ออนุกรมในวงจรควบคุมตัดไฟคอยล์คอนแทคเตอร์',
    ],
    ordered: true,
    note: 'RM17TG20 ตรวจลำดับเฟส และตรวจเฟสหายเมื่อขาดตั้งแต่ 2 เฟสขึ้นไป (ตามเอกสารผู้ผลิต) มีหน้าสัมผัสเปลี่ยนทาง 2 ชุด เหมาะกับปั๊มหรือคอมเพรสเซอร์ที่หมุนกลับทางแล้วเสียหาย',
    mistakes: ['ต่อหน้าสัมผัส NO ของรีเลย์ผิดชุด ทำให้มอเตอร์เดินได้เฉพาะตอนไฟผิดปกติ'],
    sources: [S.seRM17, S.rm17Sheet],
  },

  coil: {
    title: 'คอยล์คอนแทคเตอร์ / รีเลย์ (Coil A1–A2)',
    what: 'ขดลวดแม่เหล็กไฟฟ้าที่สั่งให้คอนแทคเตอร์หรือรีเลย์ทำงาน อยู่ในวงจรควบคุม หน้าสัมผัสทุกชุดที่ใช้ชื่อเดียวกับคอยล์ (เช่น KM1) จะเปลี่ยนสถานะตามคอยล์นี้',
    how: [
      'จ่ายไฟที่ขั้ว A1–A2 กระแสไหลผ่านขดลวด เกิดสนามแม่เหล็กดึงแกนเหล็ก',
      'แกนเหล็กลากหน้าสัมผัสทุกชุดที่ผูกกับคอยล์ให้เปลี่ยนสถานะพร้อมกัน',
      'ตัดไฟคอยล์ สปริงดันกลับ หน้าสัมผัสกลับสภาพปกติ',
    ],
    ordered: true,
    terminals: 'A1–A2 · ใช้ชื่อ (แท็ก) ให้ตรงกับหน้าสัมผัสของตัวเอง เช่น คอยล์ KM1 คุมหน้าสัมผัส KM1 ทุกชุด',
    mistakes: [
      'ตั้งชื่อคอยล์กับหน้าสัมผัสไม่ตรงกัน หน้าสัมผัสจึงไม่ทำงาน',
      'จ่ายไฟคอยล์ผิดแรงดันหรือผิดชนิด AC/DC',
      'ต่อคอยล์สองตัวอนุกรมกันทำให้แต่ละตัวได้แรงดันไม่พอ',
    ],
    tryIt: 'เลือกคอยล์ KM1 ในวงจร Start/Stop แล้วดูว่าในวงจรมีหน้าสัมผัสชื่อ KM1 กี่ชุด',
    sources: [S.seContactor, S.otbStarter],
  },
  auxContact: {
    title: 'หน้าสัมผัสช่วยของคอนแทคเตอร์ / รีเลย์ (NO, NC)',
    what: 'หน้าสัมผัสขนาดเล็กที่ทำงานตามคอยล์ชื่อเดียวกัน ใช้ในวงจรควบคุมสำหรับวงจรค้าง อินเตอร์ล็อก และไฟแสดงสถานะ ไม่ได้ออกแบบให้ตัดกระแสมอเตอร์',
    how: [
      'NO (13–14) ปกติเปิด ปิดเมื่อคอยล์ได้ไฟ ใช้ทำวงจรค้างหรือสั่งงานต่อ',
      'NC (21–22) ปกติปิด เปิดเมื่อคอยล์ได้ไฟ ใช้ทำอินเตอร์ล็อกหรือแสดงสถานะหยุด',
      'แบบเปลี่ยนทาง (CON) มีขาร่วม 1 ขา สลับต่อระหว่าง NC กับ NO',
    ],
    terminals:
      'หลักหน่วยบอกชนิด 1–2 = NC, 3–4 = NO หลักสิบบอกลำดับชุด เช่น 13–14, 21–22, 33–34, 41–42 · แท็กต้องตรงกับคอยล์',
    mistakes: ['ใช้หน้าสัมผัสช่วยตัดกระแสมอเตอร์ ซึ่งเกินพิกัด', 'ใช้ NO แทน NC ในวงจรอินเตอร์ล็อก ทำให้กันไม่ได้'],
    tryIt: 'ในวงจร Forward / Reverse ดูว่าหน้าสัมผัส NC ของ KM1 อยู่ในสาขาของ KM2',
    sources: [S.siemensAux, S.otbStarter],
  },
  timerContact: {
    title: 'หน้าสัมผัสตั้งเวลา (Timed Contact)',
    what: 'หน้าสัมผัสที่ทำงานตามคอยล์ตั้งเวลาชื่อเดียวกัน (เช่น KT1) สัญลักษณ์มีเครื่องหมายร่มหรือลูกศรบอกว่าหน่วงตอนเปลี่ยนไปหรือตอนกลับ',
    how: [
      'หน่วงเปิด (On-delay): คอยล์ได้ไฟ หน้าสัมผัสรอครบเวลาจึงเปลี่ยน ตัดไฟคอยล์แล้วกลับทันที',
      'หน่วงปิด (Off-delay): คอยล์ได้ไฟ หน้าสัมผัสเปลี่ยนทันที ตัดไฟคอยล์แล้วรอครบเวลาจึงกลับ',
      'มีทั้ง NO, NC และแบบเปลี่ยนทาง ในวงจรสตาร์–เดลตาใช้ NC ตัดสตาร์และ NO สั่งเดลตา',
    ],
    terminals:
      'หน้าสัมผัสหน่วงเวลาใช้หลักหน่วย 5–6 (NC) และ 7–8 (NO): NC 55–56, NO 67–68, เปลี่ยนทาง 55–56–58 · รีเลย์ตั้งเวลาแบบติดราง (multifunction) มักใช้ 15–16–18 · แท็กต้องตรงกับคอยล์ตั้งเวลา',
    mistakes: ['ใช้หน้าสัมผัสหน่วงเปิดในงานที่ต้องหน่วงตอนปิด', 'ตั้งแท็กไม่ตรงกับคอยล์ตั้งเวลา หน้าสัมผัสจึงไม่ทำงาน'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด Off-delay run-on fan สับ S1 ไปที่ ON แล้วกลับ OFF ดูว่าหน้าสัมผัส KT1 ยังต่ออยู่อีก 5 วินาที',
    sources: [S.omronTimer, S.abbTimerBlock, S.rsTimer],
  },
  rcbo: {
    title: 'เบรกเกอร์กันดูดในตัว (RCBO)',
    what: 'อุปกรณ์ตัวเดียวที่รวม MCB กับ RCD ป้องกันได้ทั้งกระแสเกิน ลัดวงจร และไฟรั่วลงดิน มักใช้แยกป้องกันทีละวงจร',
    how: [
      'ส่วน MCB: ตัดด้วยความร้อนเมื่อกระแสเกินนาน และตัดด้วยแม่เหล็กทันทีเมื่อลัดวงจร',
      'ส่วน RCD: รวมกระแสของทุกสายที่ผ่านแกน แบบ 2 ขั้วคือ L กับ N แบบ 4 ขั้วคือ L1 L2 L3 และ N ถ้าผลรวมไม่เป็นศูนย์และเกินค่าตั้ง เช่น 30 mA แสดงว่ามีกระแสรั่ว จึงตัดวงจร',
      'เมื่อวงจรหนึ่งรั่ว จะตัดเฉพาะวงจรนั้น วงจรอื่นยังใช้ได้',
    ],
    mistakes: [
      'ต่อ N ของวงจรเข้าบัส N รวมแทนขั้ว N ของ RCBO ทำให้ทริปทันที',
      'คิดว่า RCBO ป้องกันได้เมื่อคนแตะทั้ง L และ N พร้อมกัน ซึ่งไม่มีกระแสรั่วลงดิน',
    ],
    sources: [S.eigRcd, S.abbRcd, S.abbMcb, S.cdcGfci],
  },
  estop: {
    title: 'ปุ่มหยุดฉุกเฉิน (Emergency Stop)',
    what: 'ปุ่มหัวเห็ดสีแดงบนพื้นเหลือง ใช้หยุดเครื่องจักรเมื่อเกิดอันตราย ต่างจากปุ่ม STOP ทั่วไปเพราะกดแล้วค้าง และหน้าสัมผัส NC ถูกบังคับเปิดด้วยกลไก',
    how: [
      'กดหนึ่งครั้ง ปุ่มล็อกค้าง หน้าสัมผัส NC เปิดและค้างไว้',
      'หน้าสัมผัส NC เป็นแบบเปิดบังคับ (positive opening) แม้หน้าสัมผัสติดหรือสปริงเสีย กลไกยังดันให้แยกได้',
      'ต้องหมุนหรือดึงปุ่มเพื่อปลดล็อก แล้วกด START ใหม่ เครื่องต้องไม่เดินเองหลังปลดปุ่ม',
    ],
    ordered: true,
    mistakes: [
      'ใช้หน้าสัมผัส NO ของ E-Stop ตัดวงจร',
      'ต่อ E-Stop ขนานกับปุ่ม STOP แทนต่ออนุกรม',
      'ใช้ปุ่มกดสีแดงธรรมดาบนพื้นเหลืองแทน E-Stop',
    ],
    sources: [S.abbEstop, S.omronEstop, S.seButtons],
  },
  starDeltaMotor: {
    title: 'มอเตอร์ 3 เฟส 6 ขั้ว สำหรับสตาร์ทสตาร์–เดลตา',
    what: 'มอเตอร์ที่นำต้นและปลายขดลวดออกมาครบ 6 ขั้ว (U1 V1 W1 / U2 V2 W2) เพื่อให้ตู้ควบคุมต่อเป็นสตาร์ตอนเริ่ม แล้วสลับเป็นเดลตาตอนเดิน',
    how: [
      'ช่วงสตาร์: ต้นขดลวดรับไฟ L1 L2 L3 ปลาย U2 V2 W2 ถูกรวมเป็นจุดเดียว แต่ละขดลวดได้แรงดันลดลง √3 เท่า',
      'ช่วงเดลตา: ปลายขดลวดแต่ละชุดต่อกับเฟสถัดไป ขดลวดได้แรงดันเต็ม 400 V',
      'กระแสและแรงบิดตอนสตาร์เหลือประมาณ 1/3 ของการต่อเดลตาตรง จึงใช้กับโหลดที่เริ่มเดินเบา',
    ],
    ordered: true,
    terminals:
      'U1 V1 W1 = ต้นขดลวด · U2 V2 W2 = ปลายขดลวด · มอเตอร์ต้องเป็นพิกัดเดลตา 400 V (ป้าย 400 V Δ / 690 V Y)',
    mistakes: [
      'ใช้มอเตอร์ป้าย 230 V Δ / 400 V Y ในระบบ 400 V แบบสตาร์–เดลตา ขดลวดจะได้แรงดันเกินตอนเดลตา',
      'ไม่มีอินเตอร์ล็อกระหว่างคอนแทคเตอร์สตาร์กับเดลตา ถ้าต่อพร้อมกันจะลัดวงจร',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด Star / Delta control แล้วไล่สายจาก KM3 ไปที่ W2 U2 V2',
    sources: [S.seStarDelta, S.eepStarDelta, S.iaeiStarters, S.isuMotor],
  },
  multiSpeedMotor: {
    title: 'มอเตอร์ 2 ความเร็ว (ขดลวดแยก / ดาห์แลนเดอร์)',
    what: 'มอเตอร์ 3 เฟสที่เปลี่ยนความเร็วโดยเปลี่ยนจำนวนขั้วแม่เหล็ก มีสองแบบ คือแบบขดลวดแยก 2 ชุด และแบบดาห์แลนเดอร์ที่ใช้ขดลวดชุดเดียวแต่ต่อสลับ',
    how: [
      'ความเร็วสนามหมุนขึ้นกับจำนวนขั้ว ขั้วน้อยลงครึ่งหนึ่ง ความเร็วเพิ่มเป็นสองเท่า',
      'แบบขดลวดแยก: ป้อนไฟที่ U1 V1 W1 ได้ความเร็วหนึ่ง ป้อนที่ U2 V2 W2 ได้อีกความเร็ว ห้ามป้อนสองชุดพร้อมกัน',
      'แบบดาห์แลนเดอร์: ความเร็วต่ำต่อเดลตา ป้อนไฟที่ U1 V1 W1 และปล่อย U2 V2 W2 ลอย · ความเร็วสูงต่อดับเบิลสตาร์ (YY) ลัด U1 V1 W1 เข้าด้วยกันแล้วป้อนไฟที่ U2 V2 W2',
    ],
    formula: 'ns = 120 × f ÷ P · ดาห์แลนเดอร์ได้ความเร็วอัตรา 1 : 2 เช่น 1,500 / 3,000 rpm',
    mistakes: [
      'ใช้ชุดควบคุมดาห์แลนเดอร์กับมอเตอร์ขดลวดแยก หรือกลับกัน',
      'ลืมลัด U1 V1 W1 ตอนความเร็วสูงของดาห์แลนเดอร์',
      'ไม่มีอินเตอร์ล็อกระหว่างคอนแทคเตอร์ความเร็วต่ำกับสูง',
    ],
    sources: [S.eepDahlander, S.sevaDahlander, S.sevaTwoSpeed],
  },
  busbar: {
    title: 'บัสบาร์ N และบัสบาร์ PE ในตู้',
    what: 'แท่งทองแดงที่มีหลายขั้ว ใช้รวมสาย N หรือสาย PE ของหลายวงจรไว้จุดเดียว ทุกขั้วในบัสบาร์เดียวกันต่อถึงกัน',
    how: [
      'บัสบาร์ N ติดบนฉนวน แยกจากตัวตู้ รับสาย N ของทุกวงจรย่อยกลับไปที่สาย N เมน',
      'บัสบาร์ PE ยึดกับตัวตู้โลหะ รับสาย PE ของทุกวงจรแล้วต่อไปที่หลักดิน',
      'วงจรที่อยู่ใต้ RCD ต้องใช้บัส N ที่ผ่าน RCD ตัวนั้น',
    ],
    mistakes: [
      'เชื่อม N กับ PE ในตู้ย่อยหรือหลัง RCD (เชื่อมได้จุดเดียวที่ตู้เมน ก่อนเมนสวิตช์)',
      'นำสาย N ของวงจรใต้ RCD ไปเข้าบัส N ที่ไม่ผ่าน RCD ทำให้ RCD ทริป',
    ],
    tryIt:
      'ที่หน้า Fundamentals Electrical กด Examples แล้วเปิด House distribution แล้วไล่สาย N ของแต่ละวงจรไปที่บัสบาร์',
    sources: [S.meaEarth, S.diwEarth, S.ietCU, S.eigResidential, S.seColours],
  },
  connection: {
    title: 'จุดต่อสาย และลูกศรต่อข้าม (Connection, Arrow)',
    what: 'สัญลักษณ์ช่วยวาดแผนภาพ ไม่ใช่อุปกรณ์จริง จุดต่อบอกว่าสายหลายเส้นต่อถึงกัน ลูกศรต้นทางและปลายทางที่ใช้ชื่อเดียวกันต่อสายถึงกันโดยไม่ต้องลากเส้นยาว',
    how: [
      'จุดต่อ 2P, 3P, 4P: ทุกขั้วของจุดต่อเชื่อมกันเป็นจุดเดียว เหมือนจุดดำบนแผนภาพ',
      'สายที่ไขว้กันโดยไม่มีจุดต่อ ถือว่าไม่ได้ต่อกัน',
      'ลูกศร Source และ Destination ที่ตั้งชื่อ (แท็ก) เดียวกัน โปรแกรมถือว่าต่อสายถึงกัน ใช้ส่งสายข้ามไปอีกส่วนของแผนภาพ',
    ],
    mistakes: ['ตั้งชื่อลูกศรสองฝั่งไม่ตรงกัน สายจึงไม่ต่อถึงกัน', 'ลากสายทับกันแล้วคิดว่าต่อกันแล้ว ทั้งที่ไม่มีจุดต่อ'],
    sources: [S.ltWires, S.otbNumbering],
  },
  // ---- Sources and supplies ----
  supply: {
    title: 'แหล่งจ่ายไฟ 3 เฟส (L1 L2 L3 / L1 L2 L3 N)',
    what: 'สัญลักษณ์ที่รวมสายเฟส 3 เส้นไว้ในตัวเดียว ใช้ป้อนวงจรกำลังของมอเตอร์ 3 เฟส แบบที่มี N ใช้เมื่อมีโหลด 1 เฟสหรือวงจรควบคุม 230 V ร่วมด้วย',
    how: [
      'เครื่องกำเนิด 3 เฟสมีขดลวด 3 ชุดวางห่างกัน 120° ได้แรงดันไซน์ 3 ชุดที่ถึงยอดไม่พร้อมกัน',
      'แรงดันระหว่างเฟสกับ N (แรงดันเฟส) และระหว่างเฟสกับเฟส (แรงดันไลน์) ต่างกัน √3 เท่า เช่น 230 V / 400 V',
      'ลำดับเฟส L1 → L2 → L3 กำหนดทิศสนามหมุนของมอเตอร์ สลับเฟสคู่ใดคู่หนึ่งมอเตอร์จะหมุนกลับทาง',
    ],
    formula: 'V_line = √3 × V_phase · 230 V × 1.732 ≈ 400 V',
    mistakes: ['วัดแรงดันระหว่างเฟสแล้วคิดว่าเป็นแรงดันเฟส', 'ต่อโหลด 230 V คร่อมสองเฟส ได้แรงดัน 400 V'],
    sources: [S.aacThreePhase, S.aacYDelta, S.seColours],
  },
  phase: {
    title: 'สายเฟส L1 / L2 / L3 (Line)',
    what: 'สายที่มีแรงดันเทียบกับดิน เป็นสายจ่ายไฟเข้าวงจร ในวงจรควบคุม 1 เฟสมักวาด L1 ไว้ด้านบนของแผนภาพ',
    how: [
      'สายเฟสแต่ละเส้นมีแรงดัน 230 V เทียบกับ N และ 400 V เทียบกับสายเฟสอื่น',
      'สวิตช์ ปุ่มกด และหน้าสัมผัสต้องตัดฝั่งสายเฟส เพื่อให้โหลดไม่มีไฟค้างเมื่อปิด',
      'ตาม มอก. 11-2553 สายเฟสใช้สีน้ำตาล ดำ และเทา',
    ],
    mistakes: ['ต่อสวิตช์ไว้ฝั่ง N ทำให้หลอดหรือโหลดยังมีไฟค้างตอนปิด', 'แตะสายเฟสเพราะเห็นว่าโหลดดับอยู่'],
    sources: [S.seColours, S.aacYDelta, S.bcSingle],
  },
  neutral: {
    title: 'สายนิวทรัล N (Neutral)',
    what: 'สายกลับของกระแสในวงจร 1 เฟส ต่อกับจุดสตาร์ของหม้อแปลงจำหน่าย แรงดันเทียบกับดินจึงใกล้ศูนย์ ในแผนภาพควบคุมมักวาดไว้ด้านล่าง',
    how: [
      'กระแสไหลจาก L ผ่านโหลดแล้วกลับทาง N ครบวงจร N จึงมีกระแสไหลเท่ากับสาย L ในวงจร 1 เฟส',
      'แม้แรงดันเทียบดินต่ำ แต่ N เป็นสายที่มีกระแส ห้ามใช้แทนสายดิน',
      'ตาม มอก. 11-2553 สาย N ใช้สีฟ้า',
    ],
    mistakes: ['ใช้ N ต่อโครงโลหะแทน PE', 'ต่อ N ของวงจรใต้ RCD ข้ามไปบัส N ที่ไม่ผ่าน RCD ทำให้ RCD ทริป'],
    sources: [S.seColours, S.eigRcd],
  },
  earth: {
    title: 'สายดินป้องกัน PE (Protective Earth)',
    what: 'สายที่ต่อโครงโลหะของอุปกรณ์ลงดิน ปกติไม่มีกระแสไหล จะมีกระแสเฉพาะตอนไฟรั่วลงโครง เพื่อให้อุปกรณ์ป้องกันตัดวงจร',
    how: [
      'ต่อขั้ว PE ของมอเตอร์ เต้ารับ และตู้ไปที่บัส PE แล้วต่อลงหลักดิน',
      'เมื่อฉนวนชำรุดจนสายเฟสแตะโครง กระแสไหลผ่าน PE ทำให้ RCD หรือเบรกเกอร์ตัด และโครงไม่ค้างแรงดันอันตราย',
      'ตาม มอก. 11-2553 สาย PE ใช้สีเขียวแถบเหลือง',
    ],
    mistakes: ['ใช้สาย N แทนสาย PE', 'ไม่ต่อ PE ให้โครงมอเตอร์เพราะมอเตอร์ทำงานได้แม้ไม่มีสายดิน'],
    sources: [S.seColours, S.eigRcd, S.ietTT],
  },
  dcPlus: {
    title: 'ขั้วบวก DC (+)',
    what: 'ขั้วบวกของแหล่งจ่าย DC เช่น พาวเวอร์ซัพพลาย 24 V DC ใช้เลี้ยงวงจรควบคุม เซนเซอร์ และคอยล์ DC มักวาดไว้ด้านบนของแผนภาพ',
    how: [
      'ทิศกระแสตามแบบไหลออกจากขั้ว + ผ่านสวิตช์และโหลด แล้วกลับเข้าขั้ว −',
      'สวิตช์และหน้าสัมผัสมักต่อฝั่ง + เพื่อตัดไฟก่อนเข้าโหลด',
      'อุปกรณ์ที่มีขั้ว เช่น เซนเซอร์ PNP ไดโอด หรือมอเตอร์ DC ต้องต่อขั้ว + ให้ถูก',
    ],
    mistakes: ['ต่อ + ของแหล่งจ่าย DC เข้ากับสาย L หรือ N ของระบบ AC', 'ใช้คอยล์ AC กับแหล่งจ่าย DC'],
    sources: [S.omronPsu, S.openstaxPower],
  },
  dcMinus: {
    title: 'ขั้วลบ DC (−) · 0 V',
    what: 'ขั้วลบของแหล่งจ่าย DC เป็นจุดอ้างอิง 0 V ของวงจรควบคุม DC กระแสจากโหลดทุกตัวไหลกลับมาที่ขั้วนี้ มักวาดไว้ด้านล่างของแผนภาพ',
    how: [
      'โหลด DC ทุกตัวต้องต่อกลับมาที่ขั้ว − วงจรจึงครบและมีกระแสไหล',
      'แรงดันที่วัดในวงจร DC มักวัดเทียบกับขั้ว − (0 V)',
      'ขั้ว − ไม่ใช่สายดิน PE แม้บางระบบจะต่อ 0 V ลงดินไว้ที่จุดเดียว',
    ],
    mistakes: ['ต่อกลับขั้ว + กับ − ทำให้มอเตอร์ DC หมุนกลับหรืออุปกรณ์ที่มีขั้วเสียหาย', 'คิดว่าขั้ว − ใช้แทนสาย PE ได้'],
    sources: [S.omronPsu, S.openstaxPower],
  },
  dcSupply: {
    title: 'แหล่งจ่ายไฟ DC (Power Supply) และแบตเตอรี่',
    what: 'แหล่งจ่าย 24 V DC เลี้ยงวงจรควบคุม เซนเซอร์ และคอยล์ DC แบตเตอรี่ใช้เป็นแหล่งจ่ายสำรองเมื่อไฟหลักดับ',
    how: [
      'สวิตชิ่งพาวเวอร์ซัพพลายเรียงกระแสไฟ AC แล้วใช้สารกึ่งตัวนำสวิตช์ที่ความถี่สูง ผ่านหม้อแปลงขนาดเล็ก แล้วเรียงกระแสอีกครั้งเป็น DC',
      'วงจรป้อนกลับคุมแรงดันขาออกให้คงที่แม้โหลดหรือไฟเข้าเปลี่ยน มีวงจรป้องกันกระแสเกินในตัว',
      'แบตเตอรี่เก็บพลังงานเคมี จ่าย DC ได้ทันทีเมื่อไม่มีไฟ AC',
    ],
    mistakes: ['ใช้โหลดรวมเกินพิกัดวัตต์ ทำให้แรงดันตกหรือเครื่องตัด', 'ต่อขั้ว + และ − ของอุปกรณ์ DC กลับขั้ว'],
    sources: [S.omronPsu],
  },

  // ---- Coils and relays ----
  solenoid: {
    title: 'โซลินอยด์วาล์ว (Solenoid Valve)',
    what: 'วาล์วเปิด–ปิดการไหลของน้ำ ลม หรือน้ำมันด้วยไฟฟ้า ขดลวดโซลินอยด์ดึงแกนเหล็ก (plunger) ให้เปิดหรือปิดรูวาล์ว',
    how: [
      'แบบ NC (ปกติปิด): ไม่มีไฟ สปริงกดแกนปิดรู ไม่มีการไหล',
      'จ่ายไฟคอยล์ เกิดสนามแม่เหล็กดึงแกนขึ้น รูเปิด ของเหลวไหลผ่าน',
      'ตัดไฟ สปริงดันแกนกลับ วาล์วปิด แบบ NO ทำงานกลับกัน',
    ],
    ordered: true,
    mistakes: [
      'เลือกแบบ NC/NO ไม่ตรงกับสภาพที่ปลอดภัยเมื่อไฟดับ',
      'ไม่ใส่ไดโอดคร่อมคอยล์ DC เมื่อสั่งด้วยทรานซิสเตอร์',
    ],
    tryIt: 'ในวงจรของตัวเอง ต่อ Solenoid Coil ผ่านสวิตช์ เปิดโหมด 3D แล้วดูไฟที่หัววาล์วติดเมื่อคอยล์ได้ไฟ',
    sources: [S.ascoSolenoid, S.parkerSolenoid],
  },
  impulse: {
    title: 'รีเลย์อิมพัลส์ / รีเลย์จำค่า (Impulse, Latching Relay)',
    what: 'รีเลย์ที่มี 2 สถานะคงตัว ทุกครั้งที่ได้รับพัลส์ไฟที่คอยล์ หน้าสัมผัสจะสลับสถานะและค้างไว้โดยไม่ต้องจ่ายไฟต่อ',
    how: [
      'กดปุ่มกด (NO) จุดใดก็ได้ ส่งพัลส์สั้น ๆ เข้าคอยล์',
      'กลไกภายในพลิกหน้าสัมผัส: ปิดอยู่จะเปิด เปิดอยู่จะปิด',
      'ปุ่มหลายตัวต่อขนานกันได้ จึงคุมไฟดวงเดียวจากหลายจุด เช่น ทางเดินหรือบันได',
      'รุ่น SET/RESET แยกขั้วสั่งเปิดและสั่งปิดออกจากกัน',
    ],
    ordered: true,
    mistakes: ['ใช้สวิตช์ค้างแทนปุ่มกด ทำให้คอยล์ได้ไฟตลอดและร้อน', 'คาดว่าไฟดับแล้วรีเลย์จะกลับตำแหน่งเดิม ซึ่งไม่กลับ'],
    sources: [S.seImpulse, S.abbLatching],
  },
  flasher: {
    title: 'รีเลย์กระพริบ (Flasher Relay)',
    what: 'รีเลย์ตั้งเวลาแบบกระพริบ เมื่อได้ไฟเลี้ยง หน้าสัมผัสจะเปิด–ปิดสลับกันตามคาบเวลาที่ตั้ง ใช้กับไฟเตือนหรือออด',
    how: [
      'จ่ายไฟคอยล์ หน้าสัมผัสเริ่มเปิด–ปิดสลับกันเป็นจังหวะ (บางรุ่นเลือกเริ่มที่ ON หรือ OFF ได้)',
      'ตั้งเวลาช่วง ON และ OFF ได้ เท่ากันหรือไม่เท่ากันแล้วแต่รุ่น',
      'ตัดไฟคอยล์ หน้าสัมผัสกลับสถานะปกติทันที',
    ],
    ordered: true,
    mistakes: ['ใช้ช่วงกระพริบเร็วเกินไปกับหลอดไส้หรือคอนแทคเตอร์ ทำให้อายุหน้าสัมผัสสั้น'],
    sources: [S.omronTimerCls, S.rsTimer],
  },
  counter: {
    title: 'เคาน์เตอร์นับพัลส์ (Preset Counter)',
    what: 'อุปกรณ์นับจำนวนพัลส์จากเซนเซอร์หรือสวิตช์ เมื่อค่าที่นับได้ถึงค่าที่ตั้งไว้ล่วงหน้า (preset) จะสั่งหน้าสัมผัสเอาต์พุต',
    how: [
      'ทุกครั้งที่ขาเข้าสัญญาณนับ (count) ได้รับพัลส์ ค่าปัจจุบันเพิ่มขึ้น 1',
      'ค่าปัจจุบันถึงค่าที่ตั้ง เอาต์พุตทำงาน เช่น สั่งตัวผลักหรือหยุดสายพาน',
      'สัญญาณรีเซ็ต (reset) ตั้งค่ากลับเป็นศูนย์และปล่อยเอาต์พุต ระหว่างรีเซ็ตจะไม่นับ',
    ],
    ordered: true,
    mistakes: ['ลืมรีเซ็ตเคาน์เตอร์หลังครบรอบ ทำให้เอาต์พุตค้าง', 'สัญญาณเข้ามีการเด้งของหน้าสัมผัส ทำให้นับเกินจริง'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P1 Five-Box Conveyor Counter เริ่มจำลอง แล้วดูค่าบนเคาน์เตอร์เพิ่มทีละชิ้นจนสายพานหยุด',
    sources: [S.omronCounter, S.omronCounterPdf],
  },

  // ---- Wiring aids and tools ----
  diode: {
    title: 'ไดโอด (Diode)',
    what: 'อุปกรณ์สารกึ่งตัวนำที่ให้กระแสไหลทางเดียว จากแอโนดไปแคโทด (ขีดบนตัวไดโอด) ในงานรีเลย์ใช้คร่อมคอยล์ DC เพื่อดับแรงดันกระชากตอนตัดไฟ',
    how: [
      'คอยล์เป็นตัวเหนี่ยวนำ ตอนตัดไฟจะเกิดแรงดันย้อนกลับสูงชั่วขณะ (back EMF)',
      'ไดโอดต่อคร่อมคอยล์แบบไบอัสกลับ ปกติไม่นำกระแส',
      'ตอนตัดไฟ แรงดันย้อนกลับทำให้ไดโอดนำ กระแสวนผ่านไดโอดจนหมด ปกป้องหน้าสัมผัสหรือทรานซิสเตอร์ที่สั่งงาน',
    ],
    ordered: true,
    note: 'ผลข้างเคียงคือรีเลย์ปล่อยช้าลงเล็กน้อย คอยล์ AC ใช้วาริสเตอร์หรือ RC แทนไดโอด',
    mistakes: ['ต่อไดโอดกลับขั้ว (แคโทดลงขั้วลบ) ทำให้ลัดวงจรแหล่งจ่ายทันทีที่สั่งคอยล์'],
    sources: [S.omronSurge, S.omronCoilSurge],
  },
  terminalBlock: {
    title: 'เทอร์มินัลบล็อก (Terminal Block)',
    what: 'ขั้วต่อสายบนราง DIN ที่เป็นจุดรอยต่อระหว่างสายในตู้กับสายที่ออกไปภาคสนาม ช่วยให้ไล่สาย ทดสอบ และเปลี่ยนอุปกรณ์ได้ง่าย',
    how: [
      'แบบป้อนผ่าน (feed-through) มี 2 จุดต่อ เชื่อมกันด้วยแท่งตัวนำในบล็อก สายเข้าด้านหนึ่ง ออกอีกด้านหนึ่ง',
      'บล็อกแต่ละช่องแยกจากกันด้วยฉนวน ต่อถึงกันได้ด้วยจัมเปอร์ (bridge) เท่านั้น',
      'มีชนิดพิเศษ เช่น ขั้ว PE สีเขียวเหลืองยึดกับราง ขั้วฟิวส์ และขั้วตัดแยกสำหรับทดสอบ',
    ],
    mistakes: [
      'ใส่สายสองเส้นต่างขนาดในช่องเดียวโดยไม่ใช้หางปลาคู่ ทำให้สายเส้นเล็กหลวม',
      'ไม่ติดเลขกำกับ ทำให้ไล่สายยาก',
    ],
    sources: [S.phoenixTB, S.phoenixTBKinds],
  },
  multimeter: {
    title: 'มัลติมิเตอร์ Fluke 101',
    what: 'เครื่องวัดไฟฟ้าแบบดิจิทัล วัดแรงดัน AC/DC ความต้านทาน ความต่อเนื่อง และไดโอด ใน RelayLab ใช้วัดแรงดันระหว่างจุดในวงจรขณะจำลอง',
    how: [
      'หมุนสวิตช์เลือกย่านวัด V AC หรือ V DC',
      'สายสีแดงเสียบขั้ววัด สายสีดำเสียบขั้ว COM',
      'แตะปลายสายที่จุดทดสอบ 2 จุด อ่านค่าบนจอ',
      'วัดความต้านทานและความต่อเนื่องเฉพาะตอนวงจรไม่มีไฟ',
    ],
    ordered: true,
    extra: [['ความปลอดภัย', 'พิกัด CAT III 600 V ใช้วัดในตู้ไฟอาคารได้ ห้ามวัดเกินพิกัดและตรวจสายวัดก่อนใช้ทุกครั้ง']],
    mistakes: ['ตั้งย่านวัดความต้านทานแล้วไปแตะจุดที่มีไฟ', 'วัดแรงดันไฟบ้านด้วยย่าน DC แล้วอ่านได้ศูนย์'],
    sources: [S.fluke101, S.fluke101Man],
  },

  // ---- Loads and motors ----
  buzzer: {
    title: 'ออด กริ่ง และไซเรน (Buzzer, Bell, Siren)',
    what: 'อุปกรณ์ส่งเสียงเตือน ใช้คู่กับไฟเตือนเพื่อแจ้งเหตุผิดปกติหรือแจ้งสถานะ',
    how: [
      'ออดแม่เหล็ก: กระแสผ่านขดลวดสร้างสนามแม่เหล็กดึงแผ่นโลหะบาง สนามที่เปลี่ยนไปมาทำให้แผ่นสั่นเป็นเสียง',
      'ออดเพียโซ: แผ่นเซรามิกเพียโซบิดตัวตามแรงดันที่ป้อน แผ่นสั่นจึงเกิดเสียง',
      'แบบ indicator มีวงจรขับในตัว จ่าย DC ก็ดังทันที แบบ transducer ต้องป้อนสัญญาณสลับจากภายนอก',
    ],
    mistakes: ['ใช้ออดแรงดันต่ำต่อไฟ 230 V โดยตรง', 'ต่อขั้วกลับในออด DC ที่มีขั้ว'],
    sources: [S.cuiBuzzer],
  },
  motor1ph: {
    title: 'มอเตอร์เหนี่ยวนำ 1 เฟส (Capacitor Motor)',
    what: 'มอเตอร์ที่ใช้ไฟบ้าน 230 V ขดลวดเดียวสร้างแค่สนามที่ "เต้น" ไม่ใช่สนามหมุน จึงต้องมีขดลวดช่วยและคาปาซิเตอร์เพื่อให้สตาร์ทได้ ใช้ในปั๊ม พัดลม และสายพานขนาดเล็ก',
    how: [
      'ขดลวดหลัก (run) ต่อกับไฟโดยตรง ขดลวดช่วย (start) ต่ออนุกรมกับคาปาซิเตอร์',
      'คาปาซิเตอร์ทำให้กระแสในขดลวดช่วยนำหน้าขดลวดหลัก ได้สนามที่หมุนและแรงบิดตอนออกตัว',
      'แบบ capacitor-start ตัดขดลวดช่วยออกด้วยสวิตช์แรงเหวี่ยงเมื่อรอบสูงพอ แบบ PSC ต่อคาปาซิเตอร์ค้างไว้ตลอด',
      'กลับทางหมุนด้วยการสลับปลายขดลวดช่วย (หรือขดลวดหลัก) ชุดใดชุดหนึ่ง',
    ],
    ordered: true,
    mistakes: [
      'สลับสาย L กับ N ที่ขั้วเข้าแล้วคาดว่ามอเตอร์จะกลับทาง ซึ่งไม่กลับ',
      'ถอดคาปาซิเตอร์ออก มอเตอร์ครางแต่ไม่หมุน',
    ],
    sources: [S.msuSingle, S.mmaSingle],
  },
  motorDC: {
    title: 'มอเตอร์ DC (แปรงถ่าน)',
    what: 'มอเตอร์ไฟตรงที่ปรับความเร็วง่าย ใช้ในปั๊มขนาดเล็ก พัดลม และงานแรงดันต่ำ 12/24 V',
    how: [
      'กระแสผ่านขดลวดอาร์เมเจอร์ที่อยู่ในสนามแม่เหล็กของสเตเตอร์ (แม่เหล็กถาวรหรือขดลวดสนาม) เกิดแรงบิด',
      'คอมมิวเตเตอร์และแปรงถ่านสลับทิศกระแสในขดลวดทุกครึ่งรอบ แรงบิดจึงไปทางเดียวตลอด',
      'มอเตอร์แม่เหล็กถาวร: กลับขั้ว + และ − ที่ขั้วอาร์เมเจอร์ มอเตอร์จะกลับทางหมุน',
      'ความเร็วแปรตามแรงดันที่จ่าย',
    ],
    ordered: true,
    mistakes: ['คิดว่ามอเตอร์ทุกแบบกลับทางได้ด้วยการสลับขั้วไฟ มอเตอร์ซีรีส์ (universal) กลับขั้วแล้วยังหมุนทางเดิม'],
    sources: [S.msuDC, S.njitDC],
  },
  heater: {
    title: 'ฮีตเตอร์และเตาอบไฟฟ้า (Resistive Heater)',
    what: 'โหลดความต้านทานที่เปลี่ยนพลังงานไฟฟ้าเป็นความร้อนเกือบทั้งหมด เช่น ฮีตเตอร์จุ่มในถังและเตาอบ มักคุมด้วยเทอร์โมสตัทผ่านคอนแทคเตอร์',
    how: [
      'กระแสไหลผ่านลวดความต้านทานสูง เกิดความร้อนตามกฎของจูล',
      'กระแสกับแรงดันอยู่ในเฟสเดียวกัน (power factor ≈ 1) ไม่มีกระแสกระชากมากแบบมอเตอร์',
      'ควบคุมอุณหภูมิแบบเปิด–ปิด: เทอร์โมสตัทสั่งคอนแทคเตอร์ตัดเมื่อร้อนถึงค่าตั้ง แล้วต่อใหม่เมื่ออุณหภูมิลด',
    ],
    ordered: true,
    formula: 'P = V × I = V² ÷ R · ฮีตเตอร์ 2,000 W ที่ 230 V กินกระแสราว 8.7 A',
    mistakes: ['ให้หน้าสัมผัสเทอร์โมสตัทตัดกระแสฮีตเตอร์โดยตรงเกินพิกัด แทนที่จะสั่งผ่านคอนแทคเตอร์'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P7 Thermostatic Oven Control ดูว่าฮีตเตอร์หยุดที่ 65 °C แล้วกลับมาทำงานที่ 48 °C',
    sources: [S.openstaxHeat, S.openstaxPower],
  },
  liftMagnet: {
    title: 'แม่เหล็กไฟฟ้ายกของ (Lifting Electromagnet)',
    what: 'แม่เหล็กไฟฟ้ากำลังสูงสำหรับยกหรือจับชิ้นงานเหล็ก แรงยึดมีเฉพาะตอนมีกระแสไหลในขดลวด',
    how: [
      'จ่ายไฟ DC เข้าขดลวด เกิดสนามแม่เหล็กดูดชิ้นงานเหล็ก (วัสดุเฟอร์โรแมกเนติก)',
      'ตัดไฟ สนามหาย ชิ้นงานหลุด',
      'ระบบจริงมักมีแบตเตอรี่สำรองเพื่อไม่ให้ของหล่นเมื่อไฟดับ และมีวงจรดับแรงดันกระชากจากขดลวด',
    ],
    ordered: true,
    mistakes: ['ใช้แม่เหล็กยกของโดยไม่มีไฟสำรอง', 'คาดว่าดูดอะลูมิเนียมหรือสเตนเลสบางชนิดได้'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P1 Five-Box Conveyor Counter ดูว่าแม่เหล็กทำงานเฉพาะเมื่อเซนเซอร์พร็อกซิมิตีเห็นชิ้นเหล็ก',
    sources: [S.abbLiftMag],
  },
  damper: {
    title: 'มอเตอร์ขับแดมเปอร์ลม (Damper Actuator)',
    what: 'มอเตอร์ขนาดเล็กที่หมุนใบแดมเปอร์ในท่อลมของระบบปรับอากาศ ให้เปิดหรือปิดตามคำสั่ง',
    how: [
      'แบบเปิด–ปิด (open/close): จ่ายไฟแล้วมอเตอร์หมุนใบไปตำแหน่งทำงาน',
      'แบบสปริงคืน (spring return): ระหว่างหมุนไปตำแหน่งทำงานจะขึงสปริงไปด้วย เมื่อไฟดับสปริงดึงใบกลับตำแหน่งปลอดภัย',
      'หลายรุ่นมีหน้าสัมผัสช่วยบอกตำแหน่งสุดทาง ใช้ยืนยันว่าแดมเปอร์เปิดแล้วก่อนสั่งพัดลม',
    ],
    ordered: true,
    mistakes: ['สั่งพัดลมก่อนแดมเปอร์เปิดสุด ทำให้แรงดันในท่อสูงเกิน'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P2 AHU Damper and Fan แตะสวิตช์เปิดแดมเปอร์ แล้วดูว่าพัดลมเริ่มหลังหน้าสัมผัสเปิดสุดทำงาน',
    sources: [S.belimoTF],
  },

  // ---- Sensors ----
  photoSensor: {
    title: 'เซนเซอร์แสงแบบลำแสงตรง (Through-Beam Photoelectric Sensor)',
    what: 'เซนเซอร์ที่มีตัวส่งแสงกับตัวรับแสงหันหน้าเข้าหากัน ตรวจจับวัตถุที่ผ่านแล้วบังลำแสง ระยะตรวจจับไกลและไม่ขึ้นกับสีหรือผิวของวัตถุ',
    how: [
      'ตัวส่ง (emitter) ปล่อยลำแสง LED ไปยังตัวรับ (receiver)',
      'วัตถุผ่านระหว่างกลาง แสงที่เข้าตัวรับลดลง',
      'ตัวรับเปลี่ยนสถานะเอาต์พุตตามโหมดที่เลือก',
    ],
    ordered: true,
    table: [
      ['โหมด', 'เอาต์พุต ON เมื่อ'],
      ['Light-ON', 'ตัวรับได้รับแสง (ไม่มีวัตถุ)'],
      ['Dark-ON', 'แสงถูกบัง (มีวัตถุ)'],
    ],
    note: 'E3Z-T81 เป็นรุ่นลำแสงตรง ไฟเลี้ยง DC เลือก Light-ON หรือ Dark-ON ได้ด้วยการต่อสาย',
    mistakes: ['ติดตั้งตัวส่งกับตัวรับไม่ตรงแนว', 'เลือกโหมดสลับกัน ทำให้นับตอนไม่มีวัตถุ'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P4 Rolling Door with Safety Beam แตะเซนเซอร์เพื่อจำลองสิ่งกีดขวาง แล้วดูว่าคำสั่งลงถูกตัด',
    sources: [S.omronPhoto, S.omronPhotoTerms],
  },
  proximity: {
    title: 'เซนเซอร์พร็อกซิมิตีแบบเหนี่ยวนำ (Inductive Proximity Sensor)',
    what: 'เซนเซอร์ตรวจจับโลหะโดยไม่ต้องสัมผัส ไม่มีหน้าสัมผัสกลไกจึงอายุยืน และทนน้ำมันหรือฝุ่นได้ดีกว่าเซนเซอร์แสง',
    how: [
      'วงจรออสซิลเลเตอร์ป้อนขดลวดที่หน้าเซนเซอร์ สร้างสนามแม่เหล็กความถี่สูง',
      'โลหะเข้าใกล้ เกิดกระแสไหลวน (eddy current) ในโลหะ ดึงพลังงานจากวงจร',
      'การสั่นอ่อนลงหรือหยุด วงจรตรวจระดับสั่งเอาต์พุตเปลี่ยนสถานะ',
    ],
    ordered: true,
    note: 'เหล็กตรวจจับได้ไกลที่สุด อะลูมิเนียมและทองแดงได้ระยะสั้นกว่า วัสดุที่ไม่ใช่โลหะตรวจจับไม่ได้ (ต้องใช้แบบคาปาซิทีฟ)',
    mistakes: ['ติดตั้งห่างเกินระยะตรวจจับที่ระบุ', 'ใช้ตรวจจับกล่องกระดาษหรือพลาสติก'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P1 Five-Box Conveyor Counter สังเกตว่าเซนเซอร์ตอบเฉพาะชิ้นงานเหล็ก',
    sources: [S.omronProxGuide, S.omronEddy, S.omronProx],
  },
  level: {
    title: 'สวิตช์ลูกลอย (Float Level Switch)',
    what: 'สวิตช์ที่ลูกลอยขยับขึ้นลงตามระดับของเหลว แล้วเปิดหรือปิดหน้าสัมผัส ใช้สั่งปั๊มเติมหรือสูบออก และแจ้งเตือนระดับสูงหรือต่ำ',
    how: [
      'สถานะ NO / NC บอกตอนลูกลอยอยู่ในตำแหน่งปกติ (ถังว่าง ลูกลอยห้อยลง)',
      'ระดับขึ้นถึงจุดตั้ง ลูกลอยยกตัว หน้าสัมผัสเปลี่ยนสถานะ',
      'ใช้ลูกลอยสองตัว (สูง–ต่ำ) ร่วมกับวงจรค้าง เพื่อให้ปั๊มไม่ติด–ดับถี่เมื่อผิวน้ำกระเพื่อม',
    ],
    ordered: true,
    table: [
      ['งาน', 'ชนิดที่ใช้ทั่วไป'],
      ['ปั๊มเติมเข้าถัง (fill)', 'NC: ถังว่างหน้าสัมผัสต่อ ปั๊มทำงาน เต็มแล้วตัด'],
      ['ปั๊มสูบออก (empty)', 'NO: ถังเต็มหน้าสัมผัสต่อ ปั๊มทำงาน'],
    ],
    mistakes: ['ใช้ลูกลอยตัวเดียวคุมปั๊มโดยตรง ทำให้ปั๊มเปิด–ปิดรัวรอบจุดตั้ง', 'ให้ลูกลอยตัดกระแสปั๊มเกินพิกัดหน้าสัมผัส'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P6 Tank Level and Flow Control ดูว่าปั๊มเติมถึง 80% แล้วหยุด และเริ่มใหม่เมื่อเหลือ 25%',
    sources: [S.apgFloat, S.otbSump],
  },
  flow: {
    title: 'สวิตช์การไหล (Flow Switch)',
    what: 'สวิตช์ยืนยันว่ามีของเหลวไหลในท่อจริง ใช้ป้องกันปั๊มเดินแห้ง และเป็นเงื่อนไขก่อนเปิดฮีตเตอร์หรือหม้อต้ม',
    how: [
      'ใบพาย (paddle) สอดเข้าไปในท่อผ่านข้อต่อสามทาง',
      'ของเหลวไหลดันใบพายเอียงตามทิศการไหล',
      'กลไกพลิกหน้าสัมผัสเปลี่ยนทาง: ทางหนึ่งต่อ อีกทางหนึ่งตัด เมื่อการไหลหยุด สปริงดึงกลับ',
    ],
    ordered: true,
    mistakes: [
      'ติดตั้งใกล้ข้องอหรือวาล์วเกินไป ทำให้ใบพายสั่น รุ่น F61 กำหนดท่อตรงอย่างน้อย 5 เท่าของเส้นผ่านศูนย์กลางท่อทั้งก่อนและหลัง',
      'ตัดใบพายยาวจนชนผนังท่อ',
    ],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P6 Tank Level and Flow Control ดูไฟแสดงการไหลติดเฉพาะตอนปั๊มทำงาน',
    sources: [S.otbFlow, S.jciFlow],
  },
  thermostat: {
    title: 'เทอร์โมสตัท / สวิตช์อุณหภูมิ (Thermostat)',
    what: 'สวิตช์ที่เปิดหรือปิดหน้าสัมผัสตามอุณหภูมิ ใช้คุมฮีตเตอร์ ตู้เย็น และพัดลมระบายความร้อนแบบเปิด–ปิด',
    how: [
      'กระเปาะหรือเบลโลว์รับอุณหภูมิ ของไหลในนั้นขยายตัว ดันกลไกหน้าสัมผัส',
      'ถึงค่าตั้ง (cut-out) หน้าสัมผัสสแนปเปลี่ยนสถานะทันที',
      'อุณหภูมิต้องกลับมาเท่ากับค่าตั้งลบค่าส่วนต่าง (differential) ก่อน หน้าสัมผัสจึงกลับ',
    ],
    ordered: true,
    note: 'ส่วนต่างที่กว้างขึ้นทำให้เครื่องเปิด–ปิดน้อยครั้งลงแต่อุณหภูมิแกว่งมากขึ้น',
    mistakes: ['ตั้งส่วนต่างแคบมาก ทำให้คอนแทคเตอร์ทำงานถี่'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P7 Thermostatic Oven Control ค่าตั้ง 65 °C และกลับมาทำงานที่ 48 °C คือส่วนต่าง 17 °C',
    sources: [S.danfossKP, S.danfossKP2],
  },
  pressure: {
    title: 'สวิตช์แรงดัน (Pressure Switch) และชุดปั๊มเพิ่มแรงดัน',
    what: 'สวิตช์ที่เปลี่ยนสถานะตามแรงดันในท่อหรือถัง ใช้สั่งปั๊มน้ำ ปั๊มลม และป้องกันแรงดันต่ำหรือสูงเกิน',
    how: [
      'แรงดันดันเบลโลว์สู้กับสปริงที่ตั้งค่าไว้',
      'แรงดันถึงค่า cut-out หน้าสัมผัสสแนปเปลี่ยนสถานะ',
      'ปั๊มเพิ่มแรงดัน: แรงดันลดลงถึงค่า cut-in ปั๊มเริ่ม แรงดันขึ้นถึง cut-out ปั๊มหยุด ระยะห่างของสองค่าคือส่วนต่าง',
      'สวิตช์แรงดันต่ำด้านดูดหยุดปั๊มเมื่อน้ำต้นทางขาด กันปั๊มเดินแห้ง',
    ],
    ordered: true,
    formula:
      'สวิตช์แรงดันสูง: แรงดันเริ่มใหม่ = cut-out − differential · สวิตช์แรงดันต่ำ: แรงดันเริ่มใหม่ = cut-out + differential',
    mistakes: ['ต่อหน้าสัมผัสผิดชุด (เพิ่มขึ้นแล้วตัด / เพิ่มขึ้นแล้วต่อ) ทำให้ปั๊มทำงานกลับด้าน'],
    tryIt:
      'ที่หน้า Motor Control กด Examples แล้วเปิด P5 Duplex Booster Pump Control แตะเกจเพื่อเพิ่มความต้องการน้ำ แล้วดูปั๊มตัวที่สองช่วย',
    sources: [S.danfossKP, S.danfossKP2],
  },

  // ---- Panel meters and supplies ----
  controlTransformer: {
    title: 'หม้อแปลงควบคุม (Control Transformer)',
    what: 'หม้อแปลงขนาดเล็กที่ลดแรงดันจากไฟกำลัง เช่น 400 V ระหว่างเฟส ให้เหลือ 230 V หรือ 24 V สำหรับวงจรควบคุม คอยล์คอนแทคเตอร์ และหลอดสัญญาณ',
    how: [
      'ขดลวดปฐมภูมิ (H1–H2) รับไฟ AC ทำให้เกิดฟลักซ์สลับในแกนเหล็ก',
      'ฟลักซ์เหนี่ยวนำแรงดันในขดลวดทุติยภูมิ (X1–X2) ตามอัตราส่วนจำนวนรอบ',
      'ขดลวดทั้งสองแยกกันทางไฟฟ้า วงจรควบคุมจึงแยกจากระบบกำลัง ต่างจากหม้อแปลงออโต้ที่ใช้แทนไม่ได้',
    ],
    ordered: true,
    formula: 'V₂ ÷ V₁ = N₂ ÷ N₁ · 400 V × (230 ÷ 400) = 230 V',
    note: 'ในแบบจำลอง H1–H2 ต้องได้ไฟระหว่างเฟส 400 V ขาออก X1 จะเป็น L และ X2 เป็น N ของวงจรควบคุม ถ้าป้อนเพียง L–N 230 V จะไม่จ่ายออก',
    mistakes: [
      'ป้อนไฟ 230 V เข้าขั้ว 400 V แล้วคาดว่าได้ 230 V ออก (จะได้ราว 132 V เท่านั้น)',
      'ไม่ใส่ฟิวส์หรือเบรกเกอร์ป้องกันด้านทุติยภูมิ',
    ],
    sources: [S.abbTrafo, S.eatonSTI],
  },
  panelMeter: {
    title: 'มิเตอร์หน้าตู้และสวิตช์เลือกโวลต์ (V, A, VS)',
    what: 'โวลต์มิเตอร์และแอมมิเตอร์บนประตูตู้ใช้ดูแรงดันและกระแสของระบบ สวิตช์เลือกโวลต์ (VS) ทำให้โวลต์มิเตอร์ตัวเดียววัดได้ทุกคู่เฟส',
    how: [
      'โวลต์มิเตอร์ต่อขนานกับจุดที่วัด ความต้านทานภายในสูง จึงแทบไม่มีกระแสไหล',
      'แอมมิเตอร์ต่ออนุกรม ความต้านทานภายในต่ำ ในตู้ใหญ่จะต่อผ่าน CT แบบ 5 A แทนการต่อกับสายเมนตรง ๆ',
      'สวิตช์เลือกโวลต์ 7 ตำแหน่ง: 0, L1-N, L2-N, L3-N, L1-L2, L2-L3, L3-L1 ลูกเบี้ยวภายในเลือกสายคู่ที่ส่งไปโวลต์มิเตอร์',
    ],
    table: [
      ['ตำแหน่ง', 'ค่าที่อ่านได้ (ระบบ 230/400 V)'],
      ['L1-N, L2-N, L3-N', 'ราว 230 V (แรงดันเฟส)'],
      ['L1-L2, L2-L3, L3-L1', 'ราว 400 V (แรงดันไลน์)'],
      ['0', '0 V'],
    ],
    mistakes: [
      'ต่อแอมมิเตอร์ขนานกับแหล่งจ่ายเหมือนโวลต์มิเตอร์ ทำให้ลัดวงจร',
      'ใช้แอมมิเตอร์ 5 A ต่อสายเมนตรงในวงจรที่กระแสสูงกว่านั้น',
    ],
    sources: [S.seVS, S.rayleighVS, S.seCTprinciple],
  },
  currentTransformer: {
    title: 'หม้อแปลงกระแส (CT)',
    what: 'หม้อแปลงที่ลดกระแสในสายเมนให้เป็นกระแสเล็กตามสัดส่วน เช่น 100/5 A เพื่อป้อนแอมมิเตอร์ มิเตอร์ หรือรีเลย์ป้องกัน',
    how: [
      'สายเมนลอดผ่านช่องกลาง (P1 → P2) ทำหน้าที่เป็นขดลวดปฐมภูมิ',
      'ขดลวดทุติยภูมิ S1–S2 จ่ายกระแสตามอัตราส่วน เช่น สายเมน 100 A → 5 A',
      'กระแสทุติยภูมิสร้างฟลักซ์หักล้างฟลักซ์ของสายเมน แกนเหล็กจึงไม่อิ่มตัว',
    ],
    ordered: true,
    extra: [
      [
        'ห้ามเปิดวงจร S1–S2',
        'ถ้า S1–S2 เปิดขณะสายเมนมีกระแส จะไม่มีฟลักซ์หักล้าง แรงดันที่ขั้วทุติยภูมิพุ่งสูงจนเป็นอันตรายต่อคนและทำให้ฉนวนเสียหาย ต้องต่อแอมมิเตอร์ไว้หรือลัด S1–S2 ก่อนถอดมิเตอร์ทุกครั้ง',
      ],
    ],
    mistakes: [
      'ถอดแอมมิเตอร์ออกขณะเครื่องทำงานโดยไม่ลัด S1–S2',
      'ใส่ CT กลับทิศ (P1/P2) ทำให้มิเตอร์วัดกำลังผิดเครื่องหมาย',
    ],
    sources: [S.seCTopen, S.seCTinst, S.seCTprinciple],
  },

  // ---- Building automation ----
  timeSwitch: {
    title: 'ไทม์สวิตช์ 24 ชั่วโมง (Time Switch)',
    what: 'สวิตช์ตั้งเวลาเปิด–ปิดโหลดอัตโนมัติตามเวลาของวัน ใช้กับไฟป้าย ไฟทางเดิน ปั๊มน้ำ หรือเครื่องทำความร้อน',
    how: [
      'มอเตอร์นาฬิกาที่เลี้ยงด้วย L–N หมุนหน้าปัด 1 รอบต่อ 24 ชั่วโมง',
      'กดหรือดึงเซกเมนต์บนหน้าปัดเพื่อกำหนดช่วงเวลาเปิด (รุ่นทั่วไปแบ่งเป็นช่วงละ 15 นาที)',
      'เมื่อเซกเมนต์ที่ถูกกดหมุนมาถึง หน้าสัมผัสปิด โหลดทำงาน',
      'สวิตช์เลือกโหมดด้านหน้าตั้งเป็นอัตโนมัติ เปิดค้าง หรือปิดค้างได้',
    ],
    ordered: true,
    note: 'กับโหลดกระแสสูงควรให้ไทม์สวิตช์สั่งคอนแทคเตอร์อีกทอดหนึ่ง แทนการตัดโหลดโดยตรง',
    mistakes: ['ลืมต่อ N ทำให้นาฬิกาไม่เดิน', 'ตั้งเวลาแล้วลืมโยกโหมดกลับเป็น AUTO'],
    sources: [S.seIH, S.hagerTimer],
  },
  pirSwitch: {
    title: 'สวิตช์ตรวจจับความเคลื่อนไหว (PIR)',
    what: 'สวิตช์เปิดไฟอัตโนมัติเมื่อมีคนเคลื่อนไหวในพื้นที่ และปิดเองเมื่อไม่มีคนครบเวลาที่ตั้ง ช่วยประหยัดไฟในทางเดิน ห้องน้ำ และห้องเก็บของ',
    how: [
      'เลนส์เฟรสเนลแบ่งพื้นที่มองเห็นออกเป็นหลายโซน',
      'เซนเซอร์ไพโรอิเล็กทริกแบบ 2 ส่วนรับรังสีอินฟราเรดจากความร้อนร่างกาย เมื่อคนเดินข้ามโซน สองส่วนได้รับไม่พร้อมกันจึงเกิดสัญญาณ',
      'วงจรสั่งรีเลย์ปิดหน้าสัมผัส ไฟติด และนับเวลาหน่วงปิดใหม่ทุกครั้งที่ตรวจพบความเคลื่อนไหว',
      'ไม่มีความเคลื่อนไหวครบเวลาที่ตั้ง ไฟดับเอง',
    ],
    ordered: true,
    note: 'PIR ตรวจจับ "การเปลี่ยนแปลง" ของความร้อน คนที่นั่งนิ่งนาน ๆ อาจทำให้ไฟดับได้ ขั้ว N จำเป็นสำหรับเลี้ยงวงจรตรวจจับ',
    mistakes: [
      'ติดตั้งให้มองเห็นแอร์ ฮีตเตอร์ หรือแดดส่อง ทำให้ทำงานผิดพลาด',
      'ตั้งเวลาหน่วงสั้นเกินไปในห้องที่คนนั่งทำงานนิ่ง ๆ',
    ],
    sources: [S.wattPIR, S.levitonPIR],
  },
  surgeProtector: {
    title: 'อุปกรณ์ป้องกันแรงดันเกินชั่วขณะ (SPD)',
    what: 'อุปกรณ์ที่ต่อขนานกับระบบไฟ จำกัดแรงดันกระชากจากฟ้าผ่าหรือการสวิตช์ แล้วระบายพลังงานลงดิน เพื่อปกป้องอุปกรณ์ไฟฟ้าในอาคาร',
    how: [
      'ภาวะปกติ วาริสเตอร์ (MOV) มีอิมพีแดนซ์สูงมาก แทบไม่มีกระแสไหล',
      'เกิดแรงดันกระชาก อิมพีแดนซ์ลดลงทันที กระแสกระชากไหลผ่าน SPD ลงสาย PE แทนที่จะเข้าอุปกรณ์',
      'แรงดันกระชากหมด SPD กลับเป็นอิมพีแดนซ์สูงเหมือนเดิม',
      'เมื่อวาริสเตอร์เสื่อม ไฟแสดงสถานะเปลี่ยนสี ต้องเปลี่ยนตลับ',
    ],
    ordered: true,
    table: [
      ['ชนิด (IEC 61643-11)', 'ใช้ที่'],
      ['Type 1', 'ตู้เมนของอาคารที่มีระบบล่อฟ้า (คลื่น 10/350 µs)'],
      ['Type 2', 'ตู้เมนและตู้ย่อยทั่วไป (คลื่น 8/20 µs)'],
      ['Type 3', 'ใกล้อุปกรณ์ที่ไวต่อแรงดัน ใช้เสริม Type 2'],
    ],
    mistakes: [
      'ไม่ต่อ PE หรือใช้สาย PE ยาวและวกวน ทำให้ระบายแรงดันไม่ทัน',
      'ไม่มีเบรกเกอร์หรือฟิวส์สำรองต้นทางตามที่ผู้ผลิตกำหนด',
    ],
    sources: [S.eigSPD, S.seSPD, S.abbSPD],
  },
  earthRod: {
    title: 'หลักดิน (Earth Electrode)',
    what: 'แท่งโลหะที่ตอกลงดิน เป็นจุดต่อระหว่างระบบสายดินของอาคารกับดิน ช่วยให้โครงโลหะของอุปกรณ์มีศักย์ใกล้เคียงกับดิน และเป็นจุดอ้างอิงศักย์ดินของระบบ',
    how: [
      'สายต่อหลักดินเชื่อมหลักดินกับขั้วต่อสายดินหลักหรือบัสบาร์ PE ในตู้',
      'สาย PE จากตู้แยกไปยังโครงโลหะและขั้วดินของเต้ารับทุกจุด',
      'ระบบ TN-C-S (มาตรฐาน วสท.): เมื่อไฟรั่วลงโครง กระแสส่วนใหญ่กลับแหล่งจ่ายทาง PE และจุดเชื่อม N–PE ที่ตู้เมน ไม่ใช่ผ่านดิน กระแสจึงสูงพอให้เบรกเกอร์ตัด',
      'ระบบ TT: กระแสรั่วกลับผ่านหลักดินและเนื้อดิน กระแสต่ำจนเบรกเกอร์มักไม่ตัด จึงต้องใช้ RCD',
    ],
    ordered: true,
    note: 'ค่าความต้านทานดินขึ้นกับชนิดดินและความลึกที่ตอก ต้องวัดตรวจสอบหลังติดตั้ง · ตัวอย่าง 230 V ผ่านหลักดิน 5 Ω ได้เพียง 46 A แต่ MCB 16 A ชนิด C ต้องใช้ 80–160 A จึงตัดทันที',
    mistakes: [
      'คิดว่ามีหลักดินแล้วเบรกเกอร์จะตัดเมื่อไฟรั่ว โดยไม่ได้เชื่อม N–PE ที่ตู้เมน',
      'ต่อสายดินกับท่อน้ำหรือท่อแก๊สแทนหลักดิน',
      'ข้อต่อหลักดินหลวมหรือเป็นสนิมจนความต้านทานสูง',
    ],
    sources: [S.meaEarth, S.diwEarth, S.eigTN, S.eigTT, S.ietTT, S.ietRod, S.abbMcb],
  },

  // ---- Home wiring ----
  consumerUnit: {
    title: 'ตู้ควบคุมไฟฟ้าในบ้าน (Consumer Unit)',
    what: 'ตู้แผงย่อยในบ้านที่รับไฟจากมิเตอร์ แล้วแยกจ่ายออกเป็นวงจรย่อย เช่น แสงสว่าง เต้ารับ แอร์ โดยแต่ละวงจรมีอุปกรณ์ป้องกันของตัวเอง',
    how: [
      'เมนสวิตช์หรือเมนเบรกเกอร์ 2 ขั้วตัดทั้ง L และ N ของทั้งบ้าน',
      'ระบบ TN-C-S เชื่อม N กับ PE จุดเดียวที่ตู้เมน ด้านไฟเข้าก่อนเมนสวิตช์และ RCD',
      'บัสบาร์ L ป้อนไฟเข้าเบรกเกอร์ลูกย่อยทุกตัว บัสบาร์ N และบัสบาร์ PE รวมสายของทุกวงจร',
      'วงจรที่เสี่ยงไฟดูด เช่น เต้ารับ ใช้ RCD 30 mA หรือ RCBO ป้องกันเพิ่ม',
    ],
    ordered: true,
    note: 'เมนสวิตช์แบบตัดตอนอย่างเดียว (isolator) ไม่ได้ป้องกันกระแสเกิน การป้องกันอยู่ที่เบรกเกอร์ลูกย่อยและอุปกรณ์ต้นทาง',
    mistakes: [
      'ต่อ N ของวงจรที่อยู่ใต้ RCD ไปที่บัสบาร์ N ที่ไม่ผ่าน RCD ทำให้ RCD ทริปเอง',
      'ใช้ลูกย่อยพิกัดใหญ่กว่าสาย',
    ],
    tryIt:
      'ที่หน้า Fundamentals Electrical กด Examples แล้วเปิด B6 House distribution สับลูกย่อยไปที่ OFF ทีละตัวระหว่างจำลอง ดูว่าวงจรไหนดับ',
    sources: [S.meaEarth, S.diwEarth, S.eigTN, S.ietCU, S.eigResidential],
  },
  fluorescent: {
    title: 'หลอดฟลูออเรสเซนต์ บัลลาสต์ และสตาร์ตเตอร์',
    what: 'วงจรหลอดฟลูออเรสเซนต์แบบอุ่นไส้ (pre-heat) มีบัลลาสต์ขดลวดต่ออนุกรมกับหลอด และสตาร์ตเตอร์ต่อคร่อมหลอด',
    how: [
      'เปิดสวิตช์ สตาร์ตเตอร์เกิดการเรืองแสง (glow) ร้อนจนแผ่นไบเมทัลแตะกัน กระแสไหลผ่านไส้หลอดทั้งสองข้างเพื่ออุ่นไส้',
      'แผ่นไบเมทัลเย็นลงแล้วแยกออก กระแสถูกตัดทันที สนามแม่เหล็กในบัลลาสต์ยุบตัว เกิดแรงดันเหนี่ยวนำสูง',
      'แรงดันสูงจุดอาร์กในหลอด ไอปรอทปล่อยรังสี UV ผงฟอสเฟอร์ที่ผิวหลอดเรืองแสง',
      'หลอดติดแล้วมีความต้านทานต่ำ บัลลาสต์ทำหน้าที่จำกัดกระแสต่อไป',
    ],
    ordered: true,
    mistakes: ['ต่อหลอดตรงเข้าไฟโดยไม่มีบัลลาสต์ กระแสพุ่งจนหลอดเสีย', 'ต่อสตาร์ตเตอร์อนุกรมแทนต่อคร่อมหลอด'],
    tryIt:
      'ที่หน้า Fundamentals Electrical กด Examples แล้วเปิด B5 Fluorescent lamp ไล่สายจากสวิตช์ ผ่านบัลลาสต์ ไส้หลอดข้างหนึ่ง สตาร์ตเตอร์ แล้วไส้อีกข้าง',
    sources: [S.bcBallast, S.hyperFluor],
  },
  photoSwitch: {
    title: 'สวิตช์แสงแดด (Photo Switch, Dusk-to-Dawn)',
    what: 'สวิตช์อัตโนมัติสำหรับไฟถนนและไฟภายนอกอาคาร เปิดไฟเมื่อมืดและปิดเมื่อสว่าง',
    how: [
      'ตัวรับแสง (เช่น โฟโตเซลล์) วัดความสว่างรอบตัว',
      'ความสว่างต่ำกว่าค่าตั้ง (เช่น ราว 10 lux ตอนพลบค่ำ) รีเลย์ในตัวต่อไฟไปขั้ว L′',
      'ความสว่างสูงกว่าค่าปิด รีเลย์ตัดไฟ ค่าปิดเทียบกับค่าเปิดมี 3 แบบตามรุ่น: สูงกว่า (เปิด 70 / ปิด 105 lux) เท่ากัน (20 / 20 lux) หรือต่ำกว่า (70 / 35 lux)',
      'มีการหน่วงเวลาสั้น ๆ (หลายรุ่นราว 10 วินาที) กันไฟติด–ดับผิดจังหวะเมื่อความสว่างเปลี่ยนชั่วครู่',
    ],
    ordered: true,
    terminals: 'L ไฟเข้า · N นิวทรัลเลี้ยงวงจร · L′ ไฟออกไปหลอด',
    mistakes: ['ติดตั้งให้หันเข้าหาไฟที่ตัวเองคุม แสงจากหลอดทำให้สวิตช์ปิดไฟเอง'],
    sources: [S.lucyPhoto],
  },
  dimmer: {
    title: 'สวิตช์หรี่ไฟ (Dimmer)',
    what: 'สวิตช์ปรับความสว่างของหลอดด้วยการตัดบางส่วนของรูปคลื่นไฟ AC (phase control) แทนการลดแรงดันด้วยตัวต้านทาน',
    how: [
      'ในแต่ละครึ่งคาบ ไตรแอกยังไม่นำกระแสจนถึงมุมที่ตั้งไว้ด้วยปุ่มหมุน',
      'ถึงมุมนั้น ไตรแอกนำกระแสไปจนจบครึ่งคาบ (leading edge / forward phase)',
      'หน่วงมุมนานขึ้น พลังงานเฉลี่ยที่ไปถึงหลอดน้อยลง ไฟหรี่ลง',
    ],
    ordered: true,
    note: 'หลอดไส้หรี่ได้ดีทุกแบบ หลอด LED ต้องเป็นรุ่น dimmable และเลือกดิมเมอร์ให้เข้ากับไดรเวอร์ (บางรุ่นต้องใช้แบบ trailing edge)',
    mistakes: [
      'ใช้ดิมเมอร์กับหลอด LED ที่หรี่ไม่ได้ ทำให้ไฟกระพริบหรือเสียหาย',
      'ใช้ดิมเมอร์หลอดไฟไปคุมความเร็วมอเตอร์หรือเต้ารับ',
    ],
    sources: [S.lutronDim, S.doeDim],
  },
  energyMeter: {
    title: 'มิเตอร์ไฟฟ้า 1 เฟส (Energy Meter, kWh)',
    what: 'เครื่องวัดพลังงานไฟฟ้าที่ใช้ไปสะสมตามเวลา หน่วยเป็นกิโลวัตต์-ชั่วโมง (kWh หรือ "หน่วย") ใช้คิดค่าไฟ',
    how: [
      'วัดแรงดันระหว่าง L กับ N และวัดกระแสที่ไหลผ่านสาย L',
      'คำนวณกำลังไฟฟ้าขณะนั้น (รวมผลของ power factor)',
      'สะสมกำลังตามเวลาแล้วแสดงเป็น kWh',
    ],
    ordered: true,
    formula: 'พลังงาน (kWh) = กำลัง (kW) × เวลา (h) · แอร์ 1.2 kW เปิด 5 ชั่วโมง = 6 kWh',
    terminals: 'L-IN / N-IN จากการไฟฟ้า · L-OUT / N-OUT ไปตู้ควบคุมในบ้าน',
    mistakes: ['ต่อสายเข้า–ออกสลับกัน มิเตอร์บางรุ่นนับถอยหรือแจ้งเตือน'],
    sources: [S.eiaKwh, S.accuKwh],
  },
  emergencyLight: {
    title: 'ไฟฉุกเฉิน (Emergency Light)',
    what: 'โคมไฟที่มีแบตเตอรี่ในตัว ติดเองอัตโนมัติเมื่อไฟหลักดับ ให้แสงสว่างพอสำหรับอพยพออกจากอาคาร',
    how: [
      'ขณะมีไฟ วงจรชาร์จประจุแบตเตอรี่ ไฟ LED สีเขียวบอกว่าพร้อมใช้งาน',
      'ไฟหลักดับ วงจรตรวจจับสลับไปจ่ายจากแบตเตอรี่ทันที',
      'แบบ non-maintained ติดเฉพาะตอนไฟดับ แบบ maintained ติดตลอดเวลาและยังติดต่อเมื่อไฟดับ',
      'ปุ่มทดสอบจำลองไฟดับเพื่อตรวจแบตเตอรี่และหลอด',
    ],
    ordered: true,
    mistakes: [
      'ต่อไฟเลี้ยงผ่านสวิตช์ไฟห้อง ปิดสวิตช์แล้วไฟฉุกเฉินคิดว่าไฟดับจึงติดและใช้แบตหมด',
      'ไม่ทดสอบตามรอบ แบตเตอรี่เสื่อมโดยไม่รู้',
    ],
    sources: [S.govukEm],
  },
};

// Which card a catalog type uses.
export function guideKey(type) {
  const t = String(type || '');
  if (/^sim_emergency|^estop$/i.test(t)) return 'estop';
  if (/^sim_coil$|^coil$/.test(t)) return 'coil';
  if (/^sim_contact(NO|NC|NONC|CON)$|^(no|nc|relayChangeover)$/.test(t)) return 'auxContact';
  if (/^sim_contact\w*Delay(On|Off)$|^(no|nc|changeover)(On|Off)$/.test(t)) return 'timerContact';
  if (/^sim_rcbo/.test(t)) return 'rcbo';
  if (/StarDelta/.test(t)) return 'starDeltaMotor';
  if (/^sim_motor(TwoSpeeds|Dhalander)$/.test(t)) return 'multiSpeedMotor';
  if (/^(neutralBar|earthBar)$/.test(t)) return 'busbar';
  if (/^sim_junctionPE$/.test(t)) return 'earth';
  if (/^sim_junction|^sim_arrow/.test(t)) return 'connection';
  if (/^(sim_)?button|^estop|splitButton|^sim_emergency/i.test(t)) return 'button';
  if (/Delay(On|Off)|^ton$|^toff$|^tontoff$|^pulse$|^(no|nc|changeover)(On|Off)$/.test(t))
    return 'timer';
  if (/overload/i.test(t)) return 'overload';
  if (/^generator$|^sim_generator3ph$/.test(t)) return 'supply';
  if (
    /^sim_contactor|^contactor$|^sim_coil$|^coil$|^(sim_)?contact(NO|NC|Mixed|CON|NONC)?\d*$|^(no|nc\d?|relayChangeover)$/i.test(
      t,
    )
  )
    return 'contactor';
  if (/^sim_(tm)?[Bb]reaker|^sim_rcbo|^breaker\d?$/.test(t)) return 'mcb';
  if (
    /^sim_lamp|^lamp$|^blinkLamp$|^incandescentLamp$|^stackLight$|^ledLampAC$|^workLight$|^warningBeacon$/.test(
      t,
    )
  )
    return 'lamp';
  if (
    /^motor3$|^sim_motor3ph$|StarDelta|Dhalander|TwoSpeeds|3ph$|^chainHoist$|^rollingDoor$/.test(t)
  )
    return 'motor';
  if (/^(oneWay|twoWay|intermediate|twoGang)Switch$/.test(t)) return 'houseSwitch';
  if (/^(socketOutlet|neutralBar|earthBar)$/.test(t)) return 'socket';
  // Sensors before the generic roller/switch rules: the roller variants _v2.._v5 are sensors.
  if (/^level|^levelSensor$|^sim_roller\w*_v3$/.test(t)) return 'level';
  if (/^pressure|^pressureSensor$|^boosterStation$|^sim_roller\w*_v2$/.test(t)) return 'pressure';
  if (/^flow|^flowSensor$|^sim_roller\w*_v4$/.test(t)) return 'flow';
  if (/^temperature|^thermalSensor$|^sim_roller\w*_v5$/.test(t)) return 'thermostat';
  if (/^beamSensor$|^e3z$/.test(t)) return 'photoSensor';
  if (/^inductiveSensor$/.test(t)) return 'proximity';
  if (/^limit|^sim_roller/.test(t)) return 'limit';
  if (/^sim_switch|^switch(\d|NC|Mixed)?$|^changeover$|^crossover$/.test(t)) return 'selector';
  if (/^sim_fuseSwitch|^fuseSwitch|^sim_isolator/.test(t)) return 'isolator';
  if (/^sim_fuse|^fuse\d?$/.test(t)) return 'fuse';
  if (/^sim_motorBreaker|^motorBreaker/.test(t)) return 'mpcb';
  if (/^sim_rccb/.test(t)) return 'rcd';
  if (/^sim_phaseFailure$|^rm17$/.test(t)) return 'phaseRelay';
  if (/^sim_sourceL[123]$|^l[123]$/.test(t)) return 'phase';
  if (/^sim_sourceN$|^neutral$/.test(t)) return 'neutral';
  if (/^sim_source(PE|Gnd)$|^earth$/.test(t)) return 'earth';
  if (/^sim_sourcePlus$|^positive$/.test(t)) return 'dcPlus';
  if (/^sim_sourceNegative$|^negative$/.test(t)) return 'dcMinus';
  if (/^sim_source|^(l1|l2|l3|neutral|earth|positive|negative)$/.test(t)) return 'supply';
  if (/^sim_powerSupply|^(sim_)?battery$/.test(t)) return 'dcSupply';
  if (/^sim_coilSolenoid$|^solenoid$|^inletValve$/.test(t)) return 'solenoid';
  if (/^sim_coilLatch$|^toggleRelay$|^latch(Set|Reset)$/.test(t)) return 'impulse';
  if (/^sim_coilFlasher$|^flasher$/.test(t)) return 'flasher';
  if (/^counter$/.test(t)) return 'counter';
  if (/^(sim_)?diode$/.test(t)) return 'diode';
  if (/^terminalBlock/.test(t)) return 'terminalBlock';
  if (/^fluke101$/.test(t)) return 'multimeter';
  if (/^(sim_)?buzzer$|^sim_ring$|^sim_siren$/.test(t)) return 'buzzer';
  if (
    /^sim_motor1ph$|^motorSCL4$|^motor$|^ceilingFan$|^(waterPump|ventFan|beltConveyor|tankMixer|compressorLoad)$/.test(
      t,
    )
  )
    return 'motor1ph';
  if (/^(sim_)?motorDC$|^coolantPump$/.test(t)) return 'motorDC';
  if (/^heatElement$|^ovenLoad$/.test(t)) return 'heater';
  if (/^liftMagnet$/.test(t)) return 'liftMagnet';
  if (/^airDamper$/.test(t)) return 'damper';
  if (/^consumerUnit6?$/.test(t)) return 'consumerUnit';
  if (/^controlTransformer$/.test(t)) return 'controlTransformer';
  if (/^(panelVoltmeter|panelAmmeter|voltSelector)$/.test(t)) return 'panelMeter';
  if (/^currentTransformer$/.test(t)) return 'currentTransformer';
  if (/^timeSwitch$/.test(t)) return 'timeSwitch';
  if (/^pirSwitch$/.test(t)) return 'pirSwitch';
  if (/^surgeProtector$/.test(t)) return 'surgeProtector';
  if (/^earthRod$/.test(t)) return 'earthRod';
  if (/^(fluorescentTube|magneticBallast|glowStarter)$/.test(t)) return 'fluorescent';
  if (/^photoSwitch$/.test(t)) return 'photoSwitch';
  if (/^dimmerSwitch$/.test(t)) return 'dimmer';
  if (/^energyMeter$/.test(t)) return 'energyMeter';
  if (/^emergencyLamp$/.test(t)) return 'emergencyLight';
  return null;
}

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const table = (rows) =>
  `<table><thead><tr>${rows[0].map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .slice(1)
    .map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;

// What one variant does when the shared card describes another contact arrangement.
const variantNotes = {
  sim_phaseFailure:
    'Phase Failure Relay ในแบบจำลองนี้ตรวจว่ามีไฟครบ 3 เฟสเท่านั้น ไม่ตรวจลำดับเฟส ถ้าสลับ L1 กับ L2 รีเลย์ยังทำงานและมอเตอร์หมุนกลับทาง ต้องการตรวจลำดับเฟสให้ใช้ RM17TG20',
  rm17: 'RM17TG20 ตรวจลำดับเฟสด้วย ถ้าสลับสองเฟส รีเลย์จะปล่อยหน้าสัมผัส',
  overloadChangeover:
    'ตัวที่เลือกเป็นหน้าสัมผัสช่วยแบบเปลี่ยนทางที่แตะเพื่อจำลองการทริป ไม่มีขั้วกำลังและไม่มี 95–98 · 11 เป็นขั้วร่วม ปกติ 11–12 ต่อ ทริปแล้ว 11–14 ต่อ ใช้ 11–12 ในวงจรคอยล์ และ 11–14 ต่อหลอดเตือน',
  sim_emergencyNO:
    'ตัวที่เลือกมีเฉพาะหน้าสัมผัส NO 13–14 กดแล้ววงจรนี้ต่อ ใช้ส่งสัญญาณแจ้งสถานะเท่านั้น การหยุดเครื่องต้องใช้หน้าสัมผัส NC 11–12 ตามคำอธิบายด้านล่าง',
  sim_emergencyCON:
    'ตัวที่เลือกเป็นแบบเปลี่ยนทาง 11 เป็นขั้วร่วม กดแล้ว 11–12 (NC) ตัด และ 11–14 (NO) ต่อ ใช้ 11–12 ในวงจรหยุด',
  sim_rollerCON: 'ตัวที่เลือกเป็นแบบเปลี่ยนทาง 11 เป็นขั้วร่วม เมื่อถูกกด 11–12 (NC) ตัด และ 11–14 (NO) ต่อ',
};
for (const kind of ['rcbo', 'rccb'])
  variantNotes[`sim_${kind}Breaker4p`] =
    'ตัวที่เลือกเป็นแบบ 4 ขั้ว สาย L1 L2 L3 และ N ผ่านแกนเดียวกันทั้งหมด ผลรวมกระแสทุกเส้น (คิดทิศทาง) เป็นศูนย์ = ปกติ การเทียบเฉพาะ L กับ N ใช้ได้กับแบบ 2 ขั้วเท่านั้น';

// The card body (no wrapper), or '' when the type has no card yet.
export function guideBody(type) {
  const g = guides[guideKey(type)];
  if (!g) return '';
  const list = (items, ordered) =>
    `<${ordered ? 'ol' : 'ul'}>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;
  return [
    variantNotes[type] ? `<p class="guide-note"><b>รุ่นที่เลือก</b> ${esc(variantNotes[type])}</p>` : '',
    `<p class="guide-what">${esc(g.what)}</p>`,
    g.how ? `<h4>ทำงานอย่างไร</h4>${list(g.how, g.ordered)}` : '',
    g.formula ? `<p class="guide-formula">${esc(g.formula)}</p>` : '',
    g.table ? table(g.table) : '',
    g.note ? `<p>${esc(g.note)}</p>` : '',
    g.terminals ? `<h4>ขั้วต่อ</h4><p>${esc(g.terminals)}</p>` : '',
    ...(g.extra || []).map(([h, p]) => `<h4>${esc(h)}</h4><p>${esc(p)}</p>`),
    g.mistakes ? `<h4>ข้อผิดพลาดที่พบบ่อย</h4>${list(g.mistakes, false)}` : '',
    g.tryIt ? `<p class="guide-try"><b>ลองใน RelayLab</b> ${esc(g.tryIt)}</p>` : '',
    g.sources?.length
      ? `<h4>แหล่งอ้างอิง</h4><ul class="guide-src">${g.sources
          .map(
            ([label, url]) =>
              `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`,
          )
          .join('')}</ul>`
      : '',
  ].join('');
}

export function guideTitle(type) {
  return guides[guideKey(type)]?.title || '';
}

// For tests and the review doc: every card key with its sources.
export const guideKeys = () => Object.keys(guides);
export const guideSources = (key) => guides[key]?.sources || [];

// Collapsible card for the 2D inspector; remembers whether the reader keeps it open.
export function guideCard(type) {
  const body = guideBody(type);
  if (!body) return '';
  let open = true;
  try {
    open = localStorage.getItem('relaylab.guideOpen') !== 'false';
  } catch {}
  return `<details class="guide-card"${open ? ' open' : ''}><summary>หลักการทำงาน · ${esc(guideTitle(type))}</summary><div class="guide-body">${body}</div></details>`;
}
