var zM1 = E((_$5, KK2) => {
    var {
        defineProperty: HM1,
        getOwnPropertyDescriptor: mv4,
        getOwnPropertyNames: dv4
    } = Object, cv4 = Object.prototype.hasOwnProperty, PZ0 = (A, B) => HM1(A, "name", {
        value: B,
        configurable: !0
    }), lv4 = (A, B) => {
        for (var Q in B) HM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pv4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dv4(B))
                if (!cv4.call(A, D) && D !== Q) HM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mv4(B, D)) || Z.enumerable
                })
        }
        return A
    }, iv4 = (A) => pv4(HM1({}, "__esModule", {
        value: !0
    }), A), JK2 = {};
    lv4(JK2, {
        getLoggerPlugin: () => nv4,
        loggerMiddleware: () => XK2,
        loggerMiddlewareOptions: () => VK2
    });
    KK2.exports = iv4(JK2);
    var XK2 = PZ0(() => (A, B) => async (Q) => {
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
        VK2 = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        nv4 = PZ0((A) => ({
            applyToStack: PZ0((B) => {
                B.add(XK2(), VK2)
            }, "applyToStack")
        }), "getLoggerPlugin")
});