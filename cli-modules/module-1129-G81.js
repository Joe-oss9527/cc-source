var G81 = E((RH5, M02) => {
    var {
        defineProperty: oq1,
        getOwnPropertyDescriptor: LI4,
        getOwnPropertyNames: MI4
    } = Object, RI4 = Object.prototype.hasOwnProperty, A60 = (A, B) => oq1(A, "name", {
        value: B,
        configurable: !0
    }), OI4 = (A, B) => {
        for (var Q in B) oq1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TI4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MI4(B))
                if (!RI4.call(A, D) && D !== Q) oq1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LI4(B, D)) || Z.enumerable
                })
        }
        return A
    }, PI4 = (A) => TI4(oq1({}, "__esModule", {
        value: !0
    }), A), q02 = {};
    OI4(q02, {
        getLoggerPlugin: () => SI4,
        loggerMiddleware: () => N02,
        loggerMiddlewareOptions: () => L02
    });
    M02.exports = PI4(q02);
    var N02 = A60(() => (A, B) => async (Q) => {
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
        L02 = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        SI4 = A60((A) => ({
            applyToStack: A60((B) => {
                B.add(N02(), L02)
            }, "applyToStack")
        }), "getLoggerPlugin")
});