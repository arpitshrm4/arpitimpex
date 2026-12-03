export interface GuidePost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  readTime: string;
  publishedDate: string;
  author: string;
  category: string;
  summary: string;
  contentHtml: string;
  relatedCategory: string;
}

export const GUIDES_DATA: GuidePost[] = [
  {
    slug: 'how-to-import-door-hardware-from-india',
    title: 'How to Import Door Hardware from India: Step-by-Step B2B Buyer Guide',
    metaTitle: 'How to Import Door Hardware from India | Arpit Impex Guide',
    metaDescription: 'A complete step-by-step roadmap for overseas importers sourcing architectural door hardware, locks, and hinges from Aligarh, India.',
    h1: 'How to Import Door Hardware from India: The Complete B2B Buyer Guide',
    readTime: '8 min read',
    publishedDate: '2026-10-15',
    author: 'Arpit Sharma',
    category: 'Procurement & Logistics',
    relatedCategory: 'door-locks',
    summary:
      'A practical guide for international importers, building material distributors, and project contractors looking to source architectural door hardware directly from India’s manufacturing cluster in Aligarh.',
    contentHtml: `
      <h2>Why Source Architectural Hardware from Aligarh, India?</h2>
      <p>Aligarh has been India’s undisputed lock and architectural hardware manufacturing capital for over 140 years. Housing thousands of specialized workshops, foundries, and stamping units, the cluster produces everything from heavy-duty mild steel rim deadbolts and brass profile cylinders to decorative zinc alloy pull handles and wrought iron gate fittings.</p>
      <p>For overseas distributors, sourcing directly from Aligarh provides a distinct combination of competitive manufacturing costs, high tensile raw materials (brass, cold-rolled steel, Zamak zinc alloy), and extensive flexibility in custom finishes and OEM branding.</p>

      <h2>Step 1: Define Technical Specifications Before Requesting Quotes</h2>
      <p>Ambiguity in technical drawings is the primary cause of lead-time delays in hardware imports. Prior to requesting container or pallet quotations, ensure your procurement team specifies:</p>
      <ul>
        <li><strong>Exact Dimensions:</strong> Backset distance (e.g. 45mm, 60mm), centre-to-centre distance (e.g. 85mm), plate height, spindle hub size (8mm standard), and door thickness compatibility (typically 35–55mm).</li>
        <li><strong>Substrate & Alloy Grade:</strong> Extruded brass (CuZn39Pb3), Zamak-3/Zamak-5 zinc alloy, cold-rolled mild steel (CRCA), or Grade 304 stainless steel.</li>
        <li><strong>Surface Finish & Micron Coating:</strong> PVD satin gold, electroplated antique brass, matte black epoxy powder coat, or mirror chrome plate. Specify salt-spray resistance hours (e.g. 48hr, 96hr ASTM B117).</li>
        <li><strong>Key Systems:</strong> Standard numbered SS keys, dimple computer keys, or master-key suites.</li>
      </ul>

      <h2>Step 2: Sample Evaluation & Pre-Production Tooling Approval</h2>
      <p>Never approve full container production without examining physical golden samples. For catalogue items, verified suppliers dispatch air samples via DHL/FedEx within 3 to 7 business days. For custom stamped plates or new die castings, tooling lead time typically ranges from 15 to 25 days.</p>
      <p>Inspect the samples for weight verification, edge deburring, spring return tension, keyway smoothness, and plating thickness across mounting recessed holes.</p>

      <h2>Step 3: Agreeing on Incoterms (EXW, FOB, CIF)</h2>
      <p>Aligarh is an inland manufacturing hub located approximately 130 km southeast of New Delhi. Hardware consignments are trucked to major international sea container terminals:</p>
      <ul>
        <li><strong>ICD Dadri / ICD Tughlakabad:</strong> Inland container depots near Delhi connecting by rail directly to Mundra and Nhava Sheva ports.</li>
        <li><strong>FOB Mundra Port (Gujarat) / Nhava Sheva (JNPT, Mumbai):</strong> The most widely chosen terms for full container loads (FCL) where the Indian exporter handles customs clearance and loading aboard the vessel.</li>
        <li><strong>CIF / CFR Destination Port:</strong> The exporter arranges maritime freight and marine transit insurance to your designated regional port (e.g., Jebel Ali, Mombasa, Felixstowe).</li>
      </ul>

      <h2>Step 4: Master Packaging & Sea Freight Consolidation</h2>
      <p>Hardware products carry substantial weight per cubic meter. Substandard packaging results in carton crushing during sea voyages. Insist on:</p>
      <ul>
        <li>Individual product boxes with scratch-resistant EVA foam wrapping or polyethylene sleeve.</li>
        <li>5-ply or 7-ply heavy corrugated outer export cartons with reinforced nylon strapping.</li>
        <li>Heat-treated (ISPM 15 compliant) fumigated wooden pallets with shrink-wrap sealing for LCL shipments.</li>
      </ul>

      <h2>Direct Factory vs. Trading Agent Comparison</h2>
      <div class="blog-table-wrap">
        <table class="blog-comparison-table">
          <thead>
            <tr>
              <th>Procurement Factor</th>
              <th>Direct Aligarh Manufacturer (Arpit Impex)</th>
              <th>Export Trading Agent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>In-House vs. Partner Clarity</td>
              <td>Explicitly confirmed per model</td>
              <td>Often undisclosed</td>
            </tr>
            <tr>
              <td>Custom Tooling &amp; OEM</td>
              <td>Direct die &amp; finish coordination</td>
              <td>Relayed through third parties</td>
            </tr>
            <tr>
              <td>Pre-Dispatch Inspection</td>
              <td>5-stage workshop &amp; carton QC</td>
              <td>Limited to finished box count</td>
            </tr>
            <tr>
              <td>Incoterms Offered</td>
              <td>EXW Aligarh, FOB Indian Port, CIF</td>
              <td>Usually FOB only</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Conclusion: Building a Reliable Supply Line</h2>
      <p>Working directly with an established Aligarh manufacturer like Arpit Impex gives overseas buyers direct factory oversight, documented 5-stage quality audits, and clear distinction between in-house fabricated items and partner-sourced lines.</p>
    `,
  },
  {
    slug: 'rim-lock-vs-mortise-lock',
    title: 'Rim Lock vs Mortise Lock: Security, Fitment & Export Selection Guide',
    metaTitle: 'Rim Lock vs Mortise Lock: Hardware Selection Guide | Arpit Impex',
    metaDescription: 'Compare rim deadbolts and mortise locks for commercial and residential applications. Security differences, door installation, and B2B buying considerations.',
    h1: 'Rim Lock vs. Mortise Lock: Architectural Hardware Selection Guide',
    readTime: '6 min read',
    publishedDate: '2026-10-18',
    author: 'Arpit Sharma',
    category: 'Product Engineering',
    relatedCategory: 'door-locks',
    summary:
      'Understanding the engineering, security mechanisms, installation methods, and commercial applications of surface-mounted rim locks versus recessed mortise lock bodies.',
    contentHtml: `
      <h2>The Fundamental Mechanical Difference</h2>
      <p>When specifying door hardware for residential developments, security gates, or wholesale distribution, choosing between a surface-mounted rim lock and an internal mortise lock body determines the installation method, level of physical security, and overall aesthetic.</p>

      <h2>1. Rim Locks (Surface Mounted)</h2>
      <p>A rim lock is mounted directly onto the interior face of the door rather than mortised inside the door core. The locking bolts project into a surface-mounted or jamb-mounted strike box fixed to the door frame.</p>
      <h3>Key Architectural Advantages:</h3>
      <ul>
        <li><strong>Structural Integrity:</strong> Rim locks do not require pocketing or removing timber from the interior core of the door, preserving the full structural strength of the stile. This is critical for metal security gates, narrow timber portals, and heritage doors.</li>
        <li><strong>Multi-Bolt Configurations:</strong> Models such as the Arpit Impex JL-PB01 utilize five heavy-duty solid steel bolts throwing simultaneously, distributing forced-entry stresses across a wide perimeter.</li>
        <li><strong>Quick Installation:</strong> Requires only a simple through-hole for the key cylinder and surface screw fixings, dramatically reducing carpentry labor.</li>
      </ul>

      <h2>2. Mortise Locks (Concealed Pocket)</h2>
      <p>A mortise lock body is recessed entirely into a mortise pocket routed into the leading edge of the door. The mechanism is completely concealed from view, showing only the decorative faceplate, cylinder aperture, and handle backplate.</p>
      <h3>Key Architectural Advantages:</h3>
      <ul>
        <li><strong>Architectural Aesthetics:</strong> Flush, clean visual lines favored in contemporary commercial buildings, hotels, luxury apartments, and corporate offices.</li>
        <li><strong>Modular Keying Flexibility:</strong> Mortise lock bodies accept standardized Euro profile cylinders, allowing complex master-keying, construction keying, and keyed-alike suites.</li>
        <li><strong>Reversible Latches:</strong> Integrated spring latch bolts and deadbolts allow a single lock body to serve both left-hand and right-hand swinging doors.</li>
      </ul>

      <h2>Comparative Engineering Matrix</h2>
      <table class="specs-table">
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Rim Deadbolt (e.g. JL-PB01)</th>
            <th>Mortise Lock Body</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Mounting Location</strong></td>
            <td>Surface-mounted on door interior face</td>
            <td>Pocketed inside door edge</td>
          </tr>
          <tr>
            <td><strong>Door Core Removal</strong></td>
            <td>None (cylinder hole only)</td>
            <td>Requires deep pocket cutout (~70–85mm)</td>
          </tr>
          <tr>
            <td><strong>Bolt Mechanism</strong></td>
            <td>Multi-bolt steel deadbolts (up to 5 bolts)</td>
            <td>Single deadbolt + spring latch</td>
          </tr>
          <tr>
            <td><strong>Best For</strong></td>
            <td>Main perimeter doors, gates, utility portals</td>
            <td>Interior offices, modern residential stiles</td>
          </tr>
        </tbody>
      </table>
    `,
  },
  {
    slug: 'euro-profile-vs-bsk-cylinders',
    title: 'Euro Profile vs BSK Cylinders: Keying Systems & Dimensional Standards',
    metaTitle: 'Euro Profile vs BSK Cylinders: Specification Guide | Arpit Impex',
    metaDescription: 'Detailed dimensional and keying comparison between DIN standard Euro profile cylinders and traditional BSK round body cylinders for hardware importers.',
    h1: 'Euro Profile vs BSK Cylinders: Technical & Dimensional Guide',
    readTime: '7 min read',
    publishedDate: '2026-10-20',
    author: 'Arpit Sharma',
    category: 'Product Engineering',
    relatedCategory: 'cylinders',
    summary:
      'A technical breakdown of Euro DIN 18252 profile cylinders versus round BSK lock cylinders, pin tumbler mechanics, and key duplication standards.',
    contentHtml: `
      <h2>The Importance of Cylinder Standardization</h2>
      <p>The lock cylinder is the brain of any architectural locking assembly. For hardware distributors and developers, standardizing cylinder profiles determines compatibility with handles, escutcheons, master-keying capabilities, and replacement part availability.</p>

      <h2>Euro Profile Cylinders (DIN 18252 / EN 1303)</h2>
      <p>The Euro profile cylinder is the worldwide standard for architectural mortise locks across Europe, the Middle East, Africa, and Asia. Characterized by its distinctive teardrop cross-section (approx. 33mm vertical height by 17mm circular head and 10mm lower neck), it is secured with a single M5 retaining screw through the mortise lock faceplate.</p>
      <h3>Key Dimensional Configurations:</h3>
      <ul>
        <li><strong>60mm Symmetrical (30/30):</strong> Suitable for standard 35–45mm flush interior timber doors.</li>
        <li><strong>70mm Symmetrical (35/35):</strong> Ideal for heavy 45–55mm entrance doors with decorative handles and backplates.</li>
        <li><strong>Asymmetrical (e.g., 30/40, 35/45):</strong> Used on rebate-edged composite doors, patio doors, and aluminium frames where the lock body sits off-center.</li>
        <li><strong>Double Key vs. Thumbturn:</strong> Key-operated on both sides for commercial security, or key external / thumbturn internal for residential egress convenience.</li>
      </ul>

      <h2>BSK Cylinders (Round Threaded Body)</h2>
      <p>BSK cylinders utilize a circular threaded cylindrical body, frequently used in traditional rim deadbolts, shutter locks, and specialized industrial hardware assemblies. Unlike Euro cylinders which operate via an eccentric rotating central cam, BSK cylinders often operate via a flat trailing drive tailpiece or rotating pinion.</p>

      <h2>Euro Profile vs. BSK Mortise Cylinder Comparison</h2>
      <div class="blog-table-wrap">
        <table class="blog-comparison-table">
          <thead>
            <tr>
              <th>Specification</th>
              <th>Euro Profile Cylinder</th>
              <th>BSK Mortise Cylinder</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Profile Shape</td>
              <td>Standard DIN pear-shaped cross-section</td>
              <td>Threaded cylindrical barrel</td>
            </tr>
            <tr>
              <td>Common Lengths</td>
              <td>60mm, 70mm, 80mm (symmetrical &amp; offset)</td>
              <td>Standard 28mm–32mm screw-in body</td>
            </tr>
            <tr>
              <td>Typical Door Type</td>
              <td>Timber, uPVC, and aluminium mortise doors</td>
              <td>Commercial narrow-stile aluminium doors</td>
            </tr>
            <tr>
              <td>Key Options</td>
              <td>3 numbered SS keys or dimple computer keys</td>
              <td>Standard brass or SS keyed profiles</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Keyway & Pin Tumbler Security Features</h2>
      <p>When ordering profile cylinders in volume from Aligarh, buyers can specify pin configurations based on their market price and security tier:</p>
      <ul>
        <li><strong>5-Pin or 6-Pin Brass Tumbler Systems:</strong> High-precision extruded brass housing and anti-pick mushroom driver pins providing over 20,000 unique key diffuses.</li>
        <li><strong>Dimple Computer Keys:</strong> Flat horizontal keyways with reversible dimple cuts, delivering enhanced pick resistance and anti-bump protection.</li>
        <li><strong>Master Key Suite Programming:</strong> Multi-tiered access systems (Grand Master, Master, Sub-Master, and Individual Servant Keys) for commercial buildings and hotel installations.</li>
      </ul>
    `,
  },
  {
    slug: 't-hinge-vs-strap-hinge-for-gates',
    title: 'T-Hinge vs Strap Hinge for Gates: Load Ratings, Finishes & Fitment',
    metaTitle: 'T-Hinge vs Strap Hinge for Gates & Sheds | Arpit Impex',
    metaDescription: 'Compare heavy-duty T-hinges and long strap hinges for timber gates, barn doors, and agricultural sheds. Material thickness, weight capacities, and weather finishes.',
    h1: 'T-Hinge vs Strap Hinge for Gates: Hardware Specifier Guide',
    readTime: '6 min read',
    publishedDate: '2026-10-22',
    author: 'Arpit Sharma',
    category: 'Architectural Ironmongery',
    relatedCategory: 'hinges',
    summary:
      'How to choose between heavy-duty T-hinges and full strap hinges for exterior timber gates, agricultural doors, and architectural outbuildings.',
    contentHtml: `
      <h2>The Critical Role of Gate Hinges</h2>
      <p>Exterior gates and heavy shed doors endure severe mechanical stresses, weather exposure, and rotational leverage. Unlike interior butt hinges recessed into a door frame, gate hinges are surface-mounted across the face of the timber gate and post, making hinge leaf geometry and steel gauge paramount.</p>

      <h2>T-Hinges (Tee Hinges)</h2>
      <p>A T-hinge consists of a vertical rectangular butt knuckle mounted to the door jamb or gate post, and a long tapered horizontal strap extending across the face of the door.</p>
      <h3>When to Specify T-Hinges:</h3>
      <ul>
        <li><strong>Narrow Jambs & Gate Posts:</strong> The compact vertical rectangular plate fits easily on standard 75mm or 100mm timber posts without overhang.</li>
        <li><strong>Standard Sizing:</strong> Available in 100mm (4"), 150mm (6"), 200mm (8"), 250mm (10"), and 300mm (12") lengths.</li>
        <li><strong>Weight Capacity:</strong> A pair of 2.5mm heavy-gauge 200mm T-hinges comfortably supports timber gates up to 35–45 kg.</li>
      </ul>

      <h2>Strap Hinges (Double Strap)</h2>
      <p>A strap hinge features two matching triangular or rounded strap leaves extending symmetrically on both sides of the central hinge pin.</p>
      <h3>When to Specify Strap Hinges:</h3>
      <ul>
        <li><strong>Wide Timber Framing:</strong> Requires wide mounting surfaces on both the gate and the adjoining wall or post.</li>
        <li><strong>Ultra Heavy Gate Panels:</strong> Distributes dynamic load over a broader horizontal span on both sides, minimizing screw tear-out on heavy agricultural timber.</li>
      </ul>

      <h2>Tee Hinge vs. Strap Hinge Comparison</h2>
      <div class="blog-table-wrap">
        <table class="blog-comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Heavy-Duty Tee Hinge</th>
              <th>Straight / Cranked Strap Hinge</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mounting Leaf</td>
              <td>Vertical T-head plate for narrow posts</td>
              <td>Full horizontal strap across gate &amp; post</td>
            </tr>
            <tr>
              <td>Common Sizes</td>
              <td>150mm (6&quot;) to 350mm (14&quot;)</td>
              <td>200mm (8&quot;) to 350mm (14&quot;)</td>
            </tr>
            <tr>
              <td>Best Application</td>
              <td>Garden gates, shed doors, light timber portals</td>
              <td>Heavy driveway gates &amp; agricultural barn doors</td>
            </tr>
            <tr>
              <td>Finish Options</td>
              <td>Hot-Dip Galvanized, Matte Black Powder Coat</td>
              <td>Hot-Dip Galvanized, Matte Black, Self-Colour</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Surface Treatment & Corrosion Resistance for Exterior Ironmongery</h2>
      <p>Exterior hardware must withstand rainfall, UV radiation, and seasonal humidity changes. At Arpit Impex, our ironmongery line provides three export-grade finishing options:</p>
      <ul>
        <li><strong>Hot-Dip Galvanized / Zinc Passivated:</strong> Superior sacrificial corrosion protection ideal for coastal, agricultural, and high-humidity environments.</li>
        <li><strong>Matte Black Epoxy Powder Coating:</strong> Architectural rustic finish with electrostatic polymer bake for weather endurance and UV stability.</li>
        <li><strong>Self-Colour (Mild Steel):</strong> For industrial fabricators who intend to weld the hinges directly onto steel portal gates prior to painting.</li>
      </ul>
    `,
  },
  {
    slug: 'exw-vs-fob-vs-cif-hardware-orders',
    title: 'EXW vs FOB vs CIF for Hardware Orders: Landed Cost & Incoterms Analysis',
    metaTitle: 'EXW vs FOB vs CIF for Hardware Orders | Arpit Impex Logistics',
    metaDescription: 'Comprehensive guide to shipping Incoterms for importing hardware from India. Understand cost, risk transfer, and logistics control across EXW, FOB, and CIF.',
    h1: 'EXW vs. FOB vs. CIF for Hardware Orders: Landed Cost & Logistics Analysis',
    readTime: '7 min read',
    publishedDate: '2026-10-25',
    author: 'Arpit Sharma',
    category: 'Procurement & Logistics',
    relatedCategory: 'door-locks',
    summary:
      'How to evaluate shipping Incoterms for architectural hardware consignments from India. Risk transfer points, freight cost structures, and customs documentation.',
    contentHtml: `
      <h2>Why Incoterms Matter in Hardware Procurement</h2>
      <p>Architectural door hardware and ironmongery are high-density, heavy-weight cargo. Freight costs constitute a meaningful percentage of total landed unit cost. Selecting the appropriate Incoterm (International Commercial Terms) ensures clarity on transportation costs, insurance coverage, and risk transfer between your business and the Indian exporter.</p>

      <h2>1. EXW (Ex Works - Aligarh Factory)</h2>
      <p>Under EXW terms, Arpit Impex manufactures, packages, and prepares the hardware at our Aligarh facility. The buyer is responsible for arranging inland trucking to the port, Indian export customs clearance, sea freight, and destination import duties.</p>
      <h3>Best Suited For:</h3>
      <ul>
        <li>Buyers who operate their own freight forwarding network with dedicated consolidation hubs in northern India.</li>
        <li>Importers consolidating goods from multiple factories in Aligarh, Moradabad, and Delhi into a single FCL container.</li>
      </ul>

      <h2>2. FOB (Free on Board - Mundra Port / JNPT Mumbai)</h2>
      <p>FOB is the most popular and commercially balanced Incoterm for overseas building material wholesalers. Arpit Impex arranges factory loading, inland transportation from Aligarh to the Indian seaport (Mundra or Nhava Sheva), port terminal handling charges (THC), and Indian export customs clearance. Risk transfers to the buyer once goods pass the ship's rail.</p>
      <h3>Best Suited For:</h3>
      <ul>
        <li>Importers with competitive contracted ocean freight agreements with major shipping lines (Maersk, MSC, CMA CGM).</li>
        <li>Buyers who want complete control over ocean sailing schedules and destination container demurrage terms.</li>
      </ul>

      <h2>3. CIF / CFR (Cost, Insurance, and Freight - Destination Port)</h2>
      <p>Under CIF, Arpit Impex handles all costs through to your designated destination seaport (e.g., Jebel Ali, Dubai; Port of Mombasa; Felixstowe, UK), including marine cargo transit insurance. The buyer only handles destination port clearance and inland cartage.</p>
      <h3>Best Suited For:</h3>
      <ul>
        <li>First-time importers or distributors who prefer an all-inclusive landed quote without the complexity of coordinating international maritime logistics.</li>
        <li>LCL (Less than Container Load) shipments where dedicated forwarding overhead is uneconomical.</li>
      </ul>

      <h2>EXW vs. FOB vs. CIF Comparison</h2>
      <div class="blog-table-wrap">
        <table class="blog-comparison-table">
          <thead>
            <tr>
              <th>Incoterm</th>
              <th>Seller Responsibility</th>
              <th>Buyer Responsibility</th>
              <th>Best Suited For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>EXW (Aligarh)</td>
              <td>Manufacture &amp; export packing at factory</td>
              <td>Inland haulage, export customs, ocean freight</td>
              <td>Buyers with an Indian consolidator</td>
            </tr>
            <tr>
              <td>FOB (Mundra / Nhava Sheva)</td>
              <td>Factory to Indian port, export customs &amp; loading</td>
              <td>Ocean freight, marine insurance, destination import</td>
              <td>Experienced importers with freight forwarders</td>
            </tr>
            <tr>
              <td>CIF (Destination Port)</td>
              <td>FOB duties + ocean freight + marine insurance</td>
              <td>Destination port unloading &amp; import customs</td>
              <td>Turnkey landed-port pricing comparisons</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Essential Export Documentation Provided by Arpit Impex</h2>
      <p>Regardless of the chosen Incoterm, smooth customs entry at your destination port requires precise documentation. Every Arpit Impex export consignment is accompanied by:</p>
      <ul>
        <li>Commercial Invoice detailing itemized HS codes, model numbers, unit prices, and currency.</li>
        <li>Packing List specifying net weight, gross weight, pallet dimensions, and carton counts.</li>
        <li>Certificate of Origin (issued by the Chamber of Commerce / Export Promotion Council).</li>
        <li>Clean On-Board Bill of Lading (B/L) or Express Sea Waybill.</li>
        <li>ISPM 15 Heat-Treatment Fumigation Certificate for wooden pallet packaging.</li>
      </ul>
    `,
  },
];

