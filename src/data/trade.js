export const tradeQuestions = [
  {
    id: 'trade-01',
    category: 'trade',
    q: {
      en: 'Explain the commonly used Incoterms (EXW, FOB, CIF, DDP).',
      zh: '请解释常见国际贸易术语（EXW、FOB、CIF、DDP）。',
    },
    a: {
      en: `**Short answer:** Incoterms define who arranges and pays for shipping, insurance, and customs, and **where risk transfers** from seller to buyer.

- **EXW (Ex Works)**: buyer picks up the goods at the seller's factory; minimum obligation for the seller.
- **FOB (Free On Board)**: seller delivers the goods on board the vessel at the named port of shipment; risk transfers once the goods are on board.
- **CIF (Cost, Insurance, Freight)**: seller pays cost, insurance, and freight to the destination port; risk still transfers when goods are on board at the origin port.
- **DDP (Delivered Duty Paid)**: seller delivers cleared goods to the named destination and bears almost all cost and risk, including import duties.

Choose based on cost control, freight capability, and risk appetite. FOB and CIF are the most common terms in Chinese export business.`,
      zh: `**简短回答：** 贸易术语规定了谁负责安排并支付运费、保险和清关，以及风险在**哪里转移**给买方。

- **EXW（工厂交货）**：买方到卖方工厂提货，卖方责任最小。
- **FOB（装运港船上交货）**：卖方把货物装上指定装运港的船只，货物上船后风险转移。
- **CIF（成本、保险加运费）**：卖方支付到目的港的成本、保险和运费；但风险仍在装运港货物上船时转移。
- **DDP（完税后交货）**：卖方把已清关的货物送到指定目的地，承担几乎所有成本和风险，包括进口关税。

选择时综合考虑成本控制、货代能力和风险承受度。中国出口业务中最常用的是 FOB 和 CIF。`,
    },
  },
  {
    id: 'trade-02',
    category: 'trade',
    q: {
      en: 'What payment terms do you know? Compare T/T, L/C, D/P, D/A, and O/A.',
      zh: '常见的付款方式有哪些？比较 T/T、L/C、D/P、D/A、O/A。',
    },
    a: {
      en: `- **T/T (Telegraphic Transfer)**: bank transfer. Commonly 30% deposit and 70% balance before shipment. Cheap and fast; risk depends on the timing.
- **L/C (Letter of Credit)**: the bank guarantees payment if documents comply strictly. Safer for large orders or new buyers, but higher fees and very strict document requirements.
- **D/P (Documents against Payment)**: the buyer pays to get the documents; the seller keeps control until payment.
- **D/A (Documents against Acceptance)**: the buyer accepts a draft and pays later; higher risk for the seller.
- **O/A (Open Account)**: the buyer pays after delivery (for example 30/60 days). Highest risk — only for trusted clients, with credit insurance or factoring.

Match the payment term to order amount, buyer credit, country risk, and the relationship.`,
      zh: `- **T/T（电汇）**：银行转账。常见为 30% 定金、出货前付 70% 尾款。成本低、到账快，风险取决于付款时点。
- **L/C（信用证）**：银行在单据严格相符时保证付款。大额订单或新客户更安全，但费用较高、对单据要求极严。
- **D/P（付款交单）**：买方付款后才能拿到单据，卖方在收到货款前保留货权。
- **D/A（承兑交单）**：买方承兑汇票后即可拿单，之后付款，卖方风险更高。
- **O/A（赊销）**：交货后付款（如月结 30/60 天），风险最高；仅给信任的老客户，并配合信用保险或保理。

根据订单金额、买方信用、国家风险和合作关系选择付款方式。`,
    },
  },
  {
    id: 'trade-03',
    category: 'trade',
    q: {
      en: 'What shipping documents are commonly used in export?',
      zh: '出口常用的单据有哪些？',
    },
    a: {
      en: `Common export documents:

- **PI (Proforma Invoice)** and **CI (Commercial Invoice)**: price, quantity, terms, payment, buyer and seller.
- **PL (Packing List)**: cartons, weights, dimensions, shipping marks.
- **B/L (Bill of Lading)** or **AWB (Air Waybill)**: transport document. A B/L is also a document of title to the goods.
- **CO (Certificate of Origin)**: proves origin and may reduce tariffs under FTA agreements.
- **Insurance Policy**, **Inspection Certificate**, **Sales Contract**, **Customs Declaration**.

Key point: all documents must be **consistent** with each other and with the L/C — even small mismatches can cause a bank discrepancy.`,
      zh: `出口常见单据：

- **PI（形式发票）** 与 **CI（商业发票）**：价格、数量、贸易条款、付款方式、买卖双方信息。
- **PL（装箱单）**：箱数、毛净重、尺寸、唛头。
- **B/L（提单）** 或 **AWB（空运单）**：运输单据。提单还是货权凭证。
- **CO（原产地证）**：证明货物原产地，在自贸协定下可能享受关税优惠。
- **保险单、检验证书、销售合同、报关单**。

关键：所有单据之间以及与信用证之间必须**保持一致**，很小的不一致都可能被银行判为不符点。`,
    },
  },
  {
    id: 'trade-04',
    category: 'trade',
    q: {
      en: 'What is the difference between FCL and LCL? What do freight prepaid and freight collect mean?',
      zh: '整柜（FCL）和拼箱（LCL）有什么区别？运费预付和到付是什么意思？',
    },
    a: {
      en: `- **FCL (Full Container Load)**: one shipper uses a whole container (20GP / 40GP / 40HQ). Lower cost per CBM, less handling, safer for large orders.
- **LCL (Less than Container Load)**: small cargo consolidated with other shippers' goods. Flexible for small orders, but higher unit cost and more handling time.
- **Freight prepaid**: the seller pays the freight (for example CIF / CFR).
- **Freight collect**: the buyer pays the freight (for example FOB).
- Handy terms: **ETD** (estimated departure), **ETA** (estimated arrival), **demurrage** (container kept inside the port), **detention** (container kept outside the port).`,
      zh: `- **FCL（整箱）**：一个发货人用一个整柜（20GP / 40GP / 40HQ），单位体积运费更低、装卸少，适合大订单。
- **LCL（拼箱）**：小批量货物和其他发货人的货拼在一起，适合小订单，但单位成本高、操作和运输时间更长。
- **运费预付（freight prepaid）**：卖方付运费（如 CIF / CFR）。
- **运费到付（freight collect）**：买方付运费（如 FOB）。
- 常用词：**ETD**（预计开船日）、**ETA**（预计到港日）、**demurrage**（滞港费）、**detention**（滞箱费）。`,
    },
  },
  {
    id: 'trade-05',
    category: 'trade',
    q: {
      en: 'How do you ensure quality and handle inspection before shipment?',
      zh: '出货前如何保证质量？验货流程是怎样的？',
    },
    a: {
      en: `- Agree on clear **specifications and an approved sample** (golden sample) before production.
- Control quality in process: IQC (incoming), IPQC (in-process), and final OQC inspection.
- Book a **third-party inspection** (SGS, BV, TÜV, Intertek) before shipment when the buyer requires it, often with AQL sampling.
- Share production photos, videos, and inspection reports before the balance payment.
- Put quality standards, tolerance, and claim terms into the contract.
- Keep samples and batch records for traceability if a claim happens later.`,
      zh: `- 生产前确认清晰的**规格书和签样**（golden sample）。
- 过程质量控制：IQC 来料、IPQC 制程、OQC 出货检验。
- 客户要求时，出货前预约**第三方验货**（SGS、BV、TÜV、Intertek 等），通常按 AQL 抽样标准。
- 收尾款前提供生产照片、视频和验货报告。
- 在合同中写明质量标准、公差范围和索赔条款。
- 留样并保存批次记录，出现索赔时可追溯。`,
    },
  },
  {
    id: 'trade-06',
    category: 'trade',
    q: {
      en: 'What is an HS Code? How do you handle tariffs and customs clearance?',
      zh: '什么是 HS 编码？关税和清关问题怎么处理？',
    },
    a: {
      en: `- **HS Code** (Harmonized System) classifies products and determines import duty, VAT, and whether licenses or anti-dumping duties apply.
- Confirm the HS code with the buyer, a customs broker, or the destination country's tariff database — the same product may have different codes in different countries.
- Provide accurate CI, PL, and CO; invoice value must match payment and customs declaration.
- Incoterms decide who clears customs: under DDP the seller handles import clearance (often needing a local importer of record / VAT number); under FOB the buyer handles import clearance.
- Never under-declare value to save duty — it risks seizure, fines, and lost trust.`,
      zh: `- **HS 编码**（协调制度编码）用于商品归类，决定进口关税、增值税，以及是否涉及许可证或反倾销税。
- 与客户、报关行或目的国海关税则核实编码——同一个产品在不同国家的编码可能不同。
- 提供准确的 CI、PL、CO；发票金额要与付款、报关金额一致。
- 贸易术语决定谁清关：DDP 下卖方负责进口清关（通常需要当地进口商资质 / VAT 号）；FOB 下买方负责进口清关。
- 不要低报货值省关税——可能被海关扣货、罚款并失去客户信任。`,
    },
  },
  {
    id: 'trade-07',
    category: 'trade',
    q: {
      en: 'How do you calculate an export quotation?',
      zh: '出口报价怎么计算？',
    },
    a: {
      en: `An export quotation is built in layers, depending on the Incoterm:

- **EXW**: product cost + packaging + profit margin.
- **FOB**: EXW + inland freight to port + export customs clearance + local charges (THC / CFS) + documents.
- **CIF**: FOB + ocean or air freight + insurance (usually 110% of invoice value).
- **DDP**: CIF + import duty + VAT + import clearance + local delivery.

Also consider exchange-rate buffer, bank charges, agent commission, payment-term cost (L/C fees or 30-day O/A), and quote validity. Confirm freight with a forwarder before quoting, and state currency, Incoterm, MOQ, lead time, and payment terms clearly in the PI.`,
      zh: `出口报价按贸易术语逐层叠加：

- **EXW**：产品成本 + 包装 + 利润。
- **FOB**：EXW + 国内运输到港 + 出口报关 + 港杂费（THC / CFS）+ 单证费。
- **CIF**：FOB + 海运费或空运费 + 保险（通常按发票金额的 110% 投保）。
- **DDP**：CIF + 进口关税 + 增值税 + 进口清关 + 当地派送。

还要考虑汇率缓冲、银行费用、佣金、付款方式的资金成本（信用证费用或 30 天 O/A），以及报价有效期。报价前先向货代确认运费，并在 PI 中写清币种、贸易术语、MOQ、交期和付款方式。`,
    },
  },
  {
    id: 'trade-08',
    category: 'trade',
    q: {
      en: 'What is the difference between an agent, a distributor, and a trading company?',
      zh: '代理商、经销商和贸易公司有什么区别？',
    },
    a: {
      en: `- **Agent**: represents the seller, does not take ownership of the goods, and earns a commission. Good for market entry with low inventory risk.
- **Distributor**: buys the goods and resells them, taking title, inventory, and price risk. Usually asks for territory exclusivity and margin.
- **Trading company**: buys and sells on its own account, can source from multiple factories, and offers one-stop service.
- **Manufacturer / factory**: actually produces the goods.

When choosing a channel, consider market control, inventory risk, margin, after-sales capability, and how much support the partner needs.`,
      zh: `- **代理商（Agent）**：代表卖方销售，不取得货物所有权，赚取佣金；适合低库存风险的 market entry。
- **经销商（Distributor）**：买断货物再转售，承担货权、库存和价格风险，通常会要求区域独家代理权和差价。
- **贸易公司（Trading company）**：自己买进卖出，可整合多家工厂资源，提供一站式服务。
- **工厂 / 制造商**：实际生产产品的一方。

选择渠道时综合考虑市场控制力、库存风险、利润空间、售后能力以及需要给合作伙伴多少支持。`,
    },
  },
]
