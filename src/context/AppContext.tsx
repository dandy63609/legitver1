"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { INITIAL_OPPORTUNITIES } from "@/data/opportunities";
import {
  clearQuizDraft as clearDraftFromStorage,
  getLocalDateString,
  isStorageRestricted,
  loadLocale,
  loadQuizDraft,
  saveLocale,
  saveQuizDraft,
} from "@/lib/draftStorage";
import {
  getLegitRepo,
  isCloudBackendConfigured,
  type RegisterStudentInput,
  type UpsertOpportunityInput,
} from "@/lib/repo";
import { calculatePohonKarierResult } from "@/lib/scoring";
import type {
  ChoiceLetter,
  Locale,
  OpportunityListing,
  QuizDraft,
  QuizResult,
  RepoResult,
  StudentUser,
} from "@/types/legit";

interface AppContextValue {
  hydrated: boolean;
  storageRestricted: boolean;
  isCloudMode: boolean;
  todayDate: string | null;
  locale: Locale;
  currentUser: StudentUser | null;
  savedResult: QuizResult | null;
  pendingResultSync: boolean;
  quizDraft: QuizDraft | null;
  opportunities: OpportunityListing[];
  opportunitiesLoading: boolean;
  setLocale: (locale: Locale) => void;
  registerStudent: (
    payload: RegisterStudentInput
  ) => Promise<RepoResult<StudentUser>>;
  loginStudent: (
    email: string,
    password: string
  ) => Promise<RepoResult<StudentUser>>;
  logoutStudent: () => Promise<void>;
  updateQuizDraft: (answers: Record<number, ChoiceLetter>, position: number) => void;
  resetQuizDraft: () => void;
  completeAssessment: (
    answers: Record<number, ChoiceLetter>
  ) => Promise<{ result: QuizResult; synced: boolean } | null>;
  retrySaveResult: () => Promise<boolean>;
  refreshOpportunities: (includeArchived?: boolean) => Promise<void>;
  upsertOpportunity: (
    input: UpsertOpportunityInput
  ) => Promise<RepoResult<OpportunityListing>>;
  toggleArchiveOpportunity: (
    id: string
  ) => Promise<RepoResult<OpportunityListing>>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [todayDate, setTodayDate] = useState<string | null>(null);
  const [locale, setLocaleState] = useState<Locale>("id");
  const [currentUser, setCurrentUser] = useState<StudentUser | null>(null);
  const [savedResult, setSavedResult] = useState<QuizResult | null>(null);
  const [pendingResultSync, setPendingResultSync] = useState(false);
  const [quizDraft, setQuizDraft] = useState<QuizDraft | null>(null);
  const [opportunities, setOpportunities] = useState<OpportunityListing[]>(
    INITIAL_OPPORTUNITIES
  );
  const [opportunitiesLoading, setOpportunitiesLoading] = useState(true);
  const [restricted, setRestricted] = useState(false);

  const isCloudMode = isCloudBackendConfigured();

  const refreshOpportunities = useCallback(async (includeArchived = false) => {
    setOpportunitiesLoading(true);
    try {
      const repo = getLegitRepo();
      const list = await repo.listOpportunities(includeArchived);
      setOpportunities(list);
    } finally {
      setOpportunitiesLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const initialLocale = loadLocale();
      const today = getLocalDateString();
      const repo = getLegitRepo();

      const [user, opps] = await Promise.all([
        repo.getSessionUser(),
        repo.listOpportunities(false),
      ]);

      let latest: QuizResult | null = null;
      let draft: QuizDraft | null = null;
      if (user) {
        latest = await repo.getLatestResult(user.id);
        draft = loadQuizDraft(user.id);
      }

      if (!active) return;
      setLocaleState(initialLocale);
      setTodayDate(today);
      setCurrentUser(user);
      setSavedResult(latest);
      setQuizDraft(draft);
      setOpportunities(opps);
      setOpportunitiesLoading(false);
      setRestricted(isStorageRestricted());
      setHydrated(true);
    };
    void init();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    saveLocale(nextLocale);
    setLocaleState(nextLocale);
    setRestricted(isStorageRestricted());
  }, []);

  const hydrateUserSession = useCallback(async (user: StudentUser) => {
    const repo = getLegitRepo();
    const latest = await repo.getLatestResult(user.id);
    const draft = loadQuizDraft(user.id);
    setCurrentUser(user);
    setSavedResult(latest);
    setPendingResultSync(false);
    setQuizDraft(draft);
    setRestricted(isStorageRestricted());
  }, []);

  const registerStudent = useCallback(
    async (payload: RegisterStudentInput): Promise<RepoResult<StudentUser>> => {
      const repo = getLegitRepo();
      const res = await repo.registerStudent(payload);
      if (res.ok) {
        await hydrateUserSession(res.data);
      }
      return res;
    },
    [hydrateUserSession]
  );

  const loginStudent = useCallback(
    async (email: string, password: string): Promise<RepoResult<StudentUser>> => {
      const repo = getLegitRepo();
      const res = await repo.login(email, password);
      if (res.ok) {
        await hydrateUserSession(res.data);
      }
      return res;
    },
    [hydrateUserSession]
  );

  const logoutStudent = useCallback(async () => {
    const repo = getLegitRepo();
    await repo.logout();
    setCurrentUser(null);
    setSavedResult(null);
    setPendingResultSync(false);
    setQuizDraft(null);
  }, []);

  const updateQuizDraft = useCallback(
    (answers: Record<number, ChoiceLetter>, position: number) => {
      if (!currentUser) return;
      const next: QuizDraft = {
        answers,
        position,
        updatedAt: new Date().toISOString(),
      };
      saveQuizDraft(currentUser.id, next);
      setQuizDraft(next);
      setRestricted(isStorageRestricted());
    },
    [currentUser]
  );

  const resetQuizDraft = useCallback(() => {
    if (!currentUser) return;
    clearDraftFromStorage(currentUser.id);
    setQuizDraft(null);
  }, [currentUser]);

  const completeAssessment = useCallback(
    async (
      answers: Record<number, ChoiceLetter>
    ): Promise<{ result: QuizResult; synced: boolean } | null> => {
      if (!currentUser) return null;
      const result = calculatePohonKarierResult(answers, currentUser.id);
      const repo = getLegitRepo();
      const saveRes = await repo.saveLatestResult(result);
      clearDraftFromStorage(currentUser.id);
      setQuizDraft(null);
      setSavedResult(result);
      setPendingResultSync(!saveRes.ok);
      return { result, synced: saveRes.ok };
    },
    [currentUser]
  );

  const retrySaveResult = useCallback(async (): Promise<boolean> => {
    if (!savedResult) return false;
    const repo = getLegitRepo();
    const res = await repo.saveLatestResult(savedResult);
    if (res.ok) {
      setPendingResultSync(false);
      return true;
    }
    return false;
  }, [savedResult]);

  const upsertOpportunity = useCallback(
    async (
      input: UpsertOpportunityInput
    ): Promise<RepoResult<OpportunityListing>> => {
      if (!currentUser) {
        return { ok: false, code: "unauthorized" };
      }
      const repo = getLegitRepo();
      const res = await repo.upsertOpportunity(input, currentUser);
      if (res.ok) {
        await refreshOpportunities(currentUser.role === "admin");
      }
      return res;
    },
    [currentUser, refreshOpportunities]
  );

  const toggleArchiveOpportunity = useCallback(
    async (id: string): Promise<RepoResult<OpportunityListing>> => {
      if (!currentUser) {
        return { ok: false, code: "unauthorized" };
      }
      const repo = getLegitRepo();
      const res = await repo.toggleArchiveOpportunity(id, currentUser);
      if (res.ok) {
        await refreshOpportunities(currentUser.role === "admin");
      }
      return res;
    },
    [currentUser, refreshOpportunities]
  );

  return (
    <AppContext.Provider
      value={{
        hydrated,
        storageRestricted: restricted,
        isCloudMode,
        todayDate,
        locale,
        currentUser,
        savedResult,
        pendingResultSync,
        quizDraft,
        opportunities,
        opportunitiesLoading,
        setLocale,
        registerStudent,
        loginStudent,
        logoutStudent,
        updateQuizDraft,
        resetQuizDraft,
        completeAssessment,
        retrySaveResult,
        refreshOpportunities,
        upsertOpportunity,
        toggleArchiveOpportunity,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
