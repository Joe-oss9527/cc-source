var Eh0 = E((zh0) => {
    Object.defineProperty(zh0, "__esModule", {
        value: !0
    });
    var TI9 = EA(),
        Kh0 = KO(),
        Vh0 = Xh0(),
        Ch0 = "ModuleMetadata",
        PI9 = () => {
            return {
                name: Ch0,
                setupOnce() {},
                setup(A) {
                    if (typeof A.on !== "function") return;
                    A.on("beforeEnvelope", (B) => {
                        TI9.forEachEnvelopeItem(B, (Q, Z) => {
                            if (Z === "event") {
                                let D = Array.isArray(Q) ? Q[1] : void 0;
                                if (D) Vh0.stripMetadataFromStackFrames(D), Q[1] = D
                            }
                        })
                    })
                },
                processEvent(A, B, Q) {
                    let Z = Q.getOptions().stackParser;
                    return Vh0.addMetadataToStackFrames(Z, A), A
                }
            }
        },
        Hh0 = Kh0.defineIntegration(PI9),
        SI9 = Kh0.convertIntegrationFnToClass(Ch0, Hh0);
    zh0.ModuleMetadata = SI9;
    zh0.moduleMetadataIntegration = Hh0
});