-- One-step production update for the 2026-12-01 changes. Import this single
-- file in phpMyAdmin (select the CMS database first, then Import). It is safe
-- to run more than once and safe if any part was already applied:
--   1. news_articles.summary column   (skipped if it already exists)
--   2. support_tickets table          (CREATE TABLE IF NOT EXISTS)
--   3. full board/management profiles (UPDATEs matched by name)
SET NAMES utf8mb4;

-- 1. News summary column, added only when missing (works on MySQL and MariaDB).
SET @has_summary := (
  SELECT COUNT(*) FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'news_articles' AND COLUMN_NAME = 'summary'
);
SET @sql := IF(@has_summary = 0,
  'ALTER TABLE news_articles ADD COLUMN summary VARCHAR(300) DEFAULT NULL AFTER published_date',
  'SELECT ''summary column already present'' AS note');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. Support tickets.
CREATE TABLE IF NOT EXISTS support_tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  staff_id VARCHAR(60) NOT NULL,
  enquiry_type VARCHAR(40) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  ip_hash CHAR(64) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status_created (status, created_at),
  INDEX idx_ip_created (ip_hash, created_at)
) ENGINE=InnoDB;

-- 3. Full board and management profiles.
UPDATE board_members SET bio='Chief Mahama Andani is a driven and disciplined individual with a strong foundation in education and leadership. He prioritizes effective time management, attention to detail, and ongoing learning. With a wealth of experience in leadership roles, including headmaster positions at Savelugu Secondary School, Wulensi Senior High School, and Kalpohini Senior High School, as well as Chairman of the Board of Directors at Bonzali Rural Bank. Chief Mahama Andani is well-equipped to make a significant impact. He currently serves as the Board Chairman of the GES Occupational Pension Scheme.' WHERE name='Chief Mahama Andani';
UPDATE board_members SET bio='With over 26 years of experience in the education sector, Christian is an educationist who has served in various union roles including as the Vice President and President of the National Association of Graduate Teachers (NAGRAT)and the President Education International, Africa Region. He is the Registrar of the National Teaching Council.

He holds PHD in Educational Leadership, an Mphil in Educational Administration, a Bachelor’s Degree in Education and a Diploma in Pension Fund Management. He is a Chartered Pension Analyst Manager and a Fellow of American Association of Financial Management (AAFM)' WHERE name='Dr. Christian Addai-Poku';
UPDATE board_members SET bio='King Ali Awudu is an educationist with 15 years’ experience in the education sector and current President of the Coalition of Concerned Teachers, Ghana. He also holds a BSc. Biological Sciences from KNUST, a Diploma in Education from University of Education, Winneba, an Executive Certificate in Pension Fund Management from AUCC and an Advance Certificate of Cisco Network Administrator. He also holds an Executive Masters in Business Administration with the Ghana Institute of Management and Professional Administration.' WHERE name='King Ali Awudu';
UPDATE board_members SET bio='With over 28 years of experience as a lawyer, Anna Pearl Akiwumi Siriboe currently serves as Chief State Attorney and Director of the Energy Division at the Office of the Attorney General and Ministry of Justice. Pearl holds a distinguished academic background, including a Master’s in Business Administration from Rice University, an LLM in International Economic Law from the University of Houston, a Professional Certificate in Law from the Ghana School of Law, and a Bachelor’s degree in Law and Political Science from the University of Ghana. Additionally, she has distinguished certifications in Energy Law.

Pearl is a notary public and has been awarded the honorary Order of the Volta in recognition of her outstanding service to the country particularly for her contributions to the legal team that handled the maritime boundary arbitration between Ghana and Cote D’Ivoire. Her extensive professional training spans pensions management, health administration, and other areas crucial to economic development. As an expert in the energy sector, she is accordingly a valued member of Ghana’s maritime technical committee. Pearl’s areas of specialization encompass arbitration (both local and international), pension management, trade, and health law.

Recognized for her expansive expertise, Pearl serves diligently on several prominent boards, including the Ghana Standards Authority, the Food and Drugs Authority, the Ghana Education Service Occupational Pension Scheme (GESOPS), and the Allied Health Professions Council, among others.' WHERE name='Anna Pearl Akiwumi Siriboe';
UPDATE board_members SET bio='Richmond is an administrator and a Unionist with over 10 years of experience in the education industry and teacher unionism. He is currently the Regional Chairman of the Three Bono Regions and chairs the Constitutional Review Committee of the Teachers and Educational Workers Union (TEWU)

He holds Bachelor’s Degree in Business Administration, Master’s in Management and Human Resource Strategy and Certificate in Pensions Administration.' WHERE name='Richmond Sakyi';
UPDATE board_members SET bio='Herbert is a teacher by profession with 19years experience. He holds a BSc in Computer Science; Diploma in Basic Education form the University of Cape Coast (UCC) and a Certificate from the Ada Training College (ADACOE) and a Master’s Degree in Educational Management and Practice from the Methodist University. He was a Board Member of the CCT Fund for 4years. Herbert is currently the General Secretary of the Coalition of Concerned Teachers, Ghana (CCT), a position he has held for four (4) years.' WHERE name='Herbert Forson Ako';
UPDATE board_members SET bio='Elvis is an educationist with 13years experience with the Ghana Education Service. He has served in several unions roles and currently serving as District Chairman and National Councilor of the Ghana National Association of Teachers (GNAT). Elvis holds Bachelor’s Degree in Education and Social Sciences (Geography and Economics).' WHERE name='Elvis Prince Biney';
UPDATE board_members SET bio='Eric is an educationist with about 26 years of experience in the education sector. He has been heavily involved in union activities and has served in several leadership positions with the National Association of Graduate Teachers (NAGRAT) including as Regional Chairman, National Vice President and currently as the National President. He holds a Bachelor’s Degree in Education and a Diploma in Geography.' WHERE name='Eric Kofi Agbe-Carbonu';
UPDATE board_members SET bio='Thomas is a professional teacher and a Unionist with over 25years of experience in education and unionism. He is also an HR practitioner and currently the General Secretary of the Ghana National Association of Teachers (GNAT), a position he has held from December 2019.

Thomas holds a Master’s in Educational Administration, a Master’s in Human Rights, both from the University of Education, Winneba, an EMBA Human Resource Option at the University of Ghana Business School and a Post Graduate Certificate in Labour Policy, University of Cape Coast.' WHERE name='Thomas Tanko Musah';
UPDATE board_members SET bio='Isaac is a professional teacher and a Unionist with over 23 years of experience in the education industry and teacher unionism.

He is currently the Head of Salaries and Compensations at the Ghana National Association of Teachers Headquarters.

He holds Bachelor’s Degree in Law, M.Ed in Education and Administration, an Executive Master’s in Leadership and Governance, Certificate in Pensions Administration, Certificate in Monitoring and Evaluation and B.Ed. Childhood Care and Development.' WHERE name='Isaac Baah';
UPDATE board_members SET bio='King James has over ten years extensive knowledge in Industrial Relations as a member of TEWU Management Committee. Consistently working to ensure fair treatment, improved working conditions, and protection of the rights and interests of the Sixty-Five Thousand (65,000) members of Teachers and Educational Workers Union (TEWU) of TUC.

King James is a Qualified Finance Professional with over twenty years’ (20) experience in Financial Management, Risk Assessment, and Compliance. Proven track record of optimizing processes, ensuring accurate financial reporting, and driving organizational success. King James is currently the General Secretary of TEWU.' WHERE name='Azortibah King James';
UPDATE board_members SET bio='Matilda is a prominent legal professional in Ghana, known for serving as the Head of Legal at the Ministry of Education, a government nominee on various education-related councils like the University for Development Studies (UDS) Governing Council, and involved in key national education initiatives, representing the Ministry in official capacities and reports. Aside being a Board of Trustee for the GES Occupational Pension Scheme, she also serves on the Board of the National Service Authority.' WHERE name='Matilda Awia Azuimah';
UPDATE board_members SET bio='Dr. Millicent deGraft-Johnson is a seasoned economist with over 19 years of experience contributing to the shaping of economic policy and financial strategy at the Ministry of Finance. She brings deep expertise in finance, policy analysis, economic research, treasury operations, and data interpretation, supporting clear, evidence-based decision-making.

She has served as a Council Member of the Ghana Immigration Service, where she contributed strategic economic insight to organisational planning, oversight, and long-term decision-making.

Millicent holds a PhD and an MS in Development Economics, combining strong academic and research foundations with extensive practical experience in public-sector finance and policy.' WHERE name='Dr. Millicent deGraft-Johnson';
UPDATE board_members SET bio='Professor Ernest Kofi Davis holds a Ph.D. degree in Mathematics Education from Monash University in Australia, an MA degree in Mathematics Education from Hiroshima University in Japan, and a B.Ed. degree in Mathematics from the University of Cape Coast. He is a Professor of Mathematics Education and the Acting Director-General of Ghana Education Service. He is the immediate past Provost of the College of Education Studies at the University of Cape Coast.

He has taught mathematics at various levels of education for many years. His areas of research interest include teaching and learning of Mathematics content with emphasis on foundational learning and sociocultural issues in mathematics education. He has been involved in a number of international research projects funded by international agencies such as the Japan International Cooperation Agency (JICA), USAID and DANIDA.

He has won a number of awards, namely Japan International Cooperation Agency (JICA) scholarship, Monash Graduate Scholarship (MGS), Monash International Post Graduate Scholarship (MIPRS), and the British Academy Visiting Scholar Award to the University of Bath in the United Kingdom. He has a number of publications to his credit. He has served and continues to serve on a number of national and international committees and boards.' WHERE name='Prof Ernest Kofi Davis';
UPDATE board_members SET bio='The Independent Trustee is a representative from Petra Trust, a corporate trustee dedicated to providing its clients and customers with top-notch pensions services guaranteed to secure ones future.' WHERE name='Petra Trust';
UPDATE management_team SET bio='Okyeame has 10 years’ work experience, 8 of which has been in the finance and pensions industry. He holds an MBA from the University of Ghana, a BSc in Business Administration from Ashesi University and a certificate in Investment of Pension Fund Assets.' WHERE name='Okyeame Sarfo';
UPDATE management_team SET bio='Kwabena has been in the Pensions Industry for close to 10years. He has worked in different capacities as a Business Development Officer and a Relationship Manager.

He currently holds a Master’s Degree in Communication and a Degree in Public Relations.' WHERE name='Kwabena Kyei Okrah';
UPDATE management_team SET bio='David is a Systems Analyst with over a decade’s experience in IT Systems Implementation and Administration, Infrastructure Management and IT Service Delivery.

He holds a Master’s Degree in Information and Communication Engineering, a BSc in Computer Science and certificates in Cybersecurity Analysis. David is a Certified Information Systems Auditor (CISA).' WHERE name='David Hadjor';
UPDATE management_team SET bio='Maxwell is a Chartered Accountant with more than 20 years progressive experience in financial management, program management, financial analyses, and taxation.

He has worked in the FMCG, taxation, donor funding and the pensions industries. He holds a BSc. Degree in Accounting and an MSc. in Accounting and Finance from the University of Ghana, Legon, an Executive MBA from GIMPA, and an MSc in Pensions Management from the University of Professional Studies. He has a Certificate in Pensions Administration from the National Pensions College. He is a fellow of the ICAG and also holds professional qualifications with CITG, GISI, and CISI.' WHERE name='Maxwell Atadja';
UPDATE management_team SET bio='Diana is a Chartered Accountant by profession with over 19 years’ experience in Auditing, Project Management, Banking and Finance. She worked as a Trainee Accountant and rose to the position of an Audit manager. She has worked with various Financial Institutions in Ghana as the Head of Internal Audit and Control, Divisional Head of Audit and Compliance and Divisional Head of Finance and Treasury.

She is a member of the Institute of Chartered Accountants Ghana, holds an Executive MBA in project management from the University of Ghana and has a certificate in Risk Management.' WHERE name='Diana Heymann Ruttmern';
UPDATE management_team SET bio='Diana has over twelve years progressive professional experience in the insurance and pensions industry. Her focus in the industry is on pension scheme administration and pension portfolio monitoring. Prior to joining GESOPS, she worked in various non-bank financial institutions as an Actuarial Trainee, Premium Administration Officer, Fund Administration and Investment Officer and a Fund Administration and Investment Manager.

Diana has an MSc in Risk Management from the University of Southampton in UK and a BSc in Actuarial Science from the University of Cape Coast. She has a Ghana Stock Exchange course certification and National Pensions College certification' WHERE name='Diana Efakor Soglo';
