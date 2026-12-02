// One-off: generates scripts/seed-data.json from the real, verified content
// originally sourced from the live gespensions.com.gh site. Already run once;
// scripts/seed.php reads the committed seed-data.json, not this script. Only
// re-run this if the underlying data below is deliberately updated by hand.
// Not part of the app.
import { writeFileSync } from 'fs';

function withOrder(rows) {
  return rows.map((row, i) => ({ ...row, sort_order: i }));
}

const boardMembers = withOrder([
  { name: 'Chief Mahama Andani', role: 'Chairman, Board of Trustees', bio: 'Chief Mahama Andani is a driven and disciplined individual with a strong foundation in education and leadership. He prioritizes effective time management, attention to detail, and ongoing learning. With a wealth of experience in leadership roles, including headmaster positions at Savelugu Secondary School, Wulensi Senior High School, and Kalpohini Senior High School, as well as Chairman of the Board of Directors at Bonzali Rural Bank. Chief Mahama Andani is well-equipped to make a significant impact. He currently serves as the Board Chairman of the GES Occupational Pension Scheme.', is_institution: false, photo_url: '/assets/images/board/chief-mahama-andani.webp' },
  { name: 'Dr. Christian Addai-Poku', role: 'Board Member', bio: 'With over 26 years of experience in the education sector, Christian is an educationist who has served in various union roles including as the Vice President and President of the National Association of Graduate Teachers (NAGRAT)and the President Education International, Africa Region. He is the Registrar of the National Teaching Council.\n\nHe holds PHD in Educational Leadership, an Mphil in Educational Administration, a Bachelor’s Degree in Education and a Diploma in Pension Fund Management. He is a Chartered Pension Analyst Manager and a Fellow of American Association of Financial Management (AAFM)', is_institution: false, photo_url: '/assets/images/board/christian-addai-poku.webp' },
  { name: 'King Ali Awudu', role: 'Board Member', bio: 'King Ali Awudu is an educationist with 15 years’ experience in the education sector and current President of the Coalition of Concerned Teachers, Ghana. He also holds a BSc. Biological Sciences from KNUST, a Diploma in Education from University of Education, Winneba, an Executive Certificate in Pension Fund Management from AUCC and an Advance Certificate of Cisco Network Administrator. He also holds an Executive Masters in Business Administration with the Ghana Institute of Management and Professional Administration.', is_institution: false, photo_url: '/assets/images/board/king-ali-awudu.webp' },
  { name: 'Anna Pearl Akiwumi Siriboe', role: 'Board Member', bio: 'With over 28 years of experience as a lawyer, Anna Pearl Akiwumi Siriboe currently serves as Chief State Attorney and Director of the Energy Division at the Office of the Attorney General and Ministry of Justice. Pearl holds a distinguished academic background, including a Master’s in Business Administration from Rice University, an LLM in International Economic Law from the University of Houston, a Professional Certificate in Law from the Ghana School of Law, and a Bachelor’s degree in Law and Political Science from the University of Ghana. Additionally, she has distinguished certifications in Energy Law.\n\nPearl is a notary public and has been awarded the honorary Order of the Volta in recognition of her outstanding service to the country particularly for her contributions to the legal team that handled the maritime boundary arbitration between Ghana and Cote D’Ivoire. Her extensive professional training spans pensions management, health administration, and other areas crucial to economic development. As an expert in the energy sector, she is accordingly a valued member of Ghana’s maritime technical committee. Pearl’s areas of specialization encompass arbitration (both local and international), pension management, trade, and health law.\n\nRecognized for her expansive expertise, Pearl serves diligently on several prominent boards, including the Ghana Standards Authority, the Food and Drugs Authority, the Ghana Education Service Occupational Pension Scheme (GESOPS), and the Allied Health Professions Council, among others.', is_institution: false, photo_url: '/assets/images/board/anna-pearl-akiwumi-siriboe.webp' },
  { name: 'Richmond Sakyi', role: 'Board Member', bio: 'Richmond is an administrator and a Unionist with over 10 years of experience in the education industry and teacher unionism. He is currently the Regional Chairman of the Three Bono Regions and chairs the Constitutional Review Committee of the Teachers and Educational Workers Union (TEWU)\n\nHe holds Bachelor’s Degree in Business Administration, Master’s in Management and Human Resource Strategy and Certificate in Pensions Administration.', is_institution: false, photo_url: '/assets/images/board/richmond-sakyi.webp' },
  { name: 'Herbert Forson Ako', role: 'Board Member', bio: 'Herbert is a teacher by profession with 19years experience. He holds a BSc in Computer Science; Diploma in Basic Education form the University of Cape Coast (UCC) and a Certificate from the Ada Training College (ADACOE) and a Master’s Degree in Educational Management and Practice from the Methodist University. He was a Board Member of the CCT Fund for 4years. Herbert is currently the General Secretary of the Coalition of Concerned Teachers, Ghana (CCT), a position he has held for four (4) years.', is_institution: false, photo_url: '/assets/images/board/herbert-forson-ako.webp' },
  { name: 'Elvis Prince Biney', role: 'Board Member', bio: 'Elvis is an educationist with 13years experience with the Ghana Education Service. He has served in several unions roles and currently serving as District Chairman and National Councilor of the Ghana National Association of Teachers (GNAT). Elvis holds Bachelor’s Degree in Education and Social Sciences (Geography and Economics).', is_institution: false, photo_url: '/assets/images/board/elvis-prince-biney.webp' },
  { name: 'Eric Kofi Agbe-Carbonu', role: 'Board Member', bio: 'Eric is an educationist with about 26 years of experience in the education sector. He has been heavily involved in union activities and has served in several leadership positions with the National Association of Graduate Teachers (NAGRAT) including as Regional Chairman, National Vice President and currently as the National President. He holds a Bachelor’s Degree in Education and a Diploma in Geography.', is_institution: false, photo_url: '/assets/images/board/eric-kofi-agbe-carbonu.webp' },
  { name: 'Thomas Tanko Musah', role: 'Board Member', bio: 'Thomas is a professional teacher and a Unionist with over 25years of experience in education and unionism. He is also an HR practitioner and currently the General Secretary of the Ghana National Association of Teachers (GNAT), a position he has held from December 2019.\n\nThomas holds a Master’s in Educational Administration, a Master’s in Human Rights, both from the University of Education, Winneba, an EMBA Human Resource Option at the University of Ghana Business School and a Post Graduate Certificate in Labour Policy, University of Cape Coast.', is_institution: false, photo_url: '/assets/images/board/thomas-tanko-musah.webp' },
  { name: 'Isaac Baah', role: 'Board Member', bio: 'Isaac is a professional teacher and a Unionist with over 23 years of experience in the education industry and teacher unionism.\n\nHe is currently the Head of Salaries and Compensations at the Ghana National Association of Teachers Headquarters.\n\nHe holds Bachelor’s Degree in Law, M.Ed in Education and Administration, an Executive Master’s in Leadership and Governance, Certificate in Pensions Administration, Certificate in Monitoring and Evaluation and B.Ed. Childhood Care and Development.', is_institution: false, photo_url: '/assets/images/board/isaac-baah.webp' },
  { name: 'Azortibah King James', role: 'Board Member', bio: 'King James has over ten years extensive knowledge in Industrial Relations as a member of TEWU Management Committee. Consistently working to ensure fair treatment, improved working conditions, and protection of the rights and interests of the Sixty-Five Thousand (65,000) members of Teachers and Educational Workers Union (TEWU) of TUC.\n\nKing James is a Qualified Finance Professional with over twenty years’ (20) experience in Financial Management, Risk Assessment, and Compliance. Proven track record of optimizing processes, ensuring accurate financial reporting, and driving organizational success. King James is currently the General Secretary of TEWU.', is_institution: false, photo_url: '/assets/images/board/azortibah-king-james.webp' },
  { name: 'Matilda Awia Azuimah', role: 'Board Member', bio: 'Matilda is a prominent legal professional in Ghana, known for serving as the Head of Legal at the Ministry of Education, a government nominee on various education-related councils like the University for Development Studies (UDS) Governing Council, and involved in key national education initiatives, representing the Ministry in official capacities and reports. Aside being a Board of Trustee for the GES Occupational Pension Scheme, she also serves on the Board of the National Service Authority.', is_institution: false, photo_url: '/assets/images/board/matilda-awia-azuimah.webp' },
  { name: 'Dr. Millicent deGraft-Johnson', role: 'Board Member', bio: 'Dr. Millicent deGraft-Johnson is a seasoned economist with over 19 years of experience contributing to the shaping of economic policy and financial strategy at the Ministry of Finance. She brings deep expertise in finance, policy analysis, economic research, treasury operations, and data interpretation, supporting clear, evidence-based decision-making.\n\nShe has served as a Council Member of the Ghana Immigration Service, where she contributed strategic economic insight to organisational planning, oversight, and long-term decision-making.\n\nMillicent holds a PhD and an MS in Development Economics, combining strong academic and research foundations with extensive practical experience in public-sector finance and policy.', is_institution: false, photo_url: '/assets/images/board/millicent-degraft-johnson.webp' },
  { name: 'Prof Ernest Kofi Davis', role: 'Board Member', bio: 'Professor Ernest Kofi Davis holds a Ph.D. degree in Mathematics Education from Monash University in Australia, an MA degree in Mathematics Education from Hiroshima University in Japan, and a B.Ed. degree in Mathematics from the University of Cape Coast. He is a Professor of Mathematics Education and the Acting Director-General of Ghana Education Service. He is the immediate past Provost of the College of Education Studies at the University of Cape Coast.\n\nHe has taught mathematics at various levels of education for many years. His areas of research interest include teaching and learning of Mathematics content with emphasis on foundational learning and sociocultural issues in mathematics education. He has been involved in a number of international research projects funded by international agencies such as the Japan International Cooperation Agency (JICA), USAID and DANIDA.\n\nHe has won a number of awards, namely Japan International Cooperation Agency (JICA) scholarship, Monash Graduate Scholarship (MGS), Monash International Post Graduate Scholarship (MIPRS), and the British Academy Visiting Scholar Award to the University of Bath in the United Kingdom. He has a number of publications to his credit. He has served and continues to serve on a number of national and international committees and boards.', is_institution: false, photo_url: '/assets/images/board/ernest-kofi-davis.webp' },
  { name: 'Petra Trust', role: 'Independent Trustee', bio: 'The Independent Trustee is a representative from Petra Trust, a corporate trustee dedicated to providing its clients and customers with top-notch pensions services guaranteed to secure ones future.', is_institution: true, photo_url: null },
]);

const managementTeam = withOrder([
  { name: 'Okyeame Sarfo', role: 'Head of Secretariat', bio: 'Okyeame has 10 years’ work experience, 8 of which has been in the finance and pensions industry. He holds an MBA from the University of Ghana, a BSc in Business Administration from Ashesi University and a certificate in Investment of Pension Fund Assets.', photo_url: '/assets/images/team/okyeame-sarfo.webp' },
  { name: 'Kwabena Kyei Okrah', role: 'Head of Operations', bio: 'Kwabena has been in the Pensions Industry for close to 10years. He has worked in different capacities as a Business Development Officer and a Relationship Manager.\n\nHe currently holds a Master’s Degree in Communication and a Degree in Public Relations.', photo_url: '/assets/images/team/kwabena-kyei-okrah.webp' },
  { name: 'David Hadjor', role: 'Head of IT', bio: 'David is a Systems Analyst with over a decade’s experience in IT Systems Implementation and Administration, Infrastructure Management and IT Service Delivery.\n\nHe holds a Master’s Degree in Information and Communication Engineering, a BSc in Computer Science and certificates in Cybersecurity Analysis. David is a Certified Information Systems Auditor (CISA).', photo_url: '/assets/images/team/david-hadjor.webp' },
  { name: 'Maxwell Atadja', role: 'Head of Finance', bio: 'Maxwell is a Chartered Accountant with more than 20 years progressive experience in financial management, program management, financial analyses, and taxation.\n\nHe has worked in the FMCG, taxation, donor funding and the pensions industries. He holds a BSc. Degree in Accounting and an MSc. in Accounting and Finance from the University of Ghana, Legon, an Executive MBA from GIMPA, and an MSc in Pensions Management from the University of Professional Studies. He has a Certificate in Pensions Administration from the National Pensions College. He is a fellow of the ICAG and also holds professional qualifications with CITG, GISI, and CISI.', photo_url: '/assets/images/team/maxwell-atadja.webp' },
  { name: 'Diana Heymann Ruttmern', role: 'Head of Internal Audit & Compliance', bio: 'Diana is a Chartered Accountant by profession with over 19 years’ experience in Auditing, Project Management, Banking and Finance. She worked as a Trainee Accountant and rose to the position of an Audit manager. She has worked with various Financial Institutions in Ghana as the Head of Internal Audit and Control, Divisional Head of Audit and Compliance and Divisional Head of Finance and Treasury.\n\nShe is a member of the Institute of Chartered Accountants Ghana, holds an Executive MBA in project management from the University of Ghana and has a certificate in Risk Management.', photo_url: '/assets/images/team/diana-heymann-ruttmern.webp' },
  { name: 'Diana Efakor Soglo', role: 'Head, Investment Monitoring', bio: 'Diana has over twelve years progressive professional experience in the insurance and pensions industry. Her focus in the industry is on pension scheme administration and pension portfolio monitoring. Prior to joining GESOPS, she worked in various non-bank financial institutions as an Actuarial Trainee, Premium Administration Officer, Fund Administration and Investment Officer and a Fund Administration and Investment Manager.\n\nDiana has an MSc in Risk Management from the University of Southampton in UK and a BSc in Actuarial Science from the University of Cape Coast. She has a Ghana Stock Exchange course certification and National Pensions College certification', photo_url: '/assets/images/team/diana-efakor-soglo.webp' },
]);

const serviceCategories = withOrder([
  { label: 'Fund Managers', description: 'Advise the Board of Trustees on how and where to invest pension funds and assets in accordance with the National Pensions Act, 2008 (Act 766).', providers: ['IC Asset Managers', 'InvestCorp Asset Management Ltd', 'WAICA Re Capital Limited'] },
  { label: 'Custodian', description: 'Holds pension fund assets in trust for members and settles transactions related to the administration of pension fund investments, including the collection of dividends.', providers: ['Universal Merchant Bank Limited'] },
  { label: 'Administrator', description: 'Processes data in accordance with regulatory compliance from the Custodian, Fund Managers, and the Controller and Accountant General’s Department, ensuring members receive accurate and timely information.', providers: ['Apex Trustee Limited'] },
]);

const districtZones = withOrder([
  { zone_name: 'Zone One' },
  { zone_name: 'Zone Two' },
  { zone_name: 'Zone Three' },
  { zone_name: 'Zone Four' },
]);

const pastTrustees = withOrder([
  { name: 'Nathaniel Otoo', role: 'Chairman', appointed: 'Jan 2018', exited: 'May 2025' },
  { name: 'Mustapha Iddrisu', role: 'Chairman', appointed: '2016', exited: 'Jan 2018' },
  { name: 'Seth Oduro Boadu', role: 'Member', appointed: 'Feb 2016', exited: 'Mar 2019' },
  { name: 'Godfred Sepenu', role: 'Member', appointed: 'Feb 2016', exited: 'Apr 2021' },
  { name: 'Abena Gyamera', role: 'Member', appointed: 'Feb 2016', exited: 'Jul 2021' },
  { name: 'David Ofori Acheampong', role: 'Member', appointed: 'Feb 2016', exited: 'Jul 2021' },
  { name: 'Kwamena Ahenakwa-Quarshie', role: 'Member', appointed: 'Feb 2016', exited: 'Jul 2021' },
  { name: 'Alexander Kwaku Agyei-Frimpong', role: 'Member', appointed: 'Feb 2016', exited: 'Jul 2022' },
  { name: 'Augustine Saakuur-Karbo', role: 'Member', appointed: 'Sep 2016', exited: 'Apr 2021' },
  { name: 'Enoch H Cobbina', role: 'Member', appointed: 'Jan 2018', exited: 'Mar 2019' },
  { name: 'Anthony Boateng', role: 'Member', appointed: 'Jan 2018', exited: 'Aug 2022' },
  { name: 'Wilhelmina Asamoah', role: 'Member', appointed: 'Apr 2019', exited: 'Mar 2023' },
  { name: 'Mark Yaw Dankyira Korankye', role: 'Member', appointed: 'May 2021', exited: 'Feb 2025' },
  { name: 'Kwasi Opoku-Amankwa', role: 'Member', appointed: 'Sep 2022', exited: 'Mar 2023' },
  { name: 'Eric Nkansah', role: 'Member', appointed: 'Mar 2023', exited: 'Feb 2025' },
  { name: 'Sampson Akligoh', role: 'Member', appointed: 'Jan 2018', exited: 'Apr 2025' },
  { name: 'Daniel Dweteh-Agyare', role: 'Member', appointed: 'Mar 2023', exited: 'May 2025' },
]);

const DL_BASE = 'https://www.gespensions.com.gh/bfd_download/';
const annualReports = withOrder([
  { title: 'Audited Financial Report (2025)', group_label: '2020 - 2025', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2025/`, file_size_label: 'PDF, 2.54 MB', published_date: '2026-07-17' },
  { title: 'Audited Financial Report (2024)', group_label: '2020 - 2025', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2024/`, file_size_label: 'PDF, 4.48 MB', published_date: '2025-06-24' },
  { title: 'Audited Financial Report (2023)', group_label: '2020 - 2025', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2023/`, file_size_label: 'PDF, 1.44 MB', published_date: '2024-07-03' },
  { title: 'Audited Financial Report (2022)', group_label: '2020 - 2025', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2022/`, file_size_label: 'PDF, 918.92 KB', published_date: '2023-07-10' },
  { title: 'Audited Financial Report (2021)', group_label: '2020 - 2025', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2021/`, file_size_label: 'PDF, 10.94 MB', published_date: '2022-09-15' },
  { title: 'Audited Financial Report (2020)', group_label: '2016 - 2020', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2020/`, file_size_label: 'PDF, 9.26 MB', published_date: '2022-09-15' },
  { title: 'Audited Financial Report (2019)', group_label: '2016 - 2020', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2019/`, file_size_label: 'PDF, 74.38 MB', published_date: '2022-09-15' },
  { title: 'Audited Financial Report (2018)', group_label: '2016 - 2020', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2018/`, file_size_label: 'PDF, 12.70 MB', published_date: '2022-09-15' },
  { title: 'Audited Financial Report (2016-2017)', group_label: '2016 - 2020', file_url: `${DL_BASE}ghana-education-service-occupational-pension-scheme-audited-financial-report-2016-2017/`, file_size_label: 'PDF, 6.99 MB', published_date: '2022-09-15' },
]);

const memberEngagementReports = withOrder([
  { title: 'Western and Western-North Region', group_label: '2025', file_size_label: 'PDF, 651.47 KB', published_date: '2025-06-20' },
  { title: 'Northern, Savannah and North East Region', group_label: '2025', file_size_label: 'PDF, 366.40 KB', published_date: '2025-06-10' },
  { title: 'Bono, Bono East and Ahafo Region', group_label: '2024', file_size_label: 'PDF, 338.04 KB', published_date: '2024-11-08' },
  { title: 'Central Region', group_label: '2024', file_size_label: 'PDF, 322.57 KB', published_date: '2024-11-08' },
  { title: 'Central Region (June)', group_label: '2024', file_size_label: 'PDF, 321.19 KB', published_date: '2024-06-26' },
  { title: 'Ashanti Region', group_label: '2024', file_size_label: 'PDF, 340.42 KB', published_date: '2024-04-22' },
  { title: 'Upper East Region', group_label: '2023', file_size_label: 'PDF, 290.79 KB', published_date: '2023-12-07' },
  { title: 'Western and Western North Regions', group_label: '2023', file_size_label: 'PDF, 306.53 KB', published_date: '2023-12-07' },
  { title: 'Volta and Oti Regions', group_label: '2023', file_size_label: 'PDF, 308.19 KB', published_date: '2023-09-12' },
  { title: 'Northern, Savannah and North East Region', group_label: '2023', file_size_label: 'PDF, 306.46 KB', published_date: '2023-07-27' },
  { title: 'Upper West Region', group_label: '2023', file_size_label: 'PDF, 300.25 KB', published_date: '2023-06-01' },
  { title: 'Eastern Region', group_label: '2022', file_size_label: 'PDF, 319.93 KB', published_date: '2023-06-01' },
  { title: 'Greater Accra Region', group_label: '2022', file_size_label: 'PDF, 382.30 KB', published_date: '2022-12-07' },
  { title: 'Central Region', group_label: '2022', file_size_label: 'PDF, 331.23 KB', published_date: '2022-12-07' },
  { title: 'Ashanti Region', group_label: '2022', file_size_label: 'PDF, 318.77 KB', published_date: '2022-09-15' },
  { title: 'Bono, Ahafo and Bono East Regions', group_label: '2022', file_size_label: 'PDF, 336.33 KB', published_date: '2022-09-15' },
  { title: 'Western & Western North, Upper West, Oti & Volta, Northern/Savannah/North-East, Greater Accra and Eastern Regions, plus a National Summary Report', group_label: '2021', file_size_label: 'PDF archive', published_date: '2022-05-01' },
]);

const forms = withOrder([
  { title: 'Retirement Withdrawal Form', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-retirement-withdrawal-form/`, file_size_label: 'PDF, 324.71 KB' },
  { title: 'Beneficiary Withdrawal Form', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-beneficiary-withdrawal-form/`, file_size_label: 'PDF, 351.05 KB' },
  { title: 'Contributor Enrolment Form-1', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-contributor-enrolment-form-1/`, file_size_label: 'PDF, 638.12 KB' },
  { title: 'Contributor Enrolment Forms-2', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-contributor-enrolment-forms-2/`, file_size_label: 'PDF, 293.87 KB' },
  { title: 'Beneficiary Update Form', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-beneficiary-update-form/`, file_size_label: 'PDF, 448.81 KB' },
  { title: 'Account Maintenance Form', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-account-maintenance-form/`, file_size_label: 'PDF, 275.64 KB' },
  { title: 'Porting Form', group_label: 'Member Forms', file_url: `${DL_BASE}gesops-porting-form/`, file_size_label: 'PDF, 271.10 KB' },
]);

function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const LIVE_NEWS_PAGE = 'https://www.gespensions.com.gh/news/';
const newsArticlesRaw = [
  { title: 'GESOPS: Member Data Collection Exercise', published_date: '2024-04-22' },
  { title: 'GES Occupational Pensions Scheme (GESOPS) holds maiden Stakeholders Meeting', published_date: '2023-11-14' },
  { title: 'GESOPS Scholarship Opportunities', published_date: '2022-09-20' },
  { title: 'Changes in the Pensions Law, PNDC 247 to Act 766 as Amended in 2014 (Act 833)', published_date: '2022-03-25' },
  { title: 'Mandatory Tier 1 and Tier 2 Newsletter, GESOPS', published_date: '2021-03-11' },
  { title: 'GESOPS Commences Tier-2 Retirement Payments', published_date: '2020-07-05' },
  { title: 'NPRA', published_date: '2020-06-30' },
  { title: 'SSNIT', published_date: '2020-06-30' },
];
const newsArticles = withOrder(
  newsArticlesRaw.map((a) => ({ ...a, slug: slugify(a.title), tag: 'Announcement', body: '', external_url: LIVE_NEWS_PAGE })),
);

// Hero banner — the real text currently rendered by src/components/sections/Hero.tsx.
// banner_image_url/alt stay null: today's hero has no photo, just the crafted
// (non-photographed) laptop mockup, which the public site keeps showing
// whenever no banner image has been set through the CMS.
const heroBanner = {
  ribbon_text: 'Regulated by NPRA · Act 766',
  headline: 'Securing the retirement of Ghana Education Service staff',
  headline_accent: 'Ghana Education Service',
  subtext: 'GESOPS is your Tier-2 Occupational Pension Scheme, managed professionally and paid promptly for every GES member’s peace of mind.',
  primary_cta_label: 'Register via USSD',
  secondary_cta_label: 'Member Portal Login',
  banner_image_url: null,
  banner_image_alt: null,
};

// Carousel — the real photos currently hardcoded in CommunityStrip.tsx,
// referenced by their existing public/ path rather than re-uploaded.
const carouselSlides = withOrder([
  { image_url: '/assets/images/carousel/02-students-reading-classroom.jpg', alt_text: 'Two students reading together in a classroom in the Oti Region of Ghana' },
  { image_url: '/assets/images/carousel/01-teacher-assisting-student.jpg', alt_text: 'A teacher assisting a pupil with schoolwork in a Ghanaian classroom' },
  { image_url: '/assets/images/carousel/05-tamale-market.jpg', alt_text: 'Community members at a busy market in Tamale, Ghana' },
  { image_url: '/assets/images/carousel/04-accra-skyline.jpg', alt_text: 'Modern office skyline in Accra, Ghana' },
]);

const output = {
  hero_banner: heroBanner,
  carousel_slides: carouselSlides,
  board_members: boardMembers,
  management_team: managementTeam,
  service_categories: serviceCategories,
  district_representatives: districtZones,
  past_trustees: pastTrustees,
  annual_reports: annualReports,
  member_engagement_reports: memberEngagementReports,
  forms,
  news_articles: newsArticles,
};

writeFileSync(new URL('./seed-data.json', import.meta.url), JSON.stringify(output, null, 2));
console.log('Wrote scripts/seed-data.json');
