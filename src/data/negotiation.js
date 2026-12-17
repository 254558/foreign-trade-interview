export const negotiationQuestions = [
  {
    id: 'negotiation-01',
    category: 'negotiation',
    q: {
      en: 'How do you handle price objections when a customer asks for a lower price?',
      zh: '客户压价怎么办？',
    },
    a: {
      en: `- **Don't cut the price immediately.** First understand the gap: target price, quantity, and what they are comparing.
- **Sell value**: quality, certifications, stable supply, after-sales service, and lower total cost.
- **Check specifications**: cheaper offers may use different materials, lower quality, or exclude freight.
- **Offer trade-offs**: better price for larger quantity, simpler packaging, longer lead time, or an alternative specification.
- **Show transparency** when needed: a simple cost breakdown builds trust.
- **Know your floor**: state your best price clearly and keep it professional.`,
      zh: `- **不要立刻降价**。先弄清差距：目标价、数量，以及客户在拿什么对比。
- **讲价值**：质量、认证、供应稳定性、售后服务和综合成本。
- **核对规格**：低价报价可能用了不同材料、更低品质，或者不含运费。
- **用条件换价格**：更大数量、简化包装、更长交期或替代规格。
- **必要时透明说明**：简单的成本构成能增加信任。
- **清楚自己的底价**：直接说明最优价格，保持专业。`,
    },
  },
  {
    id: 'negotiation-02',
    category: 'negotiation',
    q: {
      en: "A customer asks for a price below your cost or below a competitor's quote. You can't match it. What do you do?",
      zh: '客户要求低于成本价或低于竞品报价，你做不到怎么办？',
    },
    a: {
      en: `- **Clarify the comparison**: is the competitor's quote for the same specification, Incoterm, payment terms, and certification?
- **Explain the difference** with facts: material, thickness, testing, packaging, or warranty.
- **Offer alternatives**: a different specification, packaging, or quantity that fits the budget without sacrificing quality.
- **Hold the line politely**: "We can't match that price without changing the quality, and we'd rather be honest with you."
- **Keep the door open**: ask the buyer to keep you in mind for future orders or higher-end products.
- **Escalate internally** only with real data, not just because the customer pushed.`,
      zh: `- **先澄清对比口径**：竞品报价是不是同一规格、同一贸易术语、同一付款方式，并且包含认证？
- **用事实说明差异**：材料、厚度、测试、包装或质保不同。
- **提供替代方案**：换规格、包装或数量，在不牺牲质量的前提下满足预算。
- **礼貌守住底线**："We can't match that price without changing the quality, and we'd rather be honest with you."
- **保留合作机会**：请客户后续订单或更高端产品优先想到你。
- **只拿真实数据向上反馈**，而不是因为客户施压就降价。`,
    },
  },
  {
    id: 'negotiation-03',
    category: 'negotiation',
    q: {
      en: 'How do you handle a quality complaint from a customer?',
      zh: '客户投诉质量问题怎么处理？',
    },
    a: {
      en: `1. **Respond fast and empathetically**: thank the customer for telling you and apologize for the trouble.
2. **Collect evidence**: photos, videos, batch numbers, quantity affected, inspection report, and delivery documents.
3. **Investigate**: coordinate with production and QC to find the root cause; avoid blaming the customer or factory too early.
4. **Propose a fair solution**: replacement, credit note, partial refund, compensation, or return — based on contract terms and responsibility.
5. **Follow up**: confirm the customer is satisfied and document corrective actions.
6. **Prevent recurrence**: tighten QC checks and update the checklist or sample.`,
      zh: `1. **快速回应并共情**：感谢客户反馈，为带来的麻烦道歉。
2. **收集证据**：照片、视频、批号、受影响数量、验货报告和出货单据。
3. **调查原因**：与生产和品控一起找根因；不要过早甩锅给客户或工厂。
4. **提出合理方案**：补发、折让、部分退款、赔偿或退货——依据合同条款和责任归属。
5. **跟进闭环**：确认客户满意，并记录纠正措施。
6. **防止再发生**：收紧质检流程，更新检查清单或签样标准。`,
    },
  },
  {
    id: 'negotiation-04',
    category: 'negotiation',
    q: {
      en: 'A customer is late with payment or asks to delay payment. How do you handle it?',
      zh: '客户拖欠货款或要求延期付款怎么处理？',
    },
    a: {
      en: `- **Check the facts**: contract terms, due date, amount, and credit history.
- **Send polite reminders** before and after the due date, with the invoice and statement attached.
- **Ask the reason** and confirm any agreement in writing.
- **Negotiate a clear plan**: a specific date or installments; get approval from a manager if needed.
- **Control risk**: pause production or hold documents/shipments if the risk is high.
- **Escalate** when necessary: credit insurance claim, collection agency, or legal action.
- **Prevent next time**: deposits, L/C, credit checks, credit limits, and export credit insurance.`,
      zh: `- **核对事实**：合同条款、到期日、金额和过往信用记录。
- **礼貌提醒**：到期前和到期后发送提醒，附上发票和对账单。
- **了解原因**：所有协商结果都要书面确认。
- **谈明确的还款计划**：具体日期或分期；必要时请主管审批。
- **控制风险**：风险较高时暂停生产，或扣押单据/暂缓发货。
- **必要时升级处理**：信用保险索赔、催收机构或法律途径。
- **提前预防**：定金、信用证、信用调查、信用额度和出口信用保险。`,
    },
  },
  {
    id: 'negotiation-05',
    category: 'negotiation',
    q: {
      en: 'An order is delayed because of production, raw materials, or shipping. How do you handle it?',
      zh: '因生产、原材料或船期导致订单延误，怎么处理？',
    },
    a: {
      en: `- **Detect early** and inform the customer before the original deadline — bad news should never come from the customer's own checking.
- **Explain briefly and honestly**: the reason, what action has been taken, and the new confirmed ETD/ETA.
- **Offer options**: partial shipment first, air freight for urgent items with cost sharing, or a small credit for the delay.
- **Update documents**: revise the PI/contract delivery date if needed.
- **Monitor closely**: check production and book shipping early; send regular updates.
- **Prevent next time**: add buffer time in quotations, qualify reliable suppliers, and track lead times.`,
      zh: `- **尽早发现**，在原定交期前主动通知客户，不要让客户自己发现延期。
- **简短诚实说明**：原因、已采取的行动、确认后的新 ETD/ETA。
- **给出可选方案**：先部分出货、急件改空运并协商分担运费，或给少量补偿。
- **更新单据**：必要时修改 PI/合同上的交期。
- **密切跟进**：盯生产和订舱，定期同步进展。
- **提前预防**：报价预留缓冲期、筛选可靠供应商、跟踪各环节周期。`,
    },
  },
  {
    id: 'negotiation-06',
    category: 'negotiation',
    q: {
      en: 'A customer asks for exclusive agency or distributor rights. How do you respond?',
      zh: '客户要求独家代理权或经销权，你怎么回应？',
    },
    a: {
      en: `- **Evaluate the partner**: company strength, sales network, experience with similar products, and financial health.
- **Ask for a plan**: target market, marketing plan, forecast, and how they will develop the territory.
- **Set measurable targets**: minimum annual or quarterly purchase quantities, with review points.
- **Start with a trial period**: for example 6–12 months, exclusive only in a defined territory or product line.
- **Add conditions**: no competing brands, reporting requirements, price and marketing support terms.
- **Put everything in writing**: contract, territory, term, targets, termination clauses, and renewal terms.

Never grant exclusivity just to get the first order — make sure it brings real commitment.`,
      zh: `- **评估合作伙伴**：公司实力、销售网络、同类产品经验、财务状况。
- **让对方给方案**：目标市场、市场推广计划、销售预测、如何开发该区域。
- **设置可量化目标**：最低年度或季度采购量，以及考核节点。
- **先试合作期**：例如 6–12 个月，限定区域或产品线的独家权。
- **附加条件**：不代理竞品、定期汇报、价格与市场支持条款。
- **全部书面化**：合同、区域、期限、目标、终止条款和续约条件。

不要为了拿首单就轻易给独家，要确认对方有真实承诺和投入。`,
    },
  },
]
