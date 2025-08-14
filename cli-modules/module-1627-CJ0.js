var CJ0 = E((ws2) => {
    Object.defineProperty(ws2, "__esModule", {
        value: !0
    });
    ws2.InterceptingCall = ws2.RequesterBuilder = ws2.ListenerBuilder = ws2.InterceptorConfigurationError = void 0;
    ws2.getInterceptingCall = BK6;
    var tV6 = GJ(),
        Xs2 = Js2(),
        Vs2 = b6(),
        Ks2 = tT1();
    class a31 extends Error {
        constructor(A) {
            super(A);
            this.name = "InterceptorConfigurationError", Error.captureStackTrace(this, a31)
        }
    }
    ws2.InterceptorConfigurationError = a31;
    class Cs2 {
        constructor() {
            this.metadata = void 0, this.message = void 0, this.status = void 0
        }
        withOnReceiveMetadata(A) {
            return this.metadata = A, this
        }
        withOnReceiveMessage(A) {
            return this.message = A, this
        }
        withOnReceiveStatus(A) {
            return this.status = A, this
        }
        build() {
            return {
                onReceiveMetadata: this.metadata,
                onReceiveMessage: this.message,
                onReceiveStatus: this.status
            }
        }
    }
    ws2.ListenerBuilder = Cs2;
    class Hs2 {
        constructor() {
            this.start = void 0, this.message = void 0, this.halfClose = void 0, this.cancel = void 0
        }
        withStart(A) {
            return this.start = A, this
        }
        withSendMessage(A) {
            return this.message = A, this
        }
        withHalfClose(A) {
            return this.halfClose = A, this
        }
        withCancel(A) {
            return this.cancel = A, this
        }
        build() {
            return {
                start: this.start,
                sendMessage: this.message,
                halfClose: this.halfClose,
                cancel: this.cancel
            }
        }
    }
    ws2.RequesterBuilder = Hs2;
    var VJ0 = {
            onReceiveMetadata: (A, B) => {
                B(A)
            },
            onReceiveMessage: (A, B) => {
                B(A)
            },
            onReceiveStatus: (A, B) => {
                B(A)
            }
        },
        n31 = {
            start: (A, B, Q) => {
                Q(A, B)
            },
            sendMessage: (A, B) => {
                B(A)
            },
            halfClose: (A) => {
                A()
            },
            cancel: (A) => {
                A()
            }
        };
    class zs2 {
        constructor(A, B) {
            var Q, Z, D, G;
            if (this.nextCall = A, this.processingMetadata = !1, this.pendingMessageContext = null, this.processingMessage = !1, this.pendingHalfClose = !1, B) this.requester = {
                start: (Q = B.start) !== null && Q !== void 0 ? Q : n31.start,
                sendMessage: (Z = B.sendMessage) !== null && Z !== void 0 ? Z : n31.sendMessage,
                halfClose: (D = B.halfClose) !== null && D !== void 0 ? D : n31.halfClose,
                cancel: (G = B.cancel) !== null && G !== void 0 ? G : n31.cancel
            };
            else this.requester = n31
        }
        cancelWithStatus(A, B) {
            this.requester.cancel(() => {
                this.nextCall.cancelWithStatus(A, B)
            })
        }
        getPeer() {
            return this.nextCall.getPeer()
        }
        processPendingMessage() {
            if (this.pendingMessageContext) this.nextCall.sendMessageWithContext(this.pendingMessageContext, this.pendingMessage), this.pendingMessageContext = null, this.pendingMessage = null
        }
        processPendingHalfClose() {
            if (this.pendingHalfClose) this.nextCall.halfClose()
        }
        start(A, B) {
            var Q, Z, D, G, F, I;
            let Y = {
                onReceiveMetadata: (Z = (Q = B === null || B === void 0 ? void 0 : B.onReceiveMetadata) === null || Q === void 0 ? void 0 : Q.bind(B)) !== null && Z !== void 0 ? Z : (W) => {},
                onReceiveMessage: (G = (D = B === null || B === void 0 ? void 0 : B.onReceiveMessage) === null || D === void 0 ? void 0 : D.bind(B)) !== null && G !== void 0 ? G : (W) => {},
                onReceiveStatus: (I = (F = B === null || B === void 0 ? void 0 : B.onReceiveStatus) === null || F === void 0 ? void 0 : F.bind(B)) !== null && I !== void 0 ? I : (W) => {}
            };
            this.processingMetadata = !0, this.requester.start(A, Y, (W, J) => {
                var X, V, K;
                this.processingMetadata = !1;
                let C;
                if (Xs2.isInterceptingListener(J)) C = J;
                else {
                    let H = {
                        onReceiveMetadata: (X = J.onReceiveMetadata) !== null && X !== void 0 ? X : VJ0.onReceiveMetadata,
                        onReceiveMessage: (V = J.onReceiveMessage) !== null && V !== void 0 ? V : VJ0.onReceiveMessage,
                        onReceiveStatus: (K = J.onReceiveStatus) !== null && K !== void 0 ? K : VJ0.onReceiveStatus
                    };
                    C = new Xs2.InterceptingListenerImpl(H, Y)
                }
                this.nextCall.start(W, C), this.processPendingMessage(), this.processPendingHalfClose()
            })
        }
        sendMessageWithContext(A, B) {
            this.processingMessage = !0, this.requester.sendMessage(B, (Q) => {
                if (this.processingMessage = !1, this.processingMetadata) this.pendingMessageContext = A, this.pendingMessage = B;
                else this.nextCall.sendMessageWithContext(A, Q), this.processPendingHalfClose()
            })
        }
        sendMessage(A) {
            this.sendMessageWithContext({}, A)
        }
        startRead() {
            this.nextCall.startRead()
        }
        halfClose() {
            this.requester.halfClose(() => {
                if (this.processingMetadata || this.processingMessage) this.pendingHalfClose = !0;
                else this.nextCall.halfClose()
            })
        }
    }
    ws2.InterceptingCall = zs2;

    function eV6(A, B, Q) {
        var Z, D;
        let G = (Z = Q.deadline) !== null && Z !== void 0 ? Z : 1 / 0,
            F = Q.host,
            I = (D = Q.parent) !== null && D !== void 0 ? D : null,
            Y = Q.propagate_flags,
            W = Q.credentials,
            J = A.createCall(B, G, F, I, Y);
        if (W) J.setCredentials(W);
        return J
    }
    class KJ0 {
        constructor(A, B) {
            this.call = A, this.methodDefinition = B
        }
        cancelWithStatus(A, B) {
            this.call.cancelWithStatus(A, B)
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMessageWithContext(A, B) {
            let Q;
            try {
                Q = this.methodDefinition.requestSerialize(B)
            } catch (Z) {
                this.call.cancelWithStatus(Vs2.Status.INTERNAL, `Request message serialization failure: ${Ks2.getErrorMessage(Z)}`);
                return
            }
            this.call.sendMessageWithContext(A, Q)
        }
        sendMessage(A) {
            this.sendMessageWithContext({}, A)
        }
        start(A, B) {
            let Q = null;
            this.call.start(A, {
                onReceiveMetadata: (Z) => {
                    var D;
                    (D = B === null || B === void 0 ? void 0 : B.onReceiveMetadata) === null || D === void 0 || D.call(B, Z)
                },
                onReceiveMessage: (Z) => {
                    var D;
                    let G;
                    try {
                        G = this.methodDefinition.responseDeserialize(Z)
                    } catch (F) {
                        Q = {
                            code: Vs2.Status.INTERNAL,
                            details: `Response message parsing error: ${Ks2.getErrorMessage(F)}`,
                            metadata: new tV6.Metadata
                        }, this.call.cancelWithStatus(Q.code, Q.details);
                        return
                    }(D = B === null || B === void 0 ? void 0 : B.onReceiveMessage) === null || D === void 0 || D.call(B, G)
                },
                onReceiveStatus: (Z) => {
                    var D, G;
                    if (Q)(D = B === null || B === void 0 ? void 0 : B.onReceiveStatus) === null || D === void 0 || D.call(B, Q);
                    else(G = B === null || B === void 0 ? void 0 : B.onReceiveStatus) === null || G === void 0 || G.call(B, Z)
                }
            })
        }
        startRead() {
            this.call.startRead()
        }
        halfClose() {
            this.call.halfClose()
        }
    }
    class Es2 extends KJ0 {
        constructor(A, B) {
            super(A, B)
        }
        start(A, B) {
            var Q, Z;
            let D = !1,
                G = {
                    onReceiveMetadata: (Z = (Q = B === null || B === void 0 ? void 0 : B.onReceiveMetadata) === null || Q === void 0 ? void 0 : Q.bind(B)) !== null && Z !== void 0 ? Z : (F) => {},
                    onReceiveMessage: (F) => {
                        var I;
                        D = !0, (I = B === null || B === void 0 ? void 0 : B.onReceiveMessage) === null || I === void 0 || I.call(B, F)
                    },
                    onReceiveStatus: (F) => {
                        var I, Y;
                        if (!D)(I = B === null || B === void 0 ? void 0 : B.onReceiveMessage) === null || I === void 0 || I.call(B, null);
                        (Y = B === null || B === void 0 ? void 0 : B.onReceiveStatus) === null || Y === void 0 || Y.call(B, F)
                    }
                };
            super.start(A, G), this.call.startRead()
        }
    }
    class Us2 extends KJ0 {}

    function AK6(A, B, Q) {
        let Z = eV6(A, Q.path, B);
        if (Q.responseStream) return new Us2(Z, Q);
        else return new Es2(Z, Q)
    }

    function BK6(A, B, Q, Z) {
        if (A.clientInterceptors.length > 0 && A.clientInterceptorProviders.length > 0) throw new a31("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
        if (A.callInterceptors.length > 0 && A.callInterceptorProviders.length > 0) throw new a31("Both interceptors and interceptor_providers were passed as call options. Only one of these is allowed.");
        let D = [];
        if (A.callInterceptors.length > 0 || A.callInterceptorProviders.length > 0) D = [].concat(A.callInterceptors, A.callInterceptorProviders.map((I) => I(B))).filter((I) => I);
        else D = [].concat(A.clientInterceptors, A.clientInterceptorProviders.map((I) => I(B))).filter((I) => I);
        let G = Object.assign({}, Q, {
            method_definition: B
        });
        return D.reduceRight((I, Y) => {
            return (W) => Y(W, I)
        }, (I) => AK6(Z, I, B))(G)
    }
});