var Sc1 = E((Af0) => {
    Object.defineProperty(Af0, "__esModule", {
        value: !0
    });
    var vW = EA(),
        ZV = vG(),
        gJ1 = QV(),
        $D9 = vJ1(),
        qD9 = hJ1(),
        uJ1 = {
            idleTimeout: 1000,
            finalTimeout: 30000,
            heartbeatInterval: 5000
        },
        ND9 = "finishReason",
        vl = ["heartbeatFailed", "idleTimeout", "documentHidden", "finalTimeout", "externalFinish", "cancelled"];
    class Pc1 extends $D9.SpanRecorder {
        constructor(A, B, Q, Z) {
            super(Z);
            this._pushActivity = A, this._popActivity = B, this.transactionSpanId = Q
        }
        add(A) {
            if (A.spanContext().spanId !== this.transactionSpanId) {
                let B = A.end;
                if (A.end = (...Q) => {
                        return this._popActivity(A.spanContext().spanId), B.apply(A, Q)
                    }, gJ1.spanToJSON(A).timestamp === void 0) this._pushActivity(A.spanContext().spanId)
            }
            super.add(A)
        }
    }
    class eb0 extends qD9.Transaction {
        constructor(A, B, Q = uJ1.idleTimeout, Z = uJ1.finalTimeout, D = uJ1.heartbeatInterval, G = !1, F = !1) {
            super(A, B);
            if (this._idleHub = B, this._idleTimeout = Q, this._finalTimeout = Z, this._heartbeatInterval = D, this._onScope = G, this.activities = {}, this._heartbeatCounter = 0, this._finished = !1, this._idleTimeoutCanceledPermanently = !1, this._beforeFinishCallbacks = [], this._finishReason = vl[4], this._autoFinishAllowed = !F, G) ZV.DEBUG_BUILD && vW.logger.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`), B.getScope().setSpan(this);
            if (!F) this._restartIdleTimeout();
            setTimeout(() => {
                if (!this._finished) this.setStatus("deadline_exceeded"), this._finishReason = vl[3], this.end()
            }, this._finalTimeout)
        }
        end(A) {
            let B = gJ1.spanTimeInputToSeconds(A);
            if (this._finished = !0, this.activities = {}, this.op === "ui.action.click") this.setAttribute(ND9, this._finishReason);
            if (this.spanRecorder) {
                ZV.DEBUG_BUILD && vW.logger.log("[Tracing] finishing IdleTransaction", new Date(B * 1000).toISOString(), this.op);
                for (let Q of this._beforeFinishCallbacks) Q(this, B);
                this.spanRecorder.spans = this.spanRecorder.spans.filter((Q) => {
                    if (Q.spanContext().spanId === this.spanContext().spanId) return !0;
                    if (!gJ1.spanToJSON(Q).timestamp) Q.setStatus("cancelled"), Q.end(B), ZV.DEBUG_BUILD && vW.logger.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(Q, void 0, 2));
                    let {
                        start_timestamp: Z,
                        timestamp: D
                    } = gJ1.spanToJSON(Q), G = Z && Z < B, F = (this._finalTimeout + this._idleTimeout) / 1000, I = D && Z && D - Z < F;
                    if (ZV.DEBUG_BUILD) {
                        let Y = JSON.stringify(Q, void 0, 2);
                        if (!G) vW.logger.log("[Tracing] discarding Span since it happened after Transaction was finished", Y);
                        else if (!I) vW.logger.log("[Tracing] discarding Span since it finished after Transaction final timeout", Y)
                    }
                    return G && I
                }), ZV.DEBUG_BUILD && vW.logger.log("[Tracing] flushing IdleTransaction")
            } else ZV.DEBUG_BUILD && vW.logger.log("[Tracing] No active IdleTransaction");
            if (this._onScope) {
                let Q = this._idleHub.getScope();
                if (Q.getTransaction() === this) Q.setSpan(void 0)
            }
            return super.end(A)
        }
        registerBeforeFinishCallback(A) {
            this._beforeFinishCallbacks.push(A)
        }
        initSpanRecorder(A) {
            if (!this.spanRecorder) {
                let B = (Z) => {
                        if (this._finished) return;
                        this._pushActivity(Z)
                    },
                    Q = (Z) => {
                        if (this._finished) return;
                        this._popActivity(Z)
                    };
                this.spanRecorder = new Pc1(B, Q, this.spanContext().spanId, A), ZV.DEBUG_BUILD && vW.logger.log("Starting heartbeat"), this._pingHeartbeat()
            }
            this.spanRecorder.add(this)
        }
        cancelIdleTimeout(A, {
            restartOnChildSpanChange: B
        } = {
            restartOnChildSpanChange: !0
        }) {
            if (this._idleTimeoutCanceledPermanently = B === !1, this._idleTimeoutID) {
                if (clearTimeout(this._idleTimeoutID), this._idleTimeoutID = void 0, Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently) this._finishReason = vl[5], this.end(A)
            }
        }
        setFinishReason(A) {
            this._finishReason = A
        }
        sendAutoFinishSignal() {
            if (!this._autoFinishAllowed) ZV.DEBUG_BUILD && vW.logger.log("[Tracing] Received finish signal for idle transaction."), this._restartIdleTimeout(), this._autoFinishAllowed = !0
        }
        _restartIdleTimeout(A) {
            this.cancelIdleTimeout(), this._idleTimeoutID = setTimeout(() => {
                if (!this._finished && Object.keys(this.activities).length === 0) this._finishReason = vl[1], this.end(A)
            }, this._idleTimeout)
        }
        _pushActivity(A) {
            this.cancelIdleTimeout(void 0, {
                restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
            }), ZV.DEBUG_BUILD && vW.logger.log(`[Tracing] pushActivity: ${A}`), this.activities[A] = !0, ZV.DEBUG_BUILD && vW.logger.log("[Tracing] new activities count", Object.keys(this.activities).length)
        }
        _popActivity(A) {
            if (this.activities[A]) ZV.DEBUG_BUILD && vW.logger.log(`[Tracing] popActivity ${A}`), delete this.activities[A], ZV.DEBUG_BUILD && vW.logger.log("[Tracing] new activities count", Object.keys(this.activities).length);
            if (Object.keys(this.activities).length === 0) {
                let B = vW.timestampInSeconds();
                if (this._idleTimeoutCanceledPermanently) {
                    if (this._autoFinishAllowed) this._finishReason = vl[5], this.end(B)
                } else this._restartIdleTimeout(B + this._idleTimeout / 1000)
            }
        }
        _beat() {
            if (this._finished) return;
            let A = Object.keys(this.activities).join("");
            if (A === this._prevHeartbeatString) this._heartbeatCounter++;
            else this._heartbeatCounter = 1;
            if (this._prevHeartbeatString = A, this._heartbeatCounter >= 3) {
                if (this._autoFinishAllowed) ZV.DEBUG_BUILD && vW.logger.log("[Tracing] Transaction finished because of no change for 3 heart beats"), this.setStatus("deadline_exceeded"), this._finishReason = vl[0], this.end()
            } else this._pingHeartbeat()
        }
        _pingHeartbeat() {
            ZV.DEBUG_BUILD && vW.logger.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`), setTimeout(() => {
                this._beat()
            }, this._heartbeatInterval)
        }
    }
    Af0.IdleTransaction = eb0;
    Af0.IdleTransactionSpanRecorder = Pc1;
    Af0.TRACING_DEFAULTS = uJ1
});