var NA0 = E((FyQ, qA0) => {
    var {
        getResponseData: ZyQ,
        buildKey: DyQ,
        addMockDispatch: EA0
    } = J41(), {
        kDispatches: qU1,
        kDispatchKey: NU1,
        kDefaultHeaders: UA0,
        kDefaultTrailers: wA0,
        kContentLength: $A0,
        kMockDispatch: LU1
    } = hn(), {
        InvalidArgumentError: oN
    } = E5(), {
        buildURL: GyQ
    } = e4();
    class X41 {
        constructor(A) {
            this[LU1] = A
        }
        delay(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new oN("waitInMs must be a valid integer > 0");
            return this[LU1].delay = A, this
        }
        persist() {
            return this[LU1].persist = !0, this
        }
        times(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new oN("repeatTimes must be a valid integer > 0");
            return this[LU1].times = A, this
        }
    }
    class dPA {
        constructor(A, B) {
            if (typeof A !== "object") throw new oN("opts must be an object");
            if (typeof A.path === "undefined") throw new oN("opts.path must be defined");
            if (typeof A.method === "undefined") A.method = "GET";
            if (typeof A.path === "string")
                if (A.query) A.path = GyQ(A.path, A.query);
                else {
                    let Q = new URL(A.path, "data://");
                    A.path = Q.pathname + Q.search
                } if (typeof A.method === "string") A.method = A.method.toUpperCase();
            this[NU1] = DyQ(A), this[qU1] = B, this[UA0] = {}, this[wA0] = {}, this[$A0] = !1
        }
        createMockScopeDispatchData({
            statusCode: A,
            data: B,
            responseOptions: Q
        }) {
            let Z = ZyQ(B),
                D = this[$A0] ? {
                    "content-length": Z.length
                } : {},
                G = {
                    ...this[UA0],
                    ...D,
                    ...Q.headers
                },
                F = {
                    ...this[wA0],
                    ...Q.trailers
                };
            return {
                statusCode: A,
                data: B,
                headers: G,
                trailers: F
            }
        }
        validateReplyParameters(A) {
            if (typeof A.statusCode === "undefined") throw new oN("statusCode must be defined");
            if (typeof A.responseOptions !== "object" || A.responseOptions === null) throw new oN("responseOptions must be an object")
        }
        reply(A) {
            if (typeof A === "function") {
                let D = (F) => {
                        let I = A(F);
                        if (typeof I !== "object" || I === null) throw new oN("reply options callback must return an object");
                        let Y = {
                            data: "",
                            responseOptions: {},
                            ...I
                        };
                        return this.validateReplyParameters(Y), {
                            ...this.createMockScopeDispatchData(Y)
                        }
                    },
                    G = EA0(this[qU1], this[NU1], D);
                return new X41(G)
            }
            let B = {
                statusCode: A,
                data: arguments[1] === void 0 ? "" : arguments[1],
                responseOptions: arguments[2] === void 0 ? {} : arguments[2]
            };
            this.validateReplyParameters(B);
            let Q = this.createMockScopeDispatchData(B),
                Z = EA0(this[qU1], this[NU1], Q);
            return new X41(Z)
        }
        replyWithError(A) {
            if (typeof A === "undefined") throw new oN("error must be defined");
            let B = EA0(this[qU1], this[NU1], {
                error: A
            });
            return new X41(B)
        }
        defaultReplyHeaders(A) {
            if (typeof A === "undefined") throw new oN("headers must be defined");
            return this[UA0] = A, this
        }
        defaultReplyTrailers(A) {
            if (typeof A === "undefined") throw new oN("trailers must be defined");
            return this[wA0] = A, this
        }
        replyContentLength() {
            return this[$A0] = !0, this
        }
    }
    FyQ.MockInterceptor = dPA;
    FyQ.MockScope = X41
});