/**
 * Starter AI agent & RAG chatbot architectures shown in the Projects "AI
 * systems" pop-up (and as chips on Home and in the Projects bento card).
 *
 * Every entry below is framed honestly as a Starter / Blueprint reference
 * architecture rather than a claimed client deployment. Swap in live client
 * systems and status values as they ship.
 */

import {
  Sparkle,
  Robot,
  Article,
  UsersThree,
  Database,
  SlackLogo,
  MagnifyingGlass,
  ChatCircleDots,
  FlowArrow,
  PhoneCall,
  Browser,
  Timer,
} from '@/components/slab'
import type { Icon } from '@/components/slab'
import { profile } from '@/data/profile'

export type StackStatus = 'Live' | 'Internal' | 'Beta' | 'Starter' | 'Blueprint'

export type StackLogo = { src: string; name: string }

export type StackNode = {
  id: string
  name: string
  /** One plain sentence a non-technical client understands. */
  what: string
  /** Real stack / model / where it runs. Rendered small and muted. */
  stack?: string
  status?: StackStatus
  /** Phosphor glyph for the card's mark tile. Every node has one. */
  Icon: Icon
  logos?: StackLogo[]
  children?: StackNode[]
}

const ANTHROPIC: StackLogo = { src: '/icons/anthropic.svg', name: 'Anthropic' }
const OPENAI: StackLogo = { src: '/icons/openai.svg', name: 'OpenAI' }
const SLACK: StackLogo = { src: '/icons/slack.svg', name: 'Slack' }
const NOUS: StackLogo = { src: '/icons/nousresearch.svg', name: 'Nous Research' }

export const aiStack: StackNode = {
  id: 'root',
  Icon: Sparkle,
  name: profile.name,
  what: 'Starter RAG chatbots and task-agent architectures ready to wire to real business data.',
  stack: 'Reference blueprints · Chrisjohn Pacay',
  children: [
    {
      id: 'knowledge-rag',
      Icon: Database,
      name: 'Knowledge & RAG',
      what: 'Retrieval chatbots that answer strictly from your docs, FAQs, and internal notes with source citations.',
      children: [
        {
          id: 'knowledge-search',
          Icon: MagnifyingGlass,
          logos: [ANTHROPIC],
          name: 'Knowledge Search',
          what: 'Searches uploaded PDFs, SOPs, and help docs and returns grounded answers with cited passages.',
          stack: 'SQLite FTS5 / pgvector · Claude · Web UI',
          status: 'Starter',
        },
        {
          id: 'faq-support-bot',
          Icon: ChatCircleDots,
          logos: [ANTHROPIC],
          name: 'FAQ Support Bot',
          what: 'Handles common customer questions on your site and hands off edge cases cleanly to a human.',
          stack: 'RAG pipeline · Fallback routing · Embed widget',
          status: 'Blueprint',
        },
        {
          id: 'internal-wiki-bot',
          Icon: SlackLogo,
          logos: [ANTHROPIC, SLACK],
          name: 'Internal Wiki Bot',
          what: 'Answers team questions inside Slack directly from your onboarding docs and SOP folders.',
          stack: 'Slack Bot · Postgres + pgvector · Claude',
          status: 'Blueprint',
        },
      ],
    },
    {
      id: 'task-agents',
      Icon: Robot,
      name: 'Task Agents',
      what: 'Focused agents with explicit tool limits and approval gates for repetitive operations work.',
      children: [
        {
          id: 'lead-qualifier',
          Icon: UsersThree,
          logos: [ANTHROPIC],
          name: 'Lead Qualifier Agent',
          what: 'Reads incoming form details, scores fit against your rules, and drafts a ready-to-send reply.',
          stack: 'Webhook → n8n → CRM tag · Human review',
          status: 'Starter',
        },
        {
          id: 'call-summary-agent',
          Icon: Article,
          logos: [OPENAI],
          name: 'Call Summary Agent',
          what: 'Turns call transcripts into structured CRM notes, decisions, and follow-up tasks.',
          stack: 'Whisper transcript · LLM extract · CRM API',
          status: 'Blueprint',
        },
        {
          id: 'inbox-triage-agent',
          Icon: FlowArrow,
          logos: [ANTHROPIC],
          name: 'Inbox Triage Agent',
          what: 'Categorizes incoming requests by urgency and routes billing or support items to the right queue.',
          stack: 'n8n · Rule guardrails · Slack alerts',
          status: 'Blueprint',
        },
      ],
    },
    {
      id: 'workflow-assistants',
      Icon: Timer,
      name: 'Workflow Assistants',
      what: 'Automation helpers that connect webhooks, scheduling, and content drafts across your tools.',
      children: [
        {
          id: 'intake-router',
          Icon: Browser,
          logos: [NOUS],
          name: 'Webhook Intake Router',
          what: 'Validates, deduplicates, and normalizes form submissions before forwarding to CRM or sheets.',
          stack: 'Node.js / Cloudflare Worker · JSON schema',
          status: 'Starter',
        },
        {
          id: 'booking-assistant',
          Icon: PhoneCall,
          logos: [ANTHROPIC],
          name: 'Booking Assistant',
          what: 'Shares calendar availability, collects pre-call context, and sends confirmation reminders.',
          stack: 'GoHighLevel calendar · SMS/Email follow-up',
          status: 'Blueprint',
        },
      ],
    },
  ],
}
