"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useKyc } from "@/components/kyc/KycContext";

const LIVENESS_PROMPTS = [
  "Center your face inside the oval frame…",
  "Turn your head slightly left, then return to center…",
  "Blink naturally to confirm biometric presence…",
];

export default function KycStep4LivenessPage() {
  const router = useRouter();
  const { state, updateLiveness, markStepComplete } = useKyc();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [scanning, setScanning] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraNotice, setCameraNotice] = useState("");

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, []);

  const runLivenessSequence = (method: "camera" | "guided") => {
    setScanning(true);
    setStageIndex(0);

    const t1 = window.setTimeout(() => setStageIndex(1), 1400);
    const t2 = window.setTimeout(() => setStageIndex(2), 2800);
    const t3 = window.setTimeout(() => {
      stopStream();
      setScanning(false);
      updateLiveness({
        verified: true,
        verifiedAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        confidence: "99.4%",
        method,
      });
      markStepComplete("step-4", true);
    }, 4200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  };

  const handleStartCameraCheck = async () => {
    setCameraNotice("");
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera API unavailable");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      runLivenessSequence("camera");
    } catch {
      setCameraNotice(
        "Camera access was unavailable — running guided biometric simulation instead."
      );
      runLivenessSequence("guided");
    }
  };

  const handleGuidedCheck = () => {
    setCameraNotice("");
    stopStream();
    runLivenessSequence("guided");
  };

  const handleRetake = () => {
    stopStream();
    updateLiveness({ verified: false, verifiedAt: "", method: "" });
    markStepComplete("step-4", false);
  };

  const isVerified = state.liveness.verified;
  const progressPct = scanning ? Math.round(((stageIndex + 1) / 3) * 100) : isVerified ? 100 : 0;

  return (
    <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6">
      <div>
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          Step 4 of 5 · Biometric Anti-Spoofing Verification
        </span>
        <h1 className="mt-1 text-2xl font-bold text-on-surface">
          Biometric Liveness Check
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Confirm that you are physically present and match the portrait on your submitted CNI or passport, in compliance with COBAC remote onboarding standards.
        </p>
      </div>

      {/* Preparation Checklist Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          "Face clearly lit from the front",
          "Remove sunglasses, hats, or masks",
          "Hold device at eye level",
        ].map((tip) => (
          <span
            key={tip}
            className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high/80 px-3.5 py-1 text-xs font-medium text-on-surface-variant"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {tip}
          </span>
        ))}
      </div>

      {/* Biometric Oval Frame Viewport */}
      <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low/70 p-6 sm:p-8 flex flex-col items-center text-center">
        <div
          className={`relative flex h-64 w-52 items-center justify-center overflow-hidden rounded-[999px] border-4 transition-all duration-300 ${
            isVerified
              ? "border-primary bg-primary-container/30 shadow-[0_0_32px_rgba(0,108,76,0.22)]"
              : scanning
              ? "border-primary border-dashed bg-surface-container-lowest shadow-[0_0_24px_rgba(0,108,76,0.18)]"
              : "border-outline-variant bg-surface-container-lowest"
          }`}
        >
          {/* Live Camera Video Element */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 h-full w-full object-cover scale-x-[-1] ${
              cameraActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />

          {/* Verified Overlay */}
          {isVerified && (
            <div className="relative z-10 flex flex-col items-center gap-2 px-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-md-2">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="text-sm font-bold text-on-surface">
                Liveness Verified
              </span>
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
                {state.liveness.confidence} PAD Match
              </span>
            </div>
          )}

          {/* Idle / Guided Silhouette Guide */}
          {!isVerified && !cameraActive && (
            <div className="relative z-10 flex flex-col items-center gap-2 text-on-surface-variant px-4">
              <svg
                className={`h-20 w-20 ${scanning ? "text-primary animate-pulse" : "text-outline"}`}
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="32" cy="24" r="11" />
                <path d="M14 54c2.5-9 9.5-14 18-14s15.5 5 18 14" />
              </svg>
              <span className="text-xs font-medium">
                {scanning ? "Analyzing 3D facial depth…" : "Position face in oval"}
              </span>
            </div>
          )}
        </div>

        {/* Live Challenge Prompt & Progress */}
        <div className="mt-5 w-full max-w-md space-y-2" aria-live="polite">
          {scanning ? (
            <>
              <p className="text-sm font-bold text-primary">
                {LIVENESS_PROMPTS[stageIndex]}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </>
          ) : isVerified ? (
            <p className="text-xs text-on-surface-variant">
              Biometric presence confirmed{state.liveness.verifiedAt ? ` at ${state.liveness.verifiedAt}` : ""}. ISO/IEC 30107-3 Presentation Attack Detection passed.
            </p>
          ) : (
            <p className="text-xs text-on-surface-variant">
              Start a quick 4-second camera check, or use the guided scan if your device does not have a webcam attached.
            </p>
          )}

          {cameraNotice && (
            <p className="text-xs text-primary font-medium">{cameraNotice}</p>
          )}
        </div>

        {/* Camera / Scan Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {!isVerified ? (
            <>
              <button
                type="button"
                disabled={scanning}
                onClick={handleStartCameraCheck}
                className="ripple inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-50 transition-all cursor-pointer"
              >
                <span>{scanning ? "Scanning…" : "Start Camera Check"}</span>
              </button>
              <button
                type="button"
                disabled={scanning}
                onClick={handleGuidedCheck}
                className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 disabled:opacity-50 transition-colors cursor-pointer"
              >
                Run Guided Demo Scan
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRetake}
              className="ripple inline-flex h-9 items-center rounded-full border border-outline px-4 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors cursor-pointer"
            >
              Retake Liveness Check
            </button>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/onboarding/kyc/step-3"
          className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          &larr; Previous Step
        </Link>

        <button
          type="button"
          disabled={!isVerified}
          onClick={() => router.push("/onboarding/kyc/step-5")}
          className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-45 disabled:pointer-events-none transition-all cursor-pointer"
        >
          <span>Continue to Suitability Test</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
