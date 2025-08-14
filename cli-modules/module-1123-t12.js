var t12 = E((yF4, Z81) => {
    var RF4 = W1("path"),
        r40 = d40(),
        OF4 = c12(),
        TF4 = p12(),
        a12 = n12(),
        OT = {};

    function Q81(A, B) {
        return B.lockfilePath || `${A}.lock`
    }

    function o40(A, B, Q) {
        if (!B.realpath) return Q(null, RF4.resolve(A));
        B.fs.realpath(A, Q)
    }

    function s40(A, B, Q) {
        let Z = Q81(A, B);
        B.fs.mkdir(Z, (D) => {
            if (!D) return a12.probe(Z, B.fs, (G, F, I) => {
                if (G) return B.fs.rmdir(Z, () => {}), Q(G);
                Q(null, F, I)
            });
            if (D.code !== "EEXIST") return Q(D);
            if (B.stale <= 0) return Q(Object.assign(new Error("Lock file is already being held"), {
                code: "ELOCKED",
                file: A
            }));
            B.fs.stat(Z, (G, F) => {
                if (G) {
                    if (G.code === "ENOENT") return s40(A, {
                        ...B,
                        stale: 0
                    }, Q);
                    return Q(G)
                }
                if (!s12(F, B)) return Q(Object.assign(new Error("Lock file is already being held"), {
                    code: "ELOCKED",
                    file: A
                }));
                r12(A, B, (I) => {
                    if (I) return Q(I);
                    s40(A, {
                        ...B,
                        stale: 0
                    }, Q)
                })
            })
        })
    }

    function s12(A, B) {
        return A.mtime.getTime() < Date.now() - B.stale
    }

    function r12(A, B, Q) {
        B.fs.rmdir(Q81(A, B), (Z) => {
            if (Z && Z.code !== "ENOENT") return Q(Z);
            Q()
        })
    }

    function dq1(A, B) {
        let Q = OT[A];
        if (Q.updateTimeout) return;
        if (Q.updateDelay = Q.updateDelay || B.update, Q.updateTimeout = setTimeout(() => {
                Q.updateTimeout = null, B.fs.stat(Q.lockfilePath, (Z, D) => {
                    let G = Q.lastUpdate + B.stale < Date.now();
                    if (Z) {
                        if (Z.code === "ENOENT" || G) return a40(A, Q, Object.assign(Z, {
                            code: "ECOMPROMISED"
                        }));
                        return Q.updateDelay = 1000, dq1(A, B)
                    }
                    if (Q.mtime.getTime() !== D.mtime.getTime()) return a40(A, Q, Object.assign(new Error("Unable to update lock within the stale threshold"), {
                        code: "ECOMPROMISED"
                    }));
                    let I = a12.getMtime(Q.mtimePrecision);
                    B.fs.utimes(Q.lockfilePath, I, I, (Y) => {
                        let W = Q.lastUpdate + B.stale < Date.now();
                        if (Q.released) return;
                        if (Y) {
                            if (Y.code === "ENOENT" || W) return a40(A, Q, Object.assign(Y, {
                                code: "ECOMPROMISED"
                            }));
                            return Q.updateDelay = 1000, dq1(A, B)
                        }
                        Q.mtime = I, Q.lastUpdate = Date.now(), Q.updateDelay = null, dq1(A, B)
                    })
                })
            }, Q.updateDelay), Q.updateTimeout.unref) Q.updateTimeout.unref()
    }

    function a40(A, B, Q) {
        if (B.released = !0, B.updateTimeout) clearTimeout(B.updateTimeout);
        if (OT[A] === B) delete OT[A];
        B.options.onCompromised(Q)
    }

    function PF4(A, B, Q) {
        B = {
            stale: 1e4,
            update: null,
            realpath: !0,
            retries: 0,
            fs: r40,
            onCompromised: (Z) => {
                throw Z
            },
            ...B
        }, B.retries = B.retries || 0, B.retries = typeof B.retries === "number" ? {
            retries: B.retries
        } : B.retries, B.stale = Math.max(B.stale || 0, 2000), B.update = B.update == null ? B.stale / 2 : B.update || 0, B.update = Math.max(Math.min(B.update, B.stale / 2), 1000), o40(A, B, (Z, D) => {
            if (Z) return Q(Z);
            let G = OF4.operation(B.retries);
            G.attempt(() => {
                s40(D, B, (F, I, Y) => {
                    if (G.retry(F)) return;
                    if (F) return Q(G.mainError());
                    let W = OT[D] = {
                        lockfilePath: Q81(D, B),
                        mtime: I,
                        mtimePrecision: Y,
                        options: B,
                        lastUpdate: Date.now()
                    };
                    dq1(D, B), Q(null, (J) => {
                        if (W.released) return J && J(Object.assign(new Error("Lock is already released"), {
                            code: "ERELEASED"
                        }));
                        o12(D, {
                            ...B,
                            realpath: !1
                        }, J)
                    })
                })
            })
        })
    }

    function o12(A, B, Q) {
        B = {
            fs: r40,
            realpath: !0,
            ...B
        }, o40(A, B, (Z, D) => {
            if (Z) return Q(Z);
            let G = OT[D];
            if (!G) return Q(Object.assign(new Error("Lock is not acquired/owned by you"), {
                code: "ENOTACQUIRED"
            }));
            G.updateTimeout && clearTimeout(G.updateTimeout), G.released = !0, delete OT[D], r12(D, B, Q)
        })
    }

    function SF4(A, B, Q) {
        B = {
            stale: 1e4,
            realpath: !0,
            fs: r40,
            ...B
        }, B.stale = Math.max(B.stale || 0, 2000), o40(A, B, (Z, D) => {
            if (Z) return Q(Z);
            B.fs.stat(Q81(D, B), (G, F) => {
                if (G) return G.code === "ENOENT" ? Q(null, !1) : Q(G);
                return Q(null, !s12(F, B))
            })
        })
    }

    function jF4() {
        return OT
    }
    TF4(() => {
        for (let A in OT) {
            let B = OT[A].options;
            try {
                B.fs.rmdirSync(Q81(A, B))
            } catch (Q) {}
        }
    });
    yF4.lock = PF4;
    yF4.unlock = o12;
    yF4.check = SF4;
    yF4.getLocks = jF4
});