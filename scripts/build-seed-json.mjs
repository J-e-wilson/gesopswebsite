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
  { name: 'Chief Mahama Andani', role: 'Chairman, Board of Trustees', bio: 'A strong foundation in education and leadership, with headmaster experience at multiple secondary schools.', is_institution: false, photo_url: '/assets/images/board/chief-mahama-andani.webp' },
  { name: 'Dr. Christian Addai-Poku', role: 'Board Member', bio: 'Over 26 years in the education sector, with union leadership roles and advanced certifications in pension management.', is_institution: false, photo_url: '/assets/images/board/christian-addai-poku.webp' },
  { name: 'King Ali Awudu', role: 'Board Member', bio: 'Educationist with 15 years’ experience, currently President of the Coalition of Concerned Teachers, Ghana.', is_institution: false, photo_url: '/assets/images/board/king-ali-awudu.webp' },
  { name: 'Anna Pearl Akiwumi Siriboe', role: 'Board Member', bio: 'A lawyer with over 28 years of experience, currently Chief State Attorney and Director of the Energy Division, Office of the Attorney General.', is_institution: false, photo_url: '/assets/images/board/anna-pearl-akiwumi-siriboe.webp' },
  { name: 'Richmond Sakyi', role: 'Board Member', bio: 'Administrator with over 10 years of experience in the education industry and teacher unionism.', is_institution: false, photo_url: '/assets/images/board/richmond-sakyi.webp' },
  { name: 'Herbert Forson Ako', role: 'Board Member', bio: 'Teacher with 19 years’ experience, currently General Secretary of the Coalition of Concerned Teachers, Ghana.', is_institution: false, photo_url: '/assets/images/board/herbert-forson-ako.webp' },
  { name: 'Elvis Prince Biney', role: 'Board Member', bio: 'Educationist with 13 years’ GES experience, serving as District Chairman and National Councilor of GNAT.', is_institution: false, photo_url: '/assets/images/board/elvis-prince-biney.webp' },
  { name: 'Eric Kofi Agbe-Carbonu', role: 'Board Member', bio: 'Educationist with about 26 years of experience, currently National President of NAGRAT.', is_institution: false, photo_url: '/assets/images/board/eric-kofi-agbe-carbonu.webp' },
  { name: 'Thomas Tanko Musah', role: 'Board Member', bio: 'Professional teacher with over 25 years in education and unionism, serving as General Secretary of GNAT.', is_institution: false, photo_url: '/assets/images/board/thomas-tanko-musah.webp' },
  { name: 'Isaac Baah', role: 'Board Member', bio: 'Professional teacher with over 23 years of experience, currently Head of Salaries and Compensations at GNAT Headquarters.', is_institution: false, photo_url: '/assets/images/board/isaac-baah.webp' },
  { name: 'Azortibah King James', role: 'Board Member', bio: 'Finance professional with over twenty years’ experience, General Secretary of TEWU.', is_institution: false, photo_url: '/assets/images/board/azortibah-king-james.webp' },
  { name: 'Matilda Awia Azuimah', role: 'Board Member', bio: 'Legal professional serving as Head of Legal at the Ministry of Education.', is_institution: false, photo_url: '/assets/images/board/matilda-awia-azuimah.webp' },
  { name: 'Dr. Millicent deGraft-Johnson', role: 'Board Member', bio: 'Economist with over 19 years of experience in economic policy and financial strategy at the Ministry of Finance.', is_institution: false, photo_url: '/assets/images/board/millicent-degraft-johnson.webp' },
  { name: 'Prof Ernest Kofi Davis', role: 'Board Member', bio: 'Holds a Ph.D. in Mathematics Education, serving as Acting Director-General of Ghana Education Service.', is_institution: false, photo_url: '/assets/images/board/ernest-kofi-davis.webp' },
  { name: 'Petra Trust', role: 'Independent Trustee', bio: 'A corporate trustee dedicated to providing top-notch pension services to its clients and customers.', is_institution: true, photo_url: null },
]);

const managementTeam = withOrder([
  { name: 'Okyeame Sarfo', role: 'Head of Secretariat', bio: '10 years of experience, 8 in finance and pensions. MBA (University of Ghana), BSc Business Administration (Ashesi University), certified in Investment of Pension Fund Assets.', photo_url: '/assets/images/team/okyeame-sarfo.webp' },
  { name: 'Kwabena Kyei Okrah', role: 'Head of Operations', bio: 'Close to 10 years in the pensions industry. Holds a Master’s Degree in Communication and a degree in Public Relations.', photo_url: '/assets/images/team/kwabena-kyei-okrah.webp' },
  { name: 'David Hadjor', role: 'Head of IT', bio: 'Systems analyst with over a decade of IT experience. Master’s in Information and Communication Engineering, BSc Computer Science, CISA certified.', photo_url: '/assets/images/team/david-hadjor.webp' },
  { name: 'Maxwell Atadja', role: 'Head of Finance', bio: 'Chartered Accountant with over 20 years of experience. BSc and MSc in Accounting and Finance, Executive MBA (GIMPA), MSc in Pensions Management.', photo_url: '/assets/images/team/maxwell-atadja.webp' },
  { name: 'Diana Heymann Ruttmern', role: 'Head of Internal Audit & Compliance', bio: 'Chartered Accountant with over 19 years of auditing experience across Ghanaian financial institutions. Executive MBA, certified in Risk Management.', photo_url: '/assets/images/team/diana-heymann-ruttmern.webp' },
  { name: 'Diana Efakor Soglo', role: 'Head, Investment Monitoring', bio: 'Over 12 years in insurance and pensions, focused on scheme administration and portfolio monitoring. MSc Risk Management, BSc Actuarial Science.', photo_url: '/assets/images/team/diana-efakor-soglo.webp' },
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
