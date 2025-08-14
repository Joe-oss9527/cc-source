var pt2 = E((ct2) => {
    Object.defineProperty(ct2, "__esModule", {
        value: !0
    });
    ct2.LoadBalancingCall = void 0;
    var ut2 = NE(),
        oP1 = b6(),
        mt2 = K71(),
        tP1 = GJ(),
        C71 = Yx(),
        tE6 = uV(),
        eE6 = G7(),
        jX0 = rP1(),
        AU6 = W1("http2"),
        BU6 = "load_balancing_call";
    class dt2 {
        constructor(A, B, Q, Z, D, G, F) {
            var I, Y;
            this.channel = A, this.callConfig = B, this.methodName = Q, this.host = Z, this.credentials = D, this.deadline = G, this.callNumber = F, this.child = null, this.readPending = !1, this.pendingMessage = null, this.pendingHalfClose = !1, this.ended = !1, this.metadata = null, this.listener = null, this.onCallEnded = null, this.childStartTime = null;
            let W = this.methodName.split("/"),
                J = "";
            if (W.length >= 2) J = W[1];
            let X = (Y = (I = tE6.splitHostPort(this.host)) === null || I === void 0 ? void 0 : I.host) !== null && Y !== void 0 ? Y : "localhost";
            this.serviceUrl = `https://${X}/${J}`, this.startTime = new Date
        }
        getDeadlineInfo() {
            var A, B;
            let Q = [];
            if (this.childStartTime) {
                if (this.childStartTime > this.startTime) {
                    if ((A = this.metadata) === null || A === void 0 ? void 0 : A.getOptions().waitForReady) Q.push("wait_for_ready");
                    Q.push(`LB pick: ${mt2.formatDateDifference(this.startTime,this.childStartTime)}`)
                }
                return Q.push(...this.child.getDeadlineInfo()), Q
            } else {
                if ((B = this.metadata) === null || B === void 0 ? void 0 : B.getOptions().waitForReady) Q.push("wait_for_ready");
                Q.push("Waiting for LB pick")
            }
            return Q
        }
        trace(A) {
            eE6.trace(oP1.LogVerbosity.DEBUG, BU6, "[" + this.callNumber + "] " + A)
        }
        outputStatus(A, B) {
            var Q, Z;
            if (!this.ended) {
                this.ended = !0, this.trace("ended with status: code=" + A.code + ' details="' + A.details + '" start time=' + this.startTime.toISOString());
                let D = Object.assign(Object.assign({}, A), {
                    progress: B
                });
                (Q = this.listener) === null || Q === void 0 || Q.onReceiveStatus(D), (Z = this.onCallEnded) === null || Z === void 0 || Z.call(this, D.code)
            }
        }
        doPick() {
            var A, B;
            if (this.ended) return;
            if (!this.metadata) throw new Error("doPick called before start");
            this.trace("Pick called");
            let Q = this.metadata.clone(),
                Z = this.channel.doPick(Q, this.callConfig.pickInformation),
                D = Z.subchannel ? "(" + Z.subchannel.getChannelzRef().id + ") " + Z.subchannel.getAddress() : "" + Z.subchannel;
            switch (this.trace("Pick result: " + C71.PickResultType[Z.pickResultType] + " subchannel: " + D + " status: " + ((A = Z.status) === null || A === void 0 ? void 0 : A.code) + " " + ((B = Z.status) === null || B === void 0 ? void 0 : B.details)), Z.pickResultType) {
                case C71.PickResultType.COMPLETE:
                    this.credentials.compose(Z.subchannel.getCallCredentials()).generateMetadata({
                        method_name: this.methodName,
                        service_url: this.serviceUrl
                    }).then((Y) => {
                        var W;
                        if (this.ended) {
                            this.trace("Credentials metadata generation finished after call ended");
                            return
                        }
                        if (Q.merge(Y), Q.get("authorization").length > 1) this.outputStatus({
                            code: oP1.Status.INTERNAL,
                            details: '"authorization" metadata cannot have multiple values',
                            metadata: new tP1.Metadata
                        }, "PROCESSED");
                        if (Z.subchannel.getConnectivityState() !== ut2.ConnectivityState.READY) {
                            this.trace("Picked subchannel " + D + " has state " + ut2.ConnectivityState[Z.subchannel.getConnectivityState()] + " after getting credentials metadata. Retrying pick"), this.doPick();
                            return
                        }
                        if (this.deadline !== 1 / 0) Q.set("grpc-timeout", mt2.getDeadlineTimeoutString(this.deadline));
                        try {
                            this.child = Z.subchannel.getRealSubchannel().createCall(Q, this.host, this.methodName, {
                                onReceiveMetadata: (J) => {
                                    this.trace("Received metadata"), this.listener.onReceiveMetadata(J)
                                },
                                onReceiveMessage: (J) => {
                                    this.trace("Received message"), this.listener.onReceiveMessage(J)
                                },
                                onReceiveStatus: (J) => {
                                    if (this.trace("Received status"), J.rstCode === AU6.constants.NGHTTP2_REFUSED_STREAM) this.outputStatus(J, "REFUSED");
                                    else this.outputStatus(J, "PROCESSED")
                                }
                            }), this.childStartTime = new Date
                        } catch (J) {
                            this.trace("Failed to start call on picked subchannel " + D + " with error " + J.message), this.outputStatus({
                                code: oP1.Status.INTERNAL,
                                details: "Failed to start HTTP/2 stream with error " + J.message,
                                metadata: new tP1.Metadata
                            }, "NOT_STARTED");
                            return
                        }
                        if ((W = Z.onCallStarted) === null || W === void 0 || W.call(Z), this.onCallEnded = Z.onCallEnded, this.trace("Created child call [" + this.child.getCallNumber() + "]"), this.readPending) this.child.startRead();
                        if (this.pendingMessage) this.child.sendMessageWithContext(this.pendingMessage.context, this.pendingMessage.message);
                        if (this.pendingHalfClose) this.child.halfClose()
                    }, (Y) => {
                        let {
                            code: W,
                            details: J
                        } = jX0.restrictControlPlaneStatusCode(typeof Y.code === "number" ? Y.code : oP1.Status.UNKNOWN, `Getting metadata from plugin failed with error: ${Y.message}`);
                        this.outputStatus({
                            code: W,
                            details: J,
                            metadata: new tP1.Metadata
                        }, "PROCESSED")
                    });
                    break;
                case C71.PickResultType.DROP:
                    let {
                        code: F, details: I
                    } = jX0.restrictControlPlaneStatusCode(Z.status.code, Z.status.details);
                    setImmediate(() => {
                        this.outputStatus({
                            code: F,
                            details: I,
                            metadata: Z.status.metadata
                        }, "DROP")
                    });
                    break;
                case C71.PickResultType.TRANSIENT_FAILURE:
                    if (this.metadata.getOptions().waitForReady) this.channel.queueCallForPick(this);
                    else {
                        let {
                            code: Y,
                            details: W
                        } = jX0.restrictControlPlaneStatusCode(Z.status.code, Z.status.details);
                        setImmediate(() => {
                            this.outputStatus({
                                code: Y,
                                details: W,
                                metadata: Z.status.metadata
                            }, "PROCESSED")
                        })
                    }
                    break;
                case C71.PickResultType.QUEUE:
                    this.channel.queueCallForPick(this)
            }
        }
        cancelWithStatus(A, B) {
            var Q;
            this.trace("cancelWithStatus code: " + A + ' details: "' + B + '"'), (Q = this.child) === null || Q === void 0 || Q.cancelWithStatus(A, B), this.outputStatus({
                code: A,
                details: B,
                metadata: new tP1.Metadata
            }, "PROCESSED")
        }
        getPeer() {
            var A, B;
            return (B = (A = this.child) === null || A === void 0 ? void 0 : A.getPeer()) !== null && B !== void 0 ? B : this.channel.getTarget()
        }
        start(A, B) {
            this.trace("start called"), this.listener = B, this.metadata = A, this.doPick()
        }
        sendMessageWithContext(A, B) {
            if (this.trace("write() called with message of length " + B.length), this.child) this.child.sendMessageWithContext(A, B);
            else this.pendingMessage = {
                context: A,
                message: B
            }
        }
        startRead() {
            if (this.trace("startRead called"), this.child) this.child.startRead();
            else this.readPending = !0
        }
        halfClose() {
            if (this.trace("halfClose called"), this.child) this.child.halfClose();
            else this.pendingHalfClose = !0
        }
        setCredentials(A) {
            throw new Error("Method not implemented.")
        }
        getCallNumber() {
            return this.callNumber
        }
    }
    ct2.LoadBalancingCall = dt2
});