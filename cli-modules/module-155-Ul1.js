var Ul1 = E((du0) => {
    Object.defineProperty(du0, "__esModule", {
        value: !0
    });
    var zO = jQ(),
        j3 = EA(),
        mK = GV(),
        bf = pl(),
        EO = uK(),
        gK9 = KX1(),
        UO = fu0(),
        uK9 = AB1(),
        mK9 = 2147483647;

    function OF(A) {
        return A / 1000
    }

    function El1() {
        return EO.WINDOW && EO.WINDOW.addEventListener && EO.WINDOW.performance
    }
    var hu0 = 0,
        YD = {},
        ZN, ZB1;

    function dK9() {
        let A = El1();
        if (A && j3.browserPerformanceTimeOrigin) {
            if (A.mark) EO.WINDOW.performance.mark("sentry-tracing-init");
            let B = aK9(),
                Q = iK9(),
                Z = nK9(),
                D = sK9();
            return () => {
                B(), Q(), Z(), D()
            }
        }
        return () => {
            return
        }
    }

    function cK9() {
        bf.addPerformanceInstrumentationHandler("longtask", ({
            entries: A
        }) => {
            for (let B of A) {
                let Q = zO.getActiveTransaction();
                if (!Q) return;
                let Z = OF(j3.browserPerformanceTimeOrigin + B.startTime),
                    D = OF(B.duration);
                Q.startChild({
                    description: "Main UI thread blocked",
                    op: "ui.long-task",
                    origin: "auto.ui.browser.metrics",
                    startTimestamp: Z,
                    endTimestamp: Z + D
                })
            }
        })
    }

    function lK9() {
        bf.addPerformanceInstrumentationHandler("event", ({
            entries: A
        }) => {
            for (let B of A) {
                let Q = zO.getActiveTransaction();
                if (!Q) return;
                if (B.name === "click") {
                    let Z = OF(j3.browserPerformanceTimeOrigin + B.startTime),
                        D = OF(B.duration),
                        G = {
                            description: j3.htmlTreeAsString(B.target),
                            op: `ui.interaction.${B.name}`,
                            origin: "auto.ui.browser.metrics",
                            startTimestamp: Z,
                            endTimestamp: Z + D
                        },
                        F = j3.getComponentName(B.target);
                    if (F) G.attributes = {
                        "ui.component_name": F
                    };
                    Q.startChild(G)
                }
            }
        })
    }

    function pK9(A, B) {
        if (El1() && j3.browserPerformanceTimeOrigin) {
            let Z = rK9(A, B);
            return () => {
                Z()
            }
        }
        return () => {
            return
        }
    }

    function iK9() {
        return bf.addClsInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding CLS"), YD.cls = {
                value: A.value,
                unit: ""
            }, ZB1 = B
        }, !0)
    }

    function nK9() {
        return bf.addLcpInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding LCP"), YD.lcp = {
                value: A.value,
                unit: "millisecond"
            }, ZN = B
        }, !0)
    }

    function aK9() {
        return bf.addFidInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            let Q = OF(j3.browserPerformanceTimeOrigin),
                Z = OF(B.startTime);
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FID"), YD.fid = {
                value: A.value,
                unit: "millisecond"
            }, YD["mark.fid"] = {
                value: Q + Z,
                unit: "second"
            }
        })
    }

    function sK9() {
        return bf.addTtfbInstrumentationHandler(({
            metric: A
        }) => {
            if (!A.entries[A.entries.length - 1]) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding TTFB"), YD.ttfb = {
                value: A.value,
                unit: "millisecond"
            }
        })
    }
    var gu0 = {
        click: "click",
        pointerdown: "click",
        pointerup: "click",
        mousedown: "click",
        mouseup: "click",
        touchstart: "click",
        touchend: "click",
        mouseover: "hover",
        mouseout: "hover",
        mouseenter: "hover",
        mouseleave: "hover",
        pointerover: "hover",
        pointerout: "hover",
        pointerenter: "hover",
        pointerleave: "hover",
        dragstart: "drag",
        dragend: "drag",
        drag: "drag",
        dragenter: "drag",
        dragleave: "drag",
        dragover: "drag",
        drop: "drag",
        keydown: "press",
        keyup: "press",
        keypress: "press",
        input: "press"
    };

    function rK9(A, B) {
        return bf.addInpInstrumentationHandler(({
            metric: Q
        }) => {
            if (Q.value === void 0) return;
            let Z = Q.entries.find((N) => N.duration === Q.value && gu0[N.name] !== void 0),
                D = zO.getClient();
            if (!Z || !D) return;
            let G = gu0[Z.name],
                F = D.getOptions(),
                I = OF(j3.browserPerformanceTimeOrigin + Z.startTime),
                Y = OF(Q.value),
                W = Z.interactionId !== void 0 ? A[Z.interactionId] : void 0;
            if (W === void 0) return;
            let {
                routeName: J,
                parentContext: X,
                activeTransaction: V,
                user: K,
                replayId: C
            } = W, H = K !== void 0 ? K.email || K.id || K.ip_address : void 0, z = V !== void 0 ? V.getProfileId() : void 0, $ = new zO.Span({
                startTimestamp: I,
                endTimestamp: I + Y,
                op: `ui.interaction.${G}`,
                name: j3.htmlTreeAsString(Z.target),
                attributes: {
                    release: F.release,
                    environment: F.environment,
                    transaction: J,
                    ...H !== void 0 && H !== "" ? {
                        user: H
                    } : {},
                    ...z !== void 0 ? {
                        profile_id: z
                    } : {},
                    ...C !== void 0 ? {
                        replay_id: C
                    } : {}
                },
                exclusiveTime: Q.value,
                measurements: {
                    inp: {
                        value: Q.value,
                        unit: "millisecond"
                    }
                }
            }), L = ZC9(X, F, B);
            if (!L) return;
            if (Math.random() < L) {
                let N = $ ? zO.createSpanEnvelope([$], D.getDsn()) : void 0,
                    R = D && D.getTransport();
                if (R && N) R.send(N).then(null, (O) => {
                    mK.DEBUG_BUILD && j3.logger.error("Error while sending interaction:", O)
                });
                return
            }
        })
    }

    function oK9(A) {
        let B = El1();
        if (!B || !EO.WINDOW.performance.getEntries || !j3.browserPerformanceTimeOrigin) return;
        mK.DEBUG_BUILD && j3.logger.log("[Tracing] Adding & adjusting spans using Performance API");
        let Q = OF(j3.browserPerformanceTimeOrigin),
            Z = B.getEntries(),
            {
                op: D,
                start_timestamp: G
            } = zO.spanToJSON(A);
        if (Z.slice(hu0).forEach((F) => {
                let I = OF(F.startTime),
                    Y = OF(F.duration);
                if (A.op === "navigation" && G && Q + I < G) return;
                switch (F.entryType) {
                    case "navigation": {
                        tK9(A, F, Q);
                        break
                    }
                    case "mark":
                    case "paint":
                    case "measure": {
                        uu0(A, F, I, Y, Q);
                        let W = gK9.getVisibilityWatcher(),
                            J = F.startTime < W.firstHiddenTime;
                        if (F.name === "first-paint" && J) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FP"), YD.fp = {
                            value: F.startTime,
                            unit: "millisecond"
                        };
                        if (F.name === "first-contentful-paint" && J) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FCP"), YD.fcp = {
                            value: F.startTime,
                            unit: "millisecond"
                        };
                        break
                    }
                    case "resource": {
                        mu0(A, F, F.name, I, Y, Q);
                        break
                    }
                }
            }), hu0 = Math.max(Z.length - 1, 0), AC9(A), D === "pageload") {
            QC9(YD), ["fcp", "fp", "lcp"].forEach((I) => {
                if (!YD[I] || !G || Q >= G) return;
                let Y = YD[I].value,
                    W = Q + OF(Y),
                    J = Math.abs((W - G) * 1000),
                    X = J - Y;
                mK.DEBUG_BUILD && j3.logger.log(`[Measurements] Normalized ${I} from ${Y} to ${J} (${X})`), YD[I].value = J
            });
            let F = YD["mark.fid"];
            if (F && YD.fid) UO._startChild(A, {
                description: "first input delay",
                endTimestamp: F.value + OF(YD.fid.value),
                op: "ui.action",
                origin: "auto.ui.browser.metrics",
                startTimestamp: F.value
            }), delete YD["mark.fid"];
            if (!("fcp" in YD)) delete YD.cls;
            Object.keys(YD).forEach((I) => {
                zO.setMeasurement(I, YD[I].value, YD[I].unit)
            }), BC9(A)
        }
        ZN = void 0, ZB1 = void 0, YD = {}
    }

    function uu0(A, B, Q, Z, D) {
        let G = D + Q,
            F = G + Z;
        return UO._startChild(A, {
            description: B.name,
            endTimestamp: F,
            op: B.entryType,
            origin: "auto.resource.browser.metrics",
            startTimestamp: G
        }), G
    }

    function tK9(A, B, Q) {
        ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach((Z) => {
            zX1(A, B, Z, Q)
        }), zX1(A, B, "secureConnection", Q, "TLS/SSL", "connectEnd"), zX1(A, B, "fetch", Q, "cache", "domainLookupStart"), zX1(A, B, "domainLookup", Q, "DNS"), eK9(A, B, Q)
    }

    function zX1(A, B, Q, Z, D, G) {
        let F = G ? B[G] : B[`${Q}End`],
            I = B[`${Q}Start`];
        if (!I || !F) return;
        UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: D || Q,
            startTimestamp: Z + OF(I),
            endTimestamp: Z + OF(F)
        })
    }

    function eK9(A, B, Q) {
        if (B.responseEnd) UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "request",
            startTimestamp: Q + OF(B.requestStart),
            endTimestamp: Q + OF(B.responseEnd)
        }), UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "response",
            startTimestamp: Q + OF(B.responseStart),
            endTimestamp: Q + OF(B.responseEnd)
        })
    }

    function mu0(A, B, Q, Z, D, G) {
        if (B.initiatorType === "xmlhttprequest" || B.initiatorType === "fetch") return;
        let F = j3.parseUrl(Q),
            I = {};
        if (zl1(I, B, "transferSize", "http.response_transfer_size"), zl1(I, B, "encodedBodySize", "http.response_content_length"), zl1(I, B, "decodedBodySize", "http.decoded_response_content_length"), "renderBlockingStatus" in B) I["resource.render_blocking_status"] = B.renderBlockingStatus;
        if (F.protocol) I["url.scheme"] = F.protocol.split(":").pop();
        if (F.host) I["server.address"] = F.host;
        I["url.same_origin"] = Q.includes(EO.WINDOW.location.origin);
        let Y = G + Z,
            W = Y + D;
        UO._startChild(A, {
            description: Q.replace(EO.WINDOW.location.origin, ""),
            endTimestamp: W,
            op: B.initiatorType ? `resource.${B.initiatorType}` : "resource.other",
            origin: "auto.resource.browser.metrics",
            startTimestamp: Y,
            data: I
        })
    }

    function AC9(A) {
        let B = EO.WINDOW.navigator;
        if (!B) return;
        let Q = B.connection;
        if (Q) {
            if (Q.effectiveType) A.setTag("effectiveConnectionType", Q.effectiveType);
            if (Q.type) A.setTag("connectionType", Q.type);
            if (UO.isMeasurementValue(Q.rtt)) YD["connection.rtt"] = {
                value: Q.rtt,
                unit: "millisecond"
            }
        }
        if (UO.isMeasurementValue(B.deviceMemory)) A.setTag("deviceMemory", `${B.deviceMemory} GB`);
        if (UO.isMeasurementValue(B.hardwareConcurrency)) A.setTag("hardwareConcurrency", String(B.hardwareConcurrency))
    }

    function BC9(A) {
        if (ZN) {
            if (mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding LCP Data"), ZN.element) A.setTag("lcp.element", j3.htmlTreeAsString(ZN.element));
            if (ZN.id) A.setTag("lcp.id", ZN.id);
            if (ZN.url) A.setTag("lcp.url", ZN.url.trim().slice(0, 200));
            A.setTag("lcp.size", ZN.size)
        }
        if (ZB1 && ZB1.sources) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding CLS Data"), ZB1.sources.forEach((B, Q) => A.setTag(`cls.source.${Q+1}`, j3.htmlTreeAsString(B.node)))
    }

    function zl1(A, B, Q, Z) {
        let D = B[Q];
        if (D != null && D < mK9) A[Z] = D
    }

    function QC9(A) {
        let B = uK9.getNavigationEntry();
        if (!B) return;
        let {
            responseStart: Q,
            requestStart: Z
        } = B;
        if (Z <= Q) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding TTFB Request Time"), A["ttfb.requestTime"] = {
            value: Q - Z,
            unit: "millisecond"
        }
    }

    function ZC9(A, B, Q) {
        if (!zO.hasTracingEnabled(B)) return !1;
        let Z;
        if (A !== void 0 && typeof B.tracesSampler === "function") Z = B.tracesSampler({
            transactionContext: A,
            name: A.name,
            parentSampled: A.parentSampled,
            attributes: {
                ...A.data,
                ...A.attributes
            },
            location: EO.WINDOW.location
        });
        else if (A !== void 0 && A.sampled !== void 0) Z = A.sampled;
        else if (typeof B.tracesSampleRate !== "undefined") Z = B.tracesSampleRate;
        else Z = 1;
        if (!zO.isValidSampleRate(Z)) return mK.DEBUG_BUILD && j3.logger.warn("[Tracing] Discarding interaction span because of invalid sample rate."), !1;
        if (Z === !0) return Q;
        else if (Z === !1) return 0;
        return Z * Q
    }
    du0._addMeasureSpans = uu0;
    du0._addResourceSpans = mu0;
    du0.addPerformanceEntries = oK9;
    du0.startTrackingINP = pK9;
    du0.startTrackingInteractions = lK9;
    du0.startTrackingLongTasks = cK9;
    du0.startTrackingWebVitals = dK9
});