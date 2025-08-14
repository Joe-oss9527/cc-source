var Pl0 = E((Tl0) => {
    Object.defineProperty(Tl0, "__esModule", {
        value: !0
    });
    var Ml0 = jQ(),
        Ll0 = EA(),
        Rl0 = "RewriteFrames",
        yq9 = (A = {}) => {
            let B = A.root,
                Q = A.prefix || "app:///",
                Z = A.iteratee || ((F) => {
                    if (!F.filename) return F;
                    let I = /^[a-zA-Z]:\\/.test(F.filename) || F.filename.includes("\\") && !F.filename.includes("/"),
                        Y = /^\//.test(F.filename);
                    if (I || Y) {
                        let W = I ? F.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : F.filename,
                            J = B ? Ll0.relative(B, W) : Ll0.basename(W);
                        F.filename = `${Q}${J}`
                    }
                    return F
                });

            function D(F) {
                try {
                    return {
                        ...F,
                        exception: {
                            ...F.exception,
                            values: F.exception.values.map((I) => ({
                                ...I,
                                ...I.stacktrace && {
                                    stacktrace: G(I.stacktrace)
                                }
                            }))
                        }
                    }
                } catch (I) {
                    return F
                }
            }

            function G(F) {
                return {
                    ...F,
                    frames: F && F.frames && F.frames.map((I) => Z(I))
                }
            }
            return {
                name: Rl0,
                setupOnce() {},
                processEvent(F) {
                    let I = F;
                    if (F.exception && Array.isArray(F.exception.values)) I = D(I);
                    return I
                }
            }
        },
        Ol0 = Ml0.defineIntegration(yq9),
        kq9 = Ml0.convertIntegrationFnToClass(Rl0, Ol0);
    Tl0.RewriteFrames = kq9;
    Tl0.rewriteFramesIntegration = Ol0
});