import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { INITIAL_OPPORTUNITIES } from "@/data/opportunities";
import type {
  LegitRepository,
  RegisterStudentInput,
  UpsertOpportunityInput,
} from "@/lib/repo";
import type {
  DimensionCode,
  DimensionScoreEntry,
  OpportunityCategory,
  OpportunityListing,
  QuizResult,
  RepoResult,
  StudentUser,
  TrackId,
  TreeId,
  TreeRankEntry,
  UserRole,
} from "@/types/legit";

interface ProfileRow {
  id: string;
  name: string;
  email: string;
  university: string;
  semester: string;
  role: UserRole;
  created_at: string;
}

interface QuizResultRow {
  user_id: string;
  raw_answers: string;
  scoring_version: string;
  primary_tree_id: TreeId;
  parent_cluster_id: TrackId;
  dimension_scores: DimensionScoreEntry[];
  ranking: TreeRankEntry[];
  completed_at: string;
}

interface OpportunityRow {
  id: string;
  title_id: string;
  title_en: string;
  summary_id: string;
  summary_en: string;
  organizer: string;
  category: OpportunityCategory;
  parent_clusters: TrackId[];
  deadline: string;
  source_type: "instagram" | "website";
  source_handle: string;
  registration_url: string;
  is_archived: boolean;
  created_at: string;
}

function mapProfile(row: ProfileRow): StudentUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    university: row.university,
    semester: row.semester,
    role: row.role,
    createdAt: row.created_at,
  };
}

function mapQuizResult(row: QuizResultRow): QuizResult {
  const sortedDims = [...row.dimension_scores].sort(
    (a, b) => b.score - a.score
  );
  const topDimensions: readonly [DimensionCode, DimensionCode, DimensionCode] = [
    sortedDims[0]?.code ?? "ANL",
    sortedDims[1]?.code ?? "IMP",
    sortedDims[2]?.code ?? "SOS",
  ];
  return {
    userId: row.user_id,
    rawAnswers: row.raw_answers.trim(),
    scoringVersion: row.scoring_version,
    primaryTreeId: row.primary_tree_id,
    parentClusterId: row.parent_cluster_id,
    dimensionScores: row.dimension_scores,
    topDimensions,
    ranking: row.ranking,
    completedAt: row.completed_at,
  };
}

function mapOpportunity(row: OpportunityRow): OpportunityListing {
  return {
    id: row.id,
    title: { id: row.title_id, en: row.title_en },
    summary: { id: row.summary_id, en: row.summary_en },
    organizer: row.organizer,
    category: row.category,
    tracks: row.parent_clusters,
    deadline: row.deadline,
    sourceType: row.source_type,
    sourceHandle: row.source_handle,
    registrationUrl: row.registration_url,
    isArchived: row.is_archived,
    createdAt: row.created_at,
  };
}

export function createSupabaseRepo(): LegitRepository {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const client: SupabaseClient = createClient(url, anonKey);

  async function fetchProfile(userId: string): Promise<StudentUser | null> {
    const { data, error } = await client
      .from("profiles")
      .select("id, name, email, university, semester, role, created_at")
      .eq("id", userId)
      .maybeSingle<ProfileRow>();
    if (error || !data) return null;
    return mapProfile(data);
  }

  return {
    mode: "supabase",

    async getSessionUser(): Promise<StudentUser | null> {
      const {
        data: { session },
      } = await client.auth.getSession();
      if (!session?.user) return null;
      return fetchProfile(session.user.id);
    },

    async registerStudent(
      input: RegisterStudentInput
    ): Promise<RepoResult<StudentUser>> {
      const email = input.email.trim().toLowerCase();
      if (!input.name.trim() || !email || !input.semester.trim()) {
        return { ok: false, code: "missing_fields" };
      }
      if (input.password.length < 6) {
        return { ok: false, code: "weak_password" };
      }

      const { data: authData, error: authErr } = await client.auth.signUp({
        email,
        password: input.password,
      });

      if (authErr || !authData.user) {
        const msg = authErr?.message?.toLowerCase() ?? "";
        if (msg.includes("already") || msg.includes("registered")) {
          return { ok: false, code: "email_taken" };
        }
        return { ok: false, code: "network_error", message: authErr?.message };
      }

      const profilePayload = {
        id: authData.user.id,
        name: input.name.trim(),
        email,
        university: input.university.trim(),
        semester: input.semester.trim(),
        role: "student" as const,
      };

      const { data: row, error: profErr } = await client
        .from("profiles")
        .upsert(profilePayload)
        .select("id, name, email, university, semester, role, created_at")
        .single<ProfileRow>();

      if (profErr || !row) {
        return { ok: false, code: "network_error", message: profErr?.message };
      }

      return { ok: true, data: mapProfile(row) };
    },

    async login(
      email: string,
      password: string
    ): Promise<RepoResult<StudentUser>> {
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (error || !data.user) {
        return { ok: false, code: "invalid_credentials" };
      }
      const profile = await fetchProfile(data.user.id);
      if (!profile) {
        return { ok: false, code: "invalid_credentials" };
      }
      return { ok: true, data: profile };
    },

    async logout(): Promise<void> {
      await client.auth.signOut();
    },

    async getLatestResult(userId: string): Promise<QuizResult | null> {
      const { data, error } = await client
        .from("quiz_results")
        .select(
          "user_id, raw_answers, scoring_version, primary_tree_id, parent_cluster_id, dimension_scores, ranking, completed_at"
        )
        .eq("user_id", userId)
        .maybeSingle<QuizResultRow>();
      if (error || !data) return null;
      return mapQuizResult(data);
    },

    async saveLatestResult(result: QuizResult): Promise<RepoResult<QuizResult>> {
      const { error } = await client.from("quiz_results").upsert({
        user_id: result.userId,
        raw_answers: result.rawAnswers,
        scoring_version: result.scoringVersion,
        primary_tree_id: result.primaryTreeId,
        parent_cluster_id: result.parentClusterId,
        dimension_scores: result.dimensionScores,
        ranking: result.ranking,
        completed_at: result.completedAt,
      });
      if (error) {
        return { ok: false, code: "network_error", message: error.message };
      }
      return { ok: true, data: result };
    },

    async listOpportunities(
      includeArchived = false
    ): Promise<OpportunityListing[]> {
      let query = client
        .from("opportunities")
        .select(
          "id, title_id, title_en, summary_id, summary_en, organizer, category, parent_clusters, deadline, source_type, source_handle, registration_url, is_archived, created_at"
        )
        .order("deadline", { ascending: true });
      if (!includeArchived) {
        query = query.eq("is_archived", false);
      }
      const { data, error } = await query.returns<OpportunityRow[]>();
      if (error || !data) {
        return INITIAL_OPPORTUNITIES;
      }
      return data.map(mapOpportunity);
    },

    async upsertOpportunity(
      input: UpsertOpportunityInput,
      actor: StudentUser
    ): Promise<RepoResult<OpportunityListing>> {
      if (actor.role !== "admin") {
        return { ok: false, code: "unauthorized" };
      }
      const rowPayload = {
        ...(input.id ? { id: input.id } : {}),
        title_id: input.title.id,
        title_en: input.title.en,
        summary_id: input.summary.id,
        summary_en: input.summary.en,
        organizer: input.organizer,
        category: input.category,
        parent_clusters: input.tracks,
        deadline: input.deadline,
        source_type: input.sourceType,
        source_handle: input.sourceHandle,
        registration_url: input.registrationUrl,
        is_archived: input.isArchived,
        created_by: actor.id,
      };
      const { data, error } = await client
        .from("opportunities")
        .upsert(rowPayload)
        .select(
          "id, title_id, title_en, summary_id, summary_en, organizer, category, parent_clusters, deadline, source_type, source_handle, registration_url, is_archived, created_at"
        )
        .single<OpportunityRow>();
      if (error || !data) {
        return { ok: false, code: "network_error", message: error?.message };
      }
      return { ok: true, data: mapOpportunity(data) };
    },

    async toggleArchiveOpportunity(
      id: string,
      actor: StudentUser
    ): Promise<RepoResult<OpportunityListing>> {
      if (actor.role !== "admin") {
        return { ok: false, code: "unauthorized" };
      }
      const { data: current, error: fetchErr } = await client
        .from("opportunities")
        .select("is_archived")
        .eq("id", id)
        .single<{ is_archived: boolean }>();
      if (fetchErr || !current) {
        return { ok: false, code: "network_error" };
      }
      const { data, error } = await client
        .from("opportunities")
        .update({ is_archived: !current.is_archived })
        .eq("id", id)
        .select(
          "id, title_id, title_en, summary_id, summary_en, organizer, category, parent_clusters, deadline, source_type, source_handle, registration_url, is_archived, created_at"
        )
        .single<OpportunityRow>();
      if (error || !data) {
        return { ok: false, code: "network_error", message: error?.message };
      }
      return { ok: true, data: mapOpportunity(data) };
    },
  };
}
