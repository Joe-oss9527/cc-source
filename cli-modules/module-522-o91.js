var o91 = E((qB5, NVA) => {
    var {
        defineProperty: Iz1,
        getOwnPropertyDescriptor: LYQ,
        getOwnPropertyNames: MYQ
    } = Object, RYQ = Object.prototype.hasOwnProperty, Yt1 = (A, B) => Iz1(A, "name", {
        value: B,
        configurable: !0
    }), OYQ = (A, B) => {
        for (var Q in B) Iz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MYQ(B))
                if (!RYQ.call(A, D) && D !== Q) Iz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PYQ = (A) => TYQ(Iz1({}, "__esModule", {
        value: !0
    }), A), wVA = {};
    OYQ(wVA, {
        getLoggerPlugin: () => SYQ,
        loggerMiddleware: () => $VA,
        loggerMiddlewareOptions: () => qVA
    });
    NVA.exports = PYQ(wVA);
    var $VA = Yt1(() => (A, B) => async (Q) => {
            try {
                let Z = await A(Q),
                    {
                        clientName: D,
                        commandName: G,
                        logger: F,
                        dynamoDbDocumentClientOptions: I = {}
                    } = B,
                    {
                        overrideInputFilterSensitiveLog: Y,
                        overrideOutputFilterSensitiveLog: W
                    } = I,
                    J = Y ?? B.inputFilterSensitiveLog,
                    X = W ?? B.outputFilterSensitiveLog,
                    {
                        $metadata: V,
                        ...K
                    } = Z.output;
                return F?.info?.({
                    clientName: D,
                    commandName: G,
                    input: J(Q.input),
                    output: X(K),
                    metadata: V
                }), Z
            } catch (Z) {
                let {
                    clientName: D,
                    commandName: G,
                    logger: F,
                    dynamoDbDocumentClientOptions: I = {}
                } = B, {
                    overrideInputFilterSensitiveLog: Y
                } = I, W = Y ?? B.inputFilterSensitiveLog;
                throw F?.error?.({
                    clientName: D,
                    commandName: G,
                    input: W(Q.input),
                    error: Z,
                    metadata: Z.$metadata
                }), Z
            }
        }, "loggerMiddleware"),
        qVA = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        SYQ = Yt1((A) => ({
            applyToStack: Yt1((B) => {
                B.add($VA(), qVA)
            }, "applyToStack")
        }), "getLoggerPlugin")
});