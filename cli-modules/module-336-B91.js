var B91 = E((uo8, ut0) => {
    var {
        defineProperty: VK1,
        getOwnPropertyDescriptor: Yv9,
        getOwnPropertyNames: Wv9
    } = Object, Jv9 = Object.prototype.hasOwnProperty, Dn1 = (A, B) => VK1(A, "name", {
        value: B,
        configurable: !0
    }), Xv9 = (A, B) => {
        for (var Q in B) VK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wv9(B))
                if (!Jv9.call(A, D) && D !== Q) VK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kv9 = (A) => Vv9(VK1({}, "__esModule", {
        value: !0
    }), A), ft0 = {};
    Xv9(ft0, {
        getLoggerPlugin: () => Cv9,
        loggerMiddleware: () => ht0,
        loggerMiddlewareOptions: () => gt0
    });
    ut0.exports = Kv9(ft0);
    var ht0 = Dn1(() => (A, B) => async (Q) => {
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
        gt0 = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        Cv9 = Dn1((A) => ({
            applyToStack: Dn1((B) => {
                B.add(ht0(), gt0)
            }, "applyToStack")
        }), "getLoggerPlugin")
});