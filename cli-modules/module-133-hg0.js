var hg0 = E((fg0) => {
    Object.defineProperty(fg0, "__esModule", {
        value: !0
    });
    var Il1 = jQ(),
        bg0 = EA(),
        fX9 = GV(),
        hX9 = rj();

    function gX9(A) {
        return !!A && !!A.$use
    }
    class FX1 {
        static __initStatic() {
            this.id = "Prisma"
        }
        constructor(A = {}) {
            if (this.name = FX1.id, gX9(A.client) && !A.client._sentryInstrumented) {
                bg0.addNonEnumerableProperty(A.client, "_sentryInstrumented", !0);
                let B = {};
                try {
                    let Q = A.client._engineConfig;
                    if (Q) {
                        let {
                            activeProvider: Z,
                            clientVersion: D
                        } = Q;
                        if (Z) B["db.system"] = Z;
                        if (D) B["db.prisma.version"] = D
                    }
                } catch (Q) {}
                A.client.$use((Q, Z) => {
                    if (hX9.shouldDisableAutoInstrumentation(Il1.getCurrentHub)) return Z(Q);
                    let {
                        action: D,
                        model: G
                    } = Q;
                    return Il1.startSpan({
                        name: G ? `${G} ${D}` : D,
                        onlyIfParent: !0,
                        op: "db.prisma",
                        attributes: {
                            [Il1.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.prisma"
                        },
                        data: {
                            ...B,
                            "db.operation": D
                        }
                    }, () => Z(Q))
                })
            } else fX9.DEBUG_BUILD && bg0.logger.warn("Unsupported Prisma client provided to PrismaIntegration. Provided client:", A.client)
        }
        setupOnce() {}
    }
    FX1.__initStatic();
    fg0.Prisma = FX1
});