var P81 = E((dE5, X72) => {
    var {
        defineProperty: QL1,
        getOwnPropertyDescriptor: Aq4,
        getOwnPropertyNames: Bq4
    } = Object, Qq4 = Object.prototype.hasOwnProperty, e50 = (A, B) => QL1(A, "name", {
        value: B,
        configurable: !0
    }), Zq4 = (A, B) => {
        for (var Q in B) QL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Dq4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bq4(B))
                if (!Qq4.call(A, D) && D !== Q) QL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Aq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gq4 = (A) => Dq4(QL1({}, "__esModule", {
        value: !0
    }), A), Y72 = {};
    Zq4(Y72, {
        getLoggerPlugin: () => Fq4,
        loggerMiddleware: () => W72,
        loggerMiddlewareOptions: () => J72
    });
    X72.exports = Gq4(Y72);
    var W72 = e50(() => (A, B) => async (Q) => {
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
        J72 = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        Fq4 = e50((A) => ({
            applyToStack: e50((B) => {
                B.add(W72(), J72)
            }, "applyToStack")
        }), "getLoggerPlugin")
});