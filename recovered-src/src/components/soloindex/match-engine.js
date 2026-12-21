/* eslint-disable no-unused-vars, no-control-regex -- copied unchanged from the released Solo Index app */
// Public recommendation metadata. The experiment is a brief starting action;
// full operating plans and their evidence remain in the entitlement-protected reader.
const industryTopics = [
  ["freight","Freight, dispatch and carrier billing","freight","truck","detention","carrier","drayage","dispatch","demurrage","dock appointment"],
  ["warehousing","Warehouses and fulfillment","warehouse","pallet","fulfillment","forklift","pick pack","cross-dock","receiving bay"],
  ["farm","Farms, growers and co-ops","farm","grower","orchard","dairy","harvest","ranch","agriculture","vineyard","irrigation","beekeeper"],
  ["manufacturing","Factories and industrial production","manufacturing","manufacturer","machine shop","production line","machining","fabrication","tooling","machinist","factory","mold shop"],
  ["procurement","Purchasing and vendor operations","procurement","purchasing","vendor manager","supplier","purchase order","sourcing manager"],
  ["arts","Museums, archives and galleries","museum","archive","curator","curatorial","collection manager","gallery","exhibit"],
  ["libraries","Libraries and literacy programs","librar","literacy","reading group","book club","storytime"],
  ["performing","Performing arts and live production","theatre","theater","dance","dancer","rehearsal","performing art","choir","choreograph","stage manager","orchestra"],
  ["clubs","Sports clubs and coaching","club coach","sports club","swim","tennis","cyclist","cycling","race director","athletic","tournament","league","soccer","pickleball","volleyball"],
  ["outdoors","Outdoor recreation and travel","campground","hike","hiking","trail","campsite","trip leader","tour operator","guidebook","outfitter","birding"],
  ["crafts","Crafts and maker communities","knit","crochet","yarn","quilting","pottery","ceramic","woodwork","sewing","weaving","fabric shop"],
  ["foodservice","Catering and food production","cater","banquet","restaurant","bakery","chef","kitchen","brewer","food producer","menu"],
  ["facilities","Buildings and facilities maintenance","facilit","building operator","building manager","maintenance","janitorial","custodial","caretaker"],
  ["wholesale","Wholesale and distribution","wholesale","distributor","distribution center","line sheet","distributorship","trade show"],
  ["commerce-delivery","Delivery exceptions and returns","delivery exception","failed deliver","cash on delivery","non-delivery","undelivered","return to origin","reverse logistics","parcel"],
  ["rights","Music, licensing and permissions","licens","rights holder","cue sheet","royalt","clearance","syndication"],
  ["payments","Billing and payment operations","bank reconciliation","payment reconciliation","invoice reconciliation","chargeback","billing","accounts payable","accounts receivable","settlement","invoice"],
  ["research-ops","Research and evidence management","research","laboratory","citation","academic","survey","researcher","experiment"],
  ["quality","Quality assurance and testing","quality assurance","quality control","test case","acceptance test","regression","quality manager","release test"],
  ["software-ops","Software infrastructure and delivery","devops","deploy","observability","software","developer","service owner","platform engineering","integration"],
  ["accessibility","Accessible digital content and services","accessib","screen reader","captions","alt text","assistive","auditory description"],
  ["volunteers","Volunteers and community programs","volunteer","charity","fundraising","donor","nonprofit","association","member chapter"],
  ["school-ops","School administration and student services","school","student services","registrar","campus","university","college","admissions"],
  ["travel-service","Travel booking and guest operations","travel agent","travel advis","itinerary","tour guide","outbound tour","tour operator","booking agent"],
  ["rental-kits","Equipment and rental shops","equipment rental","av rental","rental kit","rental shop","gear rental","hire desk"],
  ["family-care","Household coordination and care","caregiver","family carer","household","parent","care coordinator","family organizer"],
  ["specialty-retail","Independent and specialty stores","retailer","store owner","shop owner","shopkeeper","boutique","retail buyer","store manager"],
  ["construction-trades","Builders and specialty trades","subcontractor","contractor","estimator","jobsite","construction","roofing","electrical contractor","concrete","glazing"]
];
const options = pairs => pairs.map(([id,label])=>({id,label}));
export const OPTIONS = {
  skills:options([
    ['writing','Writing and editing'],['design','Visual design and photography'],['video','Video and audio production'],
    ['teaching','Teaching and coaching'],['coding','Software development'],['data','Data and spreadsheets'],
    ['automation','No-code and automation'],['sales','Sales and marketing'],['research','Research and interviews'],
    ['operations','Operations and project delivery'],['community','Community building']
  ]),
  audiences:options([
    ['students','Students and exam candidates'],['educators','Teachers, trainers or schools'],
    ['creators','Creators, publishers or podcasters'],['merchants','Online sellers and retail brands'],
    ['independents','Freelancers, consultants or agencies'],['local','Local shops and service businesses'],
    ['software','Software or product teams'],['teams','Company operations or people teams'],
    ['communities','Clubs, associations or member groups'],['households','Consumers, parents or households'],
    ['property','Property, hospitality or construction operators']
  ]),
  topics:options([
    ...industryTopics.map(([id,label])=>[id,label]),
    ['cohort-learning','Cohort courses and learner operations'],['music-teaching','Music lessons and practice'],
    ['classroom-assessment','Lesson assessment and feedback'],['exam-prep','High-stakes exam preparation'],
    ['language-training','Language teaching and fluency'],['career-coaching','Interviews and career portfolios'],
    ['podcasting','Podcast editing and production'],['post-production','Video post-production and captions'],
    ['editorial','Newsletters and editorial publishing'],['paid-creative','Paid social and UGC ads'],
    ['product-photography','Product photography and catalog images'],['merchandising','Retail catalogs and merchandising'],
    ['inventory','Stock planning and replenishment'],['resale','Thrift and resale'],
    ['localization','Translation and localization'],['agency-delivery','Agency sales, briefs and client projects'],
    ['client-billing','Freelance invoicing and bookkeeping'],['field-service','Local appointments and field service'],
    ['hospitality','Hotels, restaurants and guest services'],['property-listings','Property listings and visual marketing'],
    ['rental-operations','Rental and leasing operations'],['rental-turnovers','Turnover cleaning and host handoffs'],['construction','Construction documents and remodels'],
    ['events','Events and sponsorship delivery'],['nonprofit','Nonprofit programs and grants'],
    ['customer-research','Customer interviews and review analysis'],['product-analytics','Product analytics and data governance'],
    ['api-integrations','APIs, data imports and integrations'],['customer-onboarding','Customer onboarding and implementation'],
    ['support-knowledge','Support operations and help centers'],['product-releases','Product releases and design systems'],
    ['maker-education','Makerspaces and repair education'],['people-ops','Hiring and employee onboarding'],
    ['tendering','RFPs and proposals'],['no-code-ops','No-code workflow maintenance'],
    ['food-planning','Food planning and label content'],['personal-habits','Journals and daily consumer routines'],
    ['personal-styling','Wardrobe and grooming services'],['household-logistics','Family, pet and moving services'],
    ['creative-hobbies','Hobby groups and leisure activities']
  ]),
  sales:options([['content','Publish demos or useful content'],['outreach','Contact buyers directly'],['partners','Sell through partners'],['search','Capture existing search demand'],['community','Sell in communities you know']]),
  builds:options([['manual','Deliver a service by hand first'],['nocode','Build with no-code tools'],['code','Write or maintain software']]),
  hours:options([['light','Up to 5 hours a week'],['steady','6–10 hours a week'],['deep','11–20 hours a week'],['full','21+ hours a week']]),
  budgets:options([['lean','Up to $100'],['modest','$101–$300'],['launch','$301–$1,000']]),
  sectors:options([
    ['freight-logistics','Freight & logistics'],['manufacturing','Manufacturing'],['agriculture','Agriculture'],['procurement','Procurement'],
    ['mind-body','Mind & body'],['learning','Learning'],['everyday-life','Everyday life'],['creator-tools','Creator tools'],
    ['commerce','Commerce'],['professional-services','Professional services'],['business-operations','Business operations'],
    ['local-business','Local business'],['software-data','Software & data'],['home-property','Home & property']
  ])
};

// Hours and budget are estimated tiers for a founder-led validation sprint,
// excluding founder time. The first conversation or sample is usually cheaper.
const rows = [
[1,'writing teaching community','communities households','partners content','manual nocode',0,0,'Freelancer','Daily readings need an editor who can check every verse and interpretation.','Ask one reading-group organizer to review a seven-day outline and introduce three people willing to try the first reading.'],
[2,'teaching research writing','communities educators','community partners','manual nocode',1,1,'Working professional','A translation can be correct while losing devotional context. You need a qualified reviewer and clear text rights.','Spend up to $30 on a review of one passage card, then ask a group organizer to test it with three readers.'],
[3,'data design coding','households communities','content search','code nocode',2,2,'Founder','Portions and mixed dishes make photo estimates uncertain. A nutrition reviewer raises launch effort.','Show five volunteers a mock correction screen for the same lunch photo and record which portion details they can confidently supply.'],
[4,'design research video','local households','partners content','manual nocode',0,0,'Freelancer','A useful haircut brief depends on a barber interpreting the photo and the customer’s preferences.','Ask one barber and three clients to compare a one-page haircut brief with their usual consultation.'],
[5,'community design automation','households students','community content','nocode manual',1,0,'Student','An urgent first install can conceal weak repeat use. Notifications have to earn permission.','Run an opt-in three-evening experiment with five peers. Count who voluntarily uses a second interruption card.'],
[6,'teaching automation writing','students educators','community content','nocode manual',1,0,'Student','Students may like generated notes yet use them only during exams. Material permissions affect input coverage.','Use one lecturer-approved page to make five recall questions. Ask classmates to test them tomorrow without looking at the notes.'],
[7,'teaching research coding','students educators','search partners','manual code',1,1,'Student','The tutor must identify the point of confusion. An attractive incorrect explanation erodes trust fast.','Ask a math teacher for three invented worked examples containing different mistakes. Have two learners use your feedback to repair them.'],
[8,'teaching writing video','local educators','partners outreach','manual nocode',1,1,'Working professional','Pronunciation feedback varies with microphone quality and accent; learners need a patient review process.','Record one mock check-in conversation with permission and ask two hospitality trainees to repeat it using one suggested phrase.'],
[9,'writing design research','households students','content community','manual nocode',0,0,'Student','Private conversations are sensitive and one-off occasions make repeat purchasing uncertain.','Write three possible replies to a fictional exchange and ask five volunteers which feels natural and why.'],
[10,'writing design community','households communities','content community','nocode manual',0,0,'Freelancer','Morning logging competes with sleep and routine. A pretty visualization does little if entries stop after two days.','Send an opt-in private morning voice-note prompt to five volunteers for four days and count repeat entries without reminders.'],
[11,'video writing teaching','creators households','content partners','manual nocode',1,1,'Freelancer','Voice permission and replay behavior matter more than producing the first polished clip.','Create one short rehearsal track using only your own voice. Ask three listeners whether they would use a personal version twice.'],
[12,'research data coding','households merchants','search content','code nocode',2,1,'Founder','Labels and ingredients change. Users need the original text and explicit unknowns to verify a match.','Manually highlight one shopper-selected ingredient on five saved grocery labels and ask which matches they would check again in store.'],
[13,'design video community','households creators','content community','manual nocode',0,0,'Freelancer','The customer must photograph enough existing clothes before the wardrobe becomes useful.','Ask two volunteers for permission to use twelve clothing photos each. Build five outfits manually and ask which they actually wear.'],
[14,'design video research','property households','content search','manual nocode',1,1,'Freelancer','A compelling room image can suggest changes a renter cannot afford or is forbidden to make.','Use your own room photo to mock up two reversible changes; ask three renters to choose one within an actual budget.'],
[15,'research data sales','merchants local','community search','manual nocode',1,1,'Founder','Asking prices overstate resale value. Reliable sold comparisons and access rights are a recurring cost.','Ask a reseller to provide five of their own closed sales. Compare your floor-price worksheet with the prices they really received.'],
[16,'teaching data research','students educators','community search','manual nocode',1,0,'Student','Demand concentrates around an exam cycle and original question banks need expert checking.','Write one original timed logic puzzle, review it with a tutor, then compare the error replay of three CAT candidates.'],
[17,'writing teaching research','teams educators','partners content','manual nocode',0,0,'Working professional','A short idea feed has to trigger a real work action or managers can get similar summaries free.','Send one original management exercise to five team leads and ask who tries it during their next meeting.'],
[18,'video sales design','merchants creators independents','content outreach','manual nocode',1,1,'Freelancer','A good-looking ad can still miss product claims or fail to sell. Source footage and approvals constrain volume.','Make two 15-second ads from a merchant-approved product photo and ask the owner to pick one for a small live test.'],
[19,'video writing automation','creators independents','outreach content','manual nocode',1,1,'Freelancer','Editing quality hinges on context and speaker permissions; export counts can hide low publishing rates.','Cut two clips from one authorized interview and ask its producer which they would publish unchanged.'],
[20,'design sales writing','software creators','content community','manual nocode',0,0,'Student','Batch output can become repetitive. The buyer needs variants that can be tested separately.','Make two original carousel covers for the same app demo. Ask an app marketer to run or reject each with a reason.'],
[21,'video teaching writing','educators creators','partners outreach','manual code',2,2,'Freelancer','Bilingual review and speaker consent can cost more than the dubbing model.','Dub one minute of your own lesson, budget $35 for a fluent human review, and ask a course operator what would block publication.'],
[22,'sales operations data','creators independents','outreach partners','nocode manual',1,0,'Freelancer','Creators without repeat sponsors may have too little inventory to justify subscription billing.','Build a one-sheet sponsor calendar from an opted-in creator’s upcoming placements. Ask whether they would use it for a real renewal.'],
[23,'research writing operations','creators independents','outreach partners','manual nocode',0,0,'Freelancer','A single unsupported claim can damage an interview. Research quality depends on traceable primary sources.','Make a one-page guest brief with three source-linked questions and ask a podcaster to mark which they would ask on air.'],
[24,'writing research automation','creators teams','outreach content','manual nocode',0,0,'Freelancer','Style rules can flatten an editor’s voice. A meaningful buyer must publish often enough to revisit them.','Use two permissioned newsletter issues to draft a voice checklist; have the editor mark false flags in one fresh paragraph.'],
[25,'video writing operations','creators educators','outreach partners','manual nocode',1,1,'Freelancer','Speaker names, acronyms and timing need human review. Cheap automated captions set a low price anchor.','Repair one minute of permissioned captions and show the before-and-after timing to an editor who publishes weekly.'],
[26,'data research operations','merchants teams','outreach partners','manual nocode',1,0,'Working professional','Returns data may be inconsistent and a reason tag alone cannot establish the underlying cause.','Ask a small retailer for twenty de-identified return notes. Sort them manually and have an operator verify the top two themes.'],
[27,'writing research sales','merchants independents','partners outreach','manual nocode',1,1,'Freelancer','Literal translation does not settle market conventions or allowed claims. Local review is essential.','Adapt one approved listing for a single destination, then pay a fluent shopper up to $25 to flag awkward or misleading wording.'],
[28,'data research operations','merchants local','outreach partners','manual nocode',2,1,'Founder','Fit guidance relies on real garment measurements, and the merchant must own returns decisions.','Ask a clothing shop for one measured item and five anonymous sizing questions. Compare your fact sheet with the staff’s answers.'],
[29,'design video sales','merchants creators','content search','manual nocode',0,1,'Freelancer','A stylized background is worthless if it alters the item’s shape, color or packaging.','Produce two background treatments for an owner-approved SKU and ask the merchant to reject any inaccurate product detail.'],
[30,'data sales research','merchants teams','outreach partners','manual code',2,1,'Founder','Basket correlation does not prove incremental sales. Low-volume stores may not have enough transactions to test a bundle.','Use twenty anonymous baskets to propose one pairing. Ask a merchant what baseline would make a two-week test interpretable.'],
[31,'data operations automation','merchants local','outreach partners','nocode manual',2,1,'Working professional','Supplier lead times and inventory accuracy matter more than polished forecasts; the shop must approve orders.','Reconstruct one SKU’s reorder decision from last month’s figures and ask a buyer which missing inputs change the answer.'],
[32,'design operations sales','merchants independents','outreach community','manual nocode',0,0,'Freelancer','Wholesale variants, minimum orders and availability change often, so the sheet needs an owner.','Turn five approved products into a one-page wholesale line sheet. Let a buyer point out anything blocking an order.'],
[33,'data automation coding','merchants independents','search partners','code nocode',2,1,'Working professional','A feed warning is platform-specific. An incorrect fix can suppress listings or distort pricing.','Classify five redacted feed warnings and ask a manager to verify your explanation against the merchant platform’s own guidance.'],
[34,'research data operations','merchants teams','outreach partners','manual nocode',1,0,'Founder','Customers discuss symptoms in reviews. Product teams still need evidence before changing designs.','Annotate twenty permissioned reviews for a single SKU with supporting quotes. Ask a product owner which finding deserves an interview.'],
[35,'automation sales operations','local property','outreach partners','nocode manual',2,1,'Founder','Missed calls can contain urgent or incomplete information. Dispatch needs a reliable human fallback.','Walk a plumber through three fictional after-hours calls and ask which fields would justify paying for the next callback.'],
[36,'operations data sales','local property','outreach search','manual nocode',1,0,'Freelancer','Photos cannot establish every cleaning condition. The owner needs a clear exception and visit policy.','Create two mock move-out quotes using a cleaner’s own checklist. Ask them to identify one condition that requires a site visit.'],
[37,'automation operations sales','local households','outreach partners','nocode manual',1,1,'Founder','Calendar permissions, service duration and customer consent complicate even a simple waitlist.','Ask a salon to simulate one canceled slot against five fictional clients. Count how many could actually fill that time.'],
[38,'writing research operations','local property','outreach partners','manual nocode',1,1,'Freelancer','Ingredient and allergen statements require confirmation by the kitchen; translation cannot supply missing facts.','Translate three menu item descriptions and ask the chef plus a fluent reviewer to mark facts that require explicit confirmation.'],
[39,'operations design automation','local property','outreach community','manual nocode',0,0,'Working professional','A report fails if field crews find photo capture cumbersome or property images reveal private details.','Mock up one completed landscaping visit using your own garden photos. Have a crew lead time the capture-to-report process.'],
[40,'writing operations teaching','local educators','partners outreach','nocode manual',2,1,'Working professional','Consent, child privacy and staff approval are integral. An extra form during pickup will face resistance.','Use invented child and activity details to build a pickup note. Ask two educators how much review time it adds at closing.'],
[41,'teaching operations writing','educators local','outreach partners','manual nocode',0,0,'Working professional','An instructor must approve debriefs; learner progress cannot be inferred from a brief account alone.','Turn a driving instructor’s invented lesson notes into a practice recap. Ask them to cross out anything they never observed.'],
[42,'writing operations research','local households','outreach partners','manual nocode',1,1,'Working professional','An estimate explanation must preserve the shop’s amounts and urgency without adding advice.','Ask a technician to redact one estimate. Rewrite its terms in plain English and have them verify every amount and recommendation.'],
[43,'sales operations writing','independents local','outreach community','manual nocode',0,0,'Freelancer','Peak-season inquiries are easy to count, but qualification only pays if planners act on the brief.','Draft a one-page inquiry handoff from a fictional wedding request and show two planners what the first reply would contain.'],
[44,'automation operations community','local households','outreach partners','nocode manual',1,1,'Founder','Rebooking reminders need accurate service timing and explicit permission; the customer may prefer their existing booking app.','Have a groomer map five invented service intervals and write one reminder they would send with consent.'],
[45,'design video sales','property independents','partners outreach','manual nocode',0,0,'Freelancer','A photo order has to reflect the actual property and listing rules; seasonality can obscure its effect.','Reorder ten owner-approved rental photos and ask a host which sequence sets a more accurate guest expectation.'],
[46,'writing operations research','property local','outreach partners','manual nocode',1,1,'Working professional','Inspection narratives carry professional responsibility; every observation must remain traceable to the inspector.','Convert three invented inspection observations into a cited draft. Ask a qualified inspector which words suggest an unsupported conclusion.'],
[47,'writing operations community','property communities','partners outreach','manual nocode',0,0,'Working professional','Meeting summaries can confuse a proposal with a decision. A board member must confirm actions.','Take a public or invented meeting agenda, draft three action cards, and ask a board volunteer to distinguish decisions from proposals.'],
[48,'operations automation research','property local','partners outreach','nocode manual',2,1,'Founder','Ambiguous repair requests need reliable human triage. Property managers will judge misrouting before efficiency.','Ask a property manager to label five invented tickets by owner and urgency, then compare their route with your intake form.'],
[49,'operations writing automation','property local','outreach partners','nocode manual',2,1,'Working professional','Night coverage requires reliable escalation and current property information. Guests cannot wait for a morning correction.','Draft replies to five invented late-arrival questions using one hotel’s permitted public instructions and ask its manager to flag escalation cases.'],
[50,'design operations research','property independents','partners outreach','manual nocode',1,0,'Freelancer','A finish selection is not an approval to buy. Version and client sign-off must stay visible.','Build a three-item finish board from invented options and ask a remodel designer to approve one change with a date and owner.'],
[51,'operations automation data','property local','outreach partners','nocode manual',1,1,'Founder','Turnover work occurs under tight deadlines, and unreliable handoffs usually still need someone on call.','Time a cleaner and host through an invented late-checkout handoff. Identify the one status update that avoids a phone call.'],
[52,'research operations writing','teams independents','outreach partners','manual nocode',1,0,'Working professional','Interview notes need evidence, controlled access and human hiring decisions; automated candidate scoring is a different product.','Use a fictional candidate interview to make a criterion-by-evidence sheet. Ask two hiring managers to mark missing support.'],
[53,'teaching operations automation','teams educators','outreach partners','nocode manual',1,0,'Working professional','An outdated SOP teaches the wrong action; someone must own policy revisions and escalations.','Convert one public or invented onboarding procedure into a five-question practice session and have a supervisor verify every answer.'],
[54,'writing operations automation','teams independents','outreach community','manual nocode',0,0,'Working professional','Meetings contain speculation, not just decisions. The chair has to confirm commitments and owners.','Use notes from a permissioned meeting to draft a decision ledger, then ask the chair to edit it before anyone acts on it.'],
[55,'research data writing','software teams independents','outreach partners','manual nocode',1,1,'Working professional','Clusters can bury minority objections. Researchers must be able to return to the source interview.','Tag three authorized interview excerpts and show a product researcher the quote behind each proposed theme.'],
[56,'sales writing design','independents local','community outreach','manual nocode',0,0,'Freelancer','Generic proposals are free to generate. A client buys clearer scope, constraints and evidence of fit.','Turn a fictional discovery call into a one-page web proposal. Ask two freelancers which line would prevent a scope dispute.'],
[57,'operations writing sales','independents teams','community outreach','manual nocode',0,0,'Freelancer','A flagged scope change is not a contract interpretation. The freelancer must negotiate the boundary.','Compare one approved brief with three fictional client change requests. Ask a freelancer which needs a new price or approval.'],
[58,'operations design writing','independents creators','outreach partners','manual nocode',0,0,'Freelancer','Another briefing form earns little unless it reduces actual rework or missing assets.','Turn one vague fictional campaign request into a list of missing assets. Ask an agency PM which question they would send first.'],
[59,'operations automation writing','independents local','community search','manual nocode',0,0,'Freelancer','Incorrect follow-up can embarrass the client or chase an invoice already paid. Approval and current status matter.','Draft three polite reminders against invented invoice statuses. Ask a freelancer which one they would send before the weekend.'],
[60,'data operations automation','independents teams','partners outreach','nocode manual',1,1,'Working professional','Receipts contain private details, and ambiguous expenses still need the bookkeeper’s review.','Use five invented receipts across two projects and show a bookkeeper the row your sorter deliberately leaves unassigned.'],
[61,'research writing sales','communities teams','partners outreach','manual nocode',1,0,'Working professional','Grant directories age quickly. Eligibility and deadlines need primary-source checks before a nonprofit invests time.','Find one live public grant notice and make a one-page fit brief. Ask an organizer to identify their first go/no-go criterion.'],
[62,'research writing operations','independents teams','outreach partners','manual nocode',1,1,'Working professional','One omitted mandatory requirement can outweigh time saved. Customers must check the matrix against the original RFP.','Index five requirements from a publicly released RFP including their exact pages. Have a proposal writer identify any hidden condition.'],
[63,'writing coding research','software independents','partners search','code nocode',1,1,'Working professional','Placeholder preservation and context across languages require stronger checks than stylistic suggestions.','Run ten fictional interface strings through a glossary, including a placeholder and plural form. Ask a localization editor to judge the flags.'],
[64,'operations sales writing','creators communities teams','partners outreach','manual nocode',1,0,'Founder','A sponsor agreement can contain vague obligations; event evidence and relationship management still need a person.','Build a proof-of-delivery sheet for one fictional sponsor promise. Ask an event organizer what evidence their sponsor would accept.'],
[65,'research data community','communities software','outreach community','manual nocode',1,0,'Founder','People who answer exit surveys are an incomplete sample. Their feedback alone cannot explain all cancellations.','Interview three former members with consent, distinguish observed reasons from guesses and have an owner rank the actionable changes.'],
[66,'writing research sales','software teams independents','outreach partners','manual nocode',0,0,'Freelancer','A strong client story may still be unusable without approval for quotations, names and metrics.','Make one anonymous case-study outline from permissioned notes and ask the reference customer which claims they could publicly approve.'],
[67,'writing design research','independents teams','outreach community','manual nocode',0,0,'Freelancer','A cleaner narrative cannot rescue incorrect analysis. A reviewer needs the underlying decision and evidence.','Use an invented six-slide deck to show a consultant two competing storylines. Ask which one leads to a real decision.'],
[68,'operations automation sales','software teams','partners outreach','nocode manual',1,0,'Working professional','Onboarding differs by account. A checklist needs a human owner for dependencies and exceptions.','Build a kickoff checklist for one fictional software buyer and ask a customer-success lead to mark the first blocking dependency.'],
[69,'teaching coding research','students educators','community partners','manual nocode',1,0,'Student','Interview practice needs defensible feedback; a score alone cannot predict hiring success.','Record yourself explaining one original coding problem and ask two candidates whether a reasoning-feedback card helps on a second attempt.'],
[70,'design writing teaching','students educators','community content','manual nocode',0,0,'Student','Portfolio advice is subjective, and invented user research will damage a student’s credibility.','Take one permissioned student project and reorganize its existing evidence into a before-and-after case outline. Ask a reviewer what is still missing.'],
[71,'teaching writing research','students educators','search partners','manual nocode',0,0,'Student','Writers need reliable rubric feedback; unsupported score predictions can undermine a tutor’s credibility.','Write one original practice prompt, collect two opt-in responses and ask a tutor to compare your revision suggestions with their own.'],
[72,'teaching video operations','educators students','community partners','manual nocode',0,0,'Working professional','Teachers may save no time if they need to rewrite the practice notes before sending them.','Invite a music teacher to dictate a fictional lesson summary. Time how quickly they can edit your one-week practice card.'],
[73,'teaching research operations','educators students local','partners outreach','manual nocode',1,1,'Working professional','Trade content needs an instructor’s approval. Memorizing policy cannot certify hands-on competence.','Have an instructor select one permitted theory paragraph and vet five source-linked recall cards before involving apprentices.'],
[74,'teaching writing automation','educators teams','partners community','manual nocode',1,0,'Working professional','Private student work and grading policies require clear permission. The teacher owns the final feedback.','Apply a teacher-provided rubric to three invented responses. Ask the teacher to flag unsupported comments and time their edits.'],
[75,'data teaching operations','educators teams','outreach partners','nocode manual',2,1,'Founder','Participation signals can mislabel learners. A credible intervention needs human review and consent.','Make a follow-up digest from a fictional cohort attendance sheet. Ask a coordinator which two outreach actions are appropriate.'],
[76,'research writing video','households communities','community partners','manual nocode',0,0,'Freelancer','Family recordings need consent and careful handling of memory or conflicting accounts. Repeat use can be episodic.','Record a consented five-minute family story, edit one page and ask the speaker which changes preserve their meaning.'],
[77,'design research operations','households communities','content search','manual nocode',0,0,'Student','Inventory entry can be more work than meal planning. Dietary and freshness information needs user confirmation.','Ask three people to list only leftovers they already trust to use. Give each one meal idea and check whether it gets cooked.'],
[78,'research operations community','communities property households','partners search','manual nocode',2,1,'Working professional','Access details vary by person and can change overnight. A human must verify the venue facts.','Ask one venue to verify two specific access features and date the evidence. Pay a local accessibility reviewer up to $40 to critique the card.'],
[79,'writing video community','communities educators households','community partners','manual nocode',0,0,'Student','Youth privacy and photo rights need explicit team approval, and clubs may only buy during the season.','Prepare a fictional match recap with no child identifiers and ask a team coordinator what they would share with parents.'],
[80,'research design community','households communities','content community','manual nocode',0,0,'Student','Photo journals lose appeal if care logging becomes a chore. Visual changes do not always reveal a cause.','Ask three gardeners to photograph the same plant twice this week and rate whether the side-by-side journal is worth repeating.'],
[81,'operations writing community','local independents households','community outreach','manual nocode',0,0,'Freelancer','Pet instructions can contain private addresses or vital instructions. The owner and sitter must confirm the handoff.','Make a sitter handoff card for an invented pet and ask one owner and one sitter to identify missing instructions.'],
[82,'operations design automation','households property','search partners','nocode manual',0,0,'Student','A move is episodic. Box labels have to remain legible and useful even when connectivity is poor.','Pack three mock boxes, label them and ask someone else to locate a named item without opening every box.'],
[83,'design research teaching','communities merchants','community partners','manual nocode',0,0,'Student','Fabric width, stretch and pattern layout affect quantity; reviewers need to see the assumptions.','Use one original pattern sketch and two fabric widths to make a comparison card. Ask a sewist to mark where the estimate fails.'],
[84,'teaching writing community','communities local','community content','manual nocode',0,0,'Student','Rule accuracy and publisher rights constrain paid summaries. A host still needs to teach the table.','Explain one permissioned or public-domain game in three minutes and ask two new players to demonstrate the first turn.'],
[85,'coding research automation','software independents','search partners','code nocode',2,1,'Founder','Some vendors do not publish reliable specifications. A noisy alert feed costs operator trust.','Match three real public API changes to a tiny mock endpoint list. Ask an integrations engineer which alert they would assign.'],
[86,'operations coding writing','independents software','outreach community','nocode code',1,0,'Freelancer','Clients often resist another feedback link. A developer must accept the output without chasing the reporter.','Convert three fictional screenshot comments into developer tickets and ask a studio PM which would still require a follow-up.'],
[87,'research data writing','software teams','partners search','manual nocode',1,1,'Working professional','Helpdesk vendors already suggest gaps. Editors need evidence of a missing answer instead of more drafts.','Group ten invented tickets around one public help article. Have a support editor identify the missing sentence and a false gap.'],
[88,'data coding research','software teams','partners search','code nocode',2,1,'Working professional','Similar event names can mean different things. A named owner needs to confirm aliases.','Compare two event definitions from a fictional checkout funnel and ask an analyst which property changes the meaning.'],
[89,'data teaching coding','teams independents','search partners','code manual',1,0,'Working professional','A strange spreadsheet formula may be intentional. Sensitive workbooks can rule out cloud uploads.','Plant one incorrect and one intentional formula in an invented budget. Ask an analyst to distinguish both using your review hints.'],
[90,'data coding operations','software merchants','outreach search','code manual',2,1,'Founder','Ambiguous units and identifiers can corrupt an import. Buyers must approve transformed values.','Create two invented supplier spreadsheets with different case quantities and show an onboarding specialist your reversible field map.'],
[91,'automation coding operations','independents software','community search','nocode code',1,0,'Freelancer','Platform errors can be ambiguous, and automatic retries can repeat actions. A safe read-only handoff must be worth buying.','Explain three invented benign workflow errors using the provider’s public guidance. Ask a builder to judge the suggested next check.'],
[92,'coding data sales','software teams','outreach search','code manual',2,1,'Founder','Random records can paint an incoherent sales story. Relationships and totals need deterministic checks.','Create five linked fictional orders that tell a clear demo story. Ask a solutions engineer which dashboard chart they would actually present.'],
[93,'design writing automation','software independents','community partners','nocode code',1,0,'Freelancer','Terminology can vary by screen context. Product designers must own exceptions and protected strings.','Audit twenty fictional UI labels against three glossary rules. Ask a designer to approve the useful flags and reject intentional exceptions.'],
[94,'writing coding sales','software creators','community search','manual nocode',0,0,'Founder','Merged code is not always released. Customer-facing claims require a shipping confirmation and an editor.','Rewrite three publicly shipped changes as a customer note and ask a founder to mark any claim that goes beyond the release evidence.'],
[95,'video automation writing','creators independents','content outreach','manual code',1,1,'Freelancer','Audio minutes drive costs, and one bad timecode can make an edit list unusable.','Record a two-minute mock interview with a false start and a quiet answer. Ask an editor to check the leveling and timestamped cuts.'],
[96,'research operations data','property independents','outreach partners','manual code',2,1,'Working professional','Specification omissions can be consequential. An architect must audit each proposed row against the source page.','Index one fictional specification section with page references and ask an architect to compare your register with their expected submissions.'],
[97,'design operations automation','local merchants','partners outreach','nocode code',1,1,'Founder','File metadata cannot guarantee printability. Shops need their own approved thresholds and a human art decision.','Compare two original logo files at a shop’s intended print width. Ask its artist to approve one customer clarification message.'],
[98,'research sales community','local communities','community outreach','manual nocode',1,0,'Founder','Event opportunities expire quickly, and local list verification can outweigh subscription revenue.','Verify one local event with its organizer and show a truck owner a break-even worksheet using their own order margin.'],
[99,'teaching research operations','educators communities','partners outreach','manual nocode',1,1,'Working professional','A policy quiz cannot authorize machine use. Instructors must review citations and competency separately.','Change one rule in a fictional lab orientation sheet and ask an instructor which of three cited questions needs a revision.'],
[100,'operations community research','communities local','partners community','manual nocode',0,0,'Founder','Volunteer enthusiasm often comes without a software budget. Sponsors or municipalities may need to pay.','Give an organizer five invented repair records and ask them to compile next session’s parts list and name who could fund the tool.']
];
// Order within an idea distinguishes its core niche from adjacent workflows.
const ideaTopics = {
  1:'editorial personal-habits',2:'editorial personal-habits',3:'food-planning personal-habits',4:'personal-styling field-service',
  5:'personal-habits',6:'classroom-assessment cohort-learning',7:'classroom-assessment exam-prep',8:'language-training hospitality',
  9:'personal-habits',10:'personal-habits editorial',11:'personal-habits post-production',12:'food-planning merchandising',
  13:'personal-styling',14:'property-listings construction',15:'resale merchandising',16:'exam-prep classroom-assessment',
  17:'editorial people-ops',18:'paid-creative product-photography',19:'podcasting post-production',20:'paid-creative editorial',
  21:'localization cohort-learning post-production',22:'events podcasting',23:'podcasting editorial',24:'editorial',
  25:'post-production localization',26:'customer-research merchandising',27:'localization merchandising',28:'merchandising personal-styling',
  29:'product-photography merchandising',30:'merchandising product-analytics',31:'inventory merchandising',32:'merchandising product-photography',
  33:'merchandising api-integrations inventory',34:'customer-research merchandising',35:'field-service customer-onboarding',
  36:'field-service rental-turnovers rental-operations',37:'field-service personal-styling',38:'hospitality localization food-planning',
  39:'field-service rental-operations',40:'household-logistics classroom-assessment',41:'classroom-assessment field-service',
  42:'field-service support-knowledge',43:'events agency-delivery',44:'field-service household-logistics',45:'property-listings product-photography',
  46:'construction rental-operations',47:'rental-operations people-ops',48:'rental-operations field-service rental-turnovers',49:'hospitality rental-operations rental-turnovers',
  50:'construction agency-delivery',51:'rental-turnovers rental-operations hospitality',52:'people-ops career-coaching',53:'people-ops support-knowledge',
  54:'agency-delivery people-ops',55:'customer-research product-analytics',56:'agency-delivery tendering',57:'agency-delivery client-billing',
  58:'agency-delivery paid-creative',59:'client-billing agency-delivery',60:'client-billing agency-delivery',61:'nonprofit tendering',
  62:'tendering construction',63:'localization product-releases',64:'events nonprofit',65:'customer-research cohort-learning',
  66:'editorial customer-research',67:'agency-delivery tendering',68:'customer-onboarding cohort-learning',69:'career-coaching exam-prep',
  70:'career-coaching classroom-assessment',71:'language-training exam-prep',72:'music-teaching classroom-assessment',
  73:'classroom-assessment maker-education',74:'classroom-assessment',75:'cohort-learning customer-onboarding',
  76:'household-logistics editorial',77:'food-planning household-logistics',78:'hospitality household-logistics',
  79:'creative-hobbies events',80:'creative-hobbies personal-habits',81:'household-logistics field-service',82:'household-logistics rental-operations',
  83:'creative-hobbies personal-styling',84:'creative-hobbies editorial',85:'api-integrations product-releases',86:'agency-delivery product-releases',
  87:'support-knowledge customer-research',88:'product-analytics api-integrations',89:'product-analytics client-billing',
  90:'api-integrations customer-onboarding inventory',91:'no-code-ops api-integrations',92:'customer-onboarding api-integrations',
  93:'product-releases localization',94:'product-releases editorial',95:'podcasting post-production',96:'construction tendering',
  97:'field-service product-photography merchandising',98:'hospitality events',99:'maker-education classroom-assessment',100:'maker-education nonprofit'
};
const split = s=>s.split(' ');
const tags = new Map(rows.map(([id,skills,audiences,sales,builds,time,cash,role,tradeoff,firstStep])=>[id,{skills:split(skills),audiences:split(audiences),sales:split(sales),builds:split(builds),time,cash,role,tradeoff,firstStep,topics:split(ideaTopics[id])}]));
const lookup = Object.fromEntries(Object.entries(OPTIONS).map(([key,list])=>[key,new Map(list.map(x=>[x.id,x.label]))]));
const sectorKeys=new Map(OPTIONS.sectors.map(x=>[x.label,x.id]));
const roles=['Student','Working professional','Freelancer','Founder'];
const WEIGHTS={audiences:32,topics:29,skills:24,sectors:11,sales:10,build:8,hours:7,budget:5,role:3};
function selections(answers){
  const array=key=>[...new Set(Array.isArray(answers[key])?answers[key]:[])].filter(id=>lookup[key].has(id));
  const one=(key,optionKey)=>lookup[optionKey].has(answers[key])?answers[key]:'';
  return {skills:array('skills'),audiences:array('audiences'),topics:array('topics'),sectors:array('sectors'),sales:array('sales'),build:one('build','builds'),hours:one('hours','hours'),budget:one('budget','budgets'),role:roles.includes(answers.role)?answers.role:''};
}
function bestOverlap(selected,preferred) {
  const matches=preferred.filter(id=>selected.includes(id));
  if(!matches.length)return {id:'',factor:0};
  const rank=preferred.indexOf(matches[0]),coverage=matches.length>1?.08:0;
  return {id:matches[0],factor:Math.min(1,(rank===0?1:rank===1?.8:.61)+coverage)};
}
function capacity(given,needed){const delta=given-needed;return delta>=0?1:delta===-1?.46:.08;}
function evaluate(item,t,a){
  const reasons=[],signals={};
  const access=bestOverlap(a.audiences,t.audiences),skill=bestOverlap(a.skills,t.skills),sales=bestOverlap(a.sales,t.sales),topic=bestOverlap(a.topics,t.topics);
  if(a.audiences.length){signals.audiences=access.factor;if(access.id)reasons.push('You said you can reach '+lookup.audiences.get(access.id).toLowerCase()+', a plausible route to early interviews.');}
  if(a.topics.length){
    const covered=t.topics.filter(id=>a.topics.includes(id)).length;
    const specificity=a.topics.length===1?1:.76+.12*covered/a.topics.length+.12*(t.topics[0]===a.topics[0]?1:.4);
    signals.topics=topic.factor*specificity*(a.topics.length>1 && topic.id!==a.topics[0] ? .78 : 1);
    if(topic.id)reasons.push('Your work niche, '+lookup.topics.get(topic.id).toLowerCase()+', directly overlaps the workflow in this playbook.');
  }
  if(a.skills.length){signals.skills=skill.factor;if(skill.id)reasons.push('Your '+lookup.skills.get(skill.id).toLowerCase()+' experience can support the first version.');}
  if(a.sectors.length){signals.sectors=a.sectors.includes(sectorKeys.get(item.sector))?1:0;if(signals.sectors)reasons.push('You selected '+item.sector+' as a sector you want to explore.');}
  if(a.sales.length){signals.sales=sales.factor;if(sales.id)reasons.push('Your preferred sales motion fits this idea: '+lookup.sales.get(sales.id).toLowerCase()+'.');}
  if(a.build){signals.build=t.builds.includes(a.build)?(t.builds[0]===a.build?1:.86):.2;if(signals.build>=.85)reasons.push('You can start with your preferred approach: '+lookup.builds.get(a.build).toLowerCase()+'.');}
  const hours=OPTIONS.hours.findIndex(x=>x.id===a.hours),cash=OPTIONS.budgets.findIndex(x=>x.id===a.budget);
  if(hours>=0){signals.hours=capacity(hours,t.time);if(hours>=t.time)reasons.push('The proposed first sprint fits your selected weekly time band.');}
  if(cash>=0){signals.budget=capacity(cash,t.cash);if(cash>=t.cash)reasons.push('The estimated validation cash fits your selected test budget.');}
  if(a.role){signals.role=a.role===t.role?1:(item.profiles||[]).includes(a.role)?.68:.25;if(signals.role>=.68)reasons.push('This is a plausible project for a '+a.role.toLowerCase()+'; customer access still needs a real introduction.');}
  const used=Object.keys(signals);const evidence=used.reduce((sum,k)=>sum+WEIGHTS[k],0);
  const fit=evidence?used.reduce((sum,k)=>sum+WEIGHTS[k]*signals[k],0)/evidence:0;
  // Sparse answers stay exploratory; a single generic preference cannot yield a high-confidence score.
  const ease=1-(t.time+t.cash)/5;
  const baseline=40+ease*9;
  const coverage=Math.min(1,evidence/100);
  const blend=evidence===0?0:Math.min(.94,.42+.60*coverage);
  const cap=evidence<10?60:evidence<25?67:evidence<45?79:99;
  const score=Math.min(cap,Math.max(1,Math.round(baseline*(1-blend)+100*fit*blend)));
  let confidence='Explore';
  if(used.length>=3 && access.factor>=.75 && skill.factor>=.75 && fit>=.72 && signals.hours!==.08 && signals.budget!==.08)confidence='Strong fit';
  else if((access.factor||topic.factor||skill.factor||signals.sectors) && used.length>=2 && fit>=.52)confidence='Potential fit';
  let tradeoff=t.tradeoff;
  if(a.audiences.length && !access.id)tradeoff+=' Your selected buyer groups do not directly cover this niche, so secure an introduction before spending.';
  else if(hours>=0 && hours<t.time)tradeoff+=' Your stated hours are below the estimated sprint; do the single manual test first.';
  else if(cash>=0 && cash<t.cash)tradeoff+=' Your stated cash band is below the proposed validation sprint. Start with the small test before funding a prototype.';
  if(!reasons.length)reasons.push('This is an exploratory suggestion. Direct buyer access and ability to deliver still need testing.');
  else if(used.length<3)reasons.push('There is limited fit evidence in your answers. Treat this as a starting hypothesis.');
  return {id:Number(item.id),score,confidence,reasons:reasons.slice(0,3),tradeoff,firstStep:t.firstStep,sector:item.sector,fit,ease,explicitSector:Boolean(signals.sectors),sparse:used.length<3};
}
export function matchIdeas(items,answers={}){
  if(!Array.isArray(items))return [];
  const a=selections(answers&&typeof answers==='object'?answers:{}),seen=new Set(),ranked=[];
  for(const item of items){
    const id=Number(item?.id),t=item?.match||tags.get(id);if(!t||seen.has(id))continue;
    seen.add(id);ranked.push(evaluate(item,t,a));
  }
  // Scores remain absolute. Within close scores, vary the sector to avoid returning ten copies of a workflow.
  const picked=[],sectorCounts=new Map();
  while(ranked.length && picked.length<10){
    const adjusted=x=>x.score-(sectorCounts.get(x.sector)||0)*(x.explicitSector?.7:x.sparse?3.8:1.25);
    ranked.sort((x,y)=>adjusted(y)-adjusted(x)||y.fit-x.fit||y.ease-x.ease||x.id-y.id);
    const win=ranked.shift();picked.push(win);sectorCounts.set(win.sector,(sectorCounts.get(win.sector)||0)+1);
  }
  return picked.sort((x,y)=>y.score-x.score).map(({id,score,confidence,reasons,tradeoff,firstStep})=>({id,score,confidence,reasons,tradeoff,firstStep}));
}
const skillPatterns={
 writing:/\b(copywrit(?:er|ing)|content writ(?:er|ing)|content strategist|content strategy|technical writ(?:er|ing)|ux writ(?:er|ing)|journalis(?:t|m)|editorial|newsletter editor|copy edit(?:or|ing)|author(?:ed)?|writing|editing copy)\b/i,
 design:/\b((?:product|visual|graphic|interface|user experience|ux|ui|brand|interior|web|motion) design(?:er|ing)?|figma|art director|(?:product|commercial|e[ -]?commerce|fashion|cosmetics?) photographer|typography|illustrat(?:or|ion)|ux\s*\/\s*ui|ui\s*\/\s*ux|photoshop|creative director)\b/i,
 video:/\b(video edit(?:or|ing)|film editor|filmmaker|post[ -]production|video production|audio engineer|sound engineer|audio edit(?:or|ing)|podcast (?:produc(?:er|tion)|edit(?:or|ing)|host)|videograph(?:er|y)|premiere pro|davinci resolve|after effects|video creator)\b/i,
 teaching:/\b(teach(?:er|ing)?|train(?:ing)? (?:students|learners|teams|employees)|coach(?:ing)? (?:students|learners|writers)|instructor|tutor(?:ing)?|educator|trainer|curriculum design(?:er)?|instructional design(?:er)?|lecturer|academic coach|facilitator|teaching assistant|professor)\b/i,
 coding:/\b((?:software|frontend|front.end|backend|back.end|full.stack|web|mobile|systems|platform|devops) (?:engineer|developer)|programmer|software development|coding|typescript|javascript|python|react(?:js)?|node\.?js|kotlin|rust developer|golang|api development|writing code)\b/i,
 data:/\b((?:data|business|product|financial|budget) analy(?:st|sis|tics)|spreadsheet(?:s)?|excel|sql|power ?bi|tableau|data scien(?:ce|tist)|analytics engineer|forecasting|financial model(?:ing|ling)|business intelligence|statistics|bookkeep(?:er|ing))\b/i,
 automation:/\b(no[ -]?code|low[ -]?code|workflow automation|automations?|automating workflows|automates reporting|zapier|n8n|make\.com|airtable automations|rpa developer|power automate)\b/i,
 sales:/\b(sales|growth market(?:ing|er)|performance market(?:ing|er)|digital market(?:ing|er)|product market(?:ing|er)|marketer|marketing|account executive|business development|paid acquisition|media buyer|demand generation|go.to.market|partnerships manager|advertising)\b/i,
 research:/\b(research(?:er|ing)?|customer discovery|user interviews?|market intelligence|insights analyst|ethnograph(?:er|y)|journalist|fact.check(?:er|ing))\b/i,
 operations:/\b(operations?|project manag(?:er|ement)|program manag(?:er|ement)|production manag(?:er|ement)|general manager|office manager|restaurant manager|studio manager|delivery manager|bookkeep(?:er|ing)|supply chain|implementation consultant|product manager|product management|customer success|customer experience manager|student success manager|(?:operate|manage|run) (?:live )?cohort(?:[ -]based)? (?:courses|programs)|manage cohort attendance|procurement|logistics)\b/i,
 community:/\b(community (?:manager|builder|lead|director|organizer|organiser|operations|building|management)|membership manager|moderator|audience development|community-led growth|built a community|run a community|manage a community|leading a community|run a club)\b/i
};
const sectorPatterns={
  'freight-logistics':/\b(freight|carrier dispatch|trucking|logistics|warehousing)\b/i,
  manufacturing:/\b(manufactur(?:er|ing)|factory|industrial production)\b/i,
  agriculture:/\b(farm(?:er|ing)?|agriculture|agricultural|grower)\b/i,
  procurement:/\b(procurement|supplier management|purchasing)\b/i,
 'mind-body':/\b(wellness (?:coach|content|studio|platform|product)|fitness (?:coach|trainer|instructor|studio)|nutrition (?:coach|educator|platform)|mindfulness (?:teacher|coach|app))\b/i,
 learning:/\b(edtech|education(?:al)? (?:technology|software|platform|content)|classroom|curriculum|teacher|instructor|tutor|instructional design(?:er)?|learning design|academic coach|course creator|training provider|lecturer|professor|college student|university student)\b/i,
 'everyday-life':/\b(consumer (?:app|product) designer|lifestyle editor|travel planner|personal stylist|family archivist|wardrobe stylist|fashion stylist|game designer)\b/i,
 'creator-tools':/\b(creator economy|content creator|creator tools?|video edit(?:or|ing)|podcast(?:er|ing)?|podcast producer|newsletter (?:writer|editor|publisher)|video production|youtube creator|media production|videographer|filmmaker)\b/i,
 commerce:/\b(e[ -]?commerce|shopify (?:merchants?|stores?|consultant|partner|apps?)|retail operations|merchandis(?:er|ing)|retail brands?|online sellers?|online retail|marketplace sellers?|wholesale operations|catalogue management|catalog management|inventory manager)\b/i,
 'professional-services':/\b(consult(?:ing|ancy|ant)|freelanc(?:e|er|ing)|agency (?:owner|founder|director|operations)|professional services|accountan(?:t|cy)|bookkeeper|legal practice|law firm|recruitment agency)\b/i,
 'business-operations':/\b(business operations|people operations|operations manager|recruit(?:er|ing|ment)|human resources|customer success|project management|procurement|sales operations|revops|chief operating officer|supply chain)\b/i,
 'local-business':/\b(restaurant (?:owner|operator|manager|group)|salon (?:owner|operator|manager)|food truck (?:owner|operator)|grooming (?:shop|business)|local (?:businesses|retailers|service businesses)|plumbing company|driving school|hotel manager|local shops|screen.print(?:er|ing))\b/i,
 'software-data':/\b(software|saas|developer tools?|data engineer|analytics engineer|platform engineer|data analy(?:st|sis|tics)|api development|frontend developer|backend developer|devops|product analytics|business intelligence|data scien(?:ce|tist))\b/i,
 'home-property':/\b(real estate|construction|property manag(?:er|ement)|architect(?:ural)? (?:practice|firm|design)|interior design(?:er)?|hospitality|hotel operator|home inspection|vacation rentals?|short.term rentals?|remodeling|landscape architect)\b/i
};
// Niche signals describe professional activities. Personal identity, beliefs and
// consumer traits do not establish experience running a business in a niche.
const topicPatterns={
 ...Object.fromEntries(industryTopics.map(([id,label,...terms])=>[id,new RegExp('\\b(?:'+terms.join('|')+')','i')])),
 'cohort-learning':/\b(?:cohort[ -](?:based[ -])?(?:course|program|class|workshop|learning|education|operation|instructor|educator|operator|coordinator|manager|facilitator|academy|retention|lead)s?|(?:run|teach|operate|manage|lead|deliver|facilitate|launch)(?:ning|ing|s)?\s+(?:[\w-]+\s+){0,5}(?:learner |student |AI |course )?cohorts?|(?:training|AI|edtech)\s+(?:academy|course operator|cohort)|learning operations|course operations|learner success)\b/i,
 'music-teaching':/\b(?:(?:music|piano|guitar|violin|voice|singing|instrumental|cello)[ -](?:teacher|instructor|tutor|coach|educator|academy|school|lessons? instructor)|teach(?:es|ing)? (?:piano|guitar|music|violin|singing|cello)|(?:teach|run|deliver|lead|provide|offer)(?:ing|s)?\s+(?:[\w-]+\s+){0,2}(?:music|piano|voice|guitar) lessons?)\b/i,
 'classroom-assessment':/\b(?:classroom assess(?:ment|or)|grading rubrics?|rubric design|formative assessment|lesson feedback|assessment design|curriculum assessment|classroom feedback|instructional assessment)\b/i,
 'exam-prep':/\b(?:exam[ -]prep(?:aration)?|test[ -]prep(?:aration)?|competitive exam tutor|(?:CAT|SAT|GRE|UPSC|GMAT|board exam) (?:tutor|instructor|coach|teacher|preparation)|entrance exam coaching)\b/i,
 'language-training':/\b(?:(?:english|spanish|french|esl|ielts|language|pronunciation) (?:teacher|instructor|tutor|coach|training)|language teaching|language education|teaching (?:english|spanish|french|ESL)|speaking coach)\b/i,
 'career-coaching':/\b(?:career (?:coach|coaching|counselor|counsellor|advisor)|interview coaching|mock interview instructor|portfolio coach|portfolio review(?:er)?|career services|technical interview coach)\b/i,
 podcasting:/\b(?:podcast(?:ing)?[ -](?:edit(?:or|ing)|produc(?:er|tion)|host|studio|engineer|creator|director|researcher|audio)|(?:edit|host|produce|record|mix|launch)(?:ing|s)?\s+(?:[\w-]+\s+){0,3}podcasts?|podcast sponsorships?|podcaster)\b/i,
 'post-production':/\b(?:post[ -]production|video edit(?:or|ing)|caption edit(?:or|ing)|captioning|subtitle editor|audio post|film edit(?:or|ing)|video finishing|sound mix(?:er|ing)|colour grading|color grading)\b/i,
 editorial:/\b(?:newsletter (?:editor|writer|publisher|operator)|editorial (?:director|content|lead|strategy|production)|copy editor|editor in chief|managing editor|publishing editor|(?:publish|write|edit)(?:ing|s)?\s+(?:[\w-]+\s+){0,3}newsletters?)\b/i,
 'paid-creative':/\b(?:paid[ -](?:social|media|creative)|performance (?:creative|ads?|marketing)|creative (?:testing|strategist|strategy)|UGC (?:ads?|creative|creator|video)|(?:facebook|meta|tiktok|instagram) (?:advertising|ads? manager|ads? creative)|ad creative|direct.response creative|advertising creative)\b/i,
 'product-photography':/\b(?:(?:product|catalog(?:ue)?|cosmetics?|beauty|retail|e[ -]?commerce|commercial product)[ -](?:still.life |product )?(?:photograph(?:er|y)|photo shoots?|photos?|imagery|image production|photography studio)|(?:shoot|photograph)(?:ing|s)?\s+(?:[\w-]+\s+){0,3}(?:product photos?|catalog images?|cosmetics products?|cosmetics brands?)|packshot(?:s| photographer)?)\b/i,
 merchandising:/\b(?:merchandis(?:er|ing)|catalog(?:ue)? (?:management|operations|manager)|retail assortments?|assortment planning|marketplace listing(?:s)?|product listing optimization|wholesale line sheets?|returns management|retail returns operations|product feeds?)\b/i,
 inventory:/\b(?:inventory[ -](?:manager|management|planning|planner|operations|forecasting|control|analyst)|stock[ -](?:planning|control|forecasting|replenishment)|(?:retail|store|warehouse) replenishment|reorder planning|demand planner|demand planning|manage(?:s)? inventory|managing inventory)\b/i,
 resale:/\b(?:reseller|resale (?:shop|business|operations|pricing)|thrift (?:shop|store|retail|seller)|secondhand retail|vintage (?:seller|dealer|resale)|collectibles dealer)\b/i,
 localization:/\b(?:locali[sz]ation|translation (?:agency|management|operations)|translator|transcreation|multilingual publishing|dubbing (?:director|producer)|terminology management)\b/i,
 'agency-delivery':/\b(?:agency (?:project|operations|producer|delivery|account director|sales manager|sales director)|client projects?|client briefs?|creative briefs?|scope change management|web agency|design agency|creative agency|client delivery|account services)\b/i,
 'client-billing':/\b(?:client (?:billing|invoicing)|invoice (?:operations|management|collection|follow.up)|accounts receivable|freelance invoicing|bookkeep(?:er|ing)|expense reconciliation|receipt reconciliation)\b/i,
 'field-service':/\b(?:field service|appointment scheduling|dispatch operations|service dispatch(?:er)?|plumbing company|landscaping company|cleaning business|salon (?:owner|operations|manager)|pet grooming business|auto repair shop|screen printing shop)\b/i,
 hospitality:/\b(?:hotel (?:manager|operator|operations|guest services)|hospitality operations|hotel management|restaurant (?:operator|owner|manager|operations)|kitchen operations|food service manager|foodservice manager|food truck operator|front desk operations|guest experience manager|hotel front desk)\b/i,
 'property-listings':/\b(?:real estate (?:photograph(?:er|y)|marketing|agent|broker|listing)|property (?:listings?|photograph(?:er|y)|marketing|staging)|rental listing(?:s)?|listing photography|home staging)\b/i,
 'rental-turnovers':/\b(?:rental turnovers?|turnover (?:coordinator|manager|operations|cleaning|handoff|management)|(?:vacation rental|short.term rental|Airbnb) cleaning|host handoffs?)\b/i,
 'rental-operations':/\b(?:short[ -]term rental(?:s| operations| management| manager)?|vacation rental(?:s| management| manager| operations)?|rental turnovers?|turnover (?:coordinator|manager|operations|cleaning)|property manag(?:er|ement)|apartment maintenance|leasing coordinator|leasing manager|hoa management|airbnb (?:host|manager|operator)|manage(?:s)? rental properties)\b/i,
 construction:/\b(?:construction (?:administration|management|specifications?|documents?|manager)|architectural practice|project architect|material submittals?|submittal (?:logs?|registers?)|home inspection|remodel(?:ing)? contractor|renovation project manager|interior design(?:er)?)\b/i,
 events:/\b(?:event (?:planner|producer|manager|operations|planning)|event sponsors?|podcast sponsorships?|sponsorship (?:sales|operations|manager|fulfillment)|wedding planner|conference organizer|conference organiser|brand partnerships manager)\b/i,
 nonprofit:/\b(?:grant (?:writer|writing|manager|funding|research)|nonprofit (?:manager|director|programs?|operations|consultant)|charity operations|fundraising director|community program manager)\b/i,
 'customer-research':/\b(?:customer (?:research|interviews?|insights|discovery)|user (?:research(?:er)?|interviews?)|voice of (?:the )?customer|consumer insights|customer feedback analysis|review analysis|exit interviews?)\b/i,
 'product-analytics':/\b(?:product analytics?|analytics engineer|event governance|data governance|tracking plans?|event instrumentation|funnel analysis|conversion analytics|product data analyst)\b/i,
 'api-integrations':/\b(?:API (?:integration|development|monitoring|platform|governance|design|management)s?|integration engineer|integrations? architect|openapi|data import(?:s| workflows)?|CSV import(?:s| mapping)?|systems integration|integration developer|data migration)\b/i,
 'customer-onboarding':/\b(?:customer (?:onboarding|implementation)|client onboarding|implementation (?:specialist|consultant|manager)|solutions engineer|presales engineer|sales engineer|onboarding manager|account implementation)\b/i,
 'support-knowledge':/\b(?:help[ -]cent(?:er|re)|knowledge[ -]base|support operations|customer support manager|technical support lead|support content|support knowledge|support enablement|knowledge management)\b/i,
 'product-releases':/\b(?:release notes?|changelog|release (?:manager|communications|operations)|design systems?|interface copy|product copy|UX writ(?:er|ing)|software releases?|platform QA|release QA|software QA|quality assurance engineer)\b/i,
 'maker-education':/\b(?:makerspace|fab lab|maker education|trade instructor|apprenticeship educator|apprenticeship instructor|workshop induction|repair caf[eé]|community repair (?:event|organizer|volunteer)|fabrication lab|makerspace coordinator)\b/i,
 'people-ops':/\b(?:people operations|employee onboarding|human resources|hiring manager|recruit(?:ing|er)|talent acquisition|new hire training|HR (?:manager|business partner|operations))\b/i,
 tendering:/\b(?:RFPs?|tender management|procurement bids?|proposal (?:manager|writer|director|operations)|bid (?:manager|management|writer)|request for proposals?)\b/i,
 'no-code-ops':/\b(?:no[ -]?code automations?|workflow automation|automation agency|automation consultant|zapier|n8n|make\.com|power automate|workflow maintenance|rpa developer)\b/i,
 'food-planning':/\b(?:meal planning|meal planner|nutrition educator|food label(?:ing|ling| content)|food content creator|recipe developer|ingredient labeling|dietary education)\b/i,
 'personal-habits':/\b(?:habit coach|habit tracking app|journal app|journaling coach|mindfulness instructor|daily routine coach|consumer wellness product|wellness content creator)\b/i,
 'personal-styling':/\b(?:personal stylist|wardrobe styl(?:ist|ing)|barber|grooming coach|fashion styl(?:ist|ing)|capsule wardrobe consultant|hair stylist)\b/i,
 'household-logistics':/\b(?:pet sitting business|pet sitter|family archivist|family services coordinator|moving company|move coordinator|daycare operator|childcare program director|household organizer)\b/i,
 'creative-hobbies':/\b(?:board game designer|board game club|sewing instructor|sewing teacher|fabric store|garden club coordinator|plant nursery manager|youth sports coach|sports club coordinator)\b/i
};
// These narrowly stated professional activities establish sector relevance;
 // working in the sector still does not establish customer access.
const specificSectors={
  'cohort-learning':'learning','music-teaching':'learning','classroom-assessment':'learning','exam-prep':'learning','language-training':'learning',
  podcasting:'creator-tools','post-production':'creator-tools','product-photography':'commerce',merchandising:'commerce',inventory:'commerce',resale:'commerce',
  'property-listings':'home-property','rental-operations':'home-property','rental-turnovers':'home-property',construction:'home-property',
  'api-integrations':'software-data','product-analytics':'software-data','product-releases':'software-data','people-ops':'business-operations'
};
// Access is inferred only from explicit current work with, service to, teaching of,
// representation of, or reach into a named buyer group. A job title and employer
// alone do not establish permission or ability to interview buyers.
const accessNouns={
 students:'students?|learners?|exam candidates?|apprentices?', educators:'teachers?|educators?|trainers?|tutors?|schools?|universities|professors?|faculty',
 creators:'creators?|podcasters?|publishers?|newsletter writers?|youtubers?|production studios?',
 merchants:'merchants?|retailers?|retail brands?|online stores?|e[ -]?commerce retailers?|e[ -]?commerce (?:brands?|stores?|businesses|teams?)|online sellers?|shopify (?:merchants?|stores?)|marketplace sellers?|wholesalers?',
 independents:'freelancers?|consultants?|independent designers?|agencies|agency owners?|design studios?',
 local:'local (?:business(?:es)?|shops?|operators?|retailers?|service businesses)|salons?|plumbers?|restaurant owners?|restaurant operators?|food truck owners?|food trucks?|groomers?|cleaners?',
 software:'(?:saas|software|product|engineering|developer|design systems?) (?:teams?|companies|startups?|businesses)|software vendors?|saas founders?|developers?|engineers?',
 teams:'(?:operations|people|hr|customer success|sales|recruiting|finance|procurement|onboarding) teams?|hiring managers?|company operators?|project managers?|team leads?',
 communities:'clubs?|associations?|nonprofits?|non-profits?|community groups?|member communities|membership groups?|community organizers?|volunteer groups?',
 households:'households?|families|parents?|consumers?|home cooks?|individual shoppers?',
 property:'property managers?|real estate agents?|landlords?|hotel operators?|hotels?|construction (?:firms?|companies|managers?)|architectural firms?|rental hosts?|architects?'
};
const accessLead=/\b(?:work(?:ing)? (?:directly )?with|serve|serving|advise|advising|coach|coaching|teach|teaching|train|training|mentor|mentoring|manage a community of|run (?:a|an) (?:community|network|club|newsletter|group) (?:of|for|with)|(?:my|our) (?:clients|customers|community|audience|network) (?:are|include|includes|is|consists of)|(?:have|has) (?:direct )?access to|(?:can|able to) (?:personally |directly )?(?:reach|interview)|(?:produce|producing|design|designing|build|building|create|creating|edit|editing|develop|developing|market|sell|selling|video editor|content strategist|design consultant|podcast producer|marketing consultant)\b[^.!?;\n]{0,40}?\bfor|client base (?:includes|is)|(?:clients|customers) (?:include|are)|host (?:a|an) (?:meetup|community|group) for)\b/gi;
function explicitAccess(text){
  const found=new Set();
  for(const match of text.matchAll(accessLead)){
    const preceding=text.slice(Math.max(0,match.index-55),match.index);
    if(/\b(?:want(?:ing)? to|wish to|hope to|hoping to|plan to|would like to|used to|previously|formerly|never|unable to|do not|don't|cannot|can't|no longer)\s*(?:\w+\s+){0,2}$/i.test(preceding))continue;
    const object=text.slice(match.index+match[0].length).split(/[.!?;\n]/)[0].slice(0,110);
    // The first noun phrase must be a concrete buyer group; do not search an entire biography for audiences.
    for(const phrase of object.split(/\s*(?:,|\band\b|&)\s*/).slice(0,4)){
      for(const [id,noun] of Object.entries(accessNouns)){
        const qualifiers='a|an|the|my|our|local|independent|small|regional|several|many|young|adult|professional|b2b|b2c|enterprise|weekly|international|active|paying|fellow|over|about|roughly|[0-9,]+';
        if(new RegExp('^\\s*(?:(?:'+qualifiers+')\\s+){0,5}(?:'+noun+')\\b','i').test(phrase))found.add(id);
      }
    }
  }
  return Object.keys(accessNouns).filter(id=>found.has(id));
}
function professionalRole(text){
  const normalized=text.replace(/\b(?:former(?:ly)?|previous(?:ly)?|ex)[\s-]+(?:co[ -]?)?founder\b/gi,'')
    .replace(/\b(?:former(?:ly)?|previous(?:ly)?|ex)[\s-]+(?:freelancer|student|CEO|CTO|owner)\b/gi,'');
  const owner=/\b(?:(?:co[ -]?)?founder|(?:business|agency|studio|shop|restaurant|salon) owner)\b/gi;
  for(const m of normalized.matchAll(owner)){
    const prefix=normalized.slice(Math.max(0,m.index-65),m.index);
    const tail=normalized.slice(m.index+m[0].length,m.index+m[0].length+23);
    if(/^['’]?s?[- ](?:associate|assistant|office|led|institute|coach|mentor|support)\b/i.test(tail))continue;
    if(/(?:^|[|;\n•&]|\band\s+|\bI am\s+|\bI['’]m\s+|\bas\s+|\bcurrent(?:ly)?\s+)\s*(?:an?\s+|the\s+)?$/i.test(prefix))return 'Founder';
  }
  const freelancer=/\b(?:freelanc(?:er|e|ing)|independent (?:consultant|designer|contractor|editor|writer|developer)|self.employed|sole proprietor)\b/gi;
  for(const m of normalized.matchAll(freelancer)){
    const prefix=normalized.slice(Math.max(0,m.index-65),m.index);
    if(/(?:^|[|;\n•&]|\band\s+|\bI am\s+|\bI['’]m\s+|\bas\s+|\bcurrent(?:ly)?\s+|\bI\s+)\s*(?:an?\s+|the\s+)?$/i.test(prefix))return 'Freelancer';
  }
  if(/\b(?:currently studying|undergrad(?:uate)?|(?:college|university|graduate|engineering|design|business|medical|phd|mba) student|ph\.?d\.? candidate)|\b(?:i am (?:a |an )?|i'm (?:a |an )?|^)student\b(?! (?:success|services|affairs|recruitment|engagement|advisor|outreach))/i.test(normalized))return 'Student';
  if(/\b(?:manager|engineer|developer|analyst|consultant|specialist|designer|teacher|instructor|coordinator|director|accountant|technician|researcher|recruiter|architect|strategist|marketer|producer|editor|programmer|executive|CEO|chief executive officer|photographer|founder['’]?s? associate|lead|journalist|lecturer|professor|bookkeeper)\b/i.test(normalized))return 'Working professional';
  return '';
}
export function inferProfile(text){
  if(typeof text!=='string'||!text.trim())return {role:'',skills:[],audiences:[],sectors:[]};
  // Never carry over raw profile text or extract identity fields.
  const clean=text.slice(0,22000).replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,' ').replace(/[\u0000-\u0008\u000e-\u001f]/g,' ').trim();
  if(!clean)return {role:'',skills:[],audiences:[],sectors:[]};
  // Negative claims and aspirations are not demonstrated professional experience.
  const experience=clean.split(/(?<=[.!?;])\s+|\n+|,?\s+but\s+(?=I\s)/i).filter(s=>!/^\s*(?:I (?:want|hope|plan|aspire) to|I (?:have no|do not have|don't have) (?:experience|access)|aspiring to|looking to (?:transition|move|break) into)\b/i.test(s)).join('\n');
  const topics=Object.entries(topicPatterns).map(([id,re])=>({id,index:experience.search(re)}))
    .filter(x=>x.index>=0).sort((a,b)=>a.index-b.index).slice(0,4).map(x=>x.id);
  return {
    ...(topics.length?{topics}:{}),
    role:professionalRole(experience),
    skills:Object.entries(skillPatterns).filter(([,p])=>p.test(experience)).map(([id])=>id),
    audiences:explicitAccess(experience),
    sectors:[...new Set([...Object.entries(sectorPatterns).filter(([,p])=>p.test(experience)).map(([id])=>id),...topics.map(id=>specificSectors[id]).filter(Boolean)])]
  };
}
