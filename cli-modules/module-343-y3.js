var y3 = E((ro8, be0) => {
    var {
        defineProperty: LK1,
        getOwnPropertyDescriptor: Mb9,
        getOwnPropertyNames: Rb9
    } = Object, Ob9 = Object.prototype.hasOwnProperty, MK1 = (A, B) => LK1(A, "name", {
        value: B,
        configurable: !0
    }), Tb9 = (A, B) => {
        for (var Q in B) LK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Pb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Rb9(B))
                if (!Ob9.call(A, D) && D !== Q) LK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Mb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sb9 = (A) => Pb9(LK1({}, "__esModule", {
        value: !0
    }), A), je0 = {};
    Tb9(je0, {
        deserializerMiddleware: () => ye0,
        deserializerMiddlewareOption: () => _e0,
        getSerdePlugin: () => ve0,
        serializerMiddleware: () => ke0,
        serializerMiddlewareOption: () => xe0
    });
    be0.exports = Sb9(je0);
    var jb9 = Se0(),
        ye0 = MK1((A, B) => (Q, Z) => async (D) => {
            let {
                response: G
            } = await Q(D);
            try {
                let F = await B(G, A);
                return {
                    response: G,
                    output: F
                }
            } catch (F) {
                if (Object.defineProperty(F, "$response", {
                        value: G
                    }), !("$metadata" in F)) {
                    try {
                        F.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`
                    } catch (Y) {
                        if (!Z.logger || Z.logger?.constructor?.name === "NoOpLogger") console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
                        else Z.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.")
                    }
                    if (typeof F.$responseBodyText !== "undefined") {
                        if (F.$response) F.$response.body = F.$responseBodyText
                    }
                    try {
                        if (jb9.HttpResponse.isInstance(G)) {
                            let {
                                headers: Y = {}
                            } = G, W = Object.entries(Y);
                            F.$metadata = {
                                httpStatusCode: G.statusCode,
                                requestId: In1(/^x-[\w-]+-request-?id$/, W),
                                extendedRequestId: In1(/^x-[\w-]+-id-2$/, W),
                                cfId: In1(/^x-[\w-]+-cf-id$/, W)
                            }
                        }
                    } catch (Y) {}
                }
                throw F
            }
        }, "deserializerMiddleware"),
        In1 = MK1((A, B) => {
            return (B.find(([Q]) => {
                return Q.match(A)
            }) || [void 0, void 0])[1]
        }, "findHeader"),
        ke0 = MK1((A, B) => (Q, Z) => async (D) => {
            let G = A,
                F = Z.endpointV2?.url && G.urlParser ? async () => G.urlParser(Z.endpointV2.url): G.endpoint;
            if (!F) throw new Error("No valid endpoint provider available.");
            let I = await B(D.input, {
                ...A,
                endpoint: F
            });
            return Q({
                ...D,
                request: I
            })
        }, "serializerMiddleware"),
        _e0 = {
            name: "deserializerMiddleware",
            step: "deserialize",
            tags: ["DESERIALIZER"],
            override: !0
        },
        xe0 = {
            name: "serializerMiddleware",
            step: "serialize",
            tags: ["SERIALIZER"],
            override: !0
        };

    function ve0(A, B, Q) {
        return {
            applyToStack: (Z) => {
                Z.add(ye0(A, Q), _e0), Z.add(ke0(A, B), xe0)
            }
        }
    }
    MK1(ve0, "getSerdePlugin")
});