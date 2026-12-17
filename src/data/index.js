import { tradeQuestions } from './trade'
import { englishQuestions } from './english'
import { customerQuestions } from './customer'
import { negotiationQuestions } from './negotiation'
import { hrQuestions } from './hr'

export const categories = [
  { id: 'trade', title: { en: 'Trade Basics', zh: '外贸基础' } },
  { id: 'english', title: { en: 'Business English', zh: '商务英语' } },
  { id: 'customer', title: { en: 'Customers & Channels', zh: '客户开发与沟通' } },
  { id: 'negotiation', title: { en: 'Negotiation & Orders', zh: '谈判与订单' } },
  { id: 'hr', title: { en: 'Situational & HR', zh: '情景与 HR 面试' } },
]

export const questions = [
  ...tradeQuestions,
  ...englishQuestions,
  ...customerQuestions,
  ...negotiationQuestions,
  ...hrQuestions,
]
