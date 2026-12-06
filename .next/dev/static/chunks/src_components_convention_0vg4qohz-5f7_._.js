(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/convention/auto-tour.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AutoTour",
    ()=>AutoTour
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$convention$2f$countdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/convention/countdown.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$convention$2f$confetti$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/convention/confetti.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
/**
 * ── THE GUIDED TOUR ──────────────────────────────────────────────
 * The page stands still until the visitor asks for it: pressing the
 * RIGHT ARROW key (→) sets the page gliding downward as if a visitor
 * were scrolling it. When the
 * foot of the page is reached, a designed pop-up rises carrying the
 * live countdown. The moment it is on stage a shower of confetti
 * begins to rain over it and keeps falling until it dissolves after
 * twelve seconds; the page then returns to the top — and there the
 * tour stands down completely, waiting for the visitor to press →
 * once again.
 *
 * Escape (or ←) stills the tour completely. Any real scroll / touch
 * / other key input merely stills the glide for a few seconds.
 *
 * The whole tour is driven by ONE heartbeat interval and timestamped
 * phase clocks, never by requestAnimationFrame or one-shot timers:
 * embedded views, preview panes and background windows throttle both
 * mercilessly, and a clock that re-reads the wall time on every beat
 * simply picks up where it left off instead of stalling forever.
 * ─────────────────────────────────────────────────────────────────
 */ const TICK_MS = 33; // heartbeat: ~30 updates a second
const SPEED = 90; // glide speed, px per second — a calm, readable pace
const RESUME_IDLE = 5000; // resume this long after the visitor's last input
const POPUP_MS = 12_080; // the pop-up lives for twelve seconds
const CONFETTI_MS = 1_200; // the confetti begins right after the pop-up settles
const RETURN_MS = 1500; // journey back to the top
function AutoTour() {
    _s();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [popupNo, setPopupNo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0); // restarts the close-bar each time
    const [confettiOn, setConfettiOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // the pop-up's confetti finale
    const confettiFired = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false); // so the shower is released exactly once
    const phaseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])("idle");
    const phaseAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0); // when the current phase began
    const lastTick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastInput = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const accumulator = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const returnFrom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0); // scroll position the return journey starts from
    /* ---- Enter a phase: the clock restarts with it ---- */ const enter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTour.useCallback[enter]": (next)=>{
            phaseAt.current = performance.now();
            phaseRef.current = next;
            if (next === "gliding") {
                lastTick.current = performance.now();
                accumulator.current = 0;
            }
            if (next === "returning") {
                returnFrom.current = window.scrollY;
            }
            if (next === "popup" || next === "idle") {
                // a fresh pop-up (or the end of the tour) always begins clean
                confettiFired.current = false;
                setConfettiOn(false);
            }
            setPhase(next);
        }
    }["AutoTour.useCallback[enter]"], []);
    /* ---- Visitor input ----
     The RIGHT ARROW key is the ignition: it starts the tour and is
     never treated as interference. Escape (or ←) stops it outright.
     Every other genuine input only stills the glide for a few
     seconds. */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AutoTour.useEffect": ()=>{
            const onKeyDown = {
                "AutoTour.useEffect.onKeyDown": (e)=>{
                    if (e.key === "ArrowRight") {
                        if (phaseRef.current === "idle") enter("gliding");
                        return; // never mark — the glide must not stall on its own trigger
                    }
                    if (e.key === "Escape" || e.key === "ArrowLeft") {
                        enter("idle");
                        return;
                    }
                    lastInput.current = performance.now();
                }
            }["AutoTour.useEffect.onKeyDown"];
            const mark = {
                "AutoTour.useEffect.mark": ()=>lastInput.current = performance.now()
            }["AutoTour.useEffect.mark"];
            const events = [
                "wheel",
                "touchstart",
                "touchmove",
                "mousedown"
            ];
            window.addEventListener("keydown", onKeyDown);
            events.forEach({
                "AutoTour.useEffect": (e)=>window.addEventListener(e, mark, {
                        passive: true
                    })
            }["AutoTour.useEffect"]);
            return ({
                "AutoTour.useEffect": ()=>{
                    window.removeEventListener("keydown", onKeyDown);
                    events.forEach({
                        "AutoTour.useEffect": (e)=>window.removeEventListener(e, mark)
                    }["AutoTour.useEffect"]);
                }
            })["AutoTour.useEffect"];
        }
    }["AutoTour.useEffect"], [
        enter
    ]);
    /* ---- The page is held still while the pop-up is on stage ---- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AutoTour.useEffect": ()=>{
            if (phase === "popup") {
                document.documentElement.style.overflow = "hidden";
                return ({
                    "AutoTour.useEffect": ()=>{
                        document.documentElement.style.overflow = "";
                    }
                })["AutoTour.useEffect"];
            }
        }
    }["AutoTour.useEffect"], [
        phase
    ]);
    /* ---- The single heartbeat that drives the whole tour ---- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AutoTour.useEffect": ()=>{
            phaseAt.current = performance.now();
            const easeOut = {
                "AutoTour.useEffect.easeOut": (x)=>1 - Math.pow(1 - x, 3)
            }["AutoTour.useEffect.easeOut"];
            const id = window.setInterval({
                "AutoTour.useEffect.id": ()=>{
                    const now = performance.now();
                    const sincePhase = now - phaseAt.current;
                    const current = phaseRef.current;
                    const doc = document.documentElement;
                    if (current === "gliding") {
                        const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 2;
                        if (atBottom) {
                            setPopupNo({
                                "AutoTour.useEffect.id": (n)=>n + 1
                            }["AutoTour.useEffect.id"]);
                            enter("popup");
                            return;
                        }
                        const dt = Math.min(now - lastTick.current, 120);
                        lastTick.current = now;
                        if (now - lastInput.current >= RESUME_IDLE) {
                            accumulator.current += SPEED * dt / 1000;
                            const whole = Math.floor(accumulator.current);
                            if (whole >= 1) {
                                window.scrollBy(0, whole);
                                accumulator.current -= whole;
                            }
                        }
                        return;
                    }
                    if (current === "popup") {
                        if (!confettiFired.current && sincePhase >= CONFETTI_MS) {
                            confettiFired.current = true;
                            setConfettiOn(true); // the shower rains for the pop-up's whole stay
                        }
                        if (sincePhase >= POPUP_MS) enter("returning");
                        return;
                    }
                    if (current === "returning") {
                        const p = Math.min(sincePhase / RETURN_MS, 1);
                        window.scrollTo(0, returnFrom.current * (1 - easeOut(p)));
                        if (p >= 1) enter("idle"); // the tour stands down until → is pressed again
                        return;
                    }
                }
            }["AutoTour.useEffect.id"], TICK_MS);
            return ({
                "AutoTour.useEffect": ()=>window.clearInterval(id)
            })["AutoTour.useEffect"];
        }
    }["AutoTour.useEffect"], [
        enter
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: phase === "popup" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "fixed inset-0 z-[60] grid place-items-center px-4",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-label": "Countdown to the Annual Convention",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.4
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "absolute inset-0 bg-[#0b0709]/78 backdrop-blur-md"
                        }, void 0, false, {
                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "aurora-a absolute -left-[12vw] top-[6vh] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(174,17,42,0.4)_0%,rgba(174,17,42,0)_65%)] blur-3xl"
                        }, void 0, false, {
                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                            lineNumber: 187,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "aurora-b absolute -right-[10vw] bottom-[8vh] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.3)_0%,rgba(212,160,23,0)_65%)] blur-3xl"
                        }, void 0, false, {
                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                            lineNumber: 191,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "glass-card relative w-full max-w-xl rounded-[28px] px-6 py-9 text-center sm:px-10",
                            initial: {
                                opacity: 0,
                                scale: 0.86,
                                y: 34
                            },
                            animate: {
                                opacity: 1,
                                scale: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                scale: 0.9,
                                y: 18
                            },
                            transition: {
                                type: "spring",
                                stiffness: 240,
                                damping: 24
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-hidden": "true",
                                    className: "halo-breathe absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,196,106,0.32)_0%,rgba(233,196,106,0)_70%)] blur-lg"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 204,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>enter("returning"),
                                    "aria-label": "Close the countdown",
                                    className: "absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-amber-200/25 bg-amber-950/40 text-amber-200/90 transition hover:bg-amber-900/40",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/convention/auto-tour.tsx",
                                        lineNumber: 215,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative mx-auto mb-5 h-[68px] w-[68px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "aria-hidden": "true",
                                            className: "logo-ring absolute -inset-1.5 rounded-full"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                                            lineNumber: 219,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: "/logo.png",
                                            alt: "",
                                            width: 68,
                                            height: 68,
                                            className: "h-full w-full rounded-full shadow-[0_0_36px_-6px_rgba(233,196,106,0.55)] ring-1 ring-amber-200/40"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                                            lineNumber: 223,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 218,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-body text-sm font-semibold uppercase tracking-[0.36em] text-amber-100/70",
                                    children: "Christ’s Trumpeters’ Church · Ilesa"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 232,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-2 font-display text-4xl font-bold tracking-[0.04em] sm:text-5xl",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "gold-text",
                                        children: "THE COUNTDOWN"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/convention/auto-tour.tsx",
                                        lineNumber: 236,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 235,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mx-auto mt-2 max-w-md font-editorial text-xl italic text-amber-50/80 sm:text-2xl",
                                    children: "The wait is nearly over. The Trumpeters gather soon."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 238,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 flex justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$convention$2f$countdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Countdown"], {}, void 0, false, {
                                        fileName: "[project]/src/components/convention/auto-tour.tsx",
                                        lineNumber: 243,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 242,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-7 flex justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[3px] w-48 overflow-hidden rounded-full bg-amber-100/10",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "popup-close-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-rose-400/80 to-amber-300/90"
                                        }, popupNo, false, {
                                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                                            lineNumber: 249,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/convention/auto-tour.tsx",
                                        lineNumber: 248,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                                    lineNumber: 247,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/convention/auto-tour.tsx",
                            lineNumber: 196,
                            columnNumber: 13
                        }, this)
                    ]
                }, "countdown-popup", true, {
                    fileName: "[project]/src/components/convention/auto-tour.tsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/convention/auto-tour.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this),
            confettiOn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$convention$2f$confetti$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Confetti"], {}, void 0, false, {
                fileName: "[project]/src/components/convention/auto-tour.tsx",
                lineNumber: 261,
                columnNumber: 22
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/convention/auto-tour.tsx",
        lineNumber: 167,
        columnNumber: 5
    }, this);
}
_s(AutoTour, "L/Jmy82XapOkyF/OsqdMRwKUoqM=");
_c = AutoTour;
var _c;
__turbopack_context__.k.register(_c, "AutoTour");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/convention/backdrop.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Backdrop",
    ()=>Backdrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const PHOTOS = [
    "/photos/convention-1.jpg",
    "/photos/convention-7.jpg",
    "/photos/convention-2.jpg",
    "/photos/convention-5.jpg",
    "/photos/convention-3.jpg",
    "/photos/convention-6.jpg",
    "/photos/convention-4.jpg",
    "/photos/convention-8.jpg"
];
const SLIDE_MS = 6500;
function Backdrop() {
    _s();
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Backdrop.useEffect": ()=>{
            const id = window.setInterval({
                "Backdrop.useEffect.id": ()=>setIndex({
                        "Backdrop.useEffect.id": (i)=>(i + 1) % PHOTOS.length
                    }["Backdrop.useEffect.id"])
            }["Backdrop.useEffect.id"], SLIDE_MS);
            return ({
                "Backdrop.useEffect": ()=>window.clearInterval(id)
            })["Backdrop.useEffect"];
        }
    }["Backdrop.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "fixed inset-0 z-0 overflow-hidden bg-[#0b0709]",
        children: [
            PHOTOS.map((src, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: src,
                    alt: "",
                    fill: true,
                    sizes: "100vw",
                    priority: i < 3,
                    loading: i < 3 ? "eager" : "lazy",
                    quality: 82,
                    className: `object-cover transition-opacity duration-[2000ms] ease-in-out ${i === index ? "kb-active opacity-100" : "opacity-0"}`
                }, src, false, {
                    fileName: "[project]/src/components/convention/backdrop.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-[#0b0709]/60"
            }, void 0, false, {
                fileName: "[project]/src/components/convention/backdrop.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-[#0b0709]/95 via-[#160b10]/55 to-[#0b0709]/97"
            }, void 0, false, {
                fileName: "[project]/src/components/convention/backdrop.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_42%,transparent_30%,rgba(11,7,9,0.75)_100%)]"
            }, void 0, false, {
                fileName: "[project]/src/components/convention/backdrop.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 mix-blend-screen",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "aurora-a absolute -left-[18vw] -top-[22vh] h-[62vw] w-[62vw] rounded-full bg-[radial-gradient(circle,rgba(174,17,42,0.5)_0%,rgba(174,17,42,0)_65%)] blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/components/convention/backdrop.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "aurora-b absolute -right-[16vw] top-[8vh] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.34)_0%,rgba(212,160,23,0)_65%)] blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/components/convention/backdrop.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "aurora-c absolute bottom-[-24vh] left-[22vw] h-[56vw] w-[56vw] rounded-full bg-[radial-gradient(circle,rgba(94,8,30,0.55)_0%,rgba(94,8,30,0)_66%)] blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/components/convention/backdrop.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/convention/backdrop.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/convention/backdrop.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(Backdrop, "c3fuAdVwNN91t4bNS1qBXl5hAWY=");
_c = Backdrop;
var _c;
__turbopack_context__.k.register(_c, "Backdrop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/convention/confetti.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Confetti",
    ()=>Confetti
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
/**
 * ── THE CONFETTI FINALE ──────────────────────────────────────────
 * A light, dependency-free confetti shower for the countdown pop-up.
 * It rains for as long as the pop-up is on stage: pieces of gold,
 * emerald, rose and snow are released in a steady stream from the
 * top of the screen, tumbling and drifting as they fall, and every
 * piece fades itself out at the end of its own journey. Pure CSS
 * animation — no canvas, no timers, nothing to clean up.
 * ─────────────────────────────────────────────────────────────────
 */ const COLORS = [
    "#fbbf24",
    "#f59e0b",
    "#fde68a",
    "#f8fafc",
    "#34d399",
    "#fb7185"
];
function makePieces(count) {
    return Array.from({
        length: count
    }, ()=>{
        const round = Math.random() < 0.28;
        const size = round ? 6 + Math.random() * 7 : 9 + Math.random() * 11;
        return {
            left: Math.random() * 100,
            delay: Math.random() * 7.5,
            duration: 2.8 + Math.random() * 1.4,
            width: size,
            height: round ? size : size * (0.42 + Math.random() * 0.28),
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            drift: (Math.random() - 0.5) * 240,
            spin: (Math.random() < 0.5 ? -1 : 1) * (420 + Math.random() * 480),
            round
        };
    });
}
function Confetti({ count = 220 }) {
    _s();
    const pieces = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Confetti.useMemo[pieces]": ()=>makePieces(count)
    }["Confetti.useMemo[pieces]"], [
        count
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "confetti-layer",
        children: pieces.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "confetti-piece",
                style: {
                    left: `${p.left}vw`,
                    width: `${p.width}px`,
                    height: `${p.height}px`,
                    background: p.color,
                    borderRadius: p.round ? "999px" : "1.5px",
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.duration}s`,
                    "--dx": `${p.drift}px`,
                    "--rot": `${p.spin}deg`
                }
            }, i, false, {
                fileName: "[project]/src/components/convention/confetti.tsx",
                lineNumber: 60,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/convention/confetti.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(Confetti, "QJY4QKuHrMYZ6UmcGQtyg3YzW74=");
_c = Confetti;
var _c;
__turbopack_context__.k.register(_c, "Confetti");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/convention/countdown.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Countdown",
    ()=>Countdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
/**
 * ── CONFIGURATION ─────────────────────────────────────────────
 * Kick-off : Friday 11 December 2026, 9:00 AM (West Africa Time)
 * Change the hour in KICKOFF below if the programme shifts.
 * The countdown flips to LIVE at kick-off and to "concluded"
 * right after the end of Sunday 13 December 2026.
 * ──────────────────────────────────────────────────────────────
 */ const KICKOFF = new Date("2026-12-11T09:00:00+01:00").getTime();
const CONVENTION_END = new Date("2026-12-14T00:00:00+01:00").getTime(); // end of Sun 13 Dec
/** The clock is an external store: it ticks once per second. */ function subscribe(onStoreChange) {
    const id = window.setInterval(onStoreChange, 1000);
    return ()=>window.clearInterval(id);
}
/** Stable within the same second, so React re-renders exactly once per tick. */ function getSnapshot() {
    return Math.floor(Date.now() / 1000);
}
/** Sentinel for server render + hydration: renders the quiet placeholder. */ function getServerSnapshot() {
    return 0;
}
function compute(nowSeconds) {
    const now = nowSeconds * 1000;
    if (now >= CONVENTION_END) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            phase: "ended"
        };
    }
    if (now >= KICKOFF) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            phase: "live"
        };
    }
    const diff = Math.max(0, KICKOFF - now);
    return {
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor(diff / 3_600_000) % 24,
        minutes: Math.floor(diff / 60_000) % 60,
        seconds: Math.floor(diff / 1_000) % 60,
        phase: "counting"
    };
}
const UNITS = [
    {
        key: "days",
        label: "Days"
    },
    {
        key: "hours",
        label: "Hours"
    },
    {
        key: "minutes",
        label: "Minutes"
    },
    {
        key: "seconds",
        label: "Seconds"
    }
];
function Card({ value, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass-card rounded-2xl px-2 py-5 sm:py-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tick-num text-center font-display text-[3.4rem] font-bold leading-none sm:text-7xl lg:text-[5.2rem]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "gold-text",
                    children: value
                }, void 0, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, value, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 text-center font-body text-[11px] font-medium uppercase tracking-[0.3em] text-amber-100/70 sm:text-sm",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/convention/countdown.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_c = Card;
function Placeholder({ label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass-card rounded-2xl px-2 py-5 sm:py-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center font-display text-[3.4rem] font-bold leading-none text-amber-100/20 sm:text-7xl lg:text-[5.2rem]",
                children: "00"
            }, void 0, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 text-center font-body text-[11px] font-medium uppercase tracking-[0.3em] text-amber-100/30 sm:text-sm",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/convention/countdown.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
_c1 = Placeholder;
function Countdown() {
    _s();
    const nowSeconds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, getSnapshot, getServerSnapshot);
    /* Server render + first hydration pass: quiet placeholders. */ if (nowSeconds === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "timer",
            "aria-label": "Countdown to the Annual Convention",
            className: "grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
            children: UNITS.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Placeholder, {
                    label: u.label
                }, u.key, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 112,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/convention/countdown.tsx",
            lineNumber: 106,
            columnNumber: 7
        }, this);
    }
    const state = compute(nowSeconds);
    if (state.phase === "live") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center gap-5",
            role: "status",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex items-center gap-2.5 rounded-full border border-red-300/30 bg-red-900/30 px-4 py-1.5 backdrop-blur-md",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "live-dot h-2 w-2 rounded-full bg-[#ff4d5e]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/convention/countdown.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-red-100",
                            children: "Convention in progress"
                        }, void 0, false, {
                            fileName: "[project]/src/components/convention/countdown.tsx",
                            lineNumber: 125,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "live-glow text-center font-display text-5xl font-bold sm:text-7xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "gold-text",
                        children: "WE ARE LIVE!"
                    }, void 0, false, {
                        fileName: "[project]/src/components/convention/countdown.tsx",
                        lineNumber: 130,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "max-w-xl text-center font-editorial text-xl italic text-amber-50/85 sm:text-2xl",
                    children: "The 2026 Annual Convention is happening now. Come expecting an encounter."
                }, void 0, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/convention/countdown.tsx",
            lineNumber: 122,
            columnNumber: 7
        }, this);
    }
    if (state.phase === "ended") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center gap-4",
            role: "status",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-center font-display text-4xl font-bold sm:text-6xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "gold-text",
                        children: "TO GOD BE THE GLORY"
                    }, void 0, false, {
                        fileName: "[project]/src/components/convention/countdown.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 143,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "max-w-xl text-center font-editorial text-xl italic text-amber-50/85 sm:text-2xl",
                    children: "The 2026 Annual Convention has concluded. Thank you for being part of it. See you next year."
                }, void 0, false, {
                    fileName: "[project]/src/components/convention/countdown.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/convention/countdown.tsx",
            lineNumber: 142,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "timer",
        "aria-label": "Countdown to the Annual Convention",
        className: "w-full max-w-2xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mb-3 text-center font-body text-xs font-semibold uppercase tracking-[0.32em] text-amber-200/75 sm:mb-4 sm:text-sm",
                children: "Counting down to Friday, 11 December 2026"
            }, void 0, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
                children: UNITS.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
                        value: String(state[u.key]).padStart(2, "0"),
                        label: u.label
                    }, u.key, false, {
                        fileName: "[project]/src/components/convention/countdown.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/convention/countdown.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/convention/countdown.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, this);
}
_s(Countdown, "bS30Ogcb4v32LAMxbUp57oDbtU0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c2 = Countdown;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "Placeholder");
__turbopack_context__.k.register(_c2, "Countdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/convention/reveal.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Enter",
    ()=>Enter,
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
function Reveal({ children, delay = 0, y = 26, className }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: className,
        initial: {
            opacity: 0,
            y: reduce ? 0 : y
        },
        whileInView: {
            opacity: 1,
            y: 0
        },
        viewport: {
            once: true,
            margin: "-70px"
        },
        transition: {
            duration: 0.9,
            delay,
            ease: [
                0.22,
                0.61,
                0.36,
                1
            ]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/convention/reveal.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Reveal, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Reveal;
function Enter({ children, step = 0, y = 22, className }) {
    _s1();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: className,
        initial: {
            opacity: 0,
            y: reduce ? 0 : y,
            scale: reduce ? 1 : 0.985
        },
        animate: {
            opacity: 1,
            y: 0,
            scale: 1
        },
        transition: {
            duration: 1,
            delay: 0.15 + step * 0.16,
            ease: [
                0.22,
                0.61,
                0.36,
                1
            ]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/convention/reveal.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s1(Enter, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = Enter;
var _c, _c1;
__turbopack_context__.k.register(_c, "Reveal");
__turbopack_context__.k.register(_c1, "Enter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_components_convention_0vg4qohz-5f7_._.js.map