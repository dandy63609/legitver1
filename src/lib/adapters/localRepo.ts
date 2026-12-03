import { INITIAL_OPPORTUNITIES } from "@/data/opportunities";
import {
  safeGetItem,
  safeReadJson,
  safeRemoveItem,
  safeSetItem,
  safeWriteJson,
} from "@/lib/draftStorage";
import type {
  LegitRepository,
  RegisterStudentInput,
  UpsertOpportunityInput,
} from "@/lib/repo";
import type {
  OpportunityListing,
  QuizResult,
  RepoResult,
  StudentUser,
} from "@/types/legit";

const KEYS = {
  users: "legit.v1.local.users",
  sessionUserId: "legit.v1.local.sessionUserId",
  results: "legit.v1.local.results",
  opportunities: "legit.v1.local.opportunities",
} as const;

interface StoredLocalUser extends StudentUser {
  passwordHash: string;
}

function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `h_${Math.abs(hash)}`;
}

function toPublicUser(u: StoredLocalUser): StudentUser {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    university: u.university,
    semester: u.semester,
    role: u.role,
    createdAt: u.createdAt,
  };
}

function readLocalUsers(): StoredLocalUser[] {
  const existing = safeReadJson<StoredLocalUser[]>(KEYS.users, []);
  const hasCurator = existing.some((u) => u.role === "admin");
  if (!hasCurator) {
    // Local-dev-only curator account active strictly when Supabase env vars are absent
    const curator: StoredLocalUser = {
      id: "cur_local_admin",
      name: "Legit Curator",
      email: "curator@legit.local",
      university: "Legit Editorial",
      semester: "0",
      role: "admin",
      passwordHash: simpleHash("curator-local-dev"),
      createdAt: "2026-12-01T00:00:00Z",
    };
    const next = [curator, ...existing];
    safeWriteJson(KEYS.users, next);
    return next;
  }
  return existing;
}

function readLocalOpportunities(): OpportunityListing[] {
  const raw = safeGetItem(KEYS.opportunities);
  if (!raw) {
    safeWriteJson(KEYS.opportunities, INITIAL_OPPORTUNITIES);
    return INITIAL_OPPORTUNITIES;
  }
  return safeReadJson<OpportunityListing[]>(
    KEYS.opportunities,
    INITIAL_OPPORTUNITIES
  );
}

export function createLocalRepo(): LegitRepository {
  return {
    mode: "local",

    async getSessionUser(): Promise<StudentUser | null> {
      const id = safeGetItem(KEYS.sessionUserId);
      if (!id) return null;
      const users = readLocalUsers();
      const matched = users.find((u) => u.id === id);
      return matched ? toPublicUser(matched) : null;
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

      const users = readLocalUsers();
      if (users.some((u) => u.email === email)) {
        return { ok: false, code: "email_taken" };
      }

      const created: StoredLocalUser = {
        id: `stu_${Date.now()}`,
        name: input.name.trim(),
        email,
        university: input.university.trim(),
        semester: input.semester.trim(),
        role: "student",
        passwordHash: simpleHash(input.password),
        createdAt: new Date().toISOString(),
      };

      safeWriteJson(KEYS.users, [...users, created]);
      safeSetItem(KEYS.sessionUserId, created.id);
      return { ok: true, data: toPublicUser(created) };
    },

    async login(
      email: string,
      password: string
    ): Promise<RepoResult<StudentUser>> {
      const trimmed = email.trim().toLowerCase();
      const users = readLocalUsers();
      const matched = users.find(
        (u) => u.email === trimmed && u.passwordHash === simpleHash(password)
      );
      if (!matched) {
        return { ok: false, code: "invalid_credentials" };
      }
      safeSetItem(KEYS.sessionUserId, matched.id);
      return { ok: true, data: toPublicUser(matched) };
    },

    async logout(): Promise<void> {
      safeRemoveItem(KEYS.sessionUserId);
    },

    async getLatestResult(userId: string): Promise<QuizResult | null> {
      const map = safeReadJson<Record<string, QuizResult>>(KEYS.results, {});
      return map[userId] ?? null;
    },

    async saveLatestResult(result: QuizResult): Promise<RepoResult<QuizResult>> {
      const map = safeReadJson<Record<string, QuizResult>>(KEYS.results, {});
      map[result.userId] = result;
      safeWriteJson(KEYS.results, map);
      return { ok: true, data: result };
    },

    async listOpportunities(
      includeArchived = false
    ): Promise<OpportunityListing[]> {
      const list = readLocalOpportunities();
      return includeArchived ? list : list.filter((item) => !item.isArchived);
    },

    async upsertOpportunity(
      input: UpsertOpportunityInput,
      actor: StudentUser
    ): Promise<RepoResult<OpportunityListing>> {
      if (actor.role !== "admin") {
        return { ok: false, code: "unauthorized" };
      }
      const list = readLocalOpportunities();
      let saved: OpportunityListing;
      let next: OpportunityListing[];
      if (input.id) {
        const existing = list.find((o) => o.id === input.id);
        saved = {
          ...input,
          id: input.id,
          createdAt: existing?.createdAt ?? new Date().toISOString(),
        };
        next = list.map((o) => (o.id === input.id ? saved : o));
      } else {
        saved = {
          ...input,
          id: `opp_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        next = [saved, ...list];
      }
      safeWriteJson(KEYS.opportunities, next);
      return { ok: true, data: saved };
    },

    async toggleArchiveOpportunity(
      id: string,
      actor: StudentUser
    ): Promise<RepoResult<OpportunityListing>> {
      if (actor.role !== "admin") {
        return { ok: false, code: "unauthorized" };
      }
      const list = readLocalOpportunities();
      let updated: OpportunityListing | null = null;
      const next = list.map((item) => {
        if (item.id === id) {
          updated = { ...item, isArchived: !item.isArchived };
          return updated;
        }
        return item;
      });
      if (!updated) {
        return { ok: false, code: "validation_error" };
      }
      safeWriteJson(KEYS.opportunities, next);
      return { ok: true, data: updated };
    },
  };
}
