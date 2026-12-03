import { createLocalRepo } from "@/lib/adapters/localRepo";
import { createSupabaseRepo } from "@/lib/adapters/supabaseRepo";
import type {
  OpportunityListing,
  QuizResult,
  RepoResult,
  StudentUser,
} from "@/types/legit";

export interface RegisterStudentInput {
  name: string;
  email: string;
  university: string;
  semester: string;
  password: string;
}

export type UpsertOpportunityInput = Omit<
  OpportunityListing,
  "id" | "createdAt"
> & { id?: string };

export interface LegitRepository {
  readonly mode: "supabase" | "local";
  getSessionUser(): Promise<StudentUser | null>;
  registerStudent(input: RegisterStudentInput): Promise<RepoResult<StudentUser>>;
  login(email: string, password: string): Promise<RepoResult<StudentUser>>;
  logout(): Promise<void>;
  getLatestResult(userId: string): Promise<QuizResult | null>;
  saveLatestResult(result: QuizResult): Promise<RepoResult<QuizResult>>;
  listOpportunities(includeArchived?: boolean): Promise<OpportunityListing[]>;
  upsertOpportunity(
    input: UpsertOpportunityInput,
    actor: StudentUser
  ): Promise<RepoResult<OpportunityListing>>;
  toggleArchiveOpportunity(
    id: string,
    actor: StudentUser
  ): Promise<RepoResult<OpportunityListing>>;
}

export function isCloudBackendConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

let cachedRepo: LegitRepository | null = null;

export function getLegitRepo(): LegitRepository {
  if (!cachedRepo) {
    cachedRepo = isCloudBackendConfigured()
      ? createSupabaseRepo()
      : createLocalRepo();
  }
  return cachedRepo;
}
