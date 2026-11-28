import {
  DEFAULT_TOPIC,
  KNOWLEDGE_TOPICS
} from './knowledge-base'
import type { AgentResponse, KnowledgeTopic } from './types'

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matchesKeyword(query: string, keyword: string): boolean {
  const escaped = escapeRegExp(keyword.toLowerCase())
  const pattern = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'i')
  return pattern.test(query)
}

/**
 * Score-based topic retrieval: counts weighted word-boundary keyword hits per
 * topic and returns the best match. Longer keyword phrases score higher so
 * "model context protocol" outranks a bare "mcp" token, while boundary checks
 * prevent short tokens like "ai" from matching inside "email" or "available".
 */
export function retrieveTopic(query: string): KnowledgeTopic {
  const q = query.toLowerCase()

  let bestTopic: KnowledgeTopic | null = null
  let bestScore = 0

  for (const topic of [...KNOWLEDGE_TOPICS, DEFAULT_TOPIC]) {
    let score = 0
    for (const keyword of topic.keywords) {
      if (matchesKeyword(q, keyword)) {
        score += 1 + keyword.length / 40
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestTopic = topic
    }
  }

  return bestTopic ?? DEFAULT_TOPIC
}

export function generateAgentResponse(query: string): AgentResponse {
  const topic = retrieveTopic(query)

  return {
    topicId: topic.id,
    thinkingSteps: topic.thinkingSteps,
    content: topic.content,
    citedProjects: topic.citedProjects,
    suggestions: topic.suggestions
  }
}

/** Current wall-clock time, formatted for message meta rows. */
export function formatTimestamp(date = new Date()): string {
  return date
    .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    .toLowerCase()
}
