import { isExplicitlyDefinedModel } from './util/model-utils'

export const STOP_MARKER = '[' + 'END]'
export const FIND_FILES_MARKER = '[' + 'FIND_FILES_PLEASE]'
export const EXISTING_CODE_MARKER = '[[**REPLACE_WITH_EXISTING_CODE**]]'

// Directory where agent template override files are stored
export const AGENT_TEMPLATES_DIR = '.agents/'
export const AGENT_DEFINITION_FILE = 'agent-definition.d.ts'

export const API_KEY_ENV_VAR = 'CODEBUFF_API_KEY'

export const INVALID_AUTH_TOKEN_MESSAGE =
  'Invalid auth token. You may have been logged out from the web portal. Please log in again.'

// Enable async agents to run tool calls even when main user input is cancelled
export const ASYNC_AGENTS_ENABLED = true

// Allowed model prefixes for validation
export const ALLOWED_MODEL_PREFIXES = [
  'x-ai',
] as const

export const DEFAULT_IGNORED_PATHS = [
  '.git',
  '.env',
  '.env.*',
  '*.min.*',
  'node_modules',
  'venv',
  'virtualenv',
  '.venv',
  '.virtualenv',
  '__pycache__',
  '*.egg-info/',
  '*.pyc',
  '.DS_Store',
  '.pytest_cache',
  '.mypy_cache',
  '.ruff_cache',
  '.next',
  'package-lock.json',
  'bun.lockb',
]

// Special message content tags indicating specific server states
export const ASKED_CONFIG = 'asked_config'
export const SHOULD_ASK_CONFIG = 'should_ask_config'
export const ONE_TIME_TAGS = [] as const
export const ONE_TIME_LABELS = [
  ...ONE_TIME_TAGS,
  ASKED_CONFIG,
  SHOULD_ASK_CONFIG,
] as const

export const FILE_READ_STATUS = {
  DOES_NOT_EXIST: '[FILE_DOES_NOT_EXIST]',
  IGNORED: '[FILE_IGNORED_BY_GITIGNORE_OR_CODEBUFF_IGNORE]',
  OUTSIDE_PROJECT: '[FILE_OUTSIDE_PROJECT]',
  TOO_LARGE: '[FILE_TOO_LARGE]',
  ERROR: '[FILE_READ_ERROR]',
} as const

export const HIDDEN_FILE_READ_STATUS = [
  FILE_READ_STATUS.DOES_NOT_EXIST,
  FILE_READ_STATUS.IGNORED,
  FILE_READ_STATUS.OUTSIDE_PROJECT,
  FILE_READ_STATUS.TOO_LARGE,
  FILE_READ_STATUS.ERROR,
]

export function toOptionalFile(file: string | null) {
  if (file === null) return null
  return HIDDEN_FILE_READ_STATUS.some((status) => file.startsWith(status))
    ? null
    : file
}

export const REQUEST_CREDIT_SHOW_THRESHOLD = 1
export const MAX_DATE = new Date(86399999999999)
export const BILLING_PERIOD_DAYS = 30
export const CREDITS_REFERRAL_BONUS = 250
export const AFFILIATE_USER_REFFERAL_LIMIT = 500

// Default number of free credits granted per cycle
export const DEFAULT_FREE_CREDITS_GRANT = 500

// Credit pricing configuration
export const CREDIT_PRICING = {
  CENTS_PER_CREDIT: 1, // 1 credit = 1 cent = $0.01
  MIN_PURCHASE_CREDITS: 100, // $1.00 minimum
  DISPLAY_RATE: '$0.01 per credit',
} as const

export const AuthState = {
  LOGGED_OUT: 'LOGGED_OUT',
  LOGGED_IN: 'LOGGED_IN',
} as const

export type AuthState = (typeof AuthState)[keyof typeof AuthState]

export const UserState = {
  LOGGED_OUT: 'LOGGED_OUT',
  GOOD_STANDING: 'GOOD_STANDING', // >= 100 credits
  ATTENTION_NEEDED: 'ATTENTION_NEEDED', // 20-99 credits
  CRITICAL: 'CRITICAL', // 1-19 credits
  DEPLETED: 'DEPLETED', // <= 0 credits
} as const

export type UserState = (typeof UserState)[keyof typeof UserState]

export function getUserState(isLoggedIn: boolean, credits: number): UserState {
  if (!isLoggedIn) return UserState.LOGGED_OUT

  if (credits >= 100) return UserState.GOOD_STANDING
  if (credits >= 20) return UserState.ATTENTION_NEEDED
  if (credits >= 1) return UserState.CRITICAL
  return UserState.DEPLETED
}

export const costModes = [
  'lite',
  'normal',
  'max',
  'experimental',
  'ask',
] as const
export type CostMode = (typeof costModes)[number]

export const getModelForMode = (
  costMode: CostMode,
  operation: 'agent' | 'file-requests' | 'check-new-files',
) => {
  if (operation === 'agent') {
    return {
      lite: models.grok3miniFast,
      normal: models.grok4,
      max: models.grok4,
      experimental: models.grok4,
      ask: models.grok4,
    }[costMode]
  }
  if (operation === 'file-requests') {
    return {
      lite: models.grok3mini,
      normal: models.grok3mini,
      max: models.grok4,
      experimental: models.grok4,
      ask: models.grok3mini,
    }[costMode]
  }
  if (operation === 'check-new-files') {
    return {
      lite: models.grok3mini,
      normal: models.grok4,
      max: models.grok4,
      experimental: models.grok4,
      ask: models.grok4,
    }[costMode]
  }
  throw new Error(`Unknown operation: ${operation}`)
}

// export const claudeModels = {
//   sonnet: 'claude-sonnet-4-20250514',
//   sonnet3_7: 'claude-3-7-sonnet-20250219',
//   sonnet3_5: 'claude-3-5-sonnet-20241022',
//   opus4: 'claude-opus-4-20250514',
//   haiku: 'claude-3-5-haiku-20241022',
// } as const

export const xaiModels = {
  grok2: 'grok-2',
  grok3: 'grok-3',
  grok3fast: 'grok-3-fast',
  grok3mini: 'grok-3-mini',
  grok3miniFast: 'grok-3-mini-fast',
  grok4: 'grok-4',
  grok4fast: 'grok-4-fast',
} as const
export type XaiModel = (typeof xaiModels)[keyof typeof xaiModels]

export const models = {
  ...xaiModels,
} as const

export const shortModelNames = {
  'grok-2': models.grok2,
  'grok-3': models.grok3,
  'grok-3-fast': models.grok3fast,
  'grok-3-mini': models.grok3mini,
  'grok-3-mini-fast': models.grok3miniFast,
  'grok-4': models.grok4,
  'grok-4-fast': models.grok4fast,
}

export const providerModelNames = {
  ...Object.fromEntries(
    Object.entries(xaiModels).map(([name, model]) => [
      model,
      'xai' as const,
    ]),
  ),
}

export type Model = (typeof models)[keyof typeof models] | (string & {})

export const shouldCacheModels = [
  'grok-4',
  'grok-3',
]
const nonCacheableModels = [
  models.grok3miniFast,
  models.grok4fast,
] satisfies string[] as string[]
export function supportsCacheControl(model: Model): boolean {
  if (!isExplicitlyDefinedModel(model)) {
    // Default to no cache control for unknown models
    return false
  }
  return !nonCacheableModels.includes(model)
}

export const TEST_USER_ID = 'test-user-id'

export function getModelFromShortName(
  modelName: string | undefined,
): Model | undefined {
  if (!modelName) return undefined
  if (modelName && !(modelName in shortModelNames)) {
    throw new Error(
      `Unknown model: ${modelName}. Please use a valid model. Valid models are: ${Object.keys(
        shortModelNames,
      ).join(', ')}`,
    )
  }

  return shortModelNames[modelName as keyof typeof shortModelNames]
}

export const providerDomains = {
  xai: 'x.ai',
} as const

export function getLogoForModel(modelName: string): string | undefined {
  let domain: string | undefined

  if (Object.values(xaiModels).includes(modelName as XaiModel))
    domain = providerDomains.xai
  else if (modelName.includes('grok')) domain = providerDomains.xai

  return domain
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=256`
    : undefined
}
