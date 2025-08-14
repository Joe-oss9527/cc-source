var po2 = E((co2) => {
    Object.defineProperty(co2, "__esModule", {
        value: !0
    });
    co2.Subchannel = void 0;
    var Y3 = NE(),
        Oz6 = d31(),
        VX0 = G7(),
        cP1 = b6(),
        Tz6 = uV(),
        Pz6 = LE(),
        KM = Vm(),
        Sz6 = "subchannel",
        jz6 = 2147483647;
    class do2 {
        constructor(A, B, Q, Z, D) {
            var G;
            this.channelTarget = A, this.subchannelAddress = B, this.options = Q, this.connector = D, this.connectivityState = Y3.ConnectivityState.IDLE, this.transport = null, this.continueConnecting = !1, this.stateListeners = new Set, this.refcount = 0, this.channelzEnabled = !0;
            let F = {
                initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
                maxDelay: Q["grpc.max_reconnect_backoff_ms"]
            };
            if (this.backoffTimeout = new Oz6.BackoffTimeout(() => {
                    this.handleBackoffTimer()
                }, F), this.backoffTimeout.unref(), this.subchannelAddressString = Pz6.subchannelAddressToString(B), this.keepaliveTime = (G = Q["grpc.keepalive_time_ms"]) !== null && G !== void 0 ? G : -1, Q["grpc.enable_channelz"] === 0) this.channelzEnabled = !1, this.channelzTrace = new KM.ChannelzTraceStub, this.callTracker = new KM.ChannelzCallTrackerStub, this.childrenTracker = new KM.ChannelzChildrenTrackerStub, this.streamTracker = new KM.ChannelzCallTrackerStub;
            else this.channelzTrace = new KM.ChannelzTrace, this.callTracker = new KM.ChannelzCallTracker, this.childrenTracker = new KM.ChannelzChildrenTracker, this.streamTracker = new KM.ChannelzCallTracker;
            this.channelzRef = KM.registerChannelzSubchannel(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled), this.channelzTrace.addTrace("CT_INFO", "Subchannel created"), this.trace("Subchannel constructed with options " + JSON.stringify(Q, void 0, 2)), this.secureConnector = Z._createSecureConnector(A, Q)
        }
        getChannelzInfo() {
            return {
                state: this.connectivityState,
                trace: this.channelzTrace,
                callTracker: this.callTracker,
                children: this.childrenTracker.getChildLists(),
                target: this.subchannelAddressString
            }
        }
        trace(A) {
            VX0.trace(cP1.LogVerbosity.DEBUG, Sz6, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        refTrace(A) {
            VX0.trace(cP1.LogVerbosity.DEBUG, "subchannel_refcount", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        handleBackoffTimer() {
            if (this.continueConnecting) this.transitionToState([Y3.ConnectivityState.TRANSIENT_FAILURE], Y3.ConnectivityState.CONNECTING);
            else this.transitionToState([Y3.ConnectivityState.TRANSIENT_FAILURE], Y3.ConnectivityState.IDLE)
        }
        startBackoff() {
            this.backoffTimeout.runOnce()
        }
        stopBackoff() {
            this.backoffTimeout.stop(), this.backoffTimeout.reset()
        }
        startConnectingInternal() {
            let A = this.options;
            if (A["grpc.keepalive_time_ms"]) {
                let B = Math.min(this.keepaliveTime, jz6);
                A = Object.assign(Object.assign({}, A), {
                    "grpc.keepalive_time_ms": B
                })
            }
            this.connector.connect(this.subchannelAddress, this.secureConnector, A).then((B) => {
                if (this.transitionToState([Y3.ConnectivityState.CONNECTING], Y3.ConnectivityState.READY)) {
                    if (this.transport = B, this.channelzEnabled) this.childrenTracker.refChild(B.getChannelzRef());
                    B.addDisconnectListener((Q) => {
                        if (this.transitionToState([Y3.ConnectivityState.READY], Y3.ConnectivityState.IDLE), Q && this.keepaliveTime > 0) this.keepaliveTime *= 2, VX0.log(cP1.LogVerbosity.ERROR, `Connection to ${Tz6.uriToString(this.channelTarget)} at ${this.subchannelAddressString} rejected by server because of excess pings. Increasing ping interval to ${this.keepaliveTime} ms`)
                    })
                } else B.shutdown()
            }, (B) => {
                this.transitionToState([Y3.ConnectivityState.CONNECTING], Y3.ConnectivityState.TRANSIENT_FAILURE, `${B}`)
            })
        }
        transitionToState(A, B, Q) {
            var Z, D;
            if (A.indexOf(this.connectivityState) === -1) return !1;
            if (Q) this.trace(Y3.ConnectivityState[this.connectivityState] + " -> " + Y3.ConnectivityState[B] + ' with error "' + Q + '"');
            else this.trace(Y3.ConnectivityState[this.connectivityState] + " -> " + Y3.ConnectivityState[B]);
            if (this.channelzEnabled) this.channelzTrace.addTrace("CT_INFO", "Connectivity state change to " + Y3.ConnectivityState[B]);
            let G = this.connectivityState;
            switch (this.connectivityState = B, B) {
                case Y3.ConnectivityState.READY:
                    this.stopBackoff();
                    break;
                case Y3.ConnectivityState.CONNECTING:
                    this.startBackoff(), this.startConnectingInternal(), this.continueConnecting = !1;
                    break;
                case Y3.ConnectivityState.TRANSIENT_FAILURE:
                    if (this.channelzEnabled && this.transport) this.childrenTracker.unrefChild(this.transport.getChannelzRef());
                    if ((Z = this.transport) === null || Z === void 0 || Z.shutdown(), this.transport = null, !this.backoffTimeout.isRunning()) process.nextTick(() => {
                        this.handleBackoffTimer()
                    });
                    break;
                case Y3.ConnectivityState.IDLE:
                    if (this.channelzEnabled && this.transport) this.childrenTracker.unrefChild(this.transport.getChannelzRef());
                    (D = this.transport) === null || D === void 0 || D.shutdown(), this.transport = null;
                    break;
                default:
                    throw new Error(`Invalid state: unknown ConnectivityState ${B}`)
            }
            for (let F of this.stateListeners) F(this, G, B, this.keepaliveTime, Q);
            return !0
        }
        ref() {
            this.refTrace("refcount " + this.refcount + " -> " + (this.refcount + 1)), this.refcount += 1
        }
        unref() {
            if (this.refTrace("refcount " + this.refcount + " -> " + (this.refcount - 1)), this.refcount -= 1, this.refcount === 0) this.channelzTrace.addTrace("CT_INFO", "Shutting down"), KM.unregisterChannelzRef(this.channelzRef), this.secureConnector.destroy(), process.nextTick(() => {
                this.transitionToState([Y3.ConnectivityState.CONNECTING, Y3.ConnectivityState.READY], Y3.ConnectivityState.IDLE)
            })
        }
        unrefIfOneRef() {
            if (this.refcount === 1) return this.unref(), !0;
            return !1
        }
        createCall(A, B, Q, Z) {
            if (!this.transport) throw new Error("Cannot create call, subchannel not READY");
            let D;
            if (this.channelzEnabled) this.callTracker.addCallStarted(), this.streamTracker.addCallStarted(), D = {
                onCallEnd: (G) => {
                    if (G.code === cP1.Status.OK) this.callTracker.addCallSucceeded();
                    else this.callTracker.addCallFailed()
                }
            };
            else D = {};
            return this.transport.createCall(A, B, Q, Z, D)
        }
        startConnecting() {
            process.nextTick(() => {
                if (!this.transitionToState([Y3.ConnectivityState.IDLE], Y3.ConnectivityState.CONNECTING)) {
                    if (this.connectivityState === Y3.ConnectivityState.TRANSIENT_FAILURE) this.continueConnecting = !0
                }
            })
        }
        getConnectivityState() {
            return this.connectivityState
        }
        addConnectivityStateListener(A) {
            this.stateListeners.add(A)
        }
        removeConnectivityStateListener(A) {
            this.stateListeners.delete(A)
        }
        resetBackoff() {
            process.nextTick(() => {
                this.backoffTimeout.reset(), this.transitionToState([Y3.ConnectivityState.TRANSIENT_FAILURE], Y3.ConnectivityState.CONNECTING)
            })
        }
        getAddress() {
            return this.subchannelAddressString
        }
        getChannelzRef() {
            return this.channelzRef
        }
        isHealthy() {
            return !0
        }
        addHealthStateWatcher(A) {}
        removeHealthStateWatcher(A) {}
        getRealSubchannel() {
            return this
        }
        realSubchannelEquals(A) {
            return A.getRealSubchannel() === this
        }
        throttleKeepalive(A) {
            if (A > this.keepaliveTime) this.keepaliveTime = A
        }
        getCallCredentials() {
            return this.secureConnector.getCallCredentials()
        }
    }
    co2.Subchannel = do2
});