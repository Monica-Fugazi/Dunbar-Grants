const fs = require('fs');

const rawData = [
  {
    "category": "1. Core Grant Databases and Aggregators",
    "items": [
      { "name": "The Grant Portal", "url": "https://www.thegrantportal.com/", "use": "Subscription-based catalog for nonprofits, small businesses, and individuals." },
      { "name": "Grants.gov", "url": "https://www.grants.gov/", "use": "Official U.S. federal grant portal." },
      { "name": "Simpler Grants.gov Search", "url": "https://simpler.grants.gov/search", "use": "Modern search interface for federal funding opportunities." },
      { "name": "GrantWatch", "url": "https://www.grantwatch.com/", "use": "Subscription database covering nonprofits, businesses, government, tribes, artists, and individuals." },
      { "name": "Candid", "url": "https://candid.org/", "use": "Nonprofit and philanthropy research platform." },
      { "name": "Foundation Directory", "url": "https://fconline.foundationcenter.org/", "use": "Subscription foundation and funder prospecting database." },
      { "name": "Instrumentl", "url": "https://www.instrumentl.com/", "use": "Grant discovery, matching, tracking, and management platform." },
      { "name": "GrantStation", "url": "https://grantstation.com/", "use": "Subscription funding database and grant-seeking resources." },
      { "name": "GrantForward", "url": "https://www.grantforward.com/", "use": "Research funding database and recommendation platform." },
      { "name": "Pivot-RP", "url": "https://pivot.proquest.com/", "use": "Subscription research funding database used by universities and institutions." },
      { "name": "GrantScape", "url": "https://www.grantscape.com/", "use": "Grant prospecting and funding intelligence platform." },
      { "name": "Grant Gopher", "url": "https://grantgopher.com/", "use": "Grant database and alerts for nonprofits." },
      { "name": "Grantmakers.io", "url": "https://www.grantmakers.io/", "use": "Searchable foundation and nonprofit data." },
      { "name": "Inside Philanthropy Grant Finder", "url": "https://www.insidephilanthropy.com/find-a-grant", "use": "Subscription funder intelligence and grant-finder resource." },
      { "name": "Philanthropy News Digest RFPs", "url": "https://philanthropynewsdigest.org/rfps", "use": "Foundation and nonprofit requests for proposals." },
      { "name": "Council on Foundations Community Foundation Locator", "url": "https://cof.org/community-foundation-locator", "use": "Directory of community foundations." }
    ]
  },
  {
    "category": "2. Federal Government and Agency Funding",
    "items": [
      { "name": "SAM.gov Assistance Listings", "url": "https://sam.gov/content/assistance-listings", "use": "Federal assistance program listings." },
      { "name": "SAM.gov Contract Opportunities", "url": "https://sam.gov/content/opportunities", "use": "Federal procurement and contracting opportunities." },
      { "name": "USAspending", "url": "https://www.usaspending.gov/", "use": "Federal award, grant, loan, and contract data." },
      { "name": "Federal Register", "url": "https://www.federalregister.gov/", "use": "Official federal notices, including funding announcements and rules." },
      { "name": "NIH Grants and Funding", "url": "https://grants.nih.gov/", "use": "Biomedical and health research funding." },
      { "name": "NIH Guide for Grants and Contracts", "url": "https://grants.nih.gov/funding/searchguide/index.html", "use": "NIH funding announcements, notices, and policies." },
      { "name": "NSF Funding", "url": "https://www.nsf.gov/funding", "use": "Science, engineering, education, and research opportunities." },
      { "name": "HRSA Find Funding", "url": "https://www.hrsa.gov/grants/find-funding", "use": "Health workforce and health-service grants." },
      { "name": "SAMHSA Grants", "url": "https://www.samhsa.gov/grants", "use": "Mental health and substance-use funding." },
      { "name": "CDC Grants", "url": "https://www.cdc.gov/grants/", "use": "Public-health grants and cooperative agreements." },
      { "name": "ACF Grants and Funding", "url": "https://www.acf.hhs.gov/grants", "use": "Children, families, human services, and community programs." },
      { "name": "ACL Funding Opportunities", "url": "https://acl.gov/grants/open-opportunities", "use": "Aging and disability programs." },
      { "name": "DOL Employment and Training Administration Grants", "url": "https://www.dol.gov/agencies/eta/grants", "use": "Workforce development, apprenticeship, and employment grants." },
      { "name": "DOL Office of Disability Employment Policy", "url": "https://www.dol.gov/agencies/odep/program-areas/grants", "use": "Disability-employment grants and initiatives." },
      { "name": "Department of Education Grants", "url": "https://www.ed.gov/grants-and-programs", "use": "Education funding programs and competitions." },
      { "name": "Institute of Education Sciences Funding", "url": "https://ies.ed.gov/funding", "use": "Education research and evaluation funding." },
      { "name": "Department of Justice Grants", "url": "https://www.justice.gov/grants", "use": "Justice-related grants and resources." },
      { "name": "Office of Justice Programs Funding", "url": "https://www.ojp.gov/funding", "use": "Criminal justice, victim services, reentry, and public safety funding." },
      { "name": "Bureau of Justice Assistance Funding", "url": "https://bja.ojp.gov/funding", "use": "State, local, tribal, and community justice funding." },
      { "name": "Office for Victims of Crime Funding", "url": "https://ovc.ojp.gov/funding", "use": "Victim services and assistance funding." },
      { "name": "Office of Juvenile Justice and Delinquency Prevention Funding", "url": "https://ojjdp.ojp.gov/funding", "use": "Youth justice and prevention funding." },
      { "name": "EPA Grants", "url": "https://www.epa.gov/grants", "use": "Environmental protection and community grants." },
      { "name": "FEMA Grants", "url": "https://www.fema.gov/grants", "use": "Emergency management, preparedness, and hazard mitigation grants." },
      { "name": "HUD Funding Opportunities", "url": "https://www.hud.gov/grants", "use": "Housing and community-development funding." },
      { "name": "USDA Agricultural Marketing Service Grants", "url": "https://www.ams.usda.gov/services/grants", "use": "Agriculture and food-system grants." },
      { "name": "USDA Rural Development Programs and Services", "url": "https://www.rd.usda.gov/programs-services", "use": "Rural business, housing, utilities, and community funding." },
      { "name": "USDA NIFA Funding Opportunities", "url": "https://www.nifa.usda.gov/grants/funding-opportunities", "use": "Agricultural research, education, and extension grants." },
      { "name": "SBA Grants", "url": "https://www.sba.gov/funding-programs/grants", "use": "Small-business-related grant programs and guidance." },
      { "name": "SBIR/STTR", "url": "https://www.sbir.gov/funding", "use": "Federal innovation funding for small businesses." },
      { "name": "Department of Energy Funding Opportunities", "url": "https://www.energy.gov/funding-financing", "use": "Energy research, infrastructure, and innovation funding." },
      { "name": "Office of Energy Efficiency and Renewable Energy Funding", "url": "https://www.energy.gov/eere/funding/eere-funding-opportunities", "use": "Clean-energy and efficiency funding." },
      { "name": "ARPA-E Funding Opportunities", "url": "https://arpa-e.energy.gov/technologies/funding-opportunities", "use": "Advanced energy technology funding." },
      { "name": "Department of Transportation Grants", "url": "https://www.transportation.gov/grants", "use": "Transportation and infrastructure grants." },
      { "name": "Federal Transit Administration Funding", "url": "https://www.transit.dot.gov/funding/grants", "use": "Public transportation grants." },
      { "name": "Economic Development Administration Funding", "url": "https://www.eda.gov/funding/programs", "use": "Regional economic-development funding." },
      { "name": "National Endowment for the Arts Grants", "url": "https://www.arts.gov/grants", "use": "Arts organizations and individual creative opportunities." },
      { "name": "National Endowment for the Humanities Grants", "url": "https://www.neh.gov/grants", "use": "Humanities projects, research, preservation, and education." },
      { "name": "Institute of Museum and Library Services Grants", "url": "https://www.imls.gov/grants", "use": "Museum and library funding." },
      { "name": "National Historical Publications and Records Commission", "url": "https://www.archives.gov/nhprc/announcement", "use": "Historical records and archival project grants." },
      { "name": "AmeriCorps Funding Opportunities", "url": "https://americorps.gov/partner/funding-opportunities", "use": "National service and volunteer-program funding." },
      { "name": "National Oceanic and Atmospheric Administration Funding", "url": "https://www.noaa.gov/office-education/funding-opportunities", "use": "Ocean, climate, coastal, and education funding." },
      { "name": "National Fish and Wildlife Foundation Grants", "url": "https://www.nfwf.org/apply-grant", "use": "Conservation funding from public-private partnerships." }
    ]
  },
  {
    "category": "3. State, Local, and Regional Sources",
    "items": [
      { "name": "State government grant portals", "url": "https://www.usa.gov/state-governments", "use": "Use the state directory to locate state agency funding pages." },
      { "name": "Local city and county government websites", "url": "https://www.usa.gov/local-governments", "use": "Locate municipal and county grant, procurement, and community-development pages." },
      { "name": "CareerOneStop Local Workforce Development Boards", "url": "https://www.careeronestop.org/LocalHelp/WorkforceDevelopment/find-workforce-development-boards.aspx", "use": "Find local workforce boards and WIOA contacts." },
      { "name": "National Association of Counties", "url": "https://www.naco.org/", "use": "County programs, policy, and funding resources." },
      { "name": "National League of Cities", "url": "https://www.nlc.org/", "use": "Municipal funding and grant resources." },
      { "name": "Council of State Community Development Agencies", "url": "https://coscda.org/", "use": "State community-development agencies and resources." }
    ]
  },
  {
    "category": "4. Corporate and Private Foundation Opportunities",
    "items": [
      { "name": "Walmart Local Community Grants", "url": "https://walmart.org/how-we-give/local-community-grants", "use": "Local community nonprofit grants." },
      { "name": "Bank of America Charitable Foundation", "url": "https://about.bankofamerica.com/en/making-an-impact/charitable-foundation-funding", "use": "Economic mobility and nonprofit funding." },
      { "name": "JPMorganChase Community Impact", "url": "https://www.jpmorganchase.com/impact", "use": "Economic opportunity and community investment." },
      { "name": "Wells Fargo Foundation", "url": "https://www.wellsfargo.com/about/corporate-responsibility/community-giving/", "use": "Housing, small business, financial health, and community funding." },
      { "name": "Citi Foundation", "url": "https://www.citigroup.com/global/foundation", "use": "Youth, economic opportunity, and community programs." },
      { "name": "Google.org", "url": "https://www.google.org/", "use": "Technology and social-impact grants." },
      { "name": "Microsoft Nonprofits", "url": "https://www.microsoft.com/en-us/nonprofits", "use": "Technology grants and nonprofit offers." },
      { "name": "Amazon Community Giving", "url": "https://www.aboutamazon.com/impact/community", "use": "Community investment and nonprofit programs." },
      { "name": "Target Community Giving", "url": "https://corporate.target.com/sustainability-governance/communities", "use": "Community and nonprofit support programs." },
      { "name": "The Home Depot Foundation", "url": "https://corporate.homedepot.com/page/home-depot-foundation", "use": "Veteran housing and community improvement grants." },
      { "name": "Lowe's Hometowns", "url": "https://corporate.lowes.com/our-responsibilities/lowes-hometowns", "use": "Community improvement projects." },
      { "name": "Coca-Cola Foundation", "url": "https://www.coca-colacompany.com/social-impact/the-coca-cola-foundation", "use": "Community and global social-impact funding." },
      { "name": "PepsiCo Foundation", "url": "https://www.pepsico.com/our-impact/pepsico-foundation", "use": "Food security, water, and economic opportunity." },
      { "name": "Ford Foundation", "url": "https://www.fordfoundation.org/work/our-grants/", "use": "Social justice and institutional funding." },
      { "name": "Kresge Foundation", "url": "https://kresge.org/grants-social-investments/", "use": "Cities, health, arts, education, and human services." },
      { "name": "Robert Wood Johnson Foundation", "url": "https://www.rwjf.org/en/grants.html", "use": "Health equity and public-health funding." },
      { "name": "W.K. Kellogg Foundation", "url": "https://www.wkkf.org/grantseekers/", "use": "Children, families, racial equity, and communities." },
      { "name": "MacArthur Foundation", "url": "https://www.macfound.org/programs/", "use": "Global and domestic grantmaking programs." },
      { "name": "Rockefeller Foundation", "url": "https://www.rockefellerfoundation.org/grants/", "use": "Climate, health, food, and economic opportunity." },
      { "name": "Bloomberg Philanthropies", "url": "https://www.bloomberg.org/", "use": "Cities, public health, arts, education, and environment." },
      { "name": "Open Society Foundations", "url": "https://www.opensocietyfoundations.org/grants", "use": "Rights, justice, democracy, and equity funding." },
      { "name": "Surdna Foundation", "url": "https://surdna.org/grants/", "use": "Social justice, arts, and inclusive economies." },
      { "name": "Lumina Foundation", "url": "https://www.luminafoundation.org/grants/", "use": "Postsecondary education and workforce outcomes." },
      { "name": "Annie E. Casey Foundation", "url": "https://www.aecf.org/work/grant-making", "use": "Children, families, youth, and community development." }
    ]
  },
  {
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "items": [
      { "name": "Hello Alice Grants", "url": "https://helloalice.com/grants/", "use": "Small-business grants and resources." },
      { "name": "IFundWomen Grants", "url": "https://www.ifundwomen.com/grants", "use": "Grants and funding resources for entrepreneurs." },
      { "name": "NASE Growth Grants", "url": "https://www.nase.org/become-a-member/member-benefits/business-resources/growth-grants", "use": "Member-based small-business growth grants." },
      { "name": "FedEx Small Business Grant Contest", "url": "https://www.fedex.com/en-us/small-business/grant-contest.html", "use": "Periodic small-business grant competition." },
      { "name": "Comcast RISE", "url": "https://www.comcastrise.com/", "use": "Small-business support, marketing, and technology awards." },
      { "name": "Visa She's Next", "url": "https://usa.visa.com/run-your-business/she-next.html", "use": "Programs and periodic grants for women entrepreneurs." },
      { "name": "Amber Grant", "url": "https://ambergrantsforwomen.com/", "use": "Monthly and annual grants for women-owned businesses." },
      { "name": "Cartier Women's Initiative", "url": "https://www.cartierwomensinitiative.com/", "use": "International awards for women impact entrepreneurs." },
      { "name": "Fast Break for Small Business", "url": "https://www.legalzoom.com/fastbreakforsmallbusiness", "use": "Periodic small-business grants and services." },
      { "name": "National Black MBA Association Scale-Up Pitch Challenge", "url": "https://nbmbaa.org/scale-up-pitch-challenge/", "use": "Pitch competition and funding for Black entrepreneurs." },
      { "name": "Black Ambition Prize", "url": "https://blackambitionprize.com/", "use": "Funding and support for underrepresented founders." },
      { "name": "SoGal Black Founder Startup Grant", "url": "https://www.iamsogal.com/black-founder-startup-grant/", "use": "Grant opportunity for Black women and nonbinary founders." }
    ]
  },
  {
    "category": "6. International and Global Funding",
    "items": [
      { "name": "fundsforNGOs", "url": "https://www.fundsforngos.org/", "use": "Global NGO grants, calls for proposals, and donor resources." },
      { "name": "Opportunities for Youth", "url": "https://opportunitiesforyouth.org/", "use": "Global youth grants, fellowships, scholarships, and competitions." },
      { "name": "Devex Funding", "url": "https://www.devex.com/funding", "use": "International development funding and procurement intelligence." },
      { "name": "Terra Viva Grants Directory", "url": "https://www.terravivagrants.org/", "use": "International environment, agriculture, energy, and natural-resource grants." },
      { "name": "UN Partner Portal", "url": "https://www.unpartnerportal.org/", "use": "UN partnership and civil-society opportunities." },
      { "name": "UN Global Marketplace", "url": "https://www.ungm.org/", "use": "UN procurement opportunities." },
      { "name": "European Commission Funding and Tenders Portal", "url": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home", "use": "European Union grants and tenders." },
      { "name": "UK Find a Grant", "url": "https://www.find-government-grants.service.gov.uk/", "use": "United Kingdom government grant search." },
      { "name": "Canada Funding Programs", "url": "https://www.canada.ca/en/government/grants-funding.html", "use": "Canadian federal grants and funding programs." },
      { "name": "Global Innovation Fund", "url": "https://www.globalinnovation.fund/apply-for-funding", "use": "Development innovation funding." },
      { "name": "Grand Challenges", "url": "https://grandchallenges.org/grant-opportunities/", "use": "Global health and development grant challenges." },
      { "name": "MIT Solve", "url": "https://solve.mit.edu/challenges", "use": "Global innovation challenges and prizes." },
      { "name": "Challenge.gov", "url": "https://www.challenge.gov/", "use": "U.S. government prize competitions and challenges." },
      { "name": "USAID Work with USAID", "url": "https://www.usaid.gov/work-usaid", "use": "Grants, cooperative agreements, contracts, and partnerships." },
      { "name": "World Bank Procurement and Opportunities", "url": "https://www.worldbank.org/en/about/corporate-procurement/business-opportunities", "use": "World Bank business and procurement opportunities." },
      { "name": "African Development Bank Business Opportunities", "url": "https://www.afdb.org/en/projects-and-operations/procurement", "use": "African development procurement and consultant opportunities." },
      { "name": "Inter-American Development Bank Procurement", "url": "https://www.iadb.org/en/how-we-can-work-together/procurement", "use": "Latin America and Caribbean procurement opportunities." }
    ]
  },
  {
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "items": [
      { "name": "SPIN Funding Opportunities", "url": "https://spin.infoedglobal.com/", "use": "Subscription research funding database." },
      { "name": "Research Professional News and Funding", "url": "https://www.researchprofessional.com/", "use": "Subscription global research funding intelligence." },
      { "name": "Foundation for Food & Agriculture Research", "url": "https://foundationfar.org/grants-funding-opportunities/", "use": "Food and agriculture research funding." },
      { "name": "Spencer Foundation", "url": "https://www.spencer.org/grant_types", "use": "Education research grants." },
      { "name": "Russell Sage Foundation", "url": "https://www.russellsage.org/how-to-apply", "use": "Social science research grants." },
      { "name": "Fulbright Scholar Program", "url": "https://fulbrightscholars.org/", "use": "International academic fellowships and awards." },
      { "name": "Institute of International Education", "url": "https://www.iie.org/programs/", "use": "Scholarships, fellowships, and exchange programs." },
      { "name": "Fastweb", "url": "https://www.fastweb.com/", "use": "Scholarship database." },
      { "name": "Scholarships.com", "url": "https://www.scholarships.com/", "use": "Scholarship search platform." }
    ]
  },
  {
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "items": [
      { "name": "Creative Capital", "url": "https://creative-capital.org/award/", "use": "Artist grants and professional development." },
      { "name": "Foundation for Contemporary Arts", "url": "https://www.foundationforcontemporaryarts.org/grants/", "use": "Emergency and project funding for artists." },
      { "name": "New York Foundation for the Arts Opportunities", "url": "https://www.nyfa.org/opportunities/", "use": "Artist grants, residencies, and opportunities." },
      { "name": "Film Independent Grants and Awards", "url": "https://www.filmindependent.org/programs/grants-and-awards/", "use": "Film project grants and fellowships." },
      { "name": "International Documentary Association Grants", "url": "https://www.documentary.org/grants", "use": "Documentary film funding." },
      { "name": "Pulitzer Center Grants", "url": "https://pulitzercenter.org/grants", "use": "Journalism and reporting grants." },
      { "name": "National Geographic Society Grants", "url": "https://www.nationalgeographic.org/society/grants-and-investments/", "use": "Exploration, science, conservation, education, and storytelling grants." },
      { "name": "South Arts Opportunities", "url": "https://www.southarts.org/grants-opportunities", "use": "Arts grants across the U.S. South." },
      { "name": "Mid Atlantic Arts Grants", "url": "https://www.midatlanticarts.org/grants-programs/", "use": "Regional arts funding." },
      { "name": "Black Travel Content Creator Grant", "url": "https://www.mmgyglobal.com/black-travel-content-creator-grant-application/", "use": "Travel-content grant opportunity when open." }
    ]
  }
];

const bots = [];
const grants = [];
let bId = 1;

rawData.forEach((cat) => {
    cat.items.forEach((item) => {
        const shortCode = 'GB-' + bId.toString().padStart(3, '0');
        bots.push({
            id: 'bot-' + bId,
            name: item.name,
            code: shortCode,
            description: item.use,
            category: cat.category,
            sourceOrganization: item.name,
            targetUrl: item.url,
            schedule: '24h',
            status: 'active',
            dunbarChapter: 'Imported Portals',
            tags: ['monitoring', 'imported'],
            paginationType: 'scroll',
            aiExtractionPrompt: 'Extract active grant opportunities matching standard schema.',
            changeDetection: { enabled: true, notifyOnNew: true, notifyOnFieldChange: false, watchedFields: [] },
            fields: [],
            lastRunAt: new Date().toISOString(),
            lastRunStatus: 'success',
            extractedCount: 1
        });

        grants.push({
            id: 'g-' + bId,
            botId: 'bot-' + bId,
            botName: item.name,
            title: 'Funding Directory: ' + item.name,
            funder: item.name,
            fundingAmount: 'See Announcement',
            deadline: 'Rolling / TBD',
            category: cat.category,
            sourceUrl: item.url,
            applicationUrl: item.url,
            eligibility: [item.use.substring(0, 75)],
            summary: item.use,
            extractedAt: new Date().toISOString(),
            isNew: true,
            matchRequirement: 'Not Specified'
        });

        bId++;
    });
});

const fileContent = `import { BotRecipe, ExtractedGrant, MonitorAlert } from '../types';

export const INITIAL_DUNBAR_RECIPES: BotRecipe[] = ${JSON.stringify(bots, null, 2)};

export const INITIAL_EXTRACTED_GRANTS: ExtractedGrant[] = ${JSON.stringify(grants, null, 2)};

export const INITIAL_MONITOR_ALERTS: MonitorAlert[] = [];
`;

fs.writeFileSync('src/data/dunbarRecipes.ts', fileContent, 'utf8');
