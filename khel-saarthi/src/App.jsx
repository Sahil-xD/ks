// src/App.jsx (NEW - Refactored Version)
import React, { useEffect, useState } from "react";

// Config & Utils
import { DEFAULT_TESTS } from './config/defaults';
import { sanitizeTestsCatalog } from './utils/validation';
import { loadHistory, saveHistory, loadProfile, saveProfile, loadL1Progress, saveL1Progress } from './utils/storage';
import { markL1Completed, l1AllDone, l1Missing } from './utils/progress';
import { fakeScoreFor, fakeConsistency, randomInt } from './utils/random';
import { safeId } from './utils/formatters';

// Screens
import LandingScreen from './components/screens/LandingScreen';
import CandidateLoginScreen from './components/screens/CandidateLoginScreen';
import CandidateDetailsScreen from './components/screens/CandidateDetailsScreen';
import CandidateHubScreen from './components/screens/CandidateHubScreen';
import HomeScreen from './components/screens/HomeScreen';
import TestScreen from './components/screens/TestScreen';
import UploadScreen from './components/screens/UploadScreen';
import ProcessingScreen from './components/screens/ProcessingScreen';
import ResultScreen from './components/screens/ResultScreen';
import HistoryScreen from './components/screens/HistoryScreen';
import SaiGateScreen from './components/screens/SaiGateScreen';
import Level2Screen from './components/screens/Level2Screen';
import SubmittedL2Screen from './components/screens/SubmittedL2Screen';
import OfficialLoginScreen from './components/screens/OfficialLoginScreen';

const TESTS_CATALOG_SAFE = sanitizeTestsCatalog(DEFAULT_TESTS, DEFAULT_TESTS);
const L1_TEST_IDS = DEFAULT_TESTS.map(t => t.id);

export default function App() {
  const [view, setView] = useState({ name: "landing" });
  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);
  const [l1Progress, setL1Progress] = useState({});
  const [liveMetric, setLiveMetric] = useState(null);

  // Load from localStorage
  useEffect(() => {
    setHistory(loadHistory());
    setProfile(loadProfile());
    setL1Progress(loadL1Progress());
  }, []);

  // Save to localStorage
  useEffect(() => { saveHistory(history); }, [history]);
  useEffect(() => { saveProfile(profile); }, [profile]);
  useEffect(() => { saveL1Progress(l1Progress); }, [l1Progress]);

  function getTestOrFallback(testId) {
    const t = TESTS_CATALOG_SAFE.find(x => x.id === testId);
    return t ?? { id: "unknown", title: "Unknown Test", desc: "—", metric: "reps", icon: "❓" };
  }

  function toHomeFromAnywhere() {
    const athlete = (view.athlete ?? profile?.name) || "Guest Athlete";
    setView({ name: "home", athlete });
  }

  function handleMarkL1Complete(athlete, testId) {
    setL1Progress(prev => markL1Completed(prev, athlete, testId));
  }

  function handleVideoReady(file, finalMetric) {
    if (view.name !== "upload") return;

    setView({
      name: "processing",
      athlete: view.athlete,
      testId: view.testId,
      fileName: file.name,
      metrics: finalMetric
    });

    setTimeout(() => {
      const test = getTestOrFallback(view.testId);

      let metric = null;
      if (finalMetric && finalMetric.testId === view.testId) {
        metric = { value: finalMetric.value ?? 0, unit: finalMetric.unit ?? "reps" };
      } else if (liveMetric && liveMetric.testId === view.testId) {
        metric = { value: liveMetric.value, unit: liveMetric.unit };
      } else {
        metric = fakeScoreFor(view.testId);
      }

      const prevOfSame = history
        .filter((h) => h.athlete === view.athlete && h.testId === view.testId)
        .at(-1);
      const consistency = fakeConsistency(
        prevOfSame?.stageBreakdown.find((s) => s.stage === "Consistency")?.score ?? null
      );

      const stageBreakdown = [
        { stage: "L1 App Score", score: randomInt(60, 90) },
        { stage: "L2 Manual", score: randomInt(50, 95) },
        { stage: "Consistency", score: consistency },
      ];

      const flags = [];
      if (Math.random() < 0.2) flags.push("Soft Flag: Large jump vs baseline");
      if (Math.random() < 0.1) flags.push("Hard Flag: Outlier vs cohort");

      const result = {
        id: safeId(),
        athlete: view.athlete,
        testId: view.testId,
        testTitle: test.title,
        createdAt: Date.now(),
        fileName: file.name,
        metrics: {
          value: metric.value,
          unit: metric.unit,
          duration:
            view.testId === "pushups" || view.testId === "squats" ? "60s"
              : view.testId === "jumpingjacks" ? "30s"
                : undefined,
        },
        stageBreakdown,
        flags,
      };

      setHistory((h) => [...h, result]);
      handleMarkL1Complete(view.athlete, view.testId);
      setView({ name: "result", athlete: view.athlete, summary: result });
    }, 900);
  }

  function attachSaiToLatest() {
    if (view.name !== "result") return;
    const updated = { ...view.summary, sai: { l1Percentile: 85, eligibleL2: true } };
    setHistory((arr) => arr.map((r) => (r.id === updated.id ? updated : r)));
    setView({ name: "result", athlete: view.athlete, summary: updated });
  }

  // ==================== RENDER ====================

  if (view.name === "landing") {
    return (
      <LandingScreen
        onCandidateLogin={() => setView({ name: "candidateLogin" })}
        onOfficialLogin={() => setView({ name: "reviewSai" })}
      />
    );
  }

  if (view.name === "candidateLogin") {
    return (
      <CandidateLoginScreen
        onBack={() => setView({ name: "landing" })}
        onContinue={(name) => setView({ name: "candidateDetails", athleteName: name })}
      />
    );
  }

  if (view.name === "candidateDetails") {
    return (
      <CandidateDetailsScreen
        athleteName={view.athleteName}
        onBack={() => setView({ name: "candidateLogin" })}
        onSave={(p) => {
          setProfile(p);
          setView({ name: "candidateHub", profile: p });
        }}
      />
    );
  }

  if (view.name === "candidateHub") {
    const p = view.profile || profile;
    return (
      <CandidateHubScreen
        profile={p}
        onProfile={() => alert(`Profile\nName: ${p.name}\nGender: ${p.gender || '-'}\nAge: ${p.age ?? '-'}`)}
        onStart={() => setView({ name: "home", athlete: p.name })}
      />
    );
  }

  if (view.name === "reviewSai") {
    return <OfficialLoginScreen onBack={() => setView({ name: "landing" })} />;
  }

  if (view.name === "home") {
    return (
      <HomeScreen
        athlete={view.athlete}
        profile={profile || { name: view.athlete, gender: "", age: null }}
        testsCatalog={TESTS_CATALOG_SAFE}
        l1Progress={l1Progress}
        testIds={L1_TEST_IDS}
        onBack={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onSelectTest={(testId) => setView({ name: "test", athlete: view.athlete, testId })}
        onHistory={() => setView({ name: "history", athlete: view.athlete })}
      />
    );
  }

  if (view.name === "test") {
    const test = getTestOrFallback(view.testId);
    return (
      <TestScreen
        test={test}
        athlete={view.athlete}
        profile={profile}
        onBack={() => setView({ name: "home", athlete: view.athlete })}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onStart={() => setView({ name: "upload", athlete: view.athlete, testId: view.testId })}
        onMarkSprintDone={() => {
          handleMarkL1Complete(view.athlete, "sprint100m");
          alert("100m Sprint marked complete (demo). Finish the other drills to unlock Level 2.");
          setView({ name: "home", athlete: view.athlete });
        }}
      />
    );
  }

  if (view.name === "upload") {
    const test = getTestOrFallback(view.testId);
    return (
      <UploadScreen
        test={test}
        athlete={view.athlete}
        profile={profile}
        onBack={() => setView({ name: "test", athlete: view.athlete, testId: view.testId })}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onVideoReady={handleVideoReady}
        onLiveMetric={setLiveMetric}
      />
    );
  }

  if (view.name === "processing") {
    const test = getTestOrFallback(view.testId);
    return <ProcessingScreen testTitle={test.title} fileName={view.fileName} />;
  }

  if (view.name === "result") {
    const r = view.summary;
    const allDone = l1AllDone(l1Progress, r.athlete, L1_TEST_IDS);
    const missingTitles = l1Missing(l1Progress, r.athlete, TESTS_CATALOG_SAFE);

    return (
      <ResultScreen
        result={r}
        profile={profile}
        allDone={allDone}
        missingTitles={missingTitles}
        onBack={toHomeFromAnywhere}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: r.athlete, gender: "", age: null } })}
        onRefreshSai={attachSaiToLatest}
        onContinueL2={() => setView({ name: "saiGate", athlete: r.athlete, summary: r })}
        onNewTest={toHomeFromAnywhere}
        onHistory={() => setView({ name: "history", athlete: r.athlete })}
        onDoRemaining={toHomeFromAnywhere}
      />
    );
  }

  if (view.name === "saiGate") {
    const r = view.summary;
    return (
      <SaiGateScreen
        result={r}
        profile={profile}
        onBack={() => setView({ name: "result", athlete: r.athlete, summary: r })}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: r.athlete, gender: "", age: null } })}
        onStartL2={() => {
          const drills = ["Short Dribble Cones (video)", "20m Sprint with Ball (video)", "Target Shooting – 5 attempts (video)"];
          const uploads = Object.fromEntries(drills.map((d) => [d, null]));
          setView({ name: "level2", athlete: r.athlete, drills, uploads, fromResultId: r.id });
        }}
      />
    );
  }

  if (view.name === "level2") {
    return (
      <Level2Screen
        athlete={view.athlete}
        profile={profile}
        drills={view.drills}
        uploads={view.uploads}
        onBack={() => {
          const fromSummary = history.find(h => h.id === view.fromResultId) || null;
          setView({ name: "saiGate", athlete: view.athlete, summary: fromSummary || { id: "tmp", athlete: view.athlete, testId: "", testTitle: "", createdAt: Date.now(), metrics: { value: 0, unit: "" }, stageBreakdown: [], flags: [] } });
        }}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onUpload={(label, file) => {
          const nextUploads = { ...view.uploads, [label]: file };
          setView({ ...view, uploads: nextUploads });
        }}
        onSubmit={() => {
          const count = Object.values(view.uploads).filter(Boolean).length;
          if (count < 2) {
            alert("Please upload at least 2 drill videos.");
            return;
          }
          setView({ name: "submittedL2", athlete: view.athlete });
        }}
      />
    );
  }

  if (view.name === "submittedL2") {
    return (
      <SubmittedL2Screen
        athlete={view.athlete}
        profile={profile}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
        onHistory={() => setView({ name: "history", athlete: view.athlete })}
        onBackToL1={() => setView({ name: "home", athlete: view.athlete })}
      />
    );
  }

  if (view.name === "history") {
    return (
      <HistoryScreen
        athlete={view.athlete}
        profile={profile}
        history={history}
        onBack={toHomeFromAnywhere}
        onProfile={() => setView({ name: "candidateHub", profile: profile || { name: view.athlete, gender: "", age: null } })}
      />
    );
  }

  return null;
}